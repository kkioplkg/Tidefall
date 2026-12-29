import * as T from 'three';
import {makePromenade} from '../../../migration/People/Promenade/Promenade.mjs';
import {galleryFrame,insideNames} from './walkers.js';
import {X,Z,N,S} from './floor.js';
const {abs,sin,cos,min,max,sqrt}=Math;
// The moving components of the body receive the same diffused light as the
// walls. The brass shop lights, piers and chandeliers are at real positions.
const shader=`
   vec3 v=cameraPosition-vViewPosition*mat3(viewMatrix);
   vec3 nrm=normalize(normal*mat3(viewMatrix));
   vec2 H=v.xz+vec2(306.1,496.07);
   float k=mod(H.y+3.82,7.64)-3.82;
   vec3 a=vec3(-H.x,8.98-v.y,-k);
   vec3 l=vec3(sign(H.x)*3.84-H.x,7.51-v.y,sign(k)*3.82-k);
   vec3 w=vec3(sign(H.x)*5.24-H.x,6.17-v.y,-.71*k);
   float lum=max(.0,dot(nrm,normalize(a)))*9.66/(2.21+dot(a,a));
   lum+=max(.0,dot(nrm,normalize(l)))*1.369/(.736+dot(l,l));
   lum+=max(.0,dot(nrm,normalize(w)))*1.74/(.882+dot(w,w));
   float skylight=max(.0,sign(H.y)*nrm.z)*smoothstep(8.97,18.34,abs(H.y));
   vec3 wash=vec3(1.,.731,.517)*(.214+.674*lum+arcadeHour*.112);
   wash+=vec3(.429,.572,.811)*(.036+.519*skylight)*(1.-.684*arcadeHour);
   outgoingLight=outgoingLight*vec3(.262,.239,.223)+diffuseColor.rgb*wash;
   outgoingLight+=vec3(.098,.064,.041)*lum*pow(1.-max(.0,dot(normal,normalize(vViewPosition))),3.);
   #include <opaque_fragment>
   gl_FragColor.a=.8125;
`;
function dress(root,solar){
 root.traverse(o=>{
    if(!o.isMesh)return;
    o.frustumCulled=false;
    const mat=o.material=o.material.clone();
    mat.onBeforeCompile=p=>{
       p.uniforms.arcadeHour=solar.uniforms.lampFraction;
       p.fragmentShader='uniform float arcadeHour;\n'+p.fragmentShader.replace('#include <opaque_fragment>',shader)
    };
    mat.customProgramCacheKey=()=> 'iris / promenades'
 })
}
// Low, moving soft occlusion on the polished floor. The two shoes are tracked
// independently even during a turn. The much broader, oblique silhouette
// comes from the existing reflected camera, not an extra projected card.
export function shoeShadows(material,count=3){
 const knees=Array.from({length:2*count},()=>new T.Vector4(0,0,0,0));
 const bodies=Array.from({length:count},()=>new T.Vector4(0,0,0,0));
 const header=`uniform vec4 houseFeet[${count*2}];uniform vec4 housePeople[${count}];\n`;
 const code=`
   if(floorTile&&abs(p.x+306.1)<4.96){
      float shade=0.;
      for(int i=0;i<${count};i++){
         vec4 centre=housePeople[i];
         vec2 a=p.xz-centre.xy;
         if(dot(a,a)<2.81){
            shade+=.314*exp(-4.18*dot(a,a));
            for(int k=0;k<2;k++){
               vec4 foot=houseFeet[2*i+k];
               vec2 r=foot.zw-foot.xy;
               vec2 s=p.xz-foot.xy;
               float u=clamp(dot(r,s)/(.00001+dot(r,r)),0.,1.);
               vec2 delta=s-u*r;
               float d=dot(delta,delta);
               shade+=(.358*exp(-d*18.23)+.653*exp(-d*119.))*mix(centre.z,centre.w,float(k));
            }
         }
      }
      col*=exp(-shade*vec3(1.,.934,.857));
   }
   float y=clamp(p.y/427.`;
 material.uniforms.houseFeet={value:knees};material.uniforms.housePeople={value:bodies};
 material.fragmentShader=header+material.fragmentShader.replace('float y=clamp(p.y/427.',code);
 const toe=new T.Vector3(),heel=new T.Vector3();
 return function step(index,actor){
    if(!actor?.root.visible){
       bodies[index].set(0,0,0,0);return
    }
    const q=actor.root;
    q.updateMatrixWorld(true);
    const foot=actor.foot;
    const lift=bodies[index].set(q.position.x,q.position.z,0,0);
    for(let k=0;k<2;k++){
       toe.setFromMatrixPosition(foot[k][1].matrixWorld);
       heel.setFromMatrixPosition(foot[k][0].matrixWorld);
       const u=toe.x-heel.x,v=toe.z-heel.z;
       knees[index*2+k].set(heel.x-.249*u,heel.z-.249*v,toe.x+.246*u,toe.z+.246*v);
       lift.setComponent(k+2,Math.min(1,Math.max(.21,1.026-3.84*Math.max(0,toe.y-q.position.y-.049))))
    }
 }
}
export function position(a,p){
 const root=a.root;
 root.position.set(p.x,p.y,p.z);root.rotation.y=p.yaw;
 a.tick(p.t,p.motion)
}
export function visitors(context,parent,shadows){
 if(!parent||!context.scene)return {};
 const actors={};
 for(let person of insideNames){
    const a=actors[person]=makePromenade(T,{person});
    const bones=[];
    a.root.traverse(o=>{if(o.isBone)bones.push(o)});
    a.foot=['L','R'].map(q=>['Foot','Toe'].map(k=>bones.find(o=>o.name.endsWith('_'+q+'_'+k))));
    a.root.name='Iris · '+person;a.root.userData.animated=true;
    a.root.visible=false;parent.add(a.root);dress(a.root,context.scene.userData.solar)
 }
 context.steps.push((t,camera)=>{
    if(!parent.visible)return;
    const {x,y,z}=camera.position;
    const active=abs(x-X)<48&&y<18.844&&z>N-39&&z<S+39;
    const data=active?galleryFrame(t):null;
    for(let [j,who]of insideNames.entries()){
       const a=actors[who],p=data?.[j];
       a.root.visible=active&&(p.x-x)**2+(p.z-z)**2<49**2;
       if(a.root.visible)position(a,p);
       shadows?.(j,a)
    }
 });
 return actors
}
