// Exercise real input smoothing, running speed, terrain and the two lifts.
// Only the initial placement is a map call. No pose changes after departure
// except for the player's heading, controlled by the guide arrow.
import assert from 'node:assert/strict';
import {start} from '../look.mjs';
const {p,finish,report}=await start(process.argv[2]||'reach-traverse','?still&seed=331');
try{
 report.result=await p.evaluate(()=>{
  const {who:r,marks,model,ground:G}=river,N=river.guide(),p=r.p;
  const {hypot,abs,round,atan2,min}=Math;
  const find=id=>marks.find(m=>m.id===id);
  const legs=[],passed=[],modes={},events=[],cuts=[];
  let t=0,d=0,dt=1/30,landmax=0,stalls=0,stepmax=0,floor=-861,top=0;
  const step=(speed=0)=>{
     const prev=[p.x,p.y,p.z,p.h,r.mode];t+=dt;
     r.update(dt,t,0,speed,0,speed===1);
     const distance=hypot(prev[0]-p.x,prev[2]-p.z);
     if(r.mode==='walk'&&prev[4]==='walk'){
        d+=distance;
        if(distance>.27||abs(p.h-prev[3])>.67)cuts.push([prev,p.x,p.y,p.z]);
        stepmax=Math.max(stepmax,distance);landmax=Math.max(landmax,abs(p.h-prev[3]));
        top=Math.max(top,p.h);floor=floor===-861?p.h:Math.min(floor,p.h);
        if(speed&&distance<.005)stalls++;else stalls=0;
     }
     if(p.place!==passed.at(-1))passed.push(p.place);
     modes[r.mode]=(modes[r.mode]||0)+1
  };
  const record=()=>({d:round(d),t:round(t),level:p.level,place:p.place,x:+p.x.toFixed(3),z:+p.z.toFixed(3),y:+p.y.toFixed(3)});
  if(!r.at('origin',true))throw Error('initial placement');
  const route=['pier','iris','origin','park','garden','bridge','plaza','glass','north','summit','lyre','braids','bend','inland','cape','strand','wester','lantern','origin'];
  let fault;
  for(const id of route){
     const dest=find(id);
     let ok=false,began=d,loops=0;
     r.stop();
     const plan=N.itinerary(p,dest);
     for(;loops<38700;loops++){
        const q=N.get(p,dest,loops%45===0);
        if(q.done){ok=true;break}
        if(q.link&&r.action()?.code===q.link){
           events.push({code:r.use(),...record()});
           for(let j=0;j<750&&r.mode!=='walk';j++)step();
           continue
        }
        if(!q.routed||stalls>12||d-began>(plan?.d||2)*1.33+10){
           fault={id,...record(),stalls,txt:q.txt,target:q.target&&[q.target.x,q.target.z],reason:G.reason};break
        }
        const a=q.target,heading=atan2(p.x-a.x,p.z-a.z);
        p.a=heading;
        step(q.d<1.746?.84:1)
     }
     if(!ok){fault??={id,...record(),msg:'iteration limit'};break}
     legs.push({id,...record(),frames:loops,plan:round(plan.d),travel:round(d-began)})
  }
  return {fault,legs,events,passed,modes,stepmax,landmax,top,floor,cuts:cuts.slice(0,5),...record()}
 });
 const a=report.result;console.log(a.d,'m',a.t,'s',a.legs.length,'legs',a.events.map(x=>x.code),a.fault);
 assert.equal(a.fault,undefined);assert.equal(a.legs.length,19);
 assert.equal(a.cuts.length,0);assert(a.stepmax<.254);assert(a.d>12500);
 assert.deepEqual(a.events.map(q=>q.code),['entrance','inner','summit','glass']);
 assert(a.passed.includes('crossing'));assert(a.passed.includes('coast'));assert(a.top>580);assert(!report.issues.length);
}finally{await finish()}
