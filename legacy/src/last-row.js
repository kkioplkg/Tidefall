import * as T from 'three';
import {airMail,delivery,hold,duration} from './air-mail.js';
import {loft} from './river-life-loft.js';
export const booth={x:-170.938,y:6.483,z:-428.04};
export const cloth={x:-176.63,y:13.57,z:-411.895,w:11.6,h:6.96};
const {x,y,z,w,h}=cloth,top=y+h*.5;
const {sin,cos,PI}=Math;
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b);
const tint=(c,k=0)=>[...new T.Color(c).toArray(),k];
function housing(){
 const steel=tint(0x233441),edge=tint(0x5a5a6b),copper=tint(0xb27848),gold=tint(0xebbd80),
    warm=[2.54,1.15,.56,1],black=tint(0x141624);
 const g=loft(),{box,pipe,bulb}=g;
 // A steel cassette between two floors of the observatory.
 box(x,top+.183,z+.048,w+.86,.42,.48,steel);
 box(x,top+.34,z-.214,w+.85,.053,.046,copper);
 box(x,top+.016,z-.186,w+.54,.027,.072,black);
 for(const sign of [-1,1]){
   for(const [offset,r,c] of [[.431,.293,black],[.45,.265,copper],[.53,.153,edge],[.58,.101,gold]]){
     pipe([[x+sign*(w/2+.393),top+.148,z],[x+sign*(w/2+offset),top+.148,z]],r,c,18,true)
   }
   for(let k=0;k<12;k++){
     box(x+sign*(w/2+.162-k*.073),top+.158,z-.196,.032,.178,.038,k%3?edge:gold)
   }
   box(x+sign*(w/2-.942),top+.135,z-.201,.392,.059,.037,warm);
   for(let j=0;j<3;j++){
     const a=x+sign*(w/2+.21-2.44*j);
     box(a,top+.236,z+.62,.24,.139,1.5,edge);
     box(a,top+.289,z+1.163,.43,.744,.108,steel);
     pipe([[a,top+.315,z+1.112],[a,top+.506,z+.266],[a,top+.139,z+.117]],.047,copper);
     for(let k of [-1,1])bulb([a+.115*k,top+.53,z+1.102],[.03,.03,.03],gold)
   }
 }
 for(let k=-10;k<=10;k++){
   const u=x+.454*k;
   box(u,top+.111,z-.204,.37,.029,.029,copper)
 }
 return build(g,'SOL · Projection cassette')
}
function batten(){
 const g=loft();
 g.box(0,-.044,0,w+.31,.106,.112,tint(0x2a3446));
 g.box(0,-.056,-.064,w+.26,.019,.018,tint(0xce9055));
 for(let d of [-1,1])g.box((w*.5+.145)*d,-.051,0,.122,.15,.17,tint(0xd88f52));
 return build(g,'SOL · Tension rail')
}
function build(g,name){
 const mat=new T.ShaderMaterial({side:T.DoubleSide,
  vertexShader:`
   attribute vec4 finish;varying vec4 pigment;varying vec3 n,p;
   void main(){
     pigment=finish;n=normal;p=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec4 pigment;varying vec3 n,p;
   void main(){
     vec3 v=normalize(cameraPosition-p),N=normalize(n);
     float rim=pow(1.-abs(dot(v,N)),2.);
     float edge=pow(max(.0,dot(N,normalize(v+vec3(.37,.41,-.91)))),47.);
     vec3 c=pigment.rgb*(.68+.32*N.y+.24*rim)+.083*edge;
     gl_FragColor=vec4(mix(c,pigment.rgb,pigment.w),1.);
   }`});
 const body=new T.Mesh(g.geometry(),mat);body.name=name;return body
}
function surface(uniforms){
 const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,
  vertexShader:`
    varying vec2 tc;uniform float extent,age;
    void main(){
     tc=vec2(1.-uv.x,extent*uv.y);
     vec3 p=position;
     p.z+=.012*sin(7.*position.x+.3*position.y)*sin(3.14159*uv.y)
           +(.014+.077*(1.-extent))*sin(position.y*4.+2.3*age)*uv.y*(1.-uv.y)*4.;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
  fragmentShader:`
    uniform sampler2D slide;uniform float shine,age;
    varying vec2 tc;
    float hash(vec2 v){vec3 p=fract(v.xyx*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    void main(){
     vec2 q=tc-.5;
     if(!gl_FrontFacing){
       float frame=floor(age*24.);
       float jitter=(hash(vec2(frame,1.5))-.5);
       vec2 uv=tc+vec2(.0008*jitter,.00068*sin(frame*1.38));
       vec2 rim=abs(q)*vec2(1.029,1.049);
       float gate=(1.-smoothstep(.49,.494,max(rim.x,rim.y)));
       float grit=hash(floor(uv*vec2(1042.,664.))+frame);
       vec3 film=texture2D(slide,uv).rgb;
       film*=1.+.033*jitter;
       film+=.026*(grit-.4);
       vec3 wash=mix(vec3(.057,.059,.066),vec3(.012,.019,.022)+max(film,vec3(.001))*vec3(1.31,1.12,.923),shine);
       float falloff=1.-.63*dot(q,q);
       float weave=.983+.021*sin(146.*uv.x+sin(uv.y*8.));
       vec3 light=wash*falloff*weave;
       float hem=(1.-smoothstep(.004,.007,abs(max(rim.x,rim.y)-.502)));
       gl_FragColor=vec4(mix(vec3(.008,.012,.022)+hem*vec3(.12,.065,.032),light,gate),1.);
     }else gl_FragColor=vec4(.014+.007*cos(219.*tc.x),.015,.027,1.);
    }`});
 const obj=new T.Mesh(new T.PlaneGeometry(w,h,62,38),mat);
 obj.name='SOL · Outdoor screen';obj.userData.animated=true;return obj
}
function rays(uniforms){
 // A sheared frustum. Integrate along the line of sight only inside its
 // volume. A translucent box would visibly cut off across the viewer's sky.
 const g=new T.BufferGeometry(),p=[],ix=[];
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
 for(const a of [.004,.994])for(const [u,v] of corners){
   p.push(booth.x+a*(x+w*.5*u-booth.x),booth.y+a*(y+h*.5*v-booth.y),booth.z+a*(z-booth.z))
 }
 for(let k=0;k<4;k++){
   const j=(k+1)%4;ix.push(k,j,j+4,k,j+4,k+4)
 }
 ix.push(4,5,6,4,6,7,0,2,1,0,3,2);
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);
 const m=new T.ShaderMaterial({uniforms:{...uniforms,
    bulb:{value:new T.Vector3(booth.x,booth.y,booth.z)},
    reach:{value:new T.Vector3(x-booth.x,y-booth.y,z-booth.z)},
    halfGate:{value:new T.Vector2(w/2,h/2)}},
  transparent:true,depthWrite:false,side:T.BackSide,blending:T.AdditiveBlending,
  vertexShader:`
    varying vec3 P;
    void main(){P=position;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}
  `,fragmentShader:`
    varying vec3 P;uniform sampler2D slide;uniform float shine,age;
    uniform vec3 bulb,reach;uniform vec2 halfGate;
    vec3 field(vec3 a){
      float k=(a.z-bulb.z)/reach.z;
      return vec3((a.xy-bulb.xy-k*reach.xy)/halfGate,k);
    }
    // Camera to the exit point on a convex volume. Each plane either lets
    // the camera start inside or moves the entry point towards the exit.
    float clipAt(float a,float b){return a<0.?clamp(-a/max(.0001,b-a),0.,1.):0.;}
    void main(){
     vec3 eye=field(cameraPosition),end=field(P);
     float enter=max(clipAt(eye.z,end.z),clipAt(1.-eye.z,1.-end.z));
     enter=max(enter,max(clipAt(eye.z-eye.x,end.z-end.x),clipAt(eye.z+eye.x,end.z+end.x)));
     enter=max(enter,max(clipAt(eye.z-eye.y,end.z-end.y),clipAt(eye.z+eye.y,end.z+end.y)));
     float span=length(cameraPosition-P)*(1.-enter);
     vec3 start=mix(eye,end,enter),fog=vec3(.0);
     for(int i=0;i<8;i++){
       vec3 p=mix(start,end,(.5+float(i))/8.);
       vec2 uv=p.xy/max(.005,p.z);
       float rho=(1.-smoothstep(.37,1.,max(abs(uv.x),abs(uv.y))))*(1.-smoothstep(.63,1.,p.z));
       vec3 light=textureLod(slide,vec2(.5)+vec2(-.49,.49)*uv,4.75).rgb;
       float veil=(.96+.04*sin(41.*uv.x+sin(uv.y*63.)+age*.43))*rho/(.049+3.6*p.z*p.z);
       fog+=veil*(vec3(.014,.019,.026)+light*.065);
     }
     gl_FragColor=vec4(min(fog*span*.011,vec3(.11))*shine,1.);
    }`});
 const mesh=new T.Mesh(g,m);mesh.name='Last Row · Projection light';return mesh
}
// An actual screen in the square. The audience can keep walking. The
// player clock, including I and M pauses, controls the advance of the film.
export function lastRow(scene){
 const show=airMail(),tex=new T.CanvasTexture(show.canvas);
 tex.colorSpace=T.SRGBColorSpace;
 const light={value:0},film={value:tex},extent={value:0},age={value:0};
 const uniforms={age,slide:film,extent,shine:light};
 const housingMesh=housing(),rail=batten(),beam=rays(uniforms),clothMesh=surface(uniforms);
 housingMesh.position.z=.196;
 rail.userData.animated=true;
 scene.add(housingMesh,rail,beam,clothMesh);
 let started=-1e5,exit=null,items=[],lastFrame=-99,seen=false;
 const onWall=new T.Vector3();
 const startUp=2.38;
 const time=t=>t-started-startUp;
 const stop=()=>{started=-1e5;items=[];exit=null;lastFrame=-99};
 function opening(t){return smooth(t-started,.12,2.32)}
 function closing(t){return exit?exit.when:started+startUp+duration(items.length)+.19}
 function running(t){return t>=started&&t<closing(t)&&!exit}
 function frame(t){
   const s=time(t);
   return {active:running(t),age:s,count:items.length,length:duration(items.length),
     sheet:s<delivery?-1:Math.floor((s-delivery)/hold),seen}
 }
 function start(t,pictures=[]){
   if(running(t)){
     exit={when:t,scale:opening(t),lit:light.value};return false
   }
   const progress=t<closing(t)+1.89?(exit?.scale??1)*(1-smooth(t-closing(t),0,1.89)):0;
   started=t-2.32*progress;lastFrame=-99;exit=null;
   items=pictures.slice(0,5).map(q=>{
      const img=new Image();img.src=q.src;
      return {img,en:q.en}
   });
   return true
 }
 function slides(t){
   if(!running(t)||!items.length||time(t)<-.13)return false;
   const n=Math.floor((time(t)-delivery)/hold);
   const index=n<0?0:(n+1)%items.length;
   started=t-startUp-delivery-hold*index;lastFrame=-99;
   return true
 }
 function tick(t,camera){
   const s=time(t),pos=camera.position;
   const d=pos.distanceTo(housingMesh.geometry.boundingSphere.center)*(camera.userData.lodScale||1);
   housingMesh.visible=d<128;
   const active=!scene.userData.film&&t>=started&&t<closing(t)+1.89;
   const f=active?(exit?.scale??opening(t))*(1-smooth(t-closing(t),0,1.89)):0;
   const showLight=active?(exit?exit.lit*(1-smooth(t-exit.when,0,.19)):smooth(s,-.248,.082)*(1-smooth(s,duration(items.length)-.46,duration(items.length)))):0;
   light.value=showLight;
   extent.value=f;
   clothMesh.visible=f>.003&&d<178;
   rail.visible=housingMesh.visible;
   rail.position.set(x,top-f*h,z);
   beam.visible=d<68&&showLight>.002;
   if(!clothMesh.visible)return;
   age.value=s;
   clothMesh.scale.y=f;clothMesh.position.set(x,top-h*.5*f,z);
   if(!seen&&s>23.46&&s<delivery&&d<27&&pos.z<z){
     camera.updateMatrixWorld();
     onWall.set(x,y,z).project(camera);
     if(onWall.z<1&&onWall.z> -1&&Math.max(Math.abs(onWall.x),Math.abs(onWall.y))<.83)seen=true;
   }
   const i=Math.max(0,Math.floor(s*24));
   if(i!==lastFrame&&showLight>.0001){
     lastFrame=i;show.expose(i/24,items);tex.needsUpdate=true;
   }
 }
 const state={start,stop,slides,frame,tick,light,film,cloth,booth};
 scene.userData.lastRow=state;
 return state
}
