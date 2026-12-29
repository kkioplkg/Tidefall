import {FORUM as Y,frame,axis} from './observatory-layout.js';
import {STEEL,BRASS,WOOD,MARBLE,LINEN,GRILLE,PRINT,navy,ink,bronze,brass,black,alloy,indigo,carbon,honey,pearl,ice,jade,wood,ruby,sides,point,TAU} from './observatory-material.js';
import {bench,cup,fern} from './observatory-objects.js';
import {label} from './civic-room.js';
import {register} from './timecards.js';

const {sin,cos,PI}=Math;
const oak=0x6b3831,teal=0x286069,paper=0xf1ce96,printing=0x315261;
const spine=[0x885037,0x364361,0x926447,0x913e36,0x427881,0x3e596d,0x954949,0x846333,0x336455];
const style=(x,z,angle=0)=>frame([x,z],[cos(angle),-sin(angle)]);
function easel(o,f,H=Y){
 const p=(u,h,s)=>point(f.at(u,s),H+h);
 const b=(u,h,s,w,d,t,c,m=WOOD,l=0)=>o.box(...p(u,h,s),w,d,t,c,l,m,f.angle);
 return {p,b}
}
// Original rail from the pump house. Broken edges are inset V cuts
// in a bronze strip, not a loop of uniform trim along the lintel.
function jamb(o){
 const f=style(-188.136,-546.467,PI/2),{p,b}=easel(o,f);
 b(0,1.363,0,.303,2.668,.112,oak);
 b(0,1.378,.059,.252,1.811,.035,bronze,BRASS);
 for(let s of sides){
   b(s*.11,1.378,.082,.017,1.802,.013,brass,BRASS,.088);
   for(let k=0;k<4;k++)o.post(p(s*.084,.528+k*.573,.082),p(s*.084,.528+k*.573,.094),.008,brass,.113,BRASS,.008,7)
 }
 for(let j=0;j<47;j++){
   const w=.094+.017*cos(j*7)+(j%5===4?.051:0),h=.647+j*.0288,u=.018*sin(j*4.33);
   const a=p(u-w*.5,h,.079),b=p(u+w*.5,h+.006*sin(j),.079);
   o.post(a,b,.0046,black,0,STEEL,.006,4);
   a[1]-=.006;b[1]-=.006;o.post(a,b,.0027,honey,.28,BRASS,.0025,4)
 }
 o.sign(f.at(-.094,.083),f.at(.094,.083),Y+2.115,.199,'level47',.597,PRINT);
 label(o,style(-188.197,-545.926,PI/2),'passage',Y+1.58,.679,.185,.098,.926);
 // A polished latch and a strike plate are within reach on this side.
 for(let j of [-1,1])o.post(p(.127,1.229+.246*j,-.06),p(.242,1.229+.246*j,.032),.021,brass,.023,BRASS,.014,8);
 o.post(p(.242,.981,.032),p(.242,1.477,.032),.023,brass,.064,BRASS,.023,12)
}

function stacks(o,hall){
 const f=style(-193.772,-540.978,PI/2),{b,p}=easel(o,f);
 const w=7.544;
 hall.rect(f,0,.031,w,.687);
 // Each bay has ledgers bound in different colours and its own drawer bin.
 b(0,1.98,-.266,w,3.92,.157,carbon,GRILLE);b(0,.129,0,w+.033,.256,.754,navy,MARBLE);
 b(0,.178,.368,w-.043,.062,.094,brass,BRASS,.077);
 for(let k=0;k<=8;k++){
    const x=(k-4)*.934;
    b(x,2.164,.027,.064,3.917,.553,oak);b(x,2.164,.312,.027,3.918,.036,bronze,BRASS);
    if(!k||k===8)continue;
    for(const y of [.366,.773,1.774,2.869,3.589])b(x,y,.326,.071,.041,.094,brass,BRASS,.148)
 }
 for(const h of [1.127,1.641,2.126,2.613,3.091,3.591,4.067]){
   b(0,h,.041,w,.055,.546,wood);b(0,h,.324,w,.022,.021,brass,BRASS,.11);
   if(h===4.067||h===2.126||h===1.127)b(0,h-.041,.302,w-.089,.021,.046,pearl,STEEL,.853)
 }
 for(let j=0;j<8;j++){
   const x=(j-3.5)*.934;
   for(let a=0;a<3;a++)for(let s of sides){
     const u=x+.213*s,h=.405+.271*a;
     b(u,h,.069,.399,.244,.503,(a+j)%2?oak:wood);
     b(u,h+.014,.332,.232,.103,.02,brass,BRASS,.042);
     b(u,h+.014,.346,.184,.058,.013,paper,LINEN);
     b(u,h+.021,.356,.115,.012,.007,ink);
     b(u,h-.056,.375,.184,.023,.061,bronze,BRASS)
   }
   for(let a=0;a<5;a++){
     const h=1.158+.487*a;
     for(let i=0;i<9;i++){
       const k=(j*7+a*3)*9+i,u=x+.0912*(i-4);
       if(k%29<3)continue;
       const t=.335+.073*sin(k*4.619);
       b(u,h+t/2,.112,.083,t,.28,spine[(k*29+j)%9],LINEN);
       if(k%3===1)b(u,h+t*.69,.257,.061,.05,.009,paper,LINEN);
       b(u,h+t*.264,.255,.076,.015,.011,k%4?brass:ice,BRASS,.117)
     }
   }
   const h=3.856;
   b(x,h,.034,.811,.388,.316,j%2?teal:printing,LINEN);
   o.sign(f.at(x-.111,.201),f.at(x+.111,.201),Y+h,.215,'volume'+j,.71,PRINT);
   for(let s of sides)b(x+.28*s,h,.197,.027,.356,.024,brass,BRASS);
   o.shade(...f.at(x,.298),.632,.817);
 }
 label(o,f,'registry',Y+4.601,4.948,1.102,.14,.97);
 b(0,5.237,.16,6.258,.083,.423,bronze,BRASS);
 for(let j=-2;j<=2;j++){
   const x=j*1.462;
   o.post(p(x,5.19,.128),p(x,5.406,1.352),.021,brass,.014,BRASS,.023,6);
   o.post(p(x,5.434,1.322),p(x,5.258,1.195),.073,bronze,.015,BRASS,.157,12);
   o.post(p(x,5.259,1.195),p(x,5.226,1.174),.132,pearl,1.371,STEEL,.131,12);
 }
}
// The die closes on a blank ticket. The carriage slides out once the
// impression is complete, and retracts before the next copy is issued.
function machine(o,work,hall,book){
 const f=style(-191.485,-544.346),{p,b}=easel(o,f);
 const x=f.x,z=f.z;
 hall.rect(f,0,-.098,3.96,1.328);
 b(0,.414,-.098,3.791,.796,1.087,oak);
 b(0,.848,-.098,3.917,.103,1.234,indigo,MARBLE);
 b(0,.795,.496,3.772,.018,.026,honey,BRASS,.897);
 b(0,.061,.32,3.694,.084,.411,carbon);
 for(let i=-2;i<=2;i++){
   const u=i*.714;
   b(u,.457,.467,.675,.602,.036,wood);b(u,.447,.487,.587,.493,.021,teal,LINEN);
   for(let j of sides)b(u+.255*j,.457,.501,.021,.527,.025,brass,BRASS);
   b(u,.566,.516,.151,.028,.084,brass,BRASS)
 }
 for(let s of sides){
    const u=s*.831;
    b(u,1.24,-.191,.234,.646,.252,printing,STEEL);
    b(u,1.581,-.187,.323,.103,.371,brass,BRASS,.115);
    o.post(p(u,1.612,-.19),p(u,2.224,-.19),.078,alloy,.085,BRASS,.078,16);
    for(let k=0;k<4;k++)o.hoop(...p(u,2.026+k*.054,-.19),.091,.014,brass,.062,BRASS,undefined,18);
    b(u,.938,-.103,.394,.08,.706,black,STEEL);
 }
 b(0,2.299,-.19,2.061,.197,.362,teal,STEEL);
 b(0,2.181,-.173,1.944,.039,.355,bronze,BRASS);
 b(0,2.146,-.025,1.17,.041,.059,pearl,STEEL,1.04);
 b(0,1.017,-.047,1.431,.174,.848,black,STEEL);
 b(0,1.105,-.047,1.392,.027,.809,brass,BRASS);
 b(0,1.128,-.061,1.314,.029,.746,carbon,STEEL);
 b(0,.958,.445,1.138,.058,.036,brass,BRASS,.124);
 label(o,f,'repair',Y+2.467,2.331,.579,.08,.945);
 // Drive wheel and chain shaft.
 const a=p(1.194,1.719,-.172);
 o.post(p(.77,1.719,-.172),a,.08,bronze,.14,BRASS,.115,16);
 const wheel=work.craft('7B · Flywheel',Y,47);
 for(let j=0;j<9;j++){
   const v=j*TAU/9;
   wheel.post([0,0,0],[0,.431*sin(v),.431*cos(v)],.018,brass,0,BRASS,.032,6)
 }
 for(let r of [.425,.485])wheel.hoop(0,0,0,r,.034,brass,.12,BRASS,[0,PI/2,0],40);
 wheel.post([0,0,.39],[.192,0,.39],.027,wood,.056,WOOD,.054,9);
 wheel.group.position.set(...a);wheel.finish();
 const ram=work.craft('7B · Iron platen',Y,47);
 ram.post(p(0,1.898,-.142),p(0,2.419,-.142),.15,brass,.041,BRASS,.15,13);
 for(let j=0;j<4;j++)ram.drum(...p(0,1.918+j*.074,-.142),.185,.03,bronze,0,BRASS,16);
 for(const [h,w,d,t,col] of [[1.846,.52,.184,.461,printing],[1.698,1.291,.137,.686,teal],[1.601,1.174,.054,.677,brass],[1.555,1.02,.028,.609,carbon]]){
   ram.box(...p(0,h,-.061),w,d,t,col,.047,BRASS)
 }
 ram.finish();
 const blank=work.craft('7B · Blank card',Y,47);
 blank.box(...p(0,1.146,-.044),.941,.009,.565,paper,.037,LINEN);blank.finish();
 const copy=Array.from({length:3},(_,i)=>{
   const c=work.craft('7B · Ticket '+i,Y,46);
   c.box(...p(0,1.148,-.044),.941,.011,.565,paper,.037,LINEN);
   c.quad(p(-.468,1.156,.237),p(.468,1.156,.237),p(.468,1.156,-.325),p(-.468,1.156,-.325),ink,.294,PRINT,c.uniforms.atlas.value.userData.tiles['copy'+i]);
   c.finish();return c.group
 });
 for(let s of sides){
   for(let j=0;j<16;j++)o.box(...p(s*1.557+.016*sin(j*2),.904+.012*j,-.151),.476,.011,.296,j%6?paper:spine[j%9],.017,LINEN,.13*sin(j*2.77));
 }
 // Unfiled slips and an inkwell left by the last operator.
 o.drum(...p(-1.18,.949,.301),.102,.096,bronze,0,BRASS,12);
 o.drum(...p(-1.18,1.003,.301),.093,.029,navy,0,STEEL,12,.069);
 for(let j=0;j<5;j++)o.post(p(-1.18,.93,.301),p(-1.249+j*.027,1.244+.03*sin(j),.357+.047*cos(2*j)),.009,spine[j],0,WOOD,.011,6);
 cup(o,x+1.49,Y+.902,z+.223);
 for(let j=-1;j<=1;j++)o.shade(x+j*1.273,z+.044,1.254,1.013);
 return (t,shotBook)=>{
   const {down,issued,out}=(shotBook||book).run(t);
   ram.group.position.y=-down*.382;wheel.group.rotation.x=-down*2.04;
   blank.group.visible&&=!issued;
   for(const [i,c] of copy.entries()){
      c.visible&&=issued===i+1;
      if(c.visible)c.position.z=out*.366
   }
 }
}
function gallery(o,hall){
 // Turn the unused triangular area at the window into a reading nook.
 const f=axis([-194.22,-535.36],[-190.24,-532.14]);
 const [x,z]=f.at(.423,-1.018),yaw=f.angle+PI;
 bench(o,x,Y,z,3.609,yaw,teal);hall.item(x,z,3.695,.933,yaw);o.shade(x,z,1.53,1.419);
 const [u,v]=f.at(.171,-2.447);
 hall.item(u,v,1.245,1.121);
 o.drum(u,Y+.109,v,.358,.164,black,0,STEEL,20,.298);
 o.drum(u,Y+.329,v,.088,.341,brass,.065,BRASS,16);
 o.drum(u,Y+.614,v,.577,.128,oak,0,WOOD,28,.633);
 o.drum(u,Y+.689,v,.643,.023,brass,.092,BRASS,28);
 o.drum(u,Y+.709,v,.612,.021,indigo,0,MARBLE,28);o.shade(u,v,.715,.753);
 cup(o,u-.279,Y+.725,v+.173);
 for(let j=0;j<5;j++)o.box(u+.101,Y+.744+j*.023,v-.079,.36,.021,.298,[teal,paper,printing,ruby,paper][j],0,LINEN,.431+j*.087);
 // Relief of the three locks above the settee.
 const ff=style(...f.at(.027,-.246),yaw),{p,b}=easel(o,ff);
 b(0,2.624,.015,4.536,2.746,.144,navy,GRILLE);
 for(let j=-1;j<=1;j++){
   const x=j*1.432;
   b(x,2.641,.121,1.304,2.44,.058,j===0?printing:teal,STEEL);
   for(let i=0;i<7;i++){
     const h=1.737+i*.153;
     const u=x+sin(i*.7+j)*.17;
     b(u,h,.164,.797-.029*i,.052,.047,i===1?ice:brass,BRASS,i===1?.92:.062)
   }
   o.hoop(...p(x,3.104,.16),.476,.038,brass,.191,BRASS,[0,yaw,0],33);
   o.post(p(x,3.104,.16),p(x,3.104,.2),.304,j===0?honey:ice,.516,STEEL,.304,33);
   const g=style(...ff.at(x,.184),yaw);label(o,g,'plaque'+(j+1),Y+1.716,.836,.286,.061,.675)
 }
}
export function oldRegister(work,plan,scene){
 const book=scene.userData.ledger=register();
 const o=work.craft('Local 7B · The repair nights',Y,87),hall=plan.forum;
 o.lamp(-190.2,Y+2.831,-543.499,pearl,1.934,2.405);
 o.lamp(-192.371,Y+3.288,-542.1,honey,2.873,2.543);
 o.lamp(-192.819,Y+3.396,-539.06,pearl,2.423,2.07);
 o.lamp(-191.11,Y+1.95,-535.296,honey,2.144,2.49);
 o.lamp(-188.021,Y+1.59,-546.613,0xffbb65,2.29,1.038);
 o.lamp(-191.731,Y+1.51,-543.824,ice,1.028,.677);
 o.lamp(-190.277,Y+4.181,-537.46,0x78a9f6,1.802,2.784);
 o.lamp(-190.317,Y+5.3,-543.85,0xfd913a,1.488,2.69);
 jamb(o);stacks(o,hall);gallery(o,hall);
 const tick=machine(o,work,hall,book);
 o.finish();
 // Film time can run backwards. Never feed it into the player's press.
 return t=>tick(t,scene.userData.montage?.shiftBook)
}
