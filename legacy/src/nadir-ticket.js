import {flights,service,flightAt,takeoffAt,ticketAt,choreograph,range,period} from './nadir-service.js';
import {Air,night,blue,black,slate,steel,brass,tan,pearl,ice,gold,bone,level} from './nadir-room.js';
import {S,tau,PI,metal,wood,light,cloth,lamp} from './nursery-base.js';
import {signs} from './nadir-print.js';
import {ticketPlate} from './nadir-paper.js';
const storage='tidefall.orbital.1';
const index=i=>(i%3+3)%3;
const valid=i=>i===0||i===1||i===2;
const mix=(x,y,u)=>x+(y-x)*u;
const aim=(a,b,u)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*u;
export function counter(room){
 const {add}=room;
 const m=new Air(),d=new Air(),stub=new Air();
 const Y=1.147,Z=-5.477;
 // Brass counter on the street side of the compass. A printed ticket
 // emerges from under the roller when the selection changes.
 m.box(0,.77,Z,1.308,.953,.389,night);
 m.box(0,Y,Z,1.444,.373,.529,lakeTint);
 m.box(0,Y+.238,Z,1.556,.148,.581,brass);
 m.box(0,Y+.503,Z-.149,1.537,.485,.152,slate);
 m.labelRect(signs.meridian,0,Y+.489,Z-.065,1.465,.367,1.494);
 for(const s of S){
   m.box(.636*s,.911,Z+.194,.039,.423,.05,brass);
   m.box(.666*s,Y,Z+.299,.027,.277,.026,lamp(ice,.973),light);
   m.disk(.478*s,Y+.027,Z+.292,.091,.063,brass,metal,14);
   m.disk(.478*s,Y+.027,Z+.322,.063,.033,lamp(s<0?ice:pearl,1.34),light,13);
   m.box(.698*s,Y+.536,Z+.011,.037,.419,.047,brass);
 }
 m.box(0,Y+.042,Z+.268,.696,.147,.104,black);
 m.cylinder(0,Y+.056,Z+.32,.034,.591,steel,metal,15,'x');
 m.box(0,Y-.114,Z+.379,.704,.043,.337,brass);
 m.box(0,Y-.067,Z+.521,.719,.072,.05,steel);
 d.box(0,.756,Z+.226,.776,.183,.074,tan,wood);
 for(let j=0;j<14;j++)d.box((j-6.5)*.052,.775,Z+.268,.02,.139,.023,brass);
 stub.box(0,0,0,.417,.172,.006,bone,cloth);
 stub.labelRect(signs.ticket,0,.001,.005,.401,.133,1.197);
 add(m,'observation ticket desk',122);add(d,'ticket hopper',46);
 const paper=add(stub,'souvenir ticket',49,0,.536);
 let issued=-1e3,last=-1,held=-1,seen=[],durable=true,watch=null;
 try{
   const data=JSON.parse(localStorage.getItem(storage));
   if(data&&Array.isArray(data.seen))seen=[...new Set(data.seen.filter(valid))];
   if(valid(data?.held))held=data.held;
   if(valid(data?.last))last=data.last;
 }catch{durable=false}
 function save(){
    try{localStorage.setItem(storage,JSON.stringify({last,held,seen}));durable=true}catch{durable=false}
 }
 function target(t){
   const n=ticketAt(t);
   return held<0?n:n+index(held-n)
 }
 function canSee(){return valid(last)}
 function issue(t){
   const next=ticketAt(t);
   held=held<0?index(next):index(held+1);
   last=held;issued=t;save();
   return flights[last].id+'　·　'+flights[last].title+'　/　到跑道窗前按 E 看起飞　·　再按 E 换班次'
 }
 function start(p,t){
   const chosen=target(t),take=takeoffAt(chosen),clock=Math.max(t,take-4.76);
   watch={a:p.a,b:p.b,fov:p.fov,upright:p.upright,choice:chosen,take,start:clock,marked:false};
   last=held=index(chosen);save();
   return clock
 }
 function stop(p){
   if(watch&&p){p.fov=watch.fov;p.upright=watch.upright}
   watch=null;
 }
 function update(t,p,say,audio){
   if(!watch)return;
   const w=watch,{x,y,z}=choreograph(t),dt=t-w.take;
   const u=range(t,w.start,w.start+1.34),v=range(dt,13.79,16.96);
   const a=Math.atan2(p.x-x,p.z-z),b=Math.atan2(y+.596-p.y,Math.hypot(p.x-x,p.z-z));
   p.a=aim(w.a,a,u);
   p.b=mix(mix(w.b,b+.016,u),-.081,v);
   p.fov=mix(mix(w.fov,29.35-4.1*range(dt,6.01,12.73),u),w.fov,v);
   p.upright=false;
   if(dt>=4.91&&!w.marked){
      w.marked=true;last=index(w.choice);held=-1;
      if(!seen.includes(last))seen.push(last);
      save();audio.chime(5);
   }
   if(dt>=16.96){
      stop(p);
      say('已盖章　·　'+flights[last].id+'　'+flights[last].title+'　　'+seen.length+' / 3　·　G 翻看观景票',3750);
   }
 }
 function op(p,site,t){
   if(watch)return ['release',flightAt(watch.choice).id+'　·　结束跟拍'];
   if(site==='terminal'&&Math.hypot(p.x,p.z-137.2)<3.92)
     return ['pass',held<0?'领观景票  ·  '+flightAt(target(t)).id:'换班次  ·  当前 '+flights[held].id+' '+flights[held].title];
   if((site==='gallery'&&p.z>=149.63&&Math.abs(p.x)<4.43)||(site==='terminal'&&p.z>=152.41&&Math.abs(p.x)<4.39)){
      const route=flightAt(target(t));return ['launch','等到 '+route.id+' 起飞  ·  '+route.title]
   }
   return null
 }
 function status(t){
   return {flight:service(t),seen:seen.slice(),held,last,durable,watch:!!watch,stamped:!!watch?.marked,target:index(target(t)),issued:t-issued}
 }
 function render(t,film){
    const age=t-issued;
    paper.visible=paper.visible&&!film&&age>=0&&age<4.387;
    if(!paper.visible)return;
    const u=range(age,.105,.935);
    paper.position.set(0,Y+.034-.047*u,Z+.224+.183*u+.284*range(age,3.866,4.411));
    paper.rotation.x=-1.571+.258*u;
 }
 return {issue,canSee,status,render,start,stop,op,update,
    get watching(){return !!watch},
    plate:()=>ticketPlate(flights[last],seen,last)}
}
const lakeTint=0x17434e;
