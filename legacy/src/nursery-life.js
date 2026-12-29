import {X,Y,Z} from './nursery-base.js';
import {deskX} from './nursery-shop.js';
import {specimens} from './nursery-type.js';

export const species=['蓝星铃','珊瑚鸢','日晷花'];
export const pots=[-6.058,-5.1,-4.142];
export const counter=-5.10;
const key='tidefall.vesper.1';
const match=i=>i===0||i===1||i===2;
const clamp=x=>Math.min(1,Math.max(0,x));
export const sCurve=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const next=(i,skip)=>[1,2,3].map(j=>(j+i)%3).find(id=>!skip.includes(id))??i;
const name=id=>species[id]+'  /  '+specimens[id].name;

export function seedLedger(){
 let held=-1,order=[],returned=false,durable=true,selection=0;
 let issued=-120,planted=-120,changed=-120,returnedAt=-120,previous=0;
 let target=-1;
 try{
    const data=JSON.parse(localStorage.getItem(key)||'null');
    if(data){
       if(Array.isArray(data.order))order=[...new Set(data.order.filter(match))];
       if(match(data.held)&&!order.includes(data.held))held=data.held;
       returned=order.length===3&&data.returned===true;
       selection=held>=0?held:next(2,order);
       previous=selection;
    }
 }catch(e){durable=false}
 function save(){
   try{localStorage.setItem(key,JSON.stringify({held,order,returned}));durable=true}catch{durable=false}
 }
 function status(t){
   return {held,selection,order:order.slice(),returned,durable,issued:t-issued,age:t-planted,target,ready:t-issued>=.86}
 }
 function near(p){
   const z=Z-p.z,u=X-p.x;
   if(z<.98||z>4.48||Math.abs(p.y-Y-1.8)>.678)return '';
   const face=(x,d,w)=>{
     const h=z-.589,dx=u-x;
     const aim=-dx*Math.sin(p.a)-h*Math.cos(p.a);
     return Math.abs(dx)<w&&Math.hypot(dx,h)<d&&aim>.268*Math.hypot(dx,h);
   };
   if(face(deskX,3.62,2.071))return 'seed';
   if(face(counter,3.968,2.583))return 'plant';
   return ''
 }
 function operation(p,t){
   const at=near(p);
   if(at==='seed'){
     if(order.length===3)return ['seed',returned?'翻看种植手记':'交还收获的种子　·　送往南岸'];
     if(held>=0)return ['seed',t-issued<.86?'正在出袋　·　'+species[held]:'已取 '+species[held]+'　·　到左侧 VESPER'];
     return ['seed','取一袋 '+species[selection]]
   }
   if(at==='plant'){
     if(held>=0)return ['plant','种下 '+species[held]];
     if(!order.length)return ['plant','查看温室窗台'];
     if(t-planted<6.94)return ['plant','定格开花瞬间'];
     return ['plant','唤醒夜花　·　'+order.length+' / 3']
   }
 }
 function hint(p){
   const u=X-p.x,z=Z-p.z;
   if(u< -10.6||u>10.6||z<.91||z>13.61||Math.abs(p.y-Y-1.8)>.83)return '';
   const carrying=held>=0;
   if(!carrying&&(!order.length||returned))return '';
   const dx=u-(carrying?counter:deskX),dz=z-.866;
   const side=dx*Math.cos(p.a)-dz*Math.sin(p.a),fwd=-dx*Math.sin(p.a)-dz*Math.cos(p.a);
   const arrow=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(Math.atan2(side,fwd)*4/Math.PI)+8)%8];
   return arrow+'　'+(carrying?'VESPER  ·  '+species[held]:'GRAFT  ·  '+(order.length===3?'还种':'取种'))+'   '+Math.max(1,Math.round(Math.hypot(dx,dz)))+' m'
 }
 function cycle(t){
   if(held>=0||order.length===3)return null;
   const to=next(selection,order);
   if(to===selection)return null;
   previous=frame(t).cursor;changed=t;selection=to;
   return {sound:'key',id:selection,text:name(selection)}
 }
 function use(op,t){
   if(op==='seed'){
     if(returned)return {book:true};
     if(order.length===3){
        if(t-planted<4.55)return {text:'等花蕊亮起来，再把种子送回柜台。'};
        returned=true;returnedAt=t;save();
        return {text:'种子交给了南岸的邻居　·　从南环起飞，看看空中花园。',sound:'gift',id:order[2]}
     }
     if(held>=0)return {text:name(held)+'　·　面向店铺向左走十米，靠近温室的三个陶盆。'};
     held=selection;issued=t;save();
     return {text:'取到 '+species[held]+'　·　向左走到 VESPER 窗台，按 E 种下。',id:held,sound:'press'}
   }
   if(op!=='plant')return null;
   if(held>=0){
     if(t-issued<.86)return {text:'等取种机把种子送出来。'};
     target=held;order.push(held);held=-1;
     previous=selection;changed=t;selection=next(selection,order);
     planted=t;save();
     return {id:target,sound:'sow',text:species[target]+'　·　'+order.length+' / 3'+
        (order.length<3?'　·　按 G 翻看种植手记。':'　·　三种花已齐，回 GRAFT 交还种子。')}
   }
   if(!order.length)return {text:'三个陶盆等着新芽。向右走十米，去 GRAFT 免费取种。'};
   if(t-planted<6.94)return {still:true};
   planted=t;target=-1;
   return {id:order.at(-1),sound:'again',text:'夜花初开　·　I 定格拍照　·　G 看种植手记'}
 }
 // Playback, the field camera and the offline film sample the same continuous
 // solution. Nothing below schedules a timer or writes to the player's ledger.
 function frame(t,shot=null){
   const f=shot??{order,selection,held,target,issued,changed,planted,previous,returned,returnedAt};
   const picked=t-f.issued,age=t-f.planted,idx=f.target;
   const c=sCurve(0,.37,t-f.changed),replay=idx<0;
   const growth=pots.map((_,i)=>!f.order.includes(i)?0:i===idx?sCurve(.29,2.72,age):1);
   const bloom=pots.map((_,i)=>{
     if(!f.order.includes(i))return 0;
     if(i===idx)return sCurve(2.1,4.717,age);
     if(replay&&age>0&&age<4.164)return 1-sCurve(.0,.97,age)+sCurve(1.19+i*.37,3.32+i*.337,age);
     return 1
   });
   const night=.26+.102*Math.sin(t*.234)+.076*Math.sin(t*.113+1.2)+.046*f.order.length;
   const swell=sCurve(replay?1.44:2.76,replay?4.81:6.22,age)*(1-sCurve(11.5,18,age));
   return {cursor:(f.previous??f.selection)*(1-c)+f.selection*c,selection:f.selection,held:f.held,
     press:sCurve(.027,.928,picked),pickup:sCurve(1.58,2.17,picked),age,
     growth,bloom,canopy:night+(1-night)*swell,swell,
     last:idx<0?f.order.at(-1)??-1:idx,order:f.order,returned:f.returned,
     gift:f.returned?sCurve(0,2.43,t-f.returnedAt):0}
 }
 return {status,operation,near,hint,use,cycle,frame}
}
