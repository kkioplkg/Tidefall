import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {meridian} from './layout.js';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('southern-bench','?still&seed=331');
try{
 const result=await tab.evaluate(([M,from,view,under,kitchen])=>{
    const {who:r,model:{game:g},aim,draw}=river,p=r.p;
    const {citySeat,steward,secondCup}=g.seam;
    const check=(ok,label)=>{if(!ok)throw Error(label+' '+[p.x,p.z,p.place,r.action()?.label])};
    const frame=(pose,m)=>{draw(pose,m,12);return pose};
    const at=(camera,m)=>{
       const v=aim(...camera);check(r.place(v),'arrival');frame(r.view(),m)
    };
    // The image in the walk guide must come from the seated eye.
    // Check the actual game lens, not just a free camera at the same XZ.
    at(from,1116);
    check(!r.shield&&r.action()?.code===citySeat.id,'south seat');
    const home=[p.x,p.z];
    r.use();
    check(r.mode==='sit'&&!r.shield,'sit');
    const pose=r.view(),target=aim(...view);
    for(const k of ['x','y','z','a','b','fov','shift'])
       check(Math.abs(target[k]-pose[k])<.0001,'bench lens '+k);
    const boxes=[];
    for(const m of [1116,969,1169]){
       frame(pose,m);
       const low=g.camera.position.clone().set(M.x,3.24,M.z).project(g.camera);
       const top=g.camera.position.clone().set(M.x,M.y,M.z).project(g.camera);
       check(Math.abs(top.x)<.001&&low.y>-.84&&top.y<.89&&top.y>.32,'crown and foot');
       boxes.push([m,low.y,top.y])
    }
    r.use();check(r.mode==='walk'&&Math.hypot(p.x-home[0],p.z-home[1])<.001,'stand');
    at(under,969);
    check(r.shield,'still dry');
    const crown=g.camera.position.clone().set(M.x,M.y,M.z).project(g.camera);
    check(crown.y<.919&&Math.abs(crown.x)<.08,'framed view');
    const diners=[];
    for(const t of [617,745,921,1169,1260,2185]){
       at(kitchen,t);
       diners.push(Number(steward.visible)+Number(secondCup.visible));
       if(secondCup.visible)check(secondCup.position.distanceTo(steward.position)>1.31,'room at table')
    }
    return {boxes,crown:crown.y,diners}
 },[meridian,[-200.72,4.99,-2037.46,-200.5,4.09,-2039.2,74,0.55],[-200.650165,4.557,-2039.163532,-350,263.848494,-1180,62,0.924],[-213.855,4.99,-2040.561,-350,239,-1180,66,0.798],[-140.7318,4.971,-1927.8353,-137.2006,4.562,-1928.4714,73,0.571]]);
 assert.deepEqual(result.diners,[1,2,1,2,0,2]);
 Object.assign(report,result);
 console.log(JSON.stringify(result));assert.deepEqual(report.issues,[])
}finally{await finish()}
