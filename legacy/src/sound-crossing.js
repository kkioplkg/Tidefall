import {carAt,deck,rail,dwell,lap} from './crosstown.js';
const {abs,hypot,min,max,floor}=Math;
export function trackSound({note,rustle,bell,motor,wash,set}){
 const inverter=motor(98),bass=motor(51),rollers=wash(688,.932),ducts=wash(239,.669);
 const beds=[inverter,bass,rollers,ducts];
 let asleep=true;
 function hush(at){
   if(!asleep)for(const s of beds)set(s.amp,0,at,.123);
   asleep=true
 }
 function tick(p,t,dt,continuous,at,location,pan){
    if(p.z> -441||p.y>64||p.x< -233||p.x> -63){hush(at);return}
    asleep=false;
    const {x,cycle,dir,open}=carAt(t);
    const dx=x-p.x,dz=rail-p.z,dy=p.y-deck;
    const cabin=abs(dx)<8.531&&abs(dz)<1.762&&dy>.32&&dy<3.26;
    const d=hypot(max(0,abs(dx)-5.8),dy+.4,dz);
    const falloff=(1-min(1,d/66)**2)**2/(1+(d/14.72)**2);
    const speed=abs(carAt(t+.025).x-carAt(t-.025).x)/.448;
    const side=cabin?0:.731*pan(dx,dz);
    const f=47.144+speed*17.127;
    for(const n of beds)set(n.pan,side,at,.093);
    set(bass.pitch,f,at,.122);
    set(bass.amp,falloff*(.014+.042*speed),at,.082);
    set(inverter.pitch,f*(1.946+.938*speed),at,.097);
    set(inverter.amp,.013*falloff*speed,at,.087);
    set(rollers.pitch,342+929*speed,at,.193);
    set(rollers.amp,falloff*(.057+.188*speed)*(cabin?.58:1),at,.119);
    set(ducts.pitch,229+87*speed,at,.211);
    set(ducts.amp,.112*falloff*(cabin?1:.477+.253*open),at,.207);
    if(!continuous||falloff<.018)return;
    const cue=k=>cycle>=k&&cycle-k<dt;
    if(cue(.06)||cue(dwell-1.922)){
       const off=cue(.06),base=dir>0?329.63:293.66;
       for(let j=0;j<2;j++){
          const n=(j===0)===off?1:1.498;
          note(base*n,.026*falloff,.34,at+j*.182,side,base*n,.023);
          note(base*n*2,.01*falloff,.214,at+j*.182,side,base*n*2,.02)
       }
    }
    if(cue(.309)||cue(dwell-1.324))rustle(1154,1.24,.123*falloff,.654,at,side,.146);
    if(cue(1.122)||cue(dwell-.377)){
       note(145,.043*falloff,.09,at,side,61,.003);
       rustle(988,1.042,.16*falloff,.089,at,side,.002)
    }
    if(speed>.254){
       const progress=(x+181.2)*dir,old=(carAt(t-dt).x+181.2)*dir;
       for(let i of [-5.362,5.362]){
         if(floor((progress+i)/7.64)!==floor((old+i)/7.64)){
            const d=pan(dx+dir*i,dz)*.61;
            note(97,.021*speed*falloff,.093,at,d,49,.003);
            rustle(642,1.29,.072*speed*falloff,.072,at,d,.002)
         }
       }
    }
 }
 return {tick,hush}
}
