import * as T from 'three';
import {weatherNoise} from '../highline/weather.js';
import {atmosphere} from './light.js';
// A small tile packs trilinear FBM + two cellular distance fields.
// Cell boundaries are wrapped in every dimension, including the wind seam.
function tile(n=94){
 const raw=weatherNoise(n),data=new Uint8Array(n**3*4);
 for(let i=0;i<n**3;i++){data[i*4]=raw[2*i];data[i*4+1]=raw[2*i+1]}
 let state=0x3b47d9ab;
 const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
 for(let size of [6,11]){
    const cells=new Float32Array(((size+2)**3)*3);
    const positions=Float32Array.from({length:size**3*3},()=>.1+.8*r());
    const s=size+2,idx=(x,y,z)=>3*(x+s*(y+s*z));
    for(let i=-1;i<size+1;i++)for(let j=-1;j<size+1;j++)for(let k=-1;k<size+1;k++){
       const q=(i+size)%size+size*((j+size)%size+size*((k+size)%size));
       let u=idx(i+1,j+1,k+1);
       cells[u]=positions[3*q]+i;
       cells[u+1]=positions[3*q+1]+j;
       cells[u+2]=positions[3*q+2]+k
    }
    const near=[];
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)near.push(idx(i,j,k));
    let ptr=size===6?2:3;
    for(let z=0;z<n;z++)for(let y=0;y<n;y++){
       const a=y*size/n,b=z*size/n,base=idx(0,a|0,b|0);
       for(let x=0;x<n;x++){
          let d1=1e9,d2=1e9,t=x*size/n,o=base+3*(t|0);
          for(let j=0;j<27;j++){
             let p=near[j]+o,dx=cells[p]-t,dy=cells[p+1]-a,dz=cells[p+2]-b;
             let d=dx*dx+dy*dy+dz*dz;
             if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d
          }
          data[ptr]=Math.max(0,Math.min(255,Math.floor(255*(1-Math.sqrt(d1)*.81-Math.sqrt(d2)*.16))));
          ptr+=4
       }
    }
 }
 const texture=new T.Data3DTexture(data,n,n,n);
 texture.wrapS=texture.wrapT=texture.wrapR=T.RepeatWrapping;
 texture.minFilter=texture.magFilter=T.LinearFilter;texture.needsUpdate=true;
 return texture
}
const vert=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}
`;
const vol=atmosphere+`
uniform highp sampler3D airNoise;
uniform mat4 eyeWorld,inverseLens;
uniform float iterations;
varying vec2 vUv;
vec4 field(vec3 p){return textureLod(airNoise,p,0.);}
float puff(vec3 p,vec3 o,vec3 r){
 vec3 a=(p-o)/r;
 return 1.-sqrt(dot(a,a));
}
float spine(vec3 p){
 // Kilometres. A vertically growing convective cell, a train of lower
 // lobes in its wake, a dark base, wind shear near the tropopause.
 vec2 mid=mix(vec2(2.227,-9.8),vec2(.647,-9.77),front);
 mid+=vec2(2.01*(orient-.5)+.617*sin(timeLocal*.0103),-.69*orient);
 #ifdef LINN_MEADOW
 // On clear days the thermal is inland of the western bank. Ahead of a
 // storm it drifts back towards the city on the existing weather clock.
 mid-=vec2(8.16,6.75)*(1.-front)*s01(.749,.352,veil);
 #endif
 mid+=vec2((stormCenter-.5)*6.4,3.85*stormCenter)*shower;
 p.xz-=mid;
 float h=.835+front*.169+.133*crown;
 p.y=(p.y-.51)/h+.51;
 p.x-=.094*p.y+.0091*p.y*p.y;
 float mainColumn=puff(p,vec3(-.249,2.33,.31),vec3(1.77,2.186,1.64));
 mainColumn=max(mainColumn,puff(p,vec3(.072,3.887,-.14),vec3(1.47,1.812,1.48)));
 mainColumn=max(mainColumn,puff(p,vec3(-1.49,2.46,-.31),vec3(.947,1.665,1.41)));
 mainColumn=max(mainColumn,puff(p,vec3(1.37,2.051,.352),vec3(1.18,1.406,1.42)));
 mainColumn=max(mainColumn,puff(p,vec3(.605,4.68,-.431),vec3(1.256,1.412,1.179)));
 mainColumn=max(mainColumn,puff(p,vec3(-.993,3.37,.884),vec3(.824,1.091,.859)));
 float core=puff(p,vec3(.117,.922,.492),vec3(3.487,.98,1.921));
 core=max(core,puff(p,vec3(-2.36,1.397,.292),vec3(1.035,1.376,1.207)));
 float anvil=puff(p,vec3(.57,5.729,-.424),vec3(1.606+crown*2.667,1.086-crown*.321,1.568+crown*1.489));
 #ifdef LINN_MEADOW
 float dry=s01(.674,.371,veil)*(1.-storm);
 if(dry>.001){
    float flanks=puff(p,vec3(1.86,1.643,.276),vec3(1.341,.977,1.739));
    flanks=max(flanks,puff(p,vec3(2.847,1.454,.563),vec3(.926,.729,1.098)));
    flanks=max(flanks,puff(p,vec3(-2.117,2.612,-.122),vec3(1.393,1.548,1.172)));
    flanks=max(flanks,puff(p,vec3(-1.646,3.743,-.693),vec3(1.046,1.248,.987)));
    flanks=max(flanks,puff(p,vec3(1.816,3.362,-1.331),vec3(.88,.903,1.029)));
    flanks=max(flanks,puff(p,vec3(5.433,1.18,-1.688),vec3(1.202,.544,1.752)));
    mainColumn=max(mainColumn,flanks*.817-1.+dry);
 }
 #endif
 return max(max(core*.76,mainColumn),anvil-.38*(1.-crown)-.107);
}
float cloud(vec3 p,float lod){
 if(p.y<.32||p.y>8.67)return 0.;
 vec3 adv=vec3(.0138*timeLocal,0.,.0057*timeLocal);
 vec3 a=p-adv;
 vec4 weather=field(a*.057+vec3(.39,.227,-.048));
 vec4 dr=field(a*.203+vec3(.21,.608,.323));
 float base=.773-.301*storm+.21*weather.x+.106*dr.y;
 float nose=spine(p+vec3(weather.y-.5,weather.z-.56,weather.w-.49)*.547);
 float strong=smoothstep(-.277,.121,nose);
 float bed=1.-abs((p.y-(base+.982))*.937);
 float f=weather.x+.318*(weather.y-.492)+.191*(dr.x-.476);
 float cells=f-.801+.419*veil+.20*storm-.212*sq(1.-bed)-.22*(1.-smoothstep(.1,2.32,length(p.xz)));
 cells-=.259*(1.-s01(.21,.692,length(p.xz)))*.72;
 float lane=s01(.76,.32,p.z*-.1)*s01(.819,.361,abs(p.x)/(length(p.xz)+.044));
 cells-=lane*.267*(1.-storm);
 #ifdef LINN_MEADOW
 cells-=.065*s01(.65,.236,veil)*(1.-storm);
 #endif
 float bank=max(cells,nose*.586+.013+storm*.048);
 #ifdef LINN_MEADOW
 // The wind pulls detached turrets off the sunny side. Small, less
 // opaque filaments fray the underside of the thermal above the strait.
 float highSun=s01(.671,.319,veil)*(1.-storm)*s01(.297,.81,halfDay);
 float edge0=s01(2.129,.84,p.y);
 bank-=(.063+.187*(dr.z-.493)+.136*(dr.x-.492))*edge0*highSun;
 base+=highSun*(.31*(dr.y-.61)+.21*(weather.w-.45)+.099*(dr.w-.728));
 #endif
 float day=smoothstep(.18,.733,halfDay);
 bank-= (1.-day)*(.113+.53*strong+.061*twilight)*(1.-storm);
 float tail=.068*dr.x+.024*dr.y+.167*weather.x-.198-.128*abs(p.y-1.156);
 bank=max(bank,tail-(day+.034)*.177);
 if(bank<-.205)return 0.;
 vec4 a0=field(a*.128+vec3(.319,0.,.005)+.0167*dr.yzw);
 vec4 b=field((a+vec3(.383,1.354,.24))*.451+.0318*(dr.yzw-.5)+.021*weather.yzw);
 float volume=bank+.242*(a0.z-.508)+.221*(a0.w-.526)+.222*(a0.x-.481);
 volume+=.085*(b.z-.523)+.062*(b.x-.516)+.0931*(b.w-.543);
 if(lod>.4&&abs(volume)<.164){
    vec4 q=field(a*1.327+.037*b.xzw+vec3(.248,.849,.173));
    vec4 s=field(a*3.271+.044*q.xyz);
    volume+=.04*(q.x+q.z-1.058)+.036*(q.w-.505)+.026*(s.x-.492)+.018*(s.w-.546);
 }
 volume=min(volume,(p.y-base-.187*(a0.y-.59)-.073*(b.x-.5))*.781);
 return smoothstep(-.027,.156,volume)*(.714+.174*strong+.119*b.x);
}
float hashstar(vec3 p){
 vec3 a=floor(p);return h1(a.xy+a.z*vec2(29.3,6.8));
}
// A large gas giant partly below the horizon. The projection follows the
// viewing ray in world space so its arc and its moon stay on the same sky.
vec3 planet(vec3 sky,vec3 v){
 float t=6.2831853*(timeLocal-1169.)/1983.;
 vec3 axis=normalize(vec3(.469+.139*sin(t),-.912+.25*(cos(t)-1.),-.885));
 #ifdef LINN_MEADOW
 // Low libration. The primary never gets high enough to dominate at noon.
 axis=normalize(vec3(.469+.139*sin(t),-.912+.094*(cos(t)-1.),-.885));
 #endif
 float rad=.869+.023*sin(.531*t);
 float co=dot(axis,v);
 float k=co*co+rad*rad-1.;
 if(co>0.&&k>-.049){
    vec3 N=normalize(v*(co-sqrt(max(k,.0)))-axis);
    float lat=asin(dot(N,normalize(vec3(-.124,.967,.172))));
    float lon=atan(N.z,N.x)+timeLocal*.0024;
    vec4 a=field(vec3(lon*.325,lat*2.68,.238));
    vec4 b=field(vec3(lon,lat*8.7+.179*a.y,.683));
    vec4 d=field(vec3(lon*3.7,lat*38.+a.x*.31+b.w*.46,.31));
    float belt=.27*a.x+.29*b.x+.16*d.x+.14*d.y+.14*d.z;
    float glow=exp(-abs(k)*61.);
    float limb=exp(-sqrt(max(0.,k))*6.1);
    float lit=sat(dot(N,normalize(vec3(-.72,.533,-.267))))*.71+.211;
    float sh=(.691+sin(lon*2.83-lat*.9)*.187)*s01(.717,.107,v.x)*s01(.019,.296,v.y);
    vec3 rim=vec3(.582,.752,1.01)+glowTime*vec3(.34,.11,-.12);
    vec3 body=mix(vec3(.058,.059,.123),vec3(.368,.421,.72),belt*.96)*(.171+lit*.568+limb*.462)*(.449+.67*sh);
    body+=rim*(.086+.11*b.z)*glow+.242*rim*limb*lit;
    body+=vec3(.084,.121,.181)*s01(.63,.171,v.x)*sat(3.9*(belt-.517))*limb;
    float air=smoothstep(-.029,.28,v.y)*(.143+.681*(1.-halfDay))*(.153+1.063*sh)*(1.-storm*.94);
    float cover=smoothstep(-.00074,.0006,k);
    sky=sky*(1.-cover*air*.665)+body*air*cover+rim*.061*glow*air;
     #ifdef LINN_MEADOW
     // Daylight scattering makes only the lit limb easy to see.
     float exposed=s01(.06,.8,halfDay)*(1.-storm)*s01(.02,.196,v.y);
     float pearly=(.17+limb*.357+.19*belt)*(.47+.62*lit);
     sky+=vec3(.827,.821,.928)*exposed*(.336+.357*seaAir)*
          (cover*pearly+.187*glow)*(.77+.32*belt);
     #endif
 }
 vec3 m=normalize(vec3(.266+.127*sin(.88*t), .319+.086*sin(t*.88),-1.));
 float r=length(m-v)/.01813;
 if(r<1.1){
    vec3 n=normalize((v-m)/.01813-m*sqrt(max(0.,1.-r*r)));
    float h=pow(sat(dot(n,normalize(vec3(-.41,.628,-.753)))),1.48);
    float dust=.8+.3*field(n*.635).x;
    vec3 satellite=vec3(.014,.015,.054)+vec3(.42,.53,.72)*h*dust+sky*.138;
    #ifdef LINN_MEADOW
    satellite=mix(satellite,sky*.941+vec3(.692,.684,.65)*h*dust,halfDay);
    #endif
    sky=mix(sky,satellite,(1.-smoothstep(.91,1.034,r))*(1.-halfDay*.571));
 }
 return sky;
}
float nearGlare(vec3 v){
 return dot(v,sunDir);
}
vec3 spectrum(float x){
 vec3 q=(x-vec3(.803,.457,.212))/vec3(.244,.257,.285);
 return exp(-q*q*1.029);
}
vec3 radiance(vec3 v){
 vec3 sky=skyDiffuse(v);
 float g=max(0.,nearGlare(v));
 float sunPower=s01(-.049,.009,sunDir.y);
 vec3 sunlight0=mix(vec3(1.,.497,.163),vec3(1.,.926,.867),s01(.015,.317,sunDir.y));
 sky+=sunlight0*sunPower*(.417*pow(g,72.)+2.62*pow(g,1207.)+20.*smoothstep(.999917,.999952,g));
 if(v.y>.0&&halfDay<.18){
   vec3 cell=v*384.,p=fract(cell)-.5;
   float r=hashstar(cell);
   float blink=smoothstep(.9975,1.,r)*exp(-dot(p,p)*13.)*.39;
   sky+=vec3(blink*(1.-twilight)*s01(.057,.535,v.y));
 }
 #ifndef LINN_MEADOW
  sky=planet(sky,v);
  #endif
 // Thin cirrus above the distant heads.
 vec2 w=v.xz/(max(.113,v.y)+.133);
 vec3 u=v*vec3(.292,.868,.241)+vec3(.000291*timeLocal,.148,.543);
 vec4 a=field(u),b=field(u*2.9+.116*a.yzw),c=field(u*9.31+b.x*.073);
 float vapour=smoothstep(.534,.744,.51*a.x+.284*b.x+.206*c.x);
 sky=mix(sky,sky*.818+vec3(.041,.048,.087)+vec3(.51,.474,.391)*halfDay+glowTime*vec3(.384,.093,.067),vapour*.102*(.7+.3*halfDay)*s01(-.012,.202,v.y));
 return sky;
}
vec3 weatherColor(vec3 v,vec3 p){
 vec3 sky=radiance(v);
 // At the open coast the clear air leaves a stronger zenith-to-sea gradient.
 float clarity=seaAir*halfDay*(1.-glowTime)*(1.-s01(.431,.815,veil))*(1.-storm);
 vec3 seaBlue=mix(vec3(.059,.643,1.24),vec3(.001,.025,.729),1.-exp(-max(0.,v.y)*6.89));
 seaBlue+=vec3(.192,.413,.532)*exp(-abs(v.y)*32.);
 #ifdef LINN_MEADOW
 sky=clearMarineSky(sky,v);
 sky=planet(sky,v);
 // Low maritime stratus catches the sun far beyond the floodplain. Gaps
 // keep the distant waterline open; the banks are only a few pixels high.
 if(clarity>.034&&v.y>-.018&&v.y<.116){
    vec3 high=vec3(v.x*1.09,v.z*.997,timeLocal*.00046-.119);
    vec4 n=field(high);
    float deck=v.y-.023-.023*(n.y-.47);
    vec4 fur=field(high*3.47+vec3(.14*n.y,deck*11.,.167*n.x));
    float spread=.402*n.z+.324*n.x+.287*fur.x+.146*fur.z;
    float billow=.013*(fur.y-.576)+.038*(spread-.54);
    float w=deck-.216*billow;
    float lowFilm=s01(.032,0.,abs(w)-billow)*s01(.457,.776,spread);
    float dust=s01(.06,-.003,abs(v.y-.017))*(.286+.814*fur.x);
    sky=mix(sky,vec3(.757,.948,1.344)+.54*n.z,clarity*(.417*lowFilm+.122*dust));
 }
 #else
 sky=mix(sky,seaBlue,clarity*.993*(1.-smoothstep(.733,.987,dot(v,sunDir))));
 #endif
 vec3 emptySky=sky;
 if(v.y<-.031)return sky;
 float y0=max(.0,(.371-p.y)/max(.015,v.y));
 float y1=min((8.75-p.y)/max(.012,v.y),22.1);
 if(y1>y0&&v.y>.012){
    vec3 sun=normalize(mix(moonDir,sunDir,s01(-.18,-.05,sunDir.y)));
    float angle=sat(dot(sun,v));
    float bright=pow(angle,13.);
    float forward=.18+.484*pow(angle,5.)+.592*bright+2.991*pow(angle,160.);
    float inc=halfDay;
    float lit=s01(-.09,.061,sunDir.y);
    vec3 key=mix(vec3(.201,.242,.402),mix(vec3(1.211,.441,.202),vec3(1.001,1.014,.983),s01(.0,.447,sunDir.y)),lit);
    key*=.122+1.214*lit+.368*glowTime+.337*bright;
    key*=1.-.753*storm;
    vec3 fill=mix(vec3(.014,.021,.051),vec3(.065,.181,.394),inc);
    fill=mix(fill,vec3(.321,.278,.364),glowTime*.85);
    fill=mix(fill,vec3(.066,.111,.226),storm*.633);
    vec3 pointColor=vec3(0.);
    float T=1.;
    float count=mix(iterations*.58,iterations,smoothstep(2.,11.,y1-y0));
    float dl=(y1-y0)/count;
    float jitter=.166+.692*h1(gl_FragCoord.xy);
    float stream=0.,edge=0.;
    for(int j=0;j<122;j++){
       float z=y0+dl*(float(j)+jitter);
       if(T<.011||z>y1)break;
       vec3 P=p+v*z;
       float rho=cloud(P,1.);
       if(rho<.004)continue;
       float tau=1.-exp(-rho*dl*5.98);
       float k1=cloud(P+sun*.146,.0);
       float k2=cloud(P+sun*.412,.0);
       float k3=cloud(P+sun*1.154,.0);
       float k4=cloud(P+sun*2.28,.0);
       float q= .17*k1+.342*k2+.729*k3+.69*k4;
       float R=exp(-3.817*q);
       float h=smoothstep(.771,3.718,P.y);
       float side=.817+.265*h-.38*rho;
       vec3 base=fill*mix(.511,1.493,h)*(.922-.35*rho);
       vec3 scattered=key*((.847+forward)*R+.269*exp(-1.466*q)+.085*exp(-.81*q))*(1.-.242*rho)*side;
       vec3 color=base+scattered+airFlash*(.75+R);
       color+=vec3(.085,.045,.049)*twilight*(.44+.67*R);
       float dist=(1.-exp(-z*(.019+.015*storm)))*.756;
       color=mix(color,skyDiffuse(v),dist);
       pointColor+=T*tau*color;
       stream+=T*tau*z;
       T*=1.-tau;
    }
    sky=sky*T+pointColor;
    float low=(1.-smoothstep(.011,.089,v.y))*(1.-T);
    sky=mix(sky,skyDiffuse(v),low*.612);
 }
 #ifdef LINN_MEADOW
 sky=mix(sky,emptySky,.019*clarity);
 #else
 sky=mix(sky,emptySky,.988*clarity);
 #endif
 if(shower>.001){
   vec3 dir=normalize(vec3(mix(-.48,.62,stormCenter),0.,-1.));
   float a=1.-dot(dir,v);
   vec4 dr=field(vec3(v.x+v.z*1.72,v.y*.237+.003*timeLocal,v.z*2.37));
   vec4 st=field(vec3(v.x*5.72+v.y*.71+v.z*2.479,v.y*.317,v.z*3.2));
   float fog=shower*exp(-a*5.8)*s01(.442,-.025,v.y)*(.483+.519*dr.x+.301*st.x);
   sky=mix(sky,rainLight()+airFlash,min(.978,fog));
 }
 if(rainbow>.001&&v.y>0.){
   float theta=acos(clamp(dot(v,-sunDir),-1.,1.));
   float arc=(theta-.706)/.0358;
   vec3 R=spectrum(arc)+spectrum((.94-theta)/.057)*.426*doubleBow;
   float k=rainbow*s01(.008,.096,v.y);
   sky+=(vec3(.432,.36,.404)*R+vec3(.096,.073,.046)*(1.-smoothstep(.709,.746,theta)))*k;
   sky*=1.-.071*smoothstep(.744,.769,theta)*s01(.917,.888,theta)*k;
 }
 return sky+airFlash*.36;
}
void main(){
 vec4 view=inverseLens*vec4(2.*vUv-1.,1.,1.);
 vec3 v=normalize(mat3(eyeWorld)*view.xyz);
 vec3 c=weatherColor(v,eyeWorld[3].xyz*.001);
 gl_FragColor=vec4(max(c,vec3(.0007)),1.);
}`;
export function barrel(rt){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1),quad=new T.Mesh(new T.PlaneGeometry(2,2),rt);
 quad.frustumCulled=false;scene.add(quad);
 const draw=(engine,target)=>{engine.setRenderTarget(target);engine.render(scene,cam)};
 draw.link=e=>e.compileAsync(scene,cam);return draw
}
export function makeSky(io,scene){
 const surface=new T.WebGLRenderTarget(32,32,{type:T.HalfFloatType,depthBuffer:false});
 const box=new T.ShaderMaterial({uniforms:{...io,airNoise:{value:tile()},iterations:{value:58},eyeWorld:{value:new T.Matrix4()},inverseLens:{value:new T.Matrix4()}},
     vertexShader:vert,fragmentShader:vol,depthTest:false,depthWrite:false});
 const paint=barrel(box);
 // The exact same weather seen by the river is reflected in the glass.
 // A low resolution hemisphere is shared by every pane, not six cube
 // renders or a separate reflection camera per building.
 const probe=new T.WebGLRenderTarget(320,320,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
 const skyMaterial=new T.ShaderMaterial({
    uniforms:{...box.uniforms,iterations:{value:48},eyeWorld:{value:new T.Matrix4().makeTranslation(-187,67,-661)}},
    vertexShader:vert,depthTest:false,depthWrite:false,
    fragmentShader:vol.replace('vec3 v=normalize(mat3(eyeWorld)*view.xyz);',`
     vec2 plane=2.*vUv-1.;
     float r=min(dot(plane,plane),1.);
     vec3 v=normalize(vec3(2.*plane.x,1.-r,2.*plane.y));`)
 });
 let dirty=-1e4,lastT=-10,bl=0;
 const bounce=barrel(skyMaterial);
 io.skyProbe={value:probe.texture};
 // A wider keyframe of the vault can follow small changes of bearing.
 // Reproject directions only (no fictitious parallax on a deep cloud).
 const saved=new T.Matrix4(), reprojection=new T.Matrix4(), now=new T.Matrix4(), plane=new T.Matrix4(), corner=new T.Vector4(), local=new T.Matrix4();
 let last=-3000,alt=0,min=-1,pulse=-1,hi=-1;
 function fill(c){
    now.makeRotationFromQuaternion(c.quaternion);
    reprojection.multiplyMatrices(saved,now).multiply(c.projectionMatrixInverse)
 }
 function covered(){
    for(let s of [-1,1])for(let r of [-1,1]){
       corner.set(s,r,1,1).applyMatrix4(reprojection);
       if(corner.w<=0||Math.max(Math.abs(corner.x),Math.abs(corner.y))>.993*corner.w)return false;
    }
    return true;
 }
 const backdrop=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:{eyeSky:{value:surface.texture},history:{value:reprojection}},
    vertexShader:`varying vec3 sky;
      uniform mat4 history;
      void main(){vec4 p=history*vec4(position.xy,1.,1.);sky=p.xyw;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec3 sky;
      uniform sampler2D eyeSky;
      void main(){
       vec2 vUv=.5+.5*sky.xy/sky.z; vec2 p=.68/vec2(textureSize(eyeSky,0));
       vec3 a=texture2D(eyeSky,vUv).rgb*.36;
       a+=texture2D(eyeSky,vUv+p).rgb*.16+texture2D(eyeSky,vUv-p).rgb*.16;
       a+=texture2D(eyeSky,vUv+p*vec2(1.,-1.)).rgb*.16+texture2D(eyeSky,vUv+p*vec2(-1.,1.)).rgb*.16;
       gl_FragColor=vec4(a,1.);
      }`,
     depthWrite:false,depthTest:false}));
 backdrop.name='Oros · the upper atmosphere';backdrop.castShadow=false;backdrop.frustumCulled=false;
 backdrop.renderOrder=-500;scene.add(backdrop);
 return {surface,backdrop,box,probe,saved,prepare:e=>Promise.all([paint.link(e),bounce.link(e)]),draw(e,c,w,h,n,q,t,flash){
    if(Math.abs(t-lastT)>.916||Math.abs(q.t-dirty)>.681||Math.abs(flash-bl)>.13){
       lastT=t;dirty=q.t;bl=flash;bounce(e,probe)
    }
    const k=n>95?1:n>45?1.047:1.123;
    w=Math.round(w*k);h=Math.round(h*k);
    fill(c);
    if(n<95&&hi===n&&pulse===flash&&w===surface.width&&h===surface.height&&last<=t&&t-last<(n>45?.137:.299)&&
       Math.abs(alt-c.position.y)<5.6&&Math.abs(q.t-min)<.31&&covered())return;
    min=q.t;last=t;alt=c.position.y;hi=n;pulse=flash;
    surface.setSize(w,h);box.uniforms.iterations.value=n;
    box.uniforms.eyeWorld.value.copy(c.matrixWorld);
    plane.makeScale(1/k,1/k,1).multiply(c.projectionMatrix);
    box.uniforms.inverseLens.value.copy(plane).invert();
    saved.multiplyMatrices(plane,local.copy(now).transpose());
    fill(c);
    paint(e,surface)
 }}
}
