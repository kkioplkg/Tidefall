// Low-roughness serpentine and honed limestone in the lower hall. Render only
// objects in the hall and its actual occupants, on a reflected camera. The
// clip plane removes the stone surface from its own image. Hardware mipmaps
// are sampled anisotropically to break up legible inverted text at a distance.
import * as T from 'three';
import {datum} from '../plan.js';
const height=datum+.013;
const header=`
uniform mat4 floorProject;
uniform sampler2D floorImage;
uniform float floorTimes;
uniform float floorStrength;
`;
const finish=`
   if(floorTimes>0.&&p.y<4.632&&p.y>4.607&&N.y>.99){
      vec4 plane=floorProject*vec4(p.x,4.613,p.z,1.);
      vec2 tex=plane.xy/plane.w;
      float limits=min(min(tex.x,tex.y),min(1.-tex.x,1.-tex.y));
      if(limits>0.&&plane.w>.02){
         // Long strokes of scattered reflected light disappear into pores at
         // glancing angles. No fixed image, screen colour readback or UV decal.
         vec2 a=p.xz*vec2(.72,.86);
         vec2 edge=min(fract(a),1.-fract(a));
         float seam=smoothstep(.002,.007,min(edge.x,edge.y));
         float k=kind==3.?1.:kind==10.?.67:0.;
         float df=max(1.e-5,max(fwidth(a.x),fwidth(a.y)));
         float s1=h2(floor(p.xz*23.))-.5;
         float s2=h2(floor(p.xz*217.))-.5;
         float smear=sin(p.x*17.89+sin(p.z*3.4))*sin(11.7*p.z);
         float t=s1*(1.-smoothstep(.013,.056,df))+.64*s2*(1.-smoothstep(.001,.009,df));
         float spread=1.026-.497*k;
         float r=1.+.322*F;
         float level=1.749+log2(floorTimes)+.675*F-.85*k;
         vec2 hop=vec2(.00161,.00517)*spread*r;
         tex+=hop*vec2(smear*.18+t*.41,t+.14*smear)*.62;
         vec3 image=textureLod(floorImage,tex,level).rgb*.256;
         image+=textureLod(floorImage,tex+hop,level+.221).rgb*.215;
         image+=textureLod(floorImage,tex-hop,level+.221).rgb*.215;
         image+=textureLod(floorImage,tex+2.5*hop,level+.795).rgb*.157;
         image+=textureLod(floorImage,tex-2.5*hop,level+.795).rgb*.157;
         vec3 reflection=min(image,vec3(2.12));
         float intensity=(.123+.257*F+.079*k)*smoothstep(0.,.038,limits);
         intensity*=mix(.591,1.,seam)*(.957+t*.122)*floorStrength;
         intensity*=1.-.71*roomLight.x;
         col=mix(col,reflection*(.937+.479*lampFraction),intensity);
      }
   }
`;
export function terrazzo(scene,material,objects,actors,{layer=25,extent=null,title='Winter Hall'}={}){
  const {max,min,round,sign}=Math;
  for(let o of objects)o.layers.enable(layer);
  for(let a of Object.values(actors))a.root.traverse(o=>{if(o.isMesh)o.layers.enable(layer)});
  scene.traverse(o=>{if(o.isLight)o.layers.enable(layer)});
  const focus=new T.Matrix4(),mirror=new T.PerspectiveCamera(),oldColor=new T.Color(),size=new T.Vector2();
  const clip=new T.Plane(),plane=new T.Vector4(),corner=new T.Vector4();
  const bias=new T.Matrix4().set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1);
  const reflect=new T.Matrix4().makeScale(1,-1,1);reflect.elements[13]=2*height;
  const rotate=new T.Matrix4().makeScale(1,-1,1);
  const reflectView=new T.Matrix4();
  const target=new T.WebGLRenderTarget(2,2,{
     format:T.RGBAFormat,type:T.HalfFloatType,minFilter:T.LinearMipmapLinearFilter,
     magFilter:T.LinearFilter,depthBuffer:true,stencilBuffer:false,generateMipmaps:true
  });
  target.texture.generateMipmaps=true;target.texture.name=title+' · scattered reflection';
  const U=material.uniforms;
  U.floorImage={value:null};U.floorProject={value:focus};U.floorTimes={value:0};U.floorStrength={value:1};
  material.fragmentShader=header+material.fragmentShader.replace('float y=clamp(p.y/427.',finish+'float y=clamp(p.y/427.');
  const solar=scene.userData.solar.uniforms;
  const report={draws:0,calls:0,triangles:0,size:[0,0],enabled:true};
  function capture(renderer,camera,still){
     const {x,y,z}=camera.position;
     U.floorTimes.value=0;
     if(!report.enabled||y<4.893||y>16.376)return;
     const amount=extent?extent(x,y,z):min(1,(x+232.782)*.216,(-196.08-x)*.491,(z+547.884)*1.322,(-516.483-z)*.225);
     if(amount<.007)return;
     // Use a slightly larger field to keep the filtered samples at the
     // edges away from clamped pixels, including shift-lens screenshots.
     camera.updateMatrixWorld();
     mirror.layers.set(layer);
     reflectView.multiplyMatrices(reflect,camera.matrixWorld).multiply(rotate);
     mirror.position.setFromMatrixPosition(reflectView);
     mirror.quaternion.setFromRotationMatrix(reflectView);
     mirror.updateMatrixWorld();
     const M=mirror.projectionMatrix.copy(camera.projectionMatrix),m=M.elements;
     m[9]*=-1;m[0]*=.919;m[5]*=.919;
     clip.setComponents(0,1,0,-height-.019).applyMatrix4(mirror.matrixWorldInverse);
     plane.set(clip.normal.x,clip.normal.y,clip.normal.z,clip.constant);
     corner.set((sign(plane.x)+m[8])/m[0],(sign(plane.y)+m[9])/m[5],-1,(1+m[10])/m[14]);
     const k=plane.dot(corner);if(k<=.004)return;
     plane.multiplyScalar(2/k);
     m[2]=plane.x;m[6]=plane.y;m[10]=plane.z+1;m[14]=plane.w;
     mirror.projectionMatrixInverse.copy(M).invert();
     focus.copy(bias).multiply(M).multiply(mirror.matrixWorldInverse);
     renderer.getDrawingBufferSize(size);
     const width=max(324,min(still?920:608,round(size.x*(still?.607:.463))));
     const ht=min(853,max(159,round(width*size.y/size.x)));
     if(target.width!==width||target.height!==ht)target.setSize(width,ht);
     const old=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),auto=renderer.autoClear;
     renderer.getClearColor(oldColor);
     let begun=renderer.info.render.calls,prims=renderer.info.render.triangles;
     const L=solar.lightBand.value;
     const colour=new T.Color().setRGB(.074+.413*L.x+.422*L.y+.65*L.z,
                        .102+.342*L.x+.561*L.y+.376*L.z,.134+.462*L.x+.791*L.y+.219*L.z);
     try{
       U.floorImage.value=null;
       renderer.setRenderTarget(target);
       renderer.autoClear=true;renderer.setClearColor(colour,1);
       renderer.render(scene,mirror);
     }finally{
       renderer.setRenderTarget(old);
       renderer.setClearColor(oldColor,alpha);renderer.autoClear=auto
     }
     U.floorImage.value=target.texture;
     U.floorTimes.value=width/640;
     U.floorStrength.value=amount;
     report.draws++;report.calls=renderer.info.render.calls-begun;
     report.triangles=renderer.info.render.triangles-prims;report.size=[width,ht]
  }
  return {report,capture}
}
