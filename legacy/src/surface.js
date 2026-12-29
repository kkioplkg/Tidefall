import * as T from 'three';
import {aggregate,pavingHeader,paving,groundShadow} from './pavement.js';
import {hallSight} from './hall-sight.js';
import {shoreVisibility} from './shore-visibility.js';
import {waterSight} from './north-visibility.js';
import {occlusion,planeBounds} from './culling.js';
import {sunUniforms} from './solar.js';
import {noise} from './sky.js';
export function makeSurfaces(scene,randMap,clock,walls){
 const rtt=()=>new T.WebGLRenderTarget(512,300,{type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
 const waterTex=rtt(),roadTex=rtt();
 const mirror=new T.PerspectiveCamera(),roadGain={value:1};
 const group=new T.Group();scene.add(group);
 const plane=(name,width,length,x,y,z,frag,isRoad=false)=>{
  const shader=new T.ShaderMaterial({uniforms:{...scene.userData.solar.uniforms,randMap:{value:randMap},t:clock,reflectMap:{value:(isRoad?roadTex:waterTex).texture},
     ...(isRoad?{roadGain,spill:{value:scene.userData.spill||randMap},groundShadow:{value:groundShadow(walls)},aggregate:{value:aggregate()}}:{})},
   vertexShader:`varying vec3 world; varying vec4 clip;
   void main(){vec4 w=modelMatrix*vec4(position,1.); world=w.xyz; clip=projectionMatrix*viewMatrix*w;gl_Position=clip;}`,
   fragmentShader:noise+sunUniforms+(isRoad?pavingHeader:'')+`
   uniform float t;uniform sampler2D reflectMap;varying vec3 world; varying vec4 clip;
   vec3 reflected(vec2 uv,float lod){return textureLod(reflectMap,clamp(uv,.002,.998),lod).rgb;}
   void main(){
    vec2 uv=clip.xy/clip.w*vec2(.5,-.5)+.5;
    vec2 p=world.xz;vec3 d=world-cameraPosition;float far=length(d);
    float facing=abs(d.y)/max(.01,far);
    `+frag+'}'});
  let mesh=new T.Mesh(new T.PlaneGeometry(width,length),shader);mesh.name=name;
  mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);group.add(mesh);
 };
 plane('Inner sea',1400,510,0,-4,-255,`
  float fade=1./(1.+far*.009);
  vec2 wp=p*vec2(.29,1.65);
  float wave=noise(wp+vec2(.28,-.61)*t)+.68*noise(wp*2.32+vec2(-.53,.8)*t)+.26*noise(wp*6.+t);
  float roll=noise(p*.9+vec2(.08*t,-.29*t));
  float ripple=(wave-.97)*fade;
  vec2 warp=vec2((roll-.5)*.00106+ripple*.0013,ripple*.021+(roll-.5)*.0031);
  vec2 st=uv+warp;
  vec3 mirror=reflected(st,1.0)*.31;
  for(int i=0;i<10;i++){
   float o=float(i)-4.5;
   mirror+=reflected(st+vec2(.00008*o,.012*o)*(.61+fade),1.19)*.069;
  }
  float edge=smoothstep(0.,.067,uv.y);
  // A glassy river at low angles. The long reflection of a dim blue
  // sky is mostly absorbed, while point lights retain their hue.
  float shore=(1.-smoothstep(56.,177.,far))*(1.-smoothstep(14.,57.,cameraPosition.y));
  float frost=dot(mirror,vec3(.24,.626,.134));
  vec3 fog=vec3(.009,.005,.004)+vec3(.002,.002,.003)*roll;
  vec3 base=mix(vec3(.005,.003,.006),fog,shore);
  float glint=smoothstep(.099,.306,frost);
  float dusk=(1.-smoothstep(13.,70.,cameraPosition.y))*(1.-smoothstep(-.91,-.31,d.z/far));
  float rays=(1.-smoothstep(.28,.61,abs(d.x/far+.369)))*dusk;
  base+=vec3(.012,.0065,.0023)*rays*smoothstep(.034,.137,facing);
  vec3 direct=(mirror*.19+max(vec3(0.),mirror-.116)*.898)*vec3(.972,1.044,.938);
  vec3 pool=mix(vec3(1.02,.94,1.05),vec3(1.15,.976,.902),shore)*(.142*frost/(1.+frost*7.));
  vec3 litTint=mix(vec3(.87,.9,.975)*frost,mirror,.6);
  vec3 reflectedLight=mix(pool,direct,glint);
  reflectedLight+=litTint*(.099-.083*dusk)*(1.-glint);
  reflectedLight+=vec3(.061,.048,.031)*rays*min(.74,frost);
  reflectedLight+=vec3(.086,.064,.031)*min(.52,frost)*dusk*(1.-smoothstep(.03,.121,facing));
  vec3 outc=base+reflectedLight*(1.-.83*facing)*(.918+.16*roll)*edge;
  outc+=vec3(.006,.006,.007)*smoothstep(.22,.73,ripple);
  // At altitude the mirror sees the sky between buildings. A layer of
  // scattered light and a longer strip of dock lamps keep the fairway
  // legible. Preserve the low sodium reflections at street level.
  float gallery=smoothstep(38.,193.,cameraPosition.y);
  if(gallery>.001){
     float chop=noise(p*vec2(.094,.422)+vec2(t*.021,t*.147));
     float weather=noise(p*vec2(.015,.031)+vec2(t*.013,.145));
     float billow=noise(p*vec2(.023,.217)+vec2(.084,t*.111));
     float w=.39+.44*chop+.35*billow;
     vec3 trough=vec3(.004,.009,.023)+vec3(.008,.018,.035)*weather;
     vec3 horizon=vec3(.016,.023,.049)*smoothstep(273.,873.,far);
     float sheen=smoothstep(.31,.87,facing)*smoothstep(.41,.791,weather);
     float r=1.-smoothstep(.12,.79,abs(roll-.41)*1.21);
     float dock=exp(-abs(p.y+2.)*.048)*smoothstep(-264.,-198.,p.x)*(1.-smoothstep(195.,245.,p.x));
     float west=exp(-abs(p.x+208.+8.21*sin(p.y*.02))*.039)*(1.-smoothstep(42.,168.,abs(p.y+57.)));
     float lamps=pow(.5+.5*sin(p.x*.378+roll*1.26),3.);
     vec3 glints=vec3(.27,.138,.044)*dock*(.14+lamps)*r*w;
     glints+=vec3(.046,.09,.16)*west*smoothstep(.318,.73,billow)*r*w;
     vec3 crown=vec3(.012,.026,.041)*sheen;
     float shine=smoothstep(.042,.223,frost);
     outc+=gallery*((trough+horizon+crown)*w+glints+edge*
        (vec3(.089,.188,.26)*min(frost,.069)+.232*litTint*(.49+.51*shine)*w));
  }
  if(sunWeight>.001){
    vec3 v=normalize(-d),sunDir=normalize(sunPosition);
    vec3 n=normalize(vec3((roll-.5)*.068,1.,.159*ripple));
    float glimmer=pow(max(.0,dot(reflect(-v,n),sunDir)),92.);
    float crest=pow(max(.0,dot(reflect(-v,n),sunDir)),413.);
    vec3 color=lightBand.x*vec3(.577,.677,.746)+lightBand.y*vec3(.206,.499,.651)+lightBand.z*vec3(.819,.326,.144);
    float area=lightBand.x+lightBand.y+lightBand.z;
    vec3 stretch=mirror*(.438+.293*roll)*(1.-.691*facing);
    vec3 luster=color*(glimmer*.72+1.22*crest)*(.637+.41*wave);
    vec3 sunSea=stretch*area+color*(.079+.147*roll+.076*facing)+luster;
    outc=mix(outc,sunSea/area,min(1.,area*.952));
  }
  outc*=1.-.267*lightBand.w;
  gl_FragColor=vec4(outc,1.);
 `);
 plane('Tiled quay',460,265,0,0,132.5,paving,true);
 const shore=shoreVisibility(scene);
 const hall=hallSight(scene),cull=occlusion(scene,hall),seesSea=waterSight(scene);
 // From behind the quay, a line of sight to the sea must pass through
 // both ends of one of the three avenues, or skirt an outside corner.
 const canSeeWater=cam=>{
  const {x,y,z}=cam.position;
  const vfov=cam.fov*Math.PI/360,b=Math.abs(cam.rotation.x);
  if(y>15||z<=52||b+vfov>1.54)return true;
  const angle=Math.atan(Math.tan(vfov)*cam.aspect/(Math.cos(b)-Math.sin(b)*Math.tan(vfov)))+.035;
  const a=Math.atan2(-Math.sin(cam.rotation.y),Math.cos(cam.rotation.y));
  for(const gate of [-151,-95,0,95,151]){
   // The piers at x = ±152 close the outer corners.
   const half=Math.abs(gate)>100?2:13;
   const l=gate-half,r=gate+half;
   const lo=Math.max((l-x)/(z-16),(l-x)/(z-51)),hi=Math.min((r-x)/(z-16),(r-x)/(z-51));
   if(lo<=hi&&Math.atan(lo)<=a+angle&&Math.atan(hi)>=a-angle)return true;
  }
  return false
 };
 const north=scene.userData.mica;
 const quarter=scene.userData.atlasCity?.uniforms;
 const promenade=new T.Box3(new T.Vector3(-398,4.6,-922),new T.Vector3(102,4.6,-517));
 if(north)north.uniforms.northImage.value=roadTex.texture;
 const foot=new T.Box3(new T.Vector3(-223,4.6,-525.5),new T.Vector3(-51,4.6,-396));
 const planeNormal=new T.Vector3(0,1,0),cutter=new T.Plane(),corner=new T.Vector4();
 function clipNorth(){
   // Oblique near plane just above the two plaza slabs. The reflected
   // camera can be inside a foundation, even with the floor hidden.
   mirror.updateMatrixWorld();
   cutter.set(planeNormal,-4.613).applyMatrix4(mirror.matrixWorldInverse);
   const n=cutter.normal;
   corner.set(Math.sign(n.x),Math.sign(n.y),1,1).applyMatrix4(mirror.projectionMatrixInverse);
   const d=n.x*corner.x+n.y*corner.y+n.z*corner.z+cutter.constant*corner.w;
   if(d<.001)return false;
   const e=mirror.projectionMatrix.elements;
   e[2]=2*n.x/d;e[6]=2*n.y/d;e[10]=1+2*n.z/d;e[14]=2*cutter.constant/d;
   mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
   return true
 }
 const drawMirror=(renderer,cam,tex,h,rect)=>{
  if(!rect)return;
  mirror.copy(cam);
  mirror.projectionMatrix.elements[9]*=-1;
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  mirror.position.y=2*h-cam.position.y;
  mirror.rotation.order='YXZ';mirror.rotation.set(-cam.rotation.x,cam.rotation.y,0,'YXZ');
  if(h>0&&!clipNorth()){north.uniforms.glossGain.value=0;return}
  const x=Math.floor(tex.width*rect.x),y=Math.floor(tex.height*rect.y);
  tex.scissor.set(x,y,Math.ceil(tex.width*(rect.x+rect.w))-x,Math.ceil(tex.height*(rect.y+rect.h))-y);
  tex.scissorTest=true;
  renderer.setRenderTarget(tex);
  cull.before(mirror,rect,h<0?'sea':h>0?'north':'road');
  try{renderer.render(scene,mirror)}finally{cull.after()}
 };
 const proj=new T.Matrix4();
 const bounds=group.children.map(plane=>new T.Box3().setFromObject(plane));
 return {
  resize(w,h){shore.reset();waterTex.setSize(Math.round(w*.69),Math.round(h*.69));roadTex.setSize(Math.round(w*.6),Math.round(h*.6))},
  reflect(renderer,camera,stream=false){
   group.visible=false;
   camera.updateMatrixWorld();
   proj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   try{
    hall?.enter(camera,proj);
    const drawSea=(!hall||hall.water(camera.position,bounds[0]))&&seesSea(camera,proj,stream);
    group.children[0].visible=drawSea;
    if(shore.due(renderer,camera,stream&&drawSea)&&drawSea&&canSeeWater(camera))drawMirror(renderer,camera,waterTex,-4,planeBounds(bounds[0],proj,.16));
    // At the far shore the entire roadway is behind the seawall and
    // podium buildings. Fade to dry diffuse stone before omitting its pass.
    roadGain.value=T.MathUtils.smoothstep(camera.position.z,-164,-98);
    if(quarter){quarter.lakeMirror.value=randMap;quarter.wetGain.value=0}
    if(north){
      north.uniforms.northImage.value=roadGain.value>0?randMap:roadTex.texture;
      north.uniforms.glossGain.value=0;
      const distOld=foot.distanceToPoint(camera.position),distNew=promenade.distanceToPoint(camera.position);
      const nearLake=camera.position.z< -540&&camera.position.z> -956&&camera.position.x> -349&&camera.position.x< -37;
      const gain=Math.max(1-T.MathUtils.smoothstep(Math.min(distOld,distNew),15,61),nearLake?1-T.MathUtils.smoothstep(distNew,289,364):0);
      if(gain>0&&camera.position.y>4.684){
        const rect=planeBounds(distNew<66&&distOld<65?foot.clone().union(promenade):distNew<distOld?promenade:foot,proj,.103);
        if(rect)north.uniforms.glossGain.value=gain;
        for(const floor of north.faces)floor.visible=false;
        try{drawMirror(renderer,camera,roadTex,4.6,rect)}
        finally{for(const floor of north.faces)floor.visible=true}
      }
    }
    if(roadGain.value>0)drawMirror(renderer,camera,roadTex,0,planeBounds(bounds[1],proj,.104));
    if(quarter&&north?.uniforms.glossGain.value>0){quarter.lakeMirror.value=roadTex.texture;quarter.wetGain.value=north.uniforms.glossGain.value}
   }finally{group.visible=true}
  },
  main(post,camera,flash){
   cull.before(camera,null,'main');shore.begin();
   try{post.draw(scene,camera,flash)}finally{shore.end();cull.after()}
  }
 }
}
