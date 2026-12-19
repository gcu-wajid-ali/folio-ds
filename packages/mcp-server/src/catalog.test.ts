import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  findComponent,
  generateUsage,
  loadCatalog,
  searchComponents,
  searchTokens,
} from './catalog.js';

test('catalog loads with expected components', () => {
  const catalog = loadCatalog();
  assert.ok(catalog.components.length >= 26);
  assert.equal(findComponent(catalog, 'Button')?.name, 'Button');
});

test('searchComponents finds progress', () => {
  const catalog = loadCatalog();
  const hits = searchComponents(catalog, 'progress');
  assert.ok(hits.some((h) => h.name === 'ProgressBar'));
});

test('generateUsage returns import + example', () => {
  const catalog = loadCatalog();
  const button = findComponent(catalog, 'Button');
  assert.ok(button);
  const code = generateUsage(button, 'web', 'primary CTA');
  assert.match(code, /@folio-ds\/react/);
  assert.match(code, /<Button/);
  assert.match(code, /primary CTA/);
});

test('searchTokens finds seafoam', () => {
  const hits = searchTokens('seafoam');
  assert.ok(hits.length > 0);
  assert.ok(hits.some((h) => h.path.includes('seafoam')));
});
