import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const manifest = JSON.parse(read('themes/default/theme.json'));
const tokens = read('themes/default/tokens.css');
test('manifest identifies a self-contained theme API v1 package', () => {
  assert.equal(manifest.id, 'default');
  assert.equal(manifest.compatibility.themeApi, 1);
  assert.equal(manifest.stylesheet, 'theme.css');
  assert.deepEqual(manifest.modes, ['light', 'dark']);
});
test('theme entry imports exist and avoids global Preflight and class scanning', () => {
  const css = read('themes/default/theme.css');
  assert(!css.includes('tailwindcss/preflight'));
  assert(css.includes('source(none)'));
  for (const match of css.matchAll(/@import "(\.[^"]+)"/g)) {
    assert(existsSync(new URL('../themes/default/' + match[1], import.meta.url)), match[1]);
  }
});
test('both modes define foreground, surface, action and focus colours', () => {
  for (const selector of ['[data-vws-theme="default"]', '[data-vws-theme="default"][data-vws-mode="dark"]']) {
    const block = tokens.split(selector + ' {')[1]?.split('}')[0];
    assert(block, selector);
    for (const token of ['background','surface','text','text-muted','primary','on-primary','danger','on-danger','focus','control-border']) {
      assert(block.includes('--vws-' + token + ':'), token);
    }
  }
});
test('preview uses public semantic classes and the compiled stylesheet', () => {
  const html = read('preview/index.html');
  assert(html.includes('../dist/default/theme.css'));
  assert(html.includes('data-vws-theme="default"'));
  for (const part of ['card','card-header','card-body','button','input','table','badge']) {
    assert(html.includes('vws-' + part), part);
  }
});
test('default text and button colour pairs meet WCAG 4.5:1 text contrast target', () => {
  const luminance = hex => {
    const channels = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255)
      .map(x => x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4);
    return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
  };
  const ratio = (a,b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x,y) + .05) / (Math.min(x,y) + .05);
  };
  for (const selector of ['[data-vws-theme="default"]', '[data-vws-theme="default"][data-vws-mode="dark"]']) {
    const block = tokens.split(selector + ' {')[1].split('}')[0];
    const values = Object.fromEntries(Array.from(block.matchAll(/--vws-([\w-]+):\s*(#[\da-f]{6});/gi), m => [m[1],m[2]]));
    for (const [a,b] of [['text','surface'],['text','background'],['text-muted','surface'],['text-muted','background'],['on-primary','primary'],['on-primary','primary-hover'],['on-danger','danger'],['on-danger','danger-hover'],['success','success-surface'],['danger','surface']]) {
      assert(ratio(values[a],values[b]) >= 4.5, selector + ': ' + a + '/' + b);
    }
  }
});

test('metadata layouts use host-level grid tracks and reset nested spans', () => {
  const css = read('foundation/layout.css');
  assert.match(css, /\.vws-layout-row\s*\{[^}]*repeat\(12, minmax\(0, 1fr\)\)/);
  assert.match(css, /\.vws-layout-row\s*>\s*\*\s*\{[^}]*--vws-span-base: 12;/);
  for (const [name, width] of [['sm', 40], ['md', 48], ['lg', 64], ['xl', 80], ['2xl', 96]]) {
    assert(css.includes('--vws-span-' + name + ': initial;'));
    assert(css.includes('@media (min-width: ' + width + 'rem)'));
    assert(css.includes('grid-column: span var(--vws-span-' + name));
  }
  const html = read('preview/index.html');
  assert.match(html, /<container-row class="vws-layout-row">\s*<container-col class="vws-layout-column"/);
});
