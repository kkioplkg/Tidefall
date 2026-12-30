import {start} from './look.mjs';
import {link} from './layout.js';
import {vaults,vaultClearance,cutwaters} from './bridge-profile.js';
import {arch,flightBand,skim} from './reach/water-flight.js';
import assert from 'node:assert/strict';

const open=vaults.filter(v=>vaultClearance(v.xAt(.5))>=skim).map(v=>v.xAt(.5));
assert.equal(open.length,3);
let samples=0;
for(const vault of vaults){
 const {at,N,xAt}=vault;
 for(let i=0;i<=N*16;i++){
    const s=xAt(i/(N*16)),[x,z]=link.at(s);
    const h=vaultClearance(s);
    const j=Math.min(N-1,Math.floor(i/16)),r=i/16-j;
    const masonry=(1-r)*at(j/N)+r*at((j+1)/N);
    assert.ok(h<masonry-.38);
    assert.ok(arch(x,z,link.level(s)-1)===Infinity);
    if(h>=skim)assert.ok(Math.abs(flightBand({},x,z,skim,0)[1]-h)<1e-9);
    const high=flightBand({},x,z,60,0);
    assert.ok(high[0]>link.level(s)+1.85);samples++
 }
}
for(let s of cutwaters)assert.ok(arch(...link.at(s),skim)===Infinity);
process.env.HTML??='play/current.html';
process.env.WIDTH??='864';
const {p:tab,finish,report}=await start('flight-clearance','?still&seed=331');
try{
 const marks=[...open,...cutwaters.slice(1,-1)].map(s=>{
    const [x,z]=link.at(s);
    return {x,z,s,high:vaultClearance(s),pass:open.includes(s)}
 });
 report.tests=await tab.evaluate(({marks,u,w,skim})=>{
    const r=river.who,p=r.p;
    const ok=(q,h)=>{if(!q)throw Error(h)};
    let t=0,returns=0,landings=0,passes=0,pillars=0,caps=0;
    const launch=name=>{ok(r.at(name,true),name);r.fly();ok(r.airborne,'launch '+name)};
    for(const fps of [12,20,30,60,120]){
       const stages=Math.ceil(1/(.027*fps)),dt=1/(fps*stages);
       const run=(f,y,fast=false)=>r.update(dt,t+=dt,0,f,y,fast);
       for(let id of ['plaza','park','farm','bridge','origin']){
          launch(id);
          const h=p.h;
          for(let i=0;i<fps*stages;i++){
             run(0,-1,true);ok(p.y>=h+1.67,'under '+id+' '+p.y)
          }
          ok(r.use()==='touchdown'&&!r.airborne,'land '+id+' '+p.y);landings++
       }
       for(const {x,z,s,high,pass} of marks)for(const dir of [1,-1])for(const fast of [true,false]){
          launch('bridge');
          const a=Math.atan2(w*dir,u*-dir);
          Object.assign(p,{x:x+dir*27*w,z:z-dir*27*u,y:skim,a});
          const distance=()=>((p.x-x)*-w+(p.z-z)*u)*dir;
          let start=distance(),reached=false;
          for(let j=0;j<fps*stages*(fast?.56:4.65);j++){
             run(1,0,fast);
             const v=distance();
             if(Math.abs(v)<9.7){
                ok(pass,'pier '+[fps,dir,s,fast,v]);
                ok(p.y>=skim&&p.y<=high+.0001,'in stone '+[fps,dir,s,v,p.y,high]);
                ok(r.action()?.code!=='touchdown','below deck');reached=true
             }
             if(v>19)break
          }
          if(pass){
             ok(reached&&distance()>18,'blocked '+[fps,dir,fast,s,distance(),p.y]);
             passes++
          }else{ok(distance()>start+.1,'no input');pillars++}
          r.fly();ok(!r.airborne&&p.place==='bridge','bridge return');returns++
       }
       for(const {x,z,high,pass} of marks)if(pass){
          launch('bridge');Object.assign(p,{x,z,y:skim});
          for(let j=0;j<fps*stages;j++)run(0,1,true);
          ok(Math.abs(p.y-high)<.0001&&!r.use()&&r.airborne,'vault '+[x,z,p.y,high]);caps++
       }
    }
    return {returns,landings,passes,pillars,caps}
 },{marks,u:link.u,w:link.w,skim});
 assert.deepEqual(report.tests,{returns:140,landings:25,passes:60,pillars:80,caps:15});
 assert.deepEqual(report.issues,[]);
 console.log({samples,...report.tests})
}finally{await finish()}
