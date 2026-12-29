import * as T from 'three';
import {Hull, METAL, GLASS, LIGHT, LABEL, TRIM, VINYL, FLOOR, SAFETY, RAIL} from './vehicles-material.js';

const sides=[-1,1],coaches=[-2,-1,1,2],pitch=14.85;
const ink=0x151a26,navy=0x233448,iron=0x37495a,steel=0x677a88,chrome=0xb6c5d0,pearl=0x9faaac,copper=0xdd9559;
const cool=[.096,1.023,1.291],warm=[1.416,.874,.361],lamp=[1.412,1.334,1.28],red=[1.173,.164,.071];

// Relative to coach 03, just like the wheelsets and the sliding steps.
export function commuters(){
 const seats=[
  [-2,-.855,1,1],[-2,1.992,-1,6],
  [-1,-1.996,1,5],[-1,-.285,-1,4],[-1,.855,1,2],[-1,2.294,.452,3,0],
  [1,-6.548,1,2],[1,-2.566,-1,6],[1,-6.548,-1,0],[1,.897,.461,4,0],
  [2,-1.425,1,4],[2,1.428,-1,7]
 ];
 return seats.map(([c,x,b,style,chair=.469])=>({
   x:c*pitch+x,y:.98,z:chair?b*1.283:b,yaw:b<0?0:Math.PI+(chair?0:.43),chair,style,car:c+3
 }));
}


const limits=c=>[c===-2?-5.54:-7.146,c===2?5.54:7.146];
function openings(c){
 const [a,b]=limits(c);
 return [[a,-4.65,c===-2?0:1],[-3.05,3.05,4],[4.65,b,c===2?0:1]];
}

// Keep the window posts and door jambs in the main train shell, even from
// across the river. No overlay, picture of a seat or fake person on the glass.
export function openSide(h,c,s){
 const mid=c*pitch;
 const slab=(x,y,z,w,t,d,k,m=TRIM)=>h.box(mid+x,y,z*s,w,t,d,k,m);
 const outside=(x,y,z,w,t,k,m=METAL,i=0)=>h.panel(mid+x,y,z*s,w,t,s,k,m,i);
 for(let [a,b,count] of openings(c)){
   const len=b-a,centre=(a+b)*.5;
   slab(centre,1.233,1.728,len,.733,.129,pearl);
   slab(centre,2.792,1.727,len,.184,.154,ink);
   outside(centre,1.308,1.807,len,.144,0x304f71);
   outside(centre,1.168,1.809,len,.168,navy);
   outside(centre,1.045,1.816,len,.03,copper);
   outside(centre,1.544,1.804,len,.147,ink);
   outside(centre,2.733,1.818,len,.083,0x10161e);
   if(!count){
     slab(centre,2.162,1.732,len,1.126,.136,navy);
     for(let j=0;j<6;j++)outside(centre,2.431-j*.066,1.818,.525,.022,steel);
     continue;
   }
   const w=len/count;
   for(let j=0;j<=count;j++){
     const x=a+w*j;
     slab(x,2.15,1.724,.146,1.131,.174,ink);
     outside(x,2.162,1.817,.097,1.136,navy);
     slab(x,2.151,1.629,.051,1.164,.034,steel,RAIL);
     if(j===count)continue;
     for(let d of sides){
       const y=d>0?2.698:1.608;
       slab(x+w*.5,y,1.736,w-.137,.041,.17,ink);
       outside(x+w*.5,y,1.826,w-.135,.013,steel);
       for(let e of sides){
         const xx=mid+x+(e>0?w-.072:.072),u=xx-e*.062,v=y-d*.084;
         // Mitred gasket is visible in profile and across a passing window.
         h.tri([xx,y,s*1.812],[xx,v,s*1.812],[u,y,s*1.812],ink,TRIM);
         h.q([u,y,s*1.812],[xx,v,s*1.812],[xx,v,s*1.638],[u,y,s*1.638],ink,TRIM);
       }
     }
   }
 }
 for(let direction of sides){
   const x=direction*3.85;
   slab(x,2.913,1.69,1.681,.14,.218,navy);
   for(let d of sides){
     slab(x+.773*d,1.882,1.636,.069,1.866,.076,steel);
     slab(x+.773*d,1.547,1.589,.033,.109,.023,lamp,SAFETY);
     slab(x+.758*d,1.264,1.646,.036,.527,.049,copper);
   }
 }
}

function glass(doors){
 const h=new Hull();
 for(let c of coaches)for(let s of sides){
    for(let [a,b,n] of openings(c)){
      if(!n)continue;
      const step=(b-a)/n;
      for(let j=0;j<n;j++)h.panel(pitch*c+a+step*(j+.5),2.151,1.755*s,step-.11,1.116,s,navy);
    }
    for(let d of sides)for(let a of sides){
      const u=pitch*c+d*3.85;
      h.move=[Math.abs(u)<26.8?.78*a:0,0,-1];
      h.panel(u+.398*a,2.15,1.854*s,.599,1.057,s,navy);
    }
    h.move=[0,0,0];
 }
 const material=new T.ShaderMaterial({
   uniforms:{doors},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
   vertexShader:`
     uniform float doors;
     attribute vec3 mechanism;
     varying vec3 world,local;
     varying vec2 coord;
     void main(){
       local=position;coord=uv;
       world=(modelMatrix*vec4(position+vec3(mechanism.x*doors,0.,0.),1.)).xyz;
       gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
     }`,
   fragmentShader:`
     varying vec3 world,local;
     varying vec2 coord;
     float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.10271);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
     float line(float d,float w){return 1.-smoothstep(w,w+max(.004,fwidth(d)),abs(d));}
     void main(){
       vec3 v=normalize(cameraPosition-world);
       float facing=max(.01,abs(v.z));
       float f=pow(1.-facing,2.56);
       float range=length(cameraPosition-world);
       vec2 screen=world.xy-v.xy*2.311/facing;
       float lamp=line(screen.y-15.477,.029)+.273*line(screen.y-15.41,.016);
       float pier=line(fract(.22472*(screen.x-95.)+.5)-.5,.021);
       float dust=step(.986,hash(floor(local.xy*196.)));
       float reflected=.52+.48*sin(floor(screen.x*.19)*1.473);
       float flare=smoothstep(.46,.94,.5+.5*cos(screen.x*4.+.2))*smoothstep(.021,1.,v.y+.534);
       vec3 city=mix(vec3(.133,.062,.078),vec3(.042,.151,.294),reflected);
       vec3 tint=vec3(.051,.08,.122)+city*(.269+flare*.743)+lamp*vec3(.316,.441,.451)+pier*vec3(.07,.146,.186);
       float distanceTint=smoothstep(46.,81.,range);
       float alpha=.106+.291*f+.177*lamp+.111*pier+.068*dust;
       vec3 remote=mix(vec3(.16,.143,.14),vec3(.082,.141,.172),.5+.46*sin(floor(local.x/1.516)));
       remote+=(.19+.13*reflected)*smoothstep(2.294,2.749,local.y);
       remote*=.72+.28*smoothstep(1.633,2.091,local.y);
       tint=mix(tint,remote,distanceTint);
       float tunnel=smoothstep(155.,187.,abs(world.x));
       gl_FragColor=vec4(tint*(1.-tunnel),mix(alpha,1.,distanceTint));
     }`
 });
 const mesh=new T.Mesh(h.bake(),material);
 mesh.name='Loop / clear windows 01·02·04·05';
 return mesh;
}
function seatBank(h,lo,hi,n,s,c){
 const span=(hi-lo)/n,w=hi-lo,axis=(lo+hi)/2;
 const trim=c%2===0?0x356573:0x375c81;
 const slab=(a,b,profile,col,m=VINYL)=>h.skin([a,b].map(x=>profile.map(([u,y])=>[x,y,s*u])),col,m);
 h.box(axis,1.162,s*1.428,w,.381,.436,navy,TRIM);
 h.box(axis,1.301,s*1.239,w,.088,.671,steel,TRIM);
 h.box(axis,1.268,s*.911,w,.019,.033,cool,LIGHT);
 for(let j=0;j<n;j++){
   const l=lo+span*j+.009,r=l+span-.018;
   const col=n===3?0x925c43:(j+Math.abs(c))%3===0?0x3b7983:trim;
   slab(l,r,[[.938,1.344],[.901,1.399],[.925,1.446],[.994,1.468],[1.422,1.431],[1.558,1.447]],col);
   slab(l,r,[[1.46,1.438],[1.493,1.655],[1.552,1.811],[1.591,1.831],[1.653,1.809],[1.633,1.431]],col);
   slab(l+.013,r-.013,[[1.536,1.771],[1.551,1.798]],n===3?0xffaf6b:0x80bdc0);
   for(let x of [l,r]){
     h.q([x,1.344,s*.921],[x,1.445,s*.944],[x,1.43,s*1.57],[x,1.345,s*1.57],navy,TRIM);
     h.q([x,1.43,s*1.455],[x,1.809,s*1.55],[x,1.803,s*1.652],[x,1.431,s*1.652],navy,TRIM);
   }
   if(j>0&&j%2===0){
     h.rail([l,1.358,1.027*s],[l,1.574,1.011*s],.021,steel,RAIL);
     h.rail([l,1.574,1.011*s],[l,1.571,1.449*s],.023,steel,RAIL);
   }
 }
 for(let x of [lo,hi]){
   h.box(x,1.43,s*1.298,.055,.311,.695,steel,TRIM);
   h.rail([x,1.59,s*1.579],[x,1.585,s*.918],.025,steel,RAIL);
   h.rail([x,1.34,s*.918],[x,2.772,s*.918],.026,steel,RAIL,7);
   h.rail([x,2.767,s*.918],[x,2.854,s*.745],.029,steel,RAIL);
   h.box(x,1.803,s*.918,.066,.117,.066,copper,TRIM);
 }
}


function trimCoach(c){
 const h=new Hull(),[l,r]=limits(c),w=r-l,a=(l+r)/2;
 h.box(a,.964,0,w-.053,.008,3.41,0x4f5663,FLOOR);
 h.box(a,2.978,0,w-.053,.079,1.394,0xb4b1ac,TRIM);
 for(let s of sides){
   const end=s>0?r:l;
   h.box(end-.098*s,1.976,0,.131,2.14,3.49,0xb4aca4,TRIM);
   h.box(end-.193*s,1.917,0,.118,1.929,1.491,navy,TRIM);
   for(let d of sides){
     h.box(end-.287*s,1.896,.321*d,.081,1.821,.633,steel,TRIM);
     h.end(end-.331*s,2.113,.323*d,.491,.832,-s,ink,GLASS);
     h.end(end-.336*s,1.509,.323*d,.452,.063,-s,navy,TRIM);
     h.end(end-.284*s,2.072,.718*d,.028,1.594,-s,cool,LIGHT);
     h.box(end-.207*s,1.949,1.069*d,.088,.297,.211,navy,TRIM);
     h.end(end-.254*s,2.017,1.069*d,.164,.069,-s,d>0?red:cool,LIGHT);
     h.end(end-.254*s,1.911,1.069*d,.139,.032,-s,chrome,TRIM);
   }
   h.end(end-.377*s,2.82,0,1.01,.216,-s,[1.41,1.35,1.41],LABEL,46+c);
   h.end(end-.346*s,1.682,0,.452,.113,-s,[.871,.936,.99],LABEL,63);
   h.rail([l+.228,2.859,s*.749],[r-.228,2.859,s*.749],.024,chrome,RAIL);
   h.box(a,2.915,s*1.244,w-.227,.135,1.039,pearl,TRIM);
   h.box(a,2.824,s*1.581,w-.319,.209,.107,navy,TRIM);
   h.box(a,2.846,s*.86,w-.286,.013,.083,lamp,LIGHT);
   h.box(a,2.841,s*1.333,w-.293,.014,.057,warm,LIGHT);
   h.box(a,2.762,s*1.542,w-.427,.011,.054,cool,LIGHT);
   h.box(a,.972,s*.725,w-.283,.007,.012,copper,TRIM);
   for(let d of sides){
     const x=d*3.85;
     h.box(x,2.777,s*1.578,1.243,.239,.115,ink,TRIM);
     h.panel(x,2.777,s*1.514,1.124,.223,-s,[1.35,1.344,1.379],LABEL,53);
     h.panel(x,2.792,s*1.641,1.123,.169,s,[.977,1.11,1.21],LABEL,27);
     h.box(x,.974,s*1.38,1.572,.012,.069,0xffb33e,TRIM);
     for(let i=-5;i<=5;i++)h.box(x+i*.136,.976,s*1.28,.071,.017,.051,0xd5a564,TRIM);
     h.panel(d*1.884,2.776,s*1.518,1.033,.207,-s,[1.356,1.406,1.441],LABEL,d*s>0?60:61);
   }
   seatBank(h,-2.851,2.851,10,s,c);
   if(l< -6)seatBank(h,-6.882,-4.877,3,s,c);
   if(r>6)seatBank(h,4.877,6.882,3,s,c);
 }
 return h;
}

function finishing(c){
 const [l,r]=limits(c),h=new Hull();
 for(let j=Math.ceil(l+.4);j<r-.4;j++){
   h.box(j,.972,0,.011,.003,3.279,navy,TRIM);
   h.box(j,2.933,0,.018,.011,1.411,navy,TRIM);
   h.box(j+.372,2.93,0,.119,.017,.243,steel,TRIM);
 }
 for(let s of sides){
   const strap=c%2===0?0x8abbce:0xe0a668;
   for(let j=Math.ceil((l+.424)/.634);j*.634<r-.421;j++){
     const x=j*.634,z=.746*s;
     if(Math.abs(Math.abs(x)-3.85)<.809)continue;
     if(j%2===0)h.box(x,2.893,z,.056,.114,.052,steel,RAIL);
     h.move=[x,2.859,-2];
     h.box(x,2.789,z,.042,.157,.023,navy,TRIM);
     h.box(x,2.731,z,.062,.037,.047,chrome,RAIL);
     const p=[[-.014,2.717],[-.131,2.579],[-.114,2.534],[.114,2.534],[.131,2.579],[.014,2.717],[-.014,2.717]];
     h.skin(p.map(([u,y])=>[[x+u,y,z-.009],[x+u,y,z+.009],[x+.816*u,2.601+.781*(y-2.601),z+.009],
       [x+.816*u,2.601+.781*(y-2.601),z-.009],[x+u,y,z-.009]]),strap,TRIM);
     h.rail([x-.081,2.55,z],[x+.081,2.55,z],.019,0x514045,TRIM);
     h.move=[0,0,0];
   }
   for(let d of sides){
     const end=d>0?r:l;
     if(Math.abs(end)<6)continue;
     const x=5.903*d;
     h.box(x,2.634,s*1.351,1.926,.029,.519,steel,TRIM);
     h.box(x,2.649,s*1.076,1.969,.048,.047,chrome,RAIL);
     for(let k of sides)h.box(x+.915*k,2.741,s*1.307,.039,.195,.437,steel,TRIM);
     h.box(x+.309*s,2.731,s*1.34,.673,.149,.347,c*s>0?0xae6549:0x304454,VINYL);
     for(let k of sides)h.box(x+.309*s+.242*k,2.751,s*1.339,.04,.173,.355,ink,TRIM);
   }
   for(let j=0;j<9;j++)h.rail([-2.287+.57*j-.283,1.463,1.022*s],[-2.287+.57*j-.283,1.439,1.397*s],.003,navy,VINYL,3);
 }
 // Wheeled suitcases beside the gangway, clear of door and seat positions.
 const x=(c<0?r-.873:l+.873),z=c%2===0?.295:-.295,k=c<0?0x9f4b42:0x458080;
 h.box(x,1.301,z,.248,.516,.391,k,VINYL);
 h.box(x,1.207,z,.261,.024,.408,ink,TRIM);
 for(let s of sides){
   h.box(x,1.014,z+.125*s,.081,.096,.051,navy,TRIM);
   h.rail([x,1.54,z+.107*s],[x,1.894,z+.107*s],.014,chrome,RAIL);
 }
 h.rail([x,1.891,z-.112],[x,1.891,z+.112],.024,navy,TRIM);
 return h;
}

export function satelliteCoaches(train,shop){
 const full=train.geometry,distant=shop.batch(distantTrain(),'Loop / horizon').geometry;
 const panes=glass(shop.doors);train.add(panes);
 const rigs=coaches.map(c=>{
   const trim=shop.batch(trimCoach(c),'Loop / coach 0'+(c+3));
   const seats=shop.batch(finishing(c),'Loop / fittings 0'+(c+3));
   trim.position.x=seats.position.x=c*pitch;
   trim.frustumCulled=seats.frustumCulled=true;
   train.add(trim,seats);
   return {c,trim,seats};
 });
 return p=>{
   const dx=p.x-train.position.x,d2=(p.z-64)**2+(p.y-14.15)**2;
   const inside=Math.abs(dx)<6.679&&Math.abs(p.z-64)<1.641&&p.y>13&&p.y<14.921;
   const far=Math.max(0,Math.abs(dx)-38)**2+d2>95**2;
   const newGeometry=far?distant:full;
   if(train.geometry!==newGeometry){
     train.geometry=newGeometry;train.computeBoundingSphere();
   }
   panes.visible=!inside&&!far;
   for(let {trim,seats,c} of rigs){
     const r2=(dx-c*pitch)**2+d2;
     trim.visible=!inside&&r2<89**2;
     seats.visible=!inside&&r2<32**2;
   }
 };
}

// At more than 90 m from even the closest coach the undercarriage,
// individual joints and cab controls are subpixel. Keep the tapered nose,
// real inter-car gaps and running lights in one inexpensive distant shell.
function distantTrain(){
 const h=new Hull();
 for(let c=-2;c<=2;c++){
   const [a,b]=limits(c),x=c*pitch,l=x+a,r=x+b,ctr=(l+r)*.5,w=r-l;
   h.box(ctr,1.931,0,w,1.99,3.489,navy,METAL);
   h.box(ctr,.728,0,w,.429,3.393,iron,METAL);
   h.box(ctr,3.063,0,w,.381,3.461,pearl,METAL);
   h.box(x,3.421,0,8.317,.343,2.167,steel,METAL);
   if(c<2)h.box(x+pitch*.5,1.93,0,.591,2.701,3.093,ink,METAL);
   for(let s of sides){
     h.skin([l,r].map(u=>[[u,2.977,s*1.787],[u,3.217,s*1.633],[u,3.427,s*.836],[u,3.427,0]]),pearl,METAL);
     const plate=(u,y,z,width,height,k,m=METAL)=>h.panel(u,y,z*s,width,height,s,k,m);
     plate(ctr,1.224,1.794,w,.684,steel);
     plate(ctr,1.168,1.801,w,.172,navy);
     plate(ctr,2.981,1.801,w,.051,cool,LIGHT);
     plate(ctr,.841,1.802,w,.067,[2.959,1.056,.17],LIGHT);
     for(let [u,v,n] of openings(c)){
       const step=n?(v-u)/n:0;
       for(let j=0;j<n;j++){
         const y=x+u+step*(j+.5);
         plate(y,2.158,1.783,step-.154,1.058,j%2?[.156,.161,.184]:[.117,.144,.164],LIGHT);
         plate(y,2.641,1.797,step-.162,.059,[.372,.319,.251],LIGHT);
       }
     }
     for(let d of sides){
       const t=x+3.85*d;
       plate(t,1.874,1.818,1.613,1.963,ink);
       for(let i of sides){
          h.move=[Math.abs(t)<26.8?i*.78:0,0,-1];
          plate(t+.398*i,1.887,1.854,.771,1.916,steel);
          plate(t+.398*i,2.186,1.864,.54,.956,[.093,.127,.156],LIGHT);
          plate(t+.116*i,1.51,1.87,.063,.145,cool,LIGHT);
          h.move=[0,0,0];
       }
     }
     h.box(x+4.731*s,.434,0,2.877,.507,2.777,ink,METAL);
   }
   if(Math.abs(c)===2){
     const d=Math.sign(c),u=x+5.54*d,front=x+7.885*d;
     for(let s of sides){
       const a=[u,.598,s*1.719],b=[u,1.866,s*1.756],c0=[u,3.407,s*1.546];
       const f=[front,.659,s*.948],g=[front,1.438,s*1.121],j=[front-1.037*d,2.471,s*.821];
       h.q(a,b,g,f,pearl,METAL);h.q(b,c0,j,g,ink,GLASS);
       h.q(c0,[u,3.407,0],[j[0],2.471,0],j,pearl,METAL);
       h.q(a,f,[front,.659,0],[u,.598,0],navy,METAL);
       h.q(b,[u,1.919,s*1.759],[g[0],1.476,g[2]],g,cool,LIGHT);
       h.q([front,1.438,0],g,j,[j[0],j[1],0],ink,GLASS);
       h.q([front,.659,0],f,g,[front,1.438,0],navy,METAL);
       h.end(front+d*.014,1.213,s*.699,.587,.119,d,d>0?[3.41,3.17,2.68]:[3.556,.073,.031],LIGHT);
     }
   }
 }
 return h;
}
