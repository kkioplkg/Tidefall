import * as T from 'three';
import {noise} from './sky.js';

// A small batcher for fabricated props. Dimensions are metres, and the
// finish code specifies painted steel, brass, slatted wood or a lit inlay.
function metal(spill,randMap){
 return new T.ShaderMaterial({
 uniforms:{spill:{value:spill||randMap},randMap:{value:randMap}},
 vertexShader:`
 attribute vec3 finish;
 varying vec3 vWorld,vNormal,vCol,vFinish,vLocal,vDim;
 void main(){
  mat4 frame=modelMatrix*instanceMatrix;
  mat3 basis=mat3(frame);
  vec3 len2=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
  vNormal=normalize(basis*(normal/max(len2,vec3(.0000001))));
  vec4 p=frame*vec4(position,1.);
  vWorld=p.xyz;vCol=instanceColor;vFinish=finish;vDim=sqrt(len2);
  vLocal=position*vDim;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,
 fragmentShader:noise+`
 varying vec3 vWorld,vNormal,vCol,vFinish,vLocal,vDim;
 uniform sampler2D spill; uniform mat4 projectionMatrix;
 vec3 rectangular(vec3 d,vec3 n,vec3 v,vec3 color,float rough){
  float q=dot(d,d);vec3 L=d*inversesqrt(q+.001);
  float diffuse=max(0.,dot(n,L));
  float spec=pow(max(0.,dot(n,normalize(v+L))),mix(98.,9.,rough));
  return color*(diffuse*(vCol*.44+.005)+spec*(.18+vCol*.9))/(1.+q*.59);
 }
 void main(){
  vec3 p=vWorld,n=normalize(vNormal),toEye=cameraPosition-p;
  float distanceToEye=length(toEye);vec3 V=toEye/max(.001,distanceToEye);
  float nearMask=1.-smoothstep(5.,36.,distanceToEye);
  float glow=vFinish.x,material=vFinish.y,fres=1.-clamp(dot(n,V),0.,1.);
  vec2 uv=p.xy+vec2(.817,.36)*p.z;
  vec3 sides=abs(vDim*.5-abs(vLocal));
  float edge=min(max(sides.x,sides.y),min(max(sides.x,sides.z),max(sides.y,sides.z)));
  float grain=noise(uv*27.)*.55+noise(uv*89.)*.45;
  float detail=nearMask*(grain-.5);
  float flange=(1.-smoothstep(.001,.009+.002*detail,edge))*nearMask;
  vec3 albedo=vCol;
  float roughness=.44;
  float contact=1.;
  if(material==1.){
   float knot=noise(vec2(p.x*2.,(p.z+p.y)*6.));
   float grainWood=noise(vec2(p.x*.91,(p.z+p.y)*209.+knot*5.+sin(p.x*.4)*3.));
   albedo*=.58+.35*knot+.5*grainWood;
   roughness=.75;
  }else if(material==2.){
    albedo*=.78+.27*noise(uv*1.6)+.36*detail;
    roughness=.14+.2*grain;
  }else if(material==3.){
    albedo*=.44+.42*grain+.29*noise(uv*1.9);
    roughness=.89;
  }else if(material==4.){
    float patina=smoothstep(.42,.64,noise(uv*4.)*.56+.22*noise(uv*34.)+.22*grain);
    albedo=mix(albedo,vec3(.021,.091,.073),patina*.68);
    roughness=.25+.43*patina;
  }
  albedo+=vec3(.032,.035,.042)*flange*(.35+grain);
  albedo*=1.+detail*.52;
  vec3 spillLight=texture2D(spill,vec2((p.x+192.)/384.,1.-(p.z+36.)/192.)).rgb;
  vec3 base=albedo*mix(vec3(.081,.062,.104),vec3(.39,.46,.71),n.y*.5+.5);
  vec3 R=reflect(-V,n);
  float fres2=fres*fres;
  vec3 rim=mix(vec3(.017,.022,.039),vec3(.15,.17,.29),smoothstep(-.45,.72,R.y));
  rim+=vec3(.162,.068,.023)*exp(-abs(R.y-.015)*11.);
  vec3 c=base+rim*(.014+.31*fres2*fres)*(1.-.73*roughness);
  c+=spillLight*(.023+.18*fres2+.48*albedo);
  c+=flange*vec3(.019,.025,.042);
  if(p.z<14.){
    vec3 lampVec=vec3(9.+18.*floor(p.x/18.),4.83,2.1)-p;
    c+=rectangular(lampVec,n,V,vec3(9.,4.86,1.68),roughness);
    if(p.z<.5){
      c+=rectangular(vec3(-4.-p.x*.03,5.,-19.),n,V,vec3(16.,12.,21.),roughness);
    }
  }else{
    float xOffset=mod(p.x+47.5,95.)-47.5;
    float wall=sign(xOffset)*8.05-xOffset;
    float lampZ=mod(p.z-15.5,9.09)-4.545;
    vec3 wallColor=mix(vec3(1.08,.29,.105),vec3(.11,.59,.91),smoothstep(.14,.8,noise(vec2(floor(p.z/8.),sign(xOffset)+9.))));
    c+=rectangular(vec3(wall,3.7-p.y,-lampZ),n,V,wallColor*4.,roughness);
  }
  c*=.32+.68*smoothstep(-.064,.52,p.y);
  if(glow>.0)c=mix(c,vCol*glow*(.97+.05*grain),.98);
  if(material==5.)c+=vCol*.061;
  float density=mix(.0026,.00108,smoothstep(4.5,7.8,projectionMatrix[1][1]));
  gl_FragColor=vec4(mix(c,vec3(.11,.065,.118),1.-exp(-max(0.,distanceToEye-4.)*density)),1.);
 }`});
}
const yUp=new T.Vector3(0,1,0);
export function foundry(scene,randMap,options={}){
 const root=new T.Group();root.name=options.name||'Workshop';scene.add(root);
 const shader=metal(scene.userData.spill,randMap);
 const groups=new Map(),colours=new Map(),visible=[];
 const geom={
  cube:new T.BoxGeometry(1,1,1),
  rod:new T.CylinderGeometry(.5,.5,1,10,1),
  trim:new T.CylinderGeometry(.5,.5,1,7,1,true),
  hex:new T.CylinderGeometry(.5,.5,1,6,1),
  dome:new T.SphereGeometry(.5,12,8),
  hoop:new T.TorusGeometry(.47,.03,6,36),
  vent:new T.CylinderGeometry(.43,.5,1,16,1)
 };
 function makeColor(c){
  if(c?.isColor)return c;
  if(!colours.has(c))colours.set(c,new T.Color(c));return colours.get(c)
 }
 const q=new T.Quaternion(),e=new T.Euler(),m=new T.Matrix4(),pos=new T.Vector3(),v=new T.Vector3();
 let cell='core',fade=0;
 const cluster=(name,limit=0)=>{cell=name;fade=limit};
 function item(type,x,y,z,w,h,d,color,glow=0,finish=0,rotation=null){
  const key=type+'/'+cell;
  if(!groups.has(key))groups.set(key,{type,m:[],c:[],f:[],fade});
  const a=groups.get(key);
  let quaternion=rotation?.isQuaternion?rotation:rotation?q.setFromEuler(e.set(...rotation)):q.identity();
  m.compose(pos.set(x,y,z),quaternion,v.set(w,h,d));m.toArray(a.m,a.m.length);
  const c=makeColor(color);a.c.push(c.r,c.g,c.b);a.f.push(glow,finish,0)
 }
 function box(...p){item('cube',...p)}
 function rod(x,y,z,r,h,c,glow=0,finish=0,rot=null,shape='rod'){
  item(shape,x,y,z,r*2,h,r*2,c,glow,finish,rot);
 }
 function beam(from,to,r,c,glow=0,finish=0,shape='trim'){
  let a=new T.Vector3(...from),b=new T.Vector3(...to),mid=a.clone().lerp(b,.5),dir=b.sub(a),d=dir.length();if(d<1e-6)return;
  item(shape,mid.x,mid.y,mid.z,2*r,d,2*r,c,glow,finish,q.setFromUnitVectors(yUp,dir.normalize()))
 }
 function cable(points,r,c,glow=0,finish=0,steps=13){
  const pts=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v))).getPoints(steps);
  for(let i=1;i<pts.length;i++)beam(pts[i-1].toArray(),pts[i].toArray(),r,c,glow,finish)
 }
 function flush(){
  for(let [name,a] of groups){
   const g=geom[a.type].clone();
   g.setAttribute('finish',new T.InstancedBufferAttribute(new Float32Array(a.f),3));
   let mesh=new T.InstancedMesh(g,shader,a.c.length/3);mesh.instanceMatrix.array.set(a.m);
   mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(a.c),3);mesh.name=name;
   mesh.computeBoundingSphere();root.add(mesh);if(a.fade)visible.push([mesh,a.fade+mesh.boundingSphere.radius]);
  }
  groups.clear();
  return (t,camera)=>{
    const k=camera.userData?.lodScale||1;
    for(let [o,r] of visible)o.visible=o.boundingSphere.center.distanceToSquared(camera.position)*k*k<r*r
  }
 }
 return {box,rod,beam,cable,cluster,flush,item,root,shader};
}
