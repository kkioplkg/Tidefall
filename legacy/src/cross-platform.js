import {Part,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,cream,teak,enamel,
  gold,peach,pearl,sky,mint,ice,metal,concrete,timber,glazing,light,tile,grate,lamp,PI,S,lerp,nudge} from './auric-kit.js';
import {stops,deck as y,lip as z,head,rail,carAt} from './crosstown.js';
const {abs,min,max,cos,sin}=Math;
const width=9.701,pillar=5.817;

// North-side platforms have alternating high and low eaves. A crease at
// the rear edge separates the clear part of the roof from the copper caps.
function wing(h,q,g,x,i,c,bulb,block){
 const P=lamp(pearl,2.347),C=lamp(c,1.956);
 const axis=[-10.541,-7.883,-5.817,-3.472,-1.913,0,1.913,3.472,5.817,7.883,10.541];
 // Each bay has a separate horizontal apron and truss chord. Lamellae
 // follow real folds and meet at the exact same set of section vertices.
 const point=(u,j)=>{
   const a=abs(u),e=max(0,(a-pillar)/4.724),r=max(0,1-a/5.817),f=max(0,1-a/3.472);
   const b=.673*e+1.264*r+.42*f;
   const Y=[5.624+.864*b,5.114+b,4.805+.864*b,5.371+.817*b,5.172+.311*b];
   const Z=[head+.393+.669*e+1.075*r,z+4.627,z+2.564,z-.686,z-4.8];
   return [x+u,y+Y[j],Z[j]]
 };
 const top=(a,v)=>nudge(a,0,v,0);
 for(let j=1;j<axis.length;j++){
    const a=axis[j-1],b=axis[j];
    for(let k=0;k<4;k++){
       const A=point(a,k),B=point(b,k),D=point(a,k+1),E=point(b,k+1);
       if(k===1||k===3){
          g.q(A,B,E,D,i===0?peach:sky,11);
          q.trim(lerp(A,B,.5),lerp(D,E,.5),.066,alloy)
       }else{
          h.q(A,B,E,D,k===0?0x374557:iron);
          h.q(top(A,-.111),top(B,-.111),top(E,-.111),top(D,-.111),k===0?teak:enamel,k===0?timber:metal);
          for(let j=1;j<=6;j++){
             const m=j/7;
             q.trim(top(lerp(A,B,m),-.141),top(lerp(D,E,m),-.141),.041,bronze)
          }
       }
       h.trim(A,D,.197,bronze);
       q.trim(top(A,.131),top(D,.131),.064,alloy);
       if(k!==1)q.trim(top(A,-.174),top(D,-.174),.064,k===0?P:C,light);
       if(j===axis.length-1)h.trim(B,E,.229,brass);
       h.trim(A,B,.229,k===0?bronze:ink);
       if(k===0||k===4-1){
           h.beam(top(A,-.228),top(B,-.228),.218,.214,ink);
           h.trim(top(A,-.369),top(B,-.369),.078,C,light);
           q.trim(top(A,.137),top(B,.137),.058,brass)
       }
       if(k===3)h.trim(D,E,.162,brass)
    }
 }
 for(const s of S){
    const x0=x+s*pillar,Z=z+5.134,T=y+4.721;
    block(x0-.307,x0+.307,Z-.288,Z+.288);
    h.box(x0,y+2.21,Z,.379,4.462,.402,iron);
    h.box(x0,y+.6,Z,.626,1.204,.646,slate,concrete);
    h.box(x0,y+1.201,Z,.636,.091,.674,brass);
    h.box(x0,y+1.274,Z,.412,.084,.42,copper);
    h.led(x0,y+2.48,Z+.221,.109,2.282,.048,c,1.54);
    for(const r of S){
       h.trim([x0,y+2.642,Z],[x0+r*2.338,T+.269,Z],.255,bronze);
       h.trim([x0,y+2.517,Z+.141],[x0+r*2.339,T+.172,Z+.141],.054,C,light);
       h.trim([x0+r*.198,y+3.728,Z],[x0+r*.198,T+.181,z+2.525],.143,brass);
       h.trim([x0+r*.198,y+3.397,Z],[x0+r*.198,T+.316,head+.321],.176,brass)
    }
    for(let j=-1;j<2;j++)h.trim([x0+j*.16, T-.327,head+.167],[x0+j*.16,T,z+2.523],.139,alloy);
    h.trim([x0,y+3.411,Z],[x0,T,rail-2.819],.236,bronze);
    h.trim([x0,y+4.046,Z],[x0,T+.257,z+1.572],.147,ink);
    h.box(x0,T-.09,z+2.89,.456,.264,7.434,bronze);
    h.led(x0,T-.24,z+2.893,.173,.042,7.334,pearl,1.656);
    bulb(x0,y+4.221,z+3.418,c,1.223,7.81,6.116,7.45)
 }
 // An illuminated station name hangs on the street face and a destination
 // board reads from the platform. The stair opening stays unobstructed.
 const Y=y+4.694,Z=head+.418;
 for(const t of S){
    const u=x+t*2.532;
    h.box(u,Y+.878,Z,.141,2.01,.192,alloy);
    h.box(u,Y+.97,Z+.702,.112,2.19,.096,bronze);
    h.trim([u,Y+.936,Z],[u,Y+1.774,Z+.887],.104,bronze)
 }
 h.box(x,Y,Z,5.996,1.79,.639,ink);
 h.box(x,Y,Z+.316,5.916,1.724,.097,brass);
 h.labelRect(36+i,x,Y,Z+.368,5.801,1.607,1.748);
 h.labelRect(i?20:21,x,Y,Z-.324,5.872,1.607,1.279,PI);
 h.led(x,Y-.914,Z,5.115,.049,.334,pearl,2.064);
 bulb(x,y+3.35,head-.059,pearl,.829,5.17,4.822,5.416)
}
function rails(h,q,g,x,c){
 const front=head-.081,back=z+.094;
 // 3D tactile route and material joints. The two rows of studs stop at
 // the boarding marks, with a transverse guide strip to the stair.
 for(let j=-4;j<=4;j++)q.box(x+j*2.031,y+.004,z+3.581,.018,.016,7.161,ink);
 for(let j=1;j<=5;j++)q.box(x,y+.006,z+.615+1.213*j,19.14,.014,.018,iron);
 h.box(x,y+.011,z+.319,19.152,.029,.507,0x383640);
 h.box(x,y+.009,z+.926,19.153,.03,.096,brass);
 h.led(x,y+.034,z+.555,19.194,.026,.046,c,.893);
 for(const s of S){
    const a=x+s*width;
    h.box(a,y+.631,(front+back)*.5,.086,.082,front-back,bronze);
    h.box(a,y+1.178,(front+back)*.5,.093,.077,front-back,brass);
    g.q([a,y+.11,back],[a,y+.11,front],[a,y+1.131,front],[a,y+1.131,back],c,11);
    for(let j=0;j<=4;j++)h.box(a,y+.591,back+(front-back)*j/4,.089,1.203,.107,ink);
    for(const [f,m] of [[front,2.082],[back,1.217]]){
       const b=x+s*m,u=(b+a)*.5,d=abs(a-b);
       h.box(u,y+.132,f,d,.25,.119,slate);
       h.box(u,y+1.127,f,d,.096,.089,brass);
       h.led(u,y+1.051,f,d-.11,.037,.079,c,.857);
       g.q([a,y+.136,f],[b,y+.136,f],[b,y+1.077,f],[a,y+1.077,f],ice,11);
       for(let j=0;j<=5;j++){
          const X=b+(a-b)*j/5;
          h.box(X,y+.567,f,.087,1.134,.107,bronze);
          if(j===0){
             h.box(X,y+.58,f,.243,1.159,.211,iron);
             h.led(X,y+1.206,f,.209,.052,.181,pearl,1.716)
          }
       }
    }
    for(let j=0;j<47;j++){
       const u=x+s*(1.612+j*.164);
       q.box(u,y+.041,z+.314,.067,.027,.245,brass)
    }
    for(let j=0;j<15;j++)q.box(x+.861*s,y+.034,z+1.166+j*.324,.061,.043,.219,bronze);
    for(let j=0;j<3;j++)for(let k of S){
       const v=z+1.192+j*.367;
       q.trim([x,y+.034,v],[x+k*.42,y+.034,v+.266],.051,lamp(c,.934),light)
    }
 }
}
function waitroom(h,q,x,i,c,block,bulb){
 for(const s of S){
   const X=x+4.046*s,Z=head-.657;
   block(X-1.11,X+1.11,Z-.31,Z+.31);
   for(let a of S){
      h.box(X+a*.816,y+.216,Z,.147,.449,.49,bronze);
      h.box(X+a*.817,y+.607,Z+.197,.109,.698,.105,alloy)
   }
   h.box(X,y+.357,Z,2.19,.102,.513,night);
   for(let j=-2;j<=2;j++){
      h.box(X,y+.456,Z+j*.108,2.257,.073,.097,0xb97346,timber);
      q.box(X,y+.853+.067*j,Z+.231,2.246,.058,.071,teak,timber)
   }
   for(const a of S)h.box(X+a*1.061,y+.578,Z,.078,.234,.521,bronze);
   h.led(X,y+.284,Z-.252,2.051,.043,.026,c,.93);
   bulb(X,y+1.12,Z-.571,pearl,.483,2.63,2.804,3.612);
   const b=x+s*7.918;
   for(let k of S)h.box(b+1.213*k,y+1.228,Z,.104,2.448,.119,bronze);
   h.box(b,y+1.782,Z,2.748,1.253,.163,iron);
   h.labelRect(2,b,y+1.783,Z+.085,2.611,1.116,1.429);
   h.labelRect(36+i,b,y+1.783,Z-.085,2.611,1.116,1.24,PI);
   block(b-1.327,b+1.327,Z-.077,Z+.077)
 }
}
export function platforms(work){
 const {block,add,bulb}=work;
 for(const [i,x] of stops.entries()){
    const h=new Part(),q=new Part(),g=new Part(),c=i?sky:peach;
    wing(h,q,g,x,i,c,bulb,block);
    rails(h,q,g,x,c);waitroom(h,q,x,i,c,block,bulb);
    bulb(x,y+3.949,z+.129,c,1.33,8.23,6.51,6.984);
    add(h,'11 · split eaves '+i,213);
    add(q,'11 · strips '+i,81);
    add(g,'11 · skylight '+i,138,{glass:true})
 }
}
