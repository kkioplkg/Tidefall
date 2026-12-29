import {packetPose,ferrySpeed,cycle,crossings,hang,traverse} from './river-life-route.js';

const {cos,sin,hypot,abs,min,max}=Math;
const clip=x=>max(0,min(1,x));
const field=(r,n)=>1/(1+(r/n)**2);
// All water sounds refer to world-space sources. A change of time on a
// train, the deck or a telescope must not play the intervening sounds.
export function harbour({ac,echo,panner,motor,wash,note,rustle,level,set}){
 const pressure=motor(56),whirr=motor(149),wake=wash(448,.95);
 const ferry={},sample={},events=[];
 function whistle(at,pan,gain,duration){
    const send=panner(.82*pan);send.connect(echo);
    for(const [hz,volume,skew] of [[146.83,.104,0],[147.16,.036,.022],[220.33,.04,.051],
                                    [292.92,.043,.006],[440.8,.012,.038],[587.74,.006,.009]]){
       const osc=ac.createOscillator(),v=level(0,send);
       const t=at+skew,z=t+duration;
       osc.frequency.setValueAtTime(hz*.952,t);
       osc.frequency.exponentialRampToValueAtTime(hz,t+.209);
       osc.frequency.exponentialRampToValueAtTime(hz*.998,z-.116);
       osc.frequency.exponentialRampToValueAtTime(hz*.968,z+.37);
       v.gain.setValueAtTime(0,t);
       v.gain.linearRampToValueAtTime(volume*gain,t+.19);
       v.gain.linearRampToValueAtTime(.89*volume*gain,z-.124);
       v.gain.setTargetAtTime(0,z,.103);
       osc.connect(v);osc.start(t);osc.stop(z+.96)
    }
    rustle(452,1.84,.125*gain,duration+.41,at,pan,.161)
 }
 function plume(at,pan,gain,entry){
   const size=gain*(entry?1.34:1.08);
   // A pressure pulse at contact, with the little bubbles returning at
   // different depths and azimuths after the broad spray.
   note(entry?92:134,(entry?.052:.033)*size,.427,at,pan,53,.022);
   rustle(181,.58,.61*size,.946,at,pan,.039);
   rustle(616,.74,.29*size,1.543,at+.023,pan,.097);
   rustle(2138,.62,.153*size,1.787,at+.05,pan,.195);
   for(const [i,x] of [-.156,.189,-.101,.081].entries()){
      const at2=at+.16+i*.127,az=min(.95,max(-.95,pan+x));
      rustle(1724+i*524,1.12,.078*size,.76,at2,az,.049);
      note(352+i*89,.012*size,.193,at2,az,692+i*238,.007);
      note(681+i*237,.006*size,.114,at2+.084,az*.75,961+i*333,.004)
   }
 }
 for(const q of crossings){
   for(const [i,[lag,,rise]] of q.members.entries()){
     if(rise<=0)continue;
     for(const side of [-1,1]){
       const t=q.time+lag+side*hang(rise);
       const {x,z}=traverse(q,i,t,sample);
       events.push({x,z,t,entry:side>0,power:.55+.09*rise})
     }
   }
 }
 return (p,t,dt,continuous,at,outside,loc,pan)=>{
   const {x,z,y=1.8}=p,aboard=loc==='ferry';
   const v=packetPose(t,ferry),speed=ferrySpeed(t),dx=v.x-x,dz=v.z-z;
   const distance=hypot(dx,dz,y-v.y-2);
   const az=pan(dx,dz),gain=(aboard?.74:outside*field(distance,26.5))*clip((135-distance)/57);
   const thrust=clip(speed/5.22);
   const spin=.6+.4*cos(t*7.737);
   const radial=(dx*sin(v.yaw)+dz*cos(v.yaw))/max(distance,1);
   const rpm=(47.32+29.8*thrust+.445*spin)/(1+speed*radial/340);
   set(pressure.amp,gain*(.015+thrust*.028)*(.75+.25*spin),at,.082);
   set(pressure.pitch,rpm,at,.133);set(pressure.pan,az*.6,at,.15);
   set(whirr.amp,gain*(.0048+.009*thrust),at,.146);
   set(whirr.pitch,rpm*2.98,at,.098);set(whirr.pan,az*.72,at,.17);
   set(wake.amp,gain*thrust*(.194+.051*sin(1.511*t)),at,.3);
   set(wake.pitch,281+thrust*243,at,.16);
   set(wake.pan,.89*pan(dx-5.7*sin(v.yaw),dz-5.7*cos(v.yaw)),at,.17);
   if(!continuous)return;
   const time=cycle(t),hit=m=>time>=m&&time-dt<m;
   const horn=(aboard?.61:field(distance,72)*outside)*clip((248-distance)/64);
   if(horn>.023){
     if(hit(14.4))whistle(at,az,horn*.79,.793);
     if(hit(24.74))whistle(at,az,horn,1.236)
   }
   if(gain>.08&&(hit(18.59)||hit(24.98))){
      rustle(318,.46,gain*.281,.513,at,az,.022);
      note(181,.056*gain,.49,at,az,86,.009)
   }
   for(const q of events){
     if(abs(q.t-time)>1.1)continue;
     const d=hypot(x-q.x,z-q.z,y+4);
     if(d>182||!hit(q.t+d/341))continue;
     const amount=q.power*field(d,64)*outside;
     if(amount>.042)plume(at,pan(q.x-x,q.z-z),amount,q.entry)
   }
 }
}
