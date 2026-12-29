// A single short, transparent water pass for contact shadows, bow ripples
// and fading wakes. Local positions in metres avoid a long-distance UV crawl.
import * as T from 'three';
const vertex=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec4 path;
attribute vec4 paddle;
varying vec2 local;
varying vec3 train;
void main(){
  local=position.xy*vec2(3.84,4.38)-vec2(0.,.97);
  vec2 fwd=path.zw;
  vec2 right=vec2(fwd.y,-fwd.x);
  vec2 pt=path.xy+paddle.x*(local.x*right+local.y*fwd);
  train=paddle.yzw;
  gl_Position=projectionMatrix*viewMatrix*vec4(pt.x,.006,pt.y,1.);
  #include <logdepthbuf_vertex>
}`;
const fragment=`
#include <logdepthbuf_pars_fragment>
uniform vec3 ambient,sunlight,airFlash;
varying vec2 local;
varying vec3 train;
void main(){
  #include <logdepthbuf_fragment>
  float t=train.y;
  float speed=train.z;
  float dist=length(local*vec2(1.,.69));
  float amp=smoothstep(.06,.33,dist)*(1.-smoothstep(.35,.825,dist));
  float behind=smoothstep(-.16,.44,-local.y)*(1.-smoothstep(1.45,3.15,-local.y));
  float spread=abs(local.x)+local.y*.327-.199;
  float shell=exp(-13.*spread*spread)*behind;
  float rough=.029*sin(17.*local.y+5.49*t)+.013*sin(9.*local.x-3.3*t);
  float wave=1.-smoothstep(.014,.067+fwidth(spread),abs(spread+rough));
  float ripple=max(0.,cos(34.*dist-5.*t+rough*24.));
  float catchLight=.6+.4*sin(local.x*19.+3.*local.y+3.7*t);
  float ring=amp*ripple*ripple*catchLight;
  float streak=wave*shell*(.651+.349*sin(17.*local.y+9.*local.x+6.*t));
  float fresnel=.186*ring+.223*streak*speed;
  float shade=.81*exp(-17.*dist*dist)+.079*amp+.106*shell*speed;
  float opacity=shade+fresnel;
  vec3 sky=ambient*.366+sunlight*.134+airFlash;
  vec3 light=mix(sky*vec3(.024,.057,.072),sky*vec3(.777,.956,1.06),fresnel/max(opacity,.0001));
  gl_FragColor=vec4(light,opacity*train.x);
}`;
export function traces(io,capacity){
  const geo=new T.InstancedBufferGeometry();
  const quad=new T.PlaneGeometry(1,1);
  geo.setAttribute('position',quad.attributes.position);
  geo.setIndex(quad.index);
  for(const name of ['path','paddle']){
    const a=new T.InstancedBufferAttribute(new Float32Array(4*capacity),4);
    geo.setAttribute(name,a.setUsage(T.DynamicDrawUsage))
  }
  geo.instanceCount=0;
  const mat=new T.ShaderMaterial({uniforms:{...io},transparent:true,depthWrite:false,
     side:T.DoubleSide,vertexShader:vertex,fragmentShader:fragment});
  mat.forceSinglePass=true;
  const water=new T.Mesh(geo,mat);
  geo.boundingSphere=new T.Sphere();
  water.name='Pennants · trailing ripples';water.renderOrder=16;
  return water
}
