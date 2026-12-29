import {palm,pendant,spot,chair,sofa,shelf,stairs,mug,curtain} from './skyhomes-decor.js';
import {swimHall,glassworks,clothHouse,bikeRoom,clayShop,laundry,loftSchool} from './south-studios.js';

// wall id, face, floor, soffit, clear span, offset, actual depth, fitout,
// address, external balcony. Each room cuts the existing vertical glazing.
// Meeting rooms at a corner stop short of one another's return walls.
export const boulevard=[
 [14,4,26.27,32.18,12.51,-.05,5.62,clayShop,'Kiln 08','kiln'],
 [114,4,39.27,45.19,11.63,-.11,5.31,clothHouse,'Tailor at the bend','cloth'],
 [114,2,39.35,45.12,6.92,1.96,4.24,laundry,'South wash','rack'],
 [15,4,32.78,38.69,16.35,.13,5.87,dinner,'Table for ten','brick'],
 [15,4,42.53,48.46,17.29,0,5.74,plantHouse,'Hanging garden','flora'],
 [15,6,39.26,45.2,9.186,1.994,4.37,bikeRoom,'Wheelhouse','bike'],
 [115,4,65.225,71.26,14.102,-.17,5.41,orrery,'Orbit house','lens'],
 [115,6,61.982,64.706,7.78,.091,4.46,laundry,'Blue wash','rack'],
 [115,6,71.75,77.74,7.62,.089,4.35,library,'Window seat','leaf'],
 [104,4,52.28,58.22,8.08,-.061,4.963,library,'Red shelf','leaf'],
 [104,4,74.99,81.013,9.173,0,5.41,glassworks,'Sun catcher','lens'],
 [4,2,22.99,25.81,16.423,-.87,4.722,laundry,'Quayside laundry','rack'],
 [105,4,55.5,61.48,12.863,-.055,5.613,swimHall,'Night swimming','water'],
 [105,6,61.96,67.93,12.64,-.348,4.91,loftSchool,'Flight school','workshop'],
 [205,4,78.238,84.247,11.23,.118,5.335,dinner,'Sunday kitchen','brick'],
 [16,4,39.278,45.26,11.409,.24,5.11,glassworks,'Moon catchers','lens'],
 [13,4,45.763,51.72,12.68,.381,4.79,loftSchool,'East studio','workshop']
];
const cream=0xffe4b4,wheat=0xfaba74,strawberry=0xcc5649,peach=0xff8159,oil=0x161d2c,blue=0x40aabc,
 mint=0x75f5dd,leather=0x874837,bronze=0x9a683d,brass=0xd39b53,bone=0xddbc8b,jade=0x18514d;
const tau=Math.PI*2,PI=Math.PI,{sin,cos}=Math;
const S=[-1,1],plane=[PI/2,0,0];

function shelves(A,x,z,y,w,h,count=2){
 const {b,detail,disk}=A;
 b(x,y+h/2,z-.129,w,h,.212,oil);
 for(let j=0;j<=count;j++){
   const v=y+h*j/count;
   b(x,v,z,w,.097,.452,bronze,1);
   if(j===count)continue;
   b(x,v+h/count-.059,z+.126,w-.14,.024,.097,cream,0,1.22);
   detail(()=>{
     const n=Math.floor(w/.245);
     for(let k=0;k<n;k++){
        if(Math.cos(j*39+k*151)>.62)continue;
        const xx=x+(k-(n-1)*.5)*.245,h=.241+.146*sin(k*1.211+j)+.074;
        const c=[leather,0x478a65,cream,blue,peach][(j+2*k)%5];
        disk(xx,v+.053+h*.5,z+.05,.084,h,c,0);
        disk(xx,v+.067+h,z+.05,.061,.034,brass,8);
        disk(xx,v+.047+h*.48,z+.05,.091,h*.276,bone,2)
     }
   })
 }
}
function dinner(A){
 const {w,d,h,lamp,b,rod,orb,soft,disk,shade,bind,resident,detail}=A;
 const wall=-d;
 const rx=w*.216;
 // Shared dinner, broken up by fluted steel and small islands of light.
 b(0,1.579,wall+.061,w-.18,3.15,.107,jade,2);
 b(0,.464,wall+.454,w-.36,.878,.772,leather,1);
 b(0,.948,wall+.456,w-.21,.092,.926,bone,8);
 const n=Math.floor((w-.68)/.86);
 for(let i=0;i<n;i++){
   const x=.858*(i-(n-1)*.5);
   b(x,.469,wall+.857,.818,.746,.096,0xc97042,1);
   b(x+.304,.611,wall+.913,.041,.225,.041,brass,8)
 }
 shelves(A,-w*.28,wall+.231,1.442,w*.325,1.739,3);
 shelves(A,w*.296,wall+.231,1.442,w*.313,1.739,3);
 for(const s of S)b(s*1.351,2.101,wall+.21,.136,2.223,.26,brass,8);
 b(0,2.428,wall+.443,2.129,.41,.884,oil,8);
 b(0,2.183,wall+.584,1.752,.052,.418,wheat,0,1.47);
 b(0,2.93,wall+.213,1.193,.823,.418,0x824039,8);
 b(0,1.001,wall+.534,1.994,.074,.744,oil,8);
 for(let i=0;i<3;i++){
   const x=(i-1)*.583;
   disk(x,1.043,wall+.57,.214,.035,peach,0,.972);
   disk(x,1.18,wall+.57,.199,.201,i===1?cream:leather,8);
   disk(x,1.302,wall+.57,.223,.047,bronze,8);
   orb(x,1.352,wall+.57,.061,.041,.061,oil)
 }
 b(0,3.208,wall+.41,w,.258,.938,oil,8);
 b(0,3.281,wall+.881,w,.041,.029,wheat,0,.73);
 // Receding timbers hold a row of glass pendants.
 for(let i=-4;i<=4;i++){
    const x=i*(w-.74)/8;
    b(x,4.88,wall*.5,.158,.323,d,leather,1);
    b(x,4.045,wall+.375,.158,1.598,.163,bronze,1);
    if(i%2===0){
      const r=.483;
      for(let k=0;k<3;k++)disk(x+(k-1)*.307,4.036+.163*cos(k*2.79),wall+.124,r*.48,.041,k===1?wheat:blue,2,.48,plane)
    }
 }
 const long=Math.min(w-4.9,8.413);
 b(0,.719,-2.146,long,.122,1.334,0xbd784a,1);
 b(0,.791,-2.145,long-.1,.014,.434,0x88303c,3);
 shade(0,-2.14,long*.54,1.34);
 for(let s of S){
   const x=s*(long*.45);
   b(x,.327,-2.17,.37,.66,1.05,oil);
   b(x,.083,-2.17,.59,.154,1.09,oil);
   palm(A,s*(w*.5-.674),0,-1.279,1.28);
   curtain(A,s*(w*.5-.604),.092,-.454,h-.35,1.1,s>0?0x762930:0xc06738)
 }
 for(let i=-2;i<=2;i++){
   const x=i*long*.197;
   const y=i%2?2.577:2.861;
   pendant(A,x,y,-2.124,.367);
   lamp(x,y-.4,-2.061,i%2?0xffb774:0xffdcc7,2.636,1.373);
   chair(A,x,0,-3.013,.62,i%2?strawberry:jade);
   detail(()=>{
      for(let s of S){
        disk(x,.797,-2.139+s*.432,.187,.025,cream);
        disk(x,.828,-2.139+s*.432,.123,.044,0xe77e2d);
        mug(A,x+.311,.79,-2.162+s*.338,s>0?blue:strawberry);
      }
      for(let k=0;k<2;k++)orb(x+k*.133,.861,-2.184,.068,.079,.058,k?peach:wheat,2);
   });
   if(i%2===0){
     soft(x,.41,-1.264,.613,.149,.582,jade,.068);
     disk(x,.174,-1.264,.089,.348,bronze,8);
     disk(x,.031,-1.264,.25,.062,oil,8)
   }
 }
 lamp(0,2.069,wall+.91,peach,2.33,2.851);
 // Quarter segments of a quiet fan rotate above the family table.
 bind((m,t)=>{const a=.39*t; m.makeRotationY(a).setPosition(2.713*sin(a),0,-2.713*(1-cos(a)))},()=>{
    for(let k=0;k<4;k++){
      const a=k*PI/2;
      b(cos(a)*.843,4.25,-2.713-sin(a)*.843,1.59,.08,.244,leather,1,0,[.14,a,0])
    }
 });
 rod([0,4.21,-2.713],[0,h,-2.713],.065,brass);
 resident(5,-long*.197,-3.014,.037,.46);
 resident(6,0,-3.019,-.19,.45)
}
function plantHouse(A){
 const {w,h,d,b,rod,ring,leaf,orb,detail,disk,lamp,shade,bind,resident}=A;
 b(0,2.951,-d+.156,w-.136,5.84,.184,0x113745,8);
 for(let j=-6;j<=6;j++)b(j*1.294,2.913,-d+.296,.102,5.763,.311,bronze,8);
 b(0,3.223,-d+1.157,w,.243,2.37,jade,8);
 b(0,3.147,-d+2.32,w,.056,.126,mint,0,.83);
 b(0,4.195,-d+2.287,w,.057,.054,brass,8);
 for(let i=-11;i<=11;i++)b(i*.751,3.77,-d+2.268,.042,.832,.043,bronze,8);
 for(let i=-4;i<=4;i++){
   const x=i*1.962;
   const r=1.01+.146*cos(i*1.371);
   palm(A,x,3.345,-d+1.181,r,0xaa624d);
   if(i%2)pendant(A,x,5.36,-d+1.738,.168);
   palm(A,x,.0,-d+1.214,1.123+.173*sin(i*1.17),0x377574)
 }
 // Young specimen trees with asymmetrical, physically suspended trunks.
 for(let i=-1;i<=1;i++){
   const x=i*5.578,z=-2.057+sin(i*.972)*.177;
   disk(x,.191,z,1.31,.382,jade,8,0,null,32);
   ring(x,.347,z,1.298,.04,brass,.34,plane);
   disk(x,.391,z,1.193,.062,0x2f201c);
   shade(x,z,1.69,1.51);
   rod([x,.37,z],[x+.23,1.83,z],.172,leather,1,0,.101);
   rod([x+.23,1.83,z],[x-.187,3.891,z-.074],.11,leather,1,0,.057);
   for(let j=0;j<11;j++){
     const a=j*2.397+1.149*i,r=1.317+.51*cos(j*5);
     const u=x+r*cos(a),v=z+.716*r*sin(a),y=2.621+j*.183;
     rod([x+.21-(j*.039),1.741+j*.177,z],[u,y,v],.059,0x9e6441,1,0,.017);
     leaf(u,y+.133,v,.711,.437,.559,j%2?0x5b9664:0x25855a,2,.049,[.41,a,0]);
     detail(()=>{
       for(let k=0;k<6;k++){
         const angle=k*2.431+a,dx=u+.529*cos(angle),dz=v+.427*sin(angle);
         leaf(dx,y+.119,dz,.212,.477,.193,[0x275847,0x5fb47b,0x73a255][k%3],2,.082,[.324,-angle,1.074]);
         if((j+k)%4===1)orb(dx,y-.129,dz,.097,.104,.097,k%2?0xef6332:0xfbad4f,0,.531)
       }
     })
   }
   lamp(x,2.81,z+.92,0x9af6c3,3.19,2.35);
   lamp(x,4.73,z-1.97,0xffb163,3.01,2.19);
   for(let k=0;k<3;k++)ring(x,4.979+.174*k,z,1.213+k*.279,.029,k===1?cream:brass,k===1?1.571:0,plane);
   for(let s of S)rod([x+s*1.408,4.933,z],[x+s*1.408,h,z],.021,brass)
 }
 resident(1,-3.127,-.479,.12,null,[3.62,-.484]);
 resident(0,3.469,-2.862,-.41);
}
function orrery(A){
 const {w,h,d,lamp,b,ring,rod,bind,orb,disk,shade,resident}=A;
 const z=-3.07;
 b(0,h*.5,-d+.08,w,h,.151,0x192742,2);
 for(let i=-5;i<=5;i++){
    b(i*1.312,2.78,-d+.233,.061,5.59,.419,i%3?oil:bronze,8)
 }
 for(let s of S){
   shelf(A,s*(w/2-1.509),0,-d+.449,2.853,4.791,9);
   curtain(A,s*(w*.5-.417),.12,-.34,h-.24,.742,0x512d4a);
   sofa(A,s*4.446,0,-2.411,2.71,s>0?0x275357:0xc65339);
   palm(A,s*6.116,0,-1.4,.855,0xb3854d);
   spot(A,s*2.89,0,-1.939,2.093);
   shade(s*4.45,-2.411,1.727,.997);
   lamp(s*4.27,2.491,-2.699,wheat,3.081,2.2)
 }
 // A geocentric brass machine. The three elements are on inclined axes,
 // each moving about the same pin through the centre of the room.
 disk(0,.232,z,1.181,.464,jade,8);
 disk(0,.587,z,.789,.246,bronze,8);
 rod([0,.636,z],[0,2.891,z],.147,brass);
 orb(0,2.859,z,.709,.709,.709,0xffaa42,0,1.38);
 for(let j=0;j<3;j++){
    const r=1.075+j*.553,c=[mint,wheat,0xff7761][j];
    bind((m,t)=>{
      const a=[.41,-.63,.264][j]*t+j*2.931;
      m.makeRotationZ(a).setPosition(sin(a)*2.859,2.859*(1-cos(a)),0);
    },()=>{
      ring(0,2.859,z,r,.044,c,.533,[.182,.257,0]);
      orb(r*.966,2.859,z-r*.252,.149,.149,.149,c,0,1.549);
      rod([0,2.859,z],[r*.966,2.859,z-r*.252],.029,bronze)
    })
 }
 lamp(0,2.871,z,0xff9b47,4.747,2.54);
 lamp(-2.03,4.312,-1.734,0xa6c1ff,1.679,1.884);
 lamp(2.65,2.071,-4.664,0x75fff2,2.183,1.628);
 resident(2,-4.42,-2.305,.104,.431)
}
function library(A){
 const {w,h,d,b,lamp,shade,resident}=A;
 shelf(A,.041,0,-d+.376,w-.826,h-.38,10);
 b(0,h-.174,-d+.82,w-.536,.039,.221,cream,0,1.14);
 for(let s of S){
   pendant(A,s*w*.248,2.919,-1.381,.391);
   lamp(s*2.301,3.616,-d+1.62,cream,3.171,1.833);
   lamp(s*2.041,2.611,-1.381,s>0?peach:wheat,2.173,1.539);
   palm(A,s*(w/2-.765),0,-1.92,1.135,0x427466)
 }
 sofa(A,.024,0,-2.065,3.729,jade);
 b(0,.113,-1.254,4.518,.061,2.027,0x69333a,3);
 b(-.174,.549,-1.11,2.253,.091,.736,bone,1);
 for(let s of S)b(-.174+s*.987,.324,-1.116,.128,.36,.639,oil);
 mug(A,.29,.6,-1.119);
 shade(0,-2.063,2.6,1.104);
 lamp(.2,2.841,-1.097,cream,2.36,2.675);
 resident(4,.73,-1.925,-.076,.476)
}
