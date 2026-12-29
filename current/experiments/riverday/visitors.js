// Residents and walkers use the same poses at every distance. Below a
// few dozen pixels, merge the small fittings and simplify the skinned body.
import * as T from 'three';
import {makePromenade} from '../../migration/People/Promenade/Promenade.mjs';
import {localBody} from './parade.js';
import {footing} from './footing.js';
import {frame} from './mesh.js';
import {gauge,road,link} from './layout.js';
import {thread} from './boulevard.js';
import {ease,clamp} from './weather.js';
const {PI,cos,sin,hypot,max,min,abs,round,floor}=Math;
const coarse=new Map();
function farBody(root,key,bodies){
 let model=coarse.get(key);
 if(!model){
    const p=[],n=[],c=[],w=[],s=[],idx=[];
    for(let part of bodies){
       if(/Gaze|Fastener/.test(part.name))continue;
       const map=new Map(),g=part.geometry,aa=g.attributes;
       const f=/Strand|Contour/.test(part.name)?23.7:16.1;
       const to=new Uint16Array(aa.position.count),p0=aa.position.array,C=aa.color.array;
       for(let i=0;i<to.length;i++){
          const j=i*3,k=i*4;
          const a=round(p0[j]*f),b=round(p0[j+1]*f),d=round(p0[j+2]*f);
          const code=a+b*512+d*262144;
          let v=map.get(code);
          if(v===undefined){
             v=p.length/3;map.set(code,v);
             p.push(p0[j],p0[j+1],p0[j+2]);
             c.push(C[j],C[j+1],C[j+2]);
             n.push(0,0,0);
             for(let m=0;m<4;m++){s.push(aa.skinIndex.array[k+m]);w.push(aa.skinWeight.array[k+m])}
          }
          for(let m=0;m<3;m++)n[3*v+m]+=aa.normal.array[j+m];
          to[i]=v
       }
       const seen=new Set(),u=g.index.array;
       for(let j=0;j<u.length;j+=3){
          const a=to[u[j]],b=to[u[j+1]],d=to[u[j+2]];
          if(a===b||b===d||a===d)continue;
          const k=a+b*32768+d*1073741824;
          if(!seen.has(k)){idx.push(a,b,d);seen.add(k)}
       }
    }
    const g=new T.BufferGeometry();
    for(let [name,data,itemSize] of [['position',p,3],['normal',n,3],['color',c,3],['skinWeight',w,4]])
       g.setAttribute(name,new T.Float32BufferAttribute(data,itemSize));
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(s,4));
    g.setIndex(idx);g.normalizeNormals();g.computeBoundingSphere();model=g;coarse.set(key,model)
 }
 const o=new T.SkinnedMesh(model,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83}));
 o.name=key+' · across the street';root.add(o);o.bind(bodies[0].skeleton,bodies[0].bindMatrix);
 o.frustumCulled=false;o.visible=false;
 return o
}
const disc=new T.PlaneGeometry(.862,.984);
export function contact(p){
 if(!p.feet){
    const W=48,tex=new Uint8Array(W*W*4);
    for(let i=0;i<W*W;i++){
       const r=hypot(i%W+.5-24,floor(i/W)+.5-24)/24;
       tex[i*4+3]=round(151*(1-ease(0,1,r)))
    }
    const map=new T.DataTexture(tex,W,W);map.needsUpdate=true;map.magFilter=map.minFilter=T.LinearFilter;
    p.feet=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})
 }
 let o=new T.Mesh(disc,p.feet);o.rotation.x=-PI*.5;o.renderOrder=5;
 p.scene.add(o);return o
}
// Short pauses at both ends. The integrated speed is also the exact
// metre phase for each foot. Time can jump backwards in photo mode.
export function promenadePosition(job,t){
 const {route,a,b,v,pace,offset}=job;
 const span=b-a,leg=span/pace+1.5,wait=job.wait??6.76;
 const n=leg+wait,local=(t+offset)/n,k=floor(local),f=(local-k)*n;
 const reverse=(k&1)!==0,u=min(f,max(0,leg-f)),m=min(1,u/1.5);
 let s=pace*(1.5*(m**3-.5*m**4)+max(0,u-1.5));
 if(f>leg*.5)s=span-s;
 const j=a+(reverse?span-s:s),t0=route.at(j);
 const angle=ease(leg+wait*.59,leg+wait*.911,f)*PI;
 const bias=cos(angle)*(reverse?-1:1);
 const [x,z]=t0.at(0,v+(job.width||0)*bias);
 const yaw=t0.a+PI*.5+(reverse?PI:0)+angle;
 const watch=ease(leg-.563,leg+1.188,f)*(1.-ease(leg+wait*.496,leg+wait*.813,f));
 const look=sin((offset+t)*.572)*.13-.91*watch*(reverse?-1:1);
 return {x,z,yaw,y:job.height?job.height(j):job.y,distance:k*span+s,speed:pace*ease(.0,1.,m),watch,look}
}
function party(p){
 const jobs=[],pool={},nearby=[],residents=[];
 const lawn=p.trails[1];
 const old=thread(gauge.filter(([s])=>s>=17&&s<430).map(([s,l,r])=>[r,-s]),false),quay=p.riverwalk;
 const linkway=thread([link.at(0),link.at(link.len)],false);
 const plan=(route,a,b,v,y,person,pace,offset,options={})=>{
    const s={route,a,b,v,y,person,pace,offset,...options};
    jobs.push(s);return s
 };
 const O=road+.027,J=road+.058;
 plan(old,7,179,2.347,O,'reader',1.036,8.61,{width:.294});
 plan(old,16,226,7.661,O,'neighbour',1.305,118.744,{width:.347});
 plan(old,81,343,1.924,O,'elder',.908,182.29,{width:.361});
 plan(old,241,old.len-3,3.177,O,'neighbour',1.173,259.671);
 for(let [i,person]of ['neighbour','elder','reader'].entries()){
    plan(linkway,4.122,link.len-4.191,[-3.851,3.774,-1.474][i],0,person,[1.264,.837,.975][i],[172,69,1.947][i],
      {height:s=>link.level(s)+.058,width:.352})
 }
 const e=quay.sections.reduce((a,b)=>abs(b.z+1007)<abs(a.z+1007)?b:a).s;
 for(let i=0;i<9;i++){
    const d=e+(i-3)*143.784;
    const left=max(5,d-118),right=min(quay.len-5,d+174);
    if(right-left<65)continue;
    plan(quay,left,right,[-.873,.327,-.308][i%3],J,
       ['neighbour','reader','elder'][i%3],1.1+.255*cos(i*2.106),
       [87.46,197.162,120.887,92.261,66.128,36.701,184.14,107.36,175.738][i],{width:.167});
 }
 for(let i=0;i<7;i++){
    const a=lawn.len*i/7;
    plan(lawn,a+1,a+lawn.len/7-1,i%2?.791:-.952,road+.079,['elder','neighbour','reader'][i%3],.996+.196*sin(i*5.134),i*121.87,{width:.396})
 }
 const circuit=p.willowGarden.ways[0];
 // A pair come up from the apartment gate together. The other two
 // pass them in the outside lane, stopping where the path opens out.
 for(let [v,person,pace,t0,lo,hi] of [
    [.33,'neighbour',1.067,24.4,.009,.544],[1.39,'reader',1.067,24.9,.009,.544],
    [-.862,'elder',.901,90.4,.042,.819],[-1.03,'neighbour',1.291,133.86,.838,.997]
 ])plan(circuit,circuit.len*lo,circuit.len*hi,v,road+.031,person,pace,t0,{width:.135});
 const port=p.porticoes.find(o=>o.museum);
 if(port){
    // The starship is just above the child's eye. First she catches
    // sight of the bow, then turns back to watch Edda's reaction.
    const F=port.F,A=frame(...F.at(-5.197,-2.072),F.a+1.676);
    for(let [person,s,x0] of [['elder',-.452,-.084],['child',.443,.114]]){
       const [x,z]=A.at(s,x0);
       const key={x,z,y:road+.063,yaw:A.a+(person==='child'?.173:.196),speed:0,distance:4.89,watch:1};
       p.props.push({x,z,r:.236,label:'展厅访客'});
       residents.push({person,spot:key})
    }
 }
 // A shop can contribute a few timed encounters without owning a
 // permanent character rig. Only nearby, on-duty people enter the pool.
 for(const role of p.neighbours||[])(role.spot?residents:jobs).push(role);
 return {jobs,residents,pool,nearby}
}
// The imported rig shares its source materials. Clone before the first
// local light is attached, including for actors not drawn from this pool.
export function walker(person='neighbour'){
 const actor=makePromenade(T,{person,arrival:4.89});
 actor.root.traverse(o=>{
    if(!o.isMesh)return;
    o.material=o.material.clone();
    delete o.material.userData.linnFill
 });
 return actor
}
export function visitors(p){
 const {jobs,residents,pool,nearby}=party(p);
 function newcomer(person){
    const actor=walker(person),root=actor.root;
    const bodies=[];root.traverse(k=>{if(k.isMesh)bodies.push(k)});
    const far=farBody(root,person,bodies);
    for(let m of bodies)m.frustumCulled=false;
    const shade=localBody(p,root,.179);
    root.traverse(o=>{if(o.isMesh)o.castShadow=false});
    p.scene.add(root);
    const shadeFloor=contact(p);root.visible=shadeFloor.visible=false;
    return {actor,root,bodies,shadow:footing(p,root),far,shade,shadeFloor,last:-1e3}
 }
 for(let k of ['neighbour','elder','child','reader'])pool[k]=[newcomer(k)];
 const show=(visitor,o,q,t,room,d)=>{
    const {actor,root,bodies,far,shade,shadeFloor}=visitor;
    root.visible=true;
    const detail=d<(o.job.range??(room?36:21))**2;
    root.position.set(o.x,o.y,o.z);root.rotation.y=o.yaw;
    shadeFloor.visible=d<48**2;
    shadeFloor.position.set(o.x,o.y+.008,o.z);
    for(let m of bodies)m.visible=detail;
    far.visible=!detail;
    if(abs(visitor.last-t)>(detail?.008:d>63**2?.099:.047)||visitor.job!==o.job||visitor.detail!==detail){
       shade(q);
       if(room){
          o.look=(o.job.focus??(o.job.person==='elder'?.956:-.956))*(.064+.936*ease(.12,.71,sin(t*.612+.295)));
          // Warm light from the boat vitrine.
          for(let m of bodies)m.material.userData.linnFill?.value.multiplyScalar(o.job.fill??2.078)
       }
       actor.tick(room?t+(o.job.offset??3.42):t+o.job.offset,o);
       visitor.last=t;visitor.job=o.job;visitor.detail=detail;
    }
    visitor.shadow.place(q,o.y,!!o.job.height,room);
 };
 p.ticks.push((q,t,quality)=>{
    nearby.length=0;
    const eye=p.camera.position;
    if(eye.y<139){
       const consider=(o,job,room=false)=>{
          const d=(o.x-eye.x)**2+(o.y-eye.y)**2+(o.z-eye.z)**2;
          if(d<(job.horizon??(room?59:131))**2)nearby.push({job,d,o:{...o,job},room})
       };
       for(let k of residents)if(!k.present||k.present(q))consider(k.spot,k,true);
       if(q.m>292&&q.m<1419)for(let [i,k]of jobs.entries()){
          if(k.present?!k.present(q):(q.rain>.065||q.m<373||q.m>1357)&&i%4!==1)continue;
          consider(promenadePosition(k,t),k)
       }
    }
    nearby.sort((a,b)=>a.d-b.d);
    for(let list of Object.values(pool))for(let actor of list)actor.root.visible=actor.shadow.o.visible=actor.shadeFloor.visible=false;
    for(let info of nearby){
       const {job,d,o,room}=info,list=pool[job.person];
       let obj=list.find(a=>a.job===job&&!a.root.visible)||list.find(a=>!a.root.visible);
       if(!obj){obj=newcomer(job.person);list.push(obj)}
       show(obj,o,q,t,room,d)
    }
 });
 p.visitors={jobs,residents,pool,nearby,position:promenadePosition}
}
