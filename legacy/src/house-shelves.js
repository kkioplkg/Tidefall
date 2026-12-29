import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {bush} from './north-sunfold.js';
const rose=0xb84a40,navy=0x282844,ash=0x654b42,oak=0x9d6044,linen=0xf1d8b5,plastic=0xb7b59b;
const inks=[0x512237,0x655d91,0x447b74,0xb47d42,0x91462d,0x41405c,0x847576];
const oakwood=0x74382e;
// Each wall carries something a neighbour actually uses. The central
// section is left for the functional prop, including the opened pot lid.
export function cupboards(h,d,id,s,tone){
 const x=s*1.597,wood=s===1?oakwood:oak,rand=stream(stamp(47053,id,s));
 const paint=inks[(id+s+1)%7];
 if(id===42){
   // A short rail, real bent hooks and clothes in different stages of drying.
   d.trim([x-.586,3.232,-3.977],[x+.586,3.232,-3.977],.047,tin);
   for(const e of either)d.box(x+e*.531,3.234,-4.161,.061,.062,.526,brass);
   for(let i=0;i<2;i++){
     const u=x+s*(i-.5)*.536,Y=3.129-i*.019,v=-3.997+i*.197,k=i+(s===-1?2:0);
     d.arc(u,Y+.06,v-.048,.058,.014,.04,PI*1.47,brass,metal,12);
     d.trim([u,Y-.013,v-.037],[u,Y+.059,v],.021,brass);
     const tint=[linen,0x427595,0xc48062,navy][k],edge=i?linen:0x466676,len=.61+rand()*.394;
     for(let e of either){
        d.trim([u,Y-.026,v],[u+.263*e,Y-.155,v],.022,copper);
        d.trim([u+.154*e,Y-.219,v],[u+e*.279,Y-.416,v],.153,tint,timber);
        d.trim([u+e*.263,Y-.39,v],[u+e*.284,Y-.431,v],.16,edge,timber)
     }
     d.box(u,Y-.135-len*.5,v,.403,len,.121,tint,timber);
     d.box(u,Y-.132-len,v,.416,.058,.13,edge,timber);
     d.box(u,Y-.16,v,.171,.054,.143,edge,timber);
     if(k%2===1){
       for(let j=0;j<4;j++)d.box(u,Y-.305-j*.093,v+.063,.406,.021,.014,edge,timber)
     }else{
        d.box(u,Y-.193-len*.427,v+.063,.032,len*.921,.017,edge,timber);
        d.box(u+.097,Y-.34,v+.072,.094,.127,.018,edge)
     }
   }
 }else if(id===52){
   // Regulator chains descend into a narrow row of padded watch trays.
   d.box(x,2.483,-4.227,.963,1.853,.207,0x442627,timber);
   for(let v=0;v<3;v++){
     const u=x+s*(v-1)*.298,r=.127-(v%2)*.016,hgt=.279+v*.092;
     d.disk(u,3.141,-4.041,r,.112,brass,metal,14);
     d.disk(u,3.141,-3.962,r*.716,.101,iron,metal,12);
     d.box(u,3.141,-3.897,.029,.171,.036,brass);
     const Y=2.231+.272*cos(1.121*v+s*.76);
     for(let e of either)d.trim([u+e*r*.62,3.147,-4.023],[u+e*.043,Y,-3.939],.014,brass);
     d.turn(u,Y,-3.928,[[.018,.059],[.087,.029],[.104,-.036],[.104,-hgt],[.041,-hgt-.052]],v===1?tin:brass,metal,12,'y')
   }
   d.lamp(x,3.341,-4.037,.832,.042,.102,0xffbd85,1.232);
   d.box(x,1.681,-4.061,1.019,.067,.471,brass)
 }else if(id===62){
   const rack=0x4c2827;
   for(let i=0;i<=2;i++){
     const y=1.675+i*.572;
     d.box(x,y,-4.025,1.118,.072,.611,rack,timber);
     d.box(x,y+.037,-3.721,1.092,.021,.029,brass);
     if((i===1&&s===1)||i===2&&s===-1){
       d.cylinder(x,y+.203,-3.879,.151,.327,0x914524,concrete,12);
       bush(d,x,y+.368,-3.877,.338,i*222,12,true)
     }else{
       for(let j=0;j<8;j++){
         const u=x+(j-3.5)*.121,H=.237+rand()*.212,c=inks[~~(rand()*7)];
         d.box(u,y+.037+H*.5,-3.957,.112,H,.353,c,timber);
         d.box(u,y+.029+H*.836,-3.776,.093,.014,.018,brass);
         d.box(u,y+.029+H*.567,-3.775,.035,H*.206,.011,linen)
       }
     }
   }
   // Narrow reading lights and the green enamel shades.
   d.trim([s*.879,1.089,-4.084],[s*.982,1.756,-4.084],.048,brass);
   d.trim([s*.982,1.756,-4.084],[s*1.22,1.644,-3.897],.037,brass);
   d.turn(s*1.205,1.576,-3.826,[[.036,.101],[.122,.09],[.188,-.033],[.191,-.092]],0x355951,metal,15,'y');
   d.cylinder(s*1.205,1.473,-3.826,.167,.023,lit(ivory,1.621),light,12)
 }else if(id===72){
   d.box(x,2.796,-4.233,1.008,1.229,.196,0x3a2948,grate);
   for(let j=0;j<11;j++){
     const u=x+(j-5)*.08,Y=2.463+.49*rand();
     d.box(u,2.795,-4.073,.059,1.089,.133,j%2?navy:ink);
     for(let i=0;i<10;i++){
        const q=2.343+i*.096;
        d.lamp(u,q,-3.992,.047,.054,.026,q>2.986?orange:q>2.891?ivory:s>0?blue:0xc279f4,q<Y?.912:.073)
     }
   }
   for(let j=0;j<=8;j++){
     const u=x+(j-4)*.099;
     d.box(u,1.642,-4.051,.08,.393,.257,inks[~~(rand()*7)],timber);
     d.box(u,1.642,-3.911,.054,.258,.036,j%2?linen:pearl)
   }
   d.box(x,1.422,-4,.981,.069,.421,brass)
 }else if(id===56){
   for(let j=0;j<3;j++){
     const Y=1.538+j*.614;
     d.box(x,Y,-4.073,1.109,.072,.568,oak,timber);
     if((s===1&&j===1)||(s===-1&&j===2)){
       for(let k=0;k<2;k++){
         let X=x+(k-.5)*.542;
         d.disk(X,Y+.286,-4.043,.237,.153,creamPlate(k),metal,24);
         d.band(X,Y+.286,-3.964,.161,.198,.031,tin,metal,16);
         d.disk(X,Y+.286,-3.962,.122,.063,inks[(k+3+j)%7],metal,14)
       }
     }else if(j===0){
       for(let k=0;k<3;k++){
          const X=x+(k-1)*.321;
          d.cylinder(X,Y+.234,-4.046,.139,.392,[rose,0xb5762e,0x557c47][k],metal,14);
          d.cylinder(X,Y+.462,-4.046,.147,.066,brass,metal,12);
          d.box(X,Y+.271,-3.902,.161,.067,.02,linen)
       }
     }else{
       for(let k=0;k<2;k++){
         const X=x+(k-.5)*.548;
         for(let i=0;i<=4;i++){
           const V=Y+.046+i*.063;
           d.turn(X,V,-4.05,[[.018,.022],[.141,.022],[.229,.085],[.221,.099],[.161,.109],[0,.072]],i%2?tone:linen,metal,12,'y')
         }
       }
     }
   }
 }else if(id===46){
   for(let e of either){
     const Y=2.327+.242*e*s,u=x+e*.271;
     for(let a of either)d.trim([u+.164*a,Y,-3.91],[u,3.477,-4.234],.016,silver);
     d.turn(u,Y,-3.97,[[.078,-.328],[.186,-.256],[.215,-.032],[.219,-.007],[.206,.012],[0,.01]],e>0?0x468a76:0xab603b,metal,14,'y');
     d.cylinder(u,Y-.03,-3.97,.226,.057,brass,metal,14);
     bush(d,u,Y+.016,-3.97,.452,35+e*s*17,19,true);
     for(let j=0;j<4;j++){
        const x1=u+.137*e,z=-3.776+.019*sin(j);
        d.trim([x1,Y,-3.757],[x1+.051*sin(j),Y-j*.142,z],.023,leaf);
        d.sphere(x1+.083*cos(j),Y-j*.142,z,.068,leaf,foliage,6,1.6,.52)
     }
   }
 }else{
   for(let j=0;j<3;j++){
     for(let k=0;k<2;k++){
       const v=2.075+j*.483,u=x+(k-.5)*.431;
       d.box(u,v,-4.087,.389,.424,.298,0x2e484a);
       d.box(u,v+.103,-3.928,.257,.024,.039,ink);
       d.box(u,v-.063,-3.929,.18,.064,.031,rand()>.53?linen:brass);
       d.box(u+.138,v-.069,-3.901,.035,.046,.059,silver)
     }
     if(rand()>.53)d.profile(x+(~~(rand()*2)-.5)*.423,2.192+j*.483,-3.887,.217,.091,.037,linen,concrete,(rand()-.5)*.43)
   }
   h.box(x,2.576,-4.273,.978,1.672,.213,wood,timber)
 }
}
const creamPlate=i=>i?0xddceaf:0x79adae;

// Porcelain house numbers are raised individual strokes. The sign facing
// the lake can identify the room, the smaller lintel carries only its number.
export function lintel(h,id){
 const tone=id===72?0xdda0ff:id%10===2?ivory:0x9edfcc;
 h.box(0,3.751,.017,3.088,1.037,.314,0x543943,timber);
 for(let e of either){
    h.box(e*.921,3.713,.189,1.129,.633,.088,ink,grate);
    for(let k=0;k<3;k++)h.box(e*(.946+.081*k),3.581+.113*k,.237,.928-.157*k,.034,.073,brass);
    h.lamp(.944*e,3.463,.239,.933,.023,.036,tone,.69);
 }
 h.box(0,3.69,.212,.882,.808,.126,brass);
 h.box(0,3.683,.271,.816,.743,.056,slate,grate);
 houseNumeral(h,id,0,3.675,.322,1,tone)
}
export function houseNumeral(h,id,x,y,z,scale,tone){
 const strokes=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgecd','abc','abcdefg','abfgcd'];
 for(let side of either){
    const digit=side===1?id%10:Math.floor(id/10),X=side*.184;
    const bar=(u,v,w,l)=>h.lamp(x+(X+u*.132)*scale,y+v*.262*scale,z,w*scale,l*scale,.056,tone,1.24);
    for(const k of strokes[digit]){
       if(k==='a'||k==='d'||k==='g')bar(0,k==='a'?1:k==='d'?-1:0,.214,.041);
       else bar(k==='b'||k==='c'?1:-1,k==='f'||k==='b'?.5:-.5,.041,.211)
    }
 }
}
