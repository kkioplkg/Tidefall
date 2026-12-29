import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {bankGates as gates,riverDeck as deck,quayStairs as steps} from './bank-plan.js';
import {piers,voyage} from './channelrun.js';
import {road} from './layout.js';

// How close will the scheduled river launch get to the new upriver
// promenade? Sample across the full swept approach, not just the berth.
const gate=gates.at(-1);
let clear=Infinity;
for(let t=0;t<=voyage.len;t+=.125){
 const {x,z}=voyage.at(t),[u,v]=gate.local(x,z);
 clear=Math.min(clear,Math.hypot(Math.max(0,Math.abs(u)-deck.half),Math.max(0,-v-deck.edge)))
}
assert(clear>8.1);

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('bank-stairs','?still&seed=331');
try{
 const out=await tab.evaluate(({frames,landings,low,finishY,road})=>{
    const {who:r,ground}=river,p=r.p;
    const {sin,cos,atan2,abs,hypot,min,max}=Math;
    const check=(ok,label)=>{if(!ok)throw Error(label+' '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,r.action()?.label]))};
    let walked=0,highest=0,clock=0,count=0,events=0;
    const go=(x,z)=>check(r.place({x,z,a:0,b:0,shift:.531,fov:67}),'start');
    const update=(v=0)=>r.update(1/60,clock+=1/60,0,v,0,false);
    function walk([x,z]){
       const d=hypot(x-p.x,z-p.z);
       let n=0;
       while(hypot(x-p.x,z-p.z)>.024&&n++<d*62+109){
          p.a=atan2(p.x-x,p.z-z);
          const last=p.h;update(min(.836,hypot(x-p.x,z-p.z)*4));
          highest=max(highest,abs(last-p.h))
       }
       check(hypot(x-p.x,z-p.z)<.048,'walk to '+[x,z]);
       r.stop();walked+=d
    }
    const use=(s)=>{check(r.action()?.label?.includes(s),'expected '+s);r.use();events++};
    const seat=(s)=>{
       const {x,z}=p;use(s);check(r.mode==='sit','sit');r.use();
       check(r.mode==='walk'&&hypot(p.x-x,p.z-z)<.015,'stand')
    };
    for(const {x,z,a,lo,hi,top} of frames){
       const at=(u,v)=>[x+u*cos(a)+v*sin(a),z-u*sin(a)+v*cos(a)];
       const blocked=(u,v)=>{check(ground.probe(...at(u,v))==null,'open edge '+[u,v]);count++};
       if(!top){
          const mid=(lo+hi)/2,t=hi+5.236;
          if(!walked)go(...at(mid,1.713));
          walk(at(mid,1.713));walk(at(mid,-1.724));
          walk(at(t+1.1,-1.724));
          check(abs(p.h-low)<.001&&p.place==='oldsteps','low step');
          use('系船环');
          const restore=r.save();check(r.load(restore)&&abs(p.h-low)<.001,'restore');
          for(let u=lo;u<t+2.53;u+=.157)blocked(u,-3.131);
          for(let u=hi+.08;u<t+2.461;u+=.167)blocked(u,-.105);
          for(let v=-3;v<0;v+=.136)blocked(t+2.646,v);
          walk(at(mid,-1.724));walk(at(mid,1.713))
       }else{
          // Check both directions of the existing launch, including
          // save/return after taking a terrace seat.
          const [[X,Z],[U,V]]=landings;
          walk([X,Z]);use('乘渡船');
          check(r.mode==='water','leaving willow');r.use();
          check(r.mode==='walk'&&hypot(p.x-U,p.z-V)<.068,'at dune');
          walk(at(0,2.2));walk(at(0,-6.699));
          walk(at(2.779,-6.551));seat('高处');
          walk(at(0,-6.54));walk(at(0,-2.724));
          walk(at(-7.1,-2.724));walk(at(-7.1,-12.36));
          check(abs(p.h-finishY)<.001,'wet walk');
          walk(at(-3.193,-11.16));seat('临水');
          walk(at(0,-10.91));use('水尺');
          walk(at(7.1,-11.472));walk(at(7.1,2.142));
          check(abs(p.h-road)<.001,'from low to high');
          for(let u=-10;u<=10;u+=.157)blocked(u,-13.85);
          for(let u=-5.4;u<5.4;u+=.153)blocked(u,-9.281);
          walk([U,V]);use('乘渡船');r.use();
          check(hypot(p.x-X,p.z-Z)<.068&&r.mode==='walk','at willow')
       }
    }
    return {walked,highest,count,events}
 },{frames:gates.map(({F:{x,z,a},lo,hi,top})=>({x,z,a,lo,hi,top})),
    landings:piers.map(o=>[o.x,o.z]),low:steps.water,finishY:deck.water,road});
 console.log(JSON.stringify({...out,clear}));
 assert(out.walked>200&&out.count>=400&&out.events===8);
 assert(out.highest<.08);assert(!report.issues.length)
}finally{await finish()}
