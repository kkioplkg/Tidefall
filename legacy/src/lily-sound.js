// Each pair of return pipes has its own position in the courtyard.
// All sound is pressure, metal friction and splashing, with no score here.
import {lily,angleOf,landing} from './lily-plan.js';
import {scales} from './weigh-plan.js';
const {sin,cos,hypot,min,max,abs,exp}=Math;
const clamp=t=>max(0,min(1,t)),fade=t=>(t=clamp(t),t*t*(3-2*t));
const aim=(p,v,t,lag=.067)=>p.setTargetAtTime(v,t,lag);
const {x:X,z:Z}=lily,Y=scales.floor+lily.bath;
export function lilySound(ac,bus,noise,now){
   let air,stamp=-100,stage=-1,age=-1,taps=0,water=0,motion=0;
   const rays=Array.from({length:4},(_,i)=>{
      const a=angleOf(2*i)+Math.PI/8;
      return [X+.934*landing*sin(a),Z+.934*landing*cos(a)]
   });
   function enter(at){
      const target=ac.createGain();target.gain.value=0;target.connect(bus);
      function make(k,hz,q){
         const filter=ac.createBiquadFilter(),volume=ac.createGain(),side=ac.createStereoPanner(),s=ac.createBufferSource();
         s.buffer=noise;s.loop=true;volume.gain.value=0;
         filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=q;
         s.connect(filter);filter.connect(volume);volume.connect(side);side.connect(target);
         s.start(at,(k*1.618+at)%noise.duration);
         return {s,filter,volume,side,pan:0,level:0}
      }
      const parts=[make(0,3951,.69),make(1,763,.83),make(2,2751,.72),make(3,1133,.98),make(4,239,2.957),make(5,764,6.118)];
      return {target,parts}
   }
   function off(at=now()){
      if(air){
         const {target,parts}=air;
         aim(target.gain,0,at,.018);
         for(const {s} of parts)s.stop(at+.106);
         parts[0].s.onended=()=>target.disconnect();
         air=null
      }
      stage=-1;stamp=-100;age=-1;motion=water=0
   }
   function tick(p,t,at,level,action,duck){
      const d=hypot(p.x-X,p.z-Z,(p.y||6.4)-Y);
      if(!action||d>26||level!=='ground'||!duck||p.film){off(at);return}
      if(air&&(t<stamp||t>stamp+.56))off(at);
      if(!air)air=enter(at);
      const q=action.state(t),arm=q.elapsed-(q.closed?.216:0);
      const gain=fade((26-d)/9)*duck;
      const pan=(x,z)=>.916*((x-p.x)*cos(p.a||0)-(z-p.z)*sin(p.a||0))/max(2.4,hypot(x-p.x,z-p.z));
      aim(air.target.gain,gain,at);
      const {parts}=air;
      water=q.splash/(1+(d/8)**2);
      for(let i=0;i<4;i++){
         const b=parts[i],[x,z]=rays[i],r=hypot(x-p.x,z-p.z,p.y-Y);
         b.pan=pan(x,z);b.level=q.splash*(.066+.008*sin(3.687*t+i*1.797)+.004*cos(11.34*t+5*i))/(1+(r/6.1)**2);
         aim(b.side.pan,b.pan,at);aim(b.volume.gain,b.level,at,.043);
         aim(b.filter.frequency,[3867,789,2637,1273][i]*(.93+.1*sin(3.282*t+.64*i)),at)
      }
      motion=4*q.open*(1-q.open)/(1+(d/10.1)**2);
      const drive=parts[4],detent=parts[5];
      aim(drive.side.pan,pan(X,Z),at);aim(drive.volume.gain,.186*motion,at,.046);
      aim(drive.filter.frequency,127+121*motion+46*q.open,at);
      if(q.elapsed<age||q.closed!==stage)age=-.1;
      let amp=0;
      for(let j=0;j<6;j++){
         const start=j===0?.02:1.834+(j-1)*.089+(q.closed?.216:0);
         if(q.elapsed>=start&&age<start&&q.elapsed<start+.119)taps++;
         if(q.elapsed>start)amp+=exp(-44*(q.elapsed-start))*(j?.81:1.29)
      }
      aim(detent.side.pan,pan(X,Z),at);aim(detent.volume.gain,amp*.314/(1+(d/11)**2),at,.009);
      aim(detent.filter.frequency,617+(q.closed?129:0)+173*motion,at,.013);
      stamp=t;age=q.elapsed;stage=q.closed
   }
   const state=()=>({active:!!air,taps,water,motion,pan:air?.parts.slice(0,4).map(p=>p.pan)??[]});
   return {off,tick,state}
}
