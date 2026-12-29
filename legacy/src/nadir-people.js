import {chair} from './nadir-lounge.js';
import {level,loft} from './nadir-room.js';
import {service,choreograph,range} from './nadir-service.js';
import {planShift} from './shift.js';

const {sin,cos,atan2,hypot,PI}=Math;
const words={
 Asha:['南窗 · 相机背带','我大女儿坐月海线，小的说在家等她。你瞧，从这里还看得见小的趴在餐厅窗上。','她姐总挑靠窗的位置。其实飞起来的时候，谁也看不清谁。'],
 Dane:['看台 · 收音机','收音机开到最小，也听得见飞机松开轮子的那一下。','我给它起了个名字，叫开瓶声。每次听见，我就想喝汽水。'],
 Paz:['Blue Hour · 一壶咖啡','我在拿这只玻璃壶试山上的新豆子。要是磨得细，楼下那盏大球灯都会显得亮一点。','我老伴每回来，只闻闻杯口。他怕睡不着，可又舍不得走。'],
 Theo:['Blue Hour · 等日出','回家的车要换三趟。我说我就在这里看天亮。她给我泡了杯没放咖啡的牛奶。','壶里咕噜一响，我就犯困。你别告诉她。'],
 Vika:['提取行李 · 旧箱子','这带子又转过一圈了。箱子上那张白标签是我爸写的，他连我小时候的小名都写上了。','红箱子是我的。再让它走一圈吧。我想拍张照片给他。'],
 Rei:['南环 · 带着信','以前出远门，我把信放在行李里。后来才发现，走到半路就想拆开看。','这次我把它放在口袋里。从这里到跑道，我摸了它四回。'],
 Lars:['看台 · 粗呢外套','从这排椅子看过去，起飞的时候，尾翼的灯刚好碰到远处那座塔。','我坐错过一次，坐成了旁边那把。差得还真不少。']
};
const seated=[
 ['Theo',1,2,1],['Dane',9,1,7],['Lars',6,2,3],
 ['Kenna',0,1,2],['Nelson',0,3,5],['Tor',2,1,1],['Elise',2,3,4],
 ['Rain',3,2,0],['Val',4,0,3],['Remi',5,2,6],['Finnick',7,4,7],['Etna',8,3,4]
];
export function customers(scene,actors){
 const terminal=scene.userData.terminal;if(!terminal)return;
 function register(name,style,q,fn){
   const [role,line,reply]=words[name]||['南环 · 候机','',''];
   const high=q.y>loft-.03;
   const p={id:actors.length,name,style,role,line,reply,private:!words[name],
      job:'local',signal:'',hall:high?'gallery':'terminal',airport:true,
      fixed:true,speed:0,offset:0,until:0,stride:0,period:68,
      act:'idle',...q,y:level+q.y+.012,
      sample(t){
        this.act='idle';this.yaw=q.yaw;this.lookYaw=.094*sin(t*.64+this.id);
        this.lookPitch=.068*cos(t*.97+this.id*.26);
        fn(this,t,terminal.now??t);return this
      }
   };
   actors.push(p);return p
 }
 const photographer=register('Asha',6,{x:-5.415,y:0,z:154.452,yaw:.116},(p,t,now)=>{
    const q=choreograph(now),a=q.flight.a;
    const framing=range(a,8,12)-range(a,17.4,20.2)+range(a,42.51,44.61)-range(a,57,59.6);
    p.glass=framing;
    p.act=framing>.28?'watch':'idle';
    p.lookYaw=framing*(atan2(q.x-p.x,q.z-p.z)-.116)+.037*sin(t*.744);
    p.lookPitch=(1-framing)*(.206+.144*cos(t*.79))-framing*atan2(q.y-8.78,hypot(q.x-p.x,q.z-p.z));
    p.camera.hide();
 });
 photographer.camera=terminal.camera;
 register('Paz',4,{x:7.887,y:loft,z:135.09,yaw:PI},(p,t)=>{
    p.act=sin(t*.719)>.573?'talk':'idle';
    p.yaw=PI+.243*cos(t*.571);p.lookYaw=.274*sin(t*1.127);
    p.lookPitch=.149+.197*cos(t*.528)
 }).coffee=true;
 register('Vika',0,{x:-9.96,y:0,z:136.641,yaw:2.847},(p,t,now)=>{
    const a=sin(now*.482);p.yaw=2.834+.182*a;
    p.lookPitch=.273+.052*cos(.975*t);p.lookYaw=a*.395;
    p.act=sin(.47*t)>.731?'wrist':'idle'
 });
 const walker=planShift(['Rei','local',...words.Rei,'',[-1.47,141.32],[-1.337,146.921],[-1.636,151.52],[-2.117,145.65]],actors.length);
 Object.assign(walker,{style:2,airport:true,hall:'terminal',fixed:true,y:level+.012});
 walker.legs.forEach((l,i)=>{l.rest=[-2.773,.093,.122,1.673][i]});
 actors.push(walker);
 for(const [i,[name,row,k,style]] of seated.entries()){
   const q=chair(row,k);
   register(name,style,q,(p,t,now)=>{
      const phase=t*.611+i*2.317;
      if((row===4||row===6||row===7||row===9)&&service(now).n===4){
        p.act='watch';p.lookPitch=-.16;p.lookYaw=q.x<0?.18:-.18;
      }else if(name==='Theo'){
        p.act=cos(phase)>.287?'talk':'idle';p.lookYaw=.17*sin(t*.231);p.lookPitch=-.191;
      }else if(row===0||row===2){
        p.lookYaw=.667*(k>1?-1:1)*(row===0?1:-1);
        p.act=sin(phase)>.283?'talk':'idle'
      }else p.act=cos(phase)>.575?'wrist':'idle';
   })
 }
}
export function passengerLine(scene,a,t,k,notes,line){
 const passes=scene.userData.terminal?.passes;
 if(a.name==='Asha'||a.name==='Miri'){
   const s=passes?.status(t),moon=s?.seen.includes(1);
   if(a.name==='Asha'){
     if(moon)return '你也拍到月海线了？回头让米莉看看你那张。我的镜头太长，只拍到尾翼上一小块绿。';
     if(notes.Miri)return '你见过米莉了？我就说她没走。月海线是 E07，去中间的罗盘给自己印一张票吧。';
     if(s?.held===1)return '绿边那张就是她的航班。等到飞机转过去，先别放下相机，灯还会再亮一下。'
   }else if(notes.Asha){
     if(moon)return '你和我妈在一起？你俩拍到了就好。我给我姐发了消息，说今天我们三个都看见对方了。';
     return '糟了，妈妈在南窗又看见我了吧？那条红相机带子，还是我缝的。'
   }
 }
 if(a.name==='Paz'&&notes.Theo)return '说是要看日出，其实他在这盏灯下睡得最香了。今晚我没在牛奶里放咖啡。';
 if(a.name==='Theo'&&notes.Paz)return '她告诉你牛奶的事了？壶里那个声音，我从二十岁一直听到现在。';
 if(a.name==='Vika'&&passes.status(t).seen.length===3)return '三种章都有了？我爸知道了肯定也想来。我要把这趟路画在白标签背面。';
 return line
}
