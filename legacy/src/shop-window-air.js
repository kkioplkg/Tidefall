// The easterly breeze is visible in the suspended kite and the purifier.
// The three glazed barrel roofs of 26 are repeated as intake bays at grade.
import {metal,timber,concrete,grate,light,lit,brass,copper,ivory,tin,ink,iron,silver,either,tau} from './north-engine.js';
import {lamp,bench,mechanism,rim,stool,herb,bronze,teal,cream,ash,ecume,maple,papaya} from './shop-window-fittings.js';
const {sin,cos,PI}=Math;
const indigoTint=0x38495e,slateBlue=0x303e68,teak=0x764031,blush=0xed6b55,gold=0xe9a55f,foam=0x98ffe5,plum=0x6a5387;

function sail(h,H,paint,lightTone){
 const top=[0,0,0],bot=[0,-1.14*H,.017],ridge=[0,-.479*H,.197*H];
 for(const e of either){
   const tip=[e*.636*H,-.422*H,-.011];
   const mid=[e*.257*H,-.461*H,.152*H];
   const a=e===1?paint:cream,b=e===1?lightTone:paint;
   h.tri(top,tip,mid,a,concrete);
   h.tri(mid,tip,bot,b,concrete);
   h.tri(top,mid,ridge,e===1?lightTone:paint,concrete);
   h.tri(mid,ridge,bot,e===1?paint:lightTone,concrete);
   for(const p of [top,bot])h.trim(p,tip,H*.013,bronze);
   h.trim(ridge,tip,H*.019,cream);
   h.trim(top,mid,H*.012,ash)
 }
 h.trim(top,ridge,H*.021,copper);
 h.trim(ridge,bot,H*.019,copper);
 h.disk(0,ridge[1],ridge[2]+.017,.068*H,.061,brass,metal,9);
 const at=j=>[H*.067*sin(j*1.497),bot[1]-H*.076*j,.046];
 for(let j=1;j<=4;j++){
   const [u,y,z]=at(j);
   h.trim(at(j-1),at(j),.011,cream);
   for(const e of either)h.tri(at(j),[u+e*H*.091,y+H*.026,z],[u+e*H*.088,y-H*.041,z+.057],
      j%2?lightTone:paint,concrete)
 }
}

export function kite(room){
 const {s,d}=room;
 s.box(0,2.089,-3.629,9.907,2.923,.135,0x1d374d,grate);
 s.box(0,3.398,-1.928,9.246,.141,.182,teak);
 s.box(0,3.473,-3.091,9.118,.134,.112,teak);
 for(let j=-2;j<=2;j++){
    s.box(j*1.294,3.47,-2.423,.097,.119,1.553,teak);
    d.lamp(j*1.294,3.397,-2.623,.036,.033,.731,foam,.672)
 }
 for(const e of either){
    s.trim([e*4.298,.598,-3.291],[e*.071,3.406,-3.291],.072,bronze);
    s.trim([e*4.295,3.41,-3.294],[e*.128,.581,-3.294],.056,tin);
    for(let k=0;k<4;k++){
       const x=e*(1.527+k*.758),y=2.663+.41*sin(k*2.016);
       d.trim([x,y,-3.079],[x,3.498,-3.079],.014,ivory);
       s.place(x,y,-3.079,e*.145,()=>sail(s,.464+.064*cos(k*.973),k%2?teal:blush,k%2?foam:gold))
    }
    lamp(room,e*2.107,3.355,-1.557,.243,foam)
 }
 mechanism(room,'sail',0,3.321,-1.928,h=>{
   h.box(0,-.054,0,.042,.148,.036,brass);
   h.place(0,-.138,0,.006,()=>sail(h,1.631,0x208c91,0xface7f))
 },(m,t,a)=>{
   m.rotation.y=a-.184+.212*sin(t*.939);
   m.rotation.z=.082*sin(t*.675)+.017*cos(t*.319)
 });
 for(const e of either){
    const x=3.732*e;
    bench(room,x,1.261,-1.545,2.324,1.411,teak);
    s.box(x,1.281,-1.532,2.156,.036,1.193,0x31524b);
    if(e<0){
       // Rolls of coloured silk wound around hollow cardboard cores.
       for(let j=0;j<7;j++){
          const X=x-.852+.276*j,H=.618+.411*cos(j*1.273),z=-1.783-.146*cos(j*.795);
          s.cylinder(X,1.298+.5*H,z,.118,H,[teal,blush,cream,slateBlue][j%4],concrete,10);
          d.cylinder(X,1.301+H,z,.046,.097,maple,metal,9);
          d.cylinder(X,1.35+H,z,.028,.006,ink,metal,8);
          d.cylinder(X,1.352+.224*H,z,.121,.058,brass,metal,9)
       }
       for(let k=0;k<3;k++)d.box(x,1.323+k*.049,-1.227,1.577-.087*k,.047,.341,k%2?blush:cream,concrete)
    }else{
       for(let k=0;k<4;k++){
          const X=x+.152*k-.73,z=-1.122-.087*sin(k*5.43);
          s.cylinder(X,1.423,z,.061,.226,k%2?blush:foam,grate,8);
          for(const side of either)d.cylinder(X,1.428+.108*side,z,.079,.032,bronze,metal,8)
       }
       s.box(x+.291,1.387,-1.797,1.213,.167,.627,ink);
       s.cylinder(x+.798,2.22,-1.824,.023,.261,gold,metal,7);
       s.cylinder(x+.798,2.21,-1.824,.093,.162,blush,grate,9);
       d.trim([x+.798,2.279,-1.753],[x-.098,2.077,-1.736],.006,cream);
       for(let i=0;i<4;i++)d.box(x+.181+.053*i,1.951,-1.534,.022,.17,.047,bronze);
       d.box(x+.294,1.335,-1.476,.767,.029,.039,bronze);
       d.box(x-.081,1.854,-1.512,.147,.065,.051,lit(foam,.981),light);
       s.box(x+.698,1.719,-1.813,.303,.63,.427,teal);
       s.box(x+.339,1.961,-1.765,1.045,.259,.436,teal);
       s.disk(x+.699,1.896,-1.526,.157,.096,copper,metal,12);
       d.band(x+.699,1.896,-1.459,.082,.138,.029,brass,metal,12);
       d.box(x-.081,1.681,-1.688,.028,.368,.023,silver);
       d.box(x-.082,1.498,-1.687,.219,.03,.174,ivory);
       d.box(x-.095,1.492,-1.53,.621,.023,.211,papaya,concrete)
    }
 }
 stool(s,d,2.031,-1.089,blush);
 // A shallow rack for spare rods sits behind the rolling cutter.
 s.box(0,.682,-2.883,3.291,.219,.623,teak,timber);
 for(let j=0;j<6;j++){
    const x=(j-2.5)*.527;
    d.box(x,.679,-2.562,.393,.137,.022,indigoTint);
    d.box(x,.704,-2.54,.151,.032,.028,brass)
 }
 for(const e of either){
    s.trim([e*.86,.596,-.837],[e*.86,1.12,-.837],.065,copper);
    s.box(e*.86,.593,-.837,.188,.053,.453,teak,timber)
 }
 s.cylinder(0,.861,-.833,.223,1.714,teal,grate,16,'x');
 for(const e of either){
   s.cylinder(.764*e,.861,-.833,.278,.047,bronze,metal,14,'x');
   d.cylinder(.866*e,.861,-.833,.086,.223,ivory,metal,9,'x')
 }
}

function windTunnel(room){
 const {s,d}=room;
 for(const x of [-3.486,0,3.486]){
   const R=x===0?1.438:1.183,H=x===0?2.021:1.951;
   for(let j=0;j<12;j++){
      const a=PI*j/12,b=a+PI/12;
      const point=(a,z)=>[x+R*cos(a),H+R*sin(a),z];
      const l=point(a,-3.48),L=point(b,-3.48),r=point(a,-1.392),U=point(b,-1.392);
      s.q(l,L,U,r,j%2?0x464060:slateBlue,metal);
      s.trim(r,U,.119,0x9278b0);
      d.trim(l,r,.045,brass);
      d.trim([r[0],r[1],r[2]+.063],[U[0],U[1],U[2]+.063],.024,lit(j%3?0xcab6ff:0xffaa78,1.327),light)
   }
   for(const e of either){
      const u=x+R*e;
      s.box(u,(H+.567)*.5,-1.398,.119,H-.56,.119,plum);
      s.box(u,(H+.577)*.5,-2.51,.084,H-.576,2.184,0x2c2f4a,grate);
      d.lamp(u,(H+.696)*.5,-1.33,.023,H-.692,.023,0xbba3e2,1.284)
   }
 }
}

export function gale(room){
 const {s,d}=room;
 windTunnel(room);
 s.box(0,.744,-2.03,2.674,.346,1.331,slateBlue,grate);
 s.box(0,.65,-1.349,2.727,.039,.062,brass);
 for(const e of either){
   s.trim([1.189*e,.901,-2.089],[.827*e,1.467,-2.089],.112,tin);
   s.box(e*1.131,.804,-1.348,.284,.141,.063,ink);
   d.lamp(e*1.131,.809,-1.308,.134,.041,.021,0xb894ff,1.049);
   for(let j=0;j<3;j++)d.box(e*(.408+j*.142),.786,-1.364,.046,.132,.045,brass);
   s.pipe([[e*.746,.866,-2.6],[e*.942,1.072,-2.67],[e*1.249,1.137,-2.692],[e*1.244,1.981,-2.692],
      [e*1.044,2.074,-2.479]],.063,plum,metal,11,7)
 }
 s.box(0,.804,-1.34,.447,.173,.094,ink);
 for(let i=-2;i<=2;i++)d.lamp(i*.072,.788,-1.279,.036,.061+.036*sin(i+1.095),.028,foam,.861);
 s.disk(0,2.083,-2.309,1.182,.662,ink,metal,30);
 s.disk(0,2.083,-1.966,1.052,.071,0x223054,grate,28);
 s.turn(0,2.083,-1.952,[[1.17,-.098],[1.17,.264],[1.01,.264],[1.01,-.098]],copper,metal,32);
 rim(s,0,2.083,-1.69,1.157,.132,copper,metal,32);
 s.band(0,2.083,-1.618,1.062,1.116,.034,lit(0x8beff1,1.25),light,36);
 mechanism(room,'rotor',0,2.083,-1.798,h=>{
   for(let j=0;j<7;j++){
      const a=tau*j/7;
      const at=(r,b,z)=>[r*cos(a+b),r*sin(a+b),z];
      const A=at(.162,-.144,0),B=at(.26,.325,-.047),C=at(.669,.741,-.049),
        D=at(.949,.608,-.021),E=at(.993,.203,.073),F=at(.741,.184,.062);
      h.q(A,B,C,F,0x516588,metal);h.q(C,D,E,F,0x7e9eae,metal);
      h.trim(A,F,.026,silver);h.trim(F,E,.023,brass);
      h.trim(D,E,.033,lit(0xffaf86,1.059),light)
   }
   h.disk(0,0,.012,.236,.233,bronze,metal,14);
   for(let i=0;i<3;i++)h.radial(0,0,.139,tau*i/3,.053,.173,.042,.031,ivory)
 },(m,t)=>m.rotation.z=.538*t+.224*sin(.713*t));
 for(let i=0;i<3;i++)d.band(0,2.083,-1.551,.361+i*.248,.376+i*.248,.029,iron,metal,32);
 for(let i=0;i<9;i++)d.radial(0,2.083,-1.526,tau*i/9,.07,1.161,.017,.036,tin);
 s.disk(0,2.083,-1.501,.142,.084,brass,metal,12);
 for(const side of either){
   const U=3.504*side;
   lamp(room,U,3.027,-2.173,.252,0xd1b7ff);
   bench(room,U,1.116,-2.347,1.927,1.177,0x545076);
   for(let j=0;j<3;j++){
      const x=U+.556*(j-1),H=1.714+.243*(j%2)+.16*sin(j*2.971+side);
      s.cylinder(x,1.184,-2.192,.263,.121,iron,metal,11);
      s.cylinder(x,(1.215+H)*.5,-2.192,.214,H-1.215,j%2?teal:plum,grate,12);
      s.cylinder(x,H,-2.192,.252,.091,copper,metal,11);
      s.disk(x,1.392,-1.977,.099,.083,ivory,metal,12);
      d.radial(x,1.392,-1.92,j*1.334+.471,0,.081,.023,.021,iron);
      d.box(x,H-.058,-1.951,.173,.037,.026,brass);
      s.pipe([[x,H,-2.192],[x,H+.204,-2.192],[x,H+.315,-2.561],[x,H+.315,-3.464]],.044,brass,metal,9,7)
   }
   for(const e of either){
      const x=side*3.56+e*.399;
      s.box(x,.905,-.843,.613,.665,.576,0x383853,grate);
      for(let i=0;i<4;i++)d.box(x,.716+i*.112,-.536,.514,.037,.067,i%2?brass:tin);
      s.lamp(x,1.112,-.545,.319,.041,.039,0x8fe5de,.746);
      herb(room,x,1.238,-.847,.118,teal)
   }
 }
}
