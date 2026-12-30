// Willow's sheltered shopfront. All positions use Foglight's own door,
// tables and planters so an edit to the building takes this scene along.
import {wood,cloth,bronze,porcelain,plant} from './mesh.js';
import {building,part,move,ink,brass,paper} from './streetkit.js';
import {fitting,trough} from './belongings.js';
import {road} from './layout.js';
import {putAway,canvasOut} from './life-clock.js';
import {carry,pauseAt,crossing} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {ease} from './weather.js';
import {ellipsoid} from '../highline/detail.js';
const {PI,sin,cos,hypot}=Math;
const juniper=0x225855,jade=0x467d75,oxblood=0x913a2e;
const area='willow';

function tea(p,place){
 const {tables}=p.bookshop;
 const here=(i,k,...args)=>place(p,area,'Willow '+i,tables[i][k],...args);
 const first=c=>c.m>=523&&c.m<1269;
 const second=c=>c.m>=1054&&c.m<1312||putAway(c)&&c.m>=530&&c.m<1216;
 const third=c=>c.m>=625&&c.m<1316;
 // The north end is kept for passers-by. Both red parasols have rain caps.
 here(0,0,'Toni','说起今早的天气',7,first,'speaking');
 here(0,1,'Vera','听朋友说话',1,first,'listening');
 here(1,0,'Bea','给朋友翻到喜欢的那页',2,second,'book',oxblood);
 here(1,1,'Mika','看对面那本书',8,second,'thinking');
 here(2,0,'Vince','许久没和朋友坐一坐',3,third,'listening');
 here(2,1,'Simone','说起横渡河湾的打算',4,third,'speaking')
}
function foldingMenu(p){
 const F=p.bookshop.menu;
 const board=carry(p,p.scene,'Willow menu',q=>fitting(q,'stand','Tea'));
 const obstacle=p.props.at(-1);
 obstacle.a=board.rotation.y=F.a;
 let old;
 p.ticks.push(c=>{
    const pack=canvasOut(c);
    if(old!==pack){
       old=pack;
       const [x,z]=F.at(0,-.187*pack);
       board.position.set(x,road+.045,z);
       board.scale.z=1-.774*pack;
       Object.assign(obstacle,{x,z,d:.52*board.scale.z})
    }
    board.visible=p.camera.position.distanceToSquared(board.position)<54**2
 })
}
function watering(p,root){
 const can=carry(p,root,'Green watering can',q=>{
    q.post(0,-.107,0,.211,.111,jade,bronze,16,.102);
    q.post(0,.104,0,.014,.106,brass,bronze,16);
    q.post(0,.118,0,.002,.095,ink,bronze,16);
    for(let h of [-.102,-.061,.051])q.post(0,h,0,.014,.113,juniper,bronze,16);
    q.line([0,-.071,.074],[0,.184,.428],.032,jade,bronze,10,.016);
    q.line([0,.173,.413],[0,.205,.456],.026,brass,bronze,10,.05);
    q.line([0,.205,.456],[0,.203,.465],.05,ink,bronze,10);
    let A=[0,.061,-.105];
    for(let s of [-1,1]){
       const B=[0,.259,.074*s];
       q.line(A,B,.012,juniper,bronze,8);
       if(s===1)q.line(B,[0,.061,.101],.011,juniper,bronze,8);
       A=B
    }
    q.line([0,.26,-.058],[0,.26,.058],.019,0x9c6544,wood);
    q.line([0,.013,-.089],[0,.001,-.18],.013,brass,bronze,8);
    q.line([0,.001,-.18],[0,.117,-.154],.012,brass,bronze,8);
    q.line([0,.117,-.154],[0,.117,-.074],.012,brass,bronze,8)
 });
 const shower=carry(p,root,'A thin spray',q=>{
    for(let j=-2;j<=2;j++){
       const pt=f=>[j*(.011+.018*f),-f*f-.032*f,.126*f+.004*j*j];
       for(let k=0;k<5;k++)q.line(pt(k*.2),pt(k*.2+.18),.0032,0xbce0eb,porcelain,4,.0022)
    }
 });
 const hand=reachArm(root,root,-1,root.name),other=reachArm(root,root,1,root.name);
 const head=root.getObjectByName(root.name+'_Head');
 return t=>{
    const pour=ease(-.631,.45,sin(.726*t)),a=.044+.715*pour;
    const x=-.09+.102*sin(.85*t),y=.923+.092*pour,z=.312+.044*pour;
    can.position.set(x,y,z);can.rotation.x=a;
    const Y=h=>y+h*cos(a),Z=h=>z+h*sin(a);
    shower.visible=pour>.785;
    if(shower.visible){
       const tip=Y(.203)-.464*sin(a);
       shower.position.set(x,tip,Z(.203)+.464*cos(a));
       shower.scale.set(.88+.101*cos(12.3*t),tip-.547,.934+.086*sin(11.7*t))
    }
    head.rotation.x=.316+.238*pour;
    head.rotation.y=.112*sin(.81*t);
    hand(x,Y(.26),Z(.26),-1.096);
    other(x+.022,Y(.061)+.162*sin(a),Z(.061)-.162*cos(a),-1.31)
 }
}
function flowers(p){
 const W=p.bookshop.terrace;
 const set=building(p,W,'Willow herbs','old');
 const box=part(set,6.701,.417);
 trough(box,1.49,0x965134);
 for(let i=-2;i<=2;i++){
    const col=[0xc83833,0xf7ddd0,0xd6465d,0xfc9f7d,0x9e3345][i+2];
    for(let j=0;j<4;j++){
       const a=1.53*j+i*.559;
       const x=.298*i+.102*cos(a),z=.103*sin(a),y=.824+.063*sin(j*1.846+i);
       box.line([.298*i,.512,0],[x,y,z],.006,0x507937,plant,5,.004,box.tiny);
       for(let k=0;k<5;k++){
          const l=1.257*k+a;
          ellipsoid(box.tiny,...box.pt(x+.021*sin(l),y+.017*cos(l),z+.007*cos(l)),.017,.015,col,cloth,6,4)
       }
       ellipsoid(box.tiny,...box.pt(x,y,z+.019),.009,.01,0xffd875,cloth,6,4)
    }
 }
 set.finish(57);
 pauseAt(p,{name:'Alva',area,act:'替书店浇花',cover:true},
    move(W,6.733,1.277,PI),{person:'reader',jacket:0x607c68,
       visible:c=>c.m>=480&&c.m<1050&&!putAway(c),
       offset:-.91,range:19,limit:48,carryItem:watering})
}
function aReturn(p){
 const D=p.bookshop.drop;
 // Match crossing's ease-in/ease-out leg. At the slot, turn the book square
 // to the building, release it and return empty-handed to the porch.
 const back=D.at(.79,2.425),slot=D.at(.267,.719),pace=.747,wait=7.21;
 const leg=hypot(back[0]-slot[0],back[1]-slot[1])/pace+1.5;
 const period=2*(leg+wait);
 crossing(p,{name:'Pip',area,act:'踮起脚还书',cover:true},[back,slot],{
    person:'child',jacket:0xb66b33,turn:0,pace,wait,range:16,limit:54,
    offset:leg+2.341-12,h:road+.045,
    visible:c=>c.m>=474&&c.m<1248,
    carryItem(p,root){
       carry(p,root,'A book bag',q=>{
          const leather=0x754532,blue=0x284558;
          q.trim(.008,.802,-.102,.282,.298,.118,blue,cloth);
          q.trim(.008,.802,-.164,.264,.276,.022,leather,cloth);
          q.trim(.008,.866,-.179,.291,.112,.021,blue,cloth);
          for(let s of [-1,1]){
             const x=.008+s*.084;
             q.trim(x,.778,-.191,.029,.113,.011,leather,cloth);
             q.bit(x,.749,-.199,.037,.024,.007,brass,bronze);
             const top=[x,1.096,-.013];
             q.line([x,.938,-.097],top,.018,blue,cloth,6);
             q.line(top,[x,.934,.096],.017,blue,cloth,6);
             q.line([x,.934,.096],[.127*s,.758,-.085],.013,blue,cloth,6)
          }
       });
       const book=carry(p,root,'Pocket book',q=>{
          q.trim(0,0,0,.203,.024,.236,paper,wood);
          for(let s of [-1,1])q.trim(0,s*.015,0,.214,.005,.244,oxblood,cloth);
          q.trim(.104,0,0,.008,.036,.247,oxblood,cloth);
          q.bit(.003,.018,.029,.12,.002,.086,0xdcb05f,cloth);
          for(let i=0;i<2;i++)q.bit(.01,.018,-.045-i*.015,.102-i*.031,.002,.006,paper,cloth)
       });
       const l=reachArm(root,root,1,root.name),r=reachArm(root,root,-1,root.name);
       const head=root.getObjectByName(root.name+'_Head');
       return (t,c,o)=>{
          const f=(t%period+period)%period-leg;
          const fetched=f>period-leg-2.721;
          const lift=fetched?ease(period-leg-2.56,period-leg-.369,f):1;
          const offer=fetched?0:ease(.192,1.68,f),drop=fetched?0:ease(1.87,2.984,f);
          book.visible=drop<.976&&lift>.014;
          if(drop===1||lift===0)return;
          const a=D.a+PI-o.yaw;
          const b=D.at(0,.46-.37*drop),u=b[0]-o.x,v=b[1]-o.z;
          const x=(u*cos(o.yaw)-v*sin(o.yaw))*offer-.084*(1-lift);
          const y=.976-.146*offer-.268*(1-lift);
          const z=.279+(u*sin(o.yaw)+v*cos(o.yaw)-.279)*offer;
          const turn=Math.atan2(sin(a),cos(a))*offer;
          book.scale.setScalar(ease(.0,.47,lift));
          book.position.set(x,y,z);book.rotation.set(-.324*(1-offer),turn,0,'YXZ');
          head.rotation.set(.322+.229*offer,-.067+.236*offer,.042,'YXZ');
          l(x+.101*cos(turn),y-.009,z-.101*sin(turn)-.062-drop*.223,-1.313);
          r(x-.101*cos(turn),y-.009,z+.101*sin(turn)-.062-drop*.223,-1.313)
       }
    }
 })
}
export function underPorch(p,place){
 tea(p,place);foldingMenu(p);flowers(p);aReturn(p);
 const W=p.bookshop.terrace;
 crossing(p,{name:'Dory',area,act:'合上书沿河回家'},
    [W.at(1.533,5.917),W.at(19.354,5.917)],{
       person:'reader',offset:2.285,pace:1.251,turn:.093,
       visible:c=>(c.m<109||c.m>=390&&c.m<510||c.m>=1053)&&!putAway(c)
    })
}
