# Game Fun Atlas

**Open, structured, evidence-tagged data on _why_ successful games are fun — built for AI agents and the developers who use them.**

[한국어](README.ko.md)

Every game developer now asks their agent "what should my game have?" — and every agent re-researches the same hit games from scratch, burning tokens and producing unsourced guesses. Game Fun Atlas does that research **once, in the open**:

- **121 games** across 11 categories — Steam hits, breakout indies, top-grossing and most-downloaded mobile games, and the biggest Roblox experiences (2016–2026). Each has its unique hook, first 10 minutes, core loop, 4–7 fun factors (concrete mechanic, kind of fun, the player psychology behind it), monetization, criticisms and lessons. 651 fun factors, ~76% of cited sources opened and checked by the researcher.
- **190 patterns** — reusable fun elements distilled from those games, deduplicated and scored by a four-lens review panel (rapid-indie producer, player psychology, cross-genre transfer, market), then challenged by a devil's advocate before a final cut. Each has how-to-apply steps, a cross-genre example, pitfalls (incl. ethical warnings) and the games that use it.
- **11 category playbooks** — what players of each category come for, core-loop archetypes, must-have vs signature patterns, combos, first 10 minutes, retention, monetization, virality, common failures, fresh twists and a director checklist.
- **One taxonomy** → [LeBlanc's 8 Kinds of Fun](data/taxonomy.yaml), so agents can filter and compare consistently.

Categories: roguelite · co-op/social · survival/sandbox · cozy sim · action/platformer · narrative/puzzle · strategy/tactics · mobile RPG/idle/gacha · mobile casual/competitive · idle/incremental · Roblox.

## Use it

### 1. MCP server (Claude Code, Claude Desktop, Cursor, …)

```bash
claude mcp add game-fun-atlas -- npx -y game-fun-atlas
```

Claude Desktop: download `game-fun-atlas.mcpb` from the [latest release](https://github.com/Fine-Tuner/game-fun-atlas/releases/latest) and open it (one-click install).

Other clients (`mcpServers` JSON config):

```json
{ "mcpServers": { "game-fun-atlas": { "command": "npx", "args": ["-y", "game-fun-atlas"] } } }
```

Also listed in the [official MCP Registry](https://registry.modelcontextprotocol.io) as `io.github.Fine-Tuner/game-fun-atlas`.

Tools:

| Tool | What it does |
|---|---|
| `search_games` | Filter by text, genre, fun kind or pattern → compact briefs |
| `get_game` | Full breakdown, or `detail: "lessons"` for the shortest form |
| `list_patterns` | All patterns, optionally by fun kind |
| `get_pattern` | How to apply, pitfalls, concrete examples from games |
| `list_categories` | Categories with game counts |
| `get_playbook` | The design playbook for a category |
| `suggest_patterns` | Concept (any language) + desired fun kinds/category → ranked patterns |

### 2. `game-director` Claude Skill (no server)

Copy or symlink `skills/game-director/` into `~/.claude/skills/`. It turns Claude into a game director with three modes — **design** (writes a one-page Fun Spec: player promise, 4-layer loop, chosen core/signature/cross-genre patterns with source games, first 10 minutes, risks, 1–2 week MVP scope), **ideas** (combines a category loop × signature pattern × cross-genre pattern × theme) and **diagnose** (finds empty loop layers, missing genre basics and pitfalls in an existing game). It reads a small index first and opens single pattern/game files only when needed. The skill text is in Korean; the data is in English.

### 3. Plain files

`llms.txt` / `dist/INDEX.md` (compact index), `dist/atlas.json` (everything, with pattern → game reverse links), or the YAML under `data/`.

## Data principles

- **Hypotheses, not verdicts.** Every fun factor has `confidence` (high / medium / low) and `evidence`. Unchecked sources carry `needs_verification: true`; an entry can only be `status: reviewed` once none remain.
- **Summarise and link, never copy.** No review text, article bodies or screenshots.
- **Transferable over trivia.** `lessons` must be useful to someone making a different game.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: copy `templates/game.yaml`, fill it (an agent can draft it — you verify the sources), run `npm run check`, open a PR.

## Status

v0.2: 121 games, 190 patterns, 11 playbooks. All game entries are `draft` until a human verifies the sources marked `needs_verification`. Research was done by AI research agents reading developer talks, interviews, postmortems and published analyses; treat "why it works" claims as well-argued hypotheses.

## Releasing (maintainers)

```bash
npm version patch   # bumps package.json + server.json, commits, tags
git push --follow-tags
```

The `release` workflow validates and tests, attaches an MCP Bundle (`.mcpb`) to the GitHub Release, publishes to npm when the `NPM_TOKEN` secret exists, and registers the server in the MCP Registry via GitHub OIDC.

## License

Code: MIT. Data: CC BY 4.0. See [LICENSE](LICENSE).
