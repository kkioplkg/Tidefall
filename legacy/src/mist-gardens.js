import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {rainSill} from './rain-sill.js';
import {upperGarden} from './upper-garden.js';
import {pouring} from './rain-glass.js';
import {tree} from './lake-grove.js';
import {bush} from './north-sunfold.js';
const teal=0x56e4c2,waterline=0xb5facf,olive=0x324d46,petrol=0x285362,
      linen=0x477472,mahogany=0x985539,bronze=0xca8d52,petal=0xec9585;
import {fans} from './mist-plan.js';
import {waterStairs} from './water-stairs.js';
const ellipse=(x,z,a,b,r,n=32)=>Array.from({length:n},(_,i)=>{
   const k=tau*i/n,u=a*sin(k),v=b*cos(k);
   return [x+u*cos(r)+v*sin(r),z-u*sin(r)+v*cos(r)]
});
const at=(x,z,r,a,h)=>[x+r*sin(a),y+h,z+r*cos(a)];
function soil(kit,h,d){
  // Preserve the broad pathways running east-west and along both banks.
  // The hollows in between are sized to the catchment of each mist sail.
  const roots=[
    [-236.37,-882.38,7.4,2.95,-.29],[-235.56,-906.12,2.72,8.41,.27],
    [-213.37,-913.89,12.57,2.73,.072],[-203.67,-897.39,3.47,10.39,-.443],
    [-192.39,-913.372,6.593,3.041,-.166],[-161.484,-911.77,11.48,3.577,.227],
    [-148.493,-896.56,3.436,7.029,.451],[-165.715,-871.758,10.291,3.182,.232],
    [-187.069,-867.358,7.117,3.414,-.394],[-228.36,-848.024,7.132,2.773,-.29],
    [-234.337,-864.641,2.751,8.461,-.401],[-211.116,-882.84,6.913,2.196,-.414],
    [-151.894,-859.419,5.764,2.614,1.143],[-194.23,-885.921,2.384,5.553,.312],
    [-229.63,-828.674,1.851,6.493,.148],[-242.176,-756.75,1.71,5.731,.048],
    [-240.05,-785.9,2.114,6.464,-.228]
  ];
  for(const [i,[x,z,u,v,a]] of roots.entries()){
     const edge=ellipse(x,z,u,v,a),key=stamp(864501,i,371),rng=stream(key);
     // A shallow kerb of rough-cut basalt has a thin copper cap. Gaps
     // in the line light give the beds their own metre instead of a grid.
     kit.polygon(edge,.409,'rain bed');
     h.podium(edge,y-.07,.529,0x354252,olive,concrete);
     h.rim(edge,y+.451,.074,.117,mahogany);
     for(let k=0;k<32;k++){
        if((k+3*i)%8<5)d.strip(edge[k],edge[(k+1)%32],y+.276,.034,.091,lit(i%3?ivory:teal,1.002),light);
        if(k%4===0){
           const [x0,z0]=edge[k];
           d.cylinder(x0,y+.497,z0,.074,.033,brass,metal,8);
           if(k%8===0)kit.pool(x0,z0,i%3?ivory:teal,2.58,2.393,.37)
        }
     }
     const ax=u>v?1:0;
     for(let j=-1;j<=1;j++){
        const du=ax*u*j*.62,dv=(1-ax)*v*j*.62;
        const X=x+du*cos(a)+dv*sin(a),Z=z-du*sin(a)+dv*cos(a);
        const height=(j===0?9.244:5.948)+rng()*4.864;
        const i0=kit.api.groves.length;
        tree(kit,X,y+.408,Z,height,stamp(key,j+2),j===0&&i%4===1,j===0&&i%4===0);
        if(j&&i%4===1)kit.api.groves[i0].species=4;
        if(j&&i%4===3)kit.api.groves[i0].species=2
     }
     for(let j=0;j<21;j++){
        const b=tau*j/21,r=.493+.287*rng(),dx=sin(b)*r*u,dz=cos(b)*r*v;
        const U=x+cos(a)*dx+sin(a)*dz,V=z-sin(a)*dx+cos(a)*dz;
        bush(d,U,y+.429,V,.496+.731*rng(),stamp(key,27,j),7,j%4===0)
     }
  }
}
// A set of folded vanes opens upward. The tips alternate in height and
// triangulated braces transfer their load into the four central piles.
function canopy(kit,h,d,g,i){
 const [x,z,r,H,glow]=fans[i],wide=r/13.56,n=12;
 const point=(u,a=.0,v=.0)=>at(x,z,u,a,v);
 const indigo=i===0?0x256267:i===1?0x784557:0x3d547a;
 const tint=i===0?0x93c9bc:i===1?0xefb399:0x9ec9ff;
 const top=H*.55,R=3.463*wide+.973;
 const bottom=ellipse(x,z,R,R,0,40);
 kit.polygon(bottom,.452,'cistern '+i);
 for(let k=0;k<48;k++){
    const a=k*tau/48,b=(k+1)*tau/48;
    const u=(m,A,q=.023)=>point(m,A,q);
    h.q(u(R,a),u(R,b),u(R+2.806,b),u(R+2.806,a),k%2?0x71504c:0x714b45,timber);
    if(k%2===0)d.trim(u(R+2.755,a,.034),u(R+2.755,b,.034),.043,brass);
    if(k%4===0){
       d.trim(u(R+.194,a,.041),u(R+2.364,a,.041),.018,tin);
       d.trim(u(R+2.513,a,.034),u(R+2.513,b,.034),.044,lit(tint,1.344),light)
    }
 }
 h.cylinder(x,y+.23,z,R,.624,0x2a3546,concrete,48);
 h.cylinder(x,y+.573,z,R-.07,.113,copper,metal,48);
 h.cylinder(x,y+.653,z,R-.203,.077,0x214357,water,48);
 for(const [Y,r1,w,c,k] of [[.193,R,.044,tin,metal],[.483,R,.039,lit(glow,1.009),light],[.686,R-.094,.095,brass,metal],[.744,R*.368,.117,bronze,metal]]){
    h.ring(x,y+Y,z,r1,w,c,k,48,5,'y')
 }
 for(let j=0;j<4;j++){
    const a=(j+.5)*PI*.5;
    h.trim(point(R*.28,a,.658),point(.531,a,top),.366,steelColor(i));
    h.trim(point(R*.322,a,.661),point(.736,a,top),.047,lit(glow,1.263),light);
    for(let k=0;k<6;k++){
       const p=point(R*.249,a,1.174+k*.832);
       d.cylinder(...p,.232,.145,brass,metal,12)
    }
 }
 // A dark piston, framed transparent gauge glass and a stepped brass collar.
 const span=top-1.252,foot=.71;
 h.cylinder(x,y+foot+span*.5,z,.284,span,indigo,metal,16);
 for(const s of [0,1]){
    const h0=foot+s*span,dir=s?-1:1;
    h.cylinder(x,y+h0,z,.947,.32,steelColor(i),grate,16);
    h.cylinder(x,y+h0+.137*dir,z,.843,.143,bronze,metal,24);
    h.ring(x,y+h0+.163*dir,z,.817,.043,lit(tint,1.431),light,24,4,'y');
    h.cylinder(x,y+h0+.267*dir,z,.539,.153,copper,metal,16)
 }
 for(let a=0;a<6;a++){
    const angle=(a+.5)*tau/6,pc=point(.492,angle,foot+span*.5);
    h.cylinder(...pc,.054,span,bronze,metal,6);
    d.trim(point(.547,angle,foot+.34),point(.547,angle,top-.907),.021,lit(tint,.872),light);
    if(a%2===1)continue;
    for(let n=0;n<21;n++){
       const X=point(.473,angle+.186,foot+span*(.093+n*.04));
       const tail=point(.473,angle+(n%4?.27:.435),foot+span*(.093+n*.04));
       d.trim(X,tail,n%4?.019:.03,n%4?brass:lit(ivory,1.117),n%4?metal:light)
    }
 }
 for(let k=0;k<5;k++){
    const h0=top*(.27+.143*k),r0=1.31-.092*k;
    h.ring(x,y+h0,z,r0,.057,bronze,metal,24,5,'y')
 }
 h.cylinder(x,y+top,z,2.431*wide,.86,iron,grate,24);
 h.cylinder(x,y+top-.43,z,2.071*wide,.132,lit(glow,1.783),light,24);
 h.ring(x,y+top+.318,z,2.444*wide,.126,brass,metal,32,5,'y');
 for(let j=0;j<n;j++){
    const m=j*tau/n+i*.113;
    // Each triangular panel terminates at a raised centreline. No warped
    // glazing: the join between the triangles is a real metal break.
    const reach=r*(j%2?.851:1),summit=H*(j%2?.877:1);
    const vane=(e,s,pad=0)=>{
       const a=m+s*.24*(.94+.06*e),l=wide*1.34+(reach-wide*1.34)*e*(1-.124*abs(s)*e);
       return point(l,a,top+.224+(summit-top)*(.136*e+.864*e*e)-abs(s)*(.183+1.402*e*wide)+pad)
    };
    for(let k=0;k<4;k++){
      const a=k*.25,b=a+.25;
      h.beam(vane(a,0),vane(b,0),.236,.302,copper);
      h.trim(vane(a,0,-.178),vane(b,0,-.178),.048,lit(j%2?tint:glow,1.412),light);
      for(const s of either){
         const A=vane(a,0),B=vane(b,0),C=vane(b,s),D=vane(a,s);
         const q=(j+k)%4===1||k===0?h:g,kind=q===h?metal:clear;
         q.tri(A,B,C,indigo,kind);q.tri(A,D,C,q===h?indigo:tint,kind);
         h.trim(C,D,.096,steelColor(i));
         h.trim(B,C,.082,bronze);
         d.trim(A,C,.038,linen);
         if(k===3)d.trim(B,C,.047,lit(glow,1.694),light);
         if(j%2===0){
           h.trim(vane(a,s*.97,-.088),vane(b,s*.97,-.088),.045,lit(tint,1.811),light)
         }
      }
    }
    const end=vane(1,0),elbow=vane(.73,0,-1.571*wide),point0=point(1.021,m,top*.582);
    h.trim(point0,elbow,.161,bronze);h.trim(elbow,end,.128,tin);
    for(let k=1;k<5;k++){
       const here=elbow.map((x,i)=>point0[i]+(x-point0[i])*k/5);
       h.trim(here,vane(.73*k/5,0,-.11),.08,steelColor(i));
       d.trim(here,vane(.73*(k+1)/5,0,-.093),.055,brass)
    }
    h.sphere(...end,.144,lit(tint,1.611),light,7);
    if(j%2===0){
       const knot=point(R*.743,m,top-.377);
       h.trim(knot,vane(.19,0,-.101),.097,bronze);
       d.trim(knot,point(R*.743,m,.701),.024,tin);
       for(let t=0;t<21;t++){
          const T=.829+t*(top-1.421)/21;
          d.cylinder(...point(R*.743,m,T),.047,.083,bronze,metal,5)
       }
       h.cylinder(...point(R*.743,m,.726),.296,.204,ink,grate,10);
       d.ring(...point(R*.743,m,.835),.236,.057,lit(glow,1.441),light,14,4,'y')
    }
 }
 kit.pool(x,z,glow,R+7.83,R+8.631,.953);
 return {x,z,R,H:top,n,glow}
}
const steelColor=i=>[0x25404b,0x513043,0x303952][i];

function trails(kit,tanks){
  const positions=[],color=[],tex=[],triangles=[];
  // One stream of small rings of water, driven by the same clock as the
  // outlet and the pressure lamps. The first drops emerge at the top.
  for(const [id,t] of tanks.entries()){
    const {glow,n,x,z,H,R}=t;
    const rng=stream(stamp(79,id));
    for(let j=0;j<n;j+=2){
      const a=tau*j/n+id*.113;
      const tip=at(x,z,R*.743,a,.819);
      for(let k=0;k<32;k++){
        const u=tau*rng(),r=.049+rng()*.231;
        const c=new T.Color((j+k)%3?glow:pearl).multiplyScalar(.56+rng()*.913);
        const L=.067+rng()*.213,W=.014+rng()*.023;
        const F=.543+rng()*.467,phase=rng();
        const b=positions.length/3;
        for(const [s,q] of [[-1,0],[1,0],[1,1],[-1,1]]){
           positions.push(tip[0]+r*sin(u)+s*W,tip[1]+L*q,tip[2]+r*cos(u)-W*s*.476);
           color.push(c.r,c.g,c.b);tex.push(phase,F,H-1.242,id)
        }
        triangles.push(b,b+1,b+2,b,b+2,b+3)
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('drip',new T.Float32BufferAttribute(tex,4));
  g.setAttribute('lamp',new T.Float32BufferAttribute(color,3));
  g.setIndex(triangles);
  const pressure=kit.api.rain.pressure;
  const mesh=new T.Mesh(g,new T.ShaderMaterial({
     uniforms:{time:kit.uniforms.time,pressure:{value:pressure}},side:T.DoubleSide,
     vertexShader:`
       attribute vec3 lamp;
       attribute vec4 drip;
       uniform float time;
       uniform vec3 pressure;
       varying vec3 tone;
       void main(){
          int i=int(drip.w);
          float u=fract(time*drip.y+drip.x);
          float s=.114+pressure[i];
          float f=smoothstep(drip.x-.055,drip.x,s);
          vec3 p=position;
          p.y+=drip.z*(1.-u*u);
          p.x+=sin(u*6.+time)*.069*u;
          float hit=1.25*smoothstep(.889,1.,u);
          tone=lamp*(.533+1.095*s+hit);
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
          if(f<.021)gl_Position=vec4(3.,3.,3.,1.);
       }`,
     fragmentShader:`varying vec3 tone;
       void main(){gl_FragColor=vec4(tone,1.);}`
  }));
  mesh.name='Mist garden · pressure chains';mesh.userData.animated=true;mesh.frustumCulled=false;
  kit.group.add(mesh);
  return mesh
}
function valve(kit,h,d){
  const [a,b]=fans[0],x=a-2.414,z=b+4.409;
  h.cylinder(x,y+.159,z,.463,.317,iron,metal,16);
  h.cylinder(x,y+.31,z,.356,.07,brass,metal,12);
  h.cylinder(x,y+.806,z,.168,1.051,copper,metal,12);
  h.box(x,y+1.306,z,1.12,.683,.391,0x18474c,grate);
  h.trim([x,y+.913,z],[a,y+.681,b],.133,brass);
  h.ring(x,y+1.285,z+.248,.371,.052,brass,metal,24,6);
  h.disk(x,y+1.285,z+.216,.314,.081,slate,metal,28);
  h.lamp(x,y+1.991,z,1.393,.063,.207,ivory,1.784);
  sign(h,'rain',x,y+1.816,z+.181,1.508,0,1.918,ink,brass);
  const w=new Press();
  w.ring(0,0,0,.287,.042,0xd96639,metal,32,6);
  w.disk(0,0,0,.084,.092,brass,metal,12);
  for(let j=0;j<5;j++){
     const a=j*tau/5;
     w.trim([0,0,0],[.281*sin(a),.281*cos(a),0],.038,copper)
  }
  w.disk(0,.284,.096,.045,.167,0xab6333,timber,12);
  w.disk(0,.284,.181,.046,.036,lit(pearColor,1.124),light,12);
  const wheel=kit.add(w,'Rain garden · valve',Infinity,false,{moving:true});
  wheel.position.set(x,y+1.284,z+.337);
  kit.api.rain.wheel=wheel;
  kit.solid(x,z,1.141,.773,.377,'rain catchment valve');
  kit.pool(x,z,0x65f1ce,3.77,4.78,1.039);
  let last=-1e6,count=0;
  const state=kit.api.rain;
  state.elapsed=t=>t-last;
  kit.api.local.push({id:'rain',at:[x+.776,z+2.704],
     near:p=>hypot(x-p.x,z-p.z)<3.84&&p.y<8.43,
     prompt:t=>t-last<16.66?'收起雨帘':'转动接雨轮　·　看三座伞落水',
     use(t){
        for(const f of kit.api.roofCourt?.list||[])f.quiet(t);
        if(t-last<16.66){state.closed=t;state.releaseAge=t-last;last=-1e6;return ['雨帘收起　·　铜链上还留着几滴水',1]}
        last=t;state.closed=-1e6;count++;
        return ['先听中间，再看西边。东边那座最晚下雨。',3]
     },
     state:t=>({flow:t-last<16.66,count,levels:state.pressure.toArray()})
  })
}
const pearColor=0xf5e4ba;
function lamps(kit,h,d){
   const poles=[[-235.442,-875.764],[-212.428,-891.578],[-197.121,-901.723],[-190.749,-878.493],
        [-180.844,-865.55],[-169.153,-889.31],[-148.317,-872.64],[-230.12,-854.27],[-201.331,-869.865],[-168.32,-854.41]];
   for(const [j,[x,z]] of poles.entries()){
     const a=j*.77;
     const pos=(r,k)=>at(x,z,r,a,k);
     h.cylinder(x,y+.354,z,.249,.766,iron,grate,10);
     h.cylinder(x,y+1.807,z,.099,3.758,bronze,metal,12);
     h.cylinder(x,y+.787,z,.191,.068,lit(teal,1.391),light,12);
     h.trim(pos(0,3.676),pos(.468,4.237),.134,copper);
     h.trim(pos(.468,4.237),pos(1.273,4.269),.125,brass);
     h.cylinder(...pos(1.028,3.516),.186,1.006,lit(ivory,1.733),light,12);
     for(let k=0;k<3;k++)d.cylinder(...pos(1.028,2.977+k*.091),.204,.052,brass,metal,12);
     h.cylinder(...pos(1.028,4.108),.297,.249,olive,metal,12);
     d.trim(pos(.693,3.531),pos(1.386,3.531),.041,copper);
     kit.solid(x,z,.402,.402,.373,'reed lamp');
     kit.pool(x,z,ivory,6.47,5.371,.697)
   }
}
export function mistGardens(kit){
  const h=new Press(),d=new Press(),g=new Press();
  const api=kit.api.rain={pressure:new T.Vector3(),closed:-1e6,releaseAge:0};
  upperGarden(kit);rainSill(kit);
  const tanks=fans.map((_,i)=>canopy(kit,h,d,g,i));
  soil(kit,h,d);lamps(kit,h,d);valve(kit,h,d);waterStairs(kit,h,d);
  const falls=trails(kit,tanks),glass=pouring(kit,tanks);
  kit.add(h,'Mist garden · copper rain trees');
  kit.add(g,'Mist garden · folded glass',563,true);
  kit.add(d,'Mist garden · lower fronds and links',137);
  const ease=t=>(t=min(1,max(0,t)),t*t*(3-2*t));
  kit.changes.push((t,p,camera)=>{
     const dist=hypot(p.x+187,p.y-y,p.z+897)*(camera.userData.lodScale||1);
     const age=api.elapsed(t);
     falls.visible=dist<143;glass.visible=dist<246;
     api.wheel.visible=dist<79;
     api.wheel.rotation.z=-5.215*ease(age/.713)*ease((16.66-age)/.839);
     for(let i=0;i<3;i++){
        api.pressure.setComponent(i,ease((age-2.824*i)/1.621)*ease((14.3+i-age)/2.11))
     }
     api.springs.mesh.visible=dist<138&&api.pressure.lengthSq()>.00019;
  })
}
