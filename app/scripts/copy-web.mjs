// Copies the game from the repo root into www/ so Capacitor can bundle it.
import { mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const www = join(here, '..', 'www');
mkdirSync(www, { recursive: true });
for (const f of ['index.html', 'config.js']) copyFileSync(join(root, f), join(www, f));
console.log('Copied index.html and config.js into app/www');
