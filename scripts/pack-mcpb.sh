#!/usr/bin/env bash
# Builds game-fun-atlas.mcpb (MCP Bundle: one-click install in Claude Desktop, and the
# package the official MCP Registry points to). Output: dist-mcpb/game-fun-atlas.mcpb
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
STAGE="$(mktemp -d)"
trap 'rm -rf "$STAGE"' EXIT
cp -R "$ROOT/manifest.json" "$ROOT/package.json" "$ROOT/package-lock.json" "$ROOT/LICENSE" "$ROOT/README.md" "$ROOT/mcp" "$ROOT/lib" "$ROOT/data" "$STAGE/"
(cd "$STAGE" && npm ci --omit=dev --ignore-scripts --silent)
mkdir -p "$ROOT/dist-mcpb"
npx -y @anthropic-ai/mcpb validate "$STAGE/manifest.json"
npx -y @anthropic-ai/mcpb pack "$STAGE" "$ROOT/dist-mcpb/game-fun-atlas.mcpb"
openssl dgst -sha256 "$ROOT/dist-mcpb/game-fun-atlas.mcpb"
