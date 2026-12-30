// East Walk, read at street level. All coordinates are local to a shop
// or to the slats of a public bench. Nobody occupies the clear doorway.
import {cloth,bronze,wood} from './mesh.js';
import {within,ink,brass,paper} from './streetkit.js';
import {carry,pauseAt} from './street-acts.js';
import {visitor} from './visiting.js';
import {session} from './parade.js';
import {reachArm} from './reach-arm.js';
import {eastHours} from './east-plan.js';
import {putAway} from './life-clock.js';
import {petalBucket,putInside,bouquet} from './orris.js';

const {PI,sin,cos,acos}=Math;
const teal=0x375857,rust=0xb65337;
const role=(name,act,rest=false,group='')=>({area:'east',name,act,rest,group,cover:true});
const joint=(root,name)=>root.getObjectByName(root.name+'_'+name);

// One wall of cut stems. At closing the same buckets stand on a low
// wooden tray behind the counter. Neither path crosses the shop door.
export function vale(q,bay){
 const rack=q.sub(.945,.657),store=q.sub(.945,-2.81);
 store.trim(0,.021,0,2.082,.042,.599,teal,wood);
 for(const s of [-1,1])store.trim(0,.056,s*.289,2.096,.068,.024,brass,bronze);
 store.stop(0,0,2.09,.614,'收花的矮木架');
 const flowers=putInside(rack,store,0,0,b=>{
    b.trim(0,.018,0,2.072,.038,.422,teal,wood);
    b.trim(0,.034,.214,2.073,.019,.021,brass,bronze);
    for(let i=-1;i<=1;i++){
       petalBucket(b,i*.733,i+1);
       b.stop(i*.733,0,.504,.504,'花筒')
    }
 },'Vale · three pails',clock=>within(clock.m,bay.hours));
 const tag=q.sub(2.614,.205);
 tag.trim(0,1.313,0,.411,.253,.03,teal,49);
 tag.type(0,1.345,.018,'VALE',.053,.326,{color:paper,metal:true});
 tag.type(0,1.229,.018,'08   -   19',.061,.342,{color:paper,metal:true});
 pauseAt(q.p,role('Celia','挑一束花带到窗边'),q.sub(1.641,1.386,PI+.431).F,{
    person:'elder',jacket:0x416d65,carryItem:bouquet,h:q.Y+.011,lit:.242,
    visible:c=>!flowers.inside&&c.m>=544&&c.m<1124,limit:54,
    look:t=>.068+.313*cos(.732*t)
 });
 return flowers
}

// A long-awaited envelope, the same red and blue edging on the
// aerogram and on the cards read along this stretch of pavement.
export function aerogram(a){
 a.box(0,0,0,.224,.008,.137,0xffe8bc,cloth);
 for(let s of [-1,1]){
    for(let j=0;j<12;j++)
       a.box((j-5.5)*.018,.004,s*.062,.014,.003,.008,j%2?rust:0x3f6e7d,cloth,.31);
    a.line([s*.108,-.005,.061],[0,-.005,-.026],.0016,0x99633e,cloth,4)
 }
 a.box(.076,.005,.029,.038,.004,.041,teal,cloth);
 a.post(.076,.007,.03,.002,.01,0xe6b861,cloth,10);
 for(let k=0;k<3;k++)a.box(-.012,.006,.014-k*.014,.101-.019*k,.002,.003,ink,cloth)
}

function guide(b){
 // A pocket map, three folds opened beside the breakfast counter.
 for(let i=-1;i<=1;i++){
    const u=i*.103;
    b.box(u,0,0,.103,.009,.226,paper,cloth);
    b.box(u+.049,.004,.004,.006,.006,.19,0x9d8767,cloth);
    for(let j=-2;j<=2;j++)b.box(u+.019,.007,j*.03,.043,.002,.009,0x996558,cloth);
    b.box(u-.021,.008,.002,.023,.003,.163,teal,cloth)
 }
 b.box(0,.009,.084,.271,.003,.013,rust,cloth)
}
function drawing(b){
 b.box(0,0,0,.231,.008,.177,paper,cloth);
 b.box(0,.007,-.054,.211,.003,.039,teal,cloth);
 for(let i=-1;i<=1;i++){
    const x=i*.059;
    b.box(x,.009,-.021,.011,.004,.057,0x445840,cloth);
    b.post(x,.011,.023,.006,.026,i===0?rust:0x327657,cloth,8);
    b.post(x,.017,.021,.007,.009,0xf3b02e,cloth,7)
 }
}
function seatedCard(p,root,partner=0){
 const hips=joint(root,'Pelvis'),rib=joint(root,'Ribs'),head=joint(root,'Head');
 const small=root.name==='Fina',height=small?.511:root.name==='Edda'?.521:.538;
 const family=small||root.name==='Olivier'&&partner>0;
 const map=root.name==='Silas';
 const card=carry(p,root,map?'A folded guide':family?'A drawing for Linn':'A card in the mail',map?guide:family?drawing:aerogram);
 const grip=[-1,1].map(side=>{
    const bone=part=>joint(root,(side<0?'R_':'L_')+part);
    const thigh=bone('Hip'),knee=bone('Knee'),foot=bone('Foot'),toe=bone('Toe');
    const wrist=reachArm(root,root,side,root.name);
    // The tall readers have to tuck one foot under the bench. The
    // younger visitor's soles swing clear even at the lowest point.
    const calf=side>0?.291:-.301,ankle=.023-toe.position.y;
    const pitch=small?-1.488:-acos((height-ankle+foot.position.y*cos(calf))/-knee.position.y);
    return (t,x,y,z)=>{
       const leg=small?.071+.307*sin(2.012*t+side):calf;
       thigh.rotation.set(pitch,side*.13,0,'YXZ');
       knee.rotation.set(leg-pitch,0,0);
       foot.rotation.set(small?.09:-leg,side*.06,0);
       toe.rotation.set(0,0,0);
       wrist(x+side*(map?.122:.093),y-.003,z,-1.176)
    }
 });
 return t=>{
    const glance=.5+.5*sin(.662*t),u=.116*sin(.943*t);
    hips.position.set(0,height,0);hips.rotation.set(0,0,0);
    rib.rotation.set(.169+.119*glance,partner*.159,.027*cos(t*.873));
    head.rotation.set(.248+.227*glance,partner*.566*(1-glance)+u,0);
    hips.updateWorldMatrix(true,true);
    const x=.026*sin(t*.798)+(small?-.042:0),y=(small?.738:.798)+.021*cos(t),z=small?.267:.367;
    card.position.set(x,y,z);card.rotation.x=(small?.119:map?-.346:-.623)+.097*sin(.58*t);
    for(let pose of grip)pose(t,x,y,z)
 }
}
function reading(q,name,act,person,colour,turn,t0,visible,group=''){
 pauseAt(q.p,role(name,act,true,group),q.F,{
    person,jacket:colour,h:q.Y+.009,offset:t0,visible,range:13,lit:.233,
    limit:54,carryItem:(p,r)=>seatedCard(p,r,turn)
 })
}
export function waitAlong(a,i){
 // Leave the other half usable, even on a jump from midnight to noon.
 if(i===0)reading(a.sub(-.366,.041,.128),'Robin','等朋友时看一眼去镜湖的地图','reader',0x37547b,.71,2.413,
    c=>c.m>=430&&c.m<1140);
 else if(i===6)reading(a.sub(-.378,.041,.048),'Esme','读外环寄来的明信片','elder',0x7b4843,.35,7.866,
    c=>within(c.m,eastHours));
 else return false;
 return true
}

export function opal(q,s){
 const north=s===1;
 // An already seated player keeps their place on a time jump.
 if(north)q.sit(0,0,'在小桌旁坐一会儿',0,-.31);
 const seat=north?q.p.sitting.at(-1):null;
 const life=role(north?'Mara':'Bert',north?'听朋友说今天的收成':'喝完这杯再去取信',true,'雨棚下的熟客');
 const present=c=>c.m>=(north?511:426)&&c.m<1200&&(!seat||q.p.taken!==seat);
 const guest=session(q.p,visitor(q.p,north?8:2),q.F,{
    life,present,y:q.Y+.002,light:.21,cut:51,offset:north?4.168:10.266
 });
 if(seat)seat.available=()=>!guest.root.visible
}
export function lantern(q,bay){
 reading(q,'Wren','在书架前找出通往旧港的路','reader',0x585275,-.172,9.356,
    c=>within(c.m,bay.hours))
}
export function appointment(q){
 const hours=c=>within(c.m,eastHours)&&(c.m<1106||putAway(c));
 const group='候诊室';
 reading(q.sub(-.674,-1.302,.198),'Noel','跟孩子一起等叫号','neighbour',0x347377,1,6.15,hours,group);
 reading(q.sub(.082,-1.302,-.251),'Sera','把画好的卡片给爸爸看','child',0xb4552b,-1,1.914,hours,group)
}
