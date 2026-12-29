// The lip of the old lamp glass is uneven. Interpolate the actual inner
// profile at a horizontal level instead of scaling a flat full cup.
import * as T from 'three';
const {max,min,sin,cos,atan2,hypot,PI}=Math;
export const glassScale=.683;
const taper=[[.026,.056],[.034,.074],[.058,.088],[.153,.096]];
function ring(a,y,r){
  const u=(y/.166)**2;
  r+=u*(.0071*sin(a+.688)+.0038*sin(a*3));
  return [r*cos(a)+.009*u, y+u*(.0113*cos(a-.629)+.0041*sin(a*3)), -r*sin(a)]
}
function height(a,y){
  let l=ring(a,...taper[0]);
  for(let i=1;i<taper.length;i++){
     const h=ring(a,...taper[i]);
     if(y<=h[1]){
        const u=max(0,(y-l[1])/(h[1]-l[1]));
        return [l[0]+(h[0]-l[0])*u,l[2]+(h[2]-l[2])*u]
     }
     l=h
  }
  return [l[0],l[2]]
}
export function teaSurface(mesh){
  const g=mesh.geometry=mesh.geometry.clone(),attr=g.getAttribute('position');
  const map=[];
  for(let i=0;i<attr.count;i++){
     const x=attr.getX(i),y=attr.getY(i),z=attr.getZ(i);
     const r=hypot(x,z);
     map.push([atan2(-z,x),max(-.004,y),r>.058?1.006:r/.0656])
  }
  let last=-1;
  return (value)=>{
     mesh.visible=value>.003;
     if(!mesh.visible||last===value)return;
     last=value;
     map.forEach(([a,dy,r],i)=>{
        const [x,z]=height(a,.031+.096*value+dy/glassScale);
        attr.setXYZ(i,x*r*glassScale,dy,z*r*glassScale)
     });
     attr.needsUpdate=true
  }
}
// Two faint streamers of condensed water, billboarded at the movable cup.
export function vapour(){
 const k=new T.ShaderMaterial({
   uniforms:{t:{value:0},heat:{value:0}},
   transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
   vertexShader:`
   varying vec2 coord;
   void main(){
     coord=uv;
     vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
     v.xy+=vec2(position.x,position.y+.201);
     gl_Position=projectionMatrix*v;
   }`,
   fragmentShader:`
   varying vec2 coord;
   uniform float t,heat;
   float plume(vec2 p,float f,float x){
      float v=p.y;
      float u=p.x-.5-x*(1.-v)-.072*sin(11.*v-t*3.1+f)-.127*v*sin(6.*v-2.3*t+.8*f);
      float w=.04+v*.154+.024*sin(t*2.4+f-v*10.);
      return exp(-u*u/(w*w))*(.64+.31*cos(15.*v-t*3.8+f));
   }
   void main(){
     float a=heat*smoothstep(.0,.122,coord.y)*pow(1.-coord.y,1.36);
     float density=plume(coord,1.4,-.092)+plume(coord,3.9,.064)+.3*plume(coord,.1,.0);
     gl_FragColor=vec4(.877,.931,.841,.227*a*density);
   }`
 });
 const veil=new T.Mesh(new T.PlaneGeometry(.242,.411),k);
 veil.name='Kettle 03 / breath';veil.frustumCulled=false;veil.renderOrder=8;
 veil.on=(t,q)=>{
     veil.visible=q.steam>.001;
     k.uniforms.t.value=t%1200;k.uniforms.heat.value=q.steam;
     veil.position.set(q.x,q.y+.116,q.z)
 };
 return veil
}
