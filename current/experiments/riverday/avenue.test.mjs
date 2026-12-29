import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {boulevard as lane} from './paved-streets.js';
import {whiteElm,pleached,birch} from './street-canopy.js';
assert.equal(lane.width,2.5);
assert.equal(2*lane.half,7);
assert(lane.planting+.75<lane.cycle);
assert(lane.planting-.75>lane.half);
process.env.HTML??='play/current.html';process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('avenue','?still&seed=331');
try{
 const result=await tab.evaluate(({lane,ids})=>{
    const {model:{game:g},who:r,ground,draw}=river;
    const {p}=r,{drive}=g.boulevard,{plantings:h}=g;
    const {hypot,atan2,min,max,abs}=Math;
    const check=(v,msg)=>{if(!v)throw Error(msg+' '+JSON.stringify([p.x,p.z,ground.reason]))};
    let count=0,walked=0,elapsed=0;
    const {start,end,cycle,width}=lane;
    const offsets=[.456,width*.5,width-.456];
    for(let s=start;s<=end;s+=.25)for(let dx of offsets){
       const [x,z]=drive.at(s).at(0,cycle+dx);
       check(ground.probe(x,z,'street',3.24,.384)!=null,'cycle line '+s+' '+dx);
       count++
    }
    function take(path,lo,hi,v){
       const pos=s=>path.at(s).at(0,v),[x,z]=pos(lo);
       check(r.place({x,z,a:0,b:0,fov:66,shift:.57}),'starting point');
       for(let n=0;n<Math.ceil(abs(hi-lo));n++){
          const u=lo+Math.sign(hi-lo)*min(n+1,abs(hi-lo)),[X,Z]=pos(u);
          let idle=0;
          for(let j=0;j<80;j++){
             let x=p.x,z=p.z,L=hypot(x-X,z-Z);
             if(L<.112)break;
             p.a=atan2(x-X,z-Z);
             r.update(1/30,elapsed+=1/30,0,min(1,2.9*L),0,false);
             let d=hypot(p.x-x,p.z-z);
             walked+=d;idle=d<.003?1+idle:0;
             check(idle<21,'stuck at '+u+' offset '+v)
          }
          check(hypot(X-p.x,Z-p.z)<.14,'missed '+u+' offset '+v)
       }
       r.stop()
    }
    take(drive,start,end,cycle+offsets[0]);
    take(drive,end,start,cycle+offsets[2]);
    take(drive,22,end,0);
    const loop=g.trails[1];take(loop,0,loop.len,0);
    const sizes={};
    for(const group of g.treeUnits){
       const id=group.group[0].id;
       if(!ids.includes(id))continue;
       const a=group.levels[0].objects.at(-1).geometry.attributes.position;
       let lo=Infinity,hi=-Infinity,spread=0;
       for(let j=0;j<a.count;j++){
          lo=min(lo,a.getY(j));hi=max(hi,a.getY(j));
          spread=max(spread,hypot(a.getX(j),a.getZ(j)))
       }
       const m=group.group.map(v=>v.m);
       sizes[id]=[group.group.length,hi*min(...m),hi*max(...m),spread,lo];
    }
    // Test actual world-space foliage on both sides, not just the
    // bounding spheres. Each mature crown reaches across the centre.
    const elms=g.treeUnits.find(a=>a.group[0].id===ids[0]);
    const vertices=elms.levels[0].objects.at(-1).geometry.attributes.position;
    let pairs=0,meet=0;
    for(const [s,sign]of h.elms){
       if(sign<0)continue;
       const both=h.elms.filter(t=>t[0]===s);
       if(both.length!==2)continue;pairs++;
       const f=drive.at(s);
       let overlap=0;
       for(const [,side,x,z]of both){
          const e=elms.group.find(t=>t.x===x&&t.z===z).matrix.elements;
          let depth=-Infinity;
          for(let i=0;i<vertices.count;i++){
             const a=vertices.getX(i),b=vertices.getZ(i);
             const X=x+a*e[0]+b*e[8],Z=z+a*e[2]+b*e[10];
             depth=max(depth,-side*((X-f.x)*f.w+(Z-f.z)*f.u))
          }
          if(depth>0)overlap++
       }
       if(overlap===2)meet++
    }
    draw(r.view(),2174,13);
    return {sizes,count,walked,loop:loop.len,pairs,meet,planted:Object.fromEntries(Object.entries(h).map(([k,v])=>[k,v.length]))}
 },{lane,ids:[whiteElm,pleached,birch]});
 console.log(JSON.stringify(result));
 assert(result.pairs>=22&&result.meet===result.pairs);
 assert(result.planted.banks>=3&&result.planted.limes>=12);
 assert(result.sizes[whiteElm][1]>17.9&&result.sizes[whiteElm][2]<22.1);
 assert(result.sizes[pleached][1]>5.51&&result.sizes[pleached][2]<6.92);
 assert.equal(report.issues.length,0)
}finally{await finish()}
