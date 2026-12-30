// After dinner, a little brass ferry waits for the lights on the far bank.
// Both people aim at the same moving hull, expressed in the paving frame.
import {frame,wood,bronze,cloth,belt,expand,solid} from './mesh.js';
import {road} from './layout.js';
import {carry,pauseAt} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {putAway,justCleared} from './life-clock.js';
import {bouquet} from './orris.js';

const {sin,cos,PI}=Math;
const brass=0xe0ab58,cream=0xffe9bf,ink=0x293136,green=0x145450,red=0xa93c24;
const allDay=[0,24];
const dry=c=>!putAway(c)&&!justCleared(c,12);

// Keel, rub rail, bridge and the tiny unlit saloon in the stern.
function ferry(q){
 const hull=[[-.274,0],[-.198,-.077],[-.062,-.089],[.152,-.086],[.229,-.061],[.239,0],
    [.229,.061],[.152,.086],[-.062,.089],[-.198,.077]];
 const g=q.detail;
 belt(g,expand(hull,.756),expand(hull,.876),-.062,-.033,red,wood);
 belt(g,expand(hull,.876),hull,-.033,.017,green,wood);
 solid(g,hull,.016,.026,brass,bronze,0xe8cb8a);
 g.cap(expand(hull,.756),-.062,red,wood,0,true);
 q.trim(.016,.073,0,.319,.094,.137,cream,wood);
 q.trim(.016,.122,0,.353,.015,.158,green,wood);
 for(const side of [-1,1]){
    for(let i=-2;i<=2;i++){
       q.trim(.014+.056*i,.075,.069*side,.049,.061,.005,ink,wood);
       if(i<1)q.bulb(.014+.056*i,.075,.073*side,.041,.05,.004,allDay,0xffc468,q.detail,1.44)
    }
    // Life rings, bow rail, and enamel stripes on the hull.
    q.trim(.018,-.007,.087*side,.261,.011,.007,cream,wood);
    const ring=t=>[.19+.027*sin(t*PI/8),.071+.027*cos(t*PI/8),.069*side];
    for(let k=0;k<16;k++)q.line(ring(k),ring(k+1),.007,k%4<2?cream:0xe45721,cloth,5);
    q.line([-.229,.059,.039*side],[-.122,.059,.081*side],.0031,brass,bronze,5);
    q.line([-.189,.026,.055*side],[-.189,.059,.055*side],.0031,brass,bronze,5)
 }
 q.trim(-.087,.155,0,.084,.051,.103,0xcd633d,wood);
 q.trim(-.087,.186,0,.109,.011,.116,ink,wood);
 q.bulb(-.132,.16,0,.005,.03,.084,allDay,0xffbc69,q.detail,1.32);
 q.post(.017,.131,0,.069,.029,red,wood,10,.023);
 q.post(.017,.162,0,.015,.029,cream,wood,10);
 q.post(.017,.192,0,.014,.025,ink,wood,10);
 q.post(-.249,.026,0,.016,.012,brass,bronze,7);
 q.bulb(-.249,.047,0,.013,.013,.013,allDay,0xff7754);
 q.post(.145,.121,0,.124,.0045,brass,bronze,6);
 q.trim(.182,.216,0,.073,.036,.006,red,cloth,.287);
 q.trim(.157,.216,.006,.017,.036,.007,cream,cloth,.287)
}
function saloon(q){
 for(let i of [1,2])q.bulb(.014+.056*i,.075,0,.041,.05,.149,allDay,0xffcf77,q.detail,1.77);
 q.bulb(.145,.247,0,.022,.019,.022,allDay,0xff7351,q.detail,2.172)
}
function hullAt(t){
 // Dip towards the child. Wait for a touch before lifting it again.
 const u=.5-.5*cos(t*.713);
 return [.113-.083*u,1.073-.082*u+.006*sin(t*2.19),.147+.016*sin(t*.716)]
}
function modelBoat(p){
 const scene=frame(101.768,-73.273,-.329);
 const visible=c=>c.m>=1074&&c.m<1268&&dry(c);
 const role=(name,act)=>({name,area:'pier',act,group:'点灯的小渡船'});
 const event={id:'margot-boat',x:scene.x,z:scene.z,y:road+1.28,local:true,r:0,
    label:k=>k.lastSailing?'听听末班船的故事':'试着点亮小渡船的尾灯',
    visit(k,say){
       if(k.lastSailing){say('“以前，外婆在船上值末班。每过一座桥，我就替她亮一排窗。”',5510);return}
       k.lastSailing=true;last.visible=true;
       say('船尾两扇窗也亮了。孩子说，“这下能从对岸认出外婆的船了。”',5670)
    }
 };
 p.stories.push(event);
 let last;
 function actor(name,act,person,x,z,a,jacket){
    const F=frame(...scene.at(x,z),scene.a+a);
    const adult=person==='elder';
    const local=(u,h,v)=>[cos(a)*(u-x)-sin(a)*(v-z),h,sin(a)*(u-x)+cos(a)*(v-z)];
    pauseAt(p,role(name,act),F,{
       h:road+.065,person,jacket,visible,range:21,lit:.264,offset:1.397,
       carryItem(p,root){
          const head=root.getObjectByName(root.name+'_Head');
          const ribs=root.getObjectByName(root.name+'_Ribs');
          const right=reachArm(root,root,-1,root.name);
          if(!adult)return t=>{
             const [u,h,v]=hullAt(t);
             const tap=(.5-.5*cos(t*.713))**4;
             ribs.rotation.x=.036+.127*tap;
             head.rotation.x=.084+.073*cos(t*.713);
             head.rotation.y=.056+.122*sin(t*.818);
             ribs.updateWorldMatrix(true,true);
             right(...local(u-.291-.106*(1-tap),h+.029-.186*(1-tap),v+.005),-1.572+.492*(1-tap))
          };
          const ship=carry(p,root,'Willow · brass miniature',ferry);
          ship.rotation.y=-a;
          last=carry(p,ship,'Last two windows',saloon);
          const left=reachArm(root,root,1,root.name);
          return t=>{
             const [u,h,v]=hullAt(t);
             ship.position.set(...local(u,h,v));
             ribs.rotation.x=.242+.072*(.5-.5*cos(t*.713));
             head.rotation.x=.246+.077*cos(t*.713);
             head.rotation.y=-.091+.112*cos(t*.574);
             ribs.updateWorldMatrix(true,true);
             left(...local(u+.11,h-.067,v+.053),-1.517);
             right(...local(u+.003,h-.065,v-.047),-1.526)
          }
       }
    })
 }
 actor('Héloïse','给孩子看最后一班船','elder',.546,-.041,-1.273,0x397069);
 actor('Tavi','伸手摸一摸船头','child',-.584,.088,1.428,0xc0662c);
 p.ticks.push(c=>{
    last.visible=!!p.kept?.lastSailing;
    event.r=visible(c)?1.972:0
 })
}

export function portEvening(p){
 modelBoat(p);
 // Leave the apron free between the diners and the waiting guest.
 const position=frame(104.686,-59.067,-2.58);
 pauseAt(p,{name:'Arden',area:'pier',act:'拿着花在餐厅门口等人'},position,{
    person:'reader',jacket:0x465a84,lit:.223,offset:2.267,range:17,
    visible:c=>c.m>=1103&&c.m<1214&&dry(c),
    carryItem(p,root){
       const hold=bouquet(p,root);
       const head=root.getObjectByName(root.name+'_Head');
       return (t,c,o)=>{
          hold(t,c,o);
          const search=(.5+.5*cos(.597*t))**3;
          head.rotation.x=.158-.177*search;
          head.rotation.y=.206-.982*search+.069*sin(1.532*t)
       }
    }
 })
}
