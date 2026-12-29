// Use the two self-contained, publicly bundled files. No development server.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const tests = ['connection', 'trek', 'coast', 'controls'];
const chosen = process.argv.length > 2 ? process.argv.slice(2) : tests;
for (const test of chosen) {
  if (![...tests, 'lights'].includes(test)) throw Error('Unknown walk test: ' + test);
  console.log('Running', test);
  const result = spawnSync(process.execPath,
    ['current/experiments/riverday/reach/' + test + '.test.mjs', 'review-' + test], {
      cwd: fileURLToPath(new URL('../', import.meta.url)),
      env: { ...process.env, HTML: 'play/current.html' },
      stdio: 'inherit'
    });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
  console.log('OK', test);
}
