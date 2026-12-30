// Window display at the foot of the flats. The original red press,
// unbound leaves and chair remain where the joiner put them.
import {frame,cloth,bronze,wood} from './mesh.js';
import {home,road} from './layout.js';
import {part,move,brass,paper,ink} from './streetkit.js';
import {reachArm} from './reach-arm.js';
import {pauseAt,carry} from './street-acts.js';
import {putAway} from './life-clock.js';
import {ease} from './weather.js';
const {PI,sin,cos}=Math;
function binding(p,root){
 const proof=carry(p,root,'Clothbound river print',q=>{
    const navy=0x1e4c57;
    q.trim(0,0,0,.304,.028,.356,paper,wood);
    for(let s of [-1,1]){
       q.trim(0,s*.016,0,.315,.007,.367,navy,cloth);
       for(let j of [-1,1]){
          q.bit(.13*j,s*.021,0,.004,.003,.318,brass,bronze);
          q.bit(0,s*.021,.158*j,.26,.003,.004,brass,bronze)
       }
       q.bit(0,s*.022,s*.036,.207,.004,.006,paper);
       for(let i=-3;i<=3;i++){
          const h=i===1?.138:.051+.024*sin(1.31*i);
          q.bit(i*.026,s*.022,s*(.023-.5*h),.021,.004,h,i%2?brass:paper,bronze)
       }
       for(let j=0;j<3;j++)q.bit(0,s*.021,s*(.069+j*.016),.149-.029*j,.003,.007,brass,bronze)
    }
    q.trim(.151,0,0,.022,.043,.368,ink,cloth);
    for(let j=0;j<4;j++)q.bit(.15,0,-.136+j*.091,.026,.047,.01,brass,bronze)
 });
 const hand=reachArm(root,root,1,root.name),other=reachArm(root,root,-1,root.name);
 const head=root.getObjectByName(root.name+'_Head');
 return t=>{
    // Lift the folio from the bench, tilt it under the light to check
    // the impression, run a finger up the spine, then lower it again.
    const f=(t%9+9)%9;
    const rise=ease(.739,2.451,f)*(1-ease(5.481,7.258,f));
    const trace=ease(2.269,4.479,f)*(1-ease(4.667,5.83,f));
    const a=-rise*(1.214+.133*sin(t*2.195));
    const x=.044+.017*rise,y=.836+.429*rise,z=.421-.063*rise;
    proof.rotation.x=a;proof.position.set(x,y,z);
    head.rotation.x=.579-.308*rise;
    head.rotation.y=.154+.057*cos(t*1.698);
    const s=trace*.219-.109;
    hand(x+.145,y-s*sin(a),z+s*cos(a),-1.213);
    other(x-.142,y+.068*sin(a),z-.068*cos(a),-1.367)
 }
}
export function atThePress(p,place){
 const room=part({p,F:frame(home.x,home.z,PI),Y:road,tag:'Willow print'});
 pauseAt(p,{area:'prints',name:'Evan',act:'对着灯检查烫金的书脊',cover:true},
    move(room.F,-.753,-1.743,-.245),{
       person:'neighbour',jacket:0x964338,h:road+.092,lit:.283,
       visible:c=>c.m>=480&&c.m<1227,offset:.592,
       range:18,limit:36,carryItem:binding
    });
 // The PRINT bay already has a visitor's chair and a red reading lamp.
 const visitor={F:move(room.F,1.52+.671,-1.811,-.512),Y:road};
 place(p,'prints','Willow proofs',visitor,'Della','挑选一册河道图',0,
    c=>c.m>=779&&c.m<1062||putAway(c)&&c.m>=584&&c.m<1179,'book',0x66373a);
 room.story(-1.118,.327,'读一读印坊的橱窗小字',(k,say)=>{
    say('「河湾图册，本周装订。旧版可以带来添页。」小字下面另写了一行，去年的渡口也还印着。',5120)
 },1.514).zone='street'
}
