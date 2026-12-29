// Offline contributor checks. No GPU required. Use --places to find stops
// or supply one itinerary exported from the walk table as the argument.
import assert from 'node:assert/strict';
import {buildSync} from 'esbuild';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

function gazetteer(){
 const pack=buildSync({stdin:{resolveDir:process.cwd(),contents:`
  export {northPages} from './src/seam-addresses.js';
  export {districts} from './src/north-plan.js';
  export {canVisit,readWalk,decodeDraft,maxFile} from './src/walk-schema.js';
 `},platform:'node',bundle:true,format:'cjs',write:false});
 const mod={};new Function('module',pack.outputFiles[0].text)(mod);
 return mod.exports
}
export function checkWalks(file='src/walks.json',{places=false,quiet=false}={}){
 const {northPages,districts,canVisit,readWalk,decodeDraft,maxFile}=gazetteer();
 const raw=northPages.filter(canVisit),catalog=new Map(raw.map(q=>[q.id,q]));
 const names=new Map(districts.map(q=>[q.id,q.name]));
 const available=raw.map(({id,title,label,x,z,ward})=>({id,title,label,x,z,district:names.get(ward)}));
 assert.equal(catalog.size,available.length,'Two stops have the same id');
 if(places)for(const q of available)console.log(q.id.padEnd(15),q.title.padEnd(10),q.district,q.x.toFixed(2),q.z.toFixed(2));
 const content=readFileSync(file,'utf8').replace(/^\ufeff/,'');
 const original=JSON.parse(content),builtins=Array.isArray(original);
 if(!builtins){
    assert(resolve(file)!==resolve('src/walks.json'),'游戏路线册应当是数组');
    assert(Buffer.byteLength(content,'utf8')<=maxFile,'单条路线不能超过 32 KB')
 }
 const rows=builtins?original:[decodeDraft(content,catalog)];
 assert(rows.length,'至少保留一条路线');
 const ids=new Set(),used=new Set();
 for(const [i,row]of rows.entries()){
    let q;
    try{q=readWalk(row,catalog)}catch(e){throw Error('路线 '+(i+1)+'　'+e.message)}
    assert.deepEqual(q,builtins?row:original,'路线只含 id、title、en、hue 和 stops。每站只含 at 和 look。请去掉多余字段和前后空白。');
    assert(!ids.has(q.id),'路线 id 重复 '+q.id);
    ids.add(q.id);
    for(const stop of q.stops)used.add(stop.at);
    if(!quiet)console.log(q.id.padEnd(12),q.title,q.stops.map(p=>catalog.get(p.at).title).join(' → '))
 }
 if(!quiet)console.log(rows.length+' 条路线，'+used.size+' 个不同地点，'+catalog.size+' 个可选地址');
 return {rows,available}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 try{checkWalks(process.argv.slice(2).find(v=>v!=='--places'),{places:process.argv.includes('--places')})}
 catch(e){console.error(e.message);process.exitCode=1}
}
