// The two independent hands are driven from the very same frame that
// lights the sky. The player can stop it without touching the timetable.
import * as T from 'three';
import {noise,orosBands} from './sky.js';
import {pivotHeight} from './aureole-plan.js';
import {foundry} from './workshop.js';
import {summit} from './waterfront-plan.js';
import model from '../assets/workshop/aureole.model.json';
const {PI,hypot,atan2,sin,cos}=Math;
const [X,Z]=summit.clock,H=summit.y,C=pivotHeight;
const deg=PI/180;
const localAxis=(piece)=>new T.Vector3(...model.groups.find(g=>g.name===piece).axis);
const phaseAxis=localAxis('Phase').normalize();
const ice=0xa1e8ff;
const vert=`
varying vec3 world;
varying vec3 P;
void main(){
   vec4 p=modelMatrix*vec4(position,1.);world=p.xyz;
   P=position;
   gl_Position=projectionMatrix*viewMatrix*p;
}`;
const clouds=noise+`
varying vec3 world;
varying vec3 P;
uniform float skyAge;
vec3 gas(float theta,float lat){
${orosBands}
    return vec3(bands,vortices,mist);
}
void main(){
   vec3 n=normalize(P/vec3(.849,.811,.849));
   vec3 v=normalize(cameraPosition-world);
   float lat=dot(n,normalize(vec3(-.119,.983,.13)));
   float theta=atan(n.x,n.z);
   vec3 cloud=gas(theta,lat);
   if(abs(theta)>2.79)
      cloud=mix(cloud,gas(theta-sign(theta)*6.2831853,lat),.5*smoothstep(2.79,3.14159,abs(theta)));
   float bands=smoothstep(.316,.711,cloud.x);
   float jet=sin(lat*18.7+1.69*cloud.x+.311*sin(lat*54.3));
   vec3 dark=mix(vec3(.017,.017,.082),vec3(.079,.085,.27),.5+.5*jet);
   vec3 light=mix(vec3(.412,.407,.775),vec3(.71,.516,.622),.53+.47*jet);
   vec3 oil=mix(dark,light,bands);
   float gleam=smoothstep(.36,.82,jet+.78*(cloud.y-.5));
   oil=mix(oil,vec3(1.,.586,.327)*(.264+1.08*cloud.z),gleam*.523);
   vec3 sun=normalize(vec3(-.73,.43,-.69));
   float d=clamp(dot(n,sun)*.62+.421,0.,1.);
   float pearl=1.-max(0.,dot(n,v));
   float edge=pow(pearl,3.);
   vec3 disc=oil*(.512+.695*d);
   vec3 rim=mix(vec3(.22,.259,.583),vec3(1.35,.986,.636),d);
   disc+=rim*(edge*1.119+.31*pow(pearl,1.5));
   float lacquer=pow(max(0.,dot(reflect(-v,n),normalize(vec3(.74,.53,.416)))),59.);
   gl_FragColor=vec4(disc+vec3(.132,.096,.184)*lacquer,1.);
}`;
export function stellarInstrument(kit){
  const unit=foundry(model,{origin:[X,H,Z],name:'Aureole 47',key:[-2.9,6.37,3.776],fill:[3.676,5.661,-3.45],
     ambient:[.241,.24,.347],day:[.678,1.275,2.385],tungsten:[2.724,1.521,.681],strength:.932});
  const {group,links:{Azimuth,Limb,Oros,Phase}}=unit;
  const sibling=new T.Mesh(new T.SphereGeometry(.054,22,12),new T.MeshBasicMaterial({color:new T.Color(ice).multiplyScalar(1.857)}));
  sibling.name='Aureole 47 / Other moon';
  const trim=new T.Mesh(new T.TorusGeometry(.079,.004,6,32),new T.MeshBasicMaterial({color:ice}));
  sibling.add(trim);group.add(sibling);
  kit.group.add(group);
  const age={value:0};
  Oros.material=new T.ShaderMaterial({
     uniforms:{randMap:kit.uniforms.randMap,skyAge:age},vertexShader:vert,fragmentShader:clouds
  });
  // At great distance keep the old outline for the incoming air cab.
  const ghost=new T.Group();
  const ring=(radius,thick,c)=>{
     const m=new T.Mesh(new T.TorusGeometry(radius,thick,5,44),new T.MeshBasicMaterial({color:c}));
     ghost.add(m);return m
  };
  ring(1.569,.093,0xd79545);
  ring(2.086,.048,0xcab69a).quaternion.setFromUnitVectors(new T.Vector3(0,0,1),phaseAxis);
  ghost.add(new T.Mesh(new T.SphereGeometry(.83,20,10),new T.MeshBasicMaterial({color:0x625c96})));
  const base=new T.Mesh(new T.CylinderGeometry(1.36,1.96,1.39,24),new T.MeshBasicMaterial({color:0x624433}));
  base.position.y=.695-C;ghost.add(base);
  ghost.name='Aureole · distant silhouette';ghost.position.set(X,H+C,Z);
  kit.group.add(ghost);
  const read=()=>({
     elevation:Limb.rotation.z/deg,azimuth:-Azimuth.rotation.y/deg,moon:sibling.position.clone().sub(Oros.position).normalize().toArray(),
     phase:2*atan2(Phase.quaternion.x*phaseAxis.x+Phase.quaternion.y*phaseAxis.y,Phase.quaternion.w),
     t:age.value,shown:group.visible,far:ghost.visible
  });
  kit.changes.push((t,p,camera)=>{
     const d=hypot(p.x-X,p.y-H-C,p.z-Z)*(camera.userData.lodScale||1);
     group.visible=d<131;ghost.visible=!group.visible&&d<732;
     if(!group.visible)return;
     const orbit=kit.scene.userData.orbit;
     const s=orbit.status();
     age.value=s.rendered;
     Phase.quaternion.setFromAxisAngle(phaseAxis,s.phase);
     Limb.rotation.z=s.rim*deg;
     Azimuth.rotation.y=-s.azimuth*deg;
     sibling.position.set(s.sat[0]*.98,C+s.sat[1]*.98,s.sat[2]*.98);
     trim.quaternion.setFromUnitVectors(Zpos,orbit.uniforms.sibling.value)
  });
  const Zpos=new T.Vector3(0,0,1);
  return {read,near(p){
    const dx=p.x-X,dz=p.z-Z,d=hypot(dx,dz);
    return d<6.525&&dx*sin(p.a)+dz*cos(p.a)>.13*d
  }}
}
