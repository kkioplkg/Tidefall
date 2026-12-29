import {Press,lit,metal,grate,concrete,light,storeGlass,iron,ink,slate,tin,brass,copper,ivory,tau,either as S} from './north-engine.js';
import {sign} from './north-type.js';
const {sin,cos,round,ceil,PI,hypot,max,min,atan2}=Math;
const oxide=0xad503d,brick=0x783537,blue=0x245267,salt=0x976960,dim=0x252638,peach=0xff9663,mint=0x89ffd7,frost=0x7ec4f7;
function plant(h,d){
   const y=4.621;
   h.box(0,3.251,-2.852,16.717,2.761,8.163,iron,grate);
   h.box(0,y+.106,-2.831,16.871,.217,7.336,salt,concrete);
   h.box(0,y+3.135,-6.514,16.732,6.247,.571,iron,grate);
   for(let s of S){
      h.box(s*8.12,y+3.124,-3.041,.433,6.279,6.949,brick,grate);
      for(let j=0;j<5;j++){
         const z=j*1.313-5.994;
         h.box(s*8.316,y+3.652,z,.178,4.885,1.237,iron);
         d.box(s*8.409,y+3.652,z,.074,3.951,.824,blue,grate);
         d.lamp(s*8.458,y+5.037,z,.048,.083,.779,peach,1.215)
      }
   }
   for(let i=-1;i<=1;i++){
      const u=i*5.244;
      h.box(u,y+3.202,-3.868,4.889,6.221,.341,blue,grate);
      h.box(u,y+3.356,-3.582,3.789,4.334,.362,ink,grate);
      h.lamp(u,y+4.971,-3.381,3.242,.105,.091,mint,1.718);
      for(let s of S){
         const x=u+s*2.572;
         h.box(x,y+3.252,.104,.281,6.617,.544,oxide);
         h.box(x,y+.717,.204,.389,1.394,.831,slate);
         h.trim([x,y+3.851,.343],[x-s*.879,y+4.712,.343],.198,brass);
         h.box(x,y+2.768,.391,.133,2.934,.091,tin);
         h.lamp(x,y+2.741,.422,.071,2.242,.078,peach,1.163);
         h.box(u+s*2.097,y+2.952,-1.993,.228,4.836,3.851,slate,grate);
         d.trim([u+s*2.103,y+4.27,-2.221],[u+s*2.103,y+4.803,.951],.078,copper);
         d.box(u+s*1.491,y+2.451,-3.25,.212,3.997,.19,copper);
         for(let j=0;j<3;j++){
            const W=u+s*(1.067+j*.24);
            d.cylinder(W,y+1.613,-.797,.082,2.14,tin,metal,8);
            for(const k of S)d.cylinder(W,y+1.519+k*.718,-.797,.095,.157,brass,metal,8)
         }
      }
      const clearance=i<0?2.159:i>0?1.069:3.434;
      h.box(u,y+clearance+(4.71-clearance)/2,.072,4.918,4.71-clearance,.122,blue,grate);
      h.box(u,y+clearance,.145,4.912,.219,.235,iron);
      h.lamp(u,y+clearance-.091,.151,3.939,.049,.203,ivory,1.371);
      for(let j=0;j<4;j++){
         d.box(u-.49+j*.41,y+3.163,.223,.204,.063,.164,oxide)
      }
      h.box(u,y+4.832,-.184,5.367,.346,2.229,copper);
      h.lamp(u,y+4.791,.964,3.623,.068,.116,peach,1.435);
      h.box(u,y+5.877,-3.113,5.402,1.881,6.855,brick,grate);
      h.plane([u-2.433,y+5.033,.367],[u+2.433,y+5.033,.367],[u+2.433,y+6.749,.367],[u-2.433,y+6.749,.367],0xb46647,storeGlass,[[4.96*i,.221],[4.96*i+4.96,.221],[4.96*i+4.96,2.89],[4.96*i,2.89]]);
      for(let j=-3;j<=3;j++)h.box(u+2.431*j/3,y+5.84,.449,.083,1.932,.152,iron);
      // Asymmetric sawtooth roof with real triangular cheeks and a glazed
      // face towards the water. The back abuts the existing tall fin.
      const a=[u-2.669,y+6.771],b=[u+1.17,y+8.419],c=[u+2.581,y+6.771];
      const at=(v,z)=>[v[0],v[1],z];
      for(const k of [-6.584,.422])h.tri(at(a,k),at(b,k),at(c,k),k>0?oxide:iron,grate);
      for(const [l,r] of [[a,b],[b,c]]){
         h.q(at(l,-6.621),at(l,.577),at(r,.577),at(r,-6.621),l===a?slate:blue,metal);
         h.trim(at(l,.544),at(r,.544),.174,tin);
         for(let j=0;j<5;j++)d.trim(at(l,-6.599+1.388*j),at(r,-6.599+1.388*j),.073,copper)
      }
      d.trim(at(a,.446),at(c,.446),.157,copper);
      for(let j=-2;j<=2;j++){
         const v=u+.387+j*.46;
         d.box(v,y+7.124,.49,.184,.429,.156,iron,grate)
      }
   }
   for(let s of S){
      h.cylinder(6.273*s,y+8.105,-5.71,.217,4.109,blue,metal,8);
      h.cylinder(6.273*s,y+10.131,-5.71,.348,.367,copper,metal,8);
      h.cylinder(6.273*s,y+10.312,-5.71,.309,.181,ink,grate,8)
   }
   sign(h,'westYard',0,y+5.922,.786,5.966,0,1.481,ink,brass);
   for(let s of S)d.box(s*2.831,y+5.855,.576,.184,1.914,.238,iron)
}
function footings(kit,h,d){
   const {face,hull}=kit.scene.userData.returnWorks;
   for(let j=face.length-1;j<hull.length;j++){
      const a=hull[j].lo,b=hull[(j+1)%hull.length].lo;
      const A=[a[0],a[2]],B=[b[0],b[2]],length=hypot(a[0]-b[0],a[2]-b[2]);
      const n=ceil(length/3.132);
      h.strip(A,B,3.234,3.284,1.123,dim,grate);
      h.strip(A,B,4.683,.168,1.366,copper);
      h.strip(A,B,5.57,1.762,1.071,blue,grate);
      h.strip(A,B,6.451,.321,1.343,iron);
      h.strip(A,B,6.692,.202,1.401,tin);
      for(let k=0;k<n;k++){
         const at=(i,t)=>a[i]+(b[i]-a[i])*t/n;
         const u=at(0,k),v=at(2,k);
         h.cylinder(u,5.28,v,.65,2.84,iron,metal,8);
         h.cylinder(u,6.557,v,.794,.213,brass,metal,10);
         const c=[at(0,k+.17),at(2,k+.17)],e=[at(0,k+.83),at(2,k+.83)];
         d.strip(c,e,5.313,.787,1.123,ink,grate);
         h.strip(c,e,6.143,.076,1.218,lit(j%2?peach:frost,1.047),light)
      }
   }
}
export function boathouse(kit,h,d,q){
   const x=-274.776,z=-511.334;
   h.place(x,0,z,PI,()=>d.place(x,0,z,PI,()=>plant(h,d)));
   kit.pool(x,z-1.336,peach,9.681,5.514,.771);
   q.box(-272.685,3.118,-509.249,32.642,2.942,6.573,iron,grate);
   q.box(-288.527,2.064,-541.375,1.493,5.053,57.921,slate,grate);
   q.box(-288.372,4.528,-541.371,1.823,.319,57.764,iron);
   q.box(-287.397,4.392,-541.365,.129,.117,57.768,lit(mint,1.351),light);
   for(let i=0;i<12;i++){
      const u=-568.7+i*4.713;
      q.box(-288.533,4.632,u,2.014,.349,.541,copper);
      q.box(-287.606,4.004,u,.336,1.722,.473,blue);
      q.lamp(-287.404,4.63,u,.151,.149,.267,ivory,1.133)
   }
   footings(kit,h,d)
}
