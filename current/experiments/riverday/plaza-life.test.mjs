// Use the playable document. Clocks jump without advancing the animation
// counter, then an entire walk is sampled for collisions and hand contact.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('plaza-life','?still&seed=331');
try{
 report.result=await tab.evaluate(()=>{
    const {who:r,ground,aim,model,cal,draw}=river;
    const {camera,game:g}=model,V=camera.position.constructor;
    const check=(ok,reason)=>{if(!ok)throw Error(reason+' '+ground.reason)};
    const plaza=g.company.filter(o=>o.area==='plaza');
    const view=aim(-350,4.91,-1021,-350,32,-1110,75,.88);
    const wet=cal.report(0,'auric').e.peak;
    const clocks=[],c=cal.sample(2174,'auric');
    for(const minute of [2174,1169,wet,1380,2174]){
       draw(view,minute,12);
       const visible=plaza.filter(o=>o.root.visible);
       check(new Set(visible.map(o=>o.name)).size===visible.length,'two bodies for one person');
       const seated=visible.filter(o=>o.rest),under=seated.filter(o=>o.cover);
       check(seated.length>=.4*visible.length,'seats at '+minute);
       clocks.push([visible.length,seated.length,under.length])
    }
    const carrier=plaza.find(o=>o.name==='Basil');
    const testSpot=(x,z,k,q=.324)=>check(Number.isFinite(ground.probe(x,z,'street',3.24,q)),k+' blocked '+[x,z]);
    let steps=0,turns=0,nearest=Infinity;
    for(const m of [2174,wet]){
       const state=cal.sample(m,'auric');
       const actors=plaza.filter(a=>a.visible(state));
       for(let t=0;t<181;t+=.143){
          const sites=[];
          for(const actor of actors){
             const {x,y,z,yaw}=actor.pose(t);
             check(Number.isFinite(x+y+z+yaw),actor.name+' pose');
             sites.push([x,z]);
             if(actor.rest)continue;
             testSpot(x,z,actor.name);steps++;
             if(actor!==carrier)continue;
             const u=Math.cos(yaw),v=Math.sin(yaw);
             sites.push([x+v,z+u]);
             for(let s of [-.253,.253])for(let d of [.704,1.318])
                testSpot(x+s*u+d*v,z-s*v+d*u,'tyre',.084)
          }
          for(let i=1;i<sites.length;i++)for(let j=0;j<i;j++)
             nearest=Math.min(nearest,Math.hypot(sites[i][0]-sites[j][0],sites[i][1]-sites[j][1]))
       }
    }
    check(nearest>.55,'overlapping residents '+nearest);
    // Measure the palm against the bar, including both turns. The wrist
    // landmark is 17 mm above and 66 mm behind the gripping surface.
    let error=0;
    const root=carrier.root;
    for(let t=0;t<74;t+=.197){
       const q=carrier.pose(t);camera.position.set(q.x,5,q.z+5);
       carrier.draw(c,t);root.updateMatrixWorld(true);
       if(q.curve)turns++;
       for(const side of [-1,1]){
          const key=root.name+(side<0?'_R_Wrist':'_L_Wrist');
          const wrist=root.worldToLocal(root.getObjectByName(key).getWorldPosition(new V()));
          error=Math.max(error,wrist.distanceTo(new V(side*.176,1.02,.345)))
       }
       for(const axle of ['caster','rear'])for(const side of [-1,1]){
          const wheel=root.getObjectByName('Apricot · '+axle+' '+side);
          check(Math.abs(wheel.position.y-(axle==='rear'?.162:.124))<.001,'wheel on the paving')
       }
    }
    const go=(x,z)=>check(r.place({x,z,a:0,b:0,fov:63,shift:.543}),'arrival');
    go(-369.421,-1038.863);
    check(r.action()?.label.includes('三个塔顶'),'missing picture');
    r.use();check(r.kept.threeRoofs,'first inscription');
    r.use();check(!r.kept.threeRoofs,'second inscription');
    for(const [x,z]of [[-368.41,-1042],[-331.57,-1053.223]]){
       go(x,z);draw(r.view(),2174,12);
       check(r.action()?.label==='在金塔前休息','middle seat');r.use();
       draw(r.view(),wet,12);check(r.mode==='sit'&&g.taken,'reserved through shower');
       for(const a of plaza.filter(o=>o.root.visible)){
          const pt=a.root.position;
          check(Math.hypot(pt.x-r.p.x,pt.z-r.p.z)>.5,'someone on the player')
       }
       r.use();check(!g.taken&&r.mode==='walk','stand up')
    }
    for(let z=-1021;z>=-1099;z-=.15)testSpot(-350,z,'public path');
    return {clocks,steps,turns,nearest,error}
 });
 const {clocks,steps,turns,error}=report.result;
 console.log(JSON.stringify(report.result));
 assert.deepEqual(clocks,[[14,6,4],[10,5,4],[9,6,6],[2,1,0],[14,6,4]]);
 assert(steps>10000&&turns>50&&error<.012);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
