import * as T from 'three';
import {noise,random} from './sky.js';
import {reflection} from './auric-ground.js';
import {slab as Y} from './auric-plan.js';
import {Part,tau,PI,S,lamp,lerp,nudge,iron,ink,night,slate,alloy,silver,bronze,copper,brass,teak,cream,
  gold,pearl,sky,peach,mint,metal,timber,concrete,light,tile,leaf,lampGlass,tap} from './auric-kit.js';
const {abs,sin,cos,pow,floor,sqrt}=Math;
const X=-168,Z=-501.3;
const outer=6.221,wet=5.573,inner=1.592;
export const pool=[X,Z,outer];
function basin(work){
 const {scene,map,kit,root}=work,ref=reflection(scene,map);
 // One reflection pass serves both the paving and the pool. The water
 // uses the same height, with a 24 mm bias to keep the basin floor hidden.
 const water=new T.RingGeometry(inner-.044,wet+.052,96,1);
 water.rotateX(-PI*.5);
 const shader=new T.ShaderMaterial({
   uniforms:{...kit,...ref.uniforms},
   vertexShader:`
    varying vec3 p;
    varying vec4 proj;
    void main(){
       p=(modelMatrix*vec4(position,1.)).xyz;
       proj=projectionMatrix*viewMatrix*vec4(p,1.);
       gl_Position=proj;
    }`,
   fragmentShader:noise+tap+`
    uniform float seconds,glossGain;
    uniform sampler2D northImage;
    varying vec3 p;
    varying vec4 proj;
    void main(){
       vec2 d=p.xz+vec2(168.,501.3);
       float t=seconds;
       float r=length(d);
       float a=atan(d.y,d.x);
       float wedge=(fract(a*1.909859317+.5)-.5)*.52359877;
       vec2 local=r*vec2(cos(wedge),sin(wedge));
       float impact=length(local-vec2(3.903,0.));
       float splash=sin(23.429*impact-7.86*t)*exp(-1.986*impact);
       float rings=pow(max(0.,cos(26.121*impact-7.417*t)),3.)*exp(-3.141*impact);
       vec2 wave=vec2(noise(p.xz*vec2(4.,14.)+vec2(.157,.427)*t),
                     noise(p.xz*vec2(12.,4.)-vec2(.362,.234)*t))-.5;
       wave+=splash*.59;
       vec2 uv=proj.xy/proj.w*vec2(.5,-.5)+.5;
       vec2 q=clamp(uv+wave*vec2(.011,.021),.002,.998);
       vec3 eye=normalize(cameraPosition-p);
       float fres=pow(max(.0,1.-eye.y),2.46);
       vec3 m=textureLod(northImage,q,1.284+.742*wave.x).rgb;
       float bands=.5+.5*sin(6.181*r-1.87*t+.46*splash);
       float shoal=exp(-2.279*min(r-1.59,5.58-r));
       vec3 gold=vec3(.483,.268,.087)*exp(-1.369*(r-1.59));
       vec3 teal=vec3(.028,.284,.231)*(.274+.724*shoal);
       vec3 c=(gold+teal)*(.646+.36*bands+.46*wave.y+.23*splash);
       c+=m*(.316+.57*fres)*glossGain;
       c+=vec3(.372,.973,.865)*(.92+.61*splash)*exp(-13.057*impact)+vec3(.362,.609,.592)*rings;
       c+=vec3(.261,.287,.296)*pow(abs(wave.x),3.);
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
    }`
 });
 const m=new T.Mesh(water,shader);m.name='Aureole · spring';m.position.set(X,Y+.024,Z);
 root.add(m);ref.faces.push(m)
}
function fount(work){
 const {kit,root}=work;
 const v=[],randomize=random(126);
 // Water falls freely after the mouth. Individual beads move along a
 // parabola with a small spread at landing; new beads leave continuously.
 for(let i=0;i<12;i++){
    const a=i*tau/12;
    for(let j=0;j<71;j++){
       const t=(j+randomize())/71;
       v.push(a,t,randomize())
    }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));
 g.boundingSphere=new T.Sphere(new T.Vector3(X,Y+.4,Z),6);
 g.boundingBox=new T.Box3(new T.Vector3(X-6,Y,Z-6),new T.Vector3(X+6,Y+1.4,Z+6));
 const shader=new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:kit,
   vertexShader:`
     uniform float seconds;
     varying float opacity;
     void main(){
       float a=position.x;
       float t=fract(position.y+seconds*1.1941);
       float q=position.z;
       float r=mix(5.214,3.903,t)+.028*t*(q-.5);
       float y=4.624+.148*(1.-t)+3.441*t*(1.-t);
       a+=(q-.5)*(.004+.014*t*t);
       vec3 p=vec3(-168.+r*cos(a),y,-501.3+r*sin(a));
       vec4 view=viewMatrix*vec4(p,1.);
       gl_Position=projectionMatrix*view;
       gl_PointSize=clamp((11.+17.*q)*projectionMatrix[1][1]/(-view.z),1.,16.);
       opacity=(.113+.602*q*q)*smoothstep(0.,.06,t)*(1.-smoothstep(.91,1.,t));
     }`,
   fragmentShader:`
      varying float opacity;
      void main(){
         vec2 q=gl_PointCoord-.5;
         float d=dot(q,q);
         gl_FragColor=vec4(.719,1.,.961,opacity*(1.-smoothstep(.04,.253,d)));
      }`
 });
 const m=new T.Points(g,shader);m.name='Aureole · arching jets';root.add(m)
}
export function courtyard(work,plant){
 const {plan,bulb,add}=work;
 const h=new Part(),d=new Part(),l=new Part(),loop=[];
 const at=(r,a,y)=>[X+r*cos(a),Y+y,Z+r*sin(a)];
 const ring=(r,R,H,hue,k=metal,shift=.021)=>h.turn(X,Y,Z,
     [[r,-.046],[r,H-.031],[r+.036,H],[R-.043,H],[R,H-.037],[R,-.046]],hue,k,80,'y');
 const P=lamp(pearl,1.239),M=lamp(mint,1.116);
 ring(wet,outer,.361,slate,concrete);
 ring(wet+.013,outer-.012,.394,bronze);
 ring(wet+.042,outer-.069,.423,0x887264,concrete);
 h.ring(X,Y+.268,Z,outer,.043,brass,metal,84,4,'y');
 h.ring(X,Y+.22,Z,outer,.024,lamp(gold,.859),light,84,4,'y');
 h.ring(X,Y+.173,Z,wet,.036,M,light,84,4,'y');
 ring(inner-.185,inner+.024,.537,bronze);
 h.cylinder(X,Y+.192,Z,inner-.092,.612,0x433137,concrete,54);
 h.ring(X,Y+.391,Z,inner+.011,.031,brass,metal,67,5,'y');
 h.ring(X,Y+.194,Z,inner+.021,.021,lamp(gold,1.22),light,67,5,'y');
 const roll=random(447);
 for(let j=0;j<112;j++){
    const r=.692+.706*roll(),a=j*2.39996;
    const p=at(r,a,.497);
    const w=.069+roll()*.13;
    d.sphere(...p,w,j%4?slate:0x8b7367,concrete,5,.492,.81);
    if(j%3!==2){
      for(let k=0;k<7;k++){
         const b=a+k*2.39996;
         const tip=nudge(p,.294*cos(b),.138+roll()*.432,.294*sin(b));
         const m=lerp(p,tip,.461);
         d.q(p,nudge(m,-.066*sin(b),.073,.066*cos(b)),tip,nudge(m,.058*sin(b),.065,-.058*cos(b)),[0x246d59,0x498a52,0x599666,0x85ac56][k%4],leaf)
      }
    }
 }
 for(let j=0;j<48;j++){
    const a=j*tau/48;
    const [x,y,z]=at(outer,a,.143);
    loop.push([x,z]);
    d.trim(at(wet+.053,a,.417),at(outer-.093,a,.417),.023,ink);
    if(j%4===0){
       const Q=at(5.218,a,.068);
       h.cylinder(...Q,.123,.157,bronze,metal,10);
       h.cylinder(...nudge(Q,0,.085,0),.074,.034,M,light,8);
       // A continuous narrow core below the moving droplets.
       for(let k=0;k<19;k++){
          const P=u=>at(5.214-1.311*u,a,.024+.148*(1-u)+3.441*u*(1-u));
          d.trim(P(k/19),P((k+1)/19),.019,lamp(0x81d8e4,.767),light)
       }
       bulb(x,Y+.74,z,j%12?mint:peach,.418,2.674,2.344,2.936)
    }
 }
 plan.add(loop,.344);
 // Timber seating breaks the stone ring into eight arcs; brass seams and
 // lights follow the radial joints, leaving gaps to reach the pool.
 for(let j=0;j<8;j++){
   const a=j*tau/8;
   for(let u=0;u<4;u++){
     const r=5.751+u*.124;
     for(let k=0;k<6;k++){
       const b=a+(k-3)*.068;
       const start=at(r,b+.0006,.468),end=at(r,b+.0674,.468);
       d.strip([start[0],start[2]],[end[0],end[2]],Y+.468,.078,.112,u===3?0xa66838:teak,timber)
     }
   }
   for(const t of S){
      const b=a+t*.209;
      d.trim(at(5.674,b,.481),at(6.173,b,.481),.049,brass)
   }
   const P=at(outer+.051,a+.391,.259);
   h.cylinder(...P,.092,.517,ink,metal,8);
   h.cylinder(...nudge(P,0,.271,0),.09,.065,lamp(pearl,1.968),light,8)
 }
 add(h,'Aureole · reflecting pool',202);
 add(d,'Aureole · timber seats',92);
 plant(X,Y+.44,Z,1.083,314,0);
 basin(work);fount(work)
}
