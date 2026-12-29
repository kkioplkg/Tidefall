// Only one extra draw call. The cisterns and inset streams share
// their three valve pressures with the brass gutters in the canopies.
import * as T from 'three';
import {Press} from './north-engine.js';
const vertexShader=`
 attribute vec4 tintSlot;
 varying vec4 coat;
 varying vec3 world;
 varying vec2 st;
 void main(){
  coat=tintSlot;st=uv;world=position;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 }`;
const fragmentShader=`
 varying vec4 coat;
 varying vec3 world;
 varying vec2 st;
 uniform vec3 charge;
 uniform float now;
 float band(float f,float w){return 1.-smoothstep(0.,w,abs(f));}
 float grain(vec2 p){
   vec3 q=fract(vec3(p.xyx)*vec3(.101,.103,.141));
   q+=dot(q,q.yzx+33.3);
   return fract((q.x+q.y)*q.z);
 }
 void main(){
   float route=step(2.9,coat.a);
   int i=int(mod(floor(coat.a+.5),3.));
   vec3 e=world-cameraPosition;
   float d=length(e),nearness=1.-smoothstep(10.,63.,d);
   vec3 v=-e/max(d,.01);
   float open=charge[i];
   // The three independent wave fields retain a quiet, shallow ripple
   // after the valve closes. Light begins on the crown side of the pond.
   float a=now*(route>.5?1.26:1.01);
   float x=st.x,u=st.y;
   float walk=sin(4.01*x+a*.793)+.58*sin(8.14*u+2.2*a);
   float y=sin(2.41*x-6.37*u-2.17*a+.71*walk);
   float r=sin(13.37*x-3.85*a+2.814*y);
   float cap=sin(21.39*u+3.638*y-2.356*a);
   float f=pow(clamp(1.-v.y+.037*(r+cap),0.,1.),3.74);
   float angle=atan(v.x,v.z);
   float shade=clamp(.484+.246*r+.089*y+.119*walk,0.,1.);
   float sky=.27+.19*sin(37.*angle+.317*cap)+.137*cos(15.*angle+walk*.53);
   float moss=.5+.5*sin(5.*x+2.7*walk+3.87*u);
   vec3 under=mix(vec3(.012,.028,.036),coat.rgb*.159,.19+.53*shade+.143*moss);
   under*=.84+.26*nearness*grain(floor(world.xz*37.));
   vec3 c=under+f*vec3(.178,.281,.493)*(.232+sky+.1*cap);
   float edge=smoothstep(.036,.192,min(u,1.-u));
   float fleck=band(sin(26.93*u+walk+r+2.1*x)+cos(5.12*x+1.83*cap-y),.122);
   float field=band(sin(4.4*x+2.12*y-a)+sin(16.24*u+cap+2.14*a),.138);
   float kick=.17+open*(.73+.28*sin(1.82*x-.72*u-3.83*a));
   float beam=pow(max(0.,.58*r+.26*y+.23*cap+.03*walk),6.);
   c+=coat.rgb*((.034+.251*kick)*(field+fleck)*nearness+.344*beam)*edge;
   float drop=sin(6.613*length(vec2(u-.58,fract(x*.436)-.5))-2.1*a);
   c+=vec3(.871,.941,.91)*(.114+.496*open)*pow(max(0.,drop),39.)*pow(max(0.,cap),6.)*(1.-route);
   if(route>.1){
      float run=1.-smoothstep(0.,.113,abs(fract(x*.274-now*.47+.037*y)-.5));
      c+=coat.rgb*(.239+.363*edge)*(.47+1.01*open)*(.34+run);
      c+=vec3(.211,.238,.228)*band(y+.79,.12)*open;
   }else{
      c+=coat.rgb*.21*open*(.836+.28*walk);
   }
   c*=.67+.33*edge;
   gl_FragColor=vec4(mix(c,vec3(.035,.052,.099),smoothstep(58.,338.,d)),1.);
 }`;
export function surfaceKit(kit){
 const glaze=new Press();
 const faces=[0x4ae3c2,0xf8a368,0x7ab9ff].map(c=>new T.Color(c).toArray());
 const cover=(number,a,b,c,d,u,v)=>glaze.plane(a,b,c,d,faces[number%3],number,[[u,0],[u,1],[v,1],[v,0]]);
 function lay(){
    const shader=new T.ShaderMaterial({vertexShader,fragmentShader,side:T.DoubleSide,
       uniforms:{charge:{value:kit.api.rain.pressure},now:kit.uniforms.time}});
    return kit.add(glaze,'Water stairs · sluice and pools',247,false,{shader,moving:true})
 }
 return {cover,lay}
}
