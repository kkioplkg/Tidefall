// v13 combines the estuary and the river city in a single offline page.
// Run from current/ via the repository's tools/build.mjs.
import fs from 'node:fs';
import { build } from 'esbuild';
import { continualShell } from './reach/shell.mjs';
import { meadowShell } from './wind/shell.mjs';

const file = name => new URL(name, import.meta.url);
const read = name => fs.readFileSync(file(name), 'utf8');
const type = fs.readFileSync(file('../../../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-500-normal.woff2')).toString('base64');
const sample = process.argv.includes('--sample');
const result = await build({
  absWorkingDir: process.cwd(), entryPoints: ['experiments/riverday/main.js'], bundle: true, write: false,
  define: { __TIDEFALL_STREET_TEST__: String(sample), __TIDEFALL_REACH__: 'true', __TIDEFALL_WIND__: 'true' },
  target: 'es2022', format: 'iife', minify: true, legalComments: 'inline', charset: 'utf8'
});
const image = fs.readFileSync(file('wind/cover.jpg')).toString('base64');
const shell = continualShell(meadowShell(read('shell.html'), image));
export const html = shell
  .replace('#TYPE#', type)
  .replace('#STYLE#', () => read('style.css'))
  .replace('#GAME#', () => result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'));

if (sample) {
  fs.mkdirSync(file('../../../qa/'), { recursive: true });
  fs.writeFileSync(file('../../../qa/street-sample.html'), html);
}
