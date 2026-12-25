// Shared loader: reads YAML data and builds the derived atlas (games, patterns, reverse links).
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DATA = join(ROOT, "data");

function readDir(sub) {
  const dir = join(DATA, sub);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .sort()
    .map((file) => ({ file: join("data", sub, file), doc: YAML.parse(readFileSync(join(dir, file), "utf8")) }));
}

export function loadRaw() {
  return {
    taxonomy: YAML.parse(readFileSync(join(DATA, "taxonomy.yaml"), "utf8")),
    games: readDir("games"),
    patterns: readDir("patterns"),
    playbooks: readDir("playbooks"),
  };
}

/** Build the atlas: games + patterns with reverse links (pattern -> example games). */
export function buildAtlas(raw = loadRaw()) {
  const games = raw.games.map((g) => g.doc);
  const patterns = raw.patterns.map((p) => ({ ...p.doc, examples: [] }));
  const byId = new Map(patterns.map((p) => [p.id, p]));

  for (const g of games) {
    for (const f of g.fun_factors) {
      for (const pid of f.patterns ?? []) {
        byId.get(pid)?.examples.push({ game: g.id, title: g.title, kind: f.kind, mechanic: f.mechanic });
      }
    }
  }
  const playbooks = raw.playbooks.map((p) => p.doc);
  return { taxonomy: raw.taxonomy, games, patterns, playbooks };
}

/** Compact one-line-per-item view, cheap in tokens. */
export function gameBrief(g) {
  return {
    id: g.id,
    title: g.title,
    category: g.category,
    unique_hook: g.unique_hook,
    year: g.year,
    genres: g.genres,
    summary: g.summary,
    fun_kinds: [...new Set(g.fun_factors.map((f) => f.kind))],
    patterns: [...new Set(g.fun_factors.flatMap((f) => f.patterns ?? []))],
  };
}

export function patternBrief(p) {
  return { id: p.id, name: p.name, ko: p.ko, tier: p.tier, kinds: p.kinds, cost: p.cost, description: p.description, example_games: [...new Set(p.examples.map((e) => e.game))] };
}
