// 04:53 is the scheduled departure. The line keeps its own clock in active play.
// Fast travel, films and scrubbing the sky may seek the city clock. None
// can consume, duplicate or cancel a signed passenger manifest.
import {lineX,platformX,terminals,platformTop} from './north-plan.js';
const {PI,max,min,floor,abs,sin,cos,hypot}=Math;
const clamp=t=>min(max(0,t),1);
const mix=(a,b,q)=>a+(b-a)*q;
const ease=q=>(q=clamp(q),q*q*(3-2*q));
const wrap=(t,d)=>((t%d)+d)%d;
export const seconds=60,half=seconds/2,dwell=13.6,unload=half+7.32,boarding=4.27;
export const rideZ=1.776;
const enterable=u=>u>=1.51&&u<10.59;
export const crew='crew',produce='produce';
export const other=v=>v===crew?produce:crew;
const valid=v=>v===crew||v===produce;
export const translated={crew:'西堤工班',produce:'晴棚首筐'};
export const fileKey='tidefall.0453.v1';
export function positionAt(time,first=''){
 const age=wrap(time,seconds);
 const north=age<half;
 const u=north?age:age-half;
 const along=clamp((u-dwell)/(half-dwell));
 const frac=ease(along);
 const z=mix(terminals[north?1:0],terminals[north?0:1],frac);
 const speed=6*along*(1-along)*192/(half-dwell);
 const door=ease((u-.235)/1.105)-ease((u-12.03)/1.249);
 const pass=Math.floor(time/seconds+1e-9);
 const load=first&&pass<2?(pass===0?first:other(first)):'';
 const loading=ease((u-1.43)/2.95),offload=ease((u-1.55)/3.13);
 const loaded=north?loading:1-offload;
 return {north,u,time,age,z,speed,door,load,pass,loaded,loading,offload,
    access:enterable(u),terminal:north?1:0,leave:max(0,dwell-u)}
}
export function boardingPlan(time,fromNorth,first){
   const a=wrap(time,seconds),start=fromNorth?0:half;
   const wait=enterable(a-start)?0:wrap(start+boarding-a,seconds);
   return {wait,load:fromNorth?positionAt(time+wait,first).load:''}
}
export function shiftLedger(storage){
 let west=false,east=false,window=false,desk=false,receipt=false,signed=false,tracking=false;
 let first='',time=1,arrivals=0,cycle=0,saved=true,notified=0;
 let events=[];
 try{
    const data=JSON.parse(storage?.getItem(fileKey)||'null');
    if(data?.version===1){
       west=data.west===true;east=data.east===true;window=data.window===true;
       desk=data.desk===true;tracking=data.tracking===true;
       if(west&&east&&valid(data.first)){
         first=data.first;
         arrivals=[1,2].includes(data.arrivals)?data.arrivals:0;
         receipt=arrivals>0&&!!data.receipt;
         signed=arrivals>0&&!!data.signed;
         cycle=Number.isSafeInteger(data.cycle)&&data.cycle>0?data.cycle:1;
         time=arrivals===0?1:arrivals===1?unload+.27:seconds+unload+.29;
         notified=arrivals
       }
    }
 }catch{saved=false}
 const progress=()=>({version:1,west,east,window,desk,first,arrivals,signed,receipt,tracking,cycle});
 function write(){
   try{storage.setItem(fileKey,JSON.stringify(progress()));saved=true}catch{saved=false}
 }
 function start(){
    if(!west&&!east&&!desk&&!window)tracking=true
 }
 function prove(name){
   if(!['west','east','desk','window','receipt'].includes(name))return false;
   start();
   if(name==='west')west=true;
   if(name==='east')east=true;
   if(name==='desk')desk=true;
   if(name==='window')window=true;
   if(name==='receipt'&&arrivals>0)receipt=true;
   write();return true
 }
 function send(which){
   if(!west||!east||!valid(which))return false;
   if(first&&(!signed||arrivals<2))return false;
   first=which;desk=true;time=.092;arrivals=0;notified=0;cycle++;
   signed=false;receipt=false;events=[];write();
   return true
 }
 function sign(){
   if(!first||!arrivals||signed)return false;
   window=true;signed=true;tracking=false;write();return true
 }
 function advance(ds){
    if(!Number.isFinite(ds)||ds<0)return;
    time+=ds;
    if(first){
       const step=time<unload?0:time<seconds+unload?1:2;
       if(step>arrivals){
          arrivals=step;
          if(step!==notified){events.push({type:'arrival',batch:step,who:step===1?first:other(first)});notified=step}
          write()
       }
    }
 }
 function next(){
   if(signed)return [];
   if(!west&&!east&&!window&&!desk)return ['lookout','rivet','glasshouse','seam'];
   if(!west||!east)return [...(west?[]:['rivet']),...(east?[]:['glasshouse'])];
   if(!first)return ['seam'];
   if(!arrivals)return ['seam','returns'];
   return receipt?['lookout']:['lookout','returns']
 }
 function read(){
   return {...progress(),time,ready:west&&east,saved,next:next(),event:positionAt(time,first),
     started:west||east||desk||window,remaining:!first||arrivals===2?0:max(0,unload+seconds*arrivals-time)}
 }
 function follow(v=true){tracking=!!v;write()}
 const peek=()=>positionAt(time,first);
 // The waiting interval can be skipped on request. The actual journey
 // still takes the normal amount of time, including doors and unloading.
 function board(fromNorth){
    const {wait}=boardingPlan(time,fromNorth,first);
    if(wait>0)advance(wait);
    const initial=time;
    const u=wrap(initial,half),arrival=half-u;
    const length=arrival+5.226;
    const end=terminals[fromNorth?0:1];
    function pose(f){
       const t=f*length,current=positionAt(initial+t,first);
       const {z}=current;
       const enter=ease(t/1.236),leave=ease((t-arrival-1.509)/2.73);
       const side=enter-leave;
       const ride=ease((t-1.326)/2.117)-ease((t-arrival+.58)/2.318);
       const afar=ease((t-arrival-1.56)/1.613);
       const front=ease((t-arrival-2.801)/1.474);
       const lake=1.557;
       return {x:mix(platformX-1.33,lineX+.663,side)+front*.771,
         y:platformTop+1.8-.266*ride+.036*sin(t*9.52)*(1-ride),
         z:z+rideZ+2.102*ride,
         a:lake+ride*(fromNorth?.334:-.152)-PI*afar,
         b:-.086+.13*ride}
    }
    return {fromNorth,end,initial,length,pose,wait,arrival}
 }
 const restore=t=>{if(Number.isFinite(t)&&t>=time)advance(t-time)};
 return {prove,send,sign,follow,read,advance,peek,board,restore,
   take:()=>events.shift(),get time(){return time},get priority(){return first},get names(){return signed}}
}
export function shiftOp(p,deck,s){
 if(deck==='deck'&&p.z> -631.2&&((p.z< -622.11&&abs(p.x+178.61)<4.14)||(p.z< -620.73&&p.x>=-174.47&&p.x< -163.919)))
    return ['northWindow',s.names?'重听北缝的报站':'听听北窗的缺口　·　04:53','window'];
 if(deck!=='ground'||p.z> -612||p.y>12.7)return;
 if(hypot(p.x+323.5,p.z+696.46)<3.876)
   return ['westClock','对准旧工时卡　·　铆湾交班闸','west'];
 if(hypot(p.x-26.5,p.z+696.46)<3.876)
   return ['eastLamp','叠看两份班单　·　晴棚装筐台','east'];
 if(abs(p.x-platformX)>3.006||p.y<10.8)return;
 const north=p.z< -740,z=terminals[+north],gap=abs(p.z-z-rideZ);
 const toTrain=Math.sin(p.a)>.43;
 if(p.x>=platformX-.717&&gap<3.431&&!toTrain){
   if(north)return ['lineTable','找值班员试排　·　北缝总站','desk'];
   if(s.priority)return ['lineReceipt','查看到站的回执　·　金塔南站','receipt']
 }
 if(gap<5.375&&p.x<platformX+1.437){
    const train=s.peek(),here=train.terminal===+north,ready=train.access&&here;
    const label=ready?'登上本班车':here&&train.u>=10.59?'等下一班上车':'候车并上车';
    return ['starmere',label+'　·　12 号线往'+(north?'金塔南站':'北缝总站'),north]
 }
}

export const rowPitch=1.102;
export const slot=i=>-7.319+i*rowPitch;
export function consignment(event,first,type,i){
  const isCrew=type===crew;
  // Both parties use the SAME floor space. The seats lift into the wall
  // and the box bogies enter through the six-panel side opening.
  const ready=isCrew?platformX+2.534:platformX+.929;
  const floor=lineX+(isCrew?-1.271:-1.059);
  let x=ready,z=terminals[1]+slot(i),where='waiting',stride=0,speed=0,chair=isCrew?.441:0,yaw=-PI/2;
  // When the soup arrives first, Emil is the last to take his seat.
  // Change only the last two door-to-bench timings on the southern platform.
  const order=isCrew&&first===produce&&event.time>=seconds+half&&i>=4?9-i:i;
  const delay=(order%3)*.161+.307*(order%2);
  let t=first?event.time-(first===type?0:seconds):-1;
  // This is one pair of departures. The next public train runs
  // independently. Delivered workers wait at the meal window and the
  // crates stay in the bay until the player explicitly trials a new order.
  if(t>0){
     const left=t<half;
     let u=left?t:t-half;
     const step=clamp((u-1.64-delay)/4.72),q=step*.74+ease(step)*.26;
     const lift=ease((u-.941-delay)/.71),lower=ease((u-6.38-delay)/.713);
     x=left?mix(ready,floor,q):mix(floor,ready,q);
     z=left?mix(terminals[1],terminals[0],ease((u-dwell)/(half-dwell)))+slot(i):terminals[0]+slot(i);
     speed=step>0&&step<1?1.752:0;
     stride=abs(x-ready);
     chair=isCrew?.441*(1-lift+lower):0;
     yaw=(left?-1:1)*PI*.5*(1-ease((u-5.996-delay)/.886)*2);
     where=q<=0?(left?'waiting':'car'):q>=1?(left?'car':'south'):'crossing';
     // Empty stock goes north. Leave both lots on the receiving platform.
  }
  if(!isCrew){
    // The nursery keeps the racks in a second, unoccupied bay when someone
    // is using the chairs. The blue bogies travel on their inlaid guide.
    const recess=t<0?1:t<half?1-ease((t-.12)/1.48):ease((t-half-7.02)/1.667);
    z-=recess*6*rowPitch;
  }
  return {x,z,y:platformTop+.005,where,chair,speed,yaw,stride}
}
