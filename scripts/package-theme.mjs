import { copyFile, mkdir } from 'node:fs/promises';
const dist = new URL('../dist/default/', import.meta.url);
await mkdir(dist, { recursive: true });
await copyFile(new URL('../themes/default/theme.json', import.meta.url), new URL('theme.json', dist));
console.log('Theme package ready: dist/default/');
