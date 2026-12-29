// Keep one decoded PCM buffer for the entire screening. Seeking only
// replaces the short-lived source node, with a fade on both heads.
import {studioChannel} from './edition.js';
export function dubTrack(ctx,dest,clip,release){
 const buffer=ctx.createBuffer(2,clip.n,clip.rate);
 for(let i=0;i<2;i++)buffer.copyToChannel(clip.pcm[i],i);
 const output=ctx.createGain(),monitor=ctx.createAnalyser();
 output.gain.value=.847;output.connect(dest);output.connect(monitor);
 monitor.fftSize=2048;monitor.minDecibels=-98;monitor.maxDecibels=-31;
 monitor.smoothingTimeConstant=.56;
 const bins=new Uint8Array(monitor.frequencyBinCount),levels=new Float32Array(20);
 const anchors=Array.from({length:21},(_,i)=>Math.min(bins.length-1,Math.max(1,Math.round(32*2**(i*.441)*monitor.fftSize/ctx.sampleRate))));
 const span=buffer.duration;
 let pos=0,zero=-1,head=null,muted=false,closed=false;
 function position(){
   if(!head)return pos;
   const t=Math.max(pos,Math.min(span,ctx.currentTime-zero));
   if(t>=span){pos=span;head=null}
   return t
 }
 function pause(){
   pos=position();if(!head)return;
   const now=ctx.currentTime,{src,gain}=head;
   gain.gain.cancelScheduledValues(now);
   gain.gain.setTargetAtTime(0,now,.005);
   src.stop(now+.032);head=null
 }
 function seek(at,play=!!head){
   if(closed)return;
   pause();pos=Math.max(0,Math.min(span,at));
   if(!play||pos>=span)return;
   if(ctx.state==='suspended')ctx.resume().catch(()=>pause());
   const src=ctx.createBufferSource(),gain=ctx.createGain();
   src.buffer=buffer;src.connect(gain);gain.connect(output);
   const start=ctx.currentTime+.016;
   gain.gain.value=0;gain.gain.setTargetAtTime(1,start,.007);
   head={src,gain};zero=start-pos;
   src.onended=()=>{src.disconnect();gain.disconnect()};
   src.start(start,pos)
 }
 function mute(){
    muted=!muted;
    output.gain.setTargetAtTime(muted?0:.847,ctx.currentTime,.017)
 }
 function spectrum(){
    if(head&&!muted){
       monitor.getByteFrequencyData(bins);
       for(let i=0;i<20;i++){
         let hi=0;
         for(let j=anchors[i];j<=anchors[i+1];j++)hi=Math.max(hi,bins[j]);
         levels[i]=hi/255
       }
    }
    return {levels,dial:studioChannel}
 }
 function close(){
    if(closed)return;
    pause();closed=true;release();
    setTimeout(()=>{output.disconnect();monitor.disconnect()},70)
 }
 return {position,pause,seek,mute,spectrum,close,get muted(){return muted},get running(){return !!head}}
}
