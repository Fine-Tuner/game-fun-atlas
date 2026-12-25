// After the pattern debate: rewrite each game's fun_factors[].patterns from research/mapping.yaml.
// Old `patterns` ids and `pattern_candidates` slugs are mapped to final pattern ids; candidates are then removed.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import YAML from "yaml";
import { ROOT } from "../lib/load.mjs";

const mapping = YAML.parse(readFileSync(join(ROOT, "research", "mapping.yaml"), "utf8"));
const finalIds = new Set(readdirSync(join(ROOT, "data", "patterns")).map((f) => f.replace(/\.ya?ml$/, "")));
const map = (slug) => (finalIds.has(slug) ? slug : mapping[slug] ?? undefined);

const dir = join(ROOT, "data", "games");
const unmapped = new Map();
let changed = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith(".yaml"))) {
  const path = join(dir, file);
  const doc = YAML.parseDocument(readFileSync(path, "utf8"));
  const ff = doc.get("fun_factors");
  if (!ff) continue;
  for (const item of ff.items) {
    const slugs = [...(item.get("patterns")?.toJSON() ?? []), ...(item.get("pattern_candidates")?.toJSON() ?? [])];
    const ids = [];
    for (const s of slugs) {
      const m = map(s);
      if (m === undefined) unmapped.set(s, (unmapped.get(s) ?? 0) + 1);
      else if (m && finalIds.has(m) && !ids.includes(m)) ids.push(m);
    }
    const seq = doc.createNode(ids);
    seq.flow = true;
    item.set("patterns", seq);
    item.delete("pattern_candidates");
  }
  writeFileSync(path, doc.toString({ lineWidth: 0 }));
  changed++;
}
console.log(`✓ rewrote patterns in ${changed} game files`);
if (unmapped.size) {
  console.log(`! ${unmapped.size} slugs had no mapping (dropped):`);
  for (const [s, n] of [...unmapped].sort((a, b) => b[1] - a[1])) console.log(`  ${s} (${n})`);
}
if (!existsSync(join(ROOT, "research", "mapping.yaml"))) process.exit(1);
