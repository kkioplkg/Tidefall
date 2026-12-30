import assert from 'node:assert/strict';
import {swimming} from './lake-birds.js';
import {openLake} from './slipway.js';
import {bankHeight} from './reserve.js';
import {start} from './look.mjs';

// Cover two round trips. Include the extremities of the beaks and tails,
// not just each centre point, in both shallows and rowing clearance.
let spacing=Infinity,h0=0,h1=-10;
for(let n=0;n<7200;n++){
 const birds=[0,1,2].map(i=>swimming(n*.025,i));
 for(let i=0;i<3;i++){
    const {x,z,yaw}=birds[i];
    for(let j=0;j<i;j++)spacing=Math.min(spacing,Math.hypot(x-birds[j].x,z-birds[j].z));
    for(let u of [-.201,.201])for(let v of [-.538,.516]){
       const X=x+u*Math.cos(yaw)+v*Math.sin(yaw),Z=z-u*Math.sin(yaw)+v*Math.cos(yaw);
       const h=bankHeight(X,Z);
       h0=Math.min(h0,h);h1=Math.max(h1,h);
       assert(!openLake(X,Z),'grebe in rowing water')
    }
 }
}
assert(spacing>.5&&h0>-.8&&h1<-.17);

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('lake-life','?still&seed=331');
try{
 const result=await tab.evaluate(()=>{
    const {who:r,ground,draw,aim,model}=river;
    const g=model.game,people=g.company.filter(o=>o.area==='lake');
    const path=people.filter(o=>o.group==='Gravel path');
    const through=people.filter(o=>o.job?.route===g.trails[1]);
    const west=aim(-392,4.999,-97,-520,5,-120,62,.8);
    const painting=aim(-399.463,4.91,-94.056,-401.216,4.193,-94.728,41,.44);
    const lunch=aim(-404.471,4.743,-98.037,-407.671,3.617,-98.453,61,.492);
    const mark=g.scene.getObjectByName('The youngest one');
    const chair=g.sitting.find(s=>s.id.startsWith('seat.Lunch at the bend.'));
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+[r.p.x,r.p.z,r.action()?.label,ground.reason])};
    check(path.length===2&&chair&&mark,'lake fixtures');
    check(through.length===2&&through.some(o=>o.name==='Olivier'),'two lake shifts');
    const pooled=g.visitors.jobs.filter(o=>o.route===g.trails[1]);
    check(pooled.length===5&&pooled.every(job=>through.every(o=>o.job.a!==job.a)),'duplicate walkers');
    const rows=[],full=[];
    for(let m of [2174,1169,984,1390,2174]){
       draw(west,m,12);
       const present=people.filter(o=>o.root.visible);
       full.push(present.length);
       // Keep the original six-person outing intact, separately from
       // passers-by on the two long, all-weather circuits.
       const here=present.filter(o=>!through.includes(o));
       const pairs=here.filter(o=>here.some(b=>b!==o&&b.group===o.group));
       rows.push([m,here.length,here.filter(o=>o.rest).length,pairs.length,here.filter(o=>!o.cover).length]);
       for(let a of present){
          a.root.updateWorldMatrix(true,true);
          a.root.traverse(b=>check(b.matrixWorld.elements.every(Number.isFinite),a.name+' '+b.name))
       }
    }
    let cover=0;
    for(const walker of through){
       const {x,z}=walker.pose(12);
       const view=aim(x+3,4.92,z+3,x,4.58,z,52,.5);
       const cap=g.rainCaps.filter(c=>c.root===walker.root);
       check(cap.length===1,'one canopy per person');
       const holder=cap[0].handle;
       for(const [m,wet] of [[2174,false],[936,false],[956,true],[984,true],[1007,true],[1025,false],[1169,false],[984,true]]){
          draw(view,m,12);
          const u=walker.root.position;
          check(walker.root.visible&&holder.visible===wet&&Math.hypot(u.x-x,u.z-z)<.001,'weather on the path '+m);
          check(!g.visitors.nearby.some(k=>Math.hypot(k.o.x-x,k.o.z-z)<.61),'second visitor on top');
          const crown=holder.localToWorld(u.clone().set(0,.68,0));
          if(wet){check(Math.hypot(crown.x-x,crown.z-z)<cap[0].r-.11&&crown.y-u.y>1.85,'exposed head');cover++}
       }
    }
    let overtake=Infinity;
    const westbound=through.find(o=>o.name==='Olivier');
    for(let t=0;t<544;t+=.083){
       const u=westbound.pose(t);
       for(const k of path){
          const v=k.pose(t);
          overtake=Math.min(overtake,Math.hypot(u.x-v.x,u.z-v.z))
       }
    }
    check(overtake>.70,'walkers overlapping');
    let clearance=Infinity,poses=0;
    for(let t=0;t<110;t+=.059){
       const [a,b]=path.map(o=>o.pose(t));
       for(let {x,y,z,yaw}of [a,b]){
          check(Number.isFinite(y+yaw+ground.probe(x,z,'street',3.24,.324)),'walk '+[t,x,z]);
          ++poses
       }
       clearance=Math.min(clearance,Math.hypot(a.x-b.x,a.z-b.z))
    }
    draw(painting,2174,12);
    check(r.place(painting)&&!mark.visible,'fresh page');
    const sketch=r.use();
    check(r.kept.thirdBird&&mark.visible,'third bird');
    draw(painting,984,47);
    check(mark.visible&&r.use()===sketch,'picture sheltered');
    draw(painting,1390,47);check(r.action()?.code!==sketch,'not out all night');
    draw(lunch,2174,12);
    check(r.place(lunch)&&chair.available()&&r.use()===chair.id,'chair access');
    check(r.mode==='sit'&&g.taken===chair,'seated');
    draw(lunch,984,12);check(chair.available()&&g.taken===chair,'hold through rain');
    r.use();draw(lunch,984,12);check(!chair.available()&&!g.taken,'after leaving');
    draw(lunch,2174,12);r.use();r.at('school',true);
    check(!g.taken&&r.mode==='walk','leave by map');
    return {rows,full,poses,clearance,cover,overtake,sketch,seat:chair.id}
 });
 Object.assign(report,result,{spacing,h0,h1});
 console.log({...result,spacing,h0,h1});
 assert.deepEqual(result.full,[7,5,4,1,7]);
 assert.equal(result.cover,8);
 assert.deepEqual(result.rows.map(o=>o[1]),[6,4,3,0,6]);
 for(const [,total,rest,paired]of result.rows){
    assert(rest>=total*.4&&paired>=total*.3)
 }
 assert.equal(result.rows[2][4],0);
 assert(result.clearance>.69&&result.poses>3600);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
