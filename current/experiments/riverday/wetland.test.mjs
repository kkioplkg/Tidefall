import assert from 'node:assert/strict';
import {Draw} from './mesh.js';
import {bankHeight} from './reserve.js';
import {marshFan,bulrush} from './wetland.js';
import {flight} from './darter.js';
import {start} from './look.mjs';
import {strolls} from './strolls.js';
import {launch,shore} from './slipway.js';

// Roots under the undulating bed. Seven independent blades, no filled cap.
const pad=new Draw('reed test');
marshFan(pad,-479.6,-86,.72,.42);
assert.equal(pad.i.length/3,35);
for(let i=0;i<7;i++){
 const [x,y,z]=pad.p.slice(33*i,33*i+3);
 const tip=pad.p.slice(33*i+27,33*i+30);
 assert(y<bankHeight(x,z)&&tip[1]>y+.37);
 assert(pad.p.slice(33*i,33*i+33).every(Number.isFinite))
}
const empty=new Draw('boat lane');
const [u,v]=shore(launch.u,9);
marshFan(empty,u,v,.57,.29);
bulrush(empty,u,v,.267,1.23,true,.74,1);
assert.equal(empty.i.length,0,'no stems in launch lane');
for(let n=-800;n<=2400;n++){
 const a=flight(n/100),b=flight((n+1)/100);
 assert(a.along>=0&&a.along<=1&&a.rise>=-1e-6&&a.rise<.244);
 assert(Math.hypot(a.along-b.along,a.rise-b.rise,a.depth-b.depth)<.012);
 assert(Math.cos(a.yaw-b.yaw)>.996)
}
assert.equal(flight(0).along,0);
assert.equal(flight(6).along,1);
assert.equal(flight(12).along,0);

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:page,report,finish}=await start('wetland','?still&seed=331');
try{
 const views=Object.entries(strolls).filter(([s])=>s.startsWith('sedge-')).map(([s,[,v]])=>[s,v]);
 assert(views.length>=7);
 const summary=await page.evaluate(views=>{
    const {model,who:r,draw}=river,g=model.game;
    const check=(ok,msg)=>{if(!ok)throw Error(msg)};
    const near=g.scene.getObjectByName('Mirror lake · oxeyes'),visitor=g.scene.getObjectByName('Mirror lake · between two stems');
    const arcs=g.list.filter(o=>o.userData.role==='rushes');
    check(near&&visitor&&arcs.length===8,'shore drawing groups');
    for(const [name,v] of views){
       check(r.place(v)&&Math.hypot(r.p.x-v.x,r.p.z-v.z)<.01,'cannot stand at '+name)
    }
    const v=views.find(([name])=>name==='sedge-point')[1];
    const phases=[];
    for(const [q,width] of [[0,41],[1,53],[2,61]]){
       model.resize(960,600,q);
       draw(v,2174,12);
       const n=arcs.filter(o=>o.visible).length;
       check(n>0&&n<8&&near.visible&&near.geometry.instanceCount===width**2,'detailed shore');
       check(arcs.every(o=>o.layers.isEnabled(2)),'mirror layer');
       phases.push({q,n,width})
    }
    const pos=t=>{draw(v,2174,t);check(visitor.visible,'sunny day');return visitor.position.clone()};
    const a=pos(0),b=pos(6),c=pos(12);
    check(a.distanceTo(c)<.001&&a.distanceTo(b)>1&&a.distanceTo(b)<1.08,'both perches');
    const mid=pos(3.93);
    check(mid.y>Math.max(a.y,b.y)+.08,'takeoff');
    draw(v,1320,13);check(!visitor.visible,'dusk');
    const shower=river.cal.report(0,'quay').e;
    draw(v,shower.peak,14);check(!visitor.visible,'shower');
    draw({...v,y:65},2174,15);
    check(!near.visible&&!visitor.visible,'high camera');
    return {phases,positions:views.length,distance:a.distanceTo(b),rise:mid.y-a.y}
 },views);
 report.result=summary;console.log(summary);assert.deepEqual(report.issues,[])
}finally{await finish()}
