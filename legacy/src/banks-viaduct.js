// Shared fixtures for the pedestrian viaduct, old quay and terminal.
import {random} from './sky.js';
const {cos,sin,PI}=Math;
const dark=0x17141e,iron=0x302632,bronze=0x865638,coping=0x84614e;
const pearl=[1.29,1.25,.849],amber=[1.443,.684,.165];

export function arches(kit,stone,span,n){
  const {box,quad,lathe,panel,brace,glow,mul}=kit;
  const length=n*span;
  const wear=random(88363461);
  function floorTile(a,b,p,q,y,id,c,d=c){
    stone.face([a,y,p],[b,y,p],[b,y,q],[a,y,q],id,c,d);
  }
  // The bridge is paved in smaller stones down the centre, with raised
  // sidewalks in the shelter of the railings and drains near the edge.
  for(let j=-1;j<=n;j++){
    const l=Math.max(-10,j*span),r=Math.min(length+10,(j+1)*span);
    for(let k=0;k<3;k++){
      const a=l+(r-l)*k/3,b=l+(r-l)*(k+1)/3;
      const tint=k===1?0x5e4342:0x644541;
      floorTile(a,b,-2.74,2.74,2.89,8,tint);
      for(const s of [-1,1]){
        floorTile(a,b,2.74*s,5.321*s,2.973,9,0x6d5244,s>0?0x885838:0x665044);
        floorTile(a+.287,a+.633,2.32*s,2.59*s,2.913,13,0x423638);
      }
      if(a<length-10.41)floorTile(a+.42,(a+b)*.5,-.057,.057,2.91,14,0xb38761);
    }
    for(const s of [-1,1]){
      const edge=2.744*s;
      panel((l+r)*.5,2.878,edge,r-l,.107,iron);
      floorTile(l,r,edge,edge+s*.143,2.983,13,coping);
    }
  }
  for(let j=0;j<2;j++)box(length*.5,2.993+j*.76,-5.038,length+17,.094,.126,iron);
  for(const p of [length-11,length+4.83]){
    for(let i=-2;i<=2;i++){
      floorTile(p,p+1.178,i*.879-.215,i*.879+.217,2.913,14,0xb79c85);
    }
  }
  for(let j=-5;j<=n*9+5;j++){
    const x=j*span/9;
    panel(x,2.969,-5.04,.094,.82,iron);
  }
  for(let i=0;i<n;i++){
    const mid=(i+.5)*span;
    // Suspension pins hold the three lanterns under a single arch.
    for(let j=-1;j<=1;j++){
      const x=mid+j*4.24,low=j===0?-.053:-1.542,top=j===0?.793:-.659,z=j===0?4.725:3.762;
      if(j)box(x,top,z,.071,.925,.079,bronze);
      for(const y of [low-.032,top-.024])box(x,y,z,.502,.078,.414,bronze);
      panel(x,low,z+.167,.059,top-low,iron);
    }
    for(let j=0;j<7;j++){
      const x=i*span+span*(j+.5)/7;
      panel(x,1.962,5.086,2.182,.196,0x382320);
      panel(x,2.161,5.302,2.048,.371,0x35212a);
      if(j===1||j===5){
        box(x,3.724,5.1,.536,.087,.5,bronze);
        box(x,3.347,5.1,.518,.065,.511,iron);
      }
    }
    // A matching sandstone arch toward the north-side footway.
    for(let j=0;j<12;j++){
      const p=(k,r,h)=>[mid-r*cos(k*PI/12),-2.37+h*sin(k*PI/12),-4.949];
      const c=mul(0x725243,.71+wear()*.361);
      quad(p(j,6.692,3.21),p(j+1,6.692,3.21),p(j+1,7.22,3.842),p(j,7.22,3.842),c);
    }
    stone.panel(mid,1.899,-5.032,span-.087,.451,9,0x865538);
    panel(mid,2.409,-5.312,span-.114,.155,0x5d4340);
    box(mid,2.839,-4.986,.486,1.051,.499,0x644433);
    lathe(mid,-4.986,[[3.851,.213],[3.955,.297,bronze],[4.468,.224,amber],[4.537,.318,iron],[4.761,0,bronze]],6);
    glow(mid,4.174,-5.147,mul(amber,.68),2.11);
  }
  for(let i=0;i<=n;i++){
    const x=i*span;
    // Two differently weathered waterlines. The abutments are only
    // submerged to the lower dark stain, which leaves the springer clear.
    for(const s of [-1,1]){
      const a=x+1.053*s;
      stone.face([a,-4.306,4.883],[a,-4.306,-4.883],[a,-2.386,-4.883],[a,-2.386,4.883],11,0x372b36,0x7b5247);
    }
    for(let j=0;j<4;j++){
      const v=(k,r,h)=>[x+cos(k*PI/4)*r,h,4.75+sin(k*PI/4)*r];
      const cap=(h,r,H,R,id,c,q)=>stone.face(v(j,r,h),v(j+1,r,h),v(j+1,R,H),v(j,R,H),id,c,q);
      cap(-4.329,1.538,-2.586,1.538,11,0x312837,0x715147);
      cap(-2.255,1.517,.267,1.255,9,0x644134,0x8e5c3d);
      cap(.295,1.248,1.568,.319,13,0x86583c,0x583831);
    }
    box(x,-1.814,6.178,.399,.854,.09,dark);
    for(let k=0;k<4;k++)panel(x-.071*(k%2),-1.687+k*.192,6.249,k%2?.136:.304,.051,0xcbb598);
    box(x,2.835,-5.027,.516,1.174,.512,0x5c413a);
    lathe(x,5.08,[[3.659,.415],[3.798,.447,coping],[3.846,.213,iron],
      [4.544,.102,bronze],[4.627,.286,iron],[4.699,.286,bronze],[4.994,.274,amber],
      [5.069,.361,bronze],[5.293,0,iron]],6);
    // Soot-black hinges and a bronze keystone under the cap.
    for(const s of [-1,1])brace(x,1.633,x+s*.656,2.016,5.103,.079,iron);
    stone.panel(x,2.842,5.529,1.013,.886,9,0x8a5438);
    panel(x,3.013,5.561,.582,.423,dark);
    panel(x,3.088,5.572,.221,.246,0xb4764a);
  }
}


// Both ends descend from the arched span to the original lower banks.
// Two flights, a landing and a split balustrade span each change of grade.
export function approaches(kit,stone,length){
  const {box,quad,glow,lathe}=kit;
  for(const s of [-1,1]){
    const x0=s<0?-10:length+10,base=s<0?-1.69:-1.253,count=s<0?14:12;
    const top=2.891,rise=(top-base)/(2*count),tread=.354,landing=1.729;
    const x=d=>x0+s*d;
    const pt=(d,y,z)=>[x(d),y,z];
    const step=(l,r,y)=>{
      stone.face(pt(l,y,3.84),pt(r,y,3.84),pt(r,y,-3.84),pt(l,y,-3.84),14,0x846558);
      if(r-l>.49)return;
      quad(pt(l,y,-3.84),pt(l,y,3.84),pt(l,y+rise,3.84),pt(l,y+rise,-3.84),0x483341,0x543d3c);
      quad(pt(r-.044,y+.009,3.84),pt(r,y+.009,3.84),pt(r,y+.009,-3.84),pt(r-.044,y+.009,-3.84),0x9c775b);
    };
    step(count*tread,count*tread+landing,top-.5*(top-base));
    box(x(-4.98),-4.432,0,9.947,7.231,10.388,0x382c34);
    for(const side of [-1,1]){
      const z=5.207*side;
      stone.face(pt(-9.923,-3.994,z),pt(-.021,-3.994,z),pt(-.021,2.738,z),pt(-9.923,2.738,z),11,0x392933,0x725448);
      box(x(-2.829),2.965,4.963*side,5.786,.727,.469,0x563d36);
      box(x(-2.811),3.668,4.963*side,5.875,.134,.613,0x805547);
      box(x(-.163),base-.171,side*4.513,.975,3.98-base,1.639,0x5a413b);
      box(x(-.163),3.756,side*4.513,1.125,.158,1.747,coping);
    }
    for(let k=0;k<2;k++){
      const d=k*(count*tread+landing),h=top-k*rise*count,e=d+count*tread,b=h-count*rise;
      for(let j=0;j<count;j++)step(d+j*tread,d+(j+1)*tread,h-(j+1)*rise);
      for(const side of [-1,1]){
        const inner=3.722*side,outer=4.544*side;
        for(const z of [inner,outer]){
          stone.face(pt(d,base-.234,z),pt(e,base-.234,z),pt(e,b+.751,z),pt(d,h+.751,z),9,0x433239,0x7a5844);
        }
        quad(pt(d,h+.751,inner),pt(d,h+.751,outer),pt(e,b+.751,outer),pt(e,b+.751,inner),0x846451);
        if(k===0)box(x(e+landing*.5),base-.289,side*4.133,landing+.11,b-base+1.043,.838,0x513838);
        const a=x(e),z=side*4.133;
        box(a,base-.248,z,.661,b-base+1.231,1.034,0x653f35);
        box(a,b+.957,z,.794,.145,1.099,coping);
        lathe(a,z,[[b+1.065,.149],[b+1.175,.173,bronze],[b+1.463,.137,amber],[b+1.591,0,iron]],5);
        glow(a,b+1.285,z,amber,1.136);
      }
      box(x(d),h-.174,0,.109,1.088,.089,bronze);
      box(x(e),b-.182,0,.109,1.092,.089,bronze);
      for(const z of [-.037,.037])
        quad(pt(d,h+.786,z),pt(e,b+.786,z),pt(e,b+.887,z),pt(d,h+.887,z),bronze);
      quad(pt(d,h+.887,-.037),pt(e,b+.887,-.037),pt(e,b+.887,.037),pt(d,h+.887,.037),coping);
      if(!k)box(x(e+landing*.5),b+.789,0,landing+.042,.09,.091,bronze);
    }
  }
}

export function quayWalk(kit,stone){
  const {box,quad,frame,panel,glow,mul}=kit;
  frame();
  // The same paving turns away at the old bell tower. Dark expansion
  // joints and rain damage lie below its dock wall.
  for(let j=0;j<19;j++){
    const x=-156+j*122/19,w=122/19;
    stone.panel(x+w*.5,-4.331,-355.961,w,5.183,12,0x493339,0x5c3c36);
    for(let k=0;k<4;k++){
      const z=-355.614-6.83*k;
      stone.face([x,1.687,z],[x+w,1.687,z],[x+w,1.687,z-6.83],[x,1.687,z-6.83],
        k===0?8:9,k===0?0x7c5744:0x514043,k===0?0x6a4a41:0x59433c);
    }
    if(j%4===1){
      const a=x+w*.5;
      box(a,1.692,-363.654,3.924,.586,1.195,0x654338);
      box(a,2.211,-363.654,4.088,.142,1.327,bronze);
      for(let i=-2;i<=2;i++)box(a+.786*i,2.362,-363.654,.794,.496+.092*cos(i*2),1.06,0x213431);
    }
    if(j%2===0){
      const a=x+3.98;
      panel(a,-1.091,-355.368,.487,.217,mul(pearl,.38));
      glow(a,-.971,-355.156,mul(pearl,.261),1.98);
    }
  }
  for(const z of [-362.151,-359.181])
    quad([-155.91,1.72,z],[-34.011,1.72,z],[-34.011,1.72,z-.108],[-155.91,1.72,z-.108],0x99714e);
}

export function steelwalk(kit,stone,length,n){
  const {box,panel,brace,quad,mul}=kit;
  const pitch=length/n;
  for(let i=0;i<n;i++){
    const x=i*pitch,u=x+pitch*.5;
    stone.panel(u,-4.216,10.812,pitch-.073,2.225,12,0x211e2a,0x493336);
    stone.panel(u,-1.739,10.871,pitch-.091,.909,13,0x403035,0x292330);
    stone.panel(x,-4.114,10.981,.449,2.786,11,0x392637,0x644031);
    stone.panel(x,-1.453,6.457,.929,1.78,9,0x302633,0x534044);
    stone.panel(x,.509,6.661,1.674,.627,13,0x322631,0x4a3840);
    stone.panel(x,2.051,6.775,.268,3.196,13,0x312731,0x42313a);
    for(const dir of [-1,1]){
      const a=x+dir*.333,b=x+1.541*dir;
      const c=0x42323a;
      brace(a,-.287,b,1.121,6.59,.092,c);
      brace(a,-.187,b,1.121,-6.59,.09,c);
      if(i%3===1){
        const u=x+dir*.318;
        box(u,-4.48,11.054,.067,3.928,.1,0x68463a);
      }
    }
    if(i%3===1)for(let k=0;k<8;k++)panel(x,-3.91+k*.421,11.109,.664,.079,k===7?0xbd8743:0x745142);
    if(i%4===0||i%4===2){
      for(const d of [-1,1])box(u+d*1.237,-4.323,11.074,.476,2.626,.356,0x1b1823);
      for(const d of [-1,1])panel(u+d*1.237,-2.06,11.263,.489,.119,0x977049);
    }
    for(let j=0;j<3;j++){
      const a=x+.842+j*1.391,b=a+.541;
      const q=mul(0xab8755,.243+.317*sin(i+j)**2);
      quad([a,-1.687,8.334],[b,-1.687,8.334],[b+.177,-1.687,8.56],[a+.177,-1.687,8.56],q);
    }
    for(const v of [x+1.134,x+pitch-1.16]){
      panel(v,2.186,6.409,.056,2.847,0x463843);
      panel(v,2.198,6.416,.086,.331,0x684d3f);
    }
    if(i%4!==0){
      const xx=x+pitch*.5;
      panel(xx,2.227,6.395,pitch-.677,.086,0x5a443b);
      for(let j=-2;j<=2;j++)panel(xx+j*1.469,2.322,6.395,.066,.469,iron);
    }
  }
}
