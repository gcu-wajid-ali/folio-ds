import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  // No shebang banner: ESM + shebang breaks `node dist/index.js` when not first byte.
  // Cursor/MCP invoke with `node …/dist/index.js` explicitly.
  external: ['@folio-ds/tokens', '@modelcontextprotocol/sdk', 'zod'],
});
