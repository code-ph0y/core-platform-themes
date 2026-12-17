import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
test('release CSS is compiled and includes the public theme contract', () => {
  const css = read('dist/default/theme.css');
  assert(css.length > 1000);
  assert(!/@apply\b|@import\b|@tailwind\b/.test(css));
  for (const item of ['.vws-card','.vws-button-primary','.vws-input','.vws-table','.vws-sr-only','--vws-primary','data-vws-mode','data-vws-density']) {
    assert(css.includes(item), item);
  }
  assert.deepEqual(JSON.parse(read('dist/default/theme.json')), JSON.parse(read('themes/default/theme.json')));
});
