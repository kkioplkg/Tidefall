// Skip the drawing pass. Run the world generation and input resolver
// inside an offline browser. Do not save user data or test against a live tab.
import assert from 'node:assert/strict';
import {start} from '../look.mjs';
import {views} from '../wind/spots.js';
import {tack} from '../wind/skiff.js';
import {cape} from '../coast.js';
process.env.HTML||='qa/riverday/reach/walk.html';
process.env.TF_GPU||='discrete';
const {p,report,finish}=await start(process.argv[2]||'reach-coast','?still&seed=331');
try{
 const samples=Array.from({length:1811},(_,n)=>tack(cape,n*.2));
 report.land=await p.evaluate(({C,views,samples})=>{
    const {abs,hypot,min,max,cos,sin}=Math;
    const {model:{game:g},ground:G,who:r}=river,fail=[],notes=[];
    const expect=(ok,...errors)=>{if(!ok&&fail.length<16)fail.push(errors)};
    const result={fail,notes};
    for(let {id,v} of views){
       const ok=r.at(id,true),b=r.view();
       expect(ok&&r.p.level==='street'&&hypot(v.x-b.x,v.y-b.y,v.z-b.z)<.001,'entry',id,b);
       notes.push({id,eye:b.y,ground:r.p.h});
       const old=r.save();
       r.fly();r.update(.1,0,1,1,1,true);expect(r.airborne&&r.p.y>v.y+7,'flight',id,r.p);
       r.fly();expect(!r.airborne&&JSON.stringify(r.save())===JSON.stringify(old),'return',id)
    }
    const walks=[];
    for(let fast of [true,false]){
       r.at('cape',true);
       let last={...r.p},yGap=0,worst=0,under=0,dist=0;
       for(let i=0;i<60*(fast?10:21);i++){
           r.update(1/60,i/60,0,1,0,fast);
           const {x,h,z}=r.p;
           const y=g.groundAt(x,z);
           if(y<.223||G.probe(x,z,'street',h)==null)under++;
           worst=max(worst,abs(last.h-h));yGap=max(yGap,abs(y-h));dist+=hypot(x-last.x,z-last.z);
           last={x,z,h}
       }
       const {x,z,h}=r.p;
       expect(yGap<.00001&&under===0&&h<.31&&h>=.223&&worst<.22&&dist>52,'descent',dist,h,worst,yGap,under);
       walks.push({fast,x,z,h,dist,worst,yGap,under});
       for(let i=0;i<60*(fast?9:20);i++)r.update(1/60,i/60,0,-1,0,fast);
       expect(r.p.h>17,'climb',r.p)
    }
    result.walks=walks;
    const seats=[];
    for(let s of g.sitting.filter(n=>n.id?.startsWith('sound-'))){
       expect(G.probe(s.x,s.z,'street')==null,'seat occupied',s.id);
       const can=r.place({x:s.x-1.24*sin(s.a),z:s.z-1.24*cos(s.a),a:s.a,b:0,fov:52,shift:0},'street');
       const act=r.action();
       expect(can&&act?.code===s.id,'approach',s.id,can,act?.code,s.a);
       r.use();expect(r.mode==='sit','sit',s.id,r.mode);
       seats.push({id:s.id,view:r.view()});
       r.use();expect(r.mode==='walk','rise',s.id)
    }
    result.seats=seats;expect(seats.length===2,'seats',seats.length);
    let worst=-99;
    for(let {x,z,dx,dz} of samples)for(let a of [-3.37,0,3.81])for(let b of [-1.14,0,1.14]){
       const y=g.groundAt(x+dx*a+dz*b,z+dz*a-dx*b);
       expect(y!=null&&y< -1.25,'sailing depth',x,z,y);worst=max(worst,y)
    }
    result.shoal=-worst;result.samples=samples.length*9;
    result.trees=g.cape.trunks.length;
    for(let t of g.cape.trunks)expect(G.probe(t.x,t.z,'street')==null,'penetration',t);
    // The earlier meadow had a hard fence. The inland and coastal sides
    // should now permit a walk on contiguous terrain beyond the old fence.
    let pass=0;
    for(let a of [[0,175],[-230,0],[230,0]]){
       const x=C.x+a[0],z=C.z+a[1],q=G.probe(x,z,'street',g.groundAt(x,z));
       notes.push({x,z,h:q,kind:G.kind});if(q!=null)pass++
    }
    expect(pass>=2,'old island boundary still active',pass);
    for(const [x,z] of [[-4722,-4270],[-3777,-4941],[611,-2943],[C.x,C.z-77]])expect(G.probe(x,z,'street',g.groundAt(x,z))==null,'bound',x,z);
    // Reach each point from the actual opening using a continuous path.
    for(let [id,end] of views.slice(1).map(e=>[e.id,e.v])){
       r.at('cape',true);const a={...r.p},n=Math.ceil(hypot(a.x-end.x,a.z-end.z)*11);
       for(let j=0;j<n;j++)G.step(r.p,(end.x-a.x)/n,(end.z-a.z)/n);
       let error=hypot(r.p.x-end.x,r.p.z-end.z);
       notes.push({path:id,miss:error});expect(error<.001,'reach',id,error)
    }
    return result
 },{C:cape,views,samples});
 console.log(JSON.stringify(report.land));
 assert.deepEqual(report.land.fail,[]);
 assert.deepEqual(report.issues,[])
}finally{await finish()}