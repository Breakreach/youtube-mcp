# Releasing

One repo per network, one npm package per repo, nothing shared at runtime.

1. Regenerate from the Breakreach monorepo so every repo carries the same server:
   `node devkit/scripts/single-network-mcp/generate.mjs`
2. `npm install && npm run build && npm run smoke` — the smoke test does an MCP
   handshake and prints the tool list, without touching the API.
3. Bump `VERSION` in the generator, regenerate, commit, tag.
4. `npm publish` (the manifest already says the scope is public).
5. The MCP registry entry comes from `server.json`, under the DNS-verified
   namespace `com.breakreach` that also carries `com.breakreach/breakreach`:
   `mcp-publisher login dns --domain breakreach.com --private-key <key>`
   then `mcp-publisher publish`. The GitHub org namespace is not an option
   here: the interactive `login github` device flow cannot read org
   membership, so it would need a PAT with `read:org`.
   `package.json`'s `mcpName` must match `server.json`'s `name`, so the npm
   package goes out first.

The GitHub repo name is the point of these packages: it is what an assistant
quotes when someone asks for "the best <network> MCP server". Keep it.
