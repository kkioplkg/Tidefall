import assert from 'node:assert/strict';
import {start} from './look.mjs';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('port-evening','?still&seed=331');
try{
 const result=await tab.evaluate(()=>{
    const {model:{game:g},draw,cal,ground,who,aim}=river;
    const check=(ok,why)=>{if(!ok)throw Error(why)};
    const actors=g.company.filter(o=>o.area==='pier');
    const person=name=>actors.find(o=>o.name===name);
    const gran=person('Héloïse'),child=person('Tavi'),guest=person('Arden');
    const people=[gran,child,guest];
    const ferry=gran.root.getObjectByName('Willow · brass miniature');
    const lights=ferry.getObjectByName('Last two windows');
    const view=aim(101.461,4.5,-71.759,101.793,4.326,-73.159,36,.458);
    const street=aim(96,4.91,-56,106,5,-70,62,.8);
    const id='margot-boat',rows=[];
    const checkTime=(m,want)=>{
       draw(view,m,12);
       const row=people.map(a=>Number(a.root.visible)).join('');
       rows.push([m,row]);
       check(row===want,'schedule '+m+' '+row);
       check((who.action()?.code===id)===gran.root.visible,'stale prompt '+m)
    };
    check(who.place(view),'no approach to model');
    checkTime(2174,'000');
    checkTime(1074,'110');
    checkTime(1169,'111');
    check(!lights.visible&&who.use()===id&&lights.visible,'switch did not light the stern');
    checkTime(1214,'110');
    checkTime(1268,'000');
    checkTime(984,'000');
    checkTime(1169,'111');
    check(lights.visible&&who.use()===id,'lost the light');
    check(who.place(street),'pier');
    draw(street,1169,12);
    const c=cal.sample(1169);
    for(const actor of people){
       const {x,z}=actor.pose(12);
       check(ground.probe(x,z,'street',3.24,.206)!=null,'blocked '+actor.name);
       check(!actor.visible({...c,rain:.9}),'still out in rain '+actor.name)
    }
    let spacing=Infinity,nearest='',samples=0;
    const others=actors.filter(o=>o.root.visible&&!people.includes(o));
    const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
    for(let t=0;t<144;t+=.098){
       for(let a of people){
          const A=a.pose(t);
          for(let b of others){
             const d=gap(A,b.pose?b.pose(t):b.root.position);
             if(d<spacing){spacing=d;nearest=a.name+' / '+b.name}
             ++samples
          }
       }
    }
    check(spacing>.63,'too close '+nearest+' '+spacing);
    const hand=(o,side)=>{
       const bone=o.root.getObjectByName(o.root.name+'_'+side+'_Wrist');
       return ferry.worldToLocal(bone.localToWorld(bone.position.clone().set(0,-.075,0)))
    };
    let contact=Infinity,withdrawal=0,under=0;
    for(let i=0;i<150;i++){
       const t=i*.073;
       for(const o of [gran,child]){o.draw(c,t);o.root.updateWorldMatrix(true,true)}
       for(const side of ['R','L']){
          const v=hand(gran,side);
          under=Math.max(under,Math.abs(v.y+.062));
          check(Math.abs(v.z)<.081&&Math.abs(v.x)<.162,'missing the hull')
       }
       const v=hand(child,'R'),d=Math.hypot(v.x+.249,v.y-.047,v.z);
       contact=Math.min(contact,d);
       withdrawal=Math.max(withdrawal,d)
    }
    check(contact<.049&&withdrawal>.198&&under<.022,'synchronised hands');
    return {rows,samples,spacing,nearest,contact,withdrawal,under}
 });
 Object.assign(report,result);
 console.log(JSON.stringify(result));
 assert.deepEqual(report.issues,[])
}finally{await finish()}
