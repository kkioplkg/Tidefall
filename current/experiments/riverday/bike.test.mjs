import assert from 'node:assert/strict';
import fs from 'node:fs';
import {start} from './look.mjs';
const cameras=JSON.parse(fs.readFileSync('design/cameras.json','utf8'));
process.env.HTML??='play/current.html';process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('elm-spokes','?still&seed=331');
try{
 const out=await tab.evaluate(v=>{
    const {model:{game:g},aim,draw,ground,cal}=river;
    const o=g.pushing,{bike,root,position,held,tick}=o;
    const {abs,max,min,cos,sin,hypot}=Math;
    const check=(yes,name)=>{if(!yes)throw Error(name)};
    // Light a special walker before ordinary visitors are allocated
    // for Sapphire. A shared cloned uniform would break the second draw.
    let changes=0;
    for(let i=0;i<3;i++){
       for(let key of ['elm-push','sapphire','lime-court','farm-pick','elm-mark']){
          const shot=draw(aim(...v[key]),[2174,1169,2174][i],12+i);
          check(shot.triangles>0,'draw '+key);
          changes++
       }
    }
    const eye=g.camera.position,saved=eye.clone(),q=cal.sample(2174,'auric');
    const vec=()=>eye.clone(),fingers=root.getObjectByName('Olivier_L_Curl');
    const hand=vec(),grip=vec(),grounding=vec();
    let samples=0,discrepancy=0,gap=0,lift=0,nearest=Infinity,count=0,travel=0;
    const first=position(0);
    for(let i=0;i<=1800;i++){
       const t=i*.51,w=position(t);
       for(const [dx,dz] of [[0,0],[.483,-.659],[.483,.429]]){
          const x=w.x+dx*cos(w.yaw)+dz*sin(w.yaw),z=w.z+dz*cos(w.yaw)-dx*sin(w.yaw);
          const land=ground.probe(x,z,'street',3.24,dx?.171:.37);
          check(land!=null,'curb '+JSON.stringify([w.x,w.z,t,ground.reason]));
          nearest=min(nearest,land);
          count++
       }
       if(i%9===0){
          eye.set(w.x-4,w.y+1.67,w.z+1);
          tick(q,t);
          check(root.visible,'visible');
          gap=max(gap,held.getWorldPosition(grip).distanceTo(fingers.getWorldPosition(hand)));
          for(let wheel of bike.wheels){
             lift=max(lift,abs(wheel.getWorldPosition(grounding).y-w.y-bike.radius));
             discrepancy=max(discrepancy,abs(-wheel.rotation.z*bike.radius-w.distance))
          }
          samples++
       }
       travel=w.distance-first.distance
    }
    check(!o.present({...q,rain:.29})&&!o.present({...q,m:21*60}),'rain & night');
    eye.copy(saved);
    draw(aim(...v.pier),2174,12);
    return {travel,changes,samples,gap,lift,discrepancy,count,nearest}
 },cameras);
 console.log(JSON.stringify(out));
 assert(out.count===5403&&out.samples===201&&out.travel>860);
 assert(out.gap<.017&&out.lift<.006&&out.discrepancy<.001);
 assert.equal(report.issues.length,0)
}finally{await finish()}
