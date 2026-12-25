// Writes server.json for the MCP Registry from package.json, with the packages that were actually published.
// Usage: node scripts/registry-server-json.mjs <mcpb-url> <mcpb-sha256> <npm-published:true|false>
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT } from "../lib/load.mjs";

const [url, sha, npm] = process.argv.slice(2);
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const server = JSON.parse(readFileSync(join(ROOT, "server.json"), "utf8"));
server.version = pkg.version;
server.packages = [];
if (npm === "true") server.packages.push({ registryType: "npm", identifier: pkg.name, version: pkg.version, transport: { type: "stdio" } });
if (url) server.packages.push({ registryType: "mcpb", identifier: url, fileSha256: sha, transport: { type: "stdio" } });
if (!server.packages.length) throw new Error("no published package to register");
writeFileSync(join(ROOT, "server.json"), JSON.stringify(server, null, 2) + "\n");
console.log(JSON.stringify(server, null, 2));
