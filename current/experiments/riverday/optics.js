// Dusk luminaires. One soft scattering wedge per light, integrated in
// camera space against real depth, and a small, distance-stable beacon.
import * as T from 'three';
import {lights} from './meridian.js';
import {atmosphere} from './light.js';
import {linear,Draw,glow} from './mesh.js';
import {meridian as M,link} from './layout.js';
const {sin,cos,PI}=Math;
const vertex=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec3 farEnd,tint;
attribute vec4 format;
varying vec2 edge;
varying vec3 glow;
varying vec4 kind;
uniform float height;
void main(){
   vec3 start=(modelViewMatrix*vec4(position,1.)).xyz;
   vec3 term=(modelViewMatrix*vec4(farEnd,1.)).xyz;
   float d=max(0.,-start.z);
   float w=max(.471,d/(height*projectionMatrix[1][1]));
   vec3 p;
   if(format.z>0.){
      float s=format.x+1.4*w;
      p=start+vec3(uv*s,max(format.y,.9));
   }else{
      vec2 v=term.xy*start.z-start.xy*term.z;
      vec2 n=normalize(vec2(-v.y,v.x)+vec2(.00001));
      p=mix(start,term,uv.y)+vec3(n*uv.x*mix(format.x,format.y,uv.y),.1);
   }
   gl_Position=projectionMatrix*vec4(p,1.);
   glow=tint;edge=uv;kind=vec4(format.w,smoothstep(12.,format.z>0.?168.:384.,d),format.z,d);
   #include <logdepthbuf_vertex>
}
`;
const fragment=atmosphere+`
#include <logdepthbuf_pars_fragment>
varying vec2 edge;
varying vec3 glow;
varying vec4 kind;
void main(){
   #include <logdepthbuf_fragment>
   float d=kind.w;
   float light=lamps*kind.y;
   float v;
   if(kind.z>0.){
      float r=length(edge);
      float pulse=kind.z>1.5?.137+pow(sat(cos(wavePhase*2.42+kind.x)),3.):1.;
      v=exp(-r*r*6.3)*.17+exp(-r*r*65.)*.91+exp(-r*r*316.)*2.51;
      v*=pulse;
      light=mix(light,.53*kind.y,.157);
   }else{
      float w=abs(edge.x),t=edge.y;
      float shaft=sat(1.-t);
      v=exp(-11.31*w*w)*shaft*shaft+exp(-43.*w*w)*shaft*.675;
      v*=.93+.149*twilight;
   }
   vec3 result=glow*v*light*exp(-d*(.000344*storm+.001913*rain));
   gl_FragColor=vec4(result,1.);
}
`;
export function atmosphereLights(p){
 const pos=[],far=[],form=[],shine=[],uv=[],idx=[];
 const put=(a,b,width,endWidth,color,flavour=0,offset=0)=>{
    const j=pos.length/3;
    for(let [x,y]of [[-1,0],[1,0],[1,1],[-1,1]]){
       pos.push(...a);far.push(...b);form.push(width,endWidth,flavour,offset);
       shine.push(...color);uv.push(x,flavour?y*2-1:y)
    }
    idx.push(j,j+1,j+2,j,j+2,j+3)
 };
 const honey=0xffbd65,ice=0xaadfff;
 const beam=(a,b,r,k,h=1,color=honey)=>put(a,b,r,k,linear(color,h));
 const sun=(a,r,h=1,c=honey,k=0)=>put(a,a,r,r*.087,linear(c,h),k?2:1,k);
 const P=(x,y,z)=>[M.x+x,y,M.z+z];
 const g=new Draw('Meridian · reflector housings');
 function head(x,y,z,depth=3.84){
    g.box(...P(x,y-1.112,z-depth*.5+.67),1.976,.395,depth+.784,0x474345,49);
    g.box(...P(x,y-.86,z),1.658,.299,1.722,0xb29368,48);
    g.stick(...P(x,y-.726,z),.594,.594,0x332f31,49,12,.778);
    g.stick(...P(x,y-.17,z),.115,.822,0xc89d69,48,12);
    g.stick(...P(x,y-.061,z),.096,.679,linear(0xffe7ae,1.21),glow,12);
    for(let s of [-1,1])g.box(...P(x+s*.797,y-.502,z),.212,.713,.541,0x6e6052,48)
 }
 for(let [x,z,h,b,k]of [[-48,60.18,245,46.571,.592],[25,60,268,46.571,.881],[5.91,60,292,46.571,.799],[41.16,42.16,250,70,.466],[-58.271,37.9,288,56,.56],[-46.2,36.92,433,206.54,.203],[-23.8,47.1,418,206.54,.196],[23.18,44.33,490,283.02,.154],[-8.41,40.78,548,372.54,.118]]){
    head(x,b,z,7.3);
    beam(P(x,b,z),P(x+1.48,h,z-1.657),1.225,6.626,k*.184,0xffdcaf);
    sun(P(x,b,z),4.713,k*.347,0xffdcb0);
 }
 for(let {u,v,level,phase}of lights){
    sun(P(u,level+1.01,v),10.81,2.661,0xff4025,phase)
 }
 head(-95.14,373.1,86.2,2.32);
 g.stick(-445.14,367.347,-1093.8,4.762,.621,0x584e4d,49,12,.633);
 beam([-445.14,373.1,-1093.8],[-407.38,496.6,-1103.4],1.104,5.397,.066,0xffdcba);
 sun([-445.14,373.182,-1093.774],10.62,1.86,0xff472d,1.16);
 for(let [a,b,c,d,e,f]of [
   // Subordinate the cool pair in the foreground to the copper tower.
   [-266,-864,137,.143,6.617,ice],[-254,-864,166,.1245,9.451,ice],
   [-185,-916,121,.448,6.324,honey],[-432,-986,119,.424,7.618,honey],
   [-568,-1206,177,.549,8.717,0xff9362],[-642,-1416,117,.476,11.21,0xff9a6b],
   [-302,-1059,107,.402,10.185,honey]
 ]){
    beam([a,8.149,b],[a,c,b-.377],e,e*2.952,d*.742,f);
    sun([a,9.31,b],16.756,d*.517,f)
 }
 for(let [X,Z,H,T,r]of [[-34.11,23.978,561.38,599,1.746],[-18.02,35.406,512.8,620,1.855],[21.82,40.773,372.6,504,1.89],[46.991,8.622,517.659,560,1.626],[-44.66,47.91,206.685,348,2.896],[-25.03,41.14,372.702,504,3.731]]){
    head(X,H,Z,5.6);
    const a=X-350,b=Z-1180;
    beam([a,H,b],[a+.746,T,b+.374],r*.44,.851*r,.107,0xffdcb0);
    sun([a,H+.14,b],1.58*r,.353,0xffcf88)
 }
 for(let i=0;i<26;i++){
    const u=(i+.5)*link.len/26;
    sun(link.p(u,link.level(u)+.156,-link.half-.311),3.93,i%4===0?1.633:.943,0xffbd54)
 }
 for(let [u,v,base,top,f] of [[-66.913,26.918,45,204,.762],[-66.913,26.918,207,431,.997],[-43.513,38.739,431,557,.62],[46.311,19.111,369,533,.662],[29.76,33.841,523,M.lounge-2.17,.247]]){
    head(u,base,v,7.431);
    const D=u<0?-1:1;
    beam(P(u,base,v),P(u+2.27*D,top,v+1.723),1.227,5.649,f*.168,0xffd9a2);
    sun(P(u,base,v),5.91,f*.417,0xffd797)
 }
 const geometry=new T.BufferGeometry();
 for(let [field,data,n]of [['position',pos,3],['farEnd',far,3],['tint',shine,3],['format',form,4],['uv',uv,2]])geometry.setAttribute(field,new T.Float32BufferAttribute(data,n));
 geometry.setIndex(idx);
 p.add(g,{role:'projectors',cut:606});
 const size=new T.Vector2(),height={value:1};
 const mat=new T.ShaderMaterial({
    uniforms:{...p.io,height},vertexShader:vertex,fragmentShader:fragment,
    side:T.DoubleSide,blending:T.AdditiveBlending,transparent:true,depthWrite:false,depthTest:true
 });
 mat.forceSinglePass=true;
 const o=new T.Mesh(geometry,mat);o.frustumCulled=false;o.renderOrder=8;
 p.scene.add(o);o.name='Meridian · airglow';o.layers.enable(2);
 p.ticks.push((q,t)=>{o.visible=q.lamps>.02;height.value=p.engine.getSize(size).y})
}
