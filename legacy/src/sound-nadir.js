import {choreograph,range} from './nadir-service.js';
const {hypot,min,max,cos,floor}=Math;
const near=(d,r)=>1/(1+(d/r)**2);
export function airportSound({note,rustle,bell,motor,wash,set}){
 const rumble=motor(62.3),turn=motor(171.46),fan=wash(260,.684),gear=wash(860,1.19);
 const sources=[rumble,turn,fan,gear];
 let quiet=true;
 function hush(at){
   if(!quiet)for(const s of sources)set(s.amp,0,at,.119);
   quiet=true;
 }
 function tick(p,t,dt,continuous,at,loc,pan){
   const inside=loc==='gallery'||loc==='terminal';
   const {x,y,z}=p;
   if(z<77||Math.abs(x)>47||y>104){hush(at);return}
   quiet=false;
   const {flight,y:Y,z:Z,thrust,air}=choreograph(t),a=flight.a;
   const d=hypot(x,y-Y,z-Z);
   const dist=near(d,72),glass=(inside?.39+.59*range(z,133,154):loc==='air'?.524:.54)*dist;
   const azimuth=pan(-x,Z-z);
   const speed=thrust*(.781+.219*air),base=.32+.68*speed;
   const freq=55+thrust*16.71+air*19.61+1.09*cos(t*1.29)+9.3*range(a,45,54);
   for(const s of sources)set(s.pan,azimuth,at,.134);
   set(rumble.pitch,freq,at,.16);set(turn.pitch,freq*2.687,at,.14);
   set(rumble.amp,.049*base*glass,at,.19);set(turn.amp,.009*speed*glass,at,.209);
   set(fan.pitch,157+236*speed,at,.256);set(fan.amp,(.052+.43*speed)*glass,at,.19);
   const baggage=inside?near(hypot(x+8.813,y-8.973,z-133.784),4.932):0;
   set(gear.pitch,620+136*cos(t*2.317),at,.079);
   set(gear.amp,baggage*.061,at,.101);
   if(!inside||!continuous)return;
   // Pneumatic click of the belt, coffee siphons, and two releases of
   // the shutter. Only punctual events are gated across time skips.
   const n=floor((t+.068)*2.919);
   if(baggage>.074&&n!==floor((t-dt+.068)*2.919)){
     const xdir=pan(-8.81-x,133.78-z),amp=baggage*(n%8?.62:1);
     note(254,.014*amp,.081,at,xdir,102,.005);
     rustle(1321,1.7,.047*amp,.054,at,xdir,.003)
   }
   const counter=near(hypot(x-8.566,y-15.412,z-134.116),2.87);
   if(counter>.12&&floor(t*.38)!==floor((t-dt)*.38)){
      const xdir=pan(8.566-x,134.11-z);
      rustle(2451,1.62,.085*counter,.668,at,xdir,.116);
      note(1184,.012*counter,.177,at+.137,xdir,1747,.012);
      note(1535,.011*counter,.143,at+.691,xdir,1981,.009)
   }
   const event=u=>a>=u&&a-dt<u;
   const camera=near(hypot(x+5.415,y-9.62,z-154.45),3.646);
   if(camera>.107&&(event(14.762)||event(49.69))){
      const dir=pan(-5.415-x,154.45-z);
      for(const [j,k]of [[0,1],[.092,.572]]){
         rustle(2013,1.61,.169*camera*k,.047,at+j,dir,.002);
         note(387,.027*camera*k,.073,at+j,dir,179,.002);
      }
   }
   if(event(40)||event(24.73)){
      const left=pan(7.71-x,134.17-z);
      const volume=.014+.018*near(z-134,9);
      for(let i=0;i<3;i++)bell([392,587.33,739.989][event(40)?i:2-i],volume,at+i*.237,left*.67)
   }
   if(event(44.62)||event(28.917)){
      note(131,.051*glass,.511,at,azimuth,53,.01);
      rustle(311,1.43,.333*glass,.88,at,azimuth,.109);
   }
 }
 return {tick,hush}
}
