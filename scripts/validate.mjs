// Validates every YAML entry against its JSON Schema and checks cross-references.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import Ajv from "ajv";
import { ROOT, loadRaw } from "../lib/load.mjs";

const ajv = new Ajv({ allErrors: true, strict: false });
// Minimal "uri" format check so we don't need ajv-formats.
ajv.addFormat("uri", /^https?:\/\/\S+$/);
const schema = (name) => JSON.parse(readFileSync(join(ROOT, "schema", name), "utf8"));
const validateGame = ajv.compile(schema("game.schema.json"));
const validatePattern = ajv.compile(schema("pattern.schema.json"));

const raw = loadRaw();
const errors = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);

const patternIds = new Set();
for (const { file, doc } of raw.patterns) {
  if (!validatePattern(doc)) validatePattern.errors.forEach((e) => err(file, `${e.instancePath} ${e.message}`));
  if (!file.endsWith(`${doc.id}.yaml`)) err(file, `file name must match id "${doc.id}"`);
  if (patternIds.has(doc.id)) err(file, `duplicate pattern id "${doc.id}"`);
  patternIds.add(doc.id);
}
for (const { file, doc } of raw.patterns) {
  for (const r of doc.related ?? []) if (!patternIds.has(r)) err(file, `related pattern "${r}" does not exist`);
}

const hooks = new Set(Object.keys(raw.taxonomy.hooks));
const gameIds = new Set();
for (const { file, doc } of raw.games) {
  if (!validateGame(doc)) validateGame.errors.forEach((e) => err(file, `${e.instancePath} ${e.message}`));
  if (!file.endsWith(`${doc.id}.yaml`)) err(file, `file name must match id "${doc.id}"`);
  if (gameIds.has(doc.id)) err(file, `duplicate game id "${doc.id}"`);
  gameIds.add(doc.id);
  for (const h of doc.hooks ?? []) if (!hooks.has(h)) err(file, `unknown hook "${h}" (see data/taxonomy.yaml)`);
  for (const f of doc.fun_factors ?? []) {
    for (const p of f.patterns ?? []) if (!patternIds.has(p)) err(file, `unknown pattern "${p}" (add data/patterns/${p}.yaml)`);
  }
  if (doc.status === "reviewed") {
    const unverified = JSON.stringify(doc).includes('"needs_verification":true');
    if (unverified) err(file, `status "reviewed" but some evidence still has needs_verification: true`);
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n` + errors.map((e) => "  - " + e).join("\n"));
  process.exit(1);
}
console.log(`✓ ${raw.games.length} games, ${raw.patterns.length} patterns valid`);
