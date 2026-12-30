import assert from 'node:assert/strict';
import {start} from './look.mjs';

process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('willow-life','?still&seed=331');
try{
 const out=await tab.evaluate(()=>{
    const {draw,model,aim,ground,who:r}=river;
    const g=model.game;
    const area=key=>g.company.filter(a=>a.area===key);
    const crew=key=>area(key).filter(a=>a.root.visible);
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' / '+ground.reason)};
    const porch=aim(60.34,4.91,23.983,70.46,5.097,31.572,69,.637);
    const cat=aim(71.604,4.971,32.815,70.437,4.331,31.569,46,.56);
    const print=aim(84.876,4.91,24.744,84.932,4.461,27.736,52,.56);
    const tea=aim(110.787,9.099,-63.661,105.559,8.81,-62.026,69,.57);
    const sonnet=aim(127.36,4.91,-148.77,123.71,4.395,-149.89,67,.57);
    const finite=a=>{
       a.root.updateWorldMatrix(true,true);
       a.root.traverse(b=>check(b.matrixWorld.elements.every(Number.isFinite),'pose '+a.name))
    };
    const visits=[],rooms=[],hours=[2174,1169,984,1390];
    const board=g.scene.getObjectByName('Willow menu');
    for(let m of hours){
       draw(porch,m,12);
       const guests=crew('willow');
       const resting=guests.filter(a=>a.rest).length;
       const pairs=guests.filter(a=>a.group&&guests.some(b=>b!==a&&b.group===a.group)).length;
       if(m!==1390){
          check(resting>=guests.length*.4&&pairs>=guests.length*.3,'porch density');
          check(guests.filter(a=>!a.cover).length===+(m===1169),'rain cover')
       }
       check((board.scale.z<.3)===(m===984),'menu folds '+m);
       for(let a of guests)finite(a);
       visits.push([m,guests.length,resting,pairs,crew('foglight').length])
    }
    draw(porch,2174,12);
    const pip=area('willow').find(a=>a.name==='Pip');
    const book=pip.root.getObjectByName('Pocket book'),D=g.bookshop.drop;
    const pos=book.getWorldPosition(book.position.clone());
    const x=pos.x-D.x,z=pos.z-D.z;
    const slot=[x*Math.cos(D.a)-z*Math.sin(D.a),pos.y-3.285,x*Math.sin(D.a)+z*Math.cos(D.a)];
    check(book.visible&&Math.abs(slot[0])<.002&&Math.abs(slot[1]-.83)<.002&&slot[2]>.24&&slot[2]<.39,'slot '+slot);
    draw(porch,2174,13.67);
    check(!book.visible,'book has dropped inside');
    let samples=0,gap=26;
    const paths=[...area('willow'),...area('sonnet')].filter(a=>a.pose);
    for(let t=0;t<95;t+=.113){
       const moving=paths.map(a=>a.pose(t));
       moving.forEach(({x,z},i)=>{
          check(Number.isFinite(ground.probe(x,z,'street',3.24,.331)),'route '+[paths[i].name,x,z]);
          for(const a of g.bookshop.tables.flat())gap=Math.min(gap,Math.hypot(x-a.F.x,z-a.F.z));
          samples++
       })
    }
    const sit=(view,x,z,spot,when,occupied)=>{
       draw(view,when,12);
       check(r.place({...view,x,z}),'place near chair '+[x,z]);
       check(r.use()===spot.seat.id&&r.mode==='sit','sit '+spot.seat.id);
       draw(r.view(),occupied,13);
       check(g.taken===spot.seat&&!spot.guest?.visible,'visitor must yield');
       r.use();draw(view,occupied,14);
       check(r.mode==='walk'&&g.taken==null,'stand');
       if(spot.guest)check(spot.guest.visible&&!spot.seat.available(),'someone can take the empty seat')
    };
    sit(porch,66.523,31.421,g.bookshop.tables[1][1],2174,984);
    sit(porch,68.317,37.788,g.bookshop.tables[3][1],2174,1169);
    sit(cat,72.066,29.979,g.bookshop.lamps[2],2174,1169);
    check(r.place(cat)&&r.action()?.label.includes('猫'),'Willow can be greeted');
    draw(cat,2174,12);
    const head=g.scene.getObjectByName('Ginger');
    const before=head.rotation.y;
    r.use();draw(cat,2174,13);
    check(head.rotation.y>before+1.1,'responds to the greeting');
    for(let m of hours){
       draw(print,m,12);
       const prints=crew('prints');
       prints.forEach(finite);
       draw(tea,m,12);
       const guests=crew('aurora');
       guests.forEach(finite);
       check(!g.inn.tea[2]&&g.inn.tables.length===6,'third oriel is kept vacant');
       rooms.push([m,prints.length,guests.length])
    }
    check(r.place(print)&&r.action()?.label.includes('印坊'),'print room stall');
    sit(tea,110.302,-66.005,g.inn.tea[3][1],2174,2380);
    draw(sonnet,2174,12);
    check(r.place(sonnet)&&r.action()?.label.includes('旧书'),'Sonnet album');
    check(r.place({...sonnet,x:127.171,z:-146.325})&&r.action()?.label.includes('十四行诗'),'Sonnet window');
    r.use();check(r.mode==='sit'&&crew('sonnet').length===1,'Sonnet open');
    r.use();draw(sonnet,1390,12);
    check(!crew('sonnet').length,'Sonnet closed');
    return {visits,rooms,samples,gap,slot}
 });
 Object.assign(report,out);
 console.log(out);
 assert.deepEqual(out.visits.map(a=>a[1]),[6,8,7,1]);
 assert.deepEqual(out.visits.map(a=>a[4]),[1,2,3,0]);
 assert.deepEqual(out.rooms.map(a=>a[1]),[1,1,2,0]);
 assert.deepEqual(out.rooms.map(a=>a[2]),[3,3,7,0]);
 assert(out.samples>3300&&out.gap>.86);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
