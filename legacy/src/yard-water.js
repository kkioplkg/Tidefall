// The last water sample before the eastern outfall. A single floor
// survey drives the scenery, collision outline and plan of the garden.
import {datum as y,stamp,stream,bevel} from './north-plan.js';
import {Press,spill,lit,metal,concrete,grate,light,timber,water,ink,iron,ivory,brass,tin,copper,either} from './north-engine.js';
import {runnel as r,levels,yardBeds,wardFrame} from './parallax-plan.js';
import {spray} from './orchid-rack.js';
import {sign} from './north-type.js';
import {tree} from './lake-grove.js';
const {cos,sin,sqrt,PI}=Math;
const plate=0x3e535b,pearl=0xb6d1bd,tile=0x274352,azure=0x268a95,mint=0x81ebd4,
      wash=0x2c6e71,honey=0xffbe79,ground=0x223735,gravel=0x886556;
const litGlass=lit(mint,1.014);
// An actual parabolic section, not a vertical panel over a flat pool.
function fall(h,q,u,v,head,tail,width,run){
   const length=sqrt((head-tail+.031)/4.905);
   const path=(t,z)=>[u+run*t,head-4.905*(length*t)**2,z+v];
   const bridge=(a,b,start,end)=>{
      h.plane(path(a,start),path(a,end),path(b,end),path(b,start),0x609fba,spill,
        [[start,a*length],[end,a*length],[end,b*length],[start,b*length]]);
   };
   for(let j=0;j<9;j++)bridge(j/9,(j+1)/9,-width*.5,width*.5);
   for(const s of either)for(let j=0;j<7;j++)
     q.trim(path(j/7,s*width*.5),path((j+1)/7,s*width*.5),.025,lit(0xb0eade,.677),light);
   for(let j=0;j<21;j++){
      const t=(j+.456)/21;
      q.box(u+run+.072*cos(33*t),tail+.012,v+(t-.5)*width,.08+.11*(sin(41*t)+1),.036,.023+.044*(sin(23*t)+1),lit(j%2?mint:ivory,.558),light)
   }
   for(let i=0;i<4;i++){
      const X=u+run+i*.203+.07;
      for(let s of either){
         const side=v+s*(.22+.106*sin(i));
         q.beam([X,tail+.014,side],[X-.09,tail+.019,side+s*(.229+.125*i)],.018,.021,lit(mint,.627-i*.066),light)
      }
   }
}
function lip(h,q,a,b,v,head,tail,W,run){
   h.box((a+b)*.5,head-.063,v,b-a,.091,W+.172,plate);
   h.box(b-.061,head-.043,v,.162,.102,W+.146,brass);
   h.box((a+b)*.5,head-.011,v,b-a,.038,W,azure,water);
   for(let s of either){
      h.box((a+b)*.5,head+.011,v+s*(W*.5+.077),b-a+.021,.188,.131,copper);
      q.box((a+b)*.5,head+.109,v+s*(W*.5+.077),b-a,.025,.046,litGlass,light)
   }
   fall(h,q,b,v,head+.007,tail,W,run)
}
function basin(kit,h,q,entry,i){
   const [a,b,v,width,H,clip]=entry,u=(a+b)/2,l=b-a;
   const loop=(edge=0)=>bevel(u,v,l-2*edge,width-2*edge,clip-edge*.62,.764);
   kit.polygon(loop().map(p=>r.at(...p)),.368,'Parallax · still '+(i+1));
   const [x,z]=r.at(u,v);
   kit.shadow(x,z,l*.819,width*.978,-r.a,.84);
   kit.pool(x,z,mint,l*.84,l*.791,.653);
   h.podium(loop(),-.046,H-.068,plate,tile,concrete);
   h.rim(loop(),.149,.183,.119,iron,grate);
   h.rim(loop(.022),H-.138,.033,.193,lit(0x9cc6c9,.859),light);
   h.rim(loop(.079),H-.034,.147,.239,brass);
   h.rim(loop(.082),H+.041,.071,.196,tile);
   h.podium(loop(.122),H-.077,.077,0x2b5670,azure,water);
   const reach=i===2?2.61:1.535;
   for(let s of either){
      const V=v+s*(width*.5-.054);
      h.box(u,H+.095,V,l-reach,.118,.361,plate);
      h.box(u,H+.158,V,l-reach-.085,.039,.309,0x9c7653,timber);
      h.box(u,H+.042,V+s*.176,l-reach-.231,.031,.058,lit(i===1?honey:mint,1.132),light);
      for(let j=-9;j<10;j++){
         const k=j%5===0?.197:j%2===0?.116:.067;
         q.box(u+j*(l-reach-.318)/18,H+.183,V+s*(k*.5-.119),.032,.017,k,j%5?brass:lit(ivory,.981),j%5?metal:light)
      }
   }
   if(i<2)lip(h,q,b-.521,b+.291,-.109,H+.149,levels[i+1][4],i?1.617:1.284,.519);
   else{
      h.box(b-.818,H+.025,v,.534,.113,2.175,iron,grate);
      for(let j=-6;j<=6;j++)q.box(b-.818,H+.094,v+j*.147,.406,.056,.047,brass);
      q.lamp(b-.611,H+.109,v,.026,.041,2.044,honey,1.05)
   }
   // A low filter bed. Walkers on both paths see the open tanks.
   const W=i===1?.593:.712,z0=v-width*.5+W*.5+.384;
   h.box(u,H+.023,z0,l*.592,.23,W,ink,grate);
   h.box(u,H+.164,z0,l*.56,.063,W*.763,ground,concrete);
   for(const s of either)h.box(u,H+.128,z0+s*W*.49,l*.596,.221,.056,copper);
   const rng=stream(stamp(i+763,5,951));
   for(let j=0;j<11;j++){
      const X=u+(j-5)*l*.048;
      spray(q,X,H+.17,z0-.147+rng()*.293,.334+.32*rng(),rng,7);
      const up=.28+.39*rng()+(j%3)*.131;
      const tip=[X+.085,H+up,z0+.127];
      q.trim([X,H+.13,z0],tip,.019,0x568177);
      q.sphere(...tip,.053,lit(j%3?ivory:honey,.867),light,5,1.624,1)
   }
}
// A grille enclosing the coarse pebbles, a catch tube and a backlit
// graduated window. The two small sight glasses straddle the feed.
function intake(h,q){
   const u=-10.46,z=.055;
   h.box(u,1.329,z,1.259,1.486,3.041,plate,grate);
   sign(q,'lowMark',u-.662,1.597,z,2.651,-PI*.5,1.179);
   h.box(u,2.048,z,1.377,.106,3.127,copper);
   h.box(u,1.96,z,.318,.248,3.935,wash);
   const rng=stream(8327934);
   for(let j=0;j<52;j++){
      const X=u+.563+rng()*.081,Y=1.196+.679*rng(),Z=z+(rng()-.5)*1.741;
      q.sphere(X,Y,Z,.091+.064*rng(),j%4?gravel:pearl,concrete,5,.882,1.149)
   }
   for(let i=-5;i<=5;i++)q.box(u+.831,1.556,z+i*.167,.049,.918,.036,brass);
   for(let i=-2;i<=2;i++)q.box(u+.837,1.556+i*.187,z,.051,.022,1.719,plate);
   lip(h,q,u+.017,u+1.073,z,2.136,levels[0][4],1.412,.95);
   for(let s of either){
      const X=u+.156,Z=z+s*1.381,H=s<0?2.71:3.339;
      h.cylinder(X,1.133,Z,.392,.281,iron,metal,16);
      h.cylinder(X,(H+1.17)/2,Z,.238,H-1.17,wash,metal,20);
      for(let y of [1.239,1.981,H-.091,H+.172])h.cylinder(X,y,Z,.306,.142,y>H?litGlass:brass,y>H?light:metal,16);
      h.cylinder(X,H+.074,Z,.281,.116,iron,metal,16);
      h.cylinder(X,H+.286,Z,.314,.105,iron,metal,16);
      for(let i=0;i<8;i++){
         const a=i*PI/4;
         q.cylinder(X+.272*cos(a),(H+1.237)/2,Z+.272*sin(a),.024,H-1.237,brass,metal,6)
      }
      h.box(X,1.83,Z+s*.296,.364,1.973,.143,ink);
      h.lamp(X+.084,1.851,Z+s*.383,.047,1.665,.046,mint,1.44);
      for(let j=0;j<17;j++)q.lamp(X-.09,1.077+j*.092,Z+s*.375,j%4?.081:.142,.028,.027,j%4?ivory:honey,1.016)
   }
}
function grove(kit,h,q,b,i){
   const [x,z,w,d,a,H,amber]=b,site=wardFrame(x,z,a);
   const plan=bevel(0,0,w,d,1.118,.683),earth=bevel(0,0,w-.236,d-.236,.943,.712);
   kit.polygon(plan.map(p=>site.at(...p)),.362,'Parallax · shelter trees');
   h.place(x,y,z,a,()=>{
     h.podium(plan,-.018,.473,plate,ground,concrete);
     h.rim(plan,.377,.181,.162,tile);
     h.rim(plan,.513,.094,.219,copper);
     h.podium(earth,.459,.022,ground,ground,concrete);
     h.lamp(0,.345,d*.5+.095,w-2.317,.064,.036,honey,.866)
   });
   kit.shadow(x,z,w*.879,d*1.085,-a,.84);
   kit.pool(x,z,amber?honey:mint,5.291,5.663,.672);
   tree(kit,x,y+.477,z,H,stamp(i,537,81),amber);
   const rng=stream(stamp(i+27,717,38));
   for(let j=0;j<23;j++){
      const [u,v]=site.at((rng()-.5)*(w-1.663),(rng()-.5)*(d-.684));
      spray(j%3?q:h,u,y+.463,v,.36+.567*rng(),rng,6)
   }
}
export function sampleRills(kit,h,q){
    const waterDetail=new Press();
    h.place(r.x,y,r.z,r.a,()=>waterDetail.place(r.x,y,r.z,r.a,()=>{
       levels.forEach((entry,i)=>basin(kit,h,waterDetail,entry,i));
       intake(h,waterDetail)
    }));
    yardBeds.forEach((b,i)=>grove(kit,h,q,b,i));
    kit.add(waterDetail,'Parallax · settling tanks',131)
}
