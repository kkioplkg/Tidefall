import * as T from 'three';
import {noise} from './sky.js';
import {vessel,nacelle,skids} from './nadir-fuselage.js';
import {choreograph,stand} from './nadir-service.js';
import {S,tau} from './nursery-base.js';

const vertex=`
 attribute vec4 tintSlot;
 varying vec4 paint;
 varying vec3 local,n,p;
 void main(){
   vec4 w=modelMatrix*vec4(position,1.);
   n=mat3(modelMatrix)*normal;paint=tintSlot;local=position;p=w.xyz;
   gl_Position=projectionMatrix*viewMatrix*w;
 }`;
const fragment=noise+`
 varying vec4 paint;
 varying vec3 local,n,p;
 uniform float elapsed;
 uniform vec3 colour;
 uniform vec4 lift;
 const vec3 polar=vec3(.153,.646,1.),amber=vec3(1.,.394,.094);
 float lobe(float x,float s){return 1./(1.+x*x*s);}
 void main(){
    vec3 N=normalize(n),V=normalize(cameraPosition-p);if(dot(N,V)<0.)N=-N;
    vec3 R=reflect(-V,N);
    float d=distance(cameraPosition,p),rim=pow(1.-max(0.,dot(N,V)),3.);
    int k=int(paint.w+.25);
    vec3 base=k==67?colour:paint.xyz;
    float fleck=noise(local.xz*97.);
    vec3 H=normalize(vec3(-.57,.64,-.54)),A=normalize(vec3(.46,.37,-.58));
    float top=max(0.,N.y),front=max(0.,-N.z),sides=abs(N.x);
    float gleam=pow(max(0.,dot(R,H)),24.);
    float strip=lobe(R.y-.15,176.)+lobe(abs(R.x)-.66,490.);
    vec3 sky=vec3(.114,.271,.465);
    vec3 light=sky*(.344+.67*top)+.132*front+.156*max(0.,dot(N,H))+.056*amber*sides;
    float seam=min(abs(fract((local.z+.239)*.417)-.5),abs(fract(local.x*.375)-.5));
    vec3 col=base*light*(.87+.177*fleck)+.129*rim*polar;
    float phase=sin(elapsed*2.843);
    if(k==13)col=base;
    else if(k==68)col=base*(.182+.992*smoothstep(.674,.872,phase));
    else if(k==64){
       float power=lift.x*(1.+.114*sin(elapsed*31.));
       col=.043*polar+power*(vec3(1.62,2.99,3.84)+polar*1.84);
    }else if(k==65){
       col=base*(.43+.855*noise(floor(local.xz*1.23)))+.042*polar*strip;
    }else if(k==69){
       col=vec3(.014,.058,.115)+.126*sky*strip+polar*(.239*rim+.241*gleam);
       col+=amber*.19*max(.0,N.y)*max(.0,-R.z);
    }else{
       col+=polar*pow(max(0.,dot(R,A)),31.)*.712+strip*(.052+.114*base)+gleam*.356;
       float aa=max(.001,fwidth(local.z)*.63);
       col*=1.-.19*(1.-smoothstep(.001,.008+aa,seam))*min(1.,.023/aa);
       if(k==67)col+=base*(.178+.184*front);
       col+=polar*.027*lift.x*max(0.,-N.y);
    }
    float fog=1.-exp(-d*.0037);
    fog=max(fog,smoothstep(180.,490.,d));
    gl_FragColor=vec4(mix(col,vec3(.061,.076,.127),fog),1.);
 }`;
const uvVert=`
 varying vec2 coords;
 void main(){coords=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `;
const downwash=noise+`
 varying vec2 coords;
 uniform float elapsed;
 uniform vec4 lift;
 uniform vec3 colour;
 float pool(vec2 a){return 1./(1.+dot(a,a));}
 void main(){
   vec2 p=(coords-.5)*vec2(42.,31.);
   float dx=abs(p.x);
   
   vec2 axis=vec2(dx-6.822,p.y);
   float hit=pool(axis*(1.18-.049*min(12.,lift.y)));
   float edge=pool(axis*vec2(.64,.25)),blast=1.-smoothstep(8.,21.,lift.y);
   
   float dust=noise(p*.92+elapsed*1.243);
   float wind=max(0.,sin(length(axis)*4.3-elapsed*8.+dust));
   float dim=exp(-.018*dot(p,p))*.726;
   vec3 col=vec3(.009,.012,.017);
   col+=vec3(.267,.806,1.37)*(hit*1.293+edge*.188+.136*wind*dust*edge)*lift.x;
   float a=clamp(dim+hit*.901*lift.x+.125*edge,0.,1.)*blast;
   gl_FragColor=vec4(col,a);
 }`;
const plume=noise+`
 uniform float elapsed;
 uniform vec4 lift;
 varying vec2 coords;
 void main(){
   // With MSAA a fragment centre can be just outside the triangle.
   // Negative bases in pow() would pollute the bloom pyramid with NaNs.
   float a=clamp(coords.y,0.,1.);
   float wind=noise(vec2(coords.x*32.,a*4.4+elapsed*7.63));
   float flame=pow(a,2.184)*(.129+.242*wind);
   vec3 c=mix(vec3(.174,.47,1.35),vec3(1.678,2.,2.561),a*a);
   gl_FragColor=vec4(c,flame*lift.x);
 }`;
export function orbital(scene,map){
 const group=new T.Group();
 group.name='NADIR · Cormorant orbital shuttle';group.userData.animated=true;scene.add(group);
 const U={elapsed:{value:0},randMap:{value:map},colour:{value:new T.Color()},lift:{value:new T.Vector4()}};
 const coat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:U,side:T.DoubleSide});
 const plumeMat=new T.ShaderMaterial({vertexShader:uvVert,fragmentShader:plume,uniforms:U,depthWrite:false,transparent:true,
    blending:T.AdditiveBlending,side:T.DoubleSide});plumeMat.forceSinglePass=true;
 const shadow=new T.Mesh(new T.PlaneGeometry(42,31),new T.ShaderMaterial({
   vertexShader:uvVert,fragmentShader:downwash,uniforms:U,transparent:true,depthWrite:false
 }));
 shadow.name='NADIR · rotor wash';shadow.rotation.x=-Math.PI*.5;shadow.renderOrder=1;scene.add(shadow);
 function cast(h,name,parent=group){
    const o=new T.Mesh(h.bake(),coat);o.name='Cormorant · '+name;
    parent.add(o);return o
 }
 const {m,d}=vessel();cast(m,'orbital launch');
 const gear=cast(skids(),'undercarriage'),trim=cast(d,'flight surfaces');
 const pods=S.map(s=>{
   const {h,rotor}=nacelle(),fan=cast(h,'tilt duct');
   fan.position.set(6.822*s,.431,.136);
   const turbine=cast(rotor,'compressor',fan);
   const jet=new T.Mesh(new T.CylinderGeometry(.998,.297,1,26,1,true),plumeMat);
   jet.rotation.x=-Math.PI*.5;jet.renderOrder=2;fan.add(jet);
   return {s,fan,turbine,jet}
 });
 function tick(t,cam){
    
    const q=choreograph(t),{flight,x,y,z,air,yaw,pitch,roll,thrust,gear:k,vector}=q;
    group.position.set(-x,y,z);
    const far=cam.position.distanceTo(group.position);
    group.visible=far<456;
    shadow.visible=y<23&&far<176;
    if(!group.visible)return;
    group.rotation.set(pitch,yaw+Math.PI,roll,'YXZ');
    gear.visible=k>.061;gear.position.y=1.494*(1-k);
    trim.visible=far<139;
    U.elapsed.value=t;U.colour.value.setHex(flight.hull);U.lift.value.set(thrust,y-2.11,k,air);
    shadow.position.set(-x,.219,z);shadow.rotation.z=yaw;
    for(const {s,fan,turbine,jet}of pods){
       fan.rotation.x=vector;turbine.rotation.z=t*25.311*s+1.34*s;
       const size=Math.max(.05,Math.min(y-1.953,6.61)*thrust);
       jet.scale.y=size;jet.position.z=2.184+size*.5;jet.visible=size>.062;
    }
 }
 return tick
}
