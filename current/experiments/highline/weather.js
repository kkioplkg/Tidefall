import * as T from 'three';
import {rng} from './kit.js';
import {sea} from './plan.js';
import {sunUniforms} from '../../src/solar.js';

// One small, deterministic 3D tile. Two uncorrelated bands and four octaves.
// All large weather features and cuts through the clouds use world metres.
export function weatherNoise(size=80){
 const at=rng(834212),tiles=[];
 let voxels=size**3;
 const data=new Uint8Array(voxels*2);
 function field(n){
   const values=Float32Array.from({length:n**3},()=>at());
   const coords=[];
   for(let i=0;i<size;i++){
     const k=n*i/size,b=Math.floor(k),q=k-b;
     coords.push([b,(b+1)%n,q*q*(3-2*q)])
   }
   const f=new Float32Array(voxels);
   let j=0;
   for(const [z,Z,r] of coords)for(const [y,Y,g] of coords){
      const i=(z*n+y)*n,a=(z*n+Y)*n,b=(Z*n+y)*n,c=(Z*n+Y)*n;
      for(const [x,X,t] of coords){
        const A=values[i+x]*(1-t)+values[i+X]*t,B=values[a+x]*(1-t)+values[a+X]*t;
        const C=values[b+x]*(1-t)+values[b+X]*t,D=values[c+x]*(1-t)+values[c+X]*t;
        f[j++]=((1-g)*A+g*B)*(1-r)+((1-g)*C+g*D)*r
      }
   }
   return f
 }
 for(const n of [5,9,18,31,40])tiles.push(field(n));
 const [a,b,c,d,e]=tiles;
 for(let i=0;i<voxels;i++){
    data[i*2]=Math.round(255*(a[i]*.511+b[i]*.272+c[i]*.138+d[i]*.079));
    data[i*2+1]=Math.round(255*(c[i]*.471+d[i]*.35+e[i]*.179));
 }
 return data
}
const common=`
 uniform sampler2D zbuf;
 uniform mat4 worldFromEye;
 uniform vec4 lens;
 uniform float verticalShift;
 float depthOf(vec2 v){return lens.z/max(lens.w-textureLod(zbuf,v,0.).r,.000001);}
 vec3 eyeRay(vec2 v){return mat3(worldFromEye)*vec3((2.*v-1.+vec2(.0,verticalShift))*lens.xy,-1.);}
`;
export const cumulus=common+sunUniforms+`
 uniform highp sampler3D vapor;
 uniform float tideTime;
 uniform vec4 weatherLayer; // xz centre, floor, crest
 uniform vec2 resolution;
 uniform float segments;
 vec2 gas(vec3 uv){return textureLod(vapor,uv,0.).rg;}
 float column(vec3 P,float rough){
   vec3 v=P-vec3(weatherLayer.x,weatherLayer.z,weatherLayer.y);
   float h=v.y/(weatherLayer.w-weatherLayer.z);
   // The main condensation shelf passes through North Quay. There is a
   // ragged break to the south where warm river air clears the line of sight.
   vec2 wind=vec2(.47,.083)*tideTime+vec2(13.*sin(.023*tideTime),4.);
   vec3 q=v-vec3(wind.x,1.8*sin(.041*tideTime),wind.y);
   vec2 a=gas(q*vec3(.00147,.00144,.00171)+vec3(.49,.02,.551));
   vec2 b=gas(q*vec3(.000592,.000505,.000518)+vec3(.83,.33,.19));
   vec2 ridge=(v.xz+vec2(10.,-13.)+vec2(16.,38.)*(b-.5)+vec2(29.,16.)*(a-.5))/vec2(249.,101.);
   float saddle=1.-smoothstep(.38,1.7,length(ridge));
   float southRiver=(1.-smoothstep(.3,1.,abs(v.x-.382*v.z+38.)/205.))*smoothstep(51.,173.,v.z)*(1.-smoothstep(345.,755.,v.z));
   float offshore=smoothstep(317.,850.,length(v.xz));
   // The centreline is surveyed. Away from it the lifting air pools up
   // differently against the west hills and the eastern sound.
   float outer=smoothstep(36.,246.,length(v.xz));
   float sound=smoothstep(57.,380.,v.x)*smoothstep(-8.,499.,-v.z);
   float uplift=(outer*.817+.121)*(b.y-.46)+(outer*.561+.24)*(a.x-.48);
   float eddy=1.-smoothstep(44.,112.,length(v.xz));
   float crest=clamp(1.071+uplift,.541+.436*eddy,1.717-.45*eddy);
   float floorY=clamp((.41*outer+.141)*(b.x-.514)+.17*(a.y-.523)+.079*uplift,-.226,.315);
   h=(h-floorY)/(crest-floorY);
   float cap=smoothstep(.026,.189,h)*(1.-smoothstep(.656,1.039,h));
   float swell=1.36*(a.x-.5)+.77*(b.x-.5)+.37*(a.y-.5)+.22*(b.y-.5);
   float volume=swell+mix(-.198,.049,offshore);
   volume=max(volume,.282*saddle-.18+.868*swell+.049*saddle*saddle);
   volume+=.033*saddle-.644*southRiver-.377*sound;
   volume-=.31*max(0.,h-.35)+.492*(1.-cap);
   volume+=.231*(1.-smoothstep(21.,66.,length(v.xz)));
   if(rough>.5 && volume>-.11){
     vec3 t=q*.00618+vec3(.71,0.,-.14);
     t.xz+=vec2(tideTime*.00065,tideTime*.00024);
     vec2 detail=gas(t);
     volume+=.344*(detail.x-.505)+.126*(detail.y-.5);
   }
   // The tower deflects moist air upwards. Local condensation keeps the
   // sheet unbroken along the spine as larger fronts pass over the port.
   float capY=89.+(a.y-.51)*18.+(b.x-.44)*12.+2.6*sin(q.x*.137+q.z*.051);
   float plume=.224-.49*smoothstep(capY-16.,capY+2.,v.y)
                     -.451*(1.-smoothstep(12.,48.,v.y));
   volume=mix(volume,max(volume,plume),eddy);
   // The updraft from the sweep of the hill opens a break in the western
   // edge. The inner sixty metres of the tower envelope stay continuous.
   float westerly=smoothstep(61.,118.,-v.x)*(1.-smoothstep(222.,401.,-v.x));
   float margin=abs(v.z+.322*v.x+9.*sin(q.x*.049)+31.*(a.y-.519));
   volume-=westerly*(1.-smoothstep(19.,91.,margin))*(.442+.179*cap);
   return smoothstep(-.108,.219,volume)*smoothstep(-.039,.052,h)*(1.-smoothstep(.968,1.024,h));
 }
 void main(){
   vec3 eye=worldFromEye[3].xyz;
   vec3 r=eyeRay(tc);
   float range=length(r);
   vec3 dir=r/range;
   float far=min(depthOf(tc)*range,3270.);
   float slope=abs(dir.y)>.00002?dir.y:dir.y<0.?-.00002:.00002;
   float low=(weatherLayer.z-29.-eye.y)/slope,high=(weatherLayer.w+82.-eye.y)/slope;
   float start=max(min(low,high),0.),end=min(max(low,high),far);
   if(end<=start||start>3080.){gl_FragColor=vec4(0.);return;}
   float span=end-start;
   float coarse=clamp((span-231.)/650.,0.,1.);
   float rate=clamp(ceil(span/5.4),10.,segments+coarse*13.);
   float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec3 S=normalize(sunPosition);
   float alignment=max(0.,dot(dir,S));
   float g=.48+pow(alignment,9.)*.27+pow(alignment,63.)*.87;
   float warm=lightBand.x+lightBand.z;
   float blue=1.-dot(lightBand,vec4(1.));
   vec3 lower=vec3(.113,.158,.254)*lightBand.y+vec3(.126,.119,.189)*lightBand.x+vec3(.126,.073,.142)*lightBand.z+vec3(.016,.017,.05)*blue+vec3(.0045,.007,.021)*lightBand.w;
   vec3 upper=vec3(.56,.752,1.04)*lightBand.y+vec3(.51,.439,.497)*lightBand.x+vec3(.372,.225,.292)*lightBand.z+vec3(.079,.093,.183)*blue+vec3(.018,.033,.074)*lightBand.w;
   vec3 light=vec3(1.132,1.143,1.06)*lightBand.y+vec3(1.6,1.022,.649)*lightBand.x+vec3(2.28,.988,.409)*lightBand.z+vec3(.261,.134,.12)*blue+vec3(.041,.057,.139)*lightBand.w;
   vec3 farLight=vec3(.591,.767,.972)*lightBand.y+vec3(.717,.621,.61)*lightBand.x+vec3(.618,.313,.273)*lightBand.z+vec3(.084,.063,.135)*blue+vec3(.016,.028,.073)*lightBand.w;
   S.y=max(.136,S.y);S=normalize(S);
   vec3 radiance=vec3(0.);
   float transmit=1.;
   float last=0.;
   for(int i=0;i<96;i++){
     if(float(i)>=rate||transmit<.012)break;
     float t=(float(i)+1.)/rate;
     float next=span*t*mix(1.,.28+.72*t,coarse),dt=next-last;
     float distanceFromEye=start+last+dt*(.306+.388*jitter);last=next;
     vec3 p=eye+dir*distanceFromEye;
     float density=column(p,1.);
     density*=.151+.849*smoothstep(3.,31.,distanceFromEye);
     if(density<.002)continue;
     float h=clamp((p.y-weatherLayer.z)/(weatherLayer.w-weatherLayer.z),0.,1.);
     float a=1.-exp(-.055*density*min(27.,dt));
     float shadow=column(p+S*15.,0.)*.74+column(p+S*38.,0.)*1.19+column(p+S*77.,0.)*1.01;
     float lit=.054+.946*exp(-1.43*shadow);
     // Cast the tower's high shadow in the cloud as well.
     vec2 offset=weatherLayer.xy-p.xz;
     float distanceToAxis=max(0.,dot(offset,S.xz)/max(.001,dot(S.xz,S.xz)));
     float penumbra=length(offset-distanceToAxis*S.xz);
     lit*=1.-.78*(1.-smoothstep(19.,38.+.039*distanceToAxis,penumbra))*
       (1.-smoothstep(710.,802.,p.y+distanceToAxis*S.y));
     float haze=smoothstep(53.,2831.,distanceFromEye);
     vec3 fill=mix(lower*.815,upper,smoothstep(.14,1.,h)*.629+lit*.301)*(.75+.349*(1.-density));
     float silver=.55+.66*max(0.,1.-density)+.38*h;
     vec3 color=fill+light*lit*silver*g;
     color=mix(color,farLight,haze*.847);
     radiance+=transmit*a*color;
     transmit*=1.-a;
   }
   float lampHeight=smoothstep(26.,413.,eye.y);
   float fade=1.-smoothstep(mix(672.,1810.,lampHeight),mix(1400.,3040.,lampHeight),start);
   fade*=1.-(1.-lampHeight)*smoothstep(612.,974.,start)*smoothstep(-.063,.193,dir.x)*smoothstep(.41,.83,-dir.z)*.908;
   gl_FragColor=vec4(radiance,1.-transmit)*fade;
 }`;
// Joint depth upsample prevents low-resolution cloud mist bleeding onto
// nearby handrails and façades. The full scene remains at native resolution.
const resolve=common+`
 uniform sampler2D sheet;uniform vec2 resolution;
 void gather(inout vec4 sum,inout float count,vec2 pixel,float w,float depth){
   vec2 v=(pixel+.5)/resolution;
   float delta=abs(depth-depthOf(v));
   w=(w+.001)*exp2(-min(30.,delta/(.35+depth*.018)));
   sum+=textureLod(sheet,v,0.)*w;count+=w;
 }
 void main(){
   vec3 now=textureLod(src,tc,0.).rgb;
   float depth=depthOf(tc);
   vec3 ray=eyeRay(tc);
   float y=worldFromEye[3].y,yEnd=y+ray.y*depth;
   if(max(y,yEnd)<382.||min(y,yEnd)>604.){gl_FragColor=vec4(now,1.);return;}
   vec2 grid=tc*resolution-.5,f=fract(grid),u=floor(grid);float n=0.;
   vec4 result=vec4(0.);
   gather(result,n,u,(1.-f.x)*(1.-f.y),depth);
   gather(result,n,u+vec2(1.,0.),f.x*(1.-f.y),depth);
   gather(result,n,u+vec2(0.,1.),(1.-f.x)*f.y,depth);
   gather(result,n,u+vec2(1.),f.x*f.y,depth);
   result/=max(.0000001,n);
   gl_FragColor=vec4(result.rgb+now*(1.-result.a),1.);
 }`;
export function weather(uniforms,make,clock){
 const tex=new T.Data3DTexture(weatherNoise(),80,80,80);
 tex.format=T.RGFormat;tex.type=T.UnsignedByteType;tex.minFilter=tex.magFilter=T.LinearFilter;
 tex.wrapS=tex.wrapT=tex.wrapR=T.RepeatWrapping;tex.unpackAlignment=1;tex.needsUpdate=true;
 const rt=()=>new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:T.HalfFloatType});
 const layer=rt(),color=rt();
 Object.assign(uniforms,{resolution:{value:new T.Vector2()},segments:{value:40},vapor:{value:tex},
   weatherLayer:{value:new T.Vector4(...sea.base,sea.bottom,sea.top)},tideTime:clock,sheet:{value:layer.texture}});
 const a=make(cumulus),b=make(resolve);
 return {resize(w,h){
    const s=w>2470?.431:w>1710?.495:.566;
    layer.setSize(Math.ceil(w*s),Math.ceil(h*s));color.setSize(w,h);
    uniforms.resolution.value.set(layer.width,layer.height)
 },apply(renderer,scene,camera,base,quad,cam){
    if(!scene.userData.highline||scene.userData.clearAir)return base;
    uniforms.segments.value=scene.userData.fineClouds||46;
    quad.material=a;renderer.setRenderTarget(layer);renderer.render(quad,cam);
    uniforms.src.value=base.texture;
    quad.material=b;renderer.setRenderTarget(color);renderer.render(quad,cam);
    return color
 }}
}
