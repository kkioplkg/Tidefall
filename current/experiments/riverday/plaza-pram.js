// Local +Z runs from the push bar towards the child's head. The two
// back wheels share an axle. Its centre, not the carrier's chest, follows
// the path. A loaded pram must not pirouette when the walker turns.
import {road,meridian as M} from './layout.js';
import {bronze,cloth,wood,porcelain,linear} from './mesh.js';
import {ellipsoid} from '../highline/detail.js';
import {reachArm} from './reach-arm.js';
import {contact} from './visitors.js';
import {crossing,carry} from './street-acts.js';
import {putAway} from './life-clock.js';
const {sin,cos,PI,atan2,abs,hypot}=Math;
const gum=0x27242a,metal=0x344642,brass=0xd1a468,trim=0xffdaa0,apricot=0xcb6034;
const rear=.704,wheelbase=.614,radius=2.308,straight=27.6,arc=PI*radius;
const lap=(straight+arc)*2,pace=.963,initial=8.55-12*pace;

// Return unwrapped yaw and cumulative distance in metres so the wheels
// and footfalls stay in phase even on a backwards jump in photo mode.
function walk(t,buddy){
 const d=t*pace+initial-(buddy?1.818:0);
 const n=Math.floor(d/lap),s=d-n*lap,k=s>=straight+arc?1:0;
 const u=s-k*(straight+arc),r=radius-(buddy?.73:0);
 const angle=Math.max(0,u-straight)/radius;
 const dir=k?-1:1,turn=(n*2+k)*PI+angle,yaw=PI/2+turn;
 const cx=M.x+dir*(Math.min(u,straight)-straight/2+r*sin(angle));
 const cz=M.z+144.124+dir*r*cos(angle);
 const curve=u>straight;
 const off=buddy?0:rear;
 return {x:cx-off*sin(yaw),z:cz-off*cos(yaw),yaw,y:road+.057,
   distance:d+(r-radius)*turn, speed:curve?pace*hypot(r,off)/radius:pace,
   turn,curve,watch:0,look:.143*sin(.781*t)+(buddy?.272:0)}
}
function wheel(q,r){
 const ends=h=>[-h,0,0],base=h=>[h,0,0];
 q.line(ends(.027),base(.027),r,gum,49,20);
 q.line(ends(.029),base(.029),r-.022,metal,49,18);
 q.line(ends(.032),base(.032),r-.028,0xb98651,bronze,18);
 q.line(ends(.033),base(.033),r-.038,0x3f4844,49,18);
 for(let side of [-1,1])for(let j=0;j<7;j++){
    const a=j*2*PI/7;
    q.line([.036*side,0,0],[.036*side,(r-.032)*cos(a),(r-.032)*sin(a)],.006,brass,bronze,4)
 }
 q.line(ends(.046),base(.046),.033,brass,bronze,10);
 q.line(ends(.051),base(.051),.014,metal,49,8)
}
function body(q){
 const ball=(x,y,z,r,h,c,m=cloth)=>ellipsoid(q.detail,x,y,z,r,h,c,m,10,6);
 const shell=(t,y,w,d)=>[w*Math.sign(cos(t))*Math.sqrt(abs(cos(t))),y,1.034+d*Math.sign(sin(t))*Math.sqrt(abs(sin(t)))];
 // A rolled lip and a taper on the woven bassinet.
 const lower=[],lip=[];
 for(let j=0;j<24;j++){
    const a=j*PI/12;
    lower.push(shell(a,.535,.199,.362));
    lip.push(shell(a,.751,.237,.41))
 }
 q.detail.polygon(lower,0x893d2b,cloth);
 q.detail.polygon(lip.map(([x,y,z])=>[x*.896,y-.089,z+(1.034-z)*.101]),0xf6ddae,cloth);
 for(let j=0;j<lip.length;j++){
    const k=(j+1)%lip.length;
    q.detail.polygon([lower[j],lower[k],lip[k],lip[j]],linear(apricot,.96+.048*sin(j*.532)),cloth);
    q.line(lower[j],lower[k],.012,0x843822,cloth,6);
    q.line(lip[j],lip[k],.014,trim,cloth,6)
 }
 // The honey-coloured hood has seams which radiate from two pins.
 const point=(i,j)=>{
    const a=i*.188-.137,s=j/5;
    return [.238*s,.735+.409*cos(a)*(1-.324*s*s),1.012+.425*sin(a)*(1-.069*s*s)]
 };
 for(let i=0;i<9;i++){
    for(let j=-5;j<5;j++){
       const a=point(i,j),b=point(i,j+1);
       q.detail.polygon([a,b,point(i+1,j+1),point(i+1,j)],i%2?0xe99549:0xe49654,cloth);
       if(i%3===0)q.line(a,b,i?.006:.013,trim,cloth,5)
    }
    for(let k of [-1,1]){
       const pivot=[.238*k,.742,1.012];
       const a=point(i,5*k);
       q.detail.polygon([a,point(i+1,5*k),pivot],i%2?0xc9642e:0xda7731,cloth);
       if(i%3===0)q.line(a,pivot,.007,trim,cloth,6)
    }
 }
 // The passenger faces the parent; the blanket stops under the chin.
 ball(0,.772,1.188,.105,.116,0xf9e4b7);
 ball(0,.789,1.126,.086,.087,0xd39270);
 ball(0,.769,1.044,.012,.009,0xce845f);
 ball(-.041,.863,1.207,.032,.032,0xfceec9);
 for(let x of [-.034,.034]){
    q.line([x-.011,.793,1.045],[x+.011,.792,1.045],.002,0x623a32,cloth,5);
    ball(x*3.41,.764,1.048,.034,.035,0xf2d4a0)
 }
 ball(0,.662,.927,.178,.118,0x95b493);
 q.box(0,.73,.856,.342,.102,.233,0xb5ccb2,cloth);
 for(let j=-2;j<=2;j++)q.box(j*.072,.783,.834,.028,.007,.127,0xefe7c6,cloth);
 // A low parcel sling and two folding scissor struts.
 q.box(0,.27,1.022,.365,.047,.463,0x644637,cloth);
 q.box(0,.312,1.023,.357,.047,.455,0x57716b,cloth);
 for(let k of [-1,1]){
    const x=k*.19;
    q.line([x,.161,rear],[x,.551,1.317],.017,metal,49,8);
    q.line([x,.128,rear+wheelbase],[x,.559,.681],.018,metal,49,8);
    q.line([x,.161,rear],[x,.118,rear+wheelbase],.016,brass,bronze,8);
    q.line([x,.349,1.009],[x*1.23,.349,1.009],.037,brass,bronze,10);
    q.line([x,.177,rear],[x,.924,.535],.018,metal,49,8);
    q.line([x,.921,.535],[x,1.003,.404],.018,brass,bronze,8);
    q.line([x,.729,1.012],[x*1.341,.729,1.012],.043,brass,bronze,10);
    q.line([x*1.341,.729,1.012],[x*1.377,.729,1.012],.024,metal,49,10);
    q.box(x,.328,1.03,.019,.073,.461,0x65442b,wood)
 }
 for(let [z,h]of [[rear,.162],[rear+wheelbase,.124]])q.line([-.257,h,z],[.257,h,z],.019,metal,49,8);
 q.line([-.225,1.003,.404],[.225,1.003,.404],.022,0x774529,wood,10);
 for(let x of [-.217,.217])q.line([x-.009,1.003,.404],[x+.009,1.003,.404],.023,trim,porcelain,10)
}
function pram(p,root){
 carry(p,root,'Apricot · carrycot',body);
 const shadow=contact(p);
 root.add(shadow);shadow.position.set(0,.006,1.04);shadow.scale.set(1.03,1.536,1);
 const wheels=[],hands=[];
 for(const side of [-1,1]){
    for(const [front,r]of [[false,.162],[true,.124]]){
       const tyre=carry(p,root,'Apricot · '+(front?'caster':'rear')+' '+side,b=>wheel(b,r));
       const x=side*.253;
       tyre.position.set(x,r,rear+(front?wheelbase:0));
       wheels.push({tyre,r,front,x})
    }
    hands.push([side,reachArm(root,root,side,root.name)])
 }
 const head=root.getObjectByName(root.name+'_Head');
 return (t,c,o)=>{
    const near=p.camera.position.distanceToSquared(root.position)<44**2;
    head.rotation.x=.132+.129*cos(t*.71);
    for(let [side,grip]of hands)grip(.176*side,1.003,.411,-1.133);
    for(let {tyre,r,front,x}of wheels){
       const bore=radius-x,diff=front?hypot(bore,wheelbase)-radius:-x;
       const steer=o.curve&&front?atan2(wheelbase,bore):0;
       tyre.rotation.set((o.distance+diff*o.turn)/r,steer,0,'YXZ')
    }
    shadow.visible=near
 }
}
export function morningPram(p){
 const visible=c=>c.m>=467&&c.m<1196&&!putAway(c);
 const points=[[M.x-straight*.5,M.z+144.124],[M.x+straight*.5,M.z+144.124]];
 const role={area:'plaza',group:'散步到午睡'};
 crossing(p,{...role,name:'Basil',act:'推着婴儿车散步'},points,{
    pose:t=>walk(t,false),pace,jacket:0x2b6162,limit:64,lit:.214,range:17,visible,carryItem:pram
 });
 crossing(p,{...role,name:'Oona',act:'跟在车边看弟弟睡着没有'},points,{
    person:'child',pose:t=>walk(t,true),pace,jacket:0xb64735,offset:.74,limit:64,lit:.203,range:15,visible
 })
}
