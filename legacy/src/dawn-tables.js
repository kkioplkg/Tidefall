import * as T from 'three';
import {Press} from './north-engine.js';
import {datum,homeLayout} from './north-plan.js';
import {crew,produce,seconds,unload} from './line-twelve.js';
import {breakfastShelf,counterService,matTop} from './dawn-table-shelf.js';

const {PI,sin,cos,min,max,hypot}=Math;
const smooth=t=>(t=min(1,max(0,t)),t*t*(3-2*t));
const pulse=(t,a,b,w)=>smooth((t-a)/w)-smooth((t-b)/w);
const guestU=3.1,hostU=4.52,nearV=-3.325;

// The route clock can seek or be restored. Never keep a second record of
// arrivals. All four people, the furniture and their hands see one reading.
function breakfastClock(shift){
 let last;
 return ()=>{
   if(last&&shift.time===last.time&&shift.priority===last.first)return last;
   const {time,first,arrivals}=shift.read();
   const one=arrivals>0?time-unload:-100,two=arrivals>1?time-seconds-unload:-100;
   const watch=first===crew?one:two,stove=first===produce?one:two;
   return last={time,first,one,two,watch,stove,
     seat:smooth((one-.19)/.74),served:smooth((two-2.334)/.81),
     clear:smooth((two-.325)/1.058),leave:smooth((two-1.347)/.812),
     hot:smooth((stove-.22)/.94),basket:smooth((stove-.08)/.95)}
 }
}

// The host slides the cup clear before the two bowls arrive. On the
// watchmaker's side the spare bracelet stays beside the guest's bowl.
function placeSettings(t,q,west){
 const tea=(1-q.clear)*pulse((t+(west?0:1.366))%8.193,2.364,4.081,.991);
 const hold=west&&q.first===crew&&q.watch>2.88;
 const study=hold?(1-q.clear)*pulse(t%5.617,.857,3.308,.801):0;
 return {
   teaU:4.016-.206*q.clear+.075*tea,teaY:matTop+.132*tea+.053*sin(q.clear*PI),
   teaV:-3.402-.052*q.clear,tea,hold,study,
   bandU:3.619-.094*q.clear-.047*study,bandY:matTop+.002+.145*study+.071*sin(q.clear*PI)
 }
}

function neighbour(room,host,name,style){
 const {kit,read,west,s,a,X,Z}=room;
 const dir=host?-1:1,place=host?hostU:guestU;
 function hands(t,side){
   const q=read(),near=side*dir*s<0;
   const lift=gesture(t,q,west,host);
   if(near){
     const h=.732+.017*(style%2)+.006*sin(1.466*t)+.021*lift;
     return [X-3.14*s,datum+h,Z-place-dir*(.189+.016*cos(.727*t)),.352,[side*.83,-.62,-.24]]
   }
   let u=place+dir*(.393+.005*sin(t*1.36)-.042*lift);
   let v=-3.449+.009*cos(t*1.009),h=matTop+.117+.006*sin(t*1.413+side)+.126*lift;
   if(q.leave<1){
     const setting=placeSettings(t,q,west),w=1-q.leave;
     if(host){
       u+=(setting.teaU+.123-u)*w;
       h+=(setting.teaY+.077-h)*w;
       v+=(setting.teaV-.025-v)*w
     }else if(setting.hold){
       u+=(setting.bandU-.087-u)*w;
       h+=(setting.bandY+.066-h)*w
     }
     h+=.056*sin(PI*q.leave)
   }
   return [X+s*v,datum+h,Z-u,.57+.27*lift,[-side*.28,-1,-.083]]
 }
 // These are the neighbours waiting by the shutters, not copies of the
 // named passengers down at the platform. No prompt, obstacle or contact.
 kit.api.seated.push({name,style,x:X,z:Z,y:datum+.075,dawn:true,
   private:true,noBlock:true,table:true,fixed:true,
   sample(t){
     const q=read(),age=west?q.watch:q.two;
     const progress=host?1:smooth((age-.727)/1.171),turn=host?1:smooth((age-1.618)/.492);
     const sit=host?1:smooth((age-1.981)/.863);
     // Step around the front of the stool. Draw the hips back as the
     // knees bend rather than planting the feet half a metre away at once.
     const round=smooth((age-.639)/.526)*(1-sit);
     this.x=X+s*(nearV+.221*round);
     this.z=Z-place+(host?0:.517*(1-progress)-.238*progress*(1-sit));
     this.yaw=a+s*dir*(1.159+.328*(1-turn)-.751*(1-progress));
     this.chair=sit>0?.462+(.331+.102*(style%2))*(1-sit):0;
     if(!host)this.seatedStride=sit;
     this.work=sit>.847?hands:null;
     this.table=sit>.847;
     this.speed=progress>0&&progress<1?.841*sin(progress*PI):0;
     this.stride=progress*.81;
     this.act=this.speed>.01?'walk':sit>0&&sin(t*.82+dir)>.65?'talk':'idle';
     const study=q.served?gesture(t,q,west,host):host?placeSettings(t,q,west).tea:placeSettings(t,q,west).study;
     this.lookYaw=s*dir*(.257+.063*cos(.846*t+dir));
     this.lookPitch=.136+.169*study+.061*sin(.628*t+dir);
     return this
   }
 })
}
function gesture(t,q,west,host){
 return q.served*pulse((t+(host?2.561:0)+(west?0:1.525))%6.184,1.012,2.609,.818)
}

function table(kit,id,read){
 const {west,a,s,front,position}=homeLayout(kit.api.lots.find(b=>b.id===id));
 const [X,Z]=position(0,front),root=new T.Group();
 // U is always north in these local rooms. V is out to the street.
 root.position.set(X,datum,Z);root.rotation.y=a;root.scale.x=s;
 root.name='Dawn · '+id;kit.group.add(root);
 function build(title,draw,shader){
   const form=new Press();
   draw(form);
   return kit.add(form,'Dawn · '+id+' · '+title,Infinity,!!shader,{parent:root,moving:true,shader})
 }
 const room={kit,read,west,s,a,X,Z,build,hostU,guestU,gesture,placeSettings};
 const shelf=breakfastShelf(room),frontDesk=counterService(room);
 neighbour(room,true,west?'Orlo':'Bina',west?3:4);
 neighbour(room,false,west?'Dansa':'Aras',west?6:1);
 kit.changes.push((t,p,camera)=>{
   const distance=hypot(X-3*s-p.x,Z-2.45-p.z,datum+1-p.y)*(camera.userData.lodScale||1);
   root.visible=distance<122;
   if(!root.visible)return;
   const q=read();
   shelf(t,q,distance);frontDesk(t,q)
 })
}

export function dawnTables(kit){
 const read=breakfastClock(kit.api.shift);
 table(kit,52,read);table(kit,56,read)
}
