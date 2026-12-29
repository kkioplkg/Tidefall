import {frame,axis,FORUM as Y} from './observatory-layout.js';
import {STEEL,WOOD,BRASS,LINEN,GRILLE,MARBLE,STONE,PRINT,black,ink,navy,carbon,indigo,steel,alloy,brass,bronze,honey,pearl,ice,jade,wood,ruby,sides,point,TAU} from './observatory-material.js';
import {fern,cup,bench} from './observatory-objects.js';
import {wash,label} from './civic-room.js';
import {bedside} from './cupboard.js';
import {chair} from './civic-seats.js';

const elm=0x92563c,moss=0x426865,cream=0xe2c6a1,clay=0x994536,slip=0x315466,plaster=0x696872;
const {sin,cos,PI}=Math;
function nightStand(o,x,h,z){
 const {orb,post,drum,hoop}=o;
 drum(x,h+.018,z,.151,.036,bronze,.012,BRASS,20,.129);
 post([x,h+.023,z],[x,h+.415,z],.021,brass,.123,BRASS,.012,10);
 drum(x,h+.404,z,.133,.083,bronze,.012,BRASS,18,.094);
 drum(x,h+.588,z,.204,.373,pearl,1.111,LINEN,22,.134);
 for(let k of sides)hoop(x,h+.587+k*.183,z,k>0?.133:.203,.008,brass,0,BRASS,undefined,20);
 orb(x,h+.787,z,.03,.034,.03,brass,.157,BRASS)
}
function shelf(o,x,y,z,n=11,angle=0){
 const f=frame([x,z],[cos(angle),-sin(angle)]);
 for(let j=0;j<n;j++){
    const X=(j-(n-1)/2)*.055,h=.149+.154*(.5+.5*sin(j*4.97+x*17.81)),r=cos(j*7.832)*.013;
    const c=[clay,indigo,moss,cream,0x226474,black,brass][j%7];
    const b=(s,d,w,H,D,c,p=0)=>o.box(...point(f.at(X,d+r),y+s),w,H,D,c,p,LINEN,angle);
    b(h/2,0,.051,h,.19,c);
    b(h-.061,.097,.038,.012,.005,j%2?brass:cream,.181);
    b(h-.079,.097,.028,.005,.005,pearl,.214);
    b(h-.006,.001,.041,.009,.161,plaster)
 }
}
function bunk(o,hall){
 const {box,round,post,quad,wire}=o;
 const x=-192.178,z=-550.202;
 box(x,Y+.248,z,2.402,.456,1.579,elm,0,WOOD);
 box(x,Y+.159,z,2.413,.196,1.639,carbon,0,GRILLE);
 box(x,Y+.245,z+.827,2.229,.027,.017,honey,.738);
 for(let i of [-1,0,1]){
   box(x+.753*i,Y+.365,z+.802,.736,.189,.038,wood,0,WOOD);
   box(x+.753*i,Y+.391,z+.841,.171,.018,.046,brass,.096,BRASS)
 }
 round(x,Y+.547,z,2.324,.273,1.503,.097,cream,0,LINEN);
 round(x-1.212,Y+.619,z,.144,1.191,1.719,.063,moss,0,LINEN);
 for(let i=-2;i<=2;i++){
    round(x-1.123,Y+.897,z+i*.311,.077,.591,.283,.037,0x46746e,0,LINEN)
 }
 for(let i of sides){
    round(x-.813,Y+.762,z+i*.347,.522,.221,.626,.107,0xe6d8bb,.018,LINEN,[i*.063,.073*i,-.181,'YXZ']);
    round(x-.69,Y+.868,z+i*.334,.327,.227,.491,.09,i<0?clay:moss,0,LINEN,[.132*i,-.086*i,-.249,'YXZ'])
 }
 // The bedding hangs over the mattress in two directions. Each seam
 // follows the folds, so the foot and the edge read at grazing angles.
 const pt=(u,v)=>{
   const drop=Math.max(0,(u-.846)/.154),hang=Math.max(0,(v-.866)/.134);
   const seam=u*.013+.021*Math.sin(13.7*v+u*.873)+.008*Math.cos(32.13*v+u*6.34);
   return [x-.521+u*1.952-.178*drop*drop+.031*Math.sin(5.43*v),
     Y+.731+.023*sin(17.7*u+1.437*sin(7.19*v))+seam+.083*Math.exp(-117*(u-.083)**2)-.272*drop**1.57-.245*hang**1.18,
     z-.741+1.666*v-.101*hang*hang+.018*Math.cos(16.8*u)]
 };
 for(let i=0;i<36;i++)for(let j=0;j<32;j++){
    const color=i===2||i===31?cream:i===4||i===29?clay:i<4?slip:i>23?0x367377:moss;
    quad(pt(i/36,j/32),pt((i+1)/36,j/32),pt((i+1)/36,(j+1)/32),pt(i/36,(j+1)/32),color,0,LINEN)
 }
 for(let i of [.076,.249,.892])wire(Array.from({length:20},(_,j)=>pt(i,j/19)),.006,cream,.037,LINEN,26);
 hall.item(x-.031,z,2.541,1.69);
 const nx=-190.522;
 hall.item(nx,z-.21,.812,.82);
 box(x,Y+1.969,-550.968,2.898,.069,.303,elm,0,WOOD);
 box(x,Y+1.922,-550.85,2.775,.021,.049,pearl,1.09);
 shelf(o,x-.573,Y+2.009,-550.941,18);
 fern(o,x+.898,Y+2.01,-550.951,.374);
 // Amber reading niche, drawn curtain rings and stacked carry cases.
 for(let j=0;j<3;j++){
    const q=x+.24+.027*j;box(q,Y+2.042+j*.073,-550.917,.417,.068,.221,j===1?slip:clay,0,LINEN,j*.061);
    box(q,Y+2.048+j*.073,-550.803,.331,.043,.006,cream,0,LINEN,j*.061)
 }
 post([-193.63,Y+2.654,-549.129],[-190.777,Y+2.654,-549.129],.018,bronze,0,BRASS);
 for(let j=0;j<10;j++){
   const x=-193.56+j*.062,z=-549.129+cos(j*PI)*.043;
   o.hoop(x,Y+2.647,z,.042,.007,brass,.041,BRASS,[0,PI/2,0],10);
   box(x,Y+1.433,z,.081,2.349,.094,j%2?0x98534a:0xa7624b,0,LINEN,j%2?.67:-.67)
 }
}
function closet(o,hall){
 const {box,post,round}=o;
 const x=-189.601,z=-550.694;
 box(x+.181,Y+1.327,z-.274,1.263,2.574,.168,wood,0,WOOD);
 for(let h of [.17,.511,2.044,2.537])box(x+.207,Y+h,z,1.24,.059,.712,elm,0,WOOD);
 for(let s of sides)box(x+.206+s*.617,Y+1.314,z,.076,2.584,.712,elm,0,WOOD);
 post([x-.398,Y+1.923,z],[x+.813,Y+1.923,z],.017,brass,.029,BRASS);
 box(x+.193,Y+1.997,z+.272,1.173,.017,.051,honey,.936);
 for(let i=0;i<5;i++){
   const u=x-.311+i*.172,c=[clay,indigo,moss,0xe7d6bf,0x592836][i];
   o.hoop(u,Y+1.895,z,.049,.008,alloy,.02,BRASS,[0,PI/2,0],12);
   for(let s of sides){
     post([u,Y+1.877,z],[u,Y+1.714,z+s*.242],.019,bronze,.0,BRASS,.027,6);
     round(u,Y+1.443,z+s*.219,.131,.589,.116,.045,c,0,LINEN,[-s*.152,0,.021]);
     // Warm cloth, dark thread. The near sleeve of the light shirt has
     // lost its two buttons; a few loops remain in place on the placket.
     const trim=i===3?0xe9d6b6:i%2?0x9f7757:moss;
     round(u,Y+1.199,z+s*.257,.14,.088,.123,.012,trim,.012,LINEN)
   }
   const front=z+.3215;
   round(u+.004,Y+1.204,front,.044,.088,.009,.003,i===3?0xefdabb:c,.008,LINEN);
   for(let k of sides){
      const t=Y+1.204+.021*k;
      for(let j of sides)for(let l=0;l<6;l++){
         const v=t+(l-3)*.0067;
         box(u+.004+j*.018,v,front+.0049,.001,.0039,.0012,i!==3?cream:0xbb875d,0,LINEN)
      }
      if(i!==3){
         post([u+.004,t,front+.004],[u+.004,t,front+.0081],.00855,i===2?cream:bronze,.038,BRASS,.00855,14);
         for(let j of sides)box(u+.004+j*.002,t,front+.0084,.0011,.0054,.0013,carbon,0,LINEN);
         continue
      }
      for(let j of sides)for(let m of sides)o.orb(u+.004+.0025*j,t+.0025*m,front+.0051,.00103,.00093,.00048,wood,0,LINEN);
      const seam=[[-.0025,.0024,.0053],[-.004,.0068,.0083],[.0034,.0082,.0126],[.006,.0013,.011],[.0026,.0027,.0055]];
      o.wire(seam.map(([x,y,d])=>[u+.004+x*k,t+y*k,front+d]),.00057,0x76533f,0,LINEN,10);
      const thread=[[.002,-.002,.0056],[.008,-.003,.009],[.003,-.009,.012],[-.003,-.0098,.009],[-.009,-.015,.012]];
      o.wire(thread.map(([x,y,d])=>[u+.004+x*k,t+y,front+d]),.00053,0x805e47,0,LINEN,10)
   }
   round(u,Y+1.281,z,.147,.947,.415,.06,c,0,LINEN);
   box(u,Y+1.334,z+.214,.022,.628,.019,black)
 }
 for(let s of sides){
   round(x+.187+s*.123,Y+.286,z+.084,.174,.128,.355,.062,0x483330,0,LINEN);
   round(x+.187+s*.123,Y+.236,z+.084,.178,.035,.362,.014,cream,0,LINEN);
 }
 round(x+.117,Y+2.247,z,1.007,.307,.513,.046,0x384051,0,LINEN);
 box(x+.093,Y+2.245,z+.266,.319,.062,.028,brass,0,BRASS);
 hall.item(x+.204,z,1.373,.726)
}
function cooker(o,hall){
 const x=-193.55,z=-547.385;
 const {box,post,drum,orb}=o;
 box(x,Y+.477,z,.742,.894,2.831,slip,0,WOOD);
 box(x,Y+.921,z,.851,.084,2.92,cream,0,MARBLE);
 for(let j=-2;j<=2;j++){
   box(x+.393,Y+.486,z+j*.547,.047,.759,.522,0x305865,0,WOOD);
   box(x+.421,Y+.709,z+j*.547,.034,.026,.171,brass,0,BRASS)
 }
 box(x,Y+.965,z+.669,.539,.019,.717,steel,0,BRASS);
 box(x,Y+.974,z+.669,.476,.012,.644,navy,0,GRILLE);
 o.wire([[x-.324,Y+.923,z+.647],[x-.321,Y+1.281,z+.647],[x-.128,Y+1.311,z+.647],[x-.058,Y+1.206,z+.647]],.017,steel,.084,BRASS);
 for(let j=0;j<2;j++){
   const v=z-.395-.548*j;
   drum(x,Y+.99,v,.23,.034,black,0,BRASS,18);
   o.hoop(x,Y+1.014,v,.183,.01,j?bronze:honey,j?.07:.743,BRASS,undefined,18);
 }
 drum(x,Y+1.114,z-.399,.147,.211,0xc56037,.071,BRASS,22,.154);
 orb(x,Y+1.216,z-.399,.163,.059,.163,steel,.066,BRASS);
 orb(x,Y+1.276,z-.399,.037,.037,.037,black);
 box(x+.246,Y+1.189,z-.399,.238,.044,.054,black);
 for(let i=0;i<3;i++){
   box(x-.217,Y+1.552+i*.383,z,.383,.045,2.776,elm,0,WOOD);
   box(x-.049,Y+1.523+i*.383,z,.037,.014,2.684,pearl,.998);
   for(let j=-4;j<=4;j++){
     if(j===1+i)continue;
     const h=Y+1.587+i*.383;
     const H=.13+.096*(.5+.49*sin(j*8.61+i*.73));
     drum(x-.194,h+.5*H,z+j*.259,.076,H,[cream,moss,clay,steel][(j+i+7)%4],0,STEEL,10);
     drum(x-.194,h+H+.009,z+j*.259,.081,.024,brass,.062,BRASS,10);
     drum(x-.194,h+.43*H,z+j*.259,.077,.062,0xc9b385,.066,LINEN,10)
   }
 }
 post([x-.331,Y+1.434,z-.75],[x-.331,Y+1.434,z+.78],.014,steel);
 for(let j=0;j<4;j++){
   post([x-.298,Y+1.432,z+j*.172],[x-.298,Y+1.261,z+j*.172],.009,bronze);
   orb(x-.301,Y+1.239,z+j*.172,.021,.049,.036,brass,.031,BRASS)
 }
 hall.item(x,z,.862,2.899)
}
function workstation(o,hall){
 const x=-191.13,z=-545.914;
 const {box,drum,post}=o;
 box(x,Y+.811,z,2.567,.089,.872,elm,0,WOOD);
 for(let s of sides)box(x+s*1.121,Y+.422,z,.111,.757,.781,wood,0,WOOD);
 box(x,Y+.597,z+.327,2.399,.296,.067,wood,0,WOOD);
 box(x,Y+1.132,z+.248,.116,.571,.076,bronze,0,BRASS);
 box(x,Y+1.359,z+.247,1.051,.612,.062,black);
 o.sign([x+.49,z+.205],[x-.49,z+.205],Y+1.361,.549,'chart',.736);
 box(x,Y+.87,z-.11,.589,.024,.203,indigo);
 for(let k=-6;k<=6;k++)for(let j=0;j<3;j++)box(x+k*.041,Y+.889,z-.147+j*.049,.035,.014,.039,steel,.13);
 const q=x+.737;
 for(let i=0;i<5;i++){
   box(q,Y+.869+i*.016,z-.091,.449,.013,.322,i===2?clay:cream,.106,LINEN,i*.044)
 }
 for(let i=0;i<10;i++)box(q+.021,Y+.941,z-.212+.024*i,.249+.081*sin(i),.006,.006,ink);
 post([q-.186,Y+.952,z+.05],[q-.121,Y+.951,z-.186],.008,bronze,.153,BRASS);
 nightStand(o,x-.919,Y+.858,z+.113);cup(o,x-.661,Y+.858,z-.221);
 const f=frame([x+.127,z-.986],[-1,0]);
 chair(o,f,0,0x477b72,honey);
 // The occupant sits on the north side and faces into the desk.
 hall.item(x,z,2.563,.861);hall.item(x+.127,z-.986,.724,.743);
 box(x,Y+2.016,z+.211,2.793,.061,.341,elm,0,WOOD);
 shelf(o,x-.41,Y+2.05,z+.213,28,Math.PI);
 fern(o,x+.884,Y+2.05,z+.215,.344);
}
export function room17(work,plan,scene){
 const o=work.craft('Meridian · lease archive / Room 17',Y,65);
 const {box,glass,span}=o,hall=plan.forum;
 o.lamp(-192.08,Y+2.278,-549.381,pearl,1.336,1.463);
 o.lamp(-190.64,Y+1.258,-550.495,honey,2.037,.87);
 o.lamp(-192.28,Y+1.497,-546.252,honey,1.912,.938);
 o.lamp(-193.14,Y+1.604,-547.29,ice,1.478,1.092);
 o.lamp(-189.25,Y+2.42,-546.68,0xff9654,1.508,1.724);
 o.lamp(-188.861,Y+2.486,-549.85,0x8ed3f6,1.447,1.149);
 o.lamp(-186.133,Y+2.91,-546.749,0x93c0ec,1.41,1.972);
 o.lamp(-192.372,Y+2.162,-552.375,0x97b3ed,1.353,1.665);
 const X=-191.207,Z=-548.396,W=5.618,D=6.024;
 // Timber prefabs and a translucent strip of clerestory all the way around.
 box(X,Y+.009,Z,W,.019,D,elm,0,WOOD);
 for(let i=0;i<23;i++)box(X-2.713+.246*i,Y+.019,Z,.005,.003,D-.02,carbon);
 box(X,Y+3.128,Z,W+.17,.184,D+.044,navy,0,GRILLE);
 box(X,Y+3.016,Z,W+.039,.047,D,0x755043,0,WOOD);
 for(let j=0;j<4;j++)box(X,Y+2.962,Z-2.373+j*1.58,W,.094,.113,bronze,0,BRASS);
 box(X+.279,Y+.026,Z-.123,2.861,.014,2.216,0x7f4539,0,LINEN);
 for(let s of sides){
   for(let j=0;j<5;j++)box(X+.279,Y+.035,Z-.123+s*(.903+j*.041),2.801,.008,.019,j%2?cream:moss,0,LINEN);
   const z=Z+s*D/2;
   box(X,Y+1.349,z,W,2.657,.137,s<0?0x594139:0x6d4e41,0,WOOD);
   for(let j=-2;j<=2;j++){
      box(X+1.06*j,Y+1.34,z+s*.104,1.027,2.39,.079,j%2?moss:slip,0,LINEN);
      box(X+1.06*j,Y+2.629,z+s*.173,.993,.025,.064,honey,.789)
   }
   hall.item(X,z,W+.037,.233);
   for(let r of sides)box(X+W/2*r,Y+1.52,z,.177,3.049,.193,brass,0,BRASS);
   box(X,Y+2.666,z,W+.21,.093,.221,wood,0,WOOD);
   glass([X-W/2,z],[X+W/2,z],Y+2.642,Y+3.09,ice,.54);
 }
 const x=X+W/2;
 box(X-W/2,Y+1.503,Z,.12,3,D,plaster,0,WOOD);
 for(const [z,d] of [[-550.749,1.33],[-545.988,1.209]]){
    box(x,Y+1.297,z,.107,2.526,d,indigo,0,GRILLE);
    box(x+.062,Y+1.328,z,.035,2.413,d-.119,moss,0,WOOD);
    for(let s of sides)box(x+.109,Y+1.328,z+s*(d*.5-.046),.094,2.606,.087,bronze,0,BRASS);
    hall.item(x,z,.204,d)
 }
 box(x,Y+2.752,Z,.263,.54,D+.073,carbon,0,MARBLE);
 for(let j=0;j<47;j++)box(x+.197,Y+2.843,Z-2.939+j*.128,.121,.392,.061,j%2?bronze:elm,.041,BRASS);
 box(x+.129,Y+2.474,Z,.191,.043,D+.072,honey,1.209);
 label(o,axis([x,-547.001],[x,-549.892]),'atHome',Y+2.862,2.691,.719,.326,1.163);
 label(o,axis([-189.78,-545.71],[-192.479,-545.71]),'archive',Y+2.683,1.711,.388,.063);
 // Crossing the doorway reveals a real bed, a cupboard, the kitchen and the writing desk.
 bunk(o,hall);closet(o,hall);cooker(o,hall);workstation(o,hall);
 o.shade(-191.027,-546.943,.417,.411);o.shade(-190.538,-550.351,.539,.551);
 o.shade(-189.392,-550.625,.774,.617);o.shade(-193.412,-549.141,.374,.322);
 for(let j=0;j<5;j++){
   o.shade(-193.89,-550.43+j*1.088,.517,1.063);
   o.shade(-193.609+j*1.133,-545.473,1.01,.423)
 }
 o.shade(-192.144,-550.017,1.412,1.061);o.shade(-191.121,-546.312,.881,.777);
 o.shade(-193.481,-547.432,.576,1.446);
 o.finish();
 return bedside(o,scene)
}
