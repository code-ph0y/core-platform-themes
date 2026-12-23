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

test('release exposes metadata layout classes and responsive span properties', () => {
  const css = read('dist/default/theme.css');
  for (const item of ['.vws-layout-grid', '.vws-layout-row', '.vws-layout-column', 'repeat(12,minmax(0,1fr))',
    '--vws-span-base', '--vws-span-sm', '--vws-span-md', '--vws-span-lg', '--vws-span-xl', '--vws-span-2xl']) {
    assert(css.includes(item), item);
  }
});

test('compiled default theme includes shell, navigation, plugin and modal styles', () => {
  const css = read('dist/default/theme.css');
  for (const selector of ['.vws-page-layout', '.vws-sidebar-collapsed', '.vws-header', '.vws-login-page', '.vws-modal-window', '.vws-divider-label', '.vws-toast-container']) {
    assert(css.includes(selector), selector);
  }
});

test('release exposes card, dashboard, form and group-list styling hooks', () => {
  const css = read('dist/default/theme.css');
  for (const className of ['vws-dashboard-info-title', 'vws-dashboard-info-value', 'vws-dashboard-info-actions', 'vws-form-actions', 'vws-group-list-field', 'vws-button-outline-primary', 'vws-button-outline-danger']) {
    assert(css.includes('.' + className), className);
  }
});

test('release includes table surfaces, empty cells and empty states', () => {
  const css = read('dist/default/theme.css');
  for (const selector of ['.vws-table-surface', '.vws-table-cell-empty', '.vws-table-empty', '.vws-table-actions']) {
    assert(css.includes(selector), selector);
  }
});

test('release includes grouped multi-select and unavailable selection hooks', () => {
  const css = read('dist/default/theme.css');
  for (const selector of ['.vws-multi-select-toolbar', '.vws-multi-select-grid', '.vws-multi-select-option-selected', '.vws-multi-select-unavailable-item']) {
    assert(css.includes(selector), selector);
  }
});
