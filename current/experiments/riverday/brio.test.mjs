// Real render and interaction check. Jumping time, even backwards, must
// select exactly the same food and service state as a first visit.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
const {p:page,report,finish}=await start('brio-hours','?still&seed=331');
try{
 const result=report.result=await page.evaluate(()=>{
    const {who,aim,draw,model}=river,{brio,neighbours}=model.game;
    const x=86.312,z=-61.283;
    const camera=aim(83.3226,4.919,-59.799,88.5062,4.825,-61.4411,55,.601);
    if(!who.place({x,z,a:-Math.PI/2,b:0,fov:66,shift:.603}))throw Error('counter is blocked');
    const line=neighbours.filter(({spot})=>spot&&Math.hypot(spot.x-89.054,spot.z+61.49)<4.8);
    const visit=m=>{
       draw(camera,m,12+m*.19);
       const label=who.action()?.label;
       who.use();
       return [m,brio.goods.filter(k=>k.visible).length,+brio.baker.visible,+brio.board.visible,
          label,who.kept.brio??0,line.filter(v=>v.present({m:m%1440,rain:0})).length]
    };
    return [359,360,466,562,706,899,900,1380,1800,359].map(visit)
 });
 console.log(JSON.stringify(result));
 assert.deepEqual(result.map(row=>row[1]),[0,4,4,3,2,1,0,0,4,0]);
 let visits=0;
 for(const [t,n,baker,board,label,spoke] of result){
    assert.equal(baker,+!!n);
    assert.equal(board,+!n);
    assert.match(label,n?/今天烤/:/歇业牌/);
    assert.equal(spoke,visits+=baker)
 }
 assert(result[2][6]>=3&&result[2][6]<=4);
 // A pear dropped off at 14:54 is posted at 15:09, after closing.
 const late=await page.evaluate(()=>{
    const {who:r,draw}=river;
    const read=m=>{draw(r.view(),m,12);return r.action()?.label};
    r.kept.farmPear=true;
    const a=[read(894)];r.use();a.push(read(894),read(908.99),read(909));
    r.use();a.push(read(909));return a
 });
 for(const [i,expected] of [/像飞船的梨/,/窗边的画/,/歇业牌/,/黄油箱下面的画/,/歇业牌/].entries())
    assert.match(late[i],expected);
 report.late=late;console.log(late);
 assert.deepEqual(report.issues,[])
}finally{await finish()}
