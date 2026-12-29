import * as T from 'three';
import {produce} from './line-twelve.js';
import {warmerX,bowlX,bowlV,bowlFloor} from './dawn-table-arrival.js';

// Batch the two bowls and any stove or lid vapour in one local draw.
export function risingSteam({kit,west,build},matTop){
 const state=new T.Vector3();
 const shader=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
   uniforms:{time:kit.uniforms.time,state:{value:state}},
   vertexShader:`
     attribute vec4 tintSlot;
     varying vec2 coord;
     varying float heat,seed;
     uniform vec3 state;
     void main(){
       heat=dot(state,tintSlot.rgb);
       seed=position.x+position.z;
       coord=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,
   fragmentShader:`
     varying vec2 coord;
     varying float heat,seed;
     uniform float time;
     void main(){
       float v=coord.y;
       float a=10.2*v-2.239*time+2.4*seed;
       float center=.5+(.024+.085*v)*sin(a)+.033*cos(1.92*a+seed);
       float x=(coord.x-center)/(.069+.17*v);
       float mist=heat*exp(-x*x)*smoothstep(.0,.09,v)*(1.-smoothstep(.15,.987,v));
       gl_FragColor=vec4(.9,.866,.815,mist*(.132+.044*sin(a*1.427)));
     }`
 });
 const steam=build('steam',h=>{
   function vent(x,y,z,r,H,type){
     for(const a of [.37,2.218]){
       const u=Math.cos(a)*r,v=Math.sin(a)*r;
       h.plane([x-u,y,z-v],[x+u,y,z+v],[x+u,y+H,z+v],[x-u,y+H,z-v],
         type,1,[[0,0],[1,0],[1,1],[0,1]])
     }
   }
   for(const x of [3.661,3.959])vent(x,matTop+.074,-3.414,.101,.264,[1,0,0]);
   if(west)vent(warmerX,1.218,-3.745,.139,.319,[0,0,1]);
   else{
     vent(3.603,1.634,-3.662,.203,.754,[0,1,0]);
     vent(bowlX-.117,bowlFloor+.136,bowlV,.131,.322,[0,0,1])
   }
 },shader);
 return (q,distance)=>{
   const warm=q.first===produce?(west?q.hot:q.served):0;
   steam.visible=distance<26&&(west?q.served>0||warm>0:q.hot>0);
   state.set(q.served,q.hot,warm)
 }
}
