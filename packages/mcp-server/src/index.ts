#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
  findComponent,
  generateUsage,
  loadCatalog,
  searchComponents,
  searchTokens,
} from './catalog.js';

const catalog = loadCatalog();

const server = new McpServer({
  name: 'folio-ds',
  version: catalog.version,
});

server.registerTool(
  'list_components',
  {
    title: 'List Folio DS components',
    description:
      'List Folio DS UI components with summaries and supported platforms (web / React Native).',
    inputSchema: {
      query: z
        .string()
        .optional()
        .describe('Optional search query, e.g. "form", "progress", "modal"'),
    },
  },
  async ({ query }) => {
    const items = searchComponents(catalog, query ?? '').map((c) => ({
      name: c.name,
      summary: c.summary,
      platforms: c.platforms,
    }));

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              packageWeb: catalog.packages.web,
              packageNative: catalog.packages.native,
              count: items.length,
              components: items,
            },
            null,
            2,
          ),
        },
      ],
    };
  },
);

server.registerTool(
  'get_component_api',
  {
    title: 'Get Folio DS component API',
    description: 'Return props, imports, and examples for a Folio DS component.',
    inputSchema: {
      name: z.string().describe('Component name, e.g. Button, ProgressBar, Modal'),
    },
  },
  async ({ name }) => {
    const component = findComponent(catalog, name);
    if (!component) {
      return {
        content: [
          {
            type: 'text',
            text: `Unknown component "${name}". Use list_components to see available names.`,
          },
        ],
        isError: true,
      };
    }

    return {
      content: [{ type: 'text', text: JSON.stringify(component, null, 2) }],
    };
  },
);

server.registerTool(
  'generate_usage',
  {
    title: 'Generate Folio DS usage snippet',
    description:
      'Generate a ready-to-paste TypeScript/React usage snippet for a Folio DS component on web or React Native.',
    inputSchema: {
      name: z.string().describe('Component name'),
      platform: z.enum(['web', 'native']).default('web'),
      intent: z
        .string()
        .optional()
        .describe('Optional short intent note, e.g. "destructive confirm in settings"'),
    },
  },
  async ({ name, platform, intent }) => {
    const component = findComponent(catalog, name);
    if (!component) {
      return {
        content: [
          {
            type: 'text',
            text: `Unknown component "${name}". Use list_components to see available names.`,
          },
        ],
        isError: true,
      };
    }

    if (!component.platforms.includes(platform)) {
      return {
        content: [
          {
            type: 'text',
            text: `${component.name} does not support platform "${platform}".`,
          },
        ],
        isError: true,
      };
    }

    return {
      content: [{ type: 'text', text: generateUsage(component, platform, intent) }],
    };
  },
);

server.registerTool(
  'search_tokens',
  {
    title: 'Search Folio DS design tokens',
    description: 'Search Folio DS tokens (color, space, radius, typography).',
    inputSchema: {
      query: z
        .string()
        .describe('Token search query, e.g. "seafoam", "space", "radius"'),
    },
  },
  async ({ query }) => {
    const hits = searchTokens(query);
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(
            {
              package: catalog.packages.tokens,
              count: hits.length,
              tokens: hits,
            },
            null,
            2,
          ),
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error('Folio DS MCP server failed to start:', error);
  process.exit(1);
});
