// A real room, with a live opening onto the harbour. The Cycles light
// maps are irradiance on the wood, linen and plaster, not camera projections.
import * as T from 'three';
import {unzlibSync} from 'three/addons/libs/fflate.module.js';
import asset from '../assets/workshop/aurora.model.json';
import {berth,cycle,period} from './river-life-route.js';
import {bay,ledge,storey} from './aurora-plan.js';

function unpack(){
 const source=atob(asset.data),packed=new Uint8Array(source.length);
 for(let i=0;i<source.length;i++)packed[i]=source.charCodeAt(i);
 const raw=unzlibSync(packed),objects=new Map();
 for(const {name,count,offset,bits,indices} of asset.sets){
   const src=new DataView(raw.buffer,raw.byteOffset+offset,count*16);
   const p=new Float32Array(count*3),n=new Int8Array(count*3),paint=new Float32Array(count*3);
   const f=new Uint8Array(count*4),uv=new Uint16Array(count*2);
   for(let i=0;i<count;i++){
      const j=i*16;
      const [,r,g,b,rough,metal,emission,coat]=asset.materials[src.getUint8(j+9)];
      for(let a=0;a<3;a++){
        p[i*3+a]=src.getInt16(j+2*a,true)/6000;
        n[i*3+a]=src.getInt8(j+6+a)
      }
      paint[3*i]=r;paint[3*i+1]=g;paint[3*i+2]=b;
      f[4*i]=Math.round(255*Math.max(.047,rough-.18*coat));
      f[4*i+1]=Math.round(255*metal);
      f[4*i+2]=Math.min(255,Math.round(63*emission));
      f[4*i+3]=src.getUint8(j+10)*255;
      uv[2*i]=src.getUint16(j+12,true);uv[2*i+1]=src.getUint16(j+14,true)
   }
   const geo=new T.BufferGeometry();
   for(const [key,array,size,norm=false] of [['position',p,3],['normal',n,3,true],['pigment',paint,3],['finish',f,4,true],['uv',uv,2,true]]){
      geo.setAttribute(key,new T.BufferAttribute(array,size,norm))
   }
   const Index=bits===32?Uint32Array:Uint16Array;
   geo.setIndex(new T.BufferAttribute(new Index(raw.buffer,raw.byteOffset+offset+count*16,indices),1));
   geo.computeBoundingSphere();objects.set(name,geo)
 }
 return objects
}

const vert=`
attribute vec4 finish;
attribute vec3 pigment;
varying vec4 field;
varying vec3 at,nm,tone;
varying vec2 coord;
uniform float age;
uniform mat4 intoRoom;
void main(){
  field=finish;tone=pigment;nm=normal;coord=uv;
  vec3 p=position;
  #ifdef CLOTH
   float tip=(1.-smoothstep(.14,1.27,p.z));
   p.y+=.023*tip*(sin(p.x*5.+age*.87)+.27*sin(p.z*4.-age*1.49));
   p.x+=.008*tip*sin(p.y+age);
  #endif
  at=(intoRoom*modelMatrix*vec4(p,1.)).xyz;nm=mat3(intoRoom)*mat3(modelMatrix)*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`;
const frag=`
uniform sampler2D lightMapA,lightMapB,lightMapC,sunMap,postcard;
uniform vec3 eye;
uniform float lamp,walls,skyGain,daylight;
uniform vec3 dayTint;
varying vec4 field;
varying vec3 at,nm,tone;
varying vec2 coord;
float sq(float a){return a*a;}
vec2 rect(vec3 ray,vec3 p) {
  float t=(.43-p.y)/max(.0002,ray.y);vec3 q=p+ray*t;
  return vec2(abs(mod(q.x+1.2225,2.445)-1.2225),abs(q.z-1.507));
}
vec3 bulb(vec3 p,vec3 n,vec3 V,vec3 f0,float m,vec3 intensity,inout vec3 spec){
  float d2=dot(p,p), a=max(.0,dot(n,normalize(p)));
  vec3 h=normalize(normalize(p)+V);
  float v=pow(max(0.,dot(n,h)),m);
  vec3 l=intensity/(.139+d2);
  spec+=min(l,vec3(.85))*f0*v*(1.4+.013*m)*smoothstep(-.19,.29,dot(n,p));
  return l*(.07+.93*a);
}
void main(){
 vec3 N=normalize(nm),V=normalize(eye-at);
 if(dot(N,V)<0.)N=-N;
 float fres=pow(1.-clamp(dot(N,V),0.,1.),4.);
 vec3 R=reflect(-V,N);
 float w=field.x,metal=field.y,lit=field.z*(255./63.);
 vec3 f0=mix(vec3(.042),tone,metal);
 float tight=2.+275.*sq(1.-w);
 vec3 accent=vec3(0.);
 vec3 warm=vec3(1.,.518,.192),light=vec3(.038,.056,.087)*skyGain*(.88+.27*N.z);
 float side=at.x<0.?-1.:1.;
 light+=bulb(vec3(-.295,-.939,1.018)-at,N,V,f0,tight,warm*.153*lamp,accent);
 light+=bulb(vec3(1.224*side,-.31,1.892)-at,N,V,f0,tight,warm*.134*walls,accent);
 light+=bulb(vec3(-2.77,-2.877,2.371)-at,N,V,f0,tight,vec3(1.,.651,.368)*1.71*walls,accent);
 light+=bulb(vec3(.0,.723,1.71)-at,N,V,f0,tight,vec3(.146,.223,.367)*skyGain,accent);
 light+=vec3(.098,.052,.031)*(.16*lamp+.84*walls);
 vec2 wq=rect(R,at);
 float slot=(1.-smoothstep(.55-w*.4,.69+w*.6,wq.x))*(1.-smoothstep(.59-w*.34,.78+w*.54,wq.y))*step(.0,R.y);
 vec3 bounced=vec3(.103,.158,.271)*slot*skyGain+warm*(.28*lamp+.72*walls)*(.035+.16*max(0.,R.z)+.27*pow(max(.0,1.-abs(R.z-.47)),12.));
 accent+=mix(f0,vec3(.86),fres)*bounced*(1.-w)*(.84+.24*metal);
 #ifdef PANE
   float a=.061+.42*fres+.16*slot;
   if(at.z<.91&&at.y<-.46)a+=.18+.12*abs(sin(at.x*249.));
   vec3 glass=vec3(.032,.056,.077)+accent*4.35+bounced*.31;
   gl_FragColor=vec4(glass,min(.65,a));return;
 #endif
 #ifdef PRINT
   vec3 ink=texture2D(postcard,coord).rgb;
   gl_FragColor=vec4(pow(ink,vec3(1.72))*(light*.862+(.327+.397*lamp))+accent*.37,1.);return;
 #endif
 vec3 c=tone*light*(1.-.36*metal);
 if(field.w>.5) {
    vec3 a=texture2D(lightMapA,coord).rgb,b=texture2D(lightMapB,coord).rgb;
    vec3 fill=pow(b,vec3(2.42));
    vec3 desk=pow(texture2D(lightMapC,coord).rgb,vec3(2.42));
    vec3 solar=pow(texture2D(sunMap,coord).rgb,vec3(2.42));
    vec3 ambient=fill*mix(max(skyGain,.614),.62,daylight);
    vec3 night=mix(mix(fill,desk,lamp),pow(a,vec3(2.42)),walls);
    c=1.32*(night-fill+ambient+dayTint*daylight*max(vec3(.0),solar-fill*.32));
    float late=(1.-smoothstep(.3,1.,skyGain));
    c+=late*vec3(.013,.023,.049)*max(.0,N.z)*tone;
    c=max(c,vec3(.0005));
 }
 // The baked contact shadow belongs to the resting card. Recover the
 // cream paper under it as the card rises, then the moving shadow takes over.
 if(abs(at.z-.776)<.00025&&abs(at.x-.151)<.145&&abs(at.y+1.546)<.095){
   vec2 d=at.xy-vec2(.151,-1.546);
   d=mat2(.97633,.21628,-.21628,.97633)*d-vec2(.012,-.002);
   vec2 uv=mat2(.98473,-.174108,.174108,.98473)*d;
   // Four folded flaps and the two ink rules printed on the linen stock.
   float flap=uv.y+.014-.768*abs(uv.x),crease=uv.y-.011+.746*abs(uv.x);
   float fibre=sin(3652.*uv.y)*cos(3761.*uv.x)*.017;
   float lines=1.-smoothstep(.00047,.00114,abs(abs(uv.y+.058)-.00255));
   float dots=step(.48,fract((uv.x+.105)*75.));
   vec3 base=vec3(.356,.304,.246)*(.24+1.17*lamp+.28*walls+.88*daylight);
   base*=1.+fibre+.036*smoothstep(-.0002,.0008,flap);
   base*=1.-.38*exp(-830.*abs(flap+.00081))-.21*exp(-834.*abs(crease))*(1.-step(0.,flap));
   base+=.044*exp(-1204.*abs(flap-.00076));
   base*=mix(vec3(1.),vec3(.12,.48,.53),lines*step(abs(uv.x),.106)*(.77+.23*dots));
   // Debossed bridge and a round postmark at the tip of the flap.
   vec2 q=uv+vec2(0.,.014);
   float rim=abs(length(q)-.0118);
   float bar=step(abs(q.x),.008)*(1.-smoothstep(.00046,.00103,abs(q.y+.003-.004*cos(q.x*209.))));
   float mark=max(bar,1.-smoothstep(.00031,.00097,rim));
   base*=mix(vec3(1.),vec3(.595,.209,.085),mark);
   c=mix(c,base,.976);
 }
 if(lit>.01){
    float f=walls;
    if(abs(at.x+.295)<.15&&abs(at.y+.94)<.16)f=lamp*(.263+.743*smoothstep(.011,.166,1.146-at.z));
    c+=tone*lit*f*.572;
 }
 c+=accent*(1.-.26*w);
 c+=vec3(.0019,.0023,.0021);
 // The glass ceiling and the hot lamp shades are the brightest parts.
 gl_FragColor=vec4(c,1.);
}`;

import {foldedCard} from './aurora-letter.js';
export function bayRoom(shell,city,lamp,walls){
 const pending=[];
 function image(url,quality){
   let texture;
   pending.push(new Promise(resolve=>{
      texture=new T.TextureLoader().load(url,()=>resolve(true),undefined,()=>resolve(false))
   }));
   texture.anisotropy=quality;return texture
 }
 const table=new T.Group();table.name='AURORA · dining room';
 table.matrixAutoUpdate=false;
 table.matrix.set(-1,0,0,bay, 0,0,1,storey, 0,1,0,ledge, 0,0,0,1);
 shell.add(table);table.updateWorldMatrix(true,false);
 const unis={eye:{value:new T.Vector3()},lamp,walls,skyGain:{value:1},age:{value:0},daylight:{value:0},dayTint:{value:new T.Vector3(1,1,1)},intoRoom:{value:table.matrixWorld.clone().invert()}};
 const items=new Map();
 const cloth={fabric:'CLOTH',glass:'PANE',card:'PRINT'};
 let setup=false,post,last;
 function load(){
   if(setup)return;
   setup=true;
   unis.lightMapA={value:image(asset.supper,6)};
   unis.lightMapB={value:image(asset.water,6)};
   unis.lightMapC={value:image(asset.reading,6)};
   unis.sunMap={value:image(asset.day,6)};
   unis.postcard={value:image(asset.postcard,4)};
   const base={};
   for(const [name,g] of unpack()){
     const define=cloth[name]||'MAIN',glass=name==='glass';
     const material=base[define]??=new T.ShaderMaterial({uniforms:unis,defines:{[define]:1},
       vertexShader:vert,fragmentShader:frag,transparent:glass,side:T.DoubleSide,depthWrite:!glass});
     if(name==='card')g.translate(0,0,.00039);
     const o=new T.Mesh(g,material);
     o.name='Aurora / '+name;table.add(o);items.set(name,o);
     if(['hours','minutes','needle'].includes(name)){
       g.translate(1.258,0,-1.286);o.position.set(-1.258,0,1.286)
     }
   }
   post=foldedCard(table,items,unis)
 }
 const tau=2*Math.PI;
 function tick(t,p,eye,within){
   if(!setup&&within<69)load();
   table.visible=setup&&within<41;
   if(!table.visible)return;
   unis.eye.value.set(bay-p.x,p.z-ledge,eye-storey);
   post.step(last==null?0:Math.min(.12,Math.abs(t-last)));last=t;
   unis.age.value=t;
   unis.skyGain.value=city.solar?.interior??1;
   unis.daylight.value=city.solar?.day??0;
   unis.dayTint.value.fromArray(city.solar?.indoorColor??[1,1,1]);
   // The enamel packet makes one circuit per actual return of STARLING.
   const phase=(cycle(t)-berth.arrival)/period*tau;
   const hour=city.solar?.hours??4.88;
   items.get('hours').rotation.y=hour*tau/12+1.21;
   items.get('minutes').rotation.y=(hour%1)*tau-.582;
   items.get('needle').rotation.y=phase-2.28;
   items.get('ferry').position.set(.141*Math.sin(phase)-.106,0,.141*Math.cos(phase)+.092)
 }
 function ready(){load();return Promise.all(pending).then(results=>results.every(Boolean))}
 return {tick,ready,flip:()=>{load();return post.flip()},get back(){return !!post?.back},get loaded(){return setup}}
}
