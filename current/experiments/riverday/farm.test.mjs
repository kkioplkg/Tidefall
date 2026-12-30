import assert from 'node:assert/strict';
import fs from 'node:fs';
import {start} from './look.mjs';
import {plots} from './farm-plan.js';
import {rows} from './farm-fields.js';
import {distanceFraction,times} from './farm-delivery.js';
import {meridian} from './layout.js';

for(const plot of plots){
 const [x,z,w,d,a]=plot;
 const {F,lines}=rows(plot);
 const dx=meridian.x-x,dz=meridian.z-z;
 assert(Math.abs(dx*F.u-dz*F.w)<1e-6);
 for(let [s,t0,t1] of lines)for(let t of [t0,t1]){
    const [X,Z]=F.at(s,t);
    assert(Math.abs((X-x)*Math.cos(a)-(Z-z)*Math.sin(a))<=w*.5-1.53);
    assert(Math.abs((X-x)*Math.sin(a)+(Z-z)*Math.cos(a))<=d*.5-1.67)
 }
}
for(let i=0;i<=3800;i++){
 const t=times.leave+i*.01,a=distanceFraction(t);
 assert(a>=0&&a<=1);
 assert(a>=distanceFraction(t-.001));
 assert(Math.abs(a-distanceFraction(1440+t))<1e-9);
 assert(Math.abs(a-distanceFraction(times.home-i*.01))<1e-9)
}

process.env.HTML??='play/current.html';process.env.WIDTH??='960';
const {p:tab,dir,report,finish}=await start('sunnybank','?still&seed=331');
try{
 await tab.evaluate(()=>river.model.resize(960,600,1));
 const test=await tab.evaluate(()=>{
    const {model,who:r,time,draw,aim,marks}=river,guide=river.guide();
    const g=model.game,p=r.p,ground=r.ground,farm=g.farm,v=farm.van;
    const {abs,hypot,atan2,min,max,PI}=Math;
    const check=(ok,msg)=>{if(!ok)throw Error(msg+' '+JSON.stringify([p.x,p.z,p.h,p.place,ground.reason,r.action()?.label,r.mode]))};
    const entry=id=>marks.find(m=>m.id===id);
    let t=0,length=0,highest=0;
    const events=[],shots=[];
    function move(x,z){
       let d=hypot(p.x-x,p.z-z),i=0;
       while(d>.035&&i++<1700){
          p.a=atan2(p.x-x,p.z-z);const h=p.h;
          r.update(1/40,t+=1/40,0,min(.882,d*3.64));
          highest=max(highest,abs(p.h-h));d=hypot(p.x-x,p.z-z)
       }
    }
    function walk(x,z){
       length+=hypot(p.x-x,p.z-z);
       move(x,z);
       check(hypot(p.x-x,p.z-z)<.051,'step '+[x,z]);r.stop()
    }
    function use(label){
       const a=r.action();
       check(a?.label.includes(label),'interaction '+label);
       events.push(a.label);r.use()
    }
    function route(id){
       const mark=entry(id),path=guide.itinerary(p,mark);
       check(path&&path.k===0,'directions '+id);
       const start=[p.x,p.z];let bad=0,d=0;
       for(let j=0;j<24000;j++){
          const q=guide.get(p,mark);
          if(q.done){r.stop();return {from:start,to:id,planned:path.d,walked:d}}
          const x=p.x,z=p.z;
          p.a=atan2(p.x-q.target.x,p.z-q.target.z);
          r.update(1/30,t+=1/30,0,1,0,true);
          const delta=hypot(p.x-x,p.z-z);
          d+=delta;bad=delta<.004?bad+1:0;
          check(bad<51,'stalled on way to '+id+' '+q.txt)
       }
       throw Error('walk limit')
    }
    function frame(m,camera=r.view(),key){
       const {draws,triangles}=draw(camera,m,t+=.25);
       if(key){
          const image=document.getElementById('world').toDataURL('image/jpeg',.93).split(',')[1];
          shots.push({key,image,draws,triangles,m})
       }
    }
    time.jump(720);check(r.at('park',true),'pier');
    frame(720);
    const journeys=[route('farm')];walk(-910.212,-155);
    check(p.place==='sunnybank','yard');
    walk(-916.44,-155.36);walk(-917.117,-162.474);
    check(p.place==='stall'&&r.shield,'covered shop');r.fly();
    check(!r.airborne,'flying in stall');use('挑一只');use('再看');
    walk(-914.831,-162.502);use('铜筹');use('铜罐');
    walk(-916.44,-155.36);walk(-929,-155.75);walk(-929,-166);
    walk(-933,-181);walk(-933,-186);walk(-947.62,-186.131);
    check(p.place==='packing'&&r.shield,'glasshouse');r.fly();
    check(!r.airborne,'flying in glasshouse');
    use('吊番茄');walk(-948.316,-185.831);use('草莓');
    walk(-955.728,-186.155);use('空床');const saved=r.save();
    check(ground.probe(-956,-187.314,'street',3.356)===null,'planting bed must block');
    check(ground.probe(-956,-203,'street',3.24)===null,'closed house');
    check(r.at('farm',true)&&r.load(saved)&&r.shield,'save school');
    walk(-968.31,-185.957);use('送货单');walk(-971.12,-185.964);use('筐底');
    walk(-976.271,-186);
    check(p.place==='sunnybank'&&!r.shield,'west exit');
    walk(-975.4,-186);walk(-946,-186);walk(-933,-186);walk(-929,-165);
    walk(-929,-155.73);walk(-947,-155.74);walk(-951.234,-151.083);use('小木牌');
    walk(-947.26,-150.36);walk(-947.19,-147.418);
    walk(-945.312,-145.835);use('门廊');r.stand();
    walk(-944.659,-146.412);
    frame(734);check(!farm.porch.visible,'tea too early');
    frame(1169);check(farm.porch.visible,'porch at dusk');use('茶杯');
    frame(1378);check(!farm.porch.visible,'porch after closing');
    walk(-947.03,-147.613);walk(-947,-155.876);

    // Turn past the barn, approach from the lane and continue right
    // through the aisle. The two pickers keep the gap between rows open.
    walk(-998,-155);walk(-998,-117);walk(-994.6,-119.52);
    frame(2174);check(farm.pick.root.visible,'no pickers');
    const {root,pearInHand}=farm.pick;
    const curl=root.getObjectByName('Olivier_L_Curl');
    const hand=root.position.clone(),fruit=hand.clone();
    let reach=0;
    for(let i=0;i<80;i++){
       farm.pick.tick(3.1+.025*i);
       root.updateWorldMatrix(true,true);
       reach=max(reach,curl.getWorldPosition(hand).distanceTo(pearInHand.getWorldPosition(fruit)))
    }
    check(reach<.06,'pear out of reach '+reach);
    const row=(x,z)=>walk(-1017+x*Math.cos(.131)-z*Math.sin(.131),-112+x*Math.sin(.131)+z*Math.cos(.131));
    row(22.44,-3.16);row(22.678,-.518);use('梨筐');
    row(22.46,29.891);row(22.45,31.81);
    frame(1169);check(!farm.pick.root.visible,'still harvesting after dusk');
    row(22.45,1.316);row(22.48,-3.46);walk(-998,-117);walk(-998,-155);
    walk(-947,-155.876);
    journeys.push(route('pier'));
    walk(86.892,-55.985);walk(86.254,-61.322);
    frame(719);
    use('像飞船的梨');
    check(r.kept.farmPear&&r.kept.farmDrawing&&r.kept.farmWaybill,'carry pear');
    const close=aim(86.862,4.539,-62.801,87.781,3.921,-62.82,43,.47);
    frame(733.98,close,'before');
    check(!g.brio.sketch.o.visible,'sketch too early');
    frame(734,close,'drawing');
    check(g.brio.sketch.o.visible,'sketch missing');use('黄油箱下面的画');
    check(r.kept.pearPost,'sketch response');
    frame(2175,close);
    check(g.brio.sketch.o.visible,'postcard next day');

    // Check the entire cart track while neither parking space is occupied.
    frame(350);
    let samples=0;
    for(let d=0;d<v.path.len;d+=.18){
       const a=v.path.at(d);samples++;
       check(ground.probe(a.x,a.z,'street',3.24,1.032)!=null,'blocked van at '+d)
    }
    const old=v.o.position.clone();
    check(r.place({x:old.x,z:old.z,a:0,b:0,fov:64,shift:.54}),'stand in lane');
    frame(350);check(v.lift>2.1,'pedestrian priority');
    check(r.at('park',true),'away from float');frame(1790);
    check(v.lift===0&&hypot(old.x-v.o.position.x,old.z-v.o.position.z)<.001,'same route tomorrow');
    const schedule=[];
    for(let m of [318,356,360,376,414,350]){
       frame(m);
       schedule.push([m,v.s===0?'barn':v.s===1?'shop':'moving',v.loaded]);
       check(v.berths.every((o,i)=>o.away===!(i===v.s)),'occupied berth '+m);
       if(!v.moving)check(ground.probe(v.o.position.x,v.o.position.z,'street',3.24)===null,'parked van collision')
    }
    // Exercise both crop passes. The long, smooth ridge mesh is meant
    // only for the distance. At eye level there must be separate stalks.
    frame(1116,aim(-921,4.91,-65,-350,10,-1180,64,.39));
    const tile=document.createElement('canvas');tile.width=340;tile.height=98;
    const ctx=tile.getContext('2d');
    ctx.drawImage(document.getElementById('world'),314,457,340,98,0,0,340,98);
    const pixels=ctx.getImageData(0,0,340,98).data;
    let contrast=0;
    for(let j=4;j<pixels.length;j+=4)contrast+=abs(pixels[j]-pixels[j-4]);
    contrast*=4/pixels.length;
    check(contrast>5,'missing grain '+contrast);
    return {journeys,length,highest,events,shots,contrast,pears:farm.pears,beds:farm.beds.length,rows:farm.rows,
       samples,reach,route:v.path.len,schedule}
 });
 const {shots,...data}=test;
 for(let {image,...s} of shots){
    fs.writeFileSync(dir+'/'+s.key+'.jpg',Buffer.from(image,'base64'));report.snapshots.push(s)
 }
 Object.assign(report,data);
 console.log(JSON.stringify(data));
 assert.equal(data.pears,72);assert.equal(data.beds,12);assert(data.highest<.168);
 assert.deepEqual(data.schedule,[[318,'barn',true],[356,'shop',true],[360,'shop',false],[376,'shop',false],[414,'barn',false],[350,'moving',true]]);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
