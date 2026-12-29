// A short, local sound for each bearing as it rolls along the top
// of FOLD. At GRAFT the steady note comes from the smaller brass pipe.
// No samples are scheduled ahead of the pressure change, so the valve
// can be closed at any time, and turning sound on never replays the lift.
export function courtyardVoices({set,note,rustle,wash,motor}){
 const {abs,cos,sin,max,min,hypot}=Math;
 const pipe=motor(89),water=wash(1694,1.08),canvas=wash(427,.92);
 let last=null,prev=0,tick=0,rattle=0,drop=0,trail=0,hear={};
 const clamp=t=>min(1,max(0,t));
 function off(at){
   if(!last)return;
   for(const ch of [water,canvas,pipe])set(ch.amp,0,at,.117);
   last=null;hear={}
 }
 function mix(p,t,at,loc,roofs,gain){
   const f=roofs?.list.find(f=>f.level===loc);
   if(!f||!gain){off(at);return}
   const q=f.state(t),w=f.west;
   const same=f===last&&t-tick>=0&&t-tick<.38;
   const dt=same?t-tick:0;
   const rate=dt?min(1,abs(q.open-prev)/dt*1.45):0;
   const hearAt=(u,v,y)=>{
      const [x,z]=f.position(u,v);
      const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz,f.y+y-p.y);
      return {pan:.821*(dx*cos(p.a)-dz*sin(p.a))/max(2.2,d),gain:gain*clamp(1.287-d/16)}
   };
   const source=hearAt(0,w?-1.381:1.3,w?3.181:1.09);
   const valve=hearAt(f.control.u,f.control.v,1.169);
   const feed=q.flow*source.gain;
   const roll=rate*source.gain;
   for(const [ch,pan,v,hz] of [
      [canvas,source.pan,roll*(w?.072:.024),w?341+rate*112:152+rate*92],
      [water,source.pan,feed*(w?.083:.065),w?1213+86*cos(t*8.29):2031+241*sin(t*5.3)],
      [pipe,valve.pan,valve.gain*(.0069*q.flow+.011*rate),w?83.4+9*q.open:107.3+13*q.open]]){
       set(ch.amp,v,at,.061);set(ch.pitch,hz,at,.114);set(ch.pan,pan,at,.117)
   }
   if(!same){drop=t+.058;trail=0}
   const hit=Math.round(q.open*(w?12:5));
   if(same&&rattle!==hit){
      const atHook=w?hearAt(0,5.614-7.26*q.open,3.418):valve;
      const h=atHook.gain,pan=atHook.pan;
      rustle(w?842+68*hit:1962,1.54,.048*h,.087,at,pan,.002);
      note(w?249+10*hit:352,.016*h,.073,at,pan,w?174:260,.003);
      if(!hit||hit===(w?12:5))note(132.3,h*.021,.195,at+.011,pan,101,.002);
      trail++
   }
   if(feed>.08&&t>=drop){
      const k=t*7.843;
      const q=hearAt(3.719*sin(k),w?-1.412:1.26+2.36*cos(k*.97),w?3.444:.961);
      const h=q.gain*feed;
      const hz=w?362+179*sin(k):828+190*cos(k*7.21);
      rustle(2736+681*sin(2.31*k),1.966,.036*h,.107,at,q.pan,.002);
      note(hz,.009*h,.119,at,q.pan,hz*(w?.78:1.41),.002);
      drop=t+(w?.105:.152)+.053*cos(k*2.417)
   }
   prev=q.open;tick=t;last=f;rattle=hit;
   hear={level:f.level,flow:q.flow,open:q.open,pan:source.pan,hear:feed,trail}
 }
 return {off,mix,state:()=>hear}
}
