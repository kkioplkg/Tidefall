import * as T from 'three';
import {relief} from './sunlight-pass.js';
import {horizon,contact} from './horizon.js';
export function pipeline(renderer,solar){
 const target=(aa=0)=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:aa,depthBuffer:true});
 const hdr=target(0);
 const chain=Array.from({length:6},()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:T.HalfFloatType}));
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),cam=new T.Camera();quad.frustumCulled=false;
 const uniforms={sunWeight:{value:0},...solar?.uniforms,exposure:{value:1},rack:{value:new T.Vector2()},src:{value:hdr.texture},inv:{value:new T.Vector2()},flash:{value:0},grade:{value:0},...Object.fromEntries(chain.map((t,i)=>['m'+i,{value:t.texture}]))};
 function make(fragmentShader){return new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms,vertexShader:`
 varying vec2 tc;
 void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
 varying vec2 tc;uniform sampler2D src;uniform vec2 inv;
 `+fragmentShader});}
 const depth=horizon(hdr,uniforms,make),daylight=solar&&relief(uniforms,make,solar);
 // Pick from the same depth texture as the lens, including skinned meshes,
 // moving ships and instanced geometry. Read only a single pixel on demand.
 const probe=new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:T.UnsignedByteType});
 uniforms.reticle={value:new T.Vector2()};
 const distancePass=make(`
 uniform sampler2D zbuf;
 uniform vec2 reticle;
 uniform vec4 lens;
 void main(){
    float z=lens.z/max(.0000001,lens.w-texture2D(zbuf,reticle).x);
    float code=log2(1.+clamp(z,0.,4095.))*(255./12.);
    gl_FragColor=vec4(floor(code)/255.,fract(code),0.,1.);
 }`);
 const bytes=new Uint8Array(4);
 function meter(x=.5,y=.5){
   const restore=renderer.getRenderTarget(),last=quad.material;
   uniforms.reticle.value.set(x,1-y);
   try{
     quad.material=distancePass;renderer.setRenderTarget(probe);renderer.render(quad,cam);
     renderer.readRenderTargetPixels(probe,0,0,1,1,bytes);
     return Math.min(2700,2**(12*(bytes[0]+bytes[1]/255)/255)-1);
   }finally{quad.material=last;renderer.setRenderTarget(restore)}
 }
 const blur=make(`
 void main(){
  vec2 r=inv*.94;
  vec3 a=texture2D(src,tc).rgb*.32;
  a+=texture2D(src,tc+r).rgb*.17+texture2D(src,tc-r).rgb*.17;
  r.y*=-1.;
  a+=texture2D(src,tc+r).rgb*.17+texture2D(src,tc-r).rgb*.17;
  gl_FragColor=vec4(a,1.);
 }`);
 const finish=make(contact+`
 uniform sampler2D m0,m1,m2,m3,m4,m5;
 uniform float flash,grade,exposure,sunWeight;
 uniform vec2 rack;
 // In-focus distance in metres, infinity blur radius in frame heights.
 // The foreground occluder remains crisp when sampling a background disk.
 vec3 bokeh(vec3 sharp,float z) {
   if(rack.x<=0.)return sharp;
   float coc=1.-rack.x/max(.052,z);
   float r=rack.y*min(1.16,abs(coc))/inv.y;
   if(r<.56)return sharp;
   vec3 sum=sharp;
   float count=1.;
   vec2 v=vec2(0.836521,.547935);
   const mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
   // All these render targets have a single level. Do not ask the driver
   // for derivatives inside the varying aperture and depth branches.
   for(int i=0;i<24;i++){
     float d=sqrt((float(i)+.531)/24.);
     vec2 uv=tc+v*d*r*inv;
     float q=1.-rack.x*(lens.w-textureLod(zbuf,uv,0.).x)/lens.z;
     float w=coc>0.?smoothstep(.001,.64,coc>0.?q/max(.001,coc):0.)
                    :smoothstep(-.25,.4,q/min(-.001,coc));
     // Use the HDR pyramid for wide circles, preserving bright aperture discs.
     vec3 a;
     if(r>7.)a=mix(textureLod(m0,uv,0.).rgb,textureLod(m1,uv,0.).rgb,smoothstep(7.,16.,r));
     else a=mix(textureLod(src,uv,0.).rgb,textureLod(m0,uv,0.).rgb,smoothstep(2.5,7.,r));
     float gain=w*(1.+.36*d);
     sum+=gain*a;count+=gain;v=spin*v;
   }
   return mix(sharp,sum/count,smoothstep(.56,1.86,r));
 }
 float luma(vec3 c){return dot(min(c,vec3(1.)),vec3(.299,.587,.114));}
 vec3 antialias(){
  vec3 c=texture2D(src,tc).rgb;
  vec2 r=inv*.58;
  vec3 nw=texture2D(src,tc+vec2(-r.x,r.y)).rgb;
  vec3 se=texture2D(src,tc+vec2(r.x,-r.y)).rgb;
  vec3 sw=texture2D(src,tc-r).rgb;
  vec3 ne=texture2D(src,tc+r).rgb;
  float a=luma(nw),b=luma(se),d=luma(ne),e=luma(sw),j=luma(c);
  float lo=min(min(a,b),min(d,e)),hi=max(max(a,b),max(d,e));
  if(max(hi,j)-min(lo,j)<.06)return c;
  vec2 dir=vec2(e+b-a-d,a+e-d-b);
  dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+.022),-4.,4.)*inv;
  vec3 mid=.5*(texture2D(src,tc+dir*.18).rgb+texture2D(src,tc-dir*.18).rgb);
  return mix(c,mid,.68);
 }
 void main(){
  vec3 raw=antialias();
  vec3 local=texture2D(m0,tc).rgb;
  vec3 glow=local*.064+texture2D(m1,tc).rgb*.073+texture2D(m2,tc).rgb*.119+
  texture2D(m3,tc).rgb*.153+texture2D(m4,tc).rgb*.201+texture2D(m5,tc).rgb*.234;
  float z=lens.z/(lens.w-texture2D(zbuf,tc).r);
  raw=bokeh(raw,z);
  float nearField=1.-smoothstep(35.,168.,z);
  float occlusion=contact(tc,z);
  float energy=max(raw.r,max(raw.g,raw.b));
  float lit=smoothstep(.075,.66,energy);
  float bright=max(glow.r,max(glow.g,glow.b));
  // A diffuse wall is not a lamp. Keep the optical halo of a sign and
  // reject low-energy spill, which used to turn the whole pane milky.
  float emit=smoothstep(.078,.513,bright);
  float bloomWeight=mix(.184,.754,emit);
  vec3 indirect=glow*mix(.233+.241*emit,bloomWeight,nearField)*(1.-.787*sunWeight);
  float visibility=mix(pow(occlusion,1.26),1.,smoothstep(.34,1.48,energy));
  // Limit detail recovery to a fraction of the local signal. No outlines
  // around the tower or over the dark side of a bright window frame.
  vec3 bound=raw*.084;
  vec3 detail=clamp((raw-local)*.196,-bound,bound);
  raw+=detail*(1.-smoothstep(.0,.018,rack.y));
  vec3 c=raw*visibility+indirect*(.32+.68*visibility);
  vec3 shadows=vec3(.72,.836,.91);
  vec3 daylight=mix(shadows,vec3(1.07,1.,1.06),smoothstep(.029,.43,energy));
  c*=mix(vec3(1.),daylight,nearField);
  c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.045+.093*nearField);
  c+=vec3(.0022,.0035,.0068)*nearField*(1.-lit);
  vec2 p=tc-.5;
  c*=exposure*(1.073-.759*dot(p,p));
  c=max(c-.004-vec3(.0045*nearField),vec3(.00020));
  c=(c*(1.03+.45*c))/(1.+.82*c+.45*c*c);
  c=pow(c,vec3(.463+.029*nearField));
  c+=vec3(.000,.002,.013);
  if(grade>.5){
    float l=dot(c,vec3(.2126,.7152,.0722));
    if(grade<1.5){
     vec3 lo=mix(vec3(.012,.022,.066),vec3(.11,.49,.56),smoothstep(.036,.51,l));
     c=mix(c,mix(lo,vec3(1.,.74,.41),smoothstep(.44,.9,l)),.37);
     c=smoothstep(-.045,.954,c);
    }else if(grade<2.5){
     c=mix(c,mix(vec3(.085,.013,.092),vec3(1.12,.77,.68),l),.27);
     c*=vec3(1.04,.94,1.);
    }else c=vec3(.95,1.,1.07)*pow(vec3(l),vec3(1.12));
   }
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  gl_FragColor=vec4(mix(c+grain*.012,vec3(1.),flash),1.);
 }`);
 function setSize(w,h,msaa=0){
  if(hdr.samples!==msaa)hdr.dispose();hdr.samples=msaa;hdr.setSize(w,h);depth.size(w,h);daylight?.resize(w,h);
  for(let rt of chain){w=Math.max(1,w>>1);h=Math.max(1,h>>1);rt.setSize(w,h)}
 }
 let enable=true;
 function draw(scene,camera,flash=0){
  renderer.setRenderTarget(hdr);renderer.render(scene,camera);
  depth.draw(renderer,quad,camera,cam,enable);
  const sceneLight=daylight?.apply(renderer,scene,camera,hdr,quad,cam)??hdr;
  let prev=sceneLight;quad.material=blur;
  for (const rt of chain){
    uniforms.src.value=prev.texture;uniforms.inv.value.set(1/prev.width,1/prev.height);
    renderer.setRenderTarget(rt);renderer.render(quad,cam);prev=rt;
  }
  uniforms.src.value=sceneLight.texture;uniforms.inv.value.set(1/hdr.width,1/hdr.height);uniforms.flash.value=flash;
  const rack=camera.userData?.rack;
  uniforms.rack.value.set(rack?.[0]||0,rack?.[1]||0);
  uniforms.exposure.value=rack?.[2]??1;
  quad.material=finish;renderer.setRenderTarget(null);renderer.render(quad,cam);
 }
 return {setSize,draw,meter,grade(v){uniforms.grade.value=v},quality(v){enable=v}}
}
