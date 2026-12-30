import assert from 'node:assert/strict';
import * as T from 'three';
import {makeGuest} from '../../migration/People/CafeGuest.mjs';
import {clothes,dressGuest,portrait} from './guest-clothes.js';
import {linear} from './mesh.js';
import {start} from './look.mjs';

const {root}=makeGuest(T);
const original=root.getObjectByName('Nilo_Coat').geometry;
const initial=original.attributes.color.array.slice();
const silhouettes=new Set(),coats=new Set(),faces=new Set();
for(const [id] of clothes.entries()){
 const a=makeGuest(T).root;
 const coat=a.getObjectByName('Nilo_Coat'),head=a.getObjectByName('Nilo_Portrait');
 const skeleton=coat.skeleton,eyes=head.geometry.morphAttributes.position;
 dressGuest(coat,id,linear(0x423a29));portrait(head,id);
 assert.equal(coat.skeleton,skeleton);
 assert.equal(head.geometry.morphAttributes.position,eyes);
 assert.equal(eyes.length,5);
 assert.notEqual(original,coat.geometry);
 const g=coat.geometry,n=g.attributes.position.count;
 const {skinIndex,skinWeight}=g.attributes;
 for(const attr of [...Object.values(g.attributes),...Object.values(g.morphAttributes).flat()]){
    assert.equal(attr.count,n);assert(attr.array.every(Number.isFinite));
 }
 assert(g.index.array.every(i=>i<n));
 for(let i=original.attributes.position.count;i<n;i++){
    assert.equal(skeleton.bones[skinIndex.getX(i)]?.name,'Spine');
    assert.equal(skinWeight.getX(i),1)
 }
 silhouettes.add(n);coats.add(g);faces.add(head.geometry)
}
assert.deepEqual(original.attributes.color.array,initial);
assert.equal(coats.size,clothes.length);assert.equal(faces.size,clothes.length);
assert(silhouettes.size>=6);
process.env.HTML??='play/current.html';
process.env.WIDTH??='960';
const {p:tab,report,finish}=await start('clock-street','?still&seed=331');
try{
 const result=await tab.evaluate(()=>{
    const {who:r,model:{game:g},draw,aim}=river;
    const check=(ok,msg)=>{if(!ok)throw Error(msg)};
    const shop=aim(24.8122,4.908,-582.5219,26.5862,5.33,-581.2537,55,0.572);
    check(r.place(shop),'reach the clock window');
    draw(shop,1169,12.5);
    check(r.action()?.label==='对一对橱窗里的钟','read the dial');
    r.use();check(r.kept.clockShop,'first reading');
    const rooms=g.clockRooms;
    const lit=rooms.filter(({hours:[a,b]})=>(1169-a*60+1440)%1440<(b-a+24)%24*60).length;
    check(rooms.length===195&&lit>=rooms.length*.35&&lit<=rooms.length*.45,'lit windows '+lit);
    const [minute,hour,pendulum]=g.bridgeClock.mount.children;
    const swing=pendulum.rotation.z;
    draw(shop,2042,13.5);
    check(Math.abs(minute.rotation.z+2*Math.PI*600/60)<.0001,'minutes across midnight');
    check(Math.abs(hour.rotation.z+2*Math.PI*600/720)<.0001,'hours across midnight');
    check(Math.abs(swing-pendulum.rotation.z)>.3,'swing');
    r.use();check(!r.kept.clockShop,'second reading');
    const yard=aim(108.323,4.901,-72.421,109.334,4.33,-71.689,69,0.492);
    check(r.place(yard),'reach the hatch');
    const {root}=g.margotDelivery;
    const states=[];
    for(const [sec,label] of [[1.4,'trailer'],[6,'walk'],[12,'walk'],[16.26,'pass'],[19.06,'pass'],[19.6,'empty'],[23,'empty']]){
       draw(yard,2174,sec);
       const step=root.userData.freight;
       const shut=g.deliveryShutter.scale.y>.95;
       check(root.visible&&step===label,'crate '+sec+' '+step);
       check(shut===(sec>19&&sec<20),'hatch '+sec);
       states.push([step,shut])
    }
    check(r.action()?.label==='读后厨的收货牌','delivery hours');
    draw(yard,1169,12);
    check(!root.visible&&g.deliveryShutter.scale.y===1,'closed hatch');
    const terrace=aim(101.3317,4.907,-59.1794,102.28,4.305,-61.497,55,0.506);
    check(r.place(terrace),'reach the tables');
    const meals=[];
    for(const m of [670,734,1044,1169,1357,2174]){
       draw(terrace,m,12);
       meals.push(g.margotSettings.map(o=>+o.visible).join(''))
    }
    return {lit,states,meals}
 });
 assert.deepEqual(result.meals,['00','10','00','01','00','10']);
 Object.assign(report,result,{coats:coats.size,faces:faces.size,silhouettes:silhouettes.size});
 console.log(JSON.stringify(result));
 assert.deepEqual(report.issues,[])
}finally{await finish()}
