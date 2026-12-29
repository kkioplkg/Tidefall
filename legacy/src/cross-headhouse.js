import {Part,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,stone,teak,enamel,
   gold,peach,pearl,sky,mint,ice,metal,concrete,glazing,light,grate,lamp,tau,PI,S} from './auric-kit.js';
import {stops,street,deck,lip,head,foot,ramps,step,going,landing} from './crosstown.js';

const w=9.728,ap=1.889;
// Both flights share the height function with the walking camera, including
// the horizontal mid-landing. Timber handrails return into the end posts.
function stair(h,q,x,c,block,bulb){
 const drop=ramps*going,rise=ramps*step;
 const slope=(x,z,y,Z,Y,s)=>{
   const X=x+s*1.978;
   const p=(dx,r,z)=>[X+dx*s,r,z];
   const lo=street-.24;
   for(const dx of [-.123,.123]){
      h.q(p(dx,lo,z),p(dx,lo,Z),p(dx,Y+.153,Z),p(dx,y+.153,z),slate,concrete)
   }
   for(const [v,f] of [[y,z],[Y,Z]]){
      h.q(p(-.123,lo,f),p(.123,lo,f),p(.123,v+.153,f),p(-.123,v+.153,f),iron,concrete)
   }
   const rod=(m,d,a,r,k,f=metal)=>h.beam(p(a,y+r,z),p(a,Y+r,Z),m,d,k,f);
   rod(.131,.308,0,.178,iron);
   rod(.062,.273,0,.283,brass);
   rod(.058,.084,-.092,1.044,brass);
   rod(.033,.028,-.092,.988,lamp(c,1.67),light);
   rod(.078,.177,.047,.729,bronze);
   rod(.033,.052,.109,.685,lamp(c,1.461),light);
   const n=Math.ceil((z-Z)/1.33);
   for(let i=0;i<n;i++){
      let j=i/n,r=y+j*(Y-y),e=z+j*(Z-z);
      q.box(X,r+.637,e,.104,.774,.089,alloy);
      q.box(X-s*.049,r+1.043,e,.164,.118,.079,brass);
      if(r>street+.47){
        h.box(X+s*.13,(r+street-.236)/2,e,.107,r-street-.28,.15,iron);
        q.led(X+s*.193,(r+street-.236)/2,e,.027,Math.max(.017,r-street-.717),.044,c,.616)
      }
   }
 };
 for(let r=0;r<2;r++){
    const z=foot-r*(drop+landing),y=street+rise*r;
    if(!r)h.box(x,y+rise-.152,z-drop-landing*.5,3.785,.302,landing+.02,stone,concrete);
    for(let j=1;j<=ramps;j++){
       const H=y+step*j,a=z-(j-.5)*going;
       h.box(x,H-.142,a,3.764,.284,going+.014,j%4===0?0x89868e:0x696979,concrete);
       q.box(x,H-.026,a+.125,3.729,.052,.061,j%4===0?bronze:slate);
       const M=j===1||j===ramps;
       if(M||j%3===0){
           for(const s of S)h.led(x+1.547*s,H-.057,a+.151,M?.535:.347,.026,.023,c,M?1.47:.86)
       }
    }
    for(const s of S){
       slope(x,z,y,z-drop,y+rise,s);
       if(!r)slope(x,z-drop,y+rise,z-drop-landing,y+rise,s)
    }
    bulb(x,y+2.13,z-drop*.5,c,.621,4.19,3.674,6.65)
 }
 for(const s of S){
   const X=x+s*1.985;
   block(X-.167,X+.167,head-.075,foot+.189);
   for(const [y,z] of [[street,foot],[deck,head]]){
     h.box(X,y+.563,z,.367,1.156,.317,ink);
     h.box(X,y+1.154,z,.383,.102,.337,brass);
     h.led(X,y+1.24,z,.284,.058,.279,pearl,1.714)
   }
   q.trim([x+s*1.761,street+.032,foot],[x+s*1.761,street+.032,foot+1.283],.039,brass)
 }
}
function flanks(h,q,x,s,c,bulb){
  const X=x+s*6.008,Z=head+.083;
  h.box(X,8.338,Z,7.387,6.56,.344,ink);
  h.box(X,8.35,Z+.204,6.91,5.639,.087,bronze);
  h.box(X,8.35,Z+.263,6.724,5.46,.056,night);
  h.box(X,8.711,Z+.305,6.191,4.403,.021,slate,grate);
  for(let i=-7;i<=7;i++){
     const a=X+i*.413;
     const k=Math.abs(i)*.191;
     q.box(a,8.57,Z+.391,.132,4.679,.162,i%3===0?copper:alloy);
     q.led(a+.044,8.549,Z+.48,.033,2.852-k,.024,c,.912)
  }
  // The nameplate is set in the fluting, on a rigid brass mounting.
  h.box(X,8.42,Z+.514,3.57,1.791,.275,ink);
  h.box(X,8.42,Z+.662,3.494,1.713,.078,brass);
  h.labelRect(s===-1?x< -150?36:37:x< -150?21:20,X,8.42,Z+.705,3.398,1.62,1.367);
  for(let s of S){
     h.box(X+s*3.67,8.309,Z+.15,.601,6.315,.581,slate,concrete);
     h.led(X+s*3.53,8.643,Z+.459,.057,5.227,.048,c,1.611);
     q.box(X+s*3.67,5.462,Z+.166,.717,1.617,.802,iron)
  }
  h.box(X,5.121,Z+.314,7.611,1.032,.723,iron);
  h.led(X,5.683,Z+.486,7.158,.072,.242,c,.947);
  bulb(X,7.71,Z+1.067,c,.921,5.238,5.416,5.63);
}
function foundation(h,q,x,index,c,bulb,block){
 const D=head-lip,mid=(head+lip)/2;
 h.box(x,street+3.651,mid,w*2,7.382,D,iron,concrete);
 h.box(x,deck-.745,mid,2*w+.11,.351,D+.077,bronze);
 h.box(x,deck-.423,mid+.142,2*w+.181,.487,D+.233,ink);
 h.led(x,deck-.518,head+.265,2*w+.08,.069,.112,c,1.822);
 h.box(x,deck-.154,mid+.095,2*w+.098,.308,D+.161,0x9e989a,concrete);
 for(const s of S){
    const b=x+s*w;
    // Stop walking at the sides of the riser, including the lower floor.
    block(b-.134,b+.134,lip-.14,head+.236);
    block(Math.min(b,x+s*ap),Math.max(b,x+s*ap),head-.124,head+.774);
    flanks(h,q,x,s,c,bulb);
    h.box(b,8.456,mid,.121,6.027,6.463,slate,grate);
    h.box(b,5.372,mid,.386,1.532,D,ink);
    for(let j=-3;j<=3;j++){
       const z=mid+j*.929;
       h.box(b+s*.122,8.286,z,.197,6.521,.216,j%2?bronze:slate);
       if(j%2===0)h.led(b+s*.228,8.531,z,.034,4.881,.043,c,.849)
    }
    h.led(b+s*.12,deck-.53,mid,.086,.058,D,c,1.834)
 }
}
export function headhouses(work){
 const {block,add,bulb}=work;
 for(const [i,x] of stops.entries()){
   const h=new Part(),q=new Part(),c=i?sky:peach;
   foundation(h,q,x,i,c,bulb,block);
   stair(h,q,x,c,block,bulb);
   add(h,'11 · '+(i?'eastern':'western')+' steps',203);
   add(q,'11 · nosings '+i,71)
 }
}
