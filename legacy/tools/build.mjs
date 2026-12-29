// Rebuild the map edition from its own files. No parent directories,
// account, game installation, network request or Blender session required.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {engine,programmes,assemble} from './assemble.mjs';
import {checkWalks} from './check-walks.mjs';
checkWalks();
const j=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const take='assets/lake-score';
const mix=j('assets/score/night-bed.json');
assert.deepEqual(j('assets/score/cues.json'),[],'Expected the map source package');
const ids=[];
for(const {id,sha256,sec}of j(take+'/cues.json')){
 assert(/^[a-z]+$/.test(id)&&!ids.includes(id),'unique track ID');
 const file=fs.readFileSync(take+'/'+id+'.opus');
 assert.equal(createHash('sha256').update(file).digest('hex'),sha256,id);
 if(mix.sourceCue===id)assert(sec>=mix.seconds);
 ids.push(id);
}
assert(ids.includes(mix.sourceCue)&&ids.includes('bloom'));
const art=fs.readFileSync('assets/starmere.jpg').toString('base64');
export const html=assemble(await engine(),art,programmes([take]));
