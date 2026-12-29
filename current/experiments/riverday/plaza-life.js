// Visitors share the approach with people working at Meridian. Keep
// the brass centre line and the openings at both fountains walkable.
import {road,meridian as M} from './layout.js';
import {frame,bronze,cloth,wood} from './mesh.js';
import {carry,crossing,openUmbrella,pauseAt} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {ease} from './weather.js';
import {putAway} from './life-clock.js';
import {waitingPlaces} from './plaza-shelter.js';
import {morningPram} from './plaza-pram.js';

const {sin,cos,PI,hypot}=Math;
const at=(u,v)=>[M.x+u,M.z+v];
const actor=(name,act,group='',cover=false)=>({name,act,group,cover,area:'plaza'});
const ink=0x223636,brass=0xb28c53,linen=0xffe2b9;
function camera(p,root){
 const piece=carry(p,root,'A folding viewfinder',q=>{
    q.box(0,0,0,.187,.094,.067,ink,49);
    q.box(0,.044,.001,.181,.016,.065,brass,bronze);
    q.box(-.058,.021,-.034,.048,.034,.018,0x675133,wood);
    q.box(-.058,.021,-.047,.035,.026,.008,0x15272b,49);
    q.box(.016,.001,-.035,.081,.074,.012,0x3b5451,49);
    q.post(-.065,.052,-.019,.009,.011,brass,bronze,8);
    q.post(.047,.051,.006,.014,.019,ink,49,12);
    q.line([0,0,.032],[0,0,.104],.041,ink,49,14);
    q.line([0,0,.051],[0,0,.059],.042,brass,bronze,14);
    q.line([0,0,.104],[0,0,.108],.032,0x52727c,bronze,14);
    q.line([0,0,.108],[0,0,.111],.024,0x142736,49,14)
 });
 const right=reachArm(root,root,-1,root.name),left=reachArm(root,root,1,root.name);
 const head=root.getObjectByName(root.name+'_Head');
 const rib=root.getObjectByName(root.name+'_Ribs');
 return t=>{
    const f=ease(-.44,.284,cos(t*.629));
    const y=1.156+.467*f,z=.381-.137*f;
    piece.position.set(.031*f,y,z);
    piece.rotation.x=-.312-.126*f+.025*sin(1.163*t);
    rib.rotation.x=.184-.281*f;
    head.rotation.x=.476-.714*f;
    head.rotation.y=.118*(1-f);
    rib.updateWorldMatrix(true,true);
    right(-.078+.031*f,y+.019,z,-1.563);
    left(.043+.031*f,y-.029,z+.054,-1.622)
 }
}
function court(p){
 // The inset disc, unlike the pale slabs surrounding it, is slightly raised.
 const level=(u,v)=>road+.054+.125*(1-ease(8.28,8.937,hypot(u,v-110.423)));
 const route=(x,v,end)=>[at(x,v),at(x,end)];
 for(let i of [0,1]){
    const x=i?5.303:3.859,start=94.514;
    const h={offset:i?27.631:28.315,pace:1.087,wait:4.15,turn:.039,
       person:i?'neighbour':'reader',range:12,limit:76,jacket:i?0x984729:0x395875,lit:.182};
    const role=i?'Noura':'Ansel';
    for(const wet of [false,true]){
       const visible=c=>c.m>=416&&c.m<1263&&wet===putAway(c);
       const carryItem=wet?(p,r)=>openUmbrella(p,r,i?1:-1,i?0xb34529:0x274d50):null;
       const a=crossing(p,actor(role,i?'等同事一起下班':'给同事看草图','同一趟梯',wet),route(x,start,140.288),
          {...h,carryItem,visible});
       a.job.height=s=>level(x,start+s)
    }
 }
 const dry=c=>c.m>=513&&c.m<1114&&!putAway(c);
 pauseAt(p,actor('Idris','取景器里的金塔'),frame(...at(8.811,136.986),-2.886),{
    visible:dry,carryItem:camera,h:road+.053,lit:.174,jacket:0x985b2b,offset:7.718,limit:65
 });
 // Two otherwise ordinary shoe marks become the first years on the
 // public clock face. They stand on the disc rather than inside it.
 for(const [person,x,z,yaw,name,act,coat] of [
    ['elder',-4.636,115.053,2.081,'Vera','找自己出生的年份',0x565884],
    ['child',-3.467,115.34,-2.872,'Eli','数刻度',0xcf7328]
 ]){
    pauseAt(p,actor(name,act,'过去的七十二年'),frame(...at(x,z),yaw),{
       person,h:level(x,z),visible:dry,jacket:coat,limit:58,
       look:t=>.193*sin(t*.814),offset:x+7,
       carryItem:(_,r)=>{
          const upper=r.getObjectByName(r.name+'_Ribs'),head=r.getObjectByName(r.name+'_Head');
          const point=reachArm(r,r,1,r.name);
          return t=>{
             const f=ease(-.583,.73,cos(t*.877));
             upper.rotation.x=.076+.212*f;head.rotation.x=.157+.347*f;
             upper.updateWorldMatrix(true,true);
             if(person==='elder')point(.18,.911+.149*f,.393+.126*f,-.663);
             else point(.126,.696,.208,-.647)
          }
       }
    })
 }
 // Use the east return between the pools. The two commuters never
 // have to pass through the resident as their clocks drift apart.
 const late=actor('Sami','从东廊带信回家');
 crossing(p,late,[at(8.493,109.473),at(24.387,109.473)],{
    visible:c=>!putAway(c),h:road+.055,person:'reader',offset:33.122,pace:1.23,wait:4.827,
    turn:.107,limit:62,range:12,jacket:0x36584a
 }).job.height=s=>level(s+8.493,109.473);
 crossing(p,actor('Edie','从大道回到廊下','',true),[at(23.246,145.921),at(-22.934,145.921)],{
    visible:c=>c.m>=419&&c.m<=1280&&putAway(c),h:road+.057,person:'elder',offset:4.163,pace:1.062,
    carryItem:(p,r)=>openUmbrella(p,r,-1,0xa67322),turn:.143,limit:56,range:15,jacket:0x3f625b
 })
}

function atReception(p){
 const guest={name:'Greta',area:'lobby',act:'把画递给接待员',group:'窗外的风景',cover:true};
 pauseAt(p,guest,frame(...at(5.646,77.444),PI-.142),{
    person:'elder',jacket:0x3d6457,h:road+.077,lit:.316,limit:29,
    visible:c=>c.m>=546&&c.m<1287,
    carryItem:(p,r)=>{
       const page=carry(p,r,'A window for the school exhibition',q=>{
          q.box(0,0,0,.317,.011,.233,linen,cloth);
          q.box(0,.007,.023,.251,.005,.124,0x93afba,cloth);
          q.box(0,.009,-.037,.258,.006,.041,0x477462,cloth);
          for(let j=-2;j<=2;j++){
             const h=j===0?.073:.03+.013*sin(j);
             q.box(j*.039,.012,h*.5-.026,.029,.003,h,j===0?brass:ink,wood)
          }
          q.post(.082,.01,.057,.006,.018,0xffbd68,cloth,11)
       });
       const right=reachArm(r,r,-1,r.name),left=reachArm(r,r,1,r.name);
       return t=>{
          const h=1.152+.022*sin(t*.941),z=.412+.047*cos(t*.921);
          page.position.set(.014,h,z);page.rotation.x=.08;
          left(.153,h-.011,z,-1.339);right(-.114,h-.013,z,-1.393)
       }
    }
 })
}
export function makePlazaLife(p){
 morningPram(p);
 waitingPlaces(p);
 court(p);
 atReception(p)
}
