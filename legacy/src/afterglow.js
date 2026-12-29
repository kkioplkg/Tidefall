import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {ink} from './lettering.js';

// Hand-bent strokes for the Afterglow kinetic marquee. Coordinates are the
// shop fabricator's flat pattern, mapped to metres before tube extrusion.
const script=[
 // A and sweeping crossbar
 [[7,139],[36,138,88,28,140,12],[151,8,117,66,106,121],[103,138,129,117,149,97]],
 [[46,102],[17,98,52,75,143,85]],
 // f
 [[134,123],[153,80,181,-4,198,14],[216,30,139,92,134,105],[179,68,146,161,127,158],[107,154,138,125,171,113]],
 [[141,70],[171,65,207,63,244,61]],
 // t
 [[224,34],[204,60,147,159,209,107]],
 // e
 [[207,109],[237,99,252,71,228,83],[198,101,197,152,255,96]],
 // r
 [[255,96],[263,83,262,76,256,81],[245,101,278,87,281,82],[287,85,229,151,293,103]],
 // g
 [[329,88],[317,66,275,121,297,121],[308,121,331,90,334,81],[326,118,286,189,273,164],[259,140,323,128,351,95]],
 // l
 [[351,95],[390,64,407,19,393,23],[365,29,303,181,380,98]],
 // o
 [[401,81],[383,76,351,126,379,122],[408,117,422,68,400,82],[388,90,401,104,427,93]],
 // w
 [[433,79],[419,97,400,148,452,92],[448,101,433,134,460,115],[481,99,487,71,476,78],[469,83,474,114,528,63]]
];
const swash=[
 [[38,156],[165,122,433,147,540,105]],
 [[371,151],[476,133,537,117,570,84]],
 [[45,55],[74,27,109,13,129,12]]
];
function tubeLight(rgb){
 return new T.ShaderMaterial({uniforms:{tone:{value:rgb},amp:{value:1}},vertexShader:`
 varying vec3 n; varying vec3 d;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;d=-p.xyz;gl_Position=projectionMatrix*p;}`,
 fragmentShader:`
 varying vec3 n;varying vec3 d;uniform vec3 tone;uniform float amp;
 void main(){
   float align=abs(dot(normalize(n),normalize(d)));
   vec3 glass=tone*(.42+.61*align);
   vec3 core=mix(tone,vec3(1.75),.48)*1.5;
   gl_FragColor=vec4(amp*mix(glass,core,smoothstep(.69,.972,align)),1.);
 }`});
}
function linework(paths,depth,rad,offset=0){
 const geometries=[];
 const toWorld=(x,y)=>new T.Vector3((x-281)*.019,(86-y+(x-280)*.062)*.019+offset,depth);
 for(let points of paths){
  let [start,...segments]=points;
  let from=toWorld(...start),cp=new T.CurvePath();
  for(let [a,b,c,d,x,y] of segments){
    const end=toWorld(x,y);cp.add(new T.CubicBezierCurve3(from,toWorld(a,b),toWorld(c,d),end));from=end
  }
  const g=new T.TubeGeometry(cp,Math.max(10,Math.round(cp.getLength()*20)),rad,8,false);
  geometries.push(g);
  for(let pos of [toWorld(...start),from]){
   const cap=new T.SphereGeometry(rad,8,4);cap.translate(...pos.toArray());geometries.push(cap);
  }
 }
 const out=mergeGeometries(geometries);geometries.forEach(g=>g.dispose());return out;
}
export function afterglow(scene){
 const base=new T.Group();base.name='Afterglow • South Pier';base.position.set(0,7.06,17.52);base.rotation.y=Math.PI;scene.add(base);
 const neon=tubeLight(new T.Color(4.68,.128,.57)),trim=tubeLight(new T.Color(4.16,1.092,.152));
 const casing=new T.MeshStandardMaterial({color:0x291b2e,metalness:.61,roughness:.33});
 const add=(geo,mat)=>{const mesh=new T.Mesh(geo,mat);base.add(mesh);return mesh};
 add(linework(script,.227,.048),neon);add(linework(script,.142,.079),casing);
 add(linework(swash,.25,.025),trim);add(linework(swash,.18,.051),casing);
 const rect=new T.BoxGeometry(),pipe=new T.CylinderGeometry(1,1,1,7);
 const ribs=[],blades=[],up=new T.Vector3(0,1,0);
 function rib(a,b,r,col=0x242335){
  const v=new T.Vector3(...a),u=new T.Vector3(...b),d=u.clone().sub(v);
  const q=new T.Quaternion().setFromUnitVectors(up,d.clone().normalize());
  ribs.push([new T.Matrix4().compose(v.lerp(u,.5),q,new T.Vector3(r,d.length(),r)),new T.Color(col)]);
 }
 function blade(x,y,z,w,h,d,col){
  blades.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),new T.Color(col)])
 }
 // A triangulated gantry, two power conduits, stanchions and cable hangers.
 for(let i of [-1,1]){
   for(let y of [-.66,.51])rib([-9.55,y,-.18+i*.135],[9.55,y,-.18+i*.135],.056,0x44404a);
   rib([i*8.94,-1.81,-.19],[i*6.45,.52,-.19],.11);
   rib([i*5.49,.48,-.12],[i*8.92,3.46,-.12],.036);
   rib([i*5.51,.46,-.16],[i*8.92,3.66,-.16],.023);
   blade(i*8.98,-.02,-.15,.44,2.78,.74,0x343049);
   for(let j=0;j<4;j++)blade(i*8.68,-.79+j*.47,-.12,.175,.19,.59,0xb46737);
 }
 for(let i=-10;i<10;i++){
  const x=i*.9;
  rib([x,-.64,-.29],[x,.51,-.29],.036);
  rib([x,(i%2?.51:-.64),-.29],[x+.9,(i%2?-.64:.51),-.29],.04);
  rib([x,.51,-.29],[x,.51,-.03],.034);
  if(Math.abs(x)<4.8){
   const h=i%3===0?1.04:.64;
   blade(x,0,.028,.032,h*2,.05,0x4b3744);
   for(let dy of [-.43,.056])blade(x,dy,.076,.064,.066,.123,0x4f424c)
  }
 }
 for(let i=0;i<3;i++){
  const r0=.21*i;let prev;
  for(let n=0;n<=44;n++){
   let u=n/44;
   const a=[-9.25+u*18.5,-.66-(.57+r0)*Math.sin(Math.PI*u),-.11-i*.055];
   if(prev)rib(prev,a,.012+i*.003,0x110e1a);
   prev=a;
  }
 }
 for(let [arr,geo] of [[blades,rect],[ribs,pipe]]){
  let comp=new T.InstancedMesh(geo,new T.MeshStandardMaterial({color:0xffffff,roughness:.51,metalness:.38}),arr.length);
  arr.forEach(([m,c],i)=>{comp.setMatrixAt(i,m);comp.setColorAt(i,c)});base.add(comp)
 }
 const texture=document.createElement('canvas');texture.width=1792;texture.height=224;
 const c=texture.getContext('2d');
 c.fillStyle='#0b0b16';c.fillRect(0,0,1792,224);
 c.strokeStyle='#467278';c.lineWidth=3;c.strokeRect(12,12,1768,200);
 c.fillStyle='#00eed8';c.beginPath();c.moveTo(84,112);c.lineTo(136,53);c.lineTo(190,112);c.lineTo(148,112);c.lineTo(148,174);c.lineTo(126,174);c.lineTo(126,112);c.fill();
 ink(c,'arcade','BREAKWATER',883,111,99,'#88f4ff',1110,12,{slant:.09});
 ink(c,'narrow','07',1620,111,140,'#ffc357',164,7);
 for(let i=0;i<224;i+=5){c.fillStyle='#18071442';c.fillRect(0,i,1792,1)}
 const tex=new T.CanvasTexture(texture);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 let reverse=add(new T.PlaneGeometry(9.24,1.155),new T.MeshBasicMaterial({color:new T.Color(1.35,1.62,1.72),map:tex}));
 reverse.position.set(0,-.072,-.397);reverse.rotation.y=Math.PI;
 bladeSupport();
 function bladeSupport(){
  let plate=add(new T.BoxGeometry(9.31,1.185,.041),new T.MeshStandardMaterial({color:0x100f19,metalness:.45,roughness:.58}));
  plate.position.set(0,-.07,-.362);
 }
 return time=>{
   const u=time%16;
   neon.uniforms.amp.value=(.98+.018*Math.sin(time*5.4))*(u>12.1&&u<12.15?.46:1.);
   trim.uniforms.amp.value=.83+.17*Math.sin(time*2.3);
 }
}
