import {canEncode,renderDawn} from './dawn-export.js';
import {soundStops} from './field-sound.js';
const mb=b=>(b/1048576).toFixed(1)+' MB';
const set=(e,t)=>{if(e.textContent!==t)e.textContent=t};
const limit=120000;
export function dawnPrint(root,model,onReturn){
 const panel=document.createElement('div');panel.id='dawnPrintPane';panel.hidden=true;root.append(panel);
 panel.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="printTitle">'+
   '<small>WIRE ROOM　 /　 04:53</small><h3 id="printTitle">把这个早晨带回去</h3>'+
   '<div id="printList"></div>'+
   '<div id="printEdit"><label>片段<select id="printDuration"><option value="90">完整夜班　90 秒</option><option value="12">只留片尾　12 秒</option></select></label>'+
   '<label>画面<select id="printSize"><option value="1920">1920 × 1200</option><option value="3840">3840 × 2400　4K</option></select></label>'+
   '<label><span>保留中文字幕</span><input type="checkbox" id="printCC"/></label></div>'+
   '<div id="printTask" hidden><progress max="1" value="0" aria-label="生成进度"></progress>'+
   '<div id="printAt"></div></div><p id="printTip" role="status"></p>'+
   '<div class="renderButtons"><button id="printCancel">返回</button><button id="printRun">开始渲染</button></div></div>';
 const get=id=>panel.querySelector('#'+id);
 const run=get('printRun'),leave=get('printCancel'),tip=get('printTip'),edit=get('printEdit'),task=get('printTask');
 const step=task.querySelector('progress'),current=get('printAt'),size=get('printSize'),cc=get('printCC'),duration=get('printDuration');
 let data,url='',saved='',busy=false,ctrl=null,session=0,pct=0,issue='',sourceSize=0;
 function hint(){
    const large=+size.value===3840,sec=+duration.value;
    const est=mb((large?42.2:13.7)*1e6*sec/8);
    set(tip,canEncode()?'24 帧 / 秒，带立体声。预计约 '+est+'。'+(large?'4K 会占用更多显存。':'')+'渲染时请保留页面，完成后再点保存。':'当前浏览器无法在本地编码 MP4。仍可放映、留影和导出配乐。')
 }
 function revoke(){
    if(url){const hold=url;url='';setTimeout(()=>URL.revokeObjectURL(hold),limit)}
 }
 function reset(){
    revoke();issue='';pct=sourceSize=0;busy=false;ctrl=null;
    task.hidden=true;edit.hidden=false;run.disabled=!canEncode();
    set(leave,'返回');set(run,'开始渲染');hint()
 }
 function open(next){
    data=next;session++;reset();
    set(get('printList'),next.film.story.order.map(i=>soundStops[i].label).join('　/　')+'　　'+['待表决','早船补贴','热餐补贴'][next.film.story.vote]);
    cc.checked=next.letter;panel.hidden=false;leave.focus({preventScroll:true})
 }
 function close(){
    if(panel.hidden)return;
    session++;ctrl?.abort();ctrl=null;data=null;busy=false;panel.hidden=true;revoke();onReturn()
 }
 function cancel(){
    if(busy){ctrl.abort();set(tip,'正在停止，已完成的影片仍保留。');return}
    close()
 }
 function progress(k,name,j,start){
    pct=k;step.value=k;
    const percent=Math.floor(k*100);
    set(current,percent+'%　 ·　 '+name);
    if(j>95&&k<1){
       const remaining=Math.round((performance.now()-start)/1000*(1-k)/k);
       set(tip,'已绘制 '+(j+1)+' 帧。估计还需 '+(remaining<60?remaining+' 秒':Math.ceil(remaining/60)+' 分钟')+'。')
    }
 }
 async function build(){
   if(!data||busy)return;
   if(url){
      const a=document.createElement('a');a.download=saved;a.href=url;a.click();
      set(run,'再存一份');set(tip,'已发起保存。返回后可以继续剪辑。');return
   }
   const token=session,seconds=+duration.value,width=+size.value;
   const {film,clip,restore}=data;
   set(run,'渲染中');set(leave,'停止渲染');leave.focus({preventScroll:true});
   run.disabled=true;busy=true;edit.hidden=true;task.hidden=false;step.value=0;issue='';
   set(tip,'正在准备镜头。渲染画面取自游戏内的相机。');
   ctrl=new AbortController();const signal=ctrl.signal;
   let mounted=false;
   try{
      const file=await renderDawn({clip,width,seconds,cc:cc.checked,signal,progress,
         frame(t,w,h){
            if(signal.aborted)throw new DOMException('Rendering cancelled','AbortError');
            if(!mounted){model.resize(w,h,4);mounted=true}
            const fade=film.show(t,true);
            return {surface:model.renderer.domElement,fade,...film.details(t)}
         }});
      if(token!==session||signal.aborted)return;
      sourceSize=file.size;url=URL.createObjectURL(file);
      const {vote,order}=film.story;
      saved='潮落城 · 破晓 · '+['待表决','早船','热餐'][vote]+' · '+order.map(i=>soundStops[i].label).join('-')+' · '+seconds+'s · '+width+'x'+width*5/8+(cc.checked?' · 字幕':'')+'.mp4';
      set(run,'保存 MP4');set(leave,'返回');set(current,'已生成　'+mb(file.size));
      set(tip,seconds+' 秒　·　'+width+' × '+width*5/8+'　·　48 kHz 双声道');
   }catch(e){
      if(token!==session)return;
      const cancelled=signal.aborted;
      if(!cancelled)issue=String(e?.message||e);
      set(tip,cancelled?'已停止。剪辑和原带都还在。':'本次未能生成影片。可尝试 1920 × 1200，或只导出片尾。配乐仍可单独保存。');
      task.hidden=true;edit.hidden=false;set(run,'重新渲染');set(leave,'返回')
   }finally{
      if(token===session){
         busy=false;ctrl=null;run.disabled=false;
         if(mounted)restore();
         run.focus({preventScroll:true})
      }
   }
 }
 size.onchange=duration.onchange=hint;run.onclick=build;leave.onclick=cancel;
 function control(e){
   if(e.code==='Escape'){e.preventDefault();if(!e.repeat)cancel()}
   else if(e.code==='Tab'){
       const nodes=[...panel.querySelectorAll('input,select,button')].filter(n=>!n.disabled&&n.offsetWidth>0);
       const i=nodes.indexOf(document.activeElement);
       e.preventDefault();nodes[(i+(e.shiftKey?-1:1)+nodes.length)%nodes.length].focus()
   }
   return true
 }
 return {open,control,close,get visible(){return !panel.hidden},get busy(){return busy},
   state:()=>panel.hidden?null:{busy,pct,ready:!!url,bytes:sourceSize,issue,width:+size.value,seconds:+duration.value,subtitles:cc.checked}}
}
