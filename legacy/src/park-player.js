// On-demand voices at the Driftwood pavilion. Sound and the moving keys
// share the audio clock, including during a long render frame.
import {score,mixHarp,pluck} from './harp-music.js';
import {pavilion} from './north-plan.js';
const {min,max,hypot,exp,abs}=Math;
const blank=()=>({side:-1,notes:[],hands:[],alive:false,elapsed:0,length:0,manual:false});
export function parkPlayer(ac,output,now){
 const bank=new Map(),tails=new Set();
 const wall=ac.createGain(),filter=ac.createBiquadFilter(),pan=ac.createStereoPanner();
 filter.type='lowpass';filter.frequency.value=12800;filter.Q.value=.412;
 wall.connect(filter);filter.connect(pan);pan.connect(output);
 let song=null,manual=false,strikes=0,count=0;
 function buffer(idx,build){
   if(bank.has(idx))return bank.get(idx);
   const {left,right,rate}=build();
   const b=ac.createBuffer(2,left.length,rate);
   b.copyToChannel(left,0);b.copyToChannel(right,1);bank.set(idx,b);return b
 }
 function start(b,level){
   const tone=ac.createBufferSource(),out=ac.createGain();
   tone.buffer=b;tone.connect(out);out.connect(wall);
   const t=now()+.014;
   const part={tone,out,t,length:b.duration};
   out.gain.value=0;
   out.gain.setTargetAtTime(level,t,.004);tone.start(t);
   tone.onended=()=>{
      if(song===part)song=null;
      tails.delete(part);tone.disconnect();out.disconnect()
   };
   return part
 }
 function fade(part,soft=false){
   if(!part)return;
   const t=now(),g=part.out.gain;
   g.cancelScheduledValues(t);g.setTargetAtTime(0,t,soft?.134:.056);
   try{part.tone.stop(t+(soft?.68:.274))}catch{}
   tails.delete(part)
 }
 function stop(){
    manual=false;fade(song);song=null;
    for(const p of tails)fade(p)
 }
 function listen(side){
    fade(song,true);song=null;
    if(side<0)return;
    const b=buffer(10+side,()=>mixHarp(side));
    song=start(b,.529);song.side=side;song.sheet=score(side);
    count++
 }
 function play(k){
   if(!manual||k<0||k>=8)return false;
   // Rearticulate with a brief release rather than summing an arbitrary
   // number of overlapping glass strikes on a single bar.
   const t=now();
   for(const q of tails)if(q.bar===k){
      if(t-q.t<.042)return false;
      fade(q)
   }
   if(tails.size>=6)fade(tails.values().next().value);
   const part=start(buffer(k,()=>pluck(k)),song?.514:.564);
   part.bar=k;tails.add(part);strikes++;
   return true
 }
 function touch(open){manual=!!open}
 let preflight=false;
 function tick(p,place,dialogue){
   // With sound enabled, prepare the first side between frames on approach.
   if(!preflight&&place==='ground'&&!p.film&&abs(p.y-6)<4.1&&hypot(pavilion.x-p.x,pavilion.z-p.z)<19&&typeof requestIdleCallback==='function'){
     preflight=true;
     requestIdleCallback(()=>{if(ac.state==='running')buffer(10,()=>mixHarp(0))})
   }
   if(!song&&!manual&&!tails.size)return false;
   const dx=pavilion.x-p.x,dz=pavilion.z-p.z,d=hypot(dx,dz);
   if(place!=='ground'||p.film||d>22||abs(p.y-6)>4.1){stop();return false}
   if(d>4.6)manual=false;
   const vol=d<4.6?1:(22-d)/17.4;
   const t=now();
   wall.gain.setTargetAtTime(vol**1.36*(dialogue?.491:1),t,.066);
   filter.frequency.setTargetAtTime(1480+12400*vol,t,.127);
   pan.pan.setTargetAtTime(.577*(dx*Math.cos(p.a)-dz*Math.sin(p.a))/max(7.2,d),t,.086);
   return !!song||!!tails.size
 }
 function read(){
    const t=now(),s=blank();
    if(song){
       s.side=song.side;s.length=song.length;s.elapsed=t-song.t;
       s.name=song.sheet.name;
       for(const n of song.sheet.notes){
          const age=s.elapsed-n.t;
          if(age<0||age>2.5)continue;
          s.notes.push({bar:n.bar,age,strength:(.42+.58*(n.velocity??1))*exp(-age*2.611),answer:n.answer})
       }
    }
    for(const q of tails){
       const age=t-q.t;
       if(age>=0&&age<2.68)s.hands.push({bar:q.bar,age,strength:exp(-age*2.343)})
    }
    s.manual=manual;s.strikes=strikes;s.plays=count;s.alive=!!song||!!tails.size;
    return s
 }
 return {listen,play,tick,touch,stop,read,get manual(){return manual}}
}
