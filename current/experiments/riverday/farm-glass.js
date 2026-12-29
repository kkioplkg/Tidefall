import {wood,cloth,plant,bronze,rng} from './mesh.js';
import {paper,ink,brass,oak,neighbour} from './streetkit.js';
import {berry,tomato,pear,leaf,fruit,rosette,crate,rinseCan,pearMark,linen,frameGreen as green} from './tender.js';
const {PI,sin,cos,floor}=Math;
const timber=0xbd8e5d,brick=0xc86b41,wire=0x5e6956;
export const schoolAt=-9.96,dispatchAt=-24.662;

// A double row of tomato trusses. Small leaves and the flower ends
// stay in the near batch, ties and running wires read down the aisle.
function vine(q,x,y,z,R){
 const h=.694+R()*.559,r=R()-.5;
 q.line([x,y,z],[x+r*.154,y+h,z+.127],.015,0x4e672d,plant,5,.009);
 q.line([x+r*.155,y+h-.16,z+.11],[x,2.374,z],.0059,wire,cloth,4);
 for(let i=0;i<7;i++){
    const u=x+.022*r*i,v=z+.015*i,Y=y+.09+i*(h-.16)/7,a=i*2.4+z*6.587;
    leaf(q,u,Y,v,a,.26+.156*R(),.081,.139+R()*.085,i%2?0x566e24:0x79933b);
    leaf(q,u,Y+.04,v,a+1.731,.18+.15*R(),.067,-.036,0x4e7127);
    if(i%3!==1)continue;
    const b=u+.119*cos(a),d=v+.114*sin(a);
    for(let j=0;j<3;j++)fruit(q,b+.068*sin(a+j*2.09),Y+.045-j*.058,d+.069*cos(a+j*2.09),
       .045+.026*R(),i===4&&j===0?0x9ea441:R()>.761?0xe06633:tomato,6,q.tiny,true)
 }
}
function leaves(q,x,y,z,R,kind){
 const r=.212+R()*.081;
 if(kind===1){
    rosette(q,x,y,z,r,6.29*R(),9);
    for(let j=0;j<3;j++){
       const u=x+(.131+.082*R())*(x>0?1:-1),v=z-.119+.115*j,Y=y+.034*R();
       fruit(q,u,Y,v,.031+.016*R(),berry,6,q.tiny,true);
       if(j===1){
          q.post(x,y+.073,z,.149,.005,0x446135,plant,4,.004,q.tiny);
          for(let i=0;i<5;i++)leaf(q,x,y+.224,z,i*1.2566,.037,.013,.003,0xfff7ea)
       }
    }
 }else if(kind===2){
    for(let i=0;i<3;i++)rosette(q,x+.067*cos(i*2),y+.038*i,z+.076*sin(i*2),r,.75+i*1.526,8)
 }else{
    q.post(x,y,z,.107,.075,brick,wood,6,.107,q.tiny);
    q.post(x,y+.093,z,.027,.119,brick,wood,6,.11,q.tiny);
    for(let i=0;i<9;i++)leaf(q,x,y+.121,z,i*2.41,r*.531,.019,.132+.213*R(),0x82984b)
 }
}
const cards=['TOMATO','STRAWBERRY','BASIL','CHIVES','SCHOOL   BED'];
function bed(aisle,s,z,k,id){
 // Local +z faces into the aisle. Leave 1.24 clear between the boards.
 const a=aisle.sub(s*1.241,z,-s*PI/2),R=rng(771351+id);
 const width=3.346,depth=1.234,Y=.886;
 a.box(0,.626,0,width,.421,depth,0xaa7648,wood);
 a.trim(0,Y-.074,0,width-.071,.067,depth-.07,0x54412c,62);
 a.stop(0,0,width,depth,'种植床');
 for(let u of [-1,1]){
    for(let v of [-1,1]){
       a.trim(u*1.52,.315,v*.503,.131,.631,.132,green,wood);
       a.trim(u*1.54,.613,v*.619,.082,.427,.047,wire,49);
       for(let h of [.49,.737])a.bit(u*1.54,h,v*.645,.044,.039,.019,brass,bronze)
    }
    a.trim(u*(width/2-.023),.847,0,.047,.081,depth,timber,wood);
    a.trim(0,.845,u*.591,width,.085,.052,timber,wood);
    a.trim(0,.604,u*.619,width,.022,.011,0x583a2b,wood);
    a.line([-1.539,.853,u*.288],[1.539,.853,u*.288],.014,ink,49,5);
    if(k===0)a.line([-1.592,2.386,u*.271],[1.592,2.386,u*.271],.018,green,49,5)
 }
 if(k!==4)for(let i=0;i<7;i++)for(let v of [-1,1]){
    const x=(i-3)*.448+.063*R(),Z=v*(.25+R()*.116);
    if(k===0)vine(a,x,.841,Z,R);
    else leaves(a,x,.841,Z,R,k)
 }
 if(k===4){
    for(let i=-5;i<=5;i++)a.bit(i*.273,.844,0,.148,.011,1.079,0x6c5237,62);
    // Short shovel, red handle and a cord for the first marked row.
    a.bit(.654,.871,.193,.186,.028,.267,0x898989,49,-.413);
    a.line([.658,.871,.148],[.801,.877,-.163],.03,0x974e36,wood,7);
    a.line([-.831,.878,.211],[-.88,1.394,.219],.042,oak,wood,5);
    a.trim(-.879,1.367,.209,1.101,.501,.044,green,wood);
    a.type(-.87,1.381,.239,'FOR SCHOOL',.123,.944,{font:'narrow',color:paper});
    a.type(-.87,1.219,.239,'FRIDAYS',.087,.668,{font:'narrow',color:0xe5bf73});
    a.story(-.826,.683,'读一读空床的木牌',(k,say)=>{
       k.schoolBed=true;
       say('留给西岸小学。下面歪歪扭扭补了一行，“周五再种。小葱不算，去年种过了。”',6100)
    },1.721).zone='packing'
 }else if(k===0||id===1){
    a.story(.29,.679,k===0?'看看吊番茄的细绳':'翻看草莓的品种卡',(_,say)=>{
       say(k===0?'每根棉绳的结打在不同的高度。最早熟的几串上，有人用红线做了记号。':'“雾铃”。尝起来有点酸，旧岸的孩子们喜欢拿它熬果酱。',5100)
    },1.614).zone='packing'
 }
 a.trim(0,.656,.641,1.104,.208,.036,0xe6d5ae,wood);
 a.type(0,.599,.667,cards[k],.106,.985,{color:ink,font:'narrow',g:a.tiny});
 return {kind:cards[k],side:s,...a.F}
}

// Boxes for the next tide. The small zinc weights and receipts are
// found at the same end as the leaving van. Anyone can read the list.
function station(q){
 const a=q.sub(-1.462,dispatchAt,PI/2),b=a.sub(0,0,0,.914);
 a.stop(0,0,5.29,1.336,'装箱台');
 a.box(0,.858,0,5.23,.112,1.328,timber,wood);
 for(let k of [-2.39,0,2.39])for(let v of [-.543,.543])a.trim(k,.412,v,.098,.823,.098,green,49);
 a.trim(0,.252,0,5.09,.084,1.15,0x866039,wood);
 a.trim(0,1.337,-.652,5.23,.767,.077,0x6f4b34,wood);
 for(let j=-2;j<=2;j++)a.trim(j*1.22,1.531,-.81,.097,1.391,.109,oak,wood);
 a.trim(0,2.017,-.643,5.262,.284,.081,green,wood);
 a.type(0,1.928,-.591,'FIRST   DELIVERY    /    05  18',.154,3.177,{color:paper,font:'narrow'});
 for(let i=0;i<3;i++){
    const tag=['BRIO','MARGOT','OLD QUAY'][i],x=(i-1)*1.423;
    a.trim(x,1.551,-.596,1.267,.279,.036,linen,wood);
    a.type(x,1.484,-.568,tag,.137,1.16,{color:ink,font:'narrow'});
    crate(b.sub(x+.084,.211,.06-.074*i),tag,[pear,tomato,berry][i],1.18);
    for(let j=0;j<2;j++)crate(a.sub(x-.1,.316,-.028*j,.299+.267*j),tag)
 }
 b.post(-2.111,0,.198,.187,.165,green,49,9,.122);
 b.post(-2.111,.18,.198,.031,.18,brass,bronze,12,.228);
 fruit(b,-2.11,.26,.2,.057,pear,7,b.tiny,true);
 a.story(-1.377,.665,'翻看装箱台的送货单',(k,say)=>{
    k.farmWaybill=true;
    say(k.brio?'那只歪脖子梨！跟旧港面包亭的黄油箱上画的一模一样。':'清晨 05:18 从谷仓发车，第一站是旧港桥边的 BRIO。黄油旁边再放一筐梨。',6250)
 },1.742).zone='packing';
 a.story(1.383,.665,'看看筐底压着的画',(k,say)=>{
    k.farmSketch=true;
    say('有人把一只歪梨画成了飞船。画纸背面写着，“今年也给我留几只长得怪的吧。”',6100)
 },1.667).zone='packing';
 b.bit(1.987,.004,.361,.432,.007,.322,0xf7edcf,cloth);
 // Ink laid onto the worktop, flat in the local XZ plane.
 const paperFace={pt:(x,y,z)=>b.pt(x,.01+z,.7-y),detail:b.tiny};
 pearMark(paperFace,1.973,.338,.001,.168,0x87512c,b.tiny);
 b.bit(2.19,.014,.373,.017,.015,.282,0xc97824,wood,.126);
 rinseCan(a.sub(2.226,-.133,0,.918))
}

export function packingHouse(q){
 const plan=q.p.farm;
 plan.beds=[];
 for(let s of [1,-1]){
    const kinds=s>0?[0,2,4,1,0,2,1]:[1,3,2,0,1];
    for(let [i,k] of kinds.entries()){
       const z=schoolAt+(2-i)*3.51;
       // Leave a gap at both thresholds.
       plan.beds.push(bed(q,s,z,k,i*2+(s<0?1:0)))
    }
    for(let j=0;j<7;j++){
       const z=-3.72-j*3.642;
       const t=q.sub(s*3.46,z,-s*PI*.5);
       t.trim(0,.773,0,3.354,.109,.731,green,wood);
       for(let k of [-1.516,1.516])t.trim(k,.367,0,.087,.753,.433,oak,wood);
       t.stop(0,0,3.368,.764,'苗床');
       for(let k=-3;k<=3;k++){
          const x=k*.442;
          t.post(x,.826,0,.289,.101,0xa55a35,wood,8,.158);
          t.post(x,1.098,0,.017,.144,0x644025,wood,8);
          t.post(x,1.073,0,.047,.173,brick,wood,10);
          rosette(t,x,1.118,0,.296,3.137*k+j,6,t.detail)
       }
    }
 }
 station(q);
 const R=rng(20215408);
 for(let j=0;j<16;j++){
    // Suspended pots leave the centre clear for hands and faces.
    const s=j%2?1:-1,t=q.sub(s*2.818,-1.439-3.727*floor(j*.5));
    for(let i of [-1,1])t.line([.19*i,2.079,0],[0,2.999,0],.009,wire,cloth,4);
    t.post(0,1.904,0,.27,.144,j%3?brick:0x78875a,wood,9,.252);
    rosette(t,0,2.143,0,.468,R()*4.1,12);
    for(let d=0;d<6;d++)leaf(t,0,2.18,0,1.0472*d,.331,.052,-.354,0x71a14b)
 }
 // Keep the growers on the service side. The central path always remains open.
 for(let [s,z,role,offset] of [[-1,-6.26,'reader',.26],[1,-17.78,'elder',3.79],[-1,-24.599,'neighbour',5.159]]){
    neighbour(q,s*2.534,z,-s*PI*.5,role,{hours:role==='neighbour'?[4.75,9]:[7,17.5],shelter:true,offset,focus:.16,fill:1.139})
 }
}
