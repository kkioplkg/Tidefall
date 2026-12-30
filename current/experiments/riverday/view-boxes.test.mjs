import {start} from './look.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const poses=JSON.parse(fs.readFileSync('design/cameras.json','utf8'));
const {p,report,finish}=await start('view-boxes','?still&seed=331');
const keys=['bridge','sapphire','plaza','home-gable','lake-pier','lobby',
 'south-window','north-window','brass-house','brass-canopy','brass-peel','brass-window',
 'brass-table','wide','meadow-back','miette-front','inn-desk','glass-bay'];
try{
 const results=await p.evaluate(({cams})=>{
    const {model,aim,draw}=river,{engine,game:g,scene,camera}=model,api=g.views;
    const gl=engine.getContext();
    const read=dst=>gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,dst);
    const before=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);
    const after=new Uint8Array(before.length);
    const rows=[];
    const oldRender=engine.render;
    api.enabled=true;
    const initial=scene.children.map(o=>[o.visible,o.castShadow]);
    const mock=Error('stop here');
    engine.render=()=>{throw mock};
    try{api.paint(camera)}catch(e){if(e!==mock)throw e}finally{engine.render=oldRender}
    if(scene.children.some((o,i)=>o.visible!==initial[i][0]||o.castShadow!==initial[i][1]))
       throw Error('failed draw changed scene');
    for(let q of [1,0,2]){
       model.resize(gl.drawingBufferWidth,gl.drawingBufferHeight,q);
       for(let i=0;i<cams.length;i++){
          const [key,v]=cams[i],pose=aim(...v);
          const m=[1169,2174,988][(i+q)%3];
          const frame=(on)=>{
             api.enabled=on;
             // Force fresh renditions of the reflection and shadow even
             // on low quality. The same instant, sun and wind are used.
             draw(pose,m,6);
             engine.shadowMap.needsUpdate=true;
             const frame=draw(pose,m,12);
             read(on?after:before);
             return {draws:frame.draws,triangles:frame.triangles}
          };
          const a=frame(false),b=frame(true);
          let changed=0,max=0;
          for(let j=0;j<before.length;j++)if(before[j]!==after[j]){
             changed++;max=Math.max(max,Math.abs(after[j]-before[j]))
          }
          rows.push({key,m,q,a,b,changed,max});
       }
    }
    return {source:api.source,rows}
 },{cams:keys.map(k=>[k,poses[k]])});
 Object.assign(report,results);
 const diff=report.rows.filter(r=>r.changed||r.b.draws>r.a.draws||r.b.triangles>r.a.triangles);
 const total=(f,k)=>report.rows.reduce((n,r)=>n+r[f][k],0);
 const changes=k=>[total('a',k),total('b',k)];
 console.log({meshes:results.source,views:report.rows.length,draws:changes('draws'),
   triangles:changes('triangles'),mismatches:diff.length,first:diff.slice(0,2)});
 assert.equal(diff.length,0);
 assert.ok(total('b','draws')<total('a','draws'));
 assert.deepEqual(report.issues,[]);
}finally{await finish()}
