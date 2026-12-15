// Builds token-cheap derived files:
//   dist/atlas.json                       full data with reverse links (for tools/apps)
//   dist/INDEX.md                         compact markdown index (for agents / llms.txt)
//   skills/game-fun-atlas/references/*    copies for the Claude Skill
import { mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";
import { ROOT, buildAtlas } from "../lib/load.mjs";

const atlas = buildAtlas();
const dist = join(ROOT, "dist");
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, "atlas.json"), JSON.stringify(atlas, null, 2));

const kinds = atlas.taxonomy.fun_kinds;
const lines = [];
lines.push("# Game Fun Atlas — index", "");
lines.push(`${atlas.games.length} games · ${atlas.patterns.length} patterns. Fun kinds follow LeBlanc's 8 Kinds of Fun.`, "");
lines.push("## Fun kinds", "");
for (const [id, k] of Object.entries(kinds)) lines.push(`- \`${id}\` (${k.ko}): ${k.description}`);
lines.push("", "## Patterns", "");
for (const p of atlas.patterns) {
  const ex = p.examples.map((e) => e.game);
  lines.push(`- **${p.id}** (${p.ko ?? p.name}) [${p.kinds.join(", ")}] — ${p.description}${ex.length ? ` _e.g. ${[...new Set(ex)].join(", ")}_` : ""}`);
}
lines.push("", "## Games", "");
for (const g of atlas.games) {
  const pats = [...new Set(g.fun_factors.flatMap((f) => f.patterns ?? []))];
  lines.push(`- **${g.id}** (${g.year}, ${g.genres.join("/")}) — ${g.summary}  `);
  lines.push(`  patterns: ${pats.join(", ") || "-"} · hooks: ${(g.hooks ?? []).join(", ") || "-"} · status: ${g.status}`);
}
lines.push("", "Full entries: `data/games/<id>.yaml`, `data/patterns/<id>.yaml`.", "");
const index = lines.join("\n");
writeFileSync(join(dist, "INDEX.md"), index);
writeFileSync(join(ROOT, "llms.txt"), index);

// Skill references: compact index + one combined YAML per type so the skill works offline.
const ref = join(ROOT, "skills", "game-fun-atlas", "references");
mkdirSync(ref, { recursive: true });
copyFileSync(join(dist, "INDEX.md"), join(ref, "INDEX.md"));
writeFileSync(join(ref, "games.yaml"), YAML.stringify(atlas.games));
writeFileSync(join(ref, "patterns.yaml"), YAML.stringify(atlas.patterns));

console.log(`✓ built dist/atlas.json, dist/INDEX.md, llms.txt, skill references (${index.length} chars index)`);
