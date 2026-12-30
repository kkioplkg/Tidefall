// Exercise the public files offline. Only the beginning of each walk is
// placed directly. Doorways, interactions and stairs use the real controller.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
const {p:tab,report,finish}=await start('shop-walk','?still&seed=331');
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
    const S=g.porticoes.find(h=>h.name==='Sapphire');
    start(...S.F.at(0,7.16));walk(...S.F.at(0,-5.57));
    check(ground.probe(...S.F.at(0,-6.53))==null,'through rear lift');
    walk(...S.F.at(0,-2.473));walk(...S.F.at(-1.726,-2.473));interact('研究所');
    check(events.at(-1).includes('小卫星'),'observatory directions missing');
    walk(...S.F.at(0,-2.473));walk(...S.F.at(0,4.488));
    const counts=[2174,1169,1380].map(m=>{
       draw(aim(-296,4.91,-876,-272,6.5,-889,66,.8),m,12);
       return g.visitors.nearby.filter(u=>u.job.present).length
    });
    draw(aim(-286.4,4.91,-869.4,-277,4.73,-878.07,64,.62),river.cal.report(0,'auric').e.peak,12);
    const sheltered=g.visitors.nearby.filter(u=>u.job.present).length;
    check(sheltered>=3,'deserted pavilion in rain');
    check(counts[0]>=8&&counts[0]<=14&&counts[2]<counts[0],'street occupancy');
    // The old porch post at (70.25, 23.07) used to catch this
    // approach. Walk the natural diagonal with no intermediate waypoints.
    start(40,3);walk(75.19,26.19);
    check(p.place==='books','bridge approach blocked');
    start(70.793,20);walk(70.793,24.284);interact('天气');
    walk(75.24,24.284);walk(75.24,28.032);
    check(p.place==='books','not in the reading room');
    r.fly();check(!r.airborne,'flight inside shop');
    walk(74.679,29.102);interact('登记簿');
    walk(73.345,29.102);walk(73.345,30.908);walk(72.749,30.908);interact('借一本');
    check(r.kept.borrowed,'missing loan');
    walk(73.959,30.908);walk(73.959,32.92);walk(72.663,32.92);walk(72.663,33.284);interact('河邮');
    walk(72.663,32.92);walk(73.959,32.92);walk(73.959,30.908);walk(73.345,30.908);walk(73.345,28.198);
    walk(72.097,28.198);interact('绿灯');check(r.mode==='sit','not seated');interact('起身');
    walk(75.24,28.198);walk(75.24,24.66);walk(73.45,24.66);interact('归还');
    check(r.kept.returned&&!r.kept.borrowed,'return failed');
    walk(75.24,24.66);walk(75.24,21.63);walk(97.647,21.63);walk(97.647,38.331);walk(88.563,38.331);walk(88.563,35.679);
    check(p.place==='home','could not get home');
    return {distance:+total.toFixed(1),events,home:p.place,counts,sheltered,highestStep:+step.toFixed(4)}
 });
 const result=report.result;
 console.log(JSON.stringify(result));
 assert.equal(result.home,'home');
 assert(result.highestStep<.22);
 assert(!report.issues.length)
}finally{await finish()}
