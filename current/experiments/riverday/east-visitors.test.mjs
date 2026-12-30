// Run against the actual offline build after east.test.mjs. The long
// route there covers door widths; this one samples a complete working day,
// the paths of both lanes, a taken seat and the retrieval of one card.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {within} from './streetkit.js';
import {eastBays,eastHours} from './east-plan.js';
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
assert.deepEqual(eastHours,[7,20]);
const florist=eastBays.find(b=>b.name==='VALE');
assert.deepEqual(florist.hours,[8,19]);
for(let t of [0,363,717,1200,1439]){
 for(let use of ['mail','notices'])assert(within(t,eastBays.find(b=>b.use===use).hours))
}
const {p:tab,report,finish}=await start('east-visitors','?still&seed=331');
try{
 report.result=await tab.evaluate(()=>{
    const {model,aim,draw,cal,who:r,ground}=river;
    const {game:g,camera}=model,V=camera.position.constructor;
    const east=g.company.filter(o=>o.area==='east');
    const check=(ok,message)=>{if(!ok)throw Error(message+' '+[ground.reason,r.action()?.label])};
    const clock=t=>cal.sample(t,'auric'),wet=cal.report(0,'auric').e.peak;
    const step=(x,z)=>check(r.place({x,z,a:0,b:0,fov:62,shift:.55}),'blocked arrival '+[x,z]);
    const buckets=g.props.filter(b=>b.label==='花筒'&&b.x< -245&&b.z< -1110);
    check(buckets.length===3,'missing flower pails');
    const customer=east.find(a=>a.name==='Celia');
    const shop=aim(-270.784,4.947,-1149.928,-272.836,4.413,-1153.093,58,.56);
    const open=[];
    for(const t of [479,480,2174,wet,1139,1140,1169,1380]){
       draw(shop,t,12);
       const count=buckets.filter(b=>!b.away).length;
       const active=buckets.filter(b=>ground.probe(b.x,b.z,'street',3.24)==null);
       check(active.length===count,'invisible collision');
       open.push(count);
       if(t===2174||t===wet)check(customer.root.visible,'covered customer');
       if(t===1380)check(!east.some(a=>a.root.visible),'close at night')
    }
    // Turning the clock to morning with the player on yesterday's empty
    // patch must not raise three physical obstacles under their feet.
    const b=buckets[1];step(b.x,b.z);draw(r.view(),480,12);
    check(buckets.every(b=>b.away),'pails in player');
    step(-271.516,-1152.349);draw(r.view(),734,12);
    check(!buckets.some(b=>b.away),'stand failed to reopen');
    step(-275.121,-1150.522);
    check(r.action()?.label.includes('花卡'),'card inside VALE');
    r.use();check(r.kept.vale,'read the card');

    // Include the two external walks between the trees. Contact at a
    // chair is deliberate; any intersection of a path with it is not.
    const lanes=g.visitors.jobs.filter(j=>{
       const a=j.route?.at(j.a);
       return a&&a.x> -273&&a.x< -265&&a.z> -1231&&a.z< -1130
    });
    const fair=clock(2174);
    let steps=0,minimum=Infinity;
    for(let t=0;t<175;t+=.149){
       const sites=east.filter(a=>a.visible?.(fair)).map(a=>a.pose(t));
       for(let j of lanes){
          const a=g.visitors.position(j,t);
          check(ground.probe(a.x,a.z,'street',3.24,.302)!=null,'collision '+[a.x,a.z]);
          for(let s of sites)minimum=Math.min(minimum,Math.hypot(s.x-a.x,s.z-a.z));
          sites.push(a);steps++
       }
    }
    const seat=g.sitting.find(a=>a.label==='在小桌旁坐一会儿'&&a.x< -270&&a.z< -1130);
    step(seat.x+1.064,seat.z);draw(r.view(),1380,12);
    check(r.action()?.label===seat.label,'seat at Opal');r.use();
    draw(r.view(),2174,12);
    check(g.taken===seat&&!east.find(a=>a.name==='Mara').root.visible,'no shared seat');
    r.use();draw(r.view(),2174,12);
    check(!g.taken&&!seat.available(),'returned second guest');
    for(const spot of g.sitting.filter(a=>a.label==='坐在东廊看街景')){
       step(spot.x-1.011,spot.z);draw(r.view(),2174,12);
       check(r.action()?.label===spot.label,'waiting bench');r.use();
       check(g.taken===spot,'the free half of the bench');
       for(const a of east.filter(x=>x.root.visible)){
          const pt=a.root.position;
          check(Math.hypot(pt.x-r.p.x,pt.z-r.p.z)>.53,'occupied bench')
       }
       r.use()
    }

    // The stamp starts level with slot 121. Check world coordinates at
    // extraction, both hands during reading and the drop into the pocket.
    const mail=east.find(a=>a.name==='Henri'),root=mail.root;
    const card=root.getObjectByName('Airmail · one blue stamp');
    const bag=root.getObjectByName('Airmail · satchel');
    const pos=(o)=>o.getWorldPosition(new V());
    const wrist=s=>root.worldToLocal(pos(root.getObjectByName(root.name+'_'+s+'_Wrist')));
    camera.position.set(-275.91,4.92,-1212.72);
    const at=t=>{mail.draw(fair,t);root.updateMatrixWorld(true)};
    at(11.446);
    const first=pos(card);
    check(card.visible&&Math.abs(first.y-root.position.y-1.522)<.001,'wrong letter slot');
    let error=0,contacts=0;
    for(let t=13.99;t<29.02;t+=.11){
       at(t);
       const {x,y,z}=card.position;
       for(const [s,dx,dy]of [['L',.071,-.001],['R',-.087,.017]]){
          const hit=new V(x+dx,y+dy,z-.066);
          error=Math.max(error,hit.distanceTo(wrist(s)));contacts++
       }
    }
    at(32.87);
    check(card.visible&&card.position.y<bag.position.y&&card.position.y>bag.position.y-.21,'missed bag');
    at(33.73);check(!card.visible,'airmail left floating');
    return {open,lanes:lanes.length,steps,minimum,contacts,error}
 });
 console.log(JSON.stringify(report.result));
 const {open,lanes,steps,minimum,contacts,error}=report.result;
 assert.deepEqual(open,[0,3,3,3,3,0,0,0]);
 assert(lanes===6&&steps>=7000&&minimum>.58);
 assert(contacts>261&&error<.012);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
