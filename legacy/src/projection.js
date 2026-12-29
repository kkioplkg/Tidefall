// Playback controls are independent of simulation time and game input.
import {auric,auricSeconds,auricChapters,stopsInFilm} from './auric-film.js';
import {movie,duration} from './tour.js';
import {migration,length} from './migration.js';
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
export function projection($,model,audio,exportStill){
 const layer=$('film'),seek=$('filmSeek'),label=$('filmName'),toggle=$('filmPlay');
 const tracks=[{name:'两岸',duration,pose:movie},{name:'洄游',duration:length,pose:migration},
   {name:'第六班车',duration:auricSeconds,pose:auric,sound:3}];
 const here=$('filmHere'),part=$('filmChapter');
 const chapter=()=>auricChapters.reduce((a,[start],i)=>time>=start?i:a,0);
 let time=0,id=0,paused=false,held=false,raised=0,started=0,waiting=false,last=0;
 const lift=()=>{raised=performance.now();layer.classList.remove('quiet')};
 function play(value){
   paused=!value;last=performance.now();
   toggle.textContent=paused?'播放':'暂停';lift();
 }
 function open(index){
   id=index;held=false;waiting=audio.on;
   time=0;seek.value=0;seek.max=tracks[id].duration;
   label.textContent=tracks[id].name;
   here.hidden=part.hidden=id!==2;
   started=performance.now();play(true);
 }
 function seekTo(value){
   time=Math.max(0,Math.min(tracks[id].duration-1/30,value));
   last=performance.now();lift();
 }
 toggle.onclick=()=>play(paused);
 $('filmStill').onclick=()=>{play(false);exportStill()};
 layer.onpointermove=lift;layer.onfocusin=lift;
 layer.onclick=e=>{if(e.target===layer)play(paused)};
 seek.oninput=()=>seekTo(+seek.value);
 seek.onpointerdown=e=>{held=true;seek.setPointerCapture(e.pointerId);lift()};
 seek.onlostpointercapture=()=>{held=false;last=performance.now();lift()};
 function key(k){
   if(k==='Space')play(paused);
   else if(k==='KeyV')$('filmAudio').click();
   else if(k==='KeyP')$('filmStill').click();
   else if(k==='ArrowLeft'||k==='ArrowRight')seekTo(time+(k==='ArrowLeft'?-1:1)*(paused?1/30:5));
   else if(id===2&&(k==='ArrowUp'||k==='ArrowDown')){
     const i=Math.min(auricChapters.length-1,Math.max(0,chapter()+(k==='ArrowUp'?-1:1)));
     seekTo(auricChapters[i][0]);
   }
   else if(k==='Home')seekTo(0);
   else if(k==='End'){seekTo(tracks[id].duration);play(false)}
   else if(k==='Enter'&&document.activeElement?.tagName==='BUTTON'&&layer.contains(document.activeElement))document.activeElement.click();
   lift();
 }
 function advance(now){
   const dt=Math.min(.21,Math.max(0,(now-last)*.001));last=now;
   const track=tracks[id],status=audio.screening(track.sound??id);
   if(waiting&&(!audio.on||status?.prepared||status?.failed||now-started>4500))waiting=false;
   if(!paused&&!held&&!waiting)time+=dt;
   if(time>=track.duration)return false;
   const seconds=Math.floor(time);
   const info=waiting?'配乐载入中':clock(seconds)+'  /  '+clock(track.duration);
   if($('filmTime').textContent!==info)$('filmTime').textContent=info;
   layer.classList.toggle('quiet',!paused&&!held&&!waiting&&now-raised>2850);
   if(!held)seek.value=time;
   return true;
 }
 function view(){
   const pose=tracks[id].pose(time,model);
   if(id===2){
     const i=chapter(),label=String(i+1).padStart(2,'0')+'　/　'+auricChapters[i][1];
     const door=(pose.door==='coach'?'接着乘车':'去'+stopsInFilm[pose.door][0])+'　G';
     if(here.textContent!==door)here.textContent=door;
     if(part.textContent!==label)part.textContent=label;
   }
   pose.freeze=paused||held||waiting;
   return pose;
 }
 return {open,key,advance,view,stale:()=>{last=performance.now()},get id(){return id},get time(){return time},
   get paused(){return paused},get name(){return tracks[id].name},get waiting(){return waiting}};
}
