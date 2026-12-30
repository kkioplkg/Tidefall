// At AEROMAIL, the thin brass slot is a real point on the cabinet.
// A postcard slides through it, is turned over and put in the satchel.
// Use the same drawing for the reverse and for the card in the waiters' hands.
import {cloth,wood,bronze} from './mesh.js';
import {pauseAt,carry} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {eastHours} from './east-plan.js';
import {within,ink,paper,brass} from './streetkit.js';
import {ease,lerp} from './weather.js';
import {aerogram} from './east-visitors.js';
const {PI,sin,cos}=Math;
const copper=0x985433;
const bagX=.186,bagY=1.028,bagZ=.127;

function satchel(q){
 q.box(0,-.109,0,.304,.204,.064,copper,wood);
 for(const side of [-1,1]){
    q.box(side*.144,-.106,.063,.018,.214,.084,0x703b2c,wood);
    q.box(side*.106,-.094,.097,.028,.204,.012,0xbc7943,wood);
    q.box(side*.106,-.08,.107,.031,.021,.008,brass,bronze)
 }
 q.box(0,-.114,.086,.304,.184,.021,copper,wood);
 q.box(0,-.211,.044,.293,.017,.125,ink,wood);
 q.box(0,-.036,.101,.279,.047,.012,0x773c25,wood);
 // Sew the shoulder strap to both gussets. Its back edge disappears
 // behind the jacket, not into the surface of the brass cabinet.
 const leather=0x61392b;
 const strap=[[-.139,-.044,.042],[-.192,.156,.074],[-.316,.422,.013],
    [-.33,.488,-.061],[-.332,.489,-.154],[-.317,.433,-.193],
    [-.067,.151,-.221],[.086,.024,-.163],[.132,-.03,.028]];
 for(let i=1;i<strap.length;i++)q.line(strap[i-1],strap[i],.015,leather,wood,5);
 for(let s of [-1,1])q.line([s*.138,-.041,.023],[s*.138,-.041,.071],.019,brass,bronze,8)
}
function collect(p,root,slotY){
 const letter=carry(p,root,'Airmail · one blue stamp',aerogram);
 const bag=carry(p,root,'Airmail · satchel',satchel);
 const rib=root.getObjectByName(root.name+'_Ribs');
 const head=root.getObjectByName(root.name+'_Head');
 const left=reachArm(root,root,1,root.name),right=reachArm(root,root,-1,root.name);
 return t=>{
    const f=(t%31.5+31.5)%31.5;
    const arrive=ease(.27,2.171,f),pull=ease(2.355,3.73,f),together=ease(3.297,4.43,f);
    const scan=together*(1-ease(19.73,21.94,f));
    const lift=ease(19.966,21.853,f),stow=ease(22.183,23.759,f);
    const out=arrive-stow;
    // The card runs on its thin edge through the horizontal opening.
    const x=lerp(.167-.147*pull,bagX,lift);
    const y=lerp(slotY-pull*.291+.029*sin(.872*t)*scan,bagY+.142,lift)-.255*stow;
    const z=lerp(.618-.159*ease(1.789,2.963,f)-.113*pull+.021*sin(1.1*t)*scan,bagZ+.061,lift);
    bag.position.set(bagX,bagY,bagZ);
    letter.visible=f>=1.791&&f<23.72;
    letter.position.set(x,y,z);
    letter.rotation.set(-.581*scan-1.56*lift,.118*sin(t*.616)*scan,0);
    rib.rotation.x=.021+.093*out;
    rib.rotation.y=-.071*out+.137*scan;
    head.rotation.x=.092+.036*out+.382*scan+.512*(lift-stow);
    head.rotation.y=.11*sin(.916*t)*scan;
    rib.updateWorldMatrix(true,true);
    const side=.193+.019*sin(2*t);
    const release=ease(23.016,24.782,f),hold=arrive-release;
    left(lerp(side,x+.071*pull,hold),lerp(.945,y-.018+.077*stow,hold),lerp(.236,z-.042*(1-pull),hold),-1.577+.357*scan);
    right(lerp(-.219,x-.087,scan),lerp(.92,y,scan),lerp(.071,z,scan),-.503-.693*scan)
 }
}
export function airmail(q,slot,y){
 flightCard(q);
 // Slot 4 / row 2. Root-local +Z points at the opening.
 const F=q.sub(slot+.167,-2.676,PI).F;
 pauseAt(q.p,{area:'east',name:'Henri',act:'取出航邮卡片，读完放进挎包',cover:true},F,{
    person:'reader',h:q.Y+.011,offset:22.147,range:14,limit:34,jacket:0x37577b,
    lit:.258,visible:c=>within(c.m,eastHours),carryItem:(p,r)=>collect(p,r,y-.011)
 })
}

// A pressed flower beside the last dispatch time anchors the instructions
// on the wall at arm's height. Nothing is added in the public aisle.
function flightCard(q){
 const a=q.sub(2.992,-2.011,-PI/2,1.633);
 const {trim:B,line}=a;
 B(0,0,0,1.256,1.551,.064,ink,wood);
 B(0,0,.039,1.192,1.483,.036,brass,bronze);
 B(0,0,.064,1.138,1.429,.014,paper,cloth);
 B(0,.544,.081,1.08,.246,.019,ink,49);
 a.type(0,.499,.099,'NIGHT  MAIL',.093,1.006,{color:paper});
 const mark=(x,y,u,v,c,r=.007)=>line([x,y,.086],[u,v,.086],r,c,cloth,4);
 // The parent planet and a line through low orbit.
 for(let i=0;i<22;i++){
    const arc=j=>[.066+.352*cos((j+2.1)*PI/24),-.066+.352*sin((j+2.1)*PI/24)];
    mark(...arc(i),...arc(i+1),0x467477)
 }
 mark(-.393,-.017,.235,.233,copper);
 mark(.235,.233,.133,.246,copper);
 mark(.235,.233,.159,.155,copper);
 B(0,-.106,.084,.99,.02,.014,ink,wood);
 a.type(-.113,-.347,.095,'22    08',.136,.644,{color:ink});
 for(let y of [-.313,-.259])B(-.113,y,.098,.021,.023,.013,ink,wood);
 a.type(-.113,-.543,.095,'OUTBOUND',.072,.662,{color:ink});
 mark(.408,-.631,.32,-.37,0x436249);
 for(let j=0;j<7;j++){
    const t=j*2*PI/7;
    mark(.32,-.37,.32+.079*cos(t),-.37+.073*sin(t),j%2?copper:0xd68834,.017)
 }
 a.light(0,.612,.769,1.491,2.317,0xffd49e,[0,24],true)
}
export function notices(q){
 const F=q.sub(.986,-2.676,PI+.078).F;
 pauseAt(q.p,{area:'east',name:'Maia',act:'在湖边的照明公示上找自家门牌',cover:true},F,{
    person:'neighbour',offset:8.437,h:q.Y+.009,range:14,limit:32,lit:.222,jacket:0x9a4833,
    visible:c=>c.m>=516&&c.m<1186,
    carryItem:(p,r)=>{
       const right=reachArm(r,r,-1,r.name),left=reachArm(r,r,1,r.name);
       const note=carry(p,r,'Walk to the lake',a=>{
          a.box(0,0,0,.16,.012,.199,paper,cloth);
          a.box(0,.008,.017,.117,.005,.12,0x536d77,cloth);
          a.line([-.046,.014,-.052],[.044,.014,.086],.006,0xdda95f,cloth,5)
       });
       const upper=r.getObjectByName(r.name+'_Ribs'),head=r.getObjectByName(r.name+'_Head');
       return t=>{
          const f=ease(-.637,.576,sin(t*.699));
          const x=-.296+.084*sin(t*1.931);
          upper.rotation.x=.098+.118*f;head.rotation.x=.496-.428*f;
          head.rotation.y=.194-.349*f;
          upper.updateWorldMatrix(true,true);
          const y=1.223-.136*f;
          note.position.set(.193,y,.364);note.rotation.x=-.684;
          left(.206,y-.021,.361,-1.462);
          right(x,1.094+f*(.313+.058*cos(1.228*t)),.149+.385*f,-.872-.843*f)
       }
    }
 })
}
