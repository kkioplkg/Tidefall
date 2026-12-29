// Riverday port of Tidefall's long-tailed pennants. One rig texture and
// at most two instanced draws plus a wake shared between the two waters.
// Install once, after p.cape and the water-level terrain have been set up.
import * as T from 'three';
import {pennant,bones,rig} from './Plumage.mjs';
import {capacity,habitats,passage} from './Passage.mjs';
import {traces} from './Wake.mjs';
const {cos,sin,min,max,hypot,tan,PI}=Math;
function material(io,skin){
 return new T.ShaderMaterial({
   uniforms:{...io,joints:{value:skin}},
   vertexShader:`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   uniform highp sampler2D joints;
   attribute vec4 feather;
   attribute vec2 row;
   attribute float part;
   varying vec4 tint;
   varying vec3 down;
   varying vec3 dir,world;
   void main(){
      int n=int(row.x+part+.5);
      mat4 frame=mat4(texelFetch(joints,ivec2(0,n),0),texelFetch(joints,ivec2(1,n),0),
                      texelFetch(joints,ivec2(2,n),0),texelFetch(joints,ivec2(3,n),0));
      vec4 p=frame*vec4(position,1.);
      world=p.xyz;
      mat3 mat=mat3(frame);
      // Folded wings and juveniles have nonuniform joint scales.
      vec3 squared=vec3(dot(mat[0],mat[0]),dot(mat[1],mat[1]),dot(mat[2],mat[2]));
      dir=normalize(mat*(normal/squared));
      // Map the barbs before joint transforms, so they follow each wing.
      vec3 u=position;u.x=abs(u.x);
      vec2 featherSide=vec2(u.y+.34*u.x,u.z+.09*u.x)*vec2(28.,21.);
      if(part==1.)featherSide=vec2(u.z+.43*u.x,u.y)*vec2(41.,29.);
      if(part==2.)featherSide*=1.38;
      if(part==3.)featherSide=vec2(u.x+.61*u.y,u.z)*vec2(70.,17.);
      if(part>=4.)featherSide=vec2(u.z+.44*u.x+u.y*.43,u.x)*vec2(24.,12.);
      down=vec3(featherSide,part);
      float soft=1.-smoothstep(.16,.62,feather.r+feather.b);
      tint=feather;
      if(row.y==1.)tint.rgb=mix(tint.rgb,tint.rgb*vec3(2.12,.71,.82),soft);
      if(row.y==2.)tint.rgb*=vec3(.54,.77,1.14);
      if(row.y==3.)tint.rgb=mix(vec3(.38,.21,.08),tint.rgb*vec3(1.23,.83,.63),.727);
      if(row.y==4.)tint.rgb=mix(tint.rgb,vec3(.166,.344,.435),soft*.28);
      gl_Position=projectionMatrix*viewMatrix*p;

      #include <logdepthbuf_vertex>
   }`,
   fragmentShader:`
   #include <logdepthbuf_pars_fragment>
   uniform vec3 ray,ambient,sunlight,lowAir,airFlash;
   uniform float visibility,halfDay;
   varying vec4 tint;
   varying vec3 down;
   varying vec3 dir,world;
   void main(){
      #include <logdepthbuf_fragment>
      if(world.y<0.)discard;
      vec3 N=normalize(dir),V=normalize(cameraPosition-world);
      float rim=1.-max(0.,dot(N,V));
      float diffuse=max(0.,dot(N,ray));
      float sky=.221+.24*smoothstep(-.72,.91,N.y);
      vec3 c=tint.rgb*(ambient*sky+sunlight*(.042+.358*diffuse)+airFlash);
      // Sparse, staggered feather rims and finer vanes only when the lens
      // resolves them. Exclude the bill, iris and catchlight.
      float cells=max(fwidth(down.x),fwidth(down.y));
      float grain=1.-smoothstep(.114,.481,cells);
      if(down.z>1.5&&down.z<2.5&&(tint.a>.1||tint.r>tint.b*1.45))grain=0.;
      float band=floor(down.y);
      float u=down.x+.48*band+.184*sin(3.27*band);
      float v=fract(down.y);
      float stripe=abs(fract(u)-.5);
      float hem=1.-smoothstep(.016,.17,abs(v+.516*stripe*stripe-.821));
      float quill=1.-smoothstep(.008,.078,stripe);
      float vane=sin(27.*stripe+12.*v+1.3*band);
      c*=1.+grain*(.158*hem-.084*quill+.044*vane-.021);
      // Teal structural colour on the tips. The eye catchlights disappear
      // with the sun, so the birds never become dots of neon at night.
      c+=tint.a*(tint.rgb+.13)*(ambient*.294+sunlight*.205);
      c+=vec3(.025,.067,.068)*rim*rim*ambient*(.611+.39*N.y);
      c+=.039*sunlight*pow(max(0.,dot(reflect(-V,N),ray)),22.);
      c*=.402+.598*smoothstep(.0,.201,world.y);
      float haze=1.-exp(-distance(cameraPosition,world)*visibility);
      gl_FragColor=vec4(mix(c,lowAir*(.3+.7*halfDay),haze),1.);
   }`
 })
}
export function pennants(p,C){
 if(p.cape.pennants)return p.cape.pennants;
 const sites=habitats(C),root=p.group('Linn · pennants');
 const data=new Float32Array(capacity*bones*16);
 const skin=new T.DataTexture(data,4,capacity*bones,T.RGBAFormat,T.FloatType);
 const pose=rig(data),shader=material(p.io,skin);
 const birds=[true,false].map(close=>{
    const mesh=new T.Mesh(pennant(close,capacity),shader);
    mesh.geometry.attributes.row.setUsage(T.DynamicDrawUsage);
    mesh.layers.enable(2);mesh.name=close?'Pennants · detailed':'Pennants · distance';
    mesh.geometry.boundingSphere=new T.Sphere();
    root.add(mesh);
    return mesh
 });
 const water=traces(p.io,capacity),g=water.geometry;
 const pt=new T.Vector3();
 root.add(water);
 const state=p.cape.pennants={rows:[],near:0,far:0,wet:0,site:null};
 function tick(sky,t){
    const camera=p.camera,c=camera.position;
    // The longest lens resolves a body farther than a walking view does.
    const lens=max(.24,min(1.4,tan(camera.fov*PI/360)/.555));
    const range=min(551,216/lens);
    const site=sites.find(s=>hypot(c.x-s.x,c.y,c.z-s.z)<range+102);
    root.visible=!!site;
    if(!site&&state.site===null)return;
    state.site=site?.key??null;
    state.rows.length=0;
    state.near=state.far=state.wet=g.instanceCount=0;
    g.boundingSphere.makeEmpty();
    for(const pass of birds){
       pass.geometry.instanceCount=0;pass.geometry.boundingSphere.makeEmpty()
    }
    if(!site)return;
    for(let i=0;i<capacity;i++){
       const v=passage(site,i,t,sky);
       const dist=hypot(v.x-c.x,v.y-c.y,v.z-c.z);
       state.rows.push(v);
       if(dist>range)continue;
       const screen=dist*lens;
       if(v.wet>.038&&screen<79){
          const n=g.instanceCount++;
          const k=min(1,(79-screen)/22);
          g.boundingSphere.expandByPoint(pt.set(v.x,0,v.z));
          g.attributes.path.setXYZW(n,v.x,v.z,sin(v.yaw),cos(v.yaw));
          g.attributes.paddle.setXYZW(n,v.size,v.wet*k,v.phase,min(v.speed,1.47))
       }
       if(v.dive>.935)continue;
       pose(i,v);
       const geo=birds[screen<42?0:1].geometry;
       geo.boundingSphere.expandByPoint(pt.set(v.x,v.y,v.z));
       geo.attributes.row.setXY(geo.instanceCount++,i*bones,v.hue)
    }
    for(const pass of birds){
       pass.visible=pass.geometry.instanceCount>0;
       if(pass.visible){
          pass.geometry.boundingSphere.radius+=2;
          pass.geometry.attributes.row.needsUpdate=true
       }
    }
    state.near=birds[0].geometry.instanceCount;
    state.far=birds[1].geometry.instanceCount;
    if(state.near+state.far)skin.needsUpdate=true;
    state.wet=g.instanceCount;
    water.visible=state.wet>0;
    if(water.visible){
       g.boundingSphere.radius+=5;
       g.attributes.path.needsUpdate=true;g.attributes.paddle.needsUpdate=true
    }
 }
 p.ticks.push(tick);
 return state
}
