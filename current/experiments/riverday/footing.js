// A moving person must not leave a one-second-old shadow in the static
// cascade. Reproject the moving joints onto a small, ground-aligned patch.
import * as T from 'three';
import {ease} from './weather.js';
const {min,max,hypot,abs}=Math;
const vertex=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 pos;
void main(){
   vec4 w=modelMatrix*vec4(position,1.);
   pos=w.xz;
   gl_Position=projectionMatrix*viewMatrix*w;
   #include <logdepthbuf_vertex>
}`;
const fragment=`
#include <logdepthbuf_pars_fragment>
uniform vec3 body[19]; // projected ground x,z,radius
uniform float alpha;
varying vec2 pos;
float sweep(vec3 a,vec3 b){
   vec2 ap=pos-a.xy,d=b.xy-a.xy;
   float k=clamp(dot(ap,d)/max(.000001,dot(d,d)),0.,1.);
   return length(ap-k*d)-mix(a.z,b.z,k);
}
void main(){
   #include <logdepthbuf_fragment>
   float q=sweep(body[1],body[2]);
   q=min(q,sweep(body[2],body[3]));
   q=min(q,sweep(body[3],body[4]));
   q=min(q,sweep(body[5],body[8]));
   q=min(q,sweep(body[5],body[6]));
   q=min(q,sweep(body[6],body[7]));
   q=min(q,sweep(body[8],body[9]));
   q=min(q,sweep(body[9],body[10]));
   q=min(q,sweep(body[11],body[12]));
   q=min(q,sweep(body[12],body[13]));
   q=min(q,sweep(body[14],body[15]));
   q=min(q,sweep(body[15],body[16]));
   q=min(q,sweep(body[13],body[17]));
   q=min(q,sweep(body[16],body[18]));
   float d=max(0.,q);
   gl_FragColor=vec4(.013,.014,.028,alpha*(.27*exp(-32.*d*d)+.73*(1.-smoothstep(-.047,.074,q))));
}`;
const radii=[0,.155,.176,.064,.131,.081,.066,.047,.081,.066,.047,.095,.078,.062,.095,.078,.062,.081,.081];
export function footing(g,root){
 let rig;root.traverse(o=>{if(!rig&&o.isSkinnedMesh)rig=o.skeleton.bones});
 const shape=Array.from({length:19},()=>new T.Vector3());
 const mat=new T.ShaderMaterial({uniforms:{body:{value:shape},alpha:{value:0}},
   vertexShader:vertex,fragmentShader:fragment,depthWrite:false,transparent:true
 });
 const o=new T.Mesh(new T.PlaneGeometry(1,1),mat);o.rotation.x=-Math.PI*.5;
 o.name='Passing shadow';o.visible=false;o.renderOrder=4;g.scene.add(o);
 const v=new T.Vector3();
 const place=(q,y,slope=false,indoor=false)=>{
   const L=g.io.sunDir.value;
   const alpha=ease(.038,.28,L.y)*q.light*(1-.813*q.dark)*.31;
   const eye=g.camera.position;
   o.visible=!slope&&!indoor&&alpha>.01&&eye.distanceToSquared(root.position)<45**2;
   if(!o.visible)return;
   root.updateMatrixWorld(true);
   mat.uniforms.alpha.value=alpha;
   const k=1/max(.276,L.y);
   let l=Infinity,b=Infinity,r=-Infinity,t=-Infinity;
   const scale=root.name==='Fina'?.753:1;
   for(let i=1;i<shape.length;i++){
      v.setFromMatrixPosition(rig[i>16?i+9:i].matrixWorld);
      const h=(v.y-y+(i===4?.079:0))*k;
      const x=v.x-h*L.x,z=v.z-h*L.z;
      shape[i].set(x,z,radii[i]*scale);
      l=min(l,x);r=max(r,x);t=max(t,z);b=min(b,z)
   }
   o.position.set((l+r)*.5,y+.014,(t+b)*.5);o.scale.set(r-l+.912,t-b+.912,1)
 };
 return {o,place}
}

