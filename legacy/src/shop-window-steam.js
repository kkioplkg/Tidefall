import * as T from 'three';
import {Press} from './north-engine.js';
import {datum} from './north-plan.js';
// Low steam caught by the counter lights, confined to the window recess.
export function vapour(room,x,y,z,h){
 const {kit,pt,yaw,id}=room,[X,Z]=pt(x,z);
 const form=new Press();
 for(let k=0;k<3;k++){
    const a=k*1.017,ux=Math.cos(a)*h*.421,uz=Math.sin(a)*h*.421;
    form.plane([-ux,0,-uz],[ux,0,uz],[ux,h,uz],[-ux,h,-uz],[k,0,0],1,[[0,0],[1,0],[1,1],[0,1]])
 }
 const mat=new T.ShaderMaterial({
    uniforms:{time:kit.uniforms.time},
    transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`attribute vec4 tintSlot;
       varying vec2 st;
       varying float phase;
       void main(){
          phase=tintSlot.x*2.03;
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
       }`,
    fragmentShader:`
       varying float phase;
       varying vec2 st;
       uniform float time;
       void main(){
          float t=time*2.113+phase,y=st.y;
          float g=y*9.6-t;
          float w=.063+.226*y;
          float trail=.119*sin(g*.916)+.079*sin(g*2.07+phase);
          float d=(st.x-.5-trail*(.23+.77*y))/w;
          float alpha=.239*exp(-d*d)*(1.-smoothstep(.122,1.,y))*smoothstep(0.,.09,y);
          alpha*=.806+.194*cos(g+phase);
          gl_FragColor=vec4(.828,.863,.852,alpha);
       }`
 });
 const plume=kit.add(form,'Counter · '+id+' · steam',Infinity,true,{moving:true,shader:mat});
 plume.position.set(X,datum+y,Z);
 plume.rotation.y=yaw;
 kit.changes.push((t,p,camera)=>{plume.visible=plume.position.distanceTo(p)*(camera.userData.lodScale||1)<36})
}
