// End-to-end continuous navigation. Drive the same controls as real play,
// with a deterministic clock, so a full round trip fits in a short test.
import {start} from '../look.mjs';
import assert from 'node:assert/strict';
const {p,report,finish}=await start(process.argv[2]||'reach-check','?walk=sea&at=1169#origin');
const e=(...args)=>p.evaluate(...args);
try{
 assert.equal(await e(()=>river.map.pin),'park');
 const result=await e(()=>{const {who:r,map,marks}=river,p=r.p,g=map.guidePath,trips=[];const masks=marks.map(m=>{if(!r.at(m.id,true))throw Error(m.id);return {...m,pose:r.view()}});
 const begin=()=>({x:p.x,z:p.z,y:p.y,a:p.a,b:p.b,fov:p.fov,shift:p.shift});
 r.at('origin',true);let frames=0;const quick=()=>{for(let j=0;j<900&&r.mode!=='walk';j++)r.update(1/30,frames/30)},dt=1/30;const advance=()=>{frames++;map.tick()};
 for(const dir of ['sea','home']){
   r.stop();map.trace(dir);
   let prev=null,found=[],transfer=[],bad=0,fr=0;
   const leg={dir,found,transfer};trips.push(leg);
   while(map.pin&&fr++<52000){
      const id=map.pin,d=marks.find(m=>m.id===id);
      if(id!==prev){found.push(id);prev=id;bad=0}
      const q=g.get(p,d);if(q.link&&q.link===r.action()?.code){transfer.push(r.use());quick();advance();continue}
      const last=begin();p.a=Math.atan2(p.x-q.target.x,p.z-q.target.z);r.update(dt,frames/30,0,1,0,true);advance();
      if(Math.hypot(p.x-last.x,p.z-last.z)<.005)bad++;else bad=0;
      if(bad>50){leg.fault={id,txt:q.txt,x:p.x,z:p.z};break}
   }
   leg.frames=fr;leg.arrived=!map.pin;leg.last=begin();
   if(!leg.arrived)break;
 }
 return {masks,trips}
});report.walk=result.trips;report.poses=result.masks;
 const ids=report.poses.map(p=>p.id);
 assert.equal(new Set(ids).size,ids.length);
 // Compare actual destinations as well as cardinality. Traversal above
 // has already checked that each one is a valid landing.
 const directory=[
  'origin willow pier margot iris sonnet clock bridge forum city',
  'plaza lift glass north summit park boathouse farm garden ship sound quay ferry',
  'school seam halt lyre braids bend inland cape strand wester lantern'
 ].join(' ').split(' ');
 assert.deepEqual([...ids].sort(),directory.sort());
 assert.deepEqual(report.walk.map(t=>t.arrived),[true,true]);
 const places='origin park garden plaza north lyre braids bend inland cape wester lantern'.split(' ');
 assert.deepEqual(report.walk[0].found,places.slice(1));
 assert.deepEqual(report.walk[1].found,places.slice(0,-1).reverse());
 for(const t of report.walk)assert.deepEqual(t.transfer,['entrance','glass']);
 report.handover=await e(()=>{
 const r=river.who,p=r.p,row={};
 if(!r.at('origin',true)||!r.scenic())throw Error('missing tour');
 let k=0;
 while(r.cruise&&k<5100){k++;r.update(1/30,k/30)}
 row.end=[k,r.mode,p.x,p.z];
 const walk=(x,z,lim=.19)=>{
   let t=0;
   while(Math.hypot(p.x-x,p.z-z)>lim&&t++<660){
      p.a=Math.atan2(p.x-x,p.z-z);
      r.update(1/30,++k/30,0,1)
   }
   if(t>=660)throw Error('walk blocked at '+[p.x,p.z]+' on way to '+[x,z]);
   r.stop();
 };
 walk(-3992,-4346.98);
 row.msgs=[r.use(),document.getElementById('toast').textContent,r.use(),document.getElementById('toast').textContent];
 walk(-3985,-4346);
 const b=river.model.game.sitting.find(t=>t.id==='skerry-view');
 walk(b.x-Math.sin(b.a)*1.34,b.z-Math.cos(b.a)*1.34);
 row.seat=[r.action()?.code,r.use(),r.mode,r.use(),r.mode];
 return row
});
assert.deepEqual(report.handover.end.slice(1),['walk',-3995,-4326]);
assert.equal(report.handover.msgs[0],'the-light');assert.notEqual(report.handover.msgs[1],report.handover.msgs[3]);
assert.deepEqual(report.handover.seat,['skerry-view','skerry-view','sit','stand','walk']);

 report.flight=await e(()=>{
 const r=river.who, m=river.marks, g=river.model.game,f={},interactions={},avoid={};
 const loop=id=>{if(!r.at(id,true))throw Error(id);const {x,z,y,a}=r.p; r.fly();const air=!!r.airborne; const code=r.action()?.code; if(air)r.fly();const {p}=r;if(x!==p.x||y!==p.y||z!==p.z||a!==p.a)throw Error('return '+id); return {air,code}};
 for(let {id} of m)f[id]=loop(id);
 for(const id of ['bank-view','skerry-view','sound-shore','sound-city']){
   let s=g.sitting.find(t=>t.id===id); const x=s.x-Math.sin(s.a)*1.34,z=s.z-Math.cos(s.a)*1.34;
   let ok=r.place({x,z});interactions[id]=[ok,ok?r.use():r.ground.reason,r.mode,r.mode==='sit'?r.use():'']
 }
 r.place({x:-3992,z:-4346.991});interactions.plate=[r.use(),r.kept.westLight,r.use()];
 for(let [k,[x,z]] of Object.entries({rock:[-3992,-4352],shore:[-392,-222],steep:[-3962,-4330],sea:[-2672,-3971],river:[-1086,-2076],tower:[-350,-1180],old:[84.67,33.1],oxbow:[-2329,-3248],deep:[-4053,-4511],outside:[-4800,-4351]})){
    r.at('origin',true);r.fly();Object.assign(r.p,{x,z,y:476});
    avoid[k]=[r.ground.probe(x,z),r.use()||null,r.mode]
 }
 r.at('origin',true);r.fly();const start={...r.p},dest=m.find(t=>t.id==='cape').pose;
 let t=0,steps=0;
 while(++steps<4000){
   const {p}=r,d=Math.hypot(p.x-dest.x,p.z-dest.z);
   if(d<1.588)break;p.a=Math.atan2(p.x-dest.x,p.z-dest.z);
   r.update(1/60,t+=1/60,0,1,t<3?1:0,true)
 }
 const landed=[r.p.x,r.p.z,r.use(),r.p.place,r.p.y,r.mode];r.update(1/16,t+.1,0,1,0,true);
 landed.push(Math.hypot(r.p.x-landed[0],r.p.z-landed[1]));
 return {f,interactions,avoid,landed,steps}
});
 const {interactions,avoid,landed,f}=report.flight;
 for(const id of ['bank-view','skerry-view','sound-shore','sound-city'])assert.deepEqual(interactions[id],[true,id,'sit','stand']);
 assert(Object.values(avoid).every(q=>!q[1]&&q[2]==='air'));
 assert.deepEqual(landed.slice(2,4),['touchdown','coast']);
 assert.equal(landed[5],'walk');assert(landed[6]>.09);assert(!f.glass.air&&f.cape.air);
 const {cityAir}=await import('./airspace.js'),{across,span}=await import('./crosswind.js');
const g=await e(()=>({blocks:river.model.game.blocks.map(({x,z,w,d,a,height})=>({x,z,w,d,a,height})),solids:river.model.game.solids.map(({P,height})=>({P,height}))}));
const nav=cityAir(g),frames=Array.from({length:span*30+1},(_,i)=>across(i/30));let hazards=[];
const heights=await e(f=>f.map(({x,z,y})=>{const g=river.model.game;return Math.max(g.cape.clearance(x,z),g.groundAt(x,z)||0)}),frames);
let low=Infinity,minAt=0,length=0,vmax=0,amax=0;
for(let i=0;i<frames.length;i++){
 const {x,z,y}=frames[i],roof=nav.ceiling(x,z),hi=Math.max(roof,heights[i]),margin=y-hi;
 if(i){const last=frames[i-1],s=Math.hypot(last.x-x,last.y-y,last.z-z);length+=s;vmax=Math.max(vmax,s*30);amax=Math.max(amax,Math.abs(last.a-frames[i].a)*30)}
 if(margin<low){low=margin;minAt=i/30}
 if(margin<2.7&&(i%10===0||margin===low))hazards.push([+(i/30).toFixed(1),+margin.toFixed(1),~~roof,~~heights[i]]);
}
const flight=await e(()=>{let r=river.who,q=r.p;r.at('plaza',true);r.fly();q.a=0;let t=1,m=[];const push=(u,v,h,d)=>{for(let i=0;i<d*50;i++)r.update(.02,t+=.02,u,v,h,true);m.push([Math.round(q.x),Math.round(q.y),Math.round(q.z)])};push(0,1,0,1.48);push(0,0,1,7);push(0,1,0,.67);push(0,0,-1,3.05);push(1,0,0,1.43);r.fly();m.push([q.x,q.z,r.mode]);return m});
report.flying={flight,span,length,vmax,amax,low,minAt,hazards};
 assert(span===168&&low>1.65&&length>7000);
 assert(flight[0][2]>-1120&&flight[3][1]>635);
 assert.equal(flight.at(-1)[2],'walk');
 assert.deepEqual(report.issues,[]);
 console.log({trips:report.walk.map(t=>t.frames),tour:report.handover.end,seat:report.handover.seat,landing:landed[3],protected:Object.keys(avoid).length,low,length});
}finally{await finish()}
