// The cast feet of the broad benches were always part of the forecourt.
// Reuse their width, back line and centre seat; keep posts off the pavement.
import {road} from './layout.js';
import {frame,bronze,cloth,wood,porcelain,linear} from './mesh.js';
import {part,building} from './streetkit.js';
import {reachArm} from './reach-arm.js';
import {carry,pauseAt} from './street-acts.js';
import {putAway} from './life-clock.js';
import {ellipsoid} from '../highline/detail.js';
const {sin,cos,PI,abs,acos}=Math;
const metal=0x254042,teal=0x345955,brass=0xc6985e,oak=0x935937;
const linen=0xead8b8,green=0x4a786a,rose=0xbd472b,blue=0x30486b;
const hours=[6.5,23.917];

function awning(q){
 const {p,post,trim:B,line}=q;
 // The front is open. Both brackets grow from the slats on the back.
 const rib=(x,k)=>[x,2.282+.358*sin(PI*.568*k/9),-.566+k*.249];
 for(const side of [-1,1]){
    const x=1.681*side;
    post(x,.02,-.323,2.202,.068,metal,49,10,.049);
    for(const h of [.149,.97,1.084,1.922,2.122])post(x,h,-.323,.044,.081,brass,bronze,10);
    line([x,1.846,-.323],rib(x,6),.033,brass,bronze);
    line([x,2.143,-.323],rib(x,0),.046,metal,49);
    line([x,2.141,-.323],rib(x,3),.056,metal,49);
    for(let j=0;j<5;j++)B(x+(j-2)*.065,1.401,-.343,.039,.727-.085*abs(j-2),.05,teal,49)
 }
 B(0,2.179,-.323,4.529,.117,.136,metal,49);
 B(0,2.118,-.279,4.426,.022,.062,brass,bronze);
 B(0,1.008,-.338,3.311,.121,.068,teal,49);
 for(let i=0;i<9;i++){
    const y=j=>rib(0,j)[1];
    const z=j=>rib(0,j)[2];
    for(let side of [-1,1]){
       const x=2.296*side;
       q.detail.truss(rib(x,i),rib(x,i+1),.081,.13,metal,49);
       line([x+.042*side,y(i),z(i)],[x+.042*side,y(i+1),z(i+1)],.016,brass,bronze)
    }
    for(let k=-4;k<4;k++){
       const l=k*.562,r=l+.562;
       q.detail.polygon([q.pt(...rib(l,i)),q.pt(...rib(l,i+1)),q.pt(...rib(r,i+1)),q.pt(...rib(r,i))],
          abs(k+.5)>3?teal:linear(linen,1-.045*(k%2)),cloth);
       line(rib(l,i),rib(l,i+1),.018,brass,bronze,5)
    }
 }
 for(const i of [0,9]){
    const [x,y,z]=rib(0,i);
    B(x,y,z,4.67,.135,.094,teal,49);
    B(x,y+.041,z+(i?.049:-.049),4.679,.016,.011,brass,bronze)
 }
 const [x,y,z]=rib(0,6);
 for(let s of [-1,1]){
    const u=s*1.118;
    B(u,y-.06,z,1.964,.105,.14,metal,49);
    q.bulb(u,y-.117,z,1.817,.016,.074,hours,0xffdb98,q.detail,.76);
    q.light(u,y-.173,z,4.583,3.669,0xffcb8b,hours,true)
 }
 for(let u of [-1.534,0,1.534]){
    const [x,z]=q.F.at(u,.506);
    (p.rainCaps??=[]).push({x,z,r:1.244,y:q.Y+2.38})
 }
}

// A drawing made while Meridian was still a public lobby with a crane.
// This quiet end panel is visible even when the middle seat is occupied.
function threeRoofs(q){
 const panel=q.sub(-2.017,.024,-PI/2,1.409);
 const {trim:B,bit,line}=panel;
 B(0,0,0,.782,1.021,.075,metal,49);
 B(0,.036,.051,.698,.855,.038,brass,bronze);
 B(0,.036,.078,.667,.821,.023,0xf1dcaf,cloth);
 B(0,-.501,.014,.81,.058,.123,brass,bronze);
 for(let j of [-1,1])B(j*.317,-.947,.013,.041,.925,.058,teal,49);
 const mark=(u,y,x,h,c,r=.004)=>line([u,y,.095],[x,h,.095],r,c,cloth,4);
 for(let j=-1;j<=1;j++){
    const x=j*.201;
    bit(x,-.072,.091,.103,.354,.006,[0xc2b994,0xce9958,0xacb6b1][j+1],cloth);
    for(let s of [-1,1])mark(x+.059*s,-.256,x+.051*s,.116,blue);
    mark(x-.057,.114,x+.056,.119,blue);
    for(let i=0;i<10;i++)mark(x-.042,-.239+.036*i,x+.043,-.236+.036*i,blue,.002);
    for(let s of [-1,0,1])mark(x+.021*s,-.242,x+.024*s,.114,blue,.002)
 }
 // A light, an orchard, and a swallow nest.
 mark(-.271,.124,-.128,.12,rose);
 mark(-.241,.127,-.23,.237,rose);
 mark(-.159,.125,-.169,.237,rose);
 mark(-.26,.237,-.198,.294,rose);
 mark(-.198,.294,-.142,.237,rose);
 for(let s of [-1,1])mark(-.202+.044*s,.196,-.202+.081*s,.202,0xc8892c);
 for(let i=0;i<11;i++){
    const a=PI*i/11;
    mark(.073*cos(a),.122+.091*sin(a),.073*cos(a+PI/11),.122+.091*sin(a+PI/11),green)
 }
 for(let i=-1;i<=1;i++){
    mark(.034*i,.117,.034*i,.161-.012*abs(i),green);
    for(let s of [1,-1])mark(.034*i,.146,.034*i+.013*s,.154,green)
 }
 for(let i=-3;i<=3;i++)mark(.164,.131+.006*i,.259,.152-.009*i,oak);
 for(let d of [0,.055])for(let s of [-1,1])mark(.184+.21*d,.211+d,.184+.04*s+.21*d,.244+d,blue);
 mark(-.312,-.28,.31,-.275,green);
 for(const x of [-.272,.272]){
    B(x,0,-.046,.039,.914,.025,teal,49);
    for(const h of [-.39,.39])panel.line([x,h,-.061],[x,h,-.079],.01,brass,bronze,6)
 }
 B(0,.187,-.053,.548,.043,.022,teal,49);
 panel.type(0,-.466,.048,'THREE   ROOFS',.048,.553,{color:linen,metal:true,space:18});
 B(-.293,.749,0,.047,.431,.048,teal,49);
 B(0,.513,.06,.844,.087,.253,teal,49);
 panel.bulb(0,.465,.12,.591,.009,.056,hours,0xffdb92);
 panel.light(0,.295,.451,1.737,1.214,0xffcf92,hours,true);
 q.story(-2.124,.161,'凑近看小朋友画的三个塔顶',(k,say)=>{
    k.threeRoofs=!k.threeRoofs;
    say(k.threeRoofs?'“那年，大厅已经开了，楼上还全是吊车。老师让每个人画一张，猜它最后会长成什么样。”':'画上是灯塔、果园和燕子窝。下边多了一行新字。“我搬进来了。窗外真的有燕子。”',6830)
 },1.326)
}

// The actual top is 0.58m above the datum. Place each hip above it and
// solve the thigh angles from calf length and shoe height. Only the child
// swings both feet off the ground. Side positions keep the centre usable.
function knees(root){
 const bone=k=>root.getObjectByName(root.name+'_'+k);
 const pelvis=bone('Pelvis'),ribs=bone('Ribs'),head=bone('Head');
 const small=root.name==='Fina',old=root.name==='Edda';
 const hipY=.58-.057+(small?.073:old?.079:.092);
 const feet=[-1,1].map(s=>{
    const part=n=>bone((s<0?'R_':'L_')+n);
    return [s,part('Hip'),part('Knee'),part('Foot'),part('Toe')]
 });
 return (t,lean,turn)=>{
    pelvis.position.set(0,hipY,0);pelvis.rotation.set(0,0,0);
    for(let [s,hip,knee,foot,toe]of feet){
       const calf=small?.104+.289*cos(t*2.689+s*.8):s>0?-.139:.243;
       const ankle=.024-toe.position.y;
       const pitch=small?-1.463:-acos((hipY-ankle+foot.position.y*cos(calf))/-knee.position.y);
       hip.rotation.set(pitch,s*.12,0,'YXZ');
       knee.rotation.set(calf-pitch,0,0);
       foot.rotation.set(small?.169:-calf,s*.027,0);
       toe.rotation.set(0,0,0)
    }
    ribs.rotation.set(lean+.019*sin(t*1.823),turn*.35,.026*sin(t*.571));
    head.rotation.x=lean+.057*cos(.687*t);
    head.rotation.y=turn;
    pelvis.updateWorldMatrix(true,true)
 }
}
function folded(q){
 q.box(0,0,0,.318,.022,.21,teal,cloth);
 for(let j of [-1,1]){
    const page=q.sub(j*.073,0);
    page.box(0,.018,0,.143,.016,.192,linen,cloth);
    for(let i=0;i<7;i++)page.box(0,.027,(i-3)*.022,.111-.021*(i%2),.002,.004,i===0?green:blue,cloth)
 }
}
function bottle(q){
 q.post(0,0,0,.182,.046,0xa44c2f,porcelain,12);
 q.post(0,.023,0,.014,.049,brass,bronze,12);
 q.post(0,.178,0,.031,.042,brass,bronze,12,.035);
 q.post(0,.207,0,.052,.041,teal,49,12);
 q.post(0,.254,0,.006,.044,brass,bronze,12)
}
function flowers(q){
 for(let i=0;i<8;i++){
    const a=i*2.39,x=.073*cos(a),z=.064*sin(a);
    const y=.306+.042*sin(a*1.651);
    q.line([0,0,0],[x,y,z],.006,green,wood,4);
    ellipsoid(q.detail,x,y,z,.043,.035,i%2?0xffdc74:0xffac49,cloth,7,4)
 }
 q.post(0,.029,0,.177,.029,0xf5dec6,cloth,9,.103);
 q.post(0,.046,0,.037,.047,rose,cloth,9,.053)
}
function handbag(q){
 q.box(0,.033,0,.269,.105,.153,oak,wood);
 q.box(0,.092,.023,.273,.044,.122,0xa86a40,wood);
 q.box(0,.081,.089,.043,.043,.012,brass,bronze);
 for(let j=0;j<8;j++){
    const f=k=>[.078*cos(k*PI/8),.115+.058*sin(k*PI/8),0];
    q.line(f(j),f(j+1),.007,metal,49,6)
 }
}
function toy(q){
 q.line([0,-.023,0],[.011,.204,0],.005,oak,wood,6);
 q.line([.01,.204,0],[.01,.204,.053],.01,brass,bronze,8)
}
function windmill(q){
 for(let j=0;j<4;j++){
    const a=j*PI/2;
    const pt=(dx,dy,z)=>[dx*cos(a)-dy*sin(a),dx*sin(a)+dy*cos(a),z];
    q.detail.polygon([pt(0,0,0),pt(.109,.049,.003),pt(.054,.052,.031),pt(.006,.017,.026)],j%2?linen:rose,cloth);
    q.detail.polygon([pt(0,0,0),pt(.104,-.052,0),pt(.109,.049,.003)],j%2?0xc45b34:0xd5a453,cloth)
 }
}
function pastime(p,root,work,friend){
 const lower=knees(root),small=root.name==='Fina';
 const pose=work==='book'?folded:work==='flowers'?flowers:work==='tea'?bottle:small?toy:handbag;
 const prop=carry(p,root,'For the walk · '+work,pose);
 const vane=small?carry(p,prop,'Paper windmill',windmill):null;
 if(vane)vane.position.set(.01,.204,.006);
 const a=reachArm(root,root,-1,root.name),b=reachArm(root,root,1,root.name);
 const elbow=small?.107:.168,z=small?.246:.286;
 return t=>{
    prop.visible=p.camera.position.distanceToSquared(root.position)<22**2;
    const nod=sin(t*.833),together=.5+.5*cos(t*.51);
    const head=friend*(.293+.462*together)+.132*nod;
    lower(t,work==='book'?.259-.105*together:work==='listen'?-.087:together*.13,head);
    if(work==='book'){
       const h=.829+.045*nod;
       prop.position.set(.013,h,.361);prop.rotation.x=-.263+.044*nod;
       a(-.112,h-.013,.373,-1.346);b(.152,h-.001,.352,-1.381)
    }else if(work==='flowers'){
       prop.position.set(.067,.739,.336);prop.rotation.z=.129+.061*nod;
       a(-.143,.643,z,-1.01);b(.083,.778,.316,-1.31)
    }else if(work==='tea'){
       prop.position.set(.157,.683,.269);
       a(-elbow,.625,z,-1.104);b(.177,.792,.233,-1.291)
    }else if(small){
       vane.rotation.z=t*1.61+.61*sin(t*1.58);
       prop.position.set(-.126,.716,.251);prop.rotation.z=.104+.117*nod;
       a(-.118,.748,.248,-1.037);b(elbow,.652,z+.021*nod,-1.021)
    }else{
       prop.position.set(.006,.657,.202);
       a(-.14,.692,.21,-1.103);b(.102,.754,.211,-1.138)
    }
 }
}

export function waitingPlaces(p){
 function bench(side,v,shelter){
    const source=p.sitting.find(s=>s.id==='parvis.'+side*19.648+'.'+v);
    if(!source)throw Error('Meridian waiting bench '+side+' / '+v);
    const F=frame(source.x,source.z,-source.a);
    if(shelter){
       const kit=building(p,F,'waiting-'+side,'city',road+.052),q=part(kit);
       awning(q);
       if(side<0)threeRoofs(q);
       kit.finish(154)
    }
    return (u,name,act,person,coat,work,friend,start,end,rainOnly=false)=>{
       const f=frame(...F.at(u,.101),F.a+.146*friend);
       const group=side<0?'三座塔顶':'等车的长椅';
       const story={name,act,area:'plaza',rest:true,group:shelter?group:'',cover:shelter};
       const visible=c=>c.m>=start&&c.m<end&&(!rainOnly||putAway(c))&&(shelter||!putAway(c));
       pauseAt(p,story,f,{
          h:road+.057,person,jacket:coat,range:13,offset:17.1+u*2.6+side*1.737,
          lit:shelter?.315:.185,limit:66,visible,carryItem:(p,r)=>pastime(p,r,work,friend)
       })
    }
 }
 const west=bench(-1,138,true),east=bench(1,126.777,true);
 west(-1.339,'Jin','翻开画册','reader',0xb76229,'book',1,451,1233);
 west(1.047,'Lea','听朋友讲旧城的画展','elder',0x446677,'listen',-1,486,1201);
 east(-1.358,'Milo','晃着脚看喷泉','child',0x21808a,'listen',1,475,1196);
 east(1.191,'Avril','捧花等人','neighbour',0x993e3b,'flowers',-1,460,1267);
 bench(1,138,false)(-1.23,'Will','喝热茶看行人','elder',0x9a4846,'tea',.386,0,1440);
 west(-.579,'Sam','借屋檐等雨停','neighbour',0x5c746b,'tea',-.799,477,1267,true);
 east(-.569,'Will','坐在避雨的人中间','elder',0x9a4846,'tea',.38,0,1440,true);
 bench(-1,126.777,false)(1.108,'Sam','看小说','neighbour',0x5c746b,'book',-.277,477,1049)
}
