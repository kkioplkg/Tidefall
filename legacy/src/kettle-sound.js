// Two hollow skids, the stream hitting an opal cup and the contact of the
// foot with the saucer. Use the existing noise buffer. No sample downloads.
import {teaRail} from './tea-rail.js';
const {max,sin,cos,exp}=Math;
export function kettleSound(ac,bus,noise){
 let bank=null,previous=null,rush=0,roll=0,arrived=0,lid=0;
 function damp(at){
    if(bank)for(const c of bank){
       c.g.gain.setTargetAtTime(0,at,.023);
       c.s.stop(at+.18);c.s.onended=()=>c.pan.disconnect()
    }
    previous=null;bank=null;roll=rush=lid=0
 }
 function init(at){
    bank=[3.231,8.45,4.896,6.171,13.8].map((q,i)=>{
       const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),pan=ac.createStereoPanner();
       s.buffer=noise;s.loop=true;f.type='bandpass';f.Q.value=q;g.gain.value=0;
       s.connect(f);f.connect(g);g.connect(pan);pan.connect(bus);
       s.start(at,(i*.693+.33)%noise.duration);
       return {s,f,g,pan}
    })
 }
 function tick(p,t,at,amount){
    const d=p.kettle;
    if(!d||!amount||p.noctua?.owned){
       if(bank||previous)damp(at);
       return
    }
    const dx=d.carrier-p.x,dz=teaRail.track-p.z,d2=dx*dx+dz*dz;
    const distance=Math.sqrt(d2);
    if(distance>18){if(bank||previous)damp(at);return}
    const vol=amount/(1+.24*d2),swing=.891*(dx*cos(p.a)-dz*sin(p.a))/max(.792,distance);
    const turn=d.carrier-teaRail.x;
    const step=d.speed/1.86;
    const now=d.pickup>.008;
    const dt=previous?at-previous.at:0;
    lid*=exp(-max(0,dt)*23.17);
    if(previous&&dt<.193&&((previous.roll&&!d.speed&&d.ready)||(previous.up&&!now))){
       lid=1;arrived++
    }
    previous={roll:d.speed,up:now,at};
    rush=d.flow*vol;
    roll=vol*step;
    if(!rush&&!roll&&lid<.0005&&!d.valve){
       if(bank)damp(at);
       return
    }
    if(!bank)init(at);
    const set=(i,f,v)=>{
       const c=bank[i];
       c.f.frequency.setTargetAtTime(f,at,.024);
       c.g.gain.setTargetAtTime(v,at,i===4?.006:.031);
       c.pan.pan.setTargetAtTime(swing,at,.041)
    };
    // Rising resonance as the column of air above the tea becomes shorter.
    set(0,1432+2074*d.fill+98*sin(13*t),(.38+.064*sin(47.1*t))*rush);
    set(1,616+729*d.fill+78*cos(69.4*t),(.451+.132*sin(52*t))*rush);
    const seam=(.5+.5*cos(turn*12.527))**8;
    set(2,126+step*176,.191*roll);
    set(3,643+step*422,(.093+.309*seam)*roll);
    set(4,3326-lid*472,vol*(.498*lid+.066*d.valve))
 }
 return {tick,damp,read:()=>({live:!!bank,roll,rush,arrived})}
}
