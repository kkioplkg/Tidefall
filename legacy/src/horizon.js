// Contact light pass on the depth of the real, visible scene.
// Sample view-space surfaces in metres. The moments (depth, AO) guide an
// edge-aware resolve so window signs do not leak dark silhouettes into the sky.
import * as T from 'three';
export function horizon(hdr, uniforms, make){
 const tex=new T.DepthTexture(4,4,T.UnsignedIntType);
 tex.format=T.DepthFormat;tex.minFilter=tex.magFilter=T.NearestFilter;
 hdr.depthTexture=tex;
 const visibility=new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 Object.assign(uniforms,{zbuf:{value:tex},verticalShift:{value:0},lens:{value:new T.Vector4()},occMap:{value:visibility.texture},aoSize:{value:new T.Vector2()},aoGain:{value:1}});
 const pass=make(`
 uniform sampler2D zbuf;
 uniform vec4 lens;
 uniform float verticalShift;
 float depth(vec2 a){return lens.z/(lens.w-textureLod(zbuf,a,0.).r);}
 vec3 point(vec2 a){return vec3((a*2.-1.+vec2(0.,verticalShift))*lens.xy,-1.)*depth(a);}
 vec3 shortest(vec3 a,vec3 b){return abs(a.z)<abs(b.z)?a:b;}
 void main(){
   vec2 centre=(floor(tc/inv)+.5)*inv;
   vec3 p=point(centre);float dist=-p.z;
   if(dist>132.){gl_FragColor=vec4(1.,min(dist,3200.),0.,1.);return;}
   vec3 dx=shortest(point(centre+vec2(inv.x,0.))-p,p-point(centre-vec2(inv.x,0.)));
   vec3 dy=shortest(point(centre+vec2(0.,inv.y))-p,p-point(centre-vec2(0.,inv.y)));
   vec3 n=normalize(cross(dx,dy));
   float mpp=dist*2.*inv.y*lens.y;
   float reach=clamp(.59+dist*.04,mpp*4.,mpp*53.);
   float bias=max(.004,min(.027,mpp*.32));
   float phase=fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));
   float a=phase*6.2831853;
   vec2 v=vec2(cos(a),sin(a));
   const mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
   float sum=0.;
   for(int j=0;j<14;j++){
    float u=(float(j)+.63+phase*.37)/14.;
    vec2 offset=floor(.5+v*max(1.37,(.8*u*u+.20*u)*reach/mpp));
    vec3 d=point(centre+offset*inv)-p;
    float rr=dot(d,d);
    float projection=max(0.,dot(d,n)-bias)*inversesqrt(max(rr,.000001));
    sum+=max(0.,projection-.059)*(1.-smoothstep(.033,1.58,rr/(reach*reach)));
    v=spin*v;
   }
   float occ=exp2(-sum*.47);
   gl_FragColor=vec4(mix(occ,1.,smoothstep(62.,132.,dist)),dist,0.,1.);
 }`);
 return {
  size(w,h){let x=Math.ceil(w*.54),y=Math.ceil(h*.54);visibility.setSize(x,y);uniforms.aoSize.value.set(x,y)},
  draw(renderer,quad,camera,screenCam,enable=true){
    const {near,far}=camera;
    const tan=1/camera.projectionMatrix.elements[5];
    uniforms.verticalShift.value=camera.projectionMatrix.elements[9];
    uniforms.lens.value.set(tan*camera.aspect,tan,near*far/(far-near),far/(far-near));
    uniforms.aoGain.value=enable?1:0;
    if(!enable)return;
    uniforms.inv.value.set(1/hdr.width,1/hdr.height);
    quad.material=pass;renderer.setRenderTarget(visibility);renderer.render(quad,screenCam);
  }
 };
}
export const contact=`
 uniform sampler2D occMap;
 uniform sampler2D zbuf;
 uniform vec2 aoSize;
 uniform vec4 lens;
 uniform float aoGain;
 float contact(vec2 uv,float z){
  if(aoGain<.5||z>132.)return 1.;
  float weight=.035,light=.035;
  vec2 base=floor(uv*aoSize)+.5;
  for(int i=-1;i<=1;i++){
   for(int j=-1;j<=1;j++){
    vec2 s=base+vec2(float(i),float(j));
    vec2 vis=textureLod(occMap,s/aoSize,0.).rg;
    float dz=(vis.g-z)/(.052+.013*z);
    vec2 d=s-uv*aoSize;
    float w=exp2(-.67*dot(d,d)-dz*dz);
    light+=vis.r*w;weight+=w;
   }
  }
  return max(.24,light/weight);
 }
`;
