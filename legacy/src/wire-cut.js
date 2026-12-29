// A destructive cut in fiction only. The source tape order remains the
// route the player walked. Six arrangements share one stereo background.
import bed from '../assets/score/night-bed.json';
import {backing,assemble} from './record-mix.js';
import {master,pcmBytes,soundStops} from './field-sound.js';
const {min,max}=Math;
const editKey='tidefall.wire.edl.1';
const colours=['#95cbfa','#ffc690','#7fe1c6'];
const time=n=>String(Math.floor(n/60)).padStart(2,0)+':'+String(Math.floor(n%60)).padStart(2,0);
function drawTape(raw){
 const path=document.createElementNS('http://www.w3.org/2000/svg','svg');
 path.setAttribute('viewBox','0 0 120 48');
 path.setAttribute('preserveAspectRatio','none');path.setAttribute('aria-hidden','true');
 let ink='';
 for(let i=0;i<60;i++){
   let power=0;
   for(let k=i*2400;k<(i+1)*2400;k++)power+=raw[0][k]**2+raw[1][k]**2;
   const h=min(23,max(.75,89*(power/4800)**.398)).toFixed(2);
   ink+='M'+(2*i+1)+' '+(24-h)+'v'+(2*h)
 }
 path.innerHTML='<path d="'+ink+'" stroke="currentColor" stroke-width="1.41"/>';
 return path
}
export function cuttingDesk(area,button,{tape,listen,canCut,screen,station}){
 tape.stop();
 const take=tape.state().order;
 let order=take.slice(),active=true,base=null,print=null,fault='',status='',started=-1,position=0;
 try{
   const v=JSON.parse(localStorage.getItem(editKey));
   if(v?.take===take.join('')&&Array.isArray(v.order)&&v.order.length===3&&take.every(i=>v.order.includes(i)))order=v.order
 }catch{}
 const pane=document.createElement('section');pane.id='wireDesk';
 pane.setAttribute('aria-label','九十秒剪辑台');
 pane.innerHTML='<header><b>WIRE ROOM　/　04:53</b><output id="cutTime">00:00　/　01:30</output></header>'+
  '<div class="trackBed"><i style="width:0"></i><span></span></div>'+
  '<div class="paperTape"></div><div class="cutChoices"></div><div class="cutPrint"></div>'+
  '<div role="status" class="cutHelp"></div>';
 area.append(pane);
 const strip=pane.querySelector('.paperTape'),choices=pane.querySelector('.cutChoices'),printbar=pane.querySelector('.cutPrint');
 const help=pane.querySelector('.cutHelp'),bar=pane.querySelector('.trackBed i'),readout=pane.querySelector('output');
 const cards=[],arrows=[],raw=[0,1,2].map(i=>master([i]).pcm);
 const paintOrder=()=>{
   for(let j=0;j<3;j++){
     const id=order[j],card=cards[j];
     card.dataset.audio=soundStops[id].id;
     card.style.setProperty('--tone',colours[id]);
     card.innerHTML='<small>'+time(bed.start+3*j)+'</small><b><i>▶</i>'+soundStops[id].label+'</b>';
     card.setAttribute('aria-label','单听三秒 · '+soundStops[id].label);
     card.append(drawTape(raw[id]))
   }
   arrows.forEach((a,i)=>{const label='对调'+soundStops[order[i]].label+'和'+soundStops[order[i+1]].label;a.setAttribute('aria-label',label);a.title=label})
 };
 function change(next){
   tape.stop();started=-1;position=0;print=null;status='';order=next;
   try{localStorage.setItem(editKey,JSON.stringify({take:take.join(''),order}))}catch{status='这次排序只在当前剪辑台有效。'}
   paintOrder();meter()
 }
 for(let i=0;i<3;i++){
    const c=button(strip,'cutSolo'+i,'',()=>hear(101+i));cards.push(c);
    if(i!==2)arrows.push(button(strip,'swapCue'+i,'⇄',()=>{
       const q=order.slice();q[i]=order[i+1];q[i+1]=order[i];change(q)
    }))
 }
 const sound=()=>{
   if(!base||!active||!canCut())return null;
   return print??=assemble(base,order)
 };
 function hear(offset){
   const stop=started===offset&&tape.running;
   tape.stop();started=-1;status='';
   if(stop){position=0;meter();return}
   listen();
   const solo=offset>=101,clip=solo?master([order[offset-101]]):sound();if(!clip)return;
   if(tape.programme(clip,solo?0:offset))started=offset;
   else status='声音未开启，请按 V 再试。';
   meter()
 }
 const view=button(pane,'cutShow','▶　放映我的《破晓》',()=>{
   const clip=sound();if(!clip)return;
   tape.stop();started=-1;position=0;listen();meter();
   if(!screen.open(clip,order.slice())){status='暂时无法放映，请先开启声音。';meter()}
 });
 const choicesTrack=document.createElement('div');choicesTrack.className='printSide';
 pane.insertBefore(choicesTrack,help);choicesTrack.appendChild(view);
 const pin=button(choicesTrack,'cutStation','收进电台',()=>{
   const already=station.edition===order.join('');
   const saved=station.keep(already?null:order);
   status=already?'已从电台取下，剪辑顺序保留。':saved?'已收进金塔电台。退出剪辑台，按 Z 选《破晓》。':'本次进城可播。退出剪辑台，按 Z 选《破晓》。';
   meter()
 });
 const play=button(choices,'cutEnding','试听片尾 12 秒',()=>hear(78));
 const all=button(choices,'cutAll','从头听 90 秒',()=>hear(0));
 const restore=button(printbar,'cutUndo','按采声顺序',()=>change(take.slice()));
 const render=button(printbar,'cutSave','导出全曲　WAV',()=>{
   const clip=sound();if(!clip)return;
   const file=new Blob([pcmBytes(clip)],{type:'audio/wav'}),a=document.createElement('a');
   a.href=URL.createObjectURL(file);a.download='潮落城 · 破晓 04-53 · '+order.map(i=>soundStops[i].label).join(' · ')+'.wav';
   a.click();setTimeout(()=>URL.revokeObjectURL(a.href),18000);status='已导出 90 秒双声道 WAV，48 kHz。';meter()
 });
 function meter(){
   if(!active)return;
   const live=started>=0&&tape.running;
   if(live)position=tape.elapsed+(started>=101?bed.start+3*(started-101):0);
   else if(started>=0){position=tape.elapsed>=89.99?90:0;started=-1}
   const text=(x,v)=>{if(x.textContent!==v)x.textContent=v};
   text(readout,time(position)+'　/　01:30');
   const exists=station.edition,same=exists===order.join('');
   text(pin,same?'从电台取下':exists?'更新电台':'收进电台');
   pin.title=same?'移出本地电台，保留剪辑台上的版本':'收进本地电台的个人曲目，返回游戏按 Z 选播';
   pin.disabled=!base&&!same;
   text(play,started===78?'停止试听':'试听片尾 12 秒');
   text(all,started===0?'停止播放':'从头听 90 秒');
   view.disabled=play.disabled=all.disabled=render.disabled=!base;
   restore.disabled=order.join()===take.join();
   bar.style.width=(position/90*100).toFixed(2)+'%';
   cards.forEach((tag,i)=>{
     const phase=(position-bed.start-3*i)/3;
     const lit=live&&phase>=0&&phase<1;
     tag.classList.toggle('live',lit);tag.setAttribute('aria-pressed',String(live&&started===101+i));
     text(tag.querySelector('i'),lit&&started>=101?'■':'▶');
     tag.style.setProperty('--progress',(max(0,min(1,phase))*100).toFixed(2)+'%')
   });
   text(help,fault||status||(!base?'正在装入母带…':'点波形单听。按 ⇄ 换序，原带保持不变。'))
 }
 paintOrder();meter();
 backing().then(buffer=>{if(active){base=buffer;meter()}}).catch(()=>{if(active){fault='伴奏无法解码。关闭剪辑台后仍能按 K 导出九秒原带。';meter()}});
 return {meter,state:()=>({order:[...order],loaded:!!base,started,position,fault}),close(){
    active=false;screen.close();if(started>=0)tape.stop();base=print=null
 }}
}
