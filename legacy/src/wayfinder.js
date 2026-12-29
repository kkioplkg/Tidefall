import {addresses} from './addresses.js';
import {thumbnails as art} from './place-plates.js';
import {districts} from './north-plan.js';
import {paths,streetStage,gap,southDock} from './footpath.js';
import {pads,padKeys as digit,northDock,nearestPad,gatePad} from './docks.js';
const $=id=>document.getElementById(id);
const bearing=(p,q)=>Math.atan2(q.x-p.x,p.z-q.z)+p.a;


export function wayfinder(model,trip,stations,{jump,close,say}){
 const routing=paths(model),point=model.camera.position.clone();
 const air=model.shuttle,now=$('direction'),bead=$('footmark'),list=$('addresses');
 let dest=null,focus=addresses[0],step=null,stroll=null;
 function beginWalk(plan){
   stop();
   const {id,title,reverse,points}=plan;
   stroll={id,title,reverse,points,index:0};
   focus=dest=points[0];
   say(title+'　·　跟随箭头走到起点　/　N 结束',3120)
 }
 function checkWalk(){
    const {points,title,index}=stroll;
    const q=points[index];
    if(index+1===points.length){
       stop();say('走完「'+title+'」　·　'+q.look,5630);return
    }
    focus=dest=points[++stroll.index];step=null;routing.reset();
    say(q.title+'　·　'+q.look,5460)
 }
 const paint=()=>{
   const stop=stations[focus.anchor];
   $('addressPhoto').src=art[focus.id]||art.city;
   $('addressPhoto').alt=focus.title;
   $('addressLabel').textContent=focus.label+'   /   '+(districts.find(d=>d.id===focus.ward)?.name||(focus.z< -280?'主城':'南岸'));
   $('addressTitle').textContent=focus.title;
   $('addressStory').textContent=focus.story;
   $('addressRoute').textContent=focus.walk;
   $('addressUse').textContent=focus.use;
   $('beginAt').textContent='从'+stop.title+'出发 ↗';
   $('watchRoute').textContent=dest?.id===focus.id?'取消指路':'从当前位置指路';
   for(const b of list.children)b.setAttribute('aria-pressed',b.dataset.addr===focus.id);
 };
 for(const q of addresses){
   const b=document.createElement('button'),img=new Image();
   b.title=q.title;b.dataset.addr=q.id;img.src=art[q.id]||art.deck;img.alt='';
   b.append(img);
   const caption=document.createElement('span');caption.textContent=q.label;b.append(caption);
   b.onclick=()=>{focus=q;paint()};
   list.append(b)
 }
 function stop(tell=false){
   if(dest&&tell)say('已关闭指路',1700);
   step=dest=stroll=null;now.hidden=true;bead.hidden=true;routing.reset()
 }
 function start(atCorner){
   stop();dest=focus;
   if(atCorner)jump(focus.anchor);else close();
   if(dest)say(focus.title+'　·　跟随左侧箭头，N 取消指路',3350)
 }
 $('beginAt').onclick=()=>start(true);
 $('watchRoute').onclick=()=>{if(dest?.id===focus.id){stop(true);close()}else start(false)};
 $('endRoute').onclick=()=>stop(true);
 function show(label,detail,angle=null){
   now.hidden=false;
   $('nextStop').textContent=label;
   $('leg').textContent=detail;
   const spin=$('needle');
   spin.style.transform='rotate('+(angle||0)+'rad)';
   spin.hidden=angle===null;$('routeDot').hidden=!spin.hidden
 }
 function tick(p,fly,op){
   if(!dest)return;
   bead.hidden=true;step=null;
   if(fly)return show(dest.label,'按 F 回到步行');
   if(air.active){
     const v=air.snapshot(),to=dest.z< -280?northDock(dest):southDock(dest);
     if(dest.op==='flight'&&v.id===to&&v.phase!=='land')return stop();
     if(v.phase==='land')return show(dest.label,'飞行甲板 · 着陆中');
     return show(dest.label,v.to===to?'飞往'+pads[to].name+'　'+Math.round(v.distance)+' m':'按 '+digit[to]+' 飞往'+pads[to].name)
   }
   if(trip.motion)return show(dest.label,trip.caption||'正在换乘');
   if(trip.sailing){
     if(dest.id==='ferry')return stop();
     return show(dest.label,trip.queue?'下次靠岸下船 · B 快进':'按 G 预约下船 · B 快进')
   }
   if(trip.riding){
     if(dest.id==='train')return stop();
     return show(dest.label,trip.queue?'已预约下车':'按 G 预约下车')
   }
   if(trip.rest)return show(dest.label,'按 E 起身');
   const stage=streetStage(model,p,trip.level,dest);
   if(!stage)return show(dest.label,'回到街面后继续');
   const d=gap(p,stage);
   if(stroll&&stage.final&&d<1.437){checkWalk();return}
   const nearby=({glass:1.147,bowl:.82,fare:.75,seat:.71,room:1.041,model:.734,plot:.61,hours:.72,dial:.721,voice:.79,steps:.716})[stage.id];
   const inReach=nearby?d<nearby:stage.id==='letter'?op==='letter':stage.op?op===stage.op||stage.op==='board'&&op==='wait'||stage.op==='ferryBoard'&&op==='ferryWait':d<1.4;
   if(stage.id==='letter'&&!inReach&&d<.85)return show(stage.label,'面向江边的红邮筒');
   if(stage.id==='garden'&&!inReach&&d<1)return show(stage.label,'面向 GRAFT 的三格取种机',bearing(p,{x:-154.961,z:-396.04}));
   if(stage.stairs&&d<.56)return show(stage.label,'沿楼梯向下走',bearing(p,{x:stage.x,z:142.2}));
   const targetPad=stage.dock??gatePad(stage.id);
   if(inReach&&(!stroll||!stage.final)&&!stage.stairs&&(targetPad==null?d<7:nearestPad(p.x,p.z).id===targetPad)){
     if(stage.final){
       const label=dest.title;
       stop();say('已到达　·　'+label,3100);
       return
     }
     return show(dest.label,(stage.hotkey||'E')+'  '+stage.label)
   }
   const walk=routing.next(trip.level,p,stage);
   if(!walk)return show(dest.label,'稍移几步，重新找路');
   const q=walk.turn;
   const remain=Math.max(1,Math.round(walk.distance));
   const turn=gap(p,q),more=walk.path.length>1&&walk.distance-turn>1.3;
   step={x:q.x,z:q.z,goal:stage.label,d:walk.distance,path:walk.path};
   const yaw=bearing(p,q),delta=Math.atan2(Math.sin(yaw),Math.cos(yaw));
   const direct=Math.abs(delta)>2.55?'向后转':delta>.30?'向右转':delta<-.30?'向左转':more?Math.max(1,Math.round(turn))+' m 后转弯':'直行';
   const label=stroll&&stage.final?(stroll.index+1)+' / '+stroll.points.length+'　'+dest.title:stage.label;
   show(label,remain+' m　·　'+direct,yaw);
   // Project just the next corner, never a line through the scenery.
   point.set(q.x,trip.height(q.x,q.z)-1.18,q.z).project(model.camera);
   if(point.z<1&&point.z>0&&Math.abs(point.x)<.94&&point.y>-.69&&point.y<.66&&turn>1.6){
     bead.style.left=(50+50*point.x)+'%';bead.style.top=(50-50*point.y)+'%';
     bead.hidden=false;bead.classList.toggle('end',!more)
   }
 }
 function open(id){
   if(id)focus=addresses.find(a=>a.id===id)||focus;
   else if(dest)focus=dest;
   paint();
   list.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})
 }
 // A programme ticket can open the same walk as the in-game address book.
 function fromReel(id){
   const address=addresses.find(q=>q.id===id);
   if(!address)return;
   focus=address;start(true)
 }
 function direct(id){
   if(dest?.id===id){stop(true);return}
   const a=addresses.find(q=>q.id===id);
   if(!a)return;
   stop();focus=dest=a;say(a.title+'　·　沿路标步行　/　N 取消',2800)
 }
 return {open,stop,tick,fromReel,direct,routing,beginWalk,get selected(){return focus.id},get state(){
   if(!dest)return null;
   const walk=stroll?{id:stroll.id,title:stroll.title,reverse:stroll.reverse,index:stroll.index,count:stroll.points.length}:null;
   return {id:dest.id,step,walk}
 }}
}
