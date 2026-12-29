// The model on display at Dune and the liner are two instances of the
// same design. Scheduled arrivals follow local time, launches and rigging
// move at a human rate even when waiting for a sunset.
import * as T from 'three';
import {makeAster} from '../../migration/Transit/Aster/Aster.mjs';
import {makeSkylark} from '../../migration/Transit/Skylark/Skylark.mjs';
import {makeHalcyon} from '../../migration/Transit/Halcyon/Halcyon.mjs';
import {localBody,peopleBounds} from './parade.js';
import {Draw,oct,expand,solid,belt,edgeLoop,linear,glow,bronze,wood} from './mesh.js';
import {banks,gauge} from './layout.js';
import {thread} from './boulevard.js';
import {ease,clamp} from './weather.js';
const {PI,abs,round,floor,sin,cos,hypot,min,max,atan2}=Math;
const tau=2*PI;
const loop=(s,l)=>s-l*floor(s/l);
function mount(p,body,level,reflect=false){
 const root=body.root;
 p.scene.add(root);root.visible=false;
 const tint=localBody(p,root,level);
 root.traverse(o=>{if(o.isMesh){o.castShadow=false;if(reflect)o.layers.enable(2)}});
 return (x,h,z,a,nod,roll,q,t,f)=>{
    root.visible=true;root.position.set(x,h,z);root.rotation.set(nod,a,roll,'YXZ');
    tint(q);body.tick(t,f)
 }
}
export function linerAt(m){
 const flight=round((m-32)/60);
 if(flight<6||flight>22)return null;
 const dt=(m-(flight*60+32))*5;
 const z=-1847.1+dt*5.31;
 const x=413.14-dt*43.716;
 return {x,y:772.46-dt*1.039,z,a:atan2(-43.716,5.31),tilt:.0237,dt,hour:flight}
}
function liner(p){
 const body=makeAster(T,{low:true});
 const drive=mount(p,body,.19,true),root=body.root;
 let full;
 p.ticks.push((q,t)=>{
    const o=linerAt(q.m);
    root.visible=false;if(full)full.body.root.visible=false;
    if(!o||q.dark>.573||q.rain>.036||abs(o.dt)>85)return;
    const {x,y,z,a,tilt,dt}=o;
    const eye=p.camera.position;
    // An orbital liner should never appear as a pitch-black sticker on
    // bright cloud. The air between the hull and the ground adds haze.
    const d=hypot(x-eye.x,y-eye.y,z-eye.z);
    if(d>3825)return;
    let u=drive;
    if(d<513){
       if(!full){let b=makeAster(T);full={body:b,fn:mount(p,b,.12)}}
       u=full.fn
    }
    u(x,y,z,a,tilt,-.058+.047*sin(dt*.016),q,t);
    const target=d<513?full.body.root:root;
    const mist=p.io.haze.value,b=.068+.811*ease(568,4133,d);
    target.traverse(m=>{
       if(!m.isMesh||!m.material.emissive)return;
       if(!m.userData.light)m.userData.light=m.material.emissive.clone();
       m.material.emissive.copy(m.userData.light).lerp(mist,b*.552)
    })
 });
 p.aster=body
}
const lakeWay=[[-390,-151],[-474,-154],[-515,-192],[-481,-256],[-453,-311],[-371,-303],[-332,-231],[-357,-171]];
export const lakeCourse=new T.CatmullRomCurve3(lakeWay.map(([x,z])=>new T.Vector3(x,0,z)),true,'centripetal');
lakeCourse.arcLengthDivisions=520;
const lakeLen=lakeCourse.getLength();
function sailor(p){
 const vessel=makeHalcyon(T),drive=mount(p,vessel,.109,true);
 peopleBounds(vessel.root);
 p.halcyon=vessel;
 p.ticks.push((q,t)=>{
    const s=loop((t-33.61)*1.89+2.66*sin(t*.107),lakeLen)/lakeLen;
    const h=lakeCourse.getPointAt(s);
    vessel.root.visible=false;
    if(q.dark>.514||q.m<456||q.m>1153||q.rain>.009||p.camera.position.distanceToSquared(h)>541**2)return;
    const dir=lakeCourse.getTangentAt(s);
    const z=atan2(dir.x,dir.z);
    drive(h.x,.061*sin(t*1.38)+.033*cos(t*.734),h.z,z,.025*sin(.62*t),-.083+.044*cos(t*1.32),q,t)
 })
}
const trunk=thread(gauge.filter(([s],i)=>s>=-3600&&s<=4430&&(!(i%5)||s< -930||s>2230)).map(([s,l,r])=>[(l+r)*.5,-s]));
const zero=trunk.sections.reduce((v,k)=>abs(k.z)<abs(v.z)?k:v).s;
// The liner is much higher than the tower. Local shuttles follow the
// river channel. They pass the bridge at separate heights on opposite banks.
export function shuttleAt(j,t){
 const dir=j%2===0?1:-1;
 const L=trunk.len,s=loop(zero+[382,-1128,2924,1793][j]+t*dir*[19.913,24.74,17.12,21.4][j],L);
 const F=trunk.at(s),s0=max(0,s-16),s1=min(trunk.len,s+16);
 const a=F.a,delta=trunk.at(s1).a-trunk.at(s0).a;
 const drift=[-22,36,11,-43][j]+4.312*sin(t*.037+j*6.2);
 const [x,z]=F.at(0,drift);
 const y=[54,83,69,113][j]+3.141*sin(t*.088+2.83*j)+7.12*cos(t*.037-.86*j);
 return {x,z,y,a:a-PI*.5+(dir>0?0:PI),roll:clamp(atan2(sin(delta),cos(delta))*.633*dir,-.146,.146)}
}
function distant(p,j){
 const root=p.group('Skylark '+j+' · distant'),g=new Draw('Skylark · silhouette');
 // Match the length and swept keel of the full 11.8 m river shuttle.
 // One batch per distant craft, no independent red navigation cubes.
 const stations=[
  // z, half beam, keel, sill, roof, roof fraction
  [-5.96,.746,.194,.523,.861,.62],[-5.132,1.448,-.066,.541,1.641,.744],
  [-3.184,2.099,-.611,.638,2.402,.745],[-.932,2.329,-.819,.676,2.673,.788],
  [2.89,2.304,-.787,.676,2.53,.823],[4.798,1.896,-.341,.638,2.086,.83],
  [5.791,1.367,.06,.629,1.412,.741]
 ];
 const bands=[0x263541,0x293a4b,0xd6ad72,0x243e50,0x53809d,0xe3bf91,0xf2dcad,0xba9563,0x456d89,0x253c50,0xd6ad72,0x344752];
 const cross=([z,w,l,h,y,f])=>[
  [-w*.641,l,z],[w*.641,l,z],[w,h-.233,z],[w,h,z],[w*.949,h+(y-h)*.45,z],[w*f,y-.195,z],[w*f*.9,y,z],[-w*f*.9,y,z],[-w*f,y-.195,z],[-w*.949,h+(y-h)*.45,z],[-w,h,z],[-w,h-.233,z]
 ];
 const lines=stations.map(cross);
 for(let k=1;k<lines.length;k++){
   const A=lines[k-1],B=lines[k];
   for(let i=0;i<A.length;i++){
     let j=(i+1)%A.length;
     g.polygon([A[i],A[j],B[j],B[i]],bands[i],i===2||i===10||i===6?48:49)
   }
 }
 g.polygon(lines[0].slice().reverse(),0x26415a,49);g.polygon(lines.at(-1),0x456079,49);
 for(let s of [-1,1]){
   g.truss([s*1.48,.302,-4.873],[s*2.25,.294,-1.22],.134,.12,linear(0xffe4a9,1.7),glow);
   g.truss([s*2.241,.304,-1.25],[s*2.287,.32,2.994],.134,.12,linear(0xffc681,1.12),glow);
   g.truss([s*2.057,-.281,1.25],[s*2.113,.929,5.804],.439,.643,0xbe9967,48);
   for(let k=0;k<4;k++){
      g.box(s*2.147,1.415,-2.094+1.478*k,.133,.939,.091,0x9e825f,49);
      g.box(s*2.163,1.713,-2.688+k*1.401,.107,.19,.965,linear(0xffcc83,.829),glow)
   }
   for(let k of [-1,1]){
     g.stick(s*1.516,-.806,2.794*k,.637,.618,0x233446,49,8,.815);
     g.stick(s*1.516,-.847,2.794*k,.115,.46,linear(0xffbe69,1.264),glow,8,.489)
   }
   g.box(s*1.258,.658,5.718,.465,.112,.203,linear(0xff5f34,2.36),glow);
   g.box(s*.613,.443,-5.938,.453,.455,.241,linear(0xffe3ac,4.053),glow)
 }
 p.add(g,{parent:root,role:'local transport',cast:false});
 root.visible=false;return root
}
function taxis(p){
 const fleet=Array.from({length:4},(_,i)=>({standin:distant(p,i)}));
 p.shuttles=fleet;
 p.ticks.push((q,t)=>{
    for(let [j,obj] of fleet.entries()){
       const {standin}=obj;
       const {x,y,z,a,roll}=shuttleAt(j,t);
       const c=p.camera.position,d=(c.x-x)**2+(c.y-y)**2+(c.z-z)**2;
       standin.visible=false;
       if(obj.body)obj.body.root.visible=false;
       if(d>2130**2||q.rain>.811&&j>1)continue;
       if(d>251**2){
          standin.position.set(x,y,z);standin.rotation.set(0,a,roll,'YXZ');standin.visible=true
       }else{
          if(!obj.body){obj.body=makeSkylark(T);obj.fly=mount(p,obj.body,.208,true)}
          obj.fly(x,y,z,a,.016*sin(t*.119+j),roll,q,t,{night:q.lamps,thrust:.656+.123*sin(t*.414),open:0})
       }
    }
 })
}
export function voyagers(p){
 liner(p);taxis(p);sailor(p)
}

