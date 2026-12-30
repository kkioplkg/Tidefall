import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {frame,Draw} from './mesh.js';
import {harvestPlan} from './field-life.js';
import {northPlots,firstSeed} from './field-plan.js';
import {northPlot} from './field-margins.js';
import {plots} from './farm-plan.js';

const {abs,sin,cos,min,max,hypot}=Math;
let rows=0,room=Infinity,points=0;
for(let [i,plot] of northPlots.entries()){
 const [x,z,w,d,a]=plot,g=new Draw('parcel');
 rows+=northPlot(g,plot,firstSeed+i).length;
 assert(g.p.length===g.c.length&&g.p.every(Number.isFinite)&&g.c.every(Number.isFinite));
 for(let j=0;j<g.p.length;j+=3){
    const u=g.p[j]-x,v=g.p[j+2]-z;
    room=min(room,w/2-abs(u*cos(a)-v*sin(a)),d/2-abs(u*sin(a)+v*cos(a)));
    points++
 }
}
assert(room>.12&&rows>140);
const plan=harvestPlan(frame(-231.742,-1911.216));
const sample=[];
let prior;
for(let k=-850;k<=850;k++){
 const pose=plan.pose(plan.travel*k/850);
 const {x,z,y,yaw}=pose;
 if(prior)assert(hypot(x-prior.x,z-prior.z,y-prior.y)<.076&&cos(yaw-prior.yaw)>.98);
 prior=pose;
 sample.push([x,z])
}
const times=[419,420,734,758,858,932,935,980,1030,1169];
for(const day of [0,4]){
 const event={start:945+day*1440,end:1000+day*1440};
 const work=times.map(m=>plan.phase({t:m+day*1440,m,event,rain:0})!==null);
 assert.deepEqual(work,[false,true,true,false,true,true,false,false,false,false])
}

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('field-life','?still&seed=331');
try{
 const out=await tab.evaluate(({sample,north,south})=>{
    const {draw,aim,who:r,ground,model,cal}=river;
    const g=model.game,job=g.seam.gardener;
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' / '+ground.reason)};
    const rows=aim(-231.09,4.581,-1920.24,-225.652,4.793,-1923.247,57,.579);
    const tag=aim(-226.026,4.968,-1920.389,-224.326,4.279,-1921.792,62,.552);
    const door=aim(-227.219,4.968,-1886.937,-223.898,4.211,-1884.814,56,.548);
    const parked=g.scene.getObjectByName('Rake beside the spade');
    const shifts=[];
    for(let m of [2174,931,934.5,935,969,1169,1390]){
       draw(m>=934&&m<970?door:rows,m,12);
       check(parked.visible!==job.root.visible,'one rake '+m);
       shifts.push([m,job.root.visible,+job.root.position.z.toFixed(2)])
    }
    check(r.place(tag)&&r.action()?.label.includes('菜苗箱'),'accessible seed tray');
    for(let [x,z] of sample)
       check(Number.isFinite(ground.probe(x,z,'street',3.24,.323)),'garden path '+[x,z]);
    draw(rows,2174,12);
    const root=job.root,rake=root.getObjectByName('Ash rake'),iron=root.getObjectByName('Iron teeth');
    let grip=0,low=99,high=-99;
    for(let i=0;i<=360;i++){
       job.draw(cal.sample(2174,'auric'),i/60);
       root.updateWorldMatrix(true,true);
       for(let s of ['L','R']){
          const hand=root.getObjectByName(root.name+'_'+s+'_Wrist');
          const v=rake.worldToLocal(hand.getWorldPosition(root.position.clone()));
          grip=Math.max(grip,Math.hypot(v.x,v.z));
          check(v.y>.91&&v.y<1.45,'hands on the shaft')
       }
       const point=iron.localToWorld(root.position.clone().set(0,-.011,-.007));
       const level=point.y-root.position.y;
       low=Math.min(low,level);high=Math.max(high,level)
    }

    // A cut can cross two kilometres in one draw. Check the actual uniforms
    // and the image on the first frame back, with no intermediate update.
    const rings=g.scene.children.filter(o=>o.name==='Sunnybank · summer grain');
    check(rings.length===2,'reused crop rings');
    const cameras={
       north:aim(-348.793,4.968,-1903.44,-366.944,4.192,-1971.249,63,.438),
       south:aim(-921,4.91,-65,-350,10,-1180,64,.39),
       tower:aim(-355.36,572.93,-1210.33,-884,0,-2780,62,.111)
    };
    const snap=document.createElement('canvas');
    const canvas=document.getElementById('world');
    snap.width=canvas.width;snap.height=canvas.height;
    const pixels=snap.width*snap.height;
    const ctx=snap.getContext('2d',{willReadFrequently:true}),frames={},diff=[];
    for(let id of ['north','tower','south','north','south','tower','north','tower','south']){
       draw(cameras[id],2174,12);
       const target=id==='north'?north:south;
       for(let ring of rings){
          check(ring.visible===(id!=='tower'),'height cut '+id);
          if(!ring.visible)continue;
          const {field,northern}=ring.material.uniforms;
          check(northern.value===+(id==='north'),'stale grain shade '+id);
          check(target.every(([x,z],j)=>field.value[j].x===x&&field.value[j].y===z),'survey '+id)
       }
       ctx.drawImage(canvas,0,0);
       const data=ctx.getImageData(0,0,snap.width,snap.height).data;
       if(!frames[id]){
          const lo=data.find((v,i)=>i%4===0&&v<91);
          const hi=data.find((v,i)=>i%4===0&&v>169);
          check(lo!==undefined&&hi!==undefined,'nonempty reference '+id);
          frames[id]=data;continue
       }
       let error=0,different=0;
       for(let i=0;i<data.length;i+=4){
          const d0=Math.abs(data[i]-frames[id][i]);
          const d1=Math.abs(data[i+1]-frames[id][i+1]);
          const d2=Math.abs(data[i+2]-frames[id][i+2]);
          if(Math.max(d0,d1,d2)>24)different++;
          error+=d0+d1+d2
       }
       diff.push([id,+(error/(pixels*3)).toFixed(6),different])
    }
    const warm=g.list.find(o=>o.userData.role==='greenhouse lighting');
    const glow=[];
    for(let m of [2174,1169,1390]){
       draw(aim(-560,90,-60,-950,0,-260,60,.3),m,12);
       glow.push(warm.visible)
    }
    draw(aim(-943.15,4.91,-186,-955,5.462,-186,64,.823),1169,12);
    check(!warm.visible,'only scatter behind distant glass');
    return {shifts,diff,pixels,grip,low,high,glow}
 },{sample,north:northPlots,south:plots});
 Object.assign(report,out,{room,rows,points,samples:sample.length});
 console.log({...out,room,rows,points,samples:sample.length});
 assert.deepEqual(out.shifts.map(a=>a[1]),[true,true,true,false,false,false,false]);
 assert.deepEqual(out.glow,[false,true,false]);
 assert(out.grip<.086&&out.high>.106&&out.low>-.009&&out.low<.008);
 assert(out.diff.length===6&&out.diff.every(([,e,n])=>e<1&&n<out.pixels*.0078));
 assert.deepEqual(report.issues,[])
}finally{await finish()}
