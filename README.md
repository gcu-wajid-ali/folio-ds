# Folio DS

Cross-platform design system starter: **shared tokens**, **React (web)**, **React Native**, and an **MCP server** for AI agents.

Built as original portfolio work to demonstrate design-system architecture (tokens → platform packages → Storybook → tests → CI). It is **not affiliated with any employer** and contains **no proprietary code**.

**Related project:** [Agent Bench](https://github.com/gcu-wajid-ali/agent-bench) — local-first AI agent workbench that can call Folio DS tools via MCP (`prompt → Ollama → tool calls`).

## Requirements

- Node.js **20+**
- npm

Local clone path (this machine): `/Users/wajidali/Projects/folio-ds`

## Packages

| Package | Description |
| --- | --- |
| [`@folio-ds/tokens`](./packages/tokens) | Color, space, type, radius, elevation, motion + CSS variable export |
| [`@folio-ds/react`](./packages/react) | Web primitives (26): Button, IconButton, TextField, TextArea, SearchField, Badge, Chip, Card, Switch, Checkbox, Radio, Avatar, Spinner, Skeleton, Alert, ProgressBar, Divider, ListItem, Tabs, Modal, Slider, Select, Toast, Tooltip, Accordion, EmptyState |
| [`@folio-ds/react-native`](./packages/react-native) | Mobile parity for the same 26 primitives |
| [`@folio-ds/docs`](./apps/docs) | Storybook documentation |
| [`@folio-ds/mcp-server`](./packages/mcp-server) | MCP server for AI agents (list/API/usage/tokens) |

## Run Folio DS

```bash
cd /Users/wajidali/Projects/folio-ds
# or: git clone https://github.com/gcu-wajid-ali/folio-ds.git && cd folio-ds

npm install
npm run build
npm test
npm run storybook
```

Storybook: [http://localhost:6006](http://localhost:6006)

Published Storybook (GitHub Pages): [https://gcu-wajid-ali.github.io/folio-ds/](https://gcu-wajid-ali.github.io/folio-ds/)

### Storybook preview

![Folio DS Storybook — components sidebar and Card With Action story](./docs/images/storybook-components.png)

### Dark theme

Use the Storybook toolbar **Theme → Dark** to preview `data-folio-theme="dark"` semantic tokens (surfaces, text, feedback). The canvas background switches with the theme.

![Folio DS Storybook — dark theme Card demo](./docs/images/storybook-dark-demo.png)

### Accordion and EmptyState

![Folio DS Storybook — Accordion First Open](./docs/images/storybook-accordion.png)

![Folio DS Storybook — EmptyState with action](./docs/images/storybook-emptystate.png)

### MCP server (for Cursor / Agent Bench)

```bash
cd /Users/wajidali/Projects/folio-ds
npm run build -w @folio-ds/mcp-server
```

Server entry: `packages/mcp-server/dist/index.js`

Tools: `list_components`, `get_component_api`, `generate_usage`, `search_tokens`.

Cursor config example (also see [docs/mcp.md](./docs/mcp.md)):

```json
{
  "mcpServers": {
    "folio-ds": {
      "command": "node",
      "args": ["/Users/wajidali/Projects/folio-ds/packages/mcp-server/dist/index.js"]
    }
  }
}
```

## Run Agent Bench (sibling AI project)

Agent Bench is a separate repo: local AI agent workbench with traces and evals. It can use Folio DS MCP tools.

```bash
cd /Users/wajidali/Projects/agent-bench
# or: git clone https://github.com/gcu-wajid-ali/agent-bench.git && cd agent-bench

npm install
npm run build
npm test

# LLM mode — start Ollama server first (not Docker; docker compose in RAG-Chatbot is for ChromaDB only)
ollama serve
# other terminal:
ollama pull llama3.2
export AGENT_PLANNER=llm

# terminal 1
npm run dev:api

# terminal 2
npm run dev:web
```

UI: [http://localhost:5173](http://localhost:5173) · API: [http://localhost:8787/health](http://localhost:8787/health)

Point Agent Bench at this Folio DS MCP server:

```bash
export FOLIO_MCP_PATH=/Users/wajidali/Projects/folio-ds/packages/mcp-server/dist/index.js
cd /Users/wajidali/Projects/agent-bench
npm run dev:api
```

Repo: [github.com/gcu-wajid-ali/agent-bench](https://github.com/gcu-wajid-ali/agent-bench)

## Architecture ideas (high level)

Inspired by how mature systems are usually organized — not by copying any private implementation:

- Foundations / tokens as the single source of truth
- Platform packages that consume tokens (web CSS variables vs RN StyleSheet numbers)
- Atomic-style components with Storybook docs and accessibility affordances
- Automated typecheck, unit tests, and Storybook build in CI

## Usage (web)

```tsx
import '@folio-ds/tokens/css';
import '@folio-ds/react/styles.css';
import { Button, TextField, Card } from '@folio-ds/react';

export function Example() {
  return (
    <Card title="Welcome">
      <TextField label="Email" placeholder="you@example.com" />
      <Button>Continue</Button>
    </Card>
  );
}
```

## Usage (React Native)

```tsx
import { Button, TextField, Card } from '@folio-ds/react-native';

export function Example() {
  return (
    <Card title="Welcome">
      <TextField label="Email" placeholder="you@example.com" />
      <Button>Continue</Button>
    </Card>
  );
}
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run build` | Build tokens, react, react-native, mcp-server |
| `npm test` | Vitest + Testing Library (web) |
| `npm run typecheck` | TypeScript across workspaces |
| `npm run storybook` | Local docs |
| `npm run build-storybook` | Static Storybook output |

## Roadmap

- [x] Theme switching (light / dark)
- [x] Select / denser form patterns
- RN example Expo app
- Chromatic / visual regression
- Optional LLM-backed `generate_usage` variants
- Publish packages to npm under `@folio-ds/*`

## License

MIT © Wajid Ali
