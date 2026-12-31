import { cpSync, rmSync } from 'node:fs';

import { page } from './src/page';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
await Bun.write('dist/index.html', page(await Bun.file('src/axe.svg').text()));
await Bun.build({ entrypoints: ['src/styles.css'], outdir: 'dist', minify: true, loader: { '.woff': 'file', '.woff2': 'file' } });
