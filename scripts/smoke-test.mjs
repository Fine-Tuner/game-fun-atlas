// Starts the MCP server over stdio and calls every tool once.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { join } from "node:path";
import { ROOT } from "../lib/load.mjs";

const client = new Client({ name: "smoke-test", version: "0.0.0" });
await client.connect(new StdioClientTransport({ command: process.execPath, args: [join(ROOT, "mcp", "server.mjs")] }));

const { tools } = await client.listTools();
console.log("tools:", tools.map((t) => t.name).join(", "));

const calls = [
  ["search_games", { query: "deckbuilder" }],
  ["search_games", { fun_kind: "submission" }],
  ["get_game", { id: "vampire-survivors", detail: "lessons" }],
  ["get_game", { id: "nope" }],
  ["list_patterns", { fun_kind: "challenge" }],
  ["get_pattern", { id: "pick-one-of-few" }],
  ["list_categories", {}],
  ["suggest_patterns", { concept: "힐링 낚시 로그라이트, 빌드 조합", fun_kinds: ["discovery"], limit: 3 }],
];
let failed = 0;
for (const [name, args] of calls) {
  const res = await client.callTool({ name, arguments: args });
  const text = res.content[0].text;
  const expectError = name === "get_game" && args.id === "nope";
  const ok = expectError ? res.isError === true : !res.isError;
  if (!ok) failed++;
  console.log(`\n${ok ? "✓" : "✗"} ${name} ${JSON.stringify(args)}\n${text.slice(0, 400)}${text.length > 400 ? " …" : ""}`);
}
await client.close();
process.exit(failed ? 1 : 0);
