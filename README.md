# Game Fun Atlas

**Open, structured, evidence-tagged data on _why_ successful games are fun — built for AI agents and the developers who use them.**

[한국어](README.ko.md)

Every game developer now asks their agent "what should my game have?" — and every agent re-researches the same hit games from scratch, burning tokens and producing unsourced guesses. Game Fun Atlas does that research **once, in the open**:

- **Games** → core loop, fun factors (what mechanic, which kind of fun, why it works), evidence + confidence, market hooks, lessons
- **Patterns** → reusable design patterns distilled across games, with how-to-apply steps, pitfalls and example games
- **One taxonomy** → [LeBlanc's 8 Kinds of Fun](data/taxonomy.yaml), so agents can filter and compare consistently

## Use it

### 1. MCP server (Claude Code, Claude Desktop, Cursor, …)

```bash
claude mcp add game-fun-atlas -- npx -y game-fun-atlas
```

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
| `suggest_patterns` | Concept (any language) + desired fun kinds → ranked patterns |

### 2. Claude Skill (no server)

Copy `skills/game-fun-atlas/` into `~/.claude/skills/`. The skill reads a ~5 KB index first and opens single entries only when needed.

### 3. Plain files

`llms.txt` / `dist/INDEX.md` (compact index), `dist/atlas.json` (everything, with pattern → game reverse links), or the YAML under `data/`.

## Data principles

- **Hypotheses, not verdicts.** Every fun factor has `confidence` (high / medium / low) and `evidence`. Unchecked sources carry `needs_verification: true`; an entry can only be `status: reviewed` once none remain.
- **Summarise and link, never copy.** No review text, article bodies or screenshots.
- **Transferable over trivia.** `lessons` must be useful to someone making a different game.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: copy `templates/game.yaml`, fill it (an agent can draft it — you verify the sources), run `npm run check`, open a PR.

## Status

v0.1 seed: 3 games, 14 patterns. All entries are `draft`.

## Releasing (maintainers)

```bash
npm version patch   # bumps package.json + server.json, commits, tags
git push --follow-tags
```

The `publish` workflow publishes to npm (needs the `NPM_TOKEN` secret) and then to the MCP Registry via GitHub OIDC.

## License

Code: MIT. Data: CC BY 4.0. See [LICENSE](LICENSE).
