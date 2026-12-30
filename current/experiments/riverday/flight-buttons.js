// Keep the thumb pad available for horizontal steering. Vertical motion is
// momentary, including when the browser cancels a touch or a sheet opens.
export const byTouch=()=>globalThis.matchMedia?.('(pointer:coarse)').matches===true;
export function flightButtons(r,stick,toggle){
 const by=id=>document.getElementById(id);
 const fly=by('moFlight'),fast=by('moFast'),climb=by('moClimb');
 const lift=[by('moUp'),by('moDown')];
 function clear(){
    for(const b of lift)if(b.hasAttribute('data-finger'))b.removeAttribute('data-finger');
    stick.rise=0
 }
 function sync(){
    stick.rise=Number(lift[0].hasAttribute('data-finger'))-Number(lift[1].hasAttribute('data-finger'))
 }
 for(const b of lift){
    b.onpointerdown=e=>{
       if(!r.airborne||r.cruise||b.hasAttribute('data-finger'))return;
       b.setPointerCapture(e.pointerId);b.dataset.finger=e.pointerId;sync()
    };
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
       if(b.dataset.finger===String(e.pointerId)){b.removeAttribute('data-finger');sync()}
    }
 }
 fly.onclick=()=>{clear();toggle()};
 let prev='';
 function draw(){
    const mode=r.cruise?'tour':r.mode;
    if(mode===prev)return;
    prev=mode;
    clear();
    const air=mode==='air'||mode==='tour';
    fly.hidden=!air&&mode!=='walk';
    climb.hidden=mode!=='air';
    fast.hidden=mode==='tour';
    fly.textContent=air?'返回':'起飞';
    fly.ariaLabel=air?'返回起飞处':'放飞相机';
    fast.textContent=air?'快':'跑';
    fast.ariaLabel=air?'加速飞行':'奔跑';
    fast.setAttribute('aria-pressed',stick.run=false)
 }
 clear();
 return {draw,clear}
}
