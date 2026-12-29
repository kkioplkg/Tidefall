import * as T from 'three';
import {opaque} from './north-visibility.js';
import {reflection,gleam} from './auric-ground.js';
import {cityGate,extension,gateways} from './auric-plan.js';
import {foundry} from './foundry.js';
import {noise,random} from './sky.js';
import {ink} from './lettering.js';
import {galleries} from './meridian-gallery.js';
import {lighting,illuminate,wireLights,gloss,square} from './meridian-square.js';
import {tower} from './meridian-levels.js';
import {mezzanine} from './mezzanine.js';
import {epoch} from './meridian-epoch.js';
import {lastRow} from './last-row.js';
import {nursery} from './nursery.js';
import {solClub} from './sol-club.js';
const honey=0xffbd64,cyan=0x65ceff,ivory=0xffedd1,iron=0x292636,bronze=0x9c6443,granite=0x413947;
const tau=2*Math.PI;
export const terraceY=4.6;
const H=terraceY;
const X=-151;
const gates=[
 [-209,-440,25,17,25,0,'PHOTON','OPTICAL LABS'],
 [-178,-438,22,18,14,1,'VECTOR','TRANSIT AUTHORITY'],
 [-124,-439,22,19,23,2,'ZENITH','LAB  /  04'],
 [-92,-440,24,17,12,0,'SOLSTICE','ORBITAL BANK'],
 [-62,-440,15,19,14,1,'AXIOM','ENERGY'],
 [-208,-405,26,13,11,2,'EPOCH','CHRONOMETRY'],
 [-177,-405,20,13,16,0,'S O L','OBSERVATORY'],
 [-122,-405,25,13,11,1,'HALO','FLIGHT CONTROL'],
 [-62,-405,15,13,10,0,'DRIFT','COURIERS']
];
export const north={x0:-223,x1:-51,z0:-451,z1:-396};
export const inNorth=(x,z)=>(x>=north.x0+.58&&x<=north.x1-.58&&z>=north.z0+.58&&z<=north.z1-.58)||extension(x,z);
function paving(scene,map,light,projector){
 const ref=reflection(scene,map);
 const geometry=new T.PlaneGeometry(172,55);geometry.rotateX(-Math.PI/2);
 const mat=new T.ShaderMaterial({uniforms:{randMap:{value:map},...light,...ref.uniforms,slide:projector.film,movieLight:projector.light},
 vertexShader:`varying vec3 p;varying vec4 screenPos;void main(){p=(modelMatrix*vec4(position,1.)).xyz;screenPos=projectionMatrix*viewMatrix*vec4(p,1.);gl_Position=screenPos;}`,
 fragmentShader:noise+gleam+`
 uniform highp sampler3D apronLight;
   varying vec3 p;uniform sampler2D ground,ribbons,slide;uniform float pulse,movieLight;
 void main(){
   vec2 q=p.xz+vec2(151.,420.);
   float dist=length(cameraPosition-p);
   vec3 v=normalize(cameraPosition-p);
   float grain=noise(q*38.);
   float n=noise(q*2.1);
   float pattern=fb(q*.54+n*.31);
   vec2 uv=(q.x>-14.&&q.x<14.?mat2(.707,.707,-.707,.707):mat2(1.))*q;
   vec2 cut=abs(fract(uv*vec2(.64,1.25))-.5);
   float g=1.-smoothstep(.484,.501,max(cut.x,cut.y));
   g=mix(g,1.,smoothstep(8.,27.,dist));
   float tile=noise(floor(uv*vec2(.64,1.25))+.5);
   vec3 c=mix(vec3(.011,.012,.022),vec3(.034,.03,.052),n*.29+tile*.32+pattern*.39);
   float lamina=max(.0,1.-12.*abs(pattern-.6));
   c*=.72+.41*grain+.23*lamina;
   vec3 r=normalize(reflect(-v,normalize(vec3(.025*(grain-.45),1.,.085*(n-.5)))));
   float f=pow(1.-max(.0,v.y),3.);
   vec3 beams=vec3(0.);
   for(int i=0;i<7;i++){
    float j=float(i)-3.;
    vec3 l=vec3(j*21.,8.+abs(j)*.7,(i==1||i==5)?8.7:-8.9)-vec3(q.x,0.,q.y);
    float d=dot(normalize(l),r);
    float spec=pow(max(d,0.),119.)*3.+pow(max(d,0.),12.)*.24;
    beams+=((i==1||i==4)?vec3(.19,.52,1.):vec3(1.,.51,.19))*(8.+(16.+104.*f)*spec)/dot(l,l);
   }
   c+=beams*(.53+.73*n);
   float line=abs(length(q)-8.07);
   c+=vec3(.21,.122,.053)*(1.-smoothstep(.02,.06,line));
   ${gloss}
   // Intersect the wet pavement's reflected ray with the canvas on SOL.
   if(movieLight>.001 && r.z>.03 && p.z< -411.895){
     vec3 hit=p+r*((-411.895-p.z)/r.z);
     vec2 screen=vec2(-(hit.x+176.63)/11.6,(hit.y-13.57)/6.96);
     float mask=(1.-smoothstep(.41,.58,max(abs(screen.x),abs(screen.y))));
     vec3 stripLight=textureLod(slide,clamp(screen+.5,.001,.999),5.2+1.36*grain).rgb;
     c+=mask*stripLight*movieLight*(.054+.17*f)*wet*wet;
     c+=movieLight*.024*exp(-.034*dot(p.xz-vec2(-176.63,-413.),p.xz-vec2(-176.63,-413.)))*textureLod(slide,vec2(.5),8.).rgb;
   }
   c*=mix(.49,1.,g);
   c+=polished(p,grain,pattern,.831);
     c+=texture(apronLight,(p+vec3(248.,.469,537.))/vec3(224.,36.,146.)).rgb*(.318+.374*grain);
   c=mix(c,vec3(.103,.052,.063),1.-exp(-dist*.0021));
   gl_FragColor=vec4(c,1.);
 }`});
 const mesh=new T.Mesh(geometry,mat);mesh.position.set(-137,H,-423.5);mesh.name='Downtown · black mica';scene.add(mesh);ref.faces.push(mesh)
}
function marquees(root){
 const ca=document.createElement('canvas');ca.width=1024;ca.height=2048;
 const g=ca.getContext('2d');g.fillStyle='#080b18';g.fillRect(0,0,1024,2048);
 const data=[],uv=[],indices=[];
 function sign(x,y,z,w,h,dir,title,sub,theme,i){
   let dy=i*178,lit=theme===1?'#84dfff':theme===0?'#ffb861':'#f9e7cc';
   g.fillStyle=lit;g.strokeStyle=lit;g.lineWidth=4;g.beginPath();
   const n=3+i%6;
   for(let k=0;k<=n;k++){
     const a=tau*k/n+i*.33;g.lineTo(111+Math.sin(a)*65,dy+85+Math.cos(a)*65)
   }
   g.stroke();g.beginPath();g.arc(111,dy+85,37,0,tau);g.stroke();
   g.beginPath();g.arc(111,dy+85,14,0,tau);g.fill();
   ink(g,['parallel','narrow','arcade'][theme],title,584,dy+66,83,lit,694,11,{slant:theme===2?.16:0});
   ink(g,'mono',sub,587,dy+141,21,'#f4e3c5',451,18);
   const b=data.length/3;
   for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
     data.push(x+dir*w*(u-.5),y+h*(v-.5),z);uv.push(u,1-(dy+178*(1-v))/2048)
   }
   indices.push(b,b+1,b+2,b,b+2,b+3)
 }
 function flush(){
   const tex=new T.CanvasTexture(ca);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(data,3));
   geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);
   const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,color:new T.Color(1.76,1.74,1.74)}));
   mesh.name='Downtown · tenant glass';root.add(mesh)
 }
 return {sign,flush}
}
function architecture(root,map,scene){
 const barrier=opaque(scene);
 const pos=[],uv=[],types=[],ix=[],story=[];
 const face=(a,b,c,d,j)=>{
   if(j<3.5&&a[1]===b[1]&&c[1]===d[1])barrier([a[0],a[2]],[b[0],b[2]],a[1],c[1]);
   let w=Math.hypot(a[0]-b[0],a[2]-b[2]),i=pos.length/3;
   for(const v of [a,b,c,d]){pos.push(...v);uv.push(v===b||v===c?w:0,v===a||v===b?0:1);types.push(j);story.push(a[1])}
   ix.push(i,i+1,i+2,i,i+2,i+3)
 };
 function flush(){
  const geo=new T.BufferGeometry();
  for(const [name,a,size] of [['position',pos,3],['uv',uv,2],['district',types,1]])geo.setAttribute(name,new T.Float32BufferAttribute(a,size));
  geo.setAttribute('storey',new T.Float32BufferAttribute(story,1));
  geo.setIndex(ix);geo.computeVertexNormals();
  const mat=new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{randMap:{value:map}},
   vertexShader:`attribute float district,storey;varying vec3 p,n;varying vec3 f;varying float base;
   void main(){f=vec3(uv,district);base=storey;p=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   fragmentShader:noise+`
   varying vec3 p,n,f;varying float base;
   void main(){
    if(f.z>8.5){
      vec3 slab=mix(vec3(.012,.014,.026),vec3(.039,.035,.049),noise(p.xz*.7));
      gl_FragColor=vec4(slab*(.89+.19*noise(p.xz*17.)),1.);return;
    }
    float districtType=mod(f.z,4.);
    if(f.z>3.5&&length(p-cameraPosition)<77.)discard;
    vec2 coord=vec2(f.x/1.38,f.y);vec2 uv=fract(coord);
    vec2 side=abs(uv-.5);vec2 a=max(fwidth(coord),vec2(.001));
    vec2 cut=smoothstep(vec2(.47,.424)-a,vec2(.47,.424)+a,side);
    float window=(1.-cut.x)*(1.-cut.y);
    vec3 v=normalize(cameraPosition-p);
    vec3 norm=normalize(cross(dFdx(p),dFdy(p)));
    vec3 r=reflect(-v,norm);
    float proj=atan(r.x,r.z);
    float rng=noise(floor(coord)+f.z*53.+base*3.);
    float open=smoothstep(.61,.97,rng);
    vec3 trim=mix(vec3(.021,.016,.028),vec3(.041,.023,.018),districtType*.48);
    vec3 c=vec3(.008,.01,.023)+vec3(.022,.03,.077)*max(0.,r.y);
    float col=fract(proj*3.7);
    float glow=1.-smoothstep(.01,.075,abs(col-.26));
    c+=vec3(.104,.075,.062)*glow*(.31+.69*abs(r.y));
    c+=vec3(.025,.036,.061)*smoothstep(.71,.75,col);
    vec3 inside=districtType>.65&&districtType<1.5?vec3(.24,.62,1.):vec3(1.,.548,.265);
    float beam=exp(-abs(uv.y-.814)*46.);
    float stripe=.55+.45*smoothstep(.16,.32,fract(uv.x*3.1+floor(coord.x)*.831));
    c+=inside*open*(.027+beam*1.56+.11*uv.y)*stripe;
    c=mix(trim,c,window);
    float dist=length(cameraPosition-p);
    c=mix(c,vec3(.12,.062,.068),1.-exp(-dist*.0011));
    gl_FragColor=vec4(c,1.);
   }`
  });
  const mesh=new T.Mesh(geo,mat);mesh.name='Faceted galleries · observatory row';root.add(mesh)
 }
 return {face,flush}
}
export function meridian(scene,block,map){
 const f=foundry(scene,map,{name:'DOWNTOWN · North district'}),{box,beam,rod,root}=f;
 const detail=foundry(scene,map,{name:'DOWNTOWN · gallery level'});
 const district=galleries(detail,gates);
 const barrier=opaque(scene);
 const seats=scene.userData.downtownSeats=[];
 const cast=lighting(gates);
 square(detail,block,district);
 illuminate(detail,cast);
 illuminate(f,cast);
 const ads=marquees(root),forms=architecture(root,map,scene);
 const projector=lastRow(scene);
 paving(scene,map,cast,projector);
 box(-137,-.32,-423.5,172,9.795,55,iron,0,3);
 for(let dir of [-1,1]){
  const z=dir>0?-396.22:-450.78;
  if(dir>0){
     box(-137,H+.28,z,172,.55,.4,granite,0,3);
     barrier([-223,z],[-51,z],H+.006,H+.554)
  }
  if(dir>0){
    for(const [a,b] of [[-223,-158.988],[-138.814,-51]])box((a+b)/2,H+1.04,z,b-a,.087,.095,bronze,0,4)
  }else{
    let edge=-223;
    for(const [lo,hi] of [...gateways,[-51,-51]]){
       box((lo+edge)*.5,H+.28,z,lo-edge,.55,.4,granite,0,3);
       box((lo+edge)*.5,H+1.04,z,lo-edge,.087,.095,bronze,0,4);
       edge=hi
    }
  }
  for(let i=0;i<=43;i++){
   const x=-223+i*4;
   if(dir<0&&cityGate(x,.176))continue;
   if(dir!==1||x< -159.055||x> -138.745)box(x,H+.754,z,.086,.67,.128,iron);
   if(!(i%2))box(x,H+.566,z,.39,.043,.215,honey,1.78);
   if(dir===1){
    box(x,1.24,z+.21,.24,6.67,.52,bronze);
    box(x,3.97,z+.61,2.1,.081,.22,honey,1.12)
   }
  }
 }
 for(const x of [-222.81,-51.19]){
  box(x,H+.38,-423.5,.31,.76,55,iron);
  barrier([x,-451],[x,-396],H,H+.76);
  box(x,H+1.05,-423.5,.087,.086,55,bronze);
  for(let j=0;j<=11;j++)box(x,H+.9,-451+j*5,.22,.36,.19,granite);
 }
 // Two very different façades per building. Splayed sections, folded
 // corners and glazed double-height ground floors above bronze plinths.
 gates.forEach(([x,z,w,d,h,kind,name,sub],i)=>{
   const front=z< -420?1:-1,color=[honey,cyan,ivory][kind];
   const width=w*.5,depth=d*.5,j=kind===1?.19:.09;
   const floor=H+.23,edgeZ=z+front*depth;
   const enter=i===6||i===7;
   if(!enter&&i!==5){
     barrier([x-width,z+depth],[x+width,z+depth],H,H+.16);
     barrier([x-width,z-depth],[x+width,z-depth],H,H+.16);
     for(const U of [x-width,x+width])barrier([U,z-depth],[U,z+depth],H,H+.16);
   }
   if(enter){
     block(x-width,x-3.21,z-depth,z+depth);
     block(x+3.21,x+width,z-depth,z+depth);
     block(x-3.21,x+3.21,edgeZ+6.027,z+depth);
     for(const side of [-1,1]){
       const u=x+side*2.432;
       block(u-.832,u+.832,edgeZ-.092,edgeZ+.151);
     }
   }else if(i!==5){
     block(x-width,x+width,z-depth,z+depth);
     box(x,H+.08,z,w,.16,d,granite,0,3);
   }
   tower(f,detail,forms,district,gates[i],i,seats);
 });
 // Downtown gate is a pair of cantilevered, open diamonds. Each carries
 // a separate datum, leaving a clear central vista of the live tower.
 for(let s of [-1,1]){
   const v=(i,r,z)=>[X+s*(1.46+r*Math.sin(i*Math.PI/2)+8.82),H+10.03+10.03*Math.cos(i*Math.PI/2),z];
   for(let i=0;i<4;i++){
    for(let z of [-430,-432.2]){
     beam(v(i,5.66,z),v(i+1,5.66,z),.55,iron,0,2,'cube');
     beam(v(i,4.69,z),v(i+1,4.69,z),.093,bronze,0,4);
     beam(v(i,4.45,z+.22),v(i+1,4.45,z+.22),.057,s===1?honey:ivory,2.74);
    }
    for(let k=0;k<8;k++){
     const r=k/8,a=v(i,5.66,-430),b=v(i+1,5.66,-430),c=a.map((n,j)=>n+(b[j]-n)*r);
     beam(c,[c[0],c[1],-432.2],.11,bronze,0,4,'cube')
    }
   }
   let px=X+s*10.28;
   block(px-1.62,px+1.62,-432.93,-429.33);
   for(const s of [-1,1])barrier([px-1.71,-431.14+s*1.98],[px+1.71,-431.14+s*1.98],H,H+1.39);
   box(px,H+.71,-431.14,3.43,1.4,3.98,iron,0,3);
   box(px,H+1.42,-431.14,3.31,.033,3.91,honey,1.26)
 }
 barrier([X-6.18,-429.2],[X+6.18,-429.2],H+8.98,H+11.101);
 box(X,H+10.04,-429.2,12.38,2.14,.38,iron,0,2);
 ads.sign(X,H+10.04,-428.998,11.74,2,1,'DOWNTOWN','THE UPPER CITY',0,9);
 ads.sign(X,H+10.04,-429.402,11.74,2,-1,'DOWNTOWN','THE UPPER CITY',0,9);
 for(let i=-4;i<=4;i++){
   const x=X+i*16;
   for(const side of [-1,1])for(let j=0;j<11;j++){
    let xx=x-7.18+j*1.4;
    if(Math.abs(xx-X)<9.5)continue;
    box(xx,H+.012,-420+side*4.5,j%4===0?1.31:.47,.013,.04,j%4===0?ivory:bronze,j%4===0?.49:0)
   }
 }
 for(const z of [-412.34,-427.44]){
  for(let j=0;j<12;j++){
    const x=-219+14.8*j;if(Math.abs(x-X)<14||Math.abs(x+88)<8)continue;
    block(x-.22,x+.22,z-.23,z+.23);
    rod(x,H+2.22,z,.076,4.44,bronze,0,4);
    box(x,H+.38,z,.26,.76,.28,granite,0,3);
    const s=z< -420?1:-1;
    beam([x,H+4.4,z],[x,H+5.36,z+1.26*s],.098,iron,0,2,'cube');
    beam([x,H+4.412,z+s*.08],[x,H+5.27,z+1.247*s],.047,ivory,4.26);
    box(x,H+4.033,z,.113,.32,.117,honey,2.13);
  }
 }
 const level03=mezzanine(scene,block,map,district);
 const clockShop=epoch(scene,block,map);
 const scopes=solClub(scene);
 const bloom=nursery(scene,map);
 ads.flush();forms.flush();district.finish();
 const main=f.flush(),near=detail.flush();
 wireLights(detail,district.lights);
 return (t,camera)=>{
   cast.pulse.value=t;
   bloom(t,camera);
   main(t,camera);
   level03(t,camera);
   clockShop(t,camera);
   scopes(t,camera);
   projector.tick(t,camera);
   const p=camera.position;
   detail.root.visible=Math.hypot(p.x+137,p.z+423.5,p.y-7)<207;
   if(detail.root.visible){near(t,camera);district.tick(t,camera)}
 }
}
