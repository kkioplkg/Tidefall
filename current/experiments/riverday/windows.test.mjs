// Exercise the same old-street windows on the walk, in flight and after
// an evening time jump. Use the inventory built by the shipped game.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
import {windowPlan,homeHours} from './room-plan.js';
for(let i=0;i<1024;i++){
 const p=windowPlan(i,0,0);
 assert.equal((p.code-1024)%1024,p.rank);
 assert.deepEqual(p.hours,homeHours(p.rank));
 assert.notEqual(p.kind,windowPlan(i,0,1).kind)
}
process.env.HTML??='play/current.html';
const {p:page,report,finish}=await start('quay-windows','?still&seed=331');
try{
 const result=report.result=await page.evaluate(()=>{
    const {model,aim,draw}=river,{windowStock:stock,totals,list}=model.game;
    const {upper,ground}=stock;
    const lit=(v,m)=>v.filter(({hours:[a,b]})=>(m-a*60+1440)%1440<((b-a+24)%24)*60).length;
    const check=v=>[v.length,lit(v,1169),lit(v,1380)];
    const cases=upper.filter(q=>q.real);
    const layers=[];
    for(const x of [99,59,23,14,0,-57,99]){
       draw(aim(x,7.81,-53.59,105.21,9.02,-49.59,64,.566),1169,12);
       const visible=list.filter(k=>k.name?.endsWith(' · Water court')&&k.userData.role.startsWith('quay-')&&k.visible);
       layers.push(visible.map(o=>o.userData.role))
    }
    const home=upper.map(h=>h.code).join('.');
    draw(aim(96,4.91,-56,106,5,-70,62,.8),1380,12);
    draw(aim(96,4.91,-56,106,5,-70,62,.8),1169,12);
    return {all:check(upper),fitted:check(cases),ground:ground.length,
       stable:home===stock.upper.map(h=>h.code).join('.'),
       styles:new Set(cases.map(v=>v.kind)).size,farStyles:new Set(upper.map(v=>Math.floor(v.code/1024)-1)).size,
       adjacent:upper.filter((v,i)=>v.column>0&&upper[i-1].kind===v.kind).length,
       layers,faces:totals['quay-flats']}
 });
 console.log(JSON.stringify(result));
 for(const [count,eve,late] of [result.all,result.fitted]){
    assert(eve/count>=.35&&eve/count<=.45,'blue-hour lighting');
    assert(late/count>=.06&&late/count<=.14,'late lighting')
 }
 assert.equal(result.styles,8);assert.equal(result.farStyles,6);
 assert.equal(result.adjacent,0);assert(result.stable);
 assert(result.layers.every(k=>k.length===1));
 assert.deepEqual(result.layers[0],['quay-flats']);
 assert.deepEqual(result.layers.at(-2),['quay-lights']);
 assert.deepEqual(result.layers.at(-1),['quay-flats']);
 assert(result.faces/result.fitted[0]<=3000);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
