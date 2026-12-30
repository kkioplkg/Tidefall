// Exercise the clock edges at the desk, a late return, two successive loans
// and both ledgers. The boat ledger must not advance the library page.
import assert from 'node:assert/strict';
import {start} from './look.mjs';
process.env.HTML??='play/current.html';
const {p:tab,report,finish}=await start('loan-hours','?still&seed=331');
try{
 const result=await tab.evaluate(()=>{
    const {who:r,aim,time,model,draw}=river;
    const {copy,empty,hours}=model.game.bookshop.loan;
    const book=[72.749,30.908],drop=[73.45,24.66],index=[74.679,29.102],skiff=[-592.3396,-83.3118];
    function check(ok,s){if(!ok)throw Error(s+' @ '+JSON.stringify([r.p.place,r.action()?.label,time.t,r.kept]))}
    const move=([x,z])=>check(r.place(aim(x,4.91,z,x-.32,4.11,z+.828,59,.48)),'landing');
    let logs=[];
    const act=s=>{
       const a=r.action();
       check(a?.label.includes(s),'expected '+s);
       check(r.use()===a.code,'unreachable action');
       logs.push([time.t,a.label]);
       return document.getElementById('toast').textContent
    };
    function show(t,v){
       time.jump(t);draw(r.view(),t,12);
       check((+copy.visible)*4+(+empty.visible)*2+(+hours.visible)===v,'book display '+v)
    }
    move(book);
    for(let t of [300,599,1320,1380]){
       show(t,1);check(act('借阅时间').includes('十点'),'opening notice');
       check(!r.kept.borrowed&&!r.kept.shelved,'loan while closed')
    }
    show(600,4);act('借一本');show(600,2);
    check(r.kept.borrowed&&!r.kept.shelved,'failed first loan');
    show(1320,2);check(act('书签').includes('柳叶'),'bookmark after hours');
    move(drop);act('归还');
    check(r.kept.returned&&!r.kept.borrowed&&!r.kept.shelved,'late return');
    move(book);show(1380,1);
    show(1440+599,1);show(1440+600,4);
    show(1440+1319,4);act('借一本');show(1440+1319,2);
    check(r.kept.borrowed&&r.kept.returned,'second loan after a return');
    move(index);
    const {spread,turn}=model.game.bookshop.register;
    draw(r.view(),time.t,15);
    check(spread[0].visible&&!turn.visible,'flyleaf');
    check(act('借书登记簿').includes('花箱'),'registration page one');
    draw(r.view(),time.t,15.291);
    const pos=turn.geometry.attributes.position;
    let top=-1;
    for(let i=0;i<pos.count;i++)top=Math.max(top,pos.getY(i));
    check(turn.visible&&top>.286&&Number.isFinite(top),'page curl');
    draw(r.view(),time.t,15.65);
    check(!turn.visible&&spread[1].visible&&spread.filter(o=>o.visible).length===1,'first spread');
    check(act('借书登记簿').includes('门牌'),'registration page two');
    move(skiff);act('船屋的登记簿');
    check(r.kept.ledger===true&&r.kept.bookPage===2,'separate boat log');
    move(index);check(act('借书登记簿').includes('花也开了'),'resumed page three');
    check(act('借书登记簿').includes('花箱')&&r.kept.ledger===true,'cycle without overwriting boat log');
    show(1440+1380,2);
    move([72.097,28.198]);act('绿灯');check(r.mode==='sit','late reading seat');act('起身');
    return {logs}
 });
 report.result=result;
 assert.deepEqual(report.issues,[]);
 console.log(JSON.stringify(result))
}finally{await finish()}
