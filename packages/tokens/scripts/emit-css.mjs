import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, '..', 'dist');
const mod = await import(pathToFileURL(join(dist, 'index.js')).href);

mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, 'tokens.css'), mod.cssVariablesAsString('folio'));
console.log('Wrote dist/tokens.css');
