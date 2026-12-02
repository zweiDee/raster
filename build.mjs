import { build } from 'esbuild';
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8'));
const banner = `/* Raster v${version} · Studio Zweidee · github.com/zweiDee/raster */`;

await build({
  entryPoints: ['src/index.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2019'],
  outfile: 'dist/raster.min.js',
  define: { __VERSION__: JSON.stringify(version) },
  banner: { js: banner },
});

await build({
  entryPoints: ['src/css/raster.css'],
  bundle: true,
  minify: true,
  outfile: 'dist/raster.min.css',
  banner: { css: banner },
});

console.log(`Raster v${version} gebaut.`);
