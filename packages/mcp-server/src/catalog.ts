import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { color, space, radius, fontSize, fontFamily } from '@folio-ds/tokens';

export type ComponentProp = {
  name: string;
  type: string;
  required?: boolean;
  default?: string;
  notes?: string;
  platforms?: Array<'web' | 'native'>;
};

export type ComponentEntry = {
  name: string;
  platforms: Array<'web' | 'native'>;
  summary: string;
  props: ComponentProp[];
  webImport: string;
  nativeImport: string;
  webExample: string;
  nativeExample: string;
};

export type Catalog = {
  name: string;
  version: string;
  packages: { web: string; native: string; tokens: string };
  components: ComponentEntry[];
};

const root = dirname(fileURLToPath(import.meta.url));

export function loadCatalog(): Catalog {
  const candidates = [
    join(root, 'data/catalog.json'),
    join(root, '../data/catalog.json'),
    join(root, '../../data/catalog.json'),
  ];

  for (const path of candidates) {
    try {
      return JSON.parse(readFileSync(path, 'utf8')) as Catalog;
    } catch {
      // try next
    }
  }

  throw new Error('Folio DS catalog.json not found');
}

export function findComponent(catalog: Catalog, name: string): ComponentEntry | undefined {
  const needle = name.trim().toLowerCase();
  return catalog.components.find((c) => c.name.toLowerCase() === needle);
}

export function searchComponents(catalog: Catalog, query: string): ComponentEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return catalog.components;
  return catalog.components.filter((c) => {
    const hay = `${c.name} ${c.summary} ${c.props.map((p) => p.name).join(' ')}`.toLowerCase();
    return hay.includes(q);
  });
}

export type TokenHit = {
  path: string;
  value: string;
};

export function searchTokens(query: string): TokenHit[] {
  const q = query.trim().toLowerCase();
  const hits: TokenHit[] = [];

  const walk = (obj: Record<string, unknown>, path: string[]) => {
    for (const [key, value] of Object.entries(obj)) {
      const next = [...path, key];
      if (typeof value === 'string') {
        const joined = next.join('.');
        if (!q || joined.toLowerCase().includes(q) || value.toLowerCase().includes(q)) {
          hits.push({ path: joined, value });
        }
      } else if (value && typeof value === 'object') {
        walk(value as Record<string, unknown>, next);
      }
    }
  };

  walk(
    {
      color,
      space,
      radius,
      fontSize,
      fontFamily,
    } as Record<string, unknown>,
    [],
  );

  return hits.slice(0, 50);
}

export function generateUsage(
  component: ComponentEntry,
  platform: 'web' | 'native',
  intent?: string,
): string {
  const pkg = platform === 'web' ? '@folio-ds/react' : '@folio-ds/react-native';
  const importLine = platform === 'web' ? component.webImport : component.nativeImport;
  const example = platform === 'web' ? component.webExample : component.nativeExample;
  const styles =
    platform === 'web'
      ? `import '@folio-ds/tokens/css';\nimport '@folio-ds/react/styles.css';\n`
      : '';

  const intentLine = intent?.trim()
    ? `// Intent: ${intent.trim()}\n`
    : '';

  return `${intentLine}// Folio DS — ${component.name} (${platform})
${styles}${importLine}

export function Example() {
  return (
    ${example}
  );
}

// Package: ${pkg}
// Summary: ${component.summary}
`;
}
