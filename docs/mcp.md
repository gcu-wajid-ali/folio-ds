# Folio DS MCP server

AI agents (Cursor, Claude Desktop, etc.) can query Folio DS through MCP without scraping Storybook.

## Tools

| Tool | Purpose |
| --- | --- |
| `list_components` | List / search components |
| `get_component_api` | Props, imports, examples |
| `generate_usage` | Paste-ready web or React Native snippet |
| `search_tokens` | Search color / space / radius / type tokens |

## Run locally

```bash
cd /Users/wajidali/Projects/folio-ds
npm install
npm run build -w @folio-ds/tokens
npm run build -w @folio-ds/mcp-server
node packages/mcp-server/dist/index.js
```

The process speaks MCP over **stdio** (no HTTP port).

## Cursor setup

Add to your Cursor MCP settings (absolute path required):

```json
{
  "mcpServers": {
    "folio-ds": {
      "command": "node",
      "args": [
        "/Users/wajidali/Projects/folio-ds/packages/mcp-server/dist/index.js"
      ]
    }
  }
}
```

Or during development:

```json
{
  "mcpServers": {
    "folio-ds": {
      "command": "npx",
      "args": [
        "tsx",
        "/Users/wajidali/Projects/folio-ds/packages/mcp-server/src/index.ts"
      ],
      "cwd": "/Users/wajidali/Projects/folio-ds/packages/mcp-server"
    }
  }
}
```

Then ask the agent things like:

- “List Folio DS form components”
- “Show the Modal API”
- “Generate React Native usage for ListItem”
- “Search Folio tokens for seafoam”

## Design notes

- Catalog-driven (no employer code)
- Template-based `generate_usage` (works offline, no API key)
- Tokens resolved from `@folio-ds/tokens` at runtime
