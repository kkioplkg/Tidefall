// A day on the old bank: a fruit delivery, rainy tables and two
// neighbours who always wait for each other at the end of the block.
import {road} from './layout.js';
import {frame,wood,cloth,bronze,porcelain} from './mesh.js';
import {reachArm} from './reach-arm.js';
import {visitor} from './visiting.js';
import {session} from './parade.js';
import {crate} from './tender.js';
import {crossing,openUmbrella,carry,pauseAt} from './street-acts.js';
import {putAway,canvasOut,justCleared} from './life-clock.js';
import {building,part} from './streetkit.js';
const {PI,sin,cos}=Math;
const green=0x204e4a,paper=0xffe4b4,orange=0xe8841f,wooden=0x805239;
function orangeBox(p,root){
 const carton=carry(p,root,'Twelve oranges',u=>crate(u,'MARGOT',orange,.849));
 const arms=[-1,1].map(s=>[s,reachArm(root,root,s,root.name)]);
 return (t,q,o)=>{
    const h=1.012+.013*sin(o.distance*10);
    carton.position.set(0,h,.374);
    for(let [s,f]of arms)f(s*.269,h+.046,.379,-1.061)
 }
}
function tray(p,root){
 const service=carry(p,root,'A half litre and two tumblers',q=>{
    q.post(0,-.026,0,.023,.251,wooden,wood,24);
    q.post(0,-.009,0,.017,.252,0xcc9e62,bronze,24);
    q.post(0,.006,0,.005,.228,0x334945,cloth,24);
    q.post(.092,.011,0,.067,.068,paper,porcelain,16,.091);
    q.post(.092,.078,0,.107,.091,0xead8b3,porcelain,16,.046);
    q.post(.092,.183,0,.078,.046,paper,porcelain,16,.053);
    q.post(.092,.253,0,.019,.061,0xfff0cb,porcelain,16,.067);
    q.post(.092,.273,0,.002,.052,0x77634c,wood,16);
    for(let i=0;i<10;i++){
       const hang=k=>[.167+.061*sin(k*PI/10),.131+.066*cos(k*PI/10),0];
       q.line(hang(i),hang(i+1),.011,paper,porcelain,6)
    }
    for(let s of [-1,1]){
       q.post(-.092,.011,.084*s,.117,.037,0xc2e5d1,porcelain,12,.05);
       q.post(-.092,.124,.084*s,.008,.051,paper,porcelain,12);
       q.post(-.092,.133,.084*s,.001,.042,0x9e6d38,49,12)
    }
 });
 const hands=[-1,1].map(s=>[s,reachArm(root,root,s,root.name)]);
 return (t,c,o)=>{
    const h=1.145+.009*cos(9*o.distance);
    service.position.set(0,h,.412);
    for(let [s,f]of hands)f(s*.225,h-.048,.396,-1.473)
 }
}
function rub(p,root){
 const towel=carry(p,root,'Striped dishcloth',q=>{
    q.box(0,.023,0,.132,.045,.094,0xffebbf,cloth);
    q.box(0,-.033,.044,.129,.128,.023,0xfde3b9,cloth);
    q.box(0,-.067,.057,.13,.021,.004,0x863e25,cloth);
    q.box(0,-.021,-.052,.131,.114,.021,0xffebc4,cloth)
 });
 const upper=root.getObjectByName('Olivier_Ribs');
 const head=root.getObjectByName('Olivier_Head');
 const left=reachArm(root,root,1,root.name),right=reachArm(root,root,-1,root.name);
 return (t,c,o)=>{
    const x=.144*sin(t*3.611),y=.924-.027*(1-cos(11*x)),z=.592+.028*(x/.19)**2;
    upper.rotation.x=.773+.057*sin(3.611*t);
    head.rotation.x=.389+.032*cos(t*.736);
    head.rotation.y=x*.5;
    towel.position.set(x,y,z);
    towel.rotation.z=-.295*sin(x*11);
    upper.updateWorldMatrix(true,true);
    left(x,y+.04,z,-.794);
    right(-.241,.807,.553,-.501)
 }
}
function drinks(c){
 return c.m>=434&&c.m<1344
}
function company(p){
 // Reuse the existing chairs. Remove the interaction on a taken seat.
 function pair(z,key,names,styles,times){
    const t=p.terraces.find(a=>a.F.z===z);
    if(!t)throw Error('missing terrace '+z);
    for(let i=0;i<styles.length;i++){
       const id=styles[i],pos=t.places[i];
       const life={area:'pier',name:names[i],act:i?'听同伴说话':'喝咖啡',group:key,rest:true,cover:t.shade};
       const {root}=session(p,visitor(p,id),pos,{
          y:road+.019,light:.186,cut:53,offset:1.72+3.473*i+.321*id,life,
          present:c=>!t.closed&&(!i||!p.taken||p.taken!==t.seat)&&times(c,i)
       });
       if(i)t.guest=root
    }
 }
 pair(-61.497,'窗下',['Lio','Amaya'],[1,4],c=>c.m>=694&&c.m<1355);
 pair(-67.138,'红伞',['Nell','Theo'],[3,2],drinks);
 pair(-83.241,'露台',['Dario','Faye'],[8,6],c=>c.m>=671&&c.m<1213);
 pair(-88.419,'水边',['Sol','Ève'],[7,1],(c,i)=>c.m>=1091&&c.m<1313||!i&&drinks(c));
 pair(-98.917,'避雨',['Dario','Faye'],[8,6],c=>putAway(c)&&drinks(c));
 pair(-109.433,'远桌',['Kit','Pia'],[3,8],c=>c.m>=1034&&c.m<1331&&!putAway(c));
 pair(-46.877,'街角',['Ann','Jules'],[1,9],c=>drinks(c)&&putAway(c))
}
function veranda(p){
 const F=frame(105.228,-61.462,-PI/2),set=building(p,F,'margot-sunshade','old',road);
 const q=part(set);
 // The leading bar can be drawn another metre forward before a shower.
 // No posts in the narrow stretch between the tables and the door.
 const root=p.group('Margot · roll out the stripes');
 root.position.set(...q.pt(0,3.076,.674));root.rotation.y=F.a;
 const arm=carry(p,root,'Bottle green canvas',b=>{
    for(let i=-6;i<=6;i++){
       const x=i*.301,c=i%2?green:0x376f62;
       b.detail.truss(b.pt(x,.113,.014),b.pt(x,-.452,3.608),.303,.043,c,cloth);
       b.trim(x,-.531,3.605,.303,.154,.029,c,cloth);
       b.trim(x,-.593,3.623,.303,.011,.013,paper,cloth)
    }
    for(let s of [-1,1]){
       b.line([1.871*s,.018,0],[1.871*s,-.511,3.605],.031,wooden,bronze);
       b.line([1.871*s,-.812,0],[1.871*s,-.351,2.394],.022,wooden,bronze)
    }
    b.line([-1.966,-.451,3.586],[1.966,-.451,3.586],.041,green,wood)
 });
 arm.castShadow=true;
 for(let s of [-1,1]){
    const x=s*1.372;
    q.bulb(x,2.847,1.576,.298,.052,.068,[17,23.5],0xffd08b);
    q.light(x,2.613,2.33,3.169,3.414,0xffc571,[17,23.5],true)
 }
 p.ticks.push(c=>{
    arm.scale.z=.706+.294*canvasOut(c);
    root.visible=p.camera.position.distanceToSquared(root.position)<164**2
 });
 p.margotCloth=arm;
 set.finish(171)
}
function promenade(p){
 const role=(name,act,group='',cover=false)=>({name,act,group,area:'pier',cover});
 const dry=c=>c.m>504&&c.m<1284&&!putAway(c);
 const fair={pace:1.071,turn:.074,wait:6.14,visible:dry,range:11};
 const walk=x=>[[x,-51.226],[x,-111.775]];
 crossing(p,role('Naia','往拱廊散步','从河边回家'),walk(97.736),{...fair,offset:10.612,jacket:0xb54229});
 crossing(p,role('Ilan','边走边看地图','从河边回家'),walk(98.547),{...fair,person:'reader',offset:10.193,jacket:0x275067});
 const sunny=role('Enzo','给玛戈送一箱橙子');
 const delivery=c=>!putAway(c)&&(c.m>625&&c.m<761||c.m>987&&c.m<1093);
 crossing(p,sunny,[[103.853,-56.34],[103.853,-71.614],[100.33,-74.466],[96.23,-74.466]],{
    pace:.856,offset:5.693,turn:.038,wait:11.812,visible:delivery,carryItem:orangeBox,jacket:0x3e5973,range:20
 });
 const spell=c=>putAway(c)&&drinks(c);
 const rainy={pace:1.077,turn:.083,wait:4.614,visible:spell};
 const parent=crossing(p,role('Naia','给孩子撑伞','红雨伞',true),walk(97.916),{
    ...rainy,offset:3.218,range:16,carryItem:(p,r)=>openUmbrella(p,r,1,0xb03a26),jacket:0xc77f28
 });
 crossing(p,role('Pim','在伞下踩水','红雨伞',true),walk(98.335),{
    ...rainy,person:'child',offset:3.619,jacket:0x397579,range:17,
    pose(t){
       const a=parent.pose(t),u=cos(a.yaw),v=sin(a.yaw);
       a.x+=.552*u-.076*v;a.z-=.552*v+.076*u;
       return a
    }
 });
 crossing(p,role('Ruth','从书店送还报纸','',true),[[96.63,-102.96],[96.63,-51.873]],{
    ...rainy,person:'elder',offset:15.631,jacket:0x954d33,carryItem:(p,r)=>openUmbrella(p,r,-1,0x315c63)
 });
 crossing(p,role('Noah','给最后一桌送水'),[[103.932,-57.006],[103.932,-69.611]],{
    pace:.787,wait:4.399,offset:12.491,turn:.067,jacket:0x344e48,
    carryItem:tray,visible:c=>c.m>=1064&&c.m<1403&&!putAway(c)&&!justCleared(c,18)
 });
 // 6 minutes after the shower the chairs have been lifted down, so
 // stand just behind the one that faces the corner oven.
 const table=p.terraces.find(t=>t.F.z===-55.644);
 const chair=table.places[0],back=chair.at(0,-.812);
 crossing(p,role('Noah','擦干椅背'),[back,chair.at(0,-1.74)],{
    carryItem:rub,jacket:0x344e48,
    pose:()=>({x:back[0],y:road+.049,z:back[1],yaw:chair.a,distance:0,speed:0,look:0,watch:0}),
    visible:c=>justCleared(c,18)&&!putAway(c)&&!table.closed&&drinks(c)
 });
 crossing(p,role('Sena','夜班回家'),walk(98.02),{
    person:'elder',pace:.914,wait:7.618,offset:13.127,turn:.088,visible:c=>c.m>1331||c.m<309
 })
}
function chessLamp(p,game){
 const s=building(p,game,'chess-lamp','old',road);
 const q=part(s),x=-1.683,z=.286,brass=0xb28a53,black=0x173930;
 q.post(x,.041,z,.18,.222,black,49,10,.16);
 q.post(x,.218,z,.511,.132,green,49,10,.092);
 q.post(x,.724,z,2.328,.069,black,49,9,.045);
 for(let h of [.211,.694,.759,2.151,2.887,3.078])q.post(x,h,z,.042,h<.75?.142:.077,brass,bronze,9);
 const arc=i=>{
    const a=PI*.997-i*PI/16;return [x+.742*(1+cos(a)),2.932+.613*sin(a),z]
 };
 for(let j=0;j<16;j++)q.line(arc(j),arc(j+1),.036,black,49,7);
 for(let i=0;i<9;i++){
    const k=t=>[x+.073+t*.067,2.599+t*.093,z];
    q.line(k(i),k(i+1),.015,brass,bronze)
 }
 const hood=q.sub(x+1.484,z);
 hood.post(0,2.766,0,.202,.354,green,49,18,.066);
 hood.post(0,2.762,0,.034,.361,brass,bronze,18);
 hood.post(0,2.657,0,.105,.122,0xe6d7a3,porcelain,12,.148);
 hood.bulb(0,2.696,0,.246,.081,.149,[17,23],0xffdb92,q.detail,.63);
 hood.light(0,2.574,0,6.35,3.251,0xffc674,[17,23],true);
 q.stop(x,z,.404,.399,'棋桌灯');
 s.finish(136);
}
function byTheClock(p){
 const game=frame(15.453,-587.484,-.348);
 chessLamp(p,game);
 const at=(u,v,a)=>frame(...game.at(u,v),game.a+a);
 const role=(name,act)=>({name,act,group:'一局没下完的棋',area:'clock'});
 const play=c=>!putAway(c)&&c.m>=547&&c.m<1201;
 // A torn page on a board. She is writing down the moves; the child
 // watches the piece in Marcel's hand every time he lifts it.
 pauseAt(p,role('Celia','记棋谱'),at(-.423,-1.412,.352),{
    lit:.227,jacket:0x74454a,person:'reader',offset:1.32,visible:play,
    look:t=>-.413+.224*sin(t*.754),
    carryItem:(p,root)=>{
       const page=carry(p,root,'Twelve moves',b=>{
          b.box(0,0,0,.246,.014,.196,0x6c3b2b,wood);b.box(0,.011,0,.232,.01,.184,paper,cloth);
          for(let i=-4;i<=3;i++)for(let j=-4;j<=3;j++)if((i+j)%2===0)
             b.box((i+.5)*.018-.031,.017,(j+.5)*.018,.018,.002,.018,0x8a6741,wood);
          for(let j=-4;j<=1;j++)b.box(.075,.017,(j+.5)*.018,.047,.002,.005,green,wood)
       });
       const pen=carry(p,root,'Pencil',b=>{
          b.line([0,0,0],[.032,.094,-.043],.006,0xc66333,wood,6);
          b.line([0,0,0],[.001,.017,-.008],.004,0x443831,wood,6)
       });
       const A=reachArm(root,root,-1,root.name),B=reachArm(root,root,1,root.name);
       const head=root.getObjectByName('Silas_Head');
       return (t,c,o)=>{
          const check=.5+.5*cos(t*1.834);
          page.position.set(.011,1.169,.422);page.rotation.x=-.197;
          pen.position.set(.095+.023*sin(t*6.277),1.199+.075*check,.41+.027*cos(t*6.147));
          head.rotation.x=.233+.236*(1-check);
          A(-.09,1.151,.391,-1.374);B(pen.position.x+.018,pen.position.y+.038,pen.position.z-.018,-1.123)
       }
    }
 });
 pauseAt(p,role('Louis','看马走日字'),at(.356,-1.131,-.301),{
    lit:.234,jacket:0x327185,person:'child',offset:4.272,visible:play,look:t=>.392*sin(t*1.135),
    carryItem:(p,root)=>{
       const head=root.getObjectByName('Fina_Head');
       return t=>{head.rotation.x=.257+.122*sin(1.227*t)}
    }
 });
 const bench=p.terraces.find(t=>Math.abs(t.F.z+582.766)<.065);
 if(!bench)throw Error('no seat by the clock');
 for(let i of [0,1]){
    const c=session(p,visitor(p,i?8:5),bench.places[i],{
       y:road+.02,cut:49,offset:3.45+3.13*i,life:{name:i?'Camille':'Aron',act:'等钟声',rest:true,cover:true,area:'clock',group:'钟声'},
       present:c=>!bench.closed&&(!i||!p.taken||p.taken!==bench.seat)&&
          (c.m>1004&&c.m<1253||c.m>=533&&c.m<1005&&(!i||putAway(c))||!i&&c.m>=1253&&c.m<1387)
    });
    if(i)bench.guest=c.root
 }
}
export function oldBank(p){
 veranda(p);company(p);promenade(p);byTheClock(p)
}