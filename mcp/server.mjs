#!/usr/bin/env node
// Game Fun Atlas MCP server (stdio). Read-only, offline, no API keys.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { buildAtlas, gameBrief, patternBrief } from "../lib/load.mjs";

const atlas = buildAtlas();
const KINDS = Object.keys(atlas.taxonomy.fun_kinds);
const CATEGORIES = Object.keys(atlas.taxonomy.categories ?? {});
const playbookById = new Map(atlas.playbooks.map((p) => [p.id, p]));
const gameById = new Map(atlas.games.map((g) => [g.id, g]));
const patternById = new Map(atlas.patterns.map((p) => [p.id, p]));

// Compact JSON on purpose: fewer tokens for the calling agent.
const json = (data) => ({ content: [{ type: "text", text: JSON.stringify(data) }] });
const fail = (msg) => ({ content: [{ type: "text", text: msg }], isError: true });
const norm = (s) => String(s).toLowerCase();

/** Simple lexical scoring; good enough for an MVP and language-agnostic via `keywords`. */
function score(text, query) {
  const hay = norm(text);
  const terms = norm(query).split(/[\s,/]+/).filter((t) => t.length > 1);
  return terms.reduce((s, t) => s + (hay.includes(t) ? 1 : 0), 0);
}
const patternText = (p) => [p.id, p.name, p.ko, p.description, ...(p.keywords ?? []), ...p.kinds].join(" ");
const gameText = (g) => [g.id, g.title, g.ko_title ?? "", g.unique_hook ?? "", g.category ?? "", g.summary, ...g.genres, ...g.core_loop, ...g.fun_factors.map((f) => `${f.mechanic} ${f.why_it_works}`)].join(" ");

const server = new McpServer({ name: "game-fun-atlas", version: "0.2.0" });

server.registerTool(
  "search_games",
  {
    title: "Search games",
    description: "Find analysed games by free text, genre, fun kind or pattern. Returns compact briefs (cheap in tokens). Call get_game for details.",
    inputSchema: {
      query: z.string().optional().describe("Free text, e.g. 'deckbuilder' or 'cozy farming'"),
      genre: z.string().optional(),
      category: z.enum(CATEGORIES).optional(),
      fun_kind: z.enum(KINDS).optional(),
      pattern: z.string().optional().describe("Pattern id, e.g. 'pick-one-of-few'"),
      limit: z.number().int().min(1).max(50).default(10),
    },
  },
  async ({ query, genre, category, fun_kind, pattern, limit }) => {
    let list = atlas.games;
    if (category) list = list.filter((g) => g.category === category);
    if (genre) list = list.filter((g) => g.genres.includes(norm(genre)));
    if (fun_kind) list = list.filter((g) => g.fun_factors.some((f) => f.kind === fun_kind));
    if (pattern) list = list.filter((g) => g.fun_factors.some((f) => (f.patterns ?? []).includes(pattern)));
    if (query) list = list.map((g) => [g, score(gameText(g), query)]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).map(([g]) => g);
    return json({ total: list.length, games: list.slice(0, limit).map(gameBrief) });
  }
);

server.registerTool(
  "get_game",
  {
    title: "Get game analysis",
    description: "Full breakdown of one game: core loop, fun factors with why-it-works and evidence, hooks, lessons. Use detail='lessons' for the shortest form.",
    inputSchema: {
      id: z.string(),
      detail: z.enum(["full", "lessons"]).default("full"),
    },
  },
  async ({ id, detail }) => {
    const g = gameById.get(id);
    if (!g) return fail(`Unknown game "${id}". Known: ${[...gameById.keys()].join(", ")}`);
    if (detail === "lessons") return json({ ...gameBrief(g), lessons: g.lessons ?? [] });
    return json(g);
  }
);

server.registerTool(
  "list_patterns",
  {
    title: "List design patterns",
    description: "List reusable fun patterns distilled from the analysed games, optionally filtered by fun kind.",
    inputSchema: { fun_kind: z.enum(KINDS).optional() },
  },
  async ({ fun_kind }) => {
    const list = fun_kind ? atlas.patterns.filter((p) => p.kinds.includes(fun_kind)) : atlas.patterns;
    return json(list.map(patternBrief));
  }
);

server.registerTool(
  "get_pattern",
  {
    title: "Get design pattern",
    description: "One pattern with how-to-apply steps, pitfalls and the concrete mechanics from games that use it.",
    inputSchema: { id: z.string() },
  },
  async ({ id }) => {
    const p = patternById.get(id);
    if (!p) return fail(`Unknown pattern "${id}". Known: ${[...patternById.keys()].join(", ")}`);
    return json(p);
  }
);

server.registerTool(
  "list_categories",
  {
    title: "List game categories",
    description: "Game categories covered by the atlas, with game counts and whether a design playbook exists.",
    inputSchema: {},
  },
  async () =>
    json(
      CATEGORIES.map((id) => ({
        id,
        ...atlas.taxonomy.categories[id],
        games: atlas.games.filter((g) => g.category === id).length,
        playbook: playbookById.has(id),
      }))
    )
);

server.registerTool(
  "get_playbook",
  {
    title: "Get category playbook",
    description:
      "Design playbook for a game category: what players come for, core loop archetypes, must-have and signature patterns, first 10 minutes, retention, monetization, common failures, fresh twists and a director checklist.",
    inputSchema: { category: z.enum(CATEGORIES) },
  },
  async ({ category }) => {
    const p = playbookById.get(category);
    if (!p) return fail(`No playbook yet for "${category}". Available: ${[...playbookById.keys()].join(", ") || "none"}`);
    return json(p);
  }
);

server.registerTool(
  "suggest_patterns",
  {
    title: "Suggest patterns for a concept",
    description:
      "Given a game concept (any language) and optionally the kinds of fun you want, suggest patterns to consider with example games. Lexical matching: include genre words and desired feelings.",
    inputSchema: {
      concept: z.string().describe("e.g. 'cozy fishing roguelite where you build a village'"),
      fun_kinds: z.array(z.enum(KINDS)).optional().describe("Kinds of fun the designer wants to emphasise"),
      category: z.enum(CATEGORIES).optional().describe("Boost patterns that fit this category"),
      limit: z.number().int().min(1).max(20).default(5),
    },
  },
  async ({ concept, fun_kinds, category, limit }) => {
    // Games similar to the concept lend weight to the patterns they use.
    const gameScores = new Map(atlas.games.map((g) => [g.id, score(gameText(g), concept)]));
    const ranked = atlas.patterns
      .map((p) => {
        let s = score(patternText(p), concept) * 2;
        s += p.examples.reduce((acc, e) => acc + (gameScores.get(e.game) ?? 0), 0) * 0.5;
        if (fun_kinds?.length) s += p.kinds.filter((k) => fun_kinds.includes(k)).length * 3;
        if (category && (p.fits_categories ?? []).includes(category)) s += 3;
        if (p.tier === "signature") s += 0.5;
        return { p, s };
      })
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, limit)
      .map(({ p, s }) => ({ ...patternBrief(p), how_to_apply: p.how_to_apply, pitfalls: p.pitfalls, score: Math.round(s * 10) / 10 }));
    return json({
      note: "Patterns are hypotheses distilled from analysed games, not guarantees. Check evidence confidence in get_game.",
      suggestions: ranked,
    });
  }
);

await server.connect(new StdioServerTransport());
