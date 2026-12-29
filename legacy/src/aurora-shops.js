// Three shop fronts under the loggia. The door in the centre of the
// building is the hotel entrance. These are display windows seen from outside.
import * as T from 'three';
import {P,M} from './aurora-craft.js';
import {shopHours,shopBlinds} from './aurora-hours.js';
import {random} from './sky.js';
const {PI,sin,cos}=Math;
export const throughGlass=[
 [-22.426,-14.067,1.114,3,0x153b37,'FOGLIGHT','B O O K S    &    L E T T E R S'],
 [-14.067,-5.913,.772,3,0x873931,'Miette','B O U L A N G E R I E'],
 [4.086,16.62,-.359,5,0x2e4843,'H A L E','G A R D E N    R O O M']
];
function display(b,x,y,z,w,d,c=P.walnut){
 b.box(x,y-.49,z,w,.964,d,c,M.oak);
 for(const k of [-1,1])b.box(x,y-.088,z+k*d*.509,w,.034,.026,P.brass,M.brass);
 for(const k of [-1,1])b.box(x+k*(w*.5-.033),y-.492,z+d*.508,.057,.92,.084,P.oxide,M.brass);
 b.box(x,y-.028,z,w+.033,.063,d+.06,P.cream,M.lime);
 b.box(x,y-.412,z+d*.521,w-.111,.469,.021,0x51332b,M.oak);
 b.box(x,y-.406,z+d*.553,w-.181,.369,.02,c,M.oak)
}
function shade(b,x,z,height,t=1){
 b.cyl(x,(height+2.13)*.5,z,.011,2.13-height,P.brass,M.brass,1,.011,6);
 b.cyl(x,height,z,.204*t,.157*t,P.hart,M.brass,1,.081*t,22);
 b.cyl(x,height-.064*t,z,.202*t,.023*t,P.bright,M.brass,1,.212*t,18);
 b.ball(x,height-.095*t,z,[.154*t,.088*t,.154*t],0xffdea9,M.bulb,1.87,14);
 b.cyl(x,height+.128*t,z,.052*t,.122*t,P.brass,M.brass,1,.046*t,12)
}
function library(b,kit,group,x,z,w,r){
 const colors=[0x814739,0x1e514a,0x394f74,0xbb8550,0xbba392,0xa45b40,0x6f3d33,0x856b78,0x639a89];
 for(let i=-3;i<=3;i++){
   const X=x+i*1.03;
   b.box(X,.163,-2.54,1.106,2.644,.253,P.base,M.oak);
   for(let j=0;j<7;j++){
     const y=-.977+.361*j;
     b.box(X,y,-2.257,1.023,.04,.449,P.wood,M.oak);
     b.box(X,y-.023,-2.027,1.017,.032,.018,P.brass,M.brass);
     let u=X-.456;
     for(let k=0;k<13;k++){
       const a=.025+.061*r(),h=.126+.169*r();
       if(u+a>X+.458)break;
       const center=u+a*.49;
       b.box(center,y+.023+h*.5,-2.203,a,h,.266,colors[Math.floor(r()*9)],M.weave,1.682);
       if(r()<.418)b.box(center,y+h-.023,-2.068,a*.72,.021,.006,P.bright,M.brass,.84);
       u+=a+.012
     }
   }
   for(const s of [-.501,.501])b.box(X+s,.186,-2.246,.076,2.644,.432,P.wood,M.oak)
 }
 for(const s of [-.251,.251]){
    b.rod([x+1.12+s,-1.122,-1.29],[x+1.12+s,1.19,-2.024],.027,P.wood,M.oak);
    b.rod([x+1.12+s,-.591,-1.36],[x+1.12+s,.992,-1.882],.019,P.brass,M.brass)
 }
 for(let j=0;j<9;j++){
   const y=-1.068+j*.254;
   b.box(x+1.12,y,-1.3-j*.079,.52,.061,.11,P.walnut,M.oak)
 }
 for(let j=-1;j<=1;j++){
    const u=x+j*w,d=z-.58;
    display(b,u,-.292,d,1.883,.727,0x265449);
    for(let k=-1;k<=1;k++){
       const size=Math.floor(r()*4)+2;
       for(let i=0;i<size;i++){
          const a=.13*sin(37*k+2*i);
          const rgb=colors[Math.floor(r()*9)];
          for(const edge of [0,.067])b.box(u+k*.53,-.287+i*.079+edge,d,.391,.009,.332,rgb,M.oak,1.12,[0,a,0]);
          b.box(u+k*.53,-.255+i*.079,d,.374,.062,.316,0xe0c89b,M.lime,1.211,[0,a,0])
       }
    }
    const v=u+(j===1?.295:-.32),Y=.116;
    b.box(v,Y+.245,d+.08,.391,.563,.052,0x81674a,M.oak);
    b.box(v,Y+.245,d+.109,.33,.484,.014,[0x315359,0x9d3f33,0x253750][j+1],M.weave,1.72);
    b.cyl(v,Y+.306,d+.123,.084,.022,P.bright,M.brass,1.27,.084,20,[PI/2,0,0]);
    b.box(v,Y+.154,d+.132,.23,.025,.013,P.cream,M.lime,1.191);
    b.box(v,Y+.078,d+.132,.124,.008,.013,P.cream,M.lime,1.213);
    b.box(v,Y-.113,d+.056,.068,.325,.06,P.oxide,M.brass);
    shade(b,u,d-.379,j===-1?1.024:1.278,.94)
 }
 kit.sign(group,'Circulating library',x,-.425,z+.14,1.616,.237,[['RIVER   LENDING   LIBRARY',.386]],0,'#fcd398','#193637');
}
function bakehouse(b,kit,group,x,z,w,r){
 const terracotta=0x9b5031;
 b.box(x,.121,-2.64,7.988,2.802,.452,0x97735c,M.stone);
 b.box(x,-.234,-2.131,2.374,1.702,.753,terracotta,M.stone);
 b.box(x,-.178,-1.739,1.283,.847,.131,0x301e1b,M.oak);
 b.cyl(x,.136,-1.727,.649,.078,0x2f201e,M.oak,1,.649,32,[PI/2,0,0]);
 for(let i=0;i<=28;i++){
   const a=i/28*PI;
   b.box(x+.794*cos(a),.13+.785*sin(a),-1.634,.319,.079,.221,i%3?0x8d4d36:0x835540,M.stone,1,[0,0,a])
 }
 for(const sign of [-1,1]){
   b.box(x+.797*sign,-.334,-1.644,.319,.894,.228,terracotta,M.stone);
   for(const h of [.064,.785]){
      b.box(x+sign*w,h,-1.979,2.066,.047,.394,P.wood,M.oak);
      for(let i=0;i<6;i++){
         const u=x+sign*w-.831+i*.333;
         b.cyl(u,h+.192,-1.887,.139,.344,i%3?0xb99d72:0xebd4ac,M.stone,.81,.117,10);
         b.cyl(u,h+.375,-1.887,.13,.056,P.wood,M.oak);
         b.box(u,h+.188,-1.75,.149,.085,.02,i%2?P.olive:0x812f26,M.weave)
      }
   }
 }
 b.box(x,-.496,-1.538,1.181,.211,.219,0xff7634,M.bulb,1.428);
 for(let i=-5;i<=5;i++)b.ball(x+.089*i,-.116+.072*sin(23*i),-1.581,[.128,.218+r()*.204,.079],i%2?0xff7b1a:0xffcd63,M.bulb,.84,9);
 b.box(x,-.578,-1.39,2,.087,.916,P.base,M.brass);
 b.box(x,.156,-1.368,1.363,.076,.238,P.deep,M.brass);
 const runs=Array.from({length:7},()=>kit.batch(group));
 const bread=(b,u,y,v,loaf,style)=>{
   const l=loaf?.224:.112,c=style===0?0xb96935:style===1?0xde9f59:0xb67a43;
   b.ball(u,y,v,[.107,.077,l],c,M.weave,1.153,13);
   for(let k=-1;k<=1;k++)b.box(u,y+.071,v+k*l*.404,.095,.008,.021,0xffce84,M.lime,1.147,[0,.487,0])
 };
 for(let i=-1;i<=1;i++){
   const u=x+w*i,v=z-.62;
   display(b,u,-.418,v,2.11,.737,terracotta);
   for(let tier=0;tier<(i<1?2:1);tier++){
      const y=-.389+tier*.343;
      b.box(u,y,v,2.127,.054,.625,P.wood,M.oak);
      b.box(u,y,v+.333,2.148,.026,.058,P.brass,M.brass);
      b.box(u,y+.021,v-.03,2.031,.023,.483,0x5c382e,M.oak);
      for(let j=0;j<8;j++){
         if(i===1&&j>4)continue;
         const a=u+.244*(j-3.5);
         const l=i===0&&tier===0;
         bread(runs[(j*3+3+i*2+2*tier)%7],a,y+.109,v+.083,l,(j+tier)%3);
         if(!l&&i!==1)bread(runs[(j*5+1+i+tier)%7],a,y+.118,v-.145,false,j%3)
      }
   }
   for(const s of [-1,1])b.cyl(u+s*1.026,-.131,v-.24,.026,.561,P.brass,M.brass);
   if(i===1){
     b.cyl(u+.638,-.115,v,.249,.518,0xa47344,M.weave,.911,.305,24);
     for(let j=0;j<8;j++){
       const angle=2*PI/8*j,h=r()*.303;
       const a=u+.635+cos(angle)*.179,d=v+sin(angle)*.179;
       const loaves=runs[(j*3+2)%7];
       loaves.rod([a,-.207,d],[a+.17*cos(angle),.468+h,d+.132*sin(angle)],.059,0xc68439,M.weave,1.31,10);
       loaves.ball(a+.17*cos(angle),.468+h,d+.132*sin(angle),.06,0xeeba72,M.weave,1.162,10)
     }
   }
   shade(b,u,v-.476,1.127);
 }
 kit.sign(group,'Bake at dawn',x+2.63,-.636,z+.141,1.44,.236,[['PAIN   DU   JOUR',.431]],0,'#fbd9a9','#6c3224');
 const batches=runs.map((h,i)=>h.end('Morning bake / '+i));
 const taken=[8.1,10.28,12.54,15.2,17.466,18.694,19.588];
 return h=>batches.forEach((b,i)=>b.visible=h>4.82+i*.172&&h<taken[i]);
}
function florist(b,kit,group,x,z,w,r){
 const petal=new T.BufferGeometry();
 petal.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.52,.46,.17,.0,.54,.313,.451,.48,.127,.02,.992,.791],3));
 petal.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);petal.computeVertexNormals();
 const leaves=[0x669046,0x446633,0x4d7f50,0x6ba06f,0x356758];
 const hues=[0xcbb9e5,0xffc27b,0xf99879,0xaa3e2b,0xffebcb,0x93424d];
 function vase(u,y,v,d,classy=false){
    const j=Math.floor(r()*hues.length);
    b.cyl(u,y+d*.5,v,d*.451,d*.909,classy?0xc89e72:0x317175,M.lime,1,.604*d,14);
    b.cyl(u,y+d*.91,v,d*.625,.061,P.brass,M.brass,1,.632*d,14);
    b.cyl(u,y+d*.97,v,d*.556,.043,P.dark,M.oak);
    for(let k=0;k<16;k++){
        const a=k*2.397,s=d*(.926+r()*1.619),t=k%3===2;
        b.add(petal,u+d*.21*sin(a),y+d*.81,v+d*.21*cos(a),d*.412,s,d*(1.3+r()),leaves[k%5],M.leaf,.991+r(),[.0,a,-.109+.28*r()]);
        if(!t)continue;
        const h=y+d*1.27+s*.753,X=u+.559*d*sin(a),Z=v+.521*d*cos(a);
        b.rod([u,y+d*.811,v],[X,h,Z],.009,0x659249,M.leaf,.91,5);
        for(let i=0;i<7;i++)
          b.add(petal,X,h,Z,d*.239,d*.329,d*.347,hues[j],M.leaf,1.734+.72*r(),[.783,i*.898,.0]);
        b.ball(X,h+.018,Z,.127*d,0xffbb62,M.leaf,1.829,7)
    }
 }
 for(let k=-2;k<=2;k++){
    const u=x+k*w;
    b.box(u,-.4,-2.91,w-.044,1.391,.588,P.olive,M.oak);
    for(const h of [-.08,.68]){
       b.box(u,h,-2.91,w-.017,.064,.594,0xaf7246,M.oak);
       b.box(u,h-.037,-2.614,w-.019,.021,.02,0xffcd8a,M.bulb,.931);
       for(let j=-2;j<=2;j++)vase(u+j*.443,h+.045,-2.899,.177+.067*r())
    }
    for(const sign of [-1,1])b.cyl(u+sign*(w*.5-.096),.494,-2.877,.024,2.653,P.brass,M.brass);
    const h=-.476-.172*cos(k*3.117);
    display(b,u,h,z-.638,w-.328,.713,0x274537);
    for(let i=-1;i<=1;i++)vase(u+i*.682,h+.019,z-.527,.262+r()*.192,true);
    shade(b,u,z-.736,1.221+.217*sin(k*2.27),1.252);
    if(k%2===0)continue;
    for(const s of [-1,1]){
       const a=u+s*.714;
       for(const d of [-.14,.14])b.rod([a,2.102,z-1.147],[a+d,.993,z-1.147],.007,P.brass,M.brass);
       vase(a,.857,z-1.147,.209,true)
    }
 }
 kit.sign(group,'Winter garden',x,-.889,z+.148,1.519,.199,[['SEEDS     /     CUTTINGS',.409]],0,'#ffd997','#163431')
}
function arcades(b,g,kit,parent,l,r,z,n,color,title,detail){
 const x=(l+r)/2,W=r-l,w=W/n,back=-3.831;
 b.box(x,.477,back,W,3.664,.186,0xc8b899,M.lime);
 for(const Y of [-1.188,2.194])b.box(x,Y,(back+z)/2,W,.111,z-back,P.base,M.floor);
 for(const a of [l+.082,r-.082])b.box(a,.442,(back+z)/2,.184,3.611,z-back,0xedcb9a,M.lime);
 b.box(x,-.961,z,W,.56,.211,color,M.oak);
 b.box(x,-.683,z+.067,W,.062,.211,P.brass,M.brass);
 b.box(x,1.776,z,W,.751,.178,color,M.oak);
 for(const y of [1.45,1.847,2.136])b.box(x,y,z+.112,W,.056,.102,P.brass,M.brass);
 for(let i=0;i<=n;i++){
   const u=l+i*w;
   b.box(u,.518,z,.196,3.264,.294,color,M.oak);
   b.box(u,.479,z+.17,.112,3.468,.074,P.brass,M.brass);
   for(const h of [-.632,1.223,1.46,1.921])b.box(u,h,z+.021,.229,.116,.386,P.oxide,M.copper);
   if(i===n)continue;
   const d=u+w/2;
   g.box(d,.431,z,w-.07,2.252,.016,0x353433,M.door);
   for(const a of [-1,1]){
      b.box(d+a*(w*.5-.388),.381,z+.017,.034,2.044,.072,P.base,M.oak);
      for(let j=0;j<4;j++){
        const v=.731+.74*sin(j*PI/8);
        b.rod([d+a*(w*.5-.092)*cos(j*PI/8),v,z+.076],[d+a*(w*.5-.092)*cos((j+1)*PI/8),.731+.74*sin((j+1)*PI/8),z+.076],.027,P.oxide,M.brass)
      }
   }
   b.box(d,.744,z+.084,w-.172,.045,.088,P.wood,M.oak);
   b.box(d,.738,z+.139,w-.172,.015,.028,P.bright,M.brass);
   for(let j=-2;j<=2;j++)b.rod([d,.747,z+.081],[d+(w*.5-.093)*sin(j*.511),.731+.711*cos(j*.511),z+.081],.009,P.brass,M.brass)
 }
 // Store names and enclosed vertical light boxes at the pedestrian scale.
 const width=Math.min(3.913,W*.486);
 kit.sign(parent,title,x,1.782,z+.216,width,.522,[[title,.512,.41,'Georgia'],[detail,.156,.817,'Arial']],0,'#ffe3ae',title==='Miette'?'#61241f':'#112d2e');
 const a=l+.38;
 b.rod([a,2.083,z],[a,2.08,3.45],.034,P.deep,M.copper);
 b.rod([a,2.083,2.811],[a,1.494,3.333],.026,P.brass,M.brass);
 for(const s of [-1,1])b.cyl(a,1.903,3.31+s*.211,.012,.332,P.brass,M.brass);
 b.box(a,1.517,3.302,.094,.675,.807,color,M.copper);
 for(const s of [-1,1])kit.sign(parent,title+' blade',a+s*.061,1.517,3.302,.791,.657,[[title==='Miette'?'M':title==='FOGLIGHT'?'F':'H',.612,.412],[title,.117,.806,'Arial']],s*PI/2,'#f9d397',title==='Miette'?'#61241f':'#112d2e');
 return [x,z,w]
}
export function shopFrames(outer,kit){
 const fine=new T.Group(),body=new T.Group(),far=new T.Group();
 fine.name='Old Landing · books, bakery and flowers';outer.add(body,fine,far);
 const r=random(41371),b=kit.batch(body),g=kit.batch(body),d=kit.batch(fine),lod=kit.batch(far);
 const shutters=shopBlinds(kit,fine,throughGlass);
 let bread;
 for(const [i,row] of throughGlass.entries()){
   const [x,z,w]=arcades(b,g,kit,body,...row);
   const update=[library,bakehouse,florist][i](d,kit,fine,x,z,w,r);
   if(i===1)bread=update;
   const [l,u,f,n]=row;
   lod.box(x,.188,z-.282,u-l,2.972,.106,i===2?0xf0b576:0xffb660,M.local,.252);
   for(let j=0;j<n;j++){
     const X=l+(j+.5)*w;
     lod.box(X,-.543,z-.214,w-.197,.67,.213,P.olive,M.stone);
     lod.cyl(X,.867,z-.221,.29,.196,0xffdf96,M.local,1.344,.122,12);
     lod.cyl(X,1.202,z-.208,.024,.812,P.oxide,M.brass)
   }
 }
 lod.end('Loggia from across the river');
 d.end('Night windows · objects on display');
 g.end('Glazing under the canopy',kit.clear);
 b.end('Door surrounds · copper tracery');
 return (p,y)=>{
    const distance=Math.hypot(p.x,p.z,y-.7);
    body.visible=distance<173&&p.z> -1.32;fine.visible=distance<58&&p.z> -1.19;
    far.visible=!fine.visible;
    const hours=shopHours(kit.hours);
    kit.uniforms.shopLight.value.set(...hours.bulbs,hours.oven);
    if(fine.visible){bread(hours.h);shutters(hours)}
 }
}
