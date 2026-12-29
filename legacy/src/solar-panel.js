import {moments} from './solar.js';
import frames from '../assets/workshop/daybook.json';
export function daybook($,solar,unlock,say,inn){
 const dining=$('supperAuto');
 const shelf=$('lightDial'),trigger=$('sunBtn'),cards=$('hourPlates'),buttons=[],run=$('lightPlay');
 let lastTime=0;
 function close(){
    shelf.hidden=true;
    trigger.setAttribute('aria-expanded','false')
 }
 function refresh(){
   const current=solar.state(),q=moments[current.changing?Math.round(current.selected)%5:current.index];
   $('sunName').textContent=q.label;
   $('sunBtn').dataset.light=q.id;
   $('sunBtn').classList.toggle('playing',current.auto);
   $('lightTime').textContent=current.time;
   $('mastTime').textContent=current.label+'　/　'+current.time;
   $('lightPlay').setAttribute('aria-pressed',String(current.auto));
   $('cycleName').textContent=current.auto?'停在此刻':'让天色流转';
   dining.setAttribute('aria-pressed',String(inn.follow));
   dining.textContent=inn.follow?'窗灯随天色':'窗灯已固定';
   dining.title=inn.follow?'固定饭厅现在的开关状态':'让饭厅灯光随天色变化';
   for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.moment===q.id))
 }
 function step(amount){
    const state=solar.step(amount);
    refresh();if(shelf.hidden)say('天色　·　'+moments[state.selected].label,1182)
 }
 for(const q of moments){
    const b=document.createElement('button');b.type='button';b.dataset.moment=q.id;
    const image=new Image();image.src=frames[q.id];image.alt='';
    const label=document.createElement('span');label.textContent=q.label;
    const t=document.createElement('small');t.textContent=q.time;
    b.append(image,label,t);
    b.onclick=()=>{solar.choose(q.id);refresh();close();b.blur()};
    cards.appendChild(b);buttons.push(b)
 }
 dining.onclick=()=>{inn.setLight(inn.follow?inn.mode():'sky',true);refresh();dining.blur()};
 run.onclick=()=>{solar.toggle();refresh();run.blur()};
 trigger.onclick=()=>{
    if(!shelf.hidden){close();return}
    unlock();refresh();shelf.hidden=false;trigger.setAttribute('aria-expanded','true');
 };
 $('lightClose').onclick=close;
 document.addEventListener('pointerdown',e=>{
   if(!shelf.hidden&&!shelf.contains(e.target)&&!trigger.contains(e.target))close()
 },{capture:true});
 function tick(dt){
   solar.advance(dt);
   if((lastTime-=dt)<0){lastTime=.28;refresh()}
 }
 refresh();
 return {step,close,refresh,tick,get open(){return !shelf.hidden}}
}
