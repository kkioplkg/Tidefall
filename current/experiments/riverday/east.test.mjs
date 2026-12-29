// Exercise the public files offline. Only the beginning of each walk is
// placed directly. Doorways, interactions and turnings use the real controller.
import assert from 'node:assert/strict';
import {eastBays,endShops} from './east-plan.js';
import {within} from './streetkit.js';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
const {p:tab,report,finish}=await start('under-one-roof','?still&seed=331');
const lit=t=>[...eastBays,...endShops].filter(b=>within(t,b.hours)).length;
assert.equal(lit(20*60),10);
assert.equal(lit(20*60+37),10);
try{
 report.result=await tab.evaluate(()=>{
    const {who:r,model,ground,draw,aim}=river,p=r.p,g=model.game;
    let t=0,total=0,step=0;
    const events=[];
    const check=(ok,reason)=>{if(!ok)throw Error(reason+' at '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,r.action()?.label]))};
    const advance=(x,z)=>{
       const old=p.h;
       const d=Math.hypot(p.x-x,p.z-z);
       const n=Math.min(.826,d*3.824);
       p.a=Math.atan2(p.x-x,p.z-z);
       r.update(1/60,t+=1/60,0,n,0,false);
       step=Math.max(step,Math.abs(old-p.h))
    };
    function walk(x,z){
       const d=Math.hypot(x-p.x,z-p.z);
       let k=0;
       while(Math.hypot(x-p.x,z-p.z)>.021&&k++<d*59+147)advance(x,z);
       check(Math.hypot(x-p.x,z-p.z)<.049,'blocked toward '+x+', '+z);
       total+=d;r.stop()
    }
    function interact(word){
       const a=r.action();
       check(a?.label.includes(word),'expected '+word);
       events.push(a.label);r.use()
    }
    const start=(x,z)=>check(r.place({x,z,a:0,b:0,fov:64,shift:.531}),'could not start');

    const go=(u,v)=>walk(u-350,v-1180);
    const dry=(u,v)=>{go(u,v);check(r.shield===1,'uncovered footpath')};
    start(-350,-1098);
    dry(0,74.33);dry(10.626,74.33);dry(10.626,72.196);
    for(let x of [16,26.86,29,42,59.88])dry(x,72.196);
    for(let j=1;j<=12;j++)dry(59.88+j,72.196-j);
    dry(74.317,57.796);dry(78.995,51.7);dry(79.116,49.33);
    const W=6.213625;
    const doors=[[1,'磨豆机'],[3,'花卡'],[5,'风扇'],[7,'潮报'],[9,'潮议会'],[13,'寄件须知'],[15,'北门']];
    for(const [i,label] of doors){
       const v=-(i-7.5)*W+1.553;
       dry(79.116,v);dry(76.614,v);dry(74.984,v);
       check(p.place==='eastshop','suite not entered');
       if(i===9){dry(74.16,v);dry(74.16,v-.931)}
       if(i===13||i===15)dry(74.112,v);
       interact(label);
       if(i===9)dry(74.16,v);
       dry(78.997,v);
       if(i===9){
          const z=-(11-7.5)*W-.89;
          dry(78.997,z);dry(77.289,z);interact('托儿所');dry(78.997,z)
       }
    }
    dry(78.997,-49.99);dry(77.274,-52.827);dry(71.095,-58.719);dry(65.023,-64.198);
    // Between the two rows of doorsteps a clear route stays outside
    // the benches and the cafe seats. Both private vestibules stop feet.
    start(-267.331,-1133.528);
    const gates=g.props.filter(o=>o.label?.startsWith('楼宇门禁')).sort((a,b)=>b.z-a.z);
    check(gates.length===2,'missing residence');
    for(const o of gates){
       check(!ground.probe(o.x,o.z,'street',3.31),'locked door open');
       const x=o.x+1.933*Math.sin(o.a),z=o.z+1.933*Math.cos(o.a);
       walk(-267.331,z);walk(x,z);walk(-267.331,z)
    }
    walk(-267.331,-1225);
    const blocked=[];
    for(const [i] of doors){
       const v=-(i-7.5)*W;
       if(ground.probe(-350+76.221,-1180+v-.611,'street',3.31))blocked.push('window '+i);
       if(ground.probe(-350+71.399,-1180+v+1.553,'street',3.31))blocked.push('rear '+i)
    }
    check(!blocked.length,'wall breach '+blocked.join());
    return {events,distance:+total.toFixed(1),highestStep:+step.toFixed(3)}
 });
 console.log(JSON.stringify({...report.result,lit:lit(1237)}));
 assert.equal(report.result.events.length,8);
 assert(report.result.highestStep<.22);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
