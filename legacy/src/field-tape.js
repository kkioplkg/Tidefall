import {master,soundStops,tapeBytes} from './field-sound.js';

const key='tidefall.nine.seconds.1';
export function fieldTape(){
 const tape=[],bars=new Float32Array(24);
 let durable=true,ctx,bus,source,fade,at=0,done=0,envelope,index=-1,elapsed=0,last='';
 try{
    const c=JSON.parse(localStorage.getItem(key)||'[]');
    if(Array.isArray(c))for(const i of c)if(Number.isInteger(i)&&soundStops[i]&&!tape.includes(i))tape.push(i)
 }catch{durable=false}
 const state=()=>({duration:done,elapsed,running:!!source,index,order:[...tape],durable,last});
 const set=(context,dest)=>{ctx=context;bus=dest};
 function stop(){
   if(!source)return;
   const t=ctx.currentTime;
   fade.gain.cancelScheduledValues(t);fade.gain.setTargetAtTime(0,t,.012);source.stop(t+.072);
   source=null;index=-1;last='';bars.fill(0)
 }
 // Three short in-world acoustic events. Their order follows the player's
 // journey. A tape already in the bag can be auditioned without duplicating it.
 function play(i=-1){
   if(!ctx||i<0&&!tape.length)return false;
   return run(i,master(i<0?tape:[i]),0)
 }
 function run(i,clip,offset){
   if(!ctx||!clip)return false;
   stop();index=i;
   const buffer=ctx.createBuffer(2,clip.n,clip.rate);
   buffer.copyToChannel(clip.pcm[0],0);buffer.copyToChannel(clip.pcm[1],1);
   const s=ctx.createBufferSource(),g=ctx.createGain();
   s.buffer=buffer;g.gain.value=.847;
   s.connect(g);g.connect(bus);
   source=s;fade=g;elapsed=offset;at=ctx.currentTime+.032-offset;done=buffer.duration;envelope=clip.envelope;
   last=i===-2?'PRINT 90':i<0?'PLAY '+tape.length:'REC '+soundStops[i].id;
   s.start(at+offset,offset);s.onended=()=>{s.disconnect();g.disconnect()};return true
 }
 function location(level,p){
   if(level==='bridge'&&p.z< -479.1&&p.z> -516.1)return 0;
   if(level==='bridge'&&Math.hypot(p.x+158.089,p.z+467.226)<2.41)return 1;
   if(level==='ground'&&p.z< -7.97&&p.z> -10.923&&p.x>45.52&&p.x<48.37)return 2;
   if(level==='forum'&&p.x> -171.235&&Math.abs(p.z+541.37)<2.697)return 3;
   return -1
 }
 function tick(level,p,say){
    if(!source)return;
    if(location(level,p)!==(index<0?3:index)){stop();return}
    elapsed=Math.max(0,Math.min(done,ctx.currentTime-at));
    for(let k=0;k<bars.length;k++)bars[k]=envelope[Math.floor(elapsed*100)-(23-k)]||0;
    if(elapsed+.001>=done){
       const i=index;
       source=null;index=-1;bars.fill(0);
       if(i===-2)return;
       if(i<0){say('迟到的九秒　·　播放完毕'+(tape.length===3?'　/　K 保存录音':''),2900);return}
       if(!tape.includes(i)){
         tape.push(i);
         try{localStorage.setItem(key,JSON.stringify(tape));durable=true}catch{durable=false}
       }
       say(soundStops[i].cue+'　·　'+tape.length+' / 3'+(tape.length===3?'　/　可以回金塔录音间了':'')+(durable?'':'　/　仅本次有效'),3000)
    }
 }
 function hint(i){
    if(i<0)return '';
    if(source){
       const n=Math.round(elapsed/done*12);
       return (index<0?'PLAY':'REC')+'　'+('▰'.repeat(n)+'▱'.repeat(12-n))+'　'+elapsed.toFixed(1)+' s'
    }
    if(i===3)return tape.length===3?'<kbd>K</kbd> 留下原带　·　<kbd>G</kbd> 混录九十秒':'<kbd>G</kbd> 采声手记　'+tape.length+' / 3';
    return '<kbd>G</kbd> '+(tape.includes(i)?'重听':'采声')+' · '+soundStops[i].label+'　'+tape.length+' / 3'
 }
 function playTitle(){
   return source?'停下录音带':!tape.length?'打开采声手记　·　迟到的九秒':'播放采声带　·　'+tape.length*3+' 秒'
 }
 function save(){
   if(tape.length!==3)return false;
   const b=new Blob([tapeBytes(tape)],{type:'audio/wav'});
   const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='迟到的九秒 · '+tape.map(i=>soundStops[i].label).join(' · ')+'.wav';
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),18000);return true
 }
 function controls(area,button,go){
    const title=document.createElement('span');
    title.textContent='迟到的九秒　/　去现场按 G 采声，再到录音间按 E 回放';
    title.className='soundGuide';area.append(title);
    for(const [i,stop] of soundStops.entries()){
      button(area,'collect-'+stop.id,(tape.includes(i)?(tape.indexOf(i)+1)+' · ':'')+stop.title,()=>go(stop.id),tape.includes(i))
    }
 }
 return {state,stop,play,programme:(clip,offset)=>run(-2,clip,offset),location,tick,hint,playTitle,save,set,controls,bars,
   get running(){return !!source},get elapsed(){return elapsed},get size(){return tape.length}}
}
