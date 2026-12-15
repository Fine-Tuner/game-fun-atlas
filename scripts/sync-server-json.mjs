// Keeps server.json versions in step with package.json (run by `npm version`).
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../lib/load.mjs";

const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const file = join(ROOT, "server.json");
const server = JSON.parse(readFileSync(file, "utf8"));
server.version = pkg.version;
for (const p of server.packages ?? []) if (p.identifier === pkg.name) p.version = pkg.version;
if (server.name !== pkg.mcpName) throw new Error(`server.json name (${server.name}) must equal package.json mcpName (${pkg.mcpName})`);
writeFileSync(file, JSON.stringify(server, null, 2) + "\n");
console.log(`server.json -> ${pkg.version}`);
