import {personalReel} from './dawn-film.js';
import {cassette} from './wire-jacket.js';
import {printFrame} from './print.js';
import {dawnPrint} from './dawn-print.js';
const hh=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
const put=(e,txt)=>{if(e.textContent!==txt)e.textContent=txt};
const el=(parent,id,tag='div',className='')=>{
  const q=document.createElement(tag);if(id)q.id=id;if(className)q.className=className;
  parent.append(q);return q
};
export function dawnScreen($,model,audio,ops){
 const modal=$('leaflet'),root=el(modal,'dawn');
 root.hidden=true;root.setAttribute('aria-label','破晓 · 私人放映');
 let soundtrack=null,sound=null,film=null,time=0,shown=-2,info=null,letter=true,until=0,printing=false,drag=false,resume=false;
 const reveal=()=>{until=performance.now()+2910;root.classList.remove('dark')};
 const button=(parent,name,label,title,fn)=>{
    const q=el(parent,name,'button');q.type='button';q.title=title;put(q,label);
    q.onclick=()=>{reveal();fn()};return q
 };
 const fade=el(root,'dawnFade'),end=el(root,'dawnEnd'),title=el(root,'dawnHead');
 end.hidden=true;
 const receipt=el(end,'dawnCard'),label=el(receipt,'dawnSleeve'),note=el(receipt,'dawnReceipt');
 note.setAttribute('role','status');
 const edition=el(note,'','small'),line=el(note,'','h2'),cost=el(note,'','p'),cues=el(note,'','span');
 function finish(){
   const {order,lines,vote,clips}=film.story;
   const {fare,bowl}=film.prices;
   label.replaceChildren(cassette(order));label.setAttribute('aria-hidden','true');
   put(edition,'SIDE B　 /　'+['等待第十二票','补贴早船','补贴夜餐'][vote]);
   put(line,lines.at(-1)[2]);
   put(cost,'首班船 '+fare+' 铢　·　热餐 '+bowl+' 铢');
   put(cues,clips.filter(c=>c.index!=null).map(c=>c.title).join('　/　'));
   end.hidden=false
 }
 const mast=el(title,'dawnFlag');mast.innerHTML='<i>04:53</i><span>破晓</span>';
 const here=el(title,'dawnPlace','span');
 const exportBtn=button(title,'dawnMP4','导出影片','本地生成 MP4',()=>{
   if(printing)return;
   pause();printer.open({film,clip:soundtrack,letter,restore:()=>{resize();render()}})
 });
 const exit=button(title,'dawnExit','返回剪辑台　×','返回剪辑台 · Esc',close);
 const text=el(root,'dawnCaption'),tag=el(root,'dawnText','p');
 tag.hidden=true;
 const foot=el(root,'dawnFoot'),bar=el(foot,'dawnTrack');
 const ticks=el(bar,'dawnMarks'),scrub=el(bar,'dawnTime','input');
 scrub.type='range';scrub.min=0;scrub.max=90;scrub.step=.01;
 scrub.setAttribute('aria-label','放映时间');
 const strip=el(foot,'dawnControls');
 const play=button(strip,'dawnPlay','暂停','播放或暂停 · 空格',toggle);
 const clock=el(strip,'dawnClock','span');
 button(strip,'dawnPrev','‹','上一镜 · ↑',()=>skip(-1));
 button(strip,'dawnNext','›','下一镜 · ↓',()=>skip(1));
 const mute=button(strip,'dawnMute','声音','开关这场放映的声音 · V',()=>{sound.mute();paint()});
 const words=button(strip,'dawnCC','字幕','开关字幕 · S',()=>{letter=!letter;paint()});
 const print=button(strip,'dawnPrint','留影','保存当前镜头 · P',plate);
 const jump=button(strip,'dawnWalk','去这里','走进本段故事 · G',go);
 const printer=dawnPrint(root,model,()=>{if(film){reveal();exportBtn.focus({preventScroll:true})}});
 function resize(){
    if(!film||printer.busy)return;
    const unit=Math.max(2,Math.round(Math.min(120,devicePixelRatio*Math.min(innerWidth/16,innerHeight/10))));
    model.resize(unit*16,unit*10);shown=-2
 }
 function open(clip,order){
    if(film)return false;
    const q=audio.audition(clip);if(!q)return false;
    soundtrack=clip;sound=q;film=personalReel(model,clip,q,order);
    ops.grade(false);time=0;letter=true;drag=false;
    ticks.replaceChildren();
    for(const c of film.story.clips.slice(1)){
       const tick=el(ticks,'','i');
       tick.style.left=(c.start/90*100)+'%';
       if(c.start>=78&&c.start<=87)tick.className='spot'
    }
    root.hidden=false;modal.classList.add('previewing');modal.setAttribute('aria-labelledby','dawnFlag');
    $('view').classList.add('widePrint');resize();
    // Paint the first frame before starting the audio master. The
    // transport clock is the only time base after the preroll.
    render();sound.seek(0,true);reveal();paint();play.focus({preventScroll:true});
    return true
 }
 function close(){
    if(!film)return;
    const previous=sound;soundtrack=film=sound=info=null;printer.close();
    end.hidden=true;label.replaceChildren();
    previous.close();drag=false;root.hidden=true;tag.hidden=true;
    modal.classList.remove('previewing');modal.setAttribute('aria-labelledby','leafTitle');
    $('view').classList.remove('widePrint');ops.grade(true);ops.resize();
    $('cutShow')?.focus({preventScroll:true})
 }
 function go(){const place=info.place;close();ops.visit(place)}
 function pause(){
    if(!sound)return;
    sound.pause();time=sound.position();reveal();paint()
 }
 function seek(t,on=sound.running){
    if(!sound)return;
    sound.seek(Math.max(0,Math.min(t,90)),on);
    time=sound.position();shown=-2;reveal();paint()
 }
 function toggle(){
   if(sound.running)pause();else seek(time>=89.999?0:time,true)
 }
 function skip(d){
   const shots=film.story.clips;
   const q=d<0?shots.findLast(v=>v.start<info.cut-.01):shots.find(v=>v.start>time+.04);
   seek(q?q.start:d<0?0:90)
 }
 function paint(){
    info=film.details(time);
    const idle=!sound.running&&time===90;
    if(idle&&end.hidden)finish();else if(!idle)end.hidden=true;
    root.classList.toggle('dark',sound.running&&!drag&&performance.now()>until);
    put(here,idle?'放映结束':info.name);put(play,idle?'重播':sound.running?'暂停':'继续');
    put(clock,hh(time)+' / 01:30');put(mute,sound.muted?'静音':'声音');
    const where=({steps:'蓝塔台阶',seat:'第十二席',voice:'录音间',port:'旧港望台',bowl:'夜餐窗',fare:'票亭',bridge:'连桥',deck:'观景厅',flight:'起降坪',ferry:'栈桥',hours:'同业会'})[info.place]||info.name;
    put(jump,'去'+where+'　↗');jump.title='走进'+where+' · G';
    words.setAttribute('aria-pressed',String(letter));mute.setAttribute('aria-pressed',String(!sound.muted));
    put(text,letter?info.caption:'');text.hidden=!text.textContent;
    if(!drag)scrub.value=String(time);
    bar.style.setProperty('--where',(time/90*100).toFixed(3)+'%')
 }
 function render(){
    if(!film||printer.busy)return;
    time=sound.position();paint();
    if(shown===time)return;
    const k=film.show(time);fade.style.opacity=String(1-k);shown=time
 }
 async function plate(){
   if(printing||!film)return;
   printing=true;exportBtn.disabled=true;const which=film,stamp=time;
   const w=3840,h=2400;print.disabled=true;
   try{
      tag.hidden=false;put(tag,'正在冲印 …');
      const page=new OffscreenCanvas(w,h);
      try{
        model.resize(w,h,0);film.show(stamp);
        page.getContext('2d',{willReadFrequently:true,alpha:false}).drawImage($('view'),0,0)
      }finally{resize()}
      const image=await printFrame(page);
      const a=document.createElement('a');a.href=URL.createObjectURL(image);
      a.download='潮落城 · 破晓 '+stamp.toFixed(3)+' · '+which.details(stamp).name+'.png';a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),18000);
      if(film===which)put(tag,'已保存画面　3840 × 2400')
   }catch{if(film===which)put(tag,'留影失败，请重试')}
   finally{
      exportBtn.disabled=print.disabled=printing=false;
      setTimeout(()=>{if(film===which&&!printing)tag.hidden=true},2300)
   }
 }
 const keys={Space:toggle,Escape:close,KeyG:go,KeyP:plate,KeyV:()=>mute.click(),KeyS:()=>words.click(),
   Home:()=>seek(0),End:()=>seek(90),ArrowLeft:()=>seek(time-5),ArrowRight:()=>seek(time+5),
   ArrowUp:()=>skip(-1),ArrowDown:()=>skip(1)};
 function control(e){
    if(!film)return false;
    if(printer.visible)return printer.control(e);
    if(e.code==='Tab'){
       reveal();const list=[...root.querySelectorAll('button:not(:disabled),input')].filter(q=>q.offsetWidth>0);
       const i=list.indexOf(document.activeElement);
       e.preventDefault();list[(i+(e.shiftKey?-1:1)+list.length)%list.length].focus();return true
    }
    if(e.code==='Enter'&&root.contains(e.target)&&e.target.tagName==='BUTTON')return true;
    e.preventDefault();
    if(!e.repeat||e.code.startsWith('Arrow')){
       reveal();keys[e.code]?.()
    }
    return true
 }
 scrub.onpointerdown=e=>{
   if(!sound)return;
   drag=true;resume=sound.running;pause();
   scrub.setPointerCapture(e.pointerId)
 };
 scrub.oninput=()=>{if(film)seek(+scrub.value,!drag&&sound.running)};
 function drop(){
   if(drag&&film){drag=false;seek(+scrub.value,resume)}
 }
 scrub.onpointercancel=scrub.onpointerup=scrub.onlostpointercapture=drop;
 root.onpointermove=reveal;root.onfocusin=reveal;
 root.onclick=e=>{if(film&&(e.target===root||e.target===fade||e.target===text)){reveal();toggle()}};
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&film){drag=false;pause()}});
 const state=()=>film?{time,...info,running:sound.running,muted:sound.muted,letter,render:printer.state(),order:film.story.order,vote:film.story.vote}:null;
 return {open,control,render,close,resize,state,get active(){return !!film}}
}
