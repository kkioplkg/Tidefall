import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const entries = new Map([
  ['current', '../current/experiments/riverday/build.mjs'],
  ['legacy', '../legacy/tools/build.mjs']
]);
const names = process.argv.length > 2 ? process.argv.slice(2) : [...entries.keys()];
if (names.some(name => !entries.has(name))) throw Error('Expected current or legacy');
fs.mkdirSync(new URL('play/', root), { recursive: true });
for (const name of names) {
  // Each game's imports, relative inputs and checks run against its own tree.
  process.chdir(fileURLToPath(new URL(name + '/', root)));
  const { html } = await import(entries.get(name));
  if (!html || !html.includes('</html>')) throw Error('Missing document in ' + name);
  const out = new URL('play/' + name + '.html', root);
  const temp = new URL(out.href + '.next');
  fs.writeFileSync(temp, html);
  fs.renameSync(temp, out);
  console.log(name, Buffer.byteLength(html), 'bytes', createHash('sha256').update(html).digest('hex'));
}
