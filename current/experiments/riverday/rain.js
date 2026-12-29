import * as T from 'three';
import {hall} from './seam-plan.js';
import {timber} from './slipway.js';
import {pavilion as O} from './reserve.js';
import {road,home as H,meridian as M,iris as I,link,banks} from './layout.js';
import {clamp,ease} from './weather.js';
const {max,min,exp,hypot,floor,abs,PI,sin,cos}=Math;
// A single streak pass in world space. Drops wrap at the rim of a cylinder
// around the eye; no glass-covering overlay when the camera crosses a door.
const vert=`
uniform vec4 shower;
uniform vec4 canopy;
uniform vec2 bearing;
uniform float breeze;
uniform float grade;
uniform vec4 lots[14];
uniform vec4 eaves[14];
uniform vec4 caps[14];
uniform int nCaps;
attribute vec4 offset;
varying float strength;
#include <common>
#include <logdepthbuf_pars_vertex>
void main(){
 float k=offset.z, wind=shower.y;
 vec3 pos=position;
 float fall=shower.x*(13.9+6.85*k);
 vec3 point=vec3(offset.x+wind*fall,offset.w-fall,offset.y+.026*fall);
 point=mod(point-cameraPosition+vec3(22.,12.,22.),vec3(44.,24.,44.))-vec3(22.,12.,22.);
 float h=length(point.xz);
 vec3 d=point+cameraPosition;
 vec2 ab=d.xz-canopy.xy;
 ab=mat2(bearing.x,bearing.y,-bearing.y,bearing.x)*ab;
 float f=step(max(abs(ab.x)-canopy.z,abs(ab.y)-canopy.w),0.);
 if(bearing.y>.1){
    vec2 box=abs(ab);
    float r=box.x>8.?7.75:8.;
    float a=box.x>8.?abs(box.x-15.75):box.x;
    float e=box.x>8.?4.14:6.25;
    f*=step(box.y,box.x>8.?8.53:11.);
    f*=step(d.y,3.24+e+e*1.18*sqrt(max(0.,1.-a*a/(r*r))));
 }
 // The bookseller's L-shaped arcade shelters the reader, including the
 // return around the west wall. Above the eaves the rain is still visible.
 if(d.x>104.84&&d.x<115.9&&d.z> -70.217&&d.z< -56.908&&d.y<14.58)f=1.;
 if(d.x>103.66&&d.x<105.22&&abs(d.z+61.905)<1.38&&d.y<10.532)f=1.;
 if(d.y<6.17&&d.x>100.92&&d.x<105.09&&abs(d.z+61.462)<1.964)f=1.;
 if(d.x>66.57&&d.x<77.29&&d.z>22.79&&d.z<38.91&&d.y<6.91)f=1.;
 if(d.x>69.84&&d.x<77.29&&d.z>26.07&&d.z<38.91&&d.y<18.72)f=1.;
 if(d.y>grade)f=0.;
 // Sloping glass roofs and the open-sided stall. Rain continues
 // beyond the actual door openings, even when looking out through glass.
 if(d.x< -912.&&d.z< -141.){
    if(d.x> -975.&&d.x< -945.&&abs(d.z+186.)<4.&&d.y<7.532-.4*abs(d.z+186.))f=1.;
    if(d.x> -978.&&d.x< -948.&&abs(d.z+203.)<4.&&d.y<7.532-.4*abs(d.z+203.))f=1.;
    if(d.x> -982.&&d.x< -952.&&abs(d.z+220.)<4.&&d.y<7.532-.4*abs(d.z+220.))f=1.;
    if(abs(d.x+916.44)<2.79&&abs(d.z+163.49)<1.79&&d.y<6.67-.48*abs(d.z+163.49))f=1.;
    if(abs(d.x+947.)<3.4&&d.z> -146.56&&d.z< -144.56&&d.y<5.84)f=1.;
 }
 // The station has no side walls. Only drops beneath the sloping
 // roof are removed. The kitchen and the porch have different heights.
 if(d.z< -1849.&&d.y<13.){
    if(abs(d.x-(${hall[0]}))<10.36&&abs(d.z-(${hall[1]}))<3.17&&d.y<7.693-.272*abs(d.z-(${hall[1]})))f=1.;
    if(d.x> -209.&&d.x< -110.&&d.z> -2003.){
       for(int i=0;i<14;i++){
          vec2 delta=d.xz-lots[i].xy;
          vec2 a=eaves[i].xy;
          vec2 uv=vec2(dot(delta,vec2(a.x,-a.y)),dot(delta,a.yx));
          if(abs(uv.x)<lots[i].z&&abs(uv.y)<lots[i].w&&d.y<eaves[i].z)f=1.;
          if(abs(uv.x)<2.85&&uv.y>=lots[i].w&&uv.y<lots[i].w+1.762&&d.y<6.23-.224*(uv.y-lots[i].w))f=1.;
       }
    }
 }
 // Public hall, low colonnades, and the recessed high canopy.
 vec2 m=vec2(abs(d.x+350.),d.z+1180.);
 if(m.x<27.246&&m.y>63.41&&m.y<91.277&&d.y<8.938)f=1.;
 if(m.x<12.22&&m.y>69.19&&m.y<87.24&&d.y<15.453)f=1.;
 if(m.x<9.053&&m.y>=87.24&&m.y<92.011&&d.y<15.358)f=1.;
 if(d.x> -323.19&&m.x<81.63&&d.y<8.867){
    float t=abs(m.y),s=m.x+t;
    if(m.x<61.404&&m.y>69.46&&m.y<74.534)f=1.;
    if(m.x>72.53&&t<50.42)f=1.;
    if(m.x>61.18&&t>=49.22&&s>119.24&&s<133.31)f=1.;
    if(m.x>56.95&&m.y>57.89&&s>127.75&&s<135.03)f=1.;
 }
 vec2 fromLake=d.xz-vec2(${timber.x},${timber.z});
 if(abs(fromLake.x)<38.&&abs(fromLake.y)<33.){
    vec2 front=vec2(${sin(timber.a)},${cos(timber.a)});
    vec2 e=vec2(dot(fromLake,vec2(front.y,-front.x)),dot(fromLake,front));
    if(e.x> -33.3&&e.x<30.4&&abs(e.y)<2.62&&d.y<6.68-.19*e.y)f=1.;
 }
 if(d.y<7.){
    for(int i=0;i<14;i++){
       if(i>=nCaps)break;
       vec4 cap=caps[i];
       vec2 delta=d.xz-cap.xy;
       if(d.y<cap.z&&dot(delta,delta)<cap.w)f=1.;
    }
 }
 float end=pos.y*(.072+.174*k+.033*shower.z);
 d+=vec3(-end*wind,end,-.026*end);
 float damp=1.-smoothstep(5.,22.,h);
 strength=(.032+.293*k*k)*damp*(1.-f)*smoothstep(.64,1.911,h)*shower.w*step(d.y,28000.);
 gl_Position=projectionMatrix*viewMatrix*vec4(d,1.);
 #include <logdepthbuf_vertex>
}`;
const frag=`
uniform float light;
varying float strength;
#include <logdepthbuf_pars_fragment>
void main(){
 #include <logdepthbuf_fragment>
 gl_FragColor=vec4(vec3(.781,.872,1.)*(.411+.446*light),strength);
}`;
export function showers(g){
 const N=21392,pos=new Float32Array(N*6),coef=new Float32Array(N*8),geo=new T.BufferGeometry();
 let seed=227;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 for(let i=0;i<N;i++){
    const data=[rand()*44,rand()*44,rand(),rand()*24];
    pos[i*6+4]=1;coef.set(data,i*8);coef.set(data,i*8+4)
 }
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('offset',new T.BufferAttribute(coef,4));
 const uniforms={shower:{value:new T.Vector4()},canopy:{value:new T.Vector4()},bearing:{value:new T.Vector2()}, grade:{value:0},light:{value:1}};
 const lots=g.seam?.lots??Array.from({length:14},()=>({F:{x:0,z:0,u:1,w:0},w:0,d:0,floors:0}));
 uniforms.lots={value:lots.map(({F,w,d})=>new T.Vector4(F.x,F.z,w/2,d/2))};
 uniforms.eaves={value:lots.map(({F,floors})=>new T.Vector4(F.u,F.w,road+3.078*floors+.231,0))};
 const capCentre=new T.Vector3(),caps=Array.from({length:14},()=>new T.Vector4());
 uniforms.nCaps={value:0};uniforms.caps={value:caps};
 const rain=new T.LineSegments(geo,new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:frag,transparent:true,depthWrite:false}));
 rain.frustumCulled=false;rain.name='Summer · rain';rain.renderOrder=120;g.scene.add(rain);
 g.ticks.push((q,t,quality)=>{
    rain.visible=q.rain>.0018;
    if(!rain.visible)return;
    const {x,y,z}=g.camera.position;
    const r=uniforms.canopy.value;
    uniforms.bearing.value.set(1,0);
    let hall=null,dist2=30.64**2;
    if(x<-188&&z<-784&&y<27)for(let h of g.porticoes){
       const d=(x-h.F.x)**2+(z-h.F.z)**2;
       if(d<dist2){dist2=d;hall=h}
    }
    if(hall){
       const {F,r:width,l,h}=hall;
       const [c,d]=F.at(0,(2.48-l)*.5);
       r.set(c,d,hall.name==='Sapphire'?hall.span:width+.25,(l+2.48)*.5);
       uniforms.bearing.value.set(cos(F.a),sin(F.a));uniforms.grade.value=road+h
    }
    else if(g.cycleLot&&hypot(x-g.cycleLot.F.x,z-g.cycleLot.F.z)<37){
       const {F,w}=g.cycleLot;
       r.set(...F.at(0,-2.841),w/2,4.257);
       uniforms.bearing.value.set(F.u,F.w);uniforms.grade.value=road+3.371
    }
    else if(hypot(x-O.x,z-O.z)<57){r.set(O.x,O.z,23.5,11);uniforms.grade.value=17.12;uniforms.bearing.value.set(cos(O.a),sin(O.a))}
    else if(hypot(x-H.x,z-H.z)<43){r.set(H.x+.96,H.z+6.66,14.967,6.69);uniforms.grade.value=24}
    else if(hypot(x-I.x,z-I.z)<52){r.set(I.x-4.101,I.z,13.708,19.49);uniforms.grade.value=17}
    else if(hypot(x-M.x,z-M.z)<119&&y<24){r.set(M.x,M.z+65.41,11.92,4.12);uniforms.grade.value=12.5}
    else if(hypot(x-M.x,z-M.z)<120){r.set(M.x,M.z,31.59,31.59);uniforms.grade.value=M.roof}
    else r.set(1e6,1e6,0,0);
    if(g.track&&g.track.root.position.distanceTo(g.camera.position)<2.76&&y>9&&y<M.lounge+1.68){
       let v=g.track.root.position;r.set(v.x,v.z,2.48,1.912);uniforms.grade.value=y+1.89;
    }
    let n=0;
    for(const c of g.rainCaps??[]){
       let cx=c.x,cz=c.z,cy=c.y;
       if(c.root){
          if(!c.root.visible||!c.handle.visible)continue;
          c.handle.localToWorld(capCentre.set(0,.68,0));
          cx=capCentre.x;cz=capCentre.z;cy=capCentre.y
       }
       if((cx-x)**2+(cz-z)**2<24**2&&y<17) caps[n++].set(cx,cz,cy,c.r*c.r);
       if(n===caps.length)break
    }
    uniforms.nCaps.value=n;
    uniforms.shower.value.set(t%2973,.037+.0213*q.breeze+.0151*sin(.88*t),q.rain,(.37+.711*q.rain)*(quality>0?.897:.811));
    uniforms.light.value=q.light;
    geo.setDrawRange(0,2*floor((quality>0?N:13310)*(.08+.92*q.rain)))
 })
}
export function pulse(q,t){
 if(!q.storm||q.rain<.468)return 0;
 const at=(t+3.314+q.seed*.071)%14.774;
 return q.rain*.323*(ease(.13,.18,at)-ease(.18,.448,at)+.62*(ease(.53,.58,at)-ease(.58,1.151,at)))
}

