import * as T from 'three';
import {windStudy} from './wind/edition.js';
import {Draw} from './mesh.js';
import {pools} from './meadows.js';
import {shelfSurvey,seaSurface} from './tide.js';
import {bankHeight} from './reserve.js';
import {receivers} from './water-visibility.js';
import {gauge} from './layout.js';
import {atmosphere} from './light.js';
import {outerShadow} from './horizon.js';
import {surfaceLib} from './surface.js';
const vertex=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 wp;
varying vec4 hit;
varying vec4 skyPos;
uniform mat4 waterVP,skyVP;
void main(){
 wp=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
 hit=waterVP*vec4(position,1.);
 vec3 R=reflect(position-cameraPosition,vec3(0.,1.,0.));
 skyPos=skyVP*vec4(R,0.);
 #include <logdepthbuf_vertex>
}
`;
const fragment=atmosphere+outerShadow+surfaceLib+`
#include <logdepthbuf_pars_fragment>
varying vec3 wp;
varying vec4 hit;
varying vec4 skyPos;
uniform sampler2D bankImage,airImage,oxbow,skyProbe;
uniform vec2 sampleSize;
uniform float showBanks;
uniform vec4 traffic;
uniform float engines;
uniform vec4 skiffJet;
uniform vec4 skiffRings[12];
${seaSurface}
vec4 readRef(vec2 u){
 float border=smoothstep(.002,.022,min(min(u.x,u.y),min(1.-u.x,1.-u.y)));
 return texture2D(bankImage,clamp(u,vec2(.005),vec2(.995)))*(border*showBanks);
}
float waves(vec2 p){
 float q=wavePhase;
 mat2 m=mat2(.986,-.167,.167,.986);
 vec2 v=p*m;
 float w=sin(p.x*.252+p.y*.37+sin(.53*p.y+.1*p.x+q*.11)+q*.479);
 float main=riverNoise(v*vec2(.69,1.854)+vec2(.171*q,.528*q));
 float second=riverNoise(p*vec2(1.671,4.297)+vec2(-q*.43,q*.61+main));
 float small=stonenoise((v+vec2(.117*q,second-.1278*q))*vec2(4.1,16.6));
 return .087*w+main*.483+.344*second+.161*small;
}
void main(){
 #include <logdepthbuf_fragment>
 vec3 V=normalize(cameraPosition-wp);
 vec3 R=reflect(-V,vec3(.0,1.,.0));
 vec2 u=(hit.xy/hit.w)*.5+.5;
 vec2 s=(skyPos.xy/skyPos.w)*.5+.5;
 float d=length(wp-cameraPosition);
 float a=smoothstep(30.,630.,d);
 vec2 pp=mix(wp.xz,wp.xz*.22,a*.783);
 float slope=(.226+.193*halfDay+rain*1.034+.054*wind)*mix(1.,.426,a);
 float dd=min(.197,.018+.00062*d);
 float wave=waves(pp);
 vec2 jet=wp.xz-traffic.xy;
 float tail=-dot(jet,traffic.zw),side=abs(dot(jet,vec2(-traffic.w,traffic.z)));
 float foam=.0;
 if(engines>.001&&tail<48.&&tail>-6.&&side<20.){
    float y=tail+6.;
    float cone=side-1.496-.264*y;
    float a=wave*1.89-.747;
    float train=.603+.39*sin(5.76*cone+sin(tail*2.1+wavePhase*2.9)+wave*4.83);
    float edge=exp(-sq((cone+a)/(.708+.088*y)))*train;
    float aft=s01(7.,10.,tail)*exp(-sq((side-1.27)/(.96+y*.099)))*s01(.317,.713,wave);
    foam=clamp((edge+aft)*engines*s01(0.,3.6,y)*s01(48.,11.,tail),0.,1.);
 }
 vec2 grad=vec2(waves(pp+vec2(dd,0.))-wave,waves(pp+vec2(0.,dd))-wave);
 if(skiffJet.w>.5&&dot(skiffJet.xy-wp.xz,skiffJet.xy-wp.xz)<504.){
    // The wake and blade eddies stay behind as the boat turns. Warp
    // the reflected image, then catch a trace of light on the crest.
    float ripples=0.;
    for(int i=0;i<12;i++){
       vec4 e=skiffRings[i];
       if(e.w==0.)continue;
       float age=e.z,blade=step(0.,e.w);
       float radius=mix(.312,.091,blade)+age*mix(.718,.551,blade);
       vec2 offset=wp.xz-e.xy;
       float r=length(offset)-radius+(wave-.517)*(.129+.046*age);
       float a=r/(.131+.072*age);
       float ridge=exp(-a*a)*(1.-.849*cos(19.6*r-1.714*age+2.438*wave));
       float amplitude=abs(e.w)*(1.-s01(.21,3.26,age));
       ripples+=ridge*amplitude;
       grad+=.022*vec2(offset.x,-offset.y)*ridge*amplitude/(radius+.155);
    }
    float breakup=s01(.417,.831,wave+.137*sin(27.*wp.x+18.82*wp.z+wavePhase*1.733));
    foam+=min(.32,ripples*.151)*(.18+.82*breakup);
    grad+=.019*ripples*vec2(wave-.394,.589-wave);
 }
 vec2 q=(vec2(.026,.103)*grad+vec2(.002,.023)*(wave-.456))*slope;
 q+=foam*vec2(.021,.066)*(wave-.346);
 q*=.663+.486*smoothstep(2.,64.,d);
 u+=q;
 float nearR=exp(-d*.05);
 vec2 bl=vec2(.000418,.00523)*(1.+rain*.57)*(1.+a*.377);
 vec4 ref=readRef(u)*.256;
 for(int i=0;i<4;i++){
    float t=float(i)+1.;
    vec2 b=vec2(bl.x*sin(t*3.135+wave*3.94),t*bl.y);
    ref+=(readRef(u+b)+readRef(u-b))*.093;
 }
 float fall=s01(.742,.0,abs(V.y));
 vec3 eye=texture2D(airImage,clamp(s+q*.86,.0,1.)).rgb;
 float edge=s01(.0,.146,min(min(s.x,1.-s.x),min(s.y,1.-s.y)))*step(.0,skyPos.w);
 vec3 skyCap=textureLod(skyProbe,.5+.495*R.xz/(1.+max(R.y,.0))+q*.332,.74).rgb;
 vec3 sky=mix(skyCap,eye,edge);
 vec3 n=normalize(vec3(grad.x*1.61,1.,grad.y*1.442));
 float f0=pow(sat(1.-dot(V,vec3(0.,1.,0.))),4.);
 float spec=pow(sat(dot(reflect(-V,n),sunDir)),472.);
 vec3 base=mix(vec3(.013,.085,.102),vec3(.003,.021,.048),f0)*(.155+.845*halfDay);
 // Bathymetry of the oxbow comes from the same terrain the player walks on.
 vec2 pond=(wp.xz+vec2(461.,228.))/512.+.5;
 if(max(abs(pond.x-.5),abs(pond.y-.5))<.5){
    float reach=texture2D(oxbow,pond).r;
    float shallow=s01(.033,.903,reach+.103*wave);
    vec3 spring=mix(vec3(.009,.113,.127),vec3(.063,.286,.214),shallow);
    base=mix(base,spring*mix(.093,1.,halfDay),s01(.001,.114,reach)*(1.-f0));
    base+=vec3(.231,.172,.077)*s01(.67,.94,reach)*(.155+.845*halfDay)*(1.-f0);
 }
 vec3 reflection=mix(sky*.447,ref.rgb,sat(ref.a));
 reflection+=sunlight*spec*(.79+1.68*wave);
 reflection*=1.+.41*lamps*(1.-halfDay)*s01(.02,.424,max(ref.r,max(ref.g,ref.b)));
 vec3 water=mix(base,reflection,clamp(.143+.758*f0+.16*s01(.638,.0,V.y),.0,.926));
 water+=skyDiffuse(R)*.038*(.43+wave);
 water=mix(water,vec3(.758,.906,.931)*(.067+.71*halfDay),.767*foam);
 if(skiffJet.w>.5){
    vec2 b=wp.xz-skiffJet.xy;
    vec2 ax=vec2(sin(skiffJet.z),cos(skiffJet.z));
    float keel=dot(b,ax);
    float side=abs(dot(b,vec2(ax.y,-ax.x)));
    float gap=max(side-.693+.077*keel*keel,abs(keel)-2.117)+.045*wave;
    water*=.323+.677*s01(-.076,.382,gap);
 }
 water*=.954+.117*wave;
 water=mix(water,skyDiffuse(R)*.646,1.-exp(-d*(.000082+rain*.00052)));
 // Water and land approach the same aerial perspective. A separate
 // extinction curve used to draw a dark stripe right out to the far clip.
 if(wp.z<-3030.){
    float delta=s01(-3030.,-3730.,wp.z)*s01(10127.,5433.,abs(wp.x+1900.));
    if(delta>.002){
      vec3 sea=gulf(V,sky,ref,grad,d,wave);
      water=mix(water,sea,delta);
    }
 }
 #ifdef LINN_REACH
 float estuary=s01(-2150.,-2460.,wp.z)*s01(-4040.,-3471.,wp.z)*s01(-2100.,-1490.,wp.x)*s01(190.,-307.,wp.x);
 if(estuary>0.001){
    vec2 hm=(wp.xz-vec2(-2672.,-3800.))*(1./4570.)+vec2(.453,.53);
    vec2 du=vec2(.001027,0.);
    float depth=texture2D(shelf,hm).g;
    float avg=(texture2D(shelf,hm+du).g+texture2D(shelf,hm-du).g+
        texture2D(shelf,hm+du.yx).g+texture2D(shelf,hm-du.yx).g)*.25;
    float bed=(.398*depth+.602*avg)*20.-18.;
    float ripple=riverNoise(wp.xz*vec2(.041,.014)+q*.166);
    float shoal=s01(-7.3,.3,bed+2.6*(ripple-.52));
    vec3 mineral=mix(vec3(.061,.237,.288),vec3(.421,.601,.609),shoal*.647+ripple*.303);
    float mud=riverNoise(wp.xz*vec2(.474,.133));
    mineral*=.826+.336*mud;
    vec3 pale=mix(mineral*(.031+.52*halfDay+.284*max(0.,ray.y)),reflection,.238+.54*f0);
    water=mix(water,pale,estuary*(.47+.496*shoal));
 }
 water*=.524+.476*skyShade(wp.xz);
 #endif
 vec3 vapour=aerial(water,-V,d,.5*cameraPosition.y);
 water=mix(water,vapour,smoothstep(1110.,5800.,d));
 gl_FragColor=vec4(water,1.);
}
`;
import {reachStudy} from './wind/edition.js';
export function water(o){
 const {scene,engine,io,camera,sky}=o;
 const buffer=new T.WebGLRenderTarget(8,8,{type:T.HalfFloatType,depthBuffer:true});
 const reflected=new T.PerspectiveCamera();
 const matrix=new T.Matrix4();
 const g=new Draw('Linn · river'),waterView=receivers();
 const sheet=(points,col)=>{waterView.add(points);g.polygon(points,col)};
 for(let i=1;i<gauge.length;i++){
    const [z,l,r]=gauge[i-1],[b,L,R]=gauge[i];
    if(windStudy&&z>=7419)continue;
    // Far from the quays the sloped meadow crosses the water plane.
    // Continue the river sheet under the bank to avoid holes in that seam.
    const a=z< -374||z>=1827?236:0;
    sheet([[l-a,0,-z],[r+a,0,-z],[R+a,0,-b],[L-a,0,-b]],0xffffff)
 }
 // Continue the same sheet of water under the shallow lakes. Land
 // between them occludes it, tributaries can meet without a colour seam.
 for(let {x,z,limit:r} of [...pools,{x:-461,z:-228,limit:248}]){
    const S=43+Math.ceil(r/15);
    for(let i=0;i<S;i++){
       const A=z+r*(1-2*i/S),B=z+r*(1-2*(i+1)/S);
       sheet([[x-r,0,A],[x+r,0,A],[x+r,0,B],[x-r,0,B]],0xffffff)
    }
 }
 // A 64 KiB sampler, computed once. No terrain queries on the GPU.
 if(reachStudy)sheet([[-1630,0,-2151],[266,0,-2151],[266,0,-2921],[-1630,0,-2921]],0xffffff);
 for(let z=-2920;z>(windStudy?-12300:-9670);z-=294){
    sheet([[-15000,0,z],[9360,0,z],[9360,0,z-294],[-15000,0,z-294]],0xffffff)
 }
 const depth=new Uint8Array(256*256);
 for(let j=0;j<256;j++)for(let i=0;i<256;i++){
    const h=bankHeight(2*i-716,2*j-483);
    depth[j*256+i]=Math.round(255*Math.max(.0,Math.min(1.,1.+h/3.25)))
 }
 const oxbow=new T.DataTexture(depth,256,256,T.RedFormat);
 oxbow.minFilter=oxbow.magFilter=T.LinearFilter;oxbow.needsUpdate=true;
 const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,uniforms:{...io,
      shelf:{value:shelfSurvey(o)},petrel:{value:new T.Vector4()},engines:{value:0},skiffJet:{value:new T.Vector4()},skiffRings:{value:Array.from({length:12},()=>new T.Vector4(0,0,0,0))},traffic:{value:new T.Vector4()},oxbow:{value:oxbow},skyVP:{value:sky.saved},waterVP:{value:matrix},bankImage:{value:buffer.texture},airImage:{value:sky.surface.texture},
      showBanks:{value:1},sampleSize:{value:new T.Vector2(1,1)}
 }});
 const surface=new T.Mesh(g.geometry(),mat);
 surface.name='Linn · reflections';
 surface.renderOrder=15;
 scene.add(surface);
 let last=-1,lastMinute=-Infinity;
 const up=new T.Vector3(0,1,0),v=new T.Vector3(),r=new T.Vector3();
 function mirror(q,t,quality,w,h,sphere=false){
    const hi=quality>=2,c=camera.position;
    camera.getWorldDirection(v);const view=1.22*Math.sin(camera.fov*.008727);
    const show=!o.sealed&&v.y<view&&c.y<590&&(sphere||v.z<.41||c.z<4.53||c.y<4.1);
    mat.uniforms.showBanks.value=show?waterView.strength(camera,sphere):0;
    if(!mat.uniforms.showBanks.value)return;
    const f=hi?.857:quality===1?.53:.341;
    const W=Math.round(w*f),H=Math.round(h*f);
    // Re-use a reflection only while the projected footprint still overlaps.
    // A walk can pause or skip directly from golden hour to the night.
    // A matching footprint alone would reflect the previous sky and buildings.
    if(!hi&&Math.abs(q.t-lastMinute)<2&&t-last>=0&&t-last<(quality===0?.131:.079)&&buffer.width===W&&buffer.height===H
      &&Math.abs(reflected.rotation.y-camera.rotation.y)<.046
      &&Math.abs(reflected.rotation.x+camera.rotation.x)<.044
      &&Math.abs(reflected.position.x-c.x)+Math.abs(reflected.position.z-c.z)<.74
      &&Math.abs(reflected.position.y+c.y)<.37)return;
    last=t;lastMinute=q.t;buffer.setSize(W,H);mat.uniforms.sampleSize.value.set(1/W,1/H);
    reflected.copy(camera,true);reflected._reversedDepth=camera.reversedDepth;
    reflected.position.y=-c.y;
    reflected.rotation.set(-camera.rotation.x,camera.rotation.y,-camera.rotation.z,'YXZ');
    reflected.projectionMatrix.elements[9]*=-1;
    // Extra field of view keeps the perturbed UV and the blur kernel
    // inside the mirrored frame all the way to the edge of the ocean.
    const guard=sphere?.866:1.-.128*Math.min(1,Math.max(0,(-c.z-2270)/815));
    if(guard<1)for(let k of [0,5,8,9])reflected.projectionMatrix.elements[k]*=guard;
    reflected.projectionMatrixInverse.copy(reflected.projectionMatrix).invert();
    reflected.updateMatrixWorld(true);
    reflected.layers.set(2);
    matrix.multiplyMatrices(reflected.projectionMatrix,reflected.matrixWorldInverse);
    engine.setRenderTarget(buffer);
    const old=engine.shadowMap.needsUpdate;
    engine.shadowMap.needsUpdate=false;
    engine.setClearColor(0,0);
    if(o.views)o.views.paint(reflected);else engine.render(scene,reflected);
    engine.setClearColor(0,1);
    engine.shadowMap.needsUpdate=old
 }
 o.mirror=mirror;
 return {surface,reflected,buffer}
}

