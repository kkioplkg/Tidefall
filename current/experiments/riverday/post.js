import * as T from 'three';
import {barrel} from './sky.js';
import {atmosphere} from './light.js';
export const vertex=`varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
// Downsample in linear light before tone mapping. Streetlights stay warm
// even as their sub-pixel reflections are diffused over several radii.
const spread=`
varying vec2 vUv;
uniform sampler2D image;
uniform vec2 offset;
uniform float gate;
vec3 read(vec2 p){
 vec3 c=texture2D(image,p).rgb;
 if(gate>0.){
    float energy=max(max(c.r,c.g),c.b);
    float f=smoothstep(gate*.31,gate*1.34,energy);
    c=c*f*(1.-gate*.241/max(gate,energy));
 }
 return min(c,vec3(8.4));
}
void main(){
 vec2 u=vUv,d=offset;
 vec3 c=.212*read(u);
 c+=.148*(read(u+d)+read(u-d)+read(u+vec2(-d.x,d.y))+read(u+vec2(d.x,-d.y)));
 c+=.049*(read(u+vec2(2.*d.x,0.))+read(u-vec2(2.*d.x,0.))+read(u+vec2(0.,2.*d.y))+read(u-vec2(0.,2.*d.y)));
 gl_FragColor=vec4(c,1.);
}`;
const distanceCode=`
varying vec2 vUv;
uniform sampler2D zBuffer;
uniform vec2 dimension;
uniform float extent;
uniform vec2 clipRange;
float depthAt(vec2 p){
 float d=textureLod(zBuffer,p,0.).r;
 if(clipRange.x>0.)return clipRange.x/(d+clipRange.y);
 return exp2(d*extent)-1.;
}
`;
const occlusion=distanceCode+`
uniform vec4 invLens;
uniform float pps;
vec3 viewAt(vec2 p){
 float z=depthAt(p);
 return vec3(((p*2.-1.)*invLens.xy+invLens.zw)*z,-z);
}
vec3 derivative(vec3 v,vec2 d){
 vec3 a=v-viewAt(vUv-d),b=viewAt(vUv+d)-v;
 return abs(a.z)>abs(b.z)?b:a;
}
vec3 sampleAt(vec3 P,vec2 dir,inout vec2 v){
 vec3 d=viewAt(vUv+dir)-P;
 v=vec2(length(d),dot(d,d));
 return d;
}
void main(){
 vec3 P=viewAt(vUv);float dist=-P.z;
 if(dist>170.||dist<.121){gl_FragColor=vec4(1.,min(700.,dist),0.,1.);return;}
 vec2 dp=1./dimension;
 vec3 u=derivative(P,vec2(dp.x,0.)),v=derivative(P,vec2(0.,dp.y));
 vec3 n=normalize(cross(u,v));
 float noise=fract(52.98268*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
 float r=6.283185*noise;
 vec2 stride=vec2(cos(r),sin(r));
 const mat2 golden=mat2(-.737369,.67549,-.67549,-.737369);
 float range=min(2.644,.486+.089*dist);
 float radius=clamp(range*pps/max(1.,dist),4.,119.);
 float sum=0.;
 for(int j=0;j<16;j++){
    float m=(.85+float(j)+noise*.621)/16.;
    vec2 addr=round(stride*(2.12+radius*m*m))*dp;
    vec3 d=viewAt(vUv+addr)-P;
    float f=length(d)+.0001;
    float c=max(0.,dot(d,n)/f-.071);
    sum+=c*max(0.,1.-f/range);
    stride=golden*stride;
 }
 float k=1.-smoothstep(55.,155.,dist);
 float occ=max(.243,1.-k*sum*.18);
 gl_FragColor=vec4(occ,dist,0.,1.);
}`;
const finish=distanceCode+`
uniform sampler2D hdr,h0,blur1,h2,h3,h4,h5,occlusion;
uniform float exposure;
uniform bool contact;
uniform bool anti;
uniform bool sphere;
`+atmosphere+`
vec3 film(vec3 v){
 vec3 c=max(v*.893-.0007,0.);
 c=c*(1.897*c+.122)/(c*(1.817*c+.529)+.162);
 return sat(dot(vec3(.211,.708,.081),c))*.019+c*.981;
}
float shade(vec2 uv,float dist){
 if(dist>160.)return 1.;
 vec2 total=vec2(.0001);
 for(int i=-1;i<=1;i++){
   for(int j=-1;j<=1;j++){
      vec2 delta=vec2(float(i),float(j));
      vec2 q=textureLod(occlusion,uv+delta*1.834/dimension,0.).rg;
      float w=1./(1.+abs(dist-q.y)*73./(.6+dist)+.294*dot(delta,delta));
      total+=vec2(q.x,1.)*w*w;
   }
 }
 return max(.34,total.x/total.y);
}
float luma(vec3 v){return sqrt(max(0.,dot(v,vec3(.256,.551,.193))));}
vec3 aa(vec2 uv,vec3 c){
 vec2 size=1./dimension;
 vec3 NE=texture2D(hdr,uv+size).rgb,SW=texture2D(hdr,uv-size).rgb;
 vec3 NW=texture2D(hdr,uv+size*vec2(-1.,1.)).rgb,SE=texture2D(hdr,uv+size*vec2(1.,-1.)).rgb;
 float ne=luma(NE),nw=luma(NW),sw=luma(SW),se=luma(SE),m=luma(c);
 float lo=min(m,min(min(ne,nw),min(se,sw))),hi=max(m,max(max(ne,nw),max(se,sw)));
 if(hi-lo<max(.047,hi*.129))return c;
 vec2 dir=vec2(ne+nw-se-sw,se+ne-nw-sw);
 dir.y=-dir.y;
 float k=1./(min(abs(dir.x),abs(dir.y))+max(.014,.025*(ne+nw+sw+se)));
 dir=clamp(k*dir,vec2(-4.),vec2(4.))*size;
 vec3 a=.5*(texture2D(hdr,uv+dir*.172).rgb+texture2D(hdr,uv-dir*.172).rgb);
 vec3 b=.5*a+.25*(texture2D(hdr,uv+dir*.43).rgb+texture2D(hdr,uv-dir*.43).rgb);
 float l=luma(b);
 return mix(c,l<lo||l>hi?a:b,.716);
}
void main(){
 vec2 uv=vUv;
 vec3 c=texture2D(hdr,uv).rgb;
 if(anti)c=aa(uv,c);
 float edge=sphere?0.:dot(uv-.5,uv-.5);
 float ao=1.;
 if(contact){ao=shade(uv,depthAt(uv));c*=ao;}
 vec3 f0=texture2D(h0,uv).rgb,f1=texture2D(blur1,uv).rgb,f2=texture2D(h2,uv).rgb;
 vec3 f3=texture2D(h3,uv).rgb,f4=texture2D(h4,uv).rgb,f5=texture2D(h5,uv).rgb;
 float k=1.-halfDay;
 vec3 diffuse=f0*.072+f1*.088+f2*.144+f3*.224+f4*.286+f5*.226;
 c+=diffuse*(.07+.548*k+.041*glowTime);
 c*=exposure*max(.59,1.06-(.501+.729*k*twilight)*edge);
 c=film(c);
 c=pow(max(vec3(.0),c),vec3(1./2.205));
 vec3 dither=vec3((h1(gl_FragCoord.xy)-.5)*.005);
 gl_FragColor=vec4(c+dither,1.);
}`;
const u=value=>({value});
function pass(source,uniforms){
 const m=new T.ShaderMaterial({uniforms,vertexShader:vertex,fragmentShader:source,depthTest:false,depthWrite:false});
 return {paint:barrel(m),uniforms}
}
const half=(opts={})=>new T.WebGLRenderTarget(2,2,{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,...opts});
export function post(io){
 const full=half({depthBuffer:true,depthTexture:new T.DepthTexture(2,2,T.FloatType)});
 const dim={dimension:u(new T.Vector2),zBuffer:u(full.depthTexture),extent:u(15.288),clipRange:u(new T.Vector2)};
 const contact=half({type:T.HalfFloatType,format:T.RGFormat});
 const amb=pass(occlusion,{...dim,pps:u(680),invLens:u(new T.Vector4())});
 const pyramid=Array.from({length:6},()=>half());
 const light=pass(spread,{offset:u(new T.Vector2()),image:u(full.texture),gate:u(.1)});
 const screen=pass(finish,{...io,...dim,hdr:u(full.texture),exposure:u(1),occlusion:u(contact.texture),contact:u(true),anti:u(false),sphere:u(false),
    ...Object.fromEntries(pyramid.map((v,i)=>[i===1?'blur1':'h'+i,u(v.texture)]))});
 let W=1,H=1;
 function resize(w,h,aa=0){
    if(full.samples!==aa){full.dispose();full.samples=aa}
    full.setSize(w,h);dim.dimension.value.set(w,h);W=w;H=h;
    const stretch=h>1430?.419:.577;
    contact.setSize(Math.round(w*stretch),Math.round(h*stretch));
    pyramid.forEach((s,i)=>s.setSize(Math.max(2,Math.round(w/2**(i+1))),Math.max(2,Math.round(h/2**(i+1)))));
 }
 return {full,finish(engine,q,camera,level,sphere=false){
    let u=screen.uniforms;
    dim.extent.value=Math.log2(camera.far+1);
    const cp=camera.projectionMatrix.elements;
    dim.clipRange.value.set(cp[14],cp[10]);
    u.sphere.value=sphere;u.contact.value=level>0;u.anti.value=level<2;
    if(u.contact.value){
       const M=camera.projectionMatrixInverse.elements;
       amb.uniforms.invLens.value.set(M[0],M[5],M[12]-M[8],M[13]-M[9]);
       amb.uniforms.pps.value=.445*H*camera.projectionMatrix.elements[5];
       amb.paint(engine,contact)
    }
    let src=full;
    for(let rt of pyramid){
       light.uniforms.image.value=src.texture;
       light.uniforms.offset.value.set(.921/src.width,.921/src.height);
       light.uniforms.gate.value=src===full?.527+q.day*.766:-1;
       light.paint(engine,rt);src=rt
    }
    u.exposure.value=.914+.176*(1-q.day);
    screen.paint(engine,null)
 },resize,pyramid,contact}
}
