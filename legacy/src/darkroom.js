import {Vector3} from 'three';
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const scale=n=>Number(n).toFixed(1);
const meters=n=>n>2000?'∞':(n>=100?n.toFixed(0):n.toFixed(n>=10?1:2))+' m';

// A paused camera is a copy of a live pose. No new world, actors or driver
// are created. Camera edits may look around but never steer the vehicle.
export function darkroom($,model,ops){
 const root=$('still'),field=$('finder'),target=$('afBox'),dot=$('afDot');
 const cam=model.camera,pivot=new Vector3(),point=new Vector3();
 let active=false,original,view,drag,grid=false,quiet=false,dirty=false,flashTimer;
 let depth=1,blur=0,ev=0,filter=0,initial=0,tracked=false,manual=false;
 const dirtyFrame=()=>{dirty=true};
 const aperture=$('aperture'),compensate=$('compensate'),zoom=$('tele');
 function state(){return active?{view:{...view},depth,blur,ev,grid,quiet,filter,tracked}:null}
 function tip(text,ms=2130){
   const toast=$('stillNote');clearTimeout(flashTimer);toast.textContent=text;
   flashTimer=setTimeout(()=>{toast.textContent=''},ms)
 }
 function refresh(){
   view.rack=[depth,blur*.001,2**ev];
   $('readAF').textContent=meters(depth);
   $('readStop').textContent=blur?scale(blur):'关';
   $('readEv').textContent=(ev>0?'+':'')+scale(ev);
   $('readTele').textContent=(view.fov<10?scale(view.fov):Math.round(view.fov))+'°';
   $('emulsion').textContent=ops.names[filter];
   aperture.value=blur;compensate.value=ev;zoom.value=83-view.fov;
   for(const input of [aperture,compensate,zoom]){
     const p=(input.valueAsNumber-Number(input.min))/(Number(input.max)-Number(input.min));
     input.style.setProperty('--val',p*100+'%')
   }
 }
 function draw(){refresh();ops.draw(view);dirty=false}
 function tick(){
   if(!active||!dirty)return;
   draw();
   if(!tracked)return;
   // Keep the selected point sharp when panning or zooming. The camera can
   // have a shifted projection in flight, so use its actual matrices.
   point.copy(pivot).applyMatrix4(cam.matrixWorldInverse);
   const d=-point.z;
   point.applyMatrix4(cam.projectionMatrix);
   if(d<=.07||Math.abs(point.x)>1.002||Math.abs(point.y)>1.002){
     tracked=false;target.hidden=true;return
   }
   place((point.x+1)*.5,(1-point.y)*.5);
   if(Math.abs(depth-d)>d*.0003){depth=d;if(blur)draw();else refresh()}
 }
 function place(x,y){
   target.hidden=false;
   target.style.left=100*x+'%';target.style.top=100*y+'%';
 }
 function focus(x,y,auto=false,faces=null){
   if(dirty)draw();
   // meter() returns optical-axis distance, not Euclidean ray length.
   depth=clamp(faces?.depth??model.meter(x,y),.07,2700);
   if(!manual)blur=faces?.blur??(auto&&depth>18?0:depth<9?6:3);
   pivot.set(2*x-1,1-2*y,.5).applyMatrix4(cam.projectionMatrixInverse);
   pivot.multiplyScalar(-depth/pivot.z).applyMatrix4(cam.matrixWorld);
   tracked=true;place(x,y);
   if(!auto)dot.animate([{transform:'scale(1.42)',opacity:.36},{transform:'scale(1)',opacity:1}],{duration:245});
   refresh();dirtyFrame()
 }
 function reset(){
   view={...original,still:true};ev=0;blur=0;manual=false;filter=initial;model.grade(filter);
   draw();
   const faces=ops.portrait?.();
   if(faces)focus(faces.x,faces.y,true,faces);
   else focus(.5,.5,true)
 }
 function enter(p,grade,title,canKeep){
   active=true;original={...p};initial=grade;quiet=false;drag=null;
   zoom.max=p.scope?81:75;
   root.hidden=false;root.classList.remove('clear');tip('');
   $('frameTitle').textContent=title;const b=$('stillKeep');
   b.textContent=canKeep?'收录　R':'留影　R';
   b.title=canKeep?'更新此地的地标照片':'加入随身胶卷，保留最近十张';
   reset();tick();
 }
 function close(){
   drag=null;active=false;root.hidden=true;model.grade(initial);
   clearTimeout(flashTimer);ops.leave()
 }
 function roll(delta){
   view.fov=clamp(view.fov+delta,83-Number(zoom.max),82);dirtyFrame()
 }
 function wheel(e){
   e.preventDefault();
   if(e.shiftKey){
     tracked=false;target.hidden=true;
     depth=clamp(depth*Math.exp(Math.sign(e.deltaY)*.032),.07,2700);
     if(!blur&&!manual)blur=5;
     dirtyFrame()
   }else roll(Math.sign(e.deltaY)*(view.fov<=8?.25:view.fov<=24?1:2))
 }
 field.onwheel=wheel;
 field.onpointerdown=e=>{
   if(e.button!==0||drag)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:view.a,b:view.b,moved:false};
   field.setPointerCapture(e.pointerId)
 };
 field.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.moved&&Math.hypot(dx,dy)<4)return;
   drag.moved=true;
   const rad=2*Math.tan(view.fov*Math.PI/360)/field.clientHeight;
   view.a=drag.a-dx*rad;view.b=clamp(drag.b-dy*rad,-1.482,1.482);
   dirtyFrame()
 };
 field.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!drag.moved)focus(e.clientX/field.clientWidth,e.clientY/field.clientHeight);
   drag=null
 };
 field.onlostpointercapture=field.onpointercancel=()=>drag=null;
 aperture.oninput=()=>{manual=true;blur=aperture.valueAsNumber;dirtyFrame()};
 compensate.oninput=()=>{ev=compensate.valueAsNumber;dirtyFrame()};
 zoom.oninput=()=>{view.fov=83-zoom.valueAsNumber;dirtyFrame()};
 function key(k){
   switch(k){
    case 'KeyI':case 'Escape':close();return;
    case 'KeyH':quiet=!quiet;root.classList.toggle('clear',quiet);return;
    case 'KeyG':grid=!grid;$('thirds').hidden=!grid;$('frameGrid').setAttribute('aria-pressed',String(grid));return;
    case 'KeyL':filter=(filter+1)%ops.names.length;model.grade(filter);dirtyFrame();return;
    case 'KeyP':case 'Space':tick();ops.save();return;
    case 'KeyR':if(!$('stillKeep').hidden){tick();ops.keep()}return;
    case 'KeyZ':reset();return;
    case 'KeyC':focus(.5,.5);return;
    case 'Equal':roll(-2);return;
    case 'Minus':roll(2);return;
   }
 }
 for(const b of root.querySelectorAll('[data-frame]'))b.onclick=()=>key(b.dataset.frame);
 return {get active(){return active},get view(){return active?view:null},tick,key,tip,enter,dirtyFrame,state}
}
