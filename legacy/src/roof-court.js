// The two accessible roofs are the actual negative wings of 42 and
// 46. Their frame is shared by the stairs, roof props, pathfinding and NPCs.
import {roofWorks} from './roof-works.js';
import {roofAddress} from './north-plan.js';
const {abs,max,min}=Math;
const smooth=t=>(t=min(1,max(0,t)),t*t*(3-2*t));
const oo=(t,l,d)=>smooth((t-l)/d);
function water(age){
   return {age,open:oo(age,0,2.109)*(1-oo(age,13.409,2.174)),
      flow:oo(age,2.185,1.314)*(1-oo(age,11.831,1.444))}
}
function roofFrame(kit,b){
 const frame=roofAddress(b);
 const {W,D,west,stairsU,stairsV,control,y,local}=frame,ramp=[control.u,control.v];
 const boxes=[];
 const rect=(u,v,w,d,why)=>boxes.push({u,v,w:w*.5,d:d*.5,why});
 rect(stairsU,stairsV,3.538,3.295,'stair');
 rect(W*.318,stairsV,2.948,2.087,'vent');
 rect(0,D*.5-1.342,W*.568,1.161,'parapet pots');
 rect(2.52,-1.805,2.82,1.63,'work station');
 if(west){
    for(const v of [-.281,2.291,4.863])rect(0,v-.273,W*.761,.803,'drying line')
 }else{
    const span=W*.729;
    for(const k of [-1,1]){
       for(const d of [-1,1])rect(k*span*.5,1.16+3.771*d,.19,.212,'irrigation pipe');
       rect(k*span*.28,1.16+2.39*k,span*.44,1.461,'trough')
    }
    rect(0,1.16,W*.68,1.647,'middle bed')
 }
 rect(...ramp,.548,.548,'tap');
 const blocks=(u,v,margin=.367)=>{
    const du=.5*(W-.59)-abs(u),dv=.5*(D-.59)-abs(v);
    if(du<=margin||dv<=margin||du+dv<=2.184+margin*1.415)return 'edge';
    for(const e of boxes)if(max(0,abs(u-e.u)-e.w)**2+max(0,abs(v-e.v)-e.d)**2<margin*margin)return e.why;
    return ''
 };
 const allowed=(u,v)=>!blocks(...local(u,v));
 // Periodic irrigation shares the park's return pipe. Manual use always
 // takes priority, including an early shut-off. Geometry and hands sample
 // the same function. No event is persisted in a citizen's profile.
 const delay=west?.36:.949;
 const clock=t=>((t+61.76)%124.27+124.27)%124.27;
 let overrideUntil=-1e6;
 function quiet(t){
    const next=124.27-clock(t);
    overrideUntil=t+next+(next<21?124.27:0)
 }
 function closing(t){
    const d=t-kit.api.rain.closed;
    return d>=0&&d<2.27&&state(t).open>.0001
 }
 function run(t){
    const rain=kit.api.rain;
    const handle=kit.api.local.find(item=>item.id==='rain');
    const before=rain.elapsed(t);
    if(closing(t))return true;
    if(before>=16.66&&state(t).open>.01){
      // A scheduled rooftop cycle can be stopped just like one the
      // visitor started with the brass valve. Do not disturb ground time.
      rain.closed=t;rain.releaseAge=clock(t)
    }else handle.use(t);
    for(const f of kit.api.roofCourt.list)f.quiet(t);
    return before<16.66||rain.closed===t
 }
 function state(t){
    const rain=kit.api.rain;
    const age=rain.elapsed(t);
    if(age<21&&age>=0)return water(age-delay);
    const release=t-rain.closed;
    if(release>=0&&release<3){
       const w=water(rain.releaseAge-delay);
       return {age:-release,flow:w.flow*(1-oo(release,0,.91)),open:w.open*(1-oo(release,.149,2.12))}
    }
    const p=t<overrideUntil?90:clock(t);
    return water(p<17?p-delay:-1)
 }
 return {...frame,state,run,quiet,closing,boxes,blocks,allowed,eye:y+1.8}
}
export function roofCourts(kit){
 const props=kit.api.lots;
 const west=roofFrame(kit,props.find(b=>b.id===42)),east=roofFrame(kit,props.find(b=>b.id===46));
 const list=[west,east];
 kit.api.roofCourt={west,east,list};
 for(const f of list){
    kit.scene.userData.observatory.halls[f.level]=f;roofWorks(kit,f)
 }
}
