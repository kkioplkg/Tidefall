import {jacket,channel} from './after-midnight.js';
import {albums,loops} from './edition.js';
import districts from '../assets/lake-score/cues.json';
import {region} from './north-plan.js';
const tracks=albums;
const dialOrder=[...channel,'dawn',...districts.map(q=>q.id)];
function newSleeve(track){
 const art=new Image(144,144);
 art.alt=track.cn+' / '+track.location;
 art.src='data:image/webp;base64,'+document.getElementById('print-'+track.id).textContent;
 return art
}
import {readAudio,needle,validOrder} from './record-mix.js';
import {cassette} from './wire-jacket.js';
const key='tidefall.radio.1';
const printKey='tidefall.private.dawn.1';
const personal={id:'dawn',en:'FIRST LIGHT',cn:'破晓',location:'我的剪辑',fade:0};
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));

// Equal-power return built into the final few seconds of the decoded buffer.
// Only the first pass has an intro. The sample after the overlap is the one
// immediately following the last mixed sample, including upon a long RAF stall.
export function sealLoop(buffer,seconds){
 const length=Math.min(buffer.length>>2,Math.round(seconds*buffer.sampleRate));
 for(let c=0;c<buffer.numberOfChannels;c++){
   const s=buffer.getChannelData(c),base=s.length-length;
   for(let i=0;i<length;i++){
      const u=i/(length-1)*Math.PI*.5;
      s[base+i]=s[base+i]*Math.cos(u)+s[i]*Math.sin(u)
   }
 }
 return length/buffer.sampleRate
}
export function nightRadio(){
 const index=new Map(tracks.map(q=>[q.id,q]));
 let chosen=null,generation=0;
 try{
    const value=JSON.parse(localStorage.getItem(printKey));
    if(validOrder(value)){chosen=value;index.set(personal.id,personal)}
 }catch{}
 let mode='auto',volume=56,ctx,output,live=null,loading='',target='',desired='',since=-1;
 const bookmarks={},bad=new Set(),staged=new Map();
 const levels=new Float32Array(20);
 let probe,fft;
 // A passive analysis branch on the decoded song bus. It sees exactly
 // the local mix at a transition and cannot receive a microphone signal.
 function spectrum(active){
    if(!active||!ctx||!output||!live||volume<=0){levels.fill(0);return levels}
    if(!probe){
       probe=ctx.createAnalyser();probe.fftSize=2048;probe.smoothingTimeConstant=.657;
       probe.minDecibels=-98;probe.maxDecibels=-31;
       fft=new Uint8Array(probe.frequencyBinCount);output.connect(probe)
    }
    probe.getByteFrequencyData(fft);
    const bin=i=>Math.min(fft.length-1,Math.max(1,Math.round(32*2**(i*.441)*probe.fftSize/ctx.sampleRate)));
    for(let i=0;i<levels.length;i++){
       let peak=0;
       for(let j=bin(i);j<=bin(i+1);j++)peak=Math.max(peak,fft[j]);
       levels[i]=peak/255
    }
    return levels
 }
 let duck=1,previous=-1,previousDuck=-1,started=0;
 try{
   const o=JSON.parse(localStorage.getItem(key));
   if(o&&typeof o.level==='number'&&Number.isFinite(o.level))volume=clamp(o.level,0,100);
   if(o&&(['auto','off'].includes(o.mode)||index.has(o.mode)))mode=o.mode;
 }catch{}
 function setup(ac,dest){
   if(ac.startRendering)return;
   ctx=ac;output=ac.createGain();output.gain.value=0;output.connect(dest)
 }
 const position=at=>{
   if(!live)return 0;
   const p=at-live.at+live.offset,n=live.track.fade;
   return p<=live.length?p:n+(p-n)%(live.length-n)
 };
 function release(at,seconds){
    if(!live)return;
    const {source,trim,track}=live;
    bookmarks[track.id]=Math.max(0,position(at));
    trim.gain.cancelScheduledValues(at);trim.gain.setTargetAtTime(0,at,seconds*.225);
    source.stop(at+seconds);live=null
 }
 async function switchCue(name){
   if(loading||!name||bad.has(name)||live?.track.id===name)return;
   loading=name;
   try{
     const track=index.get(name),copy=generation,custom=track===personal;
     if(!track)return;
     const audio=custom?await needle(ctx,chosen):await ctx.decodeAudioData(readAudio(track));
     if(desired!==name||custom&&copy!==generation)return;
     const start=custom?0:sealLoop(audio,track.fade);
     const source=ctx.createBufferSource(),trim=ctx.createGain();
     const t=ctx.currentTime,first=!live;
     release(t,2.57);
     const at=t+.026,offset=bookmarks[name]||0;
     source.buffer=audio;source.loop=true;source.loopStart=start;source.loopEnd=audio.duration;
     trim.gain.value=0;source.connect(trim);trim.connect(output);
     const handle=++started;
     staged.set(handle,source);
     source.onended=()=>{source.disconnect();trim.disconnect();staged.delete(handle)};
     live={source,trim,track,at,offset,length:audio.duration};
     trim.gain.setTargetAtTime(1,at,first?.31:.71);source.start(at,offset)
   }catch(e){if(index.has(name))bad.add(name);console.warn('Cue unavailable',name,e.message)}
   finally{loading=''}
 }
 function choose(p,location){
   if(mode!=='auto')return mode==='off'?'':mode;
   if(location==='air')return 'air';
   if(location==='deck'||location==='bridge'||location==='forum'||location==='loft'||location==='roof'||location==='crown')return 'orbit';
   if(location==='lift')return desired||(p.z< -280?'copper':'ferry');
   if(p.z< -628)return region(p.x,p.z).cue;
   return p.z< -280?'copper':'ferry'
 }
 function update(p,place,soften=1){
   if(!ctx)return;
   const t=ctx.currentTime,preferred=choose(p,place),q=loops[preferred]||preferred;
   if(q!==target){target=q;since=t}
   if(!q||!live||t-since>.49)desired=q;
   if(!desired)release(t,.7);
   else if(volume>0)switchCue(desired);
   duck=soften;
   if(previous!==volume||previousDuck!==duck){
     output.gain.setTargetAtTime(.444*(volume/100)**1.21*duck,t,duck<previousDuck?.127:.47);
     previous=volume;previousDuck=duck
   }
 }
 function set(pref,level=volume){
   if(index.has(pref)||pref==='auto'||pref==='off')mode=pref;
   if(Number.isFinite(level))volume=clamp(level,0,100);
   try{localStorage.setItem(key,JSON.stringify({mode,level:volume}))}catch{}
 }
 function keep(order){
   if(order&&!validOrder(order))return false;
   generation++;chosen=order?.slice()||null;
   bad.delete(personal.id);
   if(live?.track===personal)release(ctx.currentTime,.52);
   delete bookmarks[personal.id];
   if(!chosen){
     index.delete(personal.id);
     if(mode===personal.id)set('auto');
     if(target===personal.id)target='';
     if(desired===personal.id)desired=''
   }else index.set(personal.id,personal);
   try{
      if(chosen)localStorage.setItem(printKey,JSON.stringify(chosen));
      else localStorage.removeItem(printKey);
      return true
   }catch{return false}
 }
 function status(){
   const track=live?.track;
   return {mode,volume,duck,edition:chosen?.join('')||'',track:track?.id||'',name:track?.en||'',cn:track?.cn||'',location:track?.location||'',
    waiting:loading,elapsed:live?position(ctx.currentTime):0,length:live?.length||0,
    level:output?.gain.value||0,active:staged.size,failed:[...bad],starts:started}
 }
 return {setup,update,status,set,tracks,spectrum,keep,get edition(){return chosen?.join('')||''},
   get station(){return live?dialOrder.indexOf(live.track.id):-1}}
}

export function radioPanel($,audio,show,unlock){
  const menu=$('radio'),choice=$('musicPick'),slider=$('musicGain'),line=$('playing'),info=$('radioText');
  const radio=audio.radio;
  let art=-1,cover='';
  const record=new Option('破晓　·　我的剪辑',personal.id);
  function refresh(){
    const v=radio.edition;if(cover===v)return;
    cover=v;
    if(v){
       covers[4]=cassette(Array.from(v,Number));
       if(!record.parentNode)choice.add(record,choice.options.length-1)
    }else{record.remove();covers[4]=null}
    if(art===4)art=-2
  }
  const covers=[...channel.map((id,i)=>jacket(i)),null,...districts.map(newSleeve)];
  function dial(){
    const n=audio.on&&radio.status().volume?radio.station:-1;
    if(art===n)return;
    art=n;const s=$('jacket');s.hidden=n<0;
    if(n>=0)s.replaceChildren(covers[n])
  }
  for(const q of radio.tracks)choice.add(new Option(q.cn+'　·　'+q.location,q.id));
  choice.add(new Option('只听环境音','off'));
  const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  function paint(){
    if(menu.hidden)return;
    const s=radio.status();
    dial();$('outGain').textContent=s.volume+'%';
    $('startAudio').textContent=audio.on?'关闭全部声音':'开启声音';
    line.textContent=!audio.on?'已静音':s.mode==='off'||!s.volume?'环境音':s.failed.includes(s.mode)||(!s.track&&s.failed.length)?'此浏览器无法解码音乐':s.waiting?'正在切换…':s.name||'正在准备…';
    info.textContent=audio.on&&s.mode!=='off'&&s.track?s.cn+'　·　'+s.location+'　'+clock(s.elapsed)+' / '+clock(s.length):'在城区之间移动时自动切换配乐';
    $('musicMeter').value=s.length?s.elapsed/s.length:0
  }
  function toggle(){
    menu.hidden=!menu.hidden;
    if(menu.hidden){document.activeElement?.blur();return}
    unlock();refresh();const s=radio.status();choice.value=s.mode;slider.value=s.volume;paint()
  }
  const close=()=>{if(!menu.hidden)toggle()};
  $('radioBtn').onclick=$('radioClose').onclick=toggle;
  $('startAudio').onclick=()=>{show();paint()};
  const change=()=>{radio.set(choice.value,Number(slider.value));if(!audio.on&&choice.value!=='off'&&slider.valueAsNumber)show();paint()};
  slider.oninput=choice.onchange=change;
  menu.onkeydown=e=>{if(e.code!=='Escape'&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Enter','Home','End'].includes(e.code))e.stopPropagation()};
  document.addEventListener('pointerdown',e=>{if(!menu.contains(e.target)&&!$('radioBtn').contains(e.target))close()});
  return {paint,toggle,close,get open(){return !menu.hidden}}
}
