import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {meridian as M} from './layout.js';
import {ridePath} from './salon.js';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('meridian-flight','?still&seed=331');
try{
 const path=Array.from({length:568},(_,i)=>[4+i,ridePath(4+i)]);
 const result=await tab.evaluate(([M,path])=>{
    const {who:r,model:{game:g}}=river,p=r.p;
    const {ceiling,move}=r.skyline;
    const height=(u,v)=>ceiling(M.x+u,M.z+v);
    const check=(ok,name)=>{if(!ok)throw Error(name)};
    // Independent checks on the rendered faces. Include the centroid of
    // every triangle; sampling only the outline misses the wide floor slabs.
    let checked=0,first,missing=0;
    function sample(x,y,z){
       if(y<46)return;
       checked++;
       const h=ceiling(x,z);
       if(h<y+1.65){missing++;first??=[x,y,z,h]}
    }
    for(const o of g.list){
       if(!['gold','gold-openings','meridian-life'].includes(o.userData.role))continue;
       const pos=o.geometry.getAttribute('position'),idx=o.geometry.index.array;
       for(let i=0;i<pos.count;i++)sample(pos.getX(i),pos.getY(i),pos.getZ(i));
       for(let j=0;j<idx.length;j+=3){
          const a=idx[j],b=idx[j+1],c=idx[j+2];
          sample((pos.getX(a)+pos.getX(b)+pos.getX(c))/3,
            (pos.getY(a)+pos.getY(b)+pos.getY(c))/3,
            (pos.getZ(a)+pos.getZ(b)+pos.getZ(c))/3)
       }
    }
    check(checked>100000&&!missing,'clearance '+missing+' of '+checked+' at '+first);
    for(const [y,z] of path)for(const u of [-2.39,0,2.39])for(const d of [-1.99,0,1.99])
       check(height(u,z+d)>=y+5.25,'moving lift '+[u,y,z+d]);
    // Preserve usable air over each terrace instead of fencing the spire
    // inside one tower-size box.
    const ledges=[[-29,55,205,220],[21,43.1,371,390],[0,-39,371,390],[0,-51,205,210],[0,-47,371,380],[13,51,205,210],[13,46.5,371,380],[20,-51,205,220],[25,4,583,593]];
    for(const [u,v,a,b] of ledges)check(height(u,v)>a&&height(u,v)<b,'ledge '+[u,v,height(u,v)]);
    // Test both sides of each new reveal. The former outer balcony is now
    // clear air. The next slab inwards must arrest a horizontal approach.
    const recesses=[];
    for(const [u,v,y] of [[0,-51,315],[13,51,323]]){
       const e=Math.sign(v),q={x:M.x+u,y,z:M.z+v};
       check(height(u,v)<y,'air over lower terrace '+[u,v,y]);
       const hit=move(q,q.x,M.z+e*39),d=e*(q.z-M.z);
       check(hit.bumped && d>46 && d<50.99 && ceiling(q.x,q.z)<=y,'slab '+[u,v,y,d]);
       recesses.push([u,v,y,d])
    }
    let frame=1,runs=0;
    const stop=[];
    for(const fps of [12,20,30,60,120])for(const [u,y,min,max] of [
       [-29,120,58,68],[0,157,64,80],[21,170,58,68],[0,322,54,64],
       [13,170,58,68],[13,323,46,55],[24,127,58,68],[42,128,58,68],[5,520,39,50]
    ]){
       r.at('plaza',true);r.fly();check(r.airborne,'take off');
       Object.assign(p,{x:M.x+u,z:M.z+85,y,a:0});
       for(let i=0;i<fps;i++)r.update(1/fps,frame+=1/fps,0,1,0,true);
       const z=p.z-M.z;
       check(z>min&&z<max&&p.y===y&&p.y>=ceiling(p.x,p.z),'approach '+[fps,u,y,z,p.y]);
       if(fps===30)stop.push([u,y,+z.toFixed(2)]);
       r.stop();r.update(.05,frame+=.05,0,-1,0,true);
       check(p.z>M.z+z,'reverse');runs++
    }
    let sides=0;
    for(let k=0;k<180;k++){
       const a=k*Math.PI/90;
       for(const y of [84,121,173,215,315,389,531,581]){
          const x=M.x+90*Math.cos(a),z=M.z+90*Math.sin(a);
          if(y<ceiling(x,z))continue;
          const q={x,y,z};
          const m=move(q,M.x+8*Math.sin(a),M.z-8*Math.cos(a));
          check(m.bumped&&ceiling(q.x,q.z)<=y,'glancing '+[k,y,q.x,q.z]);sides++
       }
    }
    for(const [u,v] of ledges){
       r.at('plaza',true);r.fly();
       Object.assign(p,{x:M.x+u,z:M.z+v,y:681});
       for(let j=0;j<124;j++)r.update(.05,frame+=.05,0,0,-1,true);
       check(Math.abs(p.y-height(u,v))<.001,'drop '+[u,v,p.y,height(u,v)])
    }
    check(r.at('summit',true),'roof arrival');
    const origin=[p.x,p.y,p.z];
    r.fly();check(r.airborne&&p.y>=ceiling(p.x,p.z),'roof launch '+[p.x,p.y,p.z,ceiling(p.x,p.z)]);
    r.fly();check(!r.airborne&&Math.hypot(p.x-origin[0],p.y-origin[1],p.z-origin[2])<.001,'roof return');
    return {checked,missing,recesses,lift:path.length*9,runs,stop,sides,drops:ledges.length}
 },[M,path]);
 report.flight=result;
 assert.equal(result.runs,45);assert.ok(result.sides>900);assert.deepEqual(report.issues,[]);
 console.log(JSON.stringify(result))
}finally{await finish()}
