// All story, prices and names below are fictional, local to Tidefall.
// The night can be explored in any order, without accepting the ballot.
import {cuttingDesk} from './wire-cut.js';
import {rota,impression,takePrint} from './timecards.js';
const leaf=(tag,title,body,quote,go,where)=>({tag,title,body,quote,go,where});
const folio={
 rowan:leaf('01    /    FIELD RECORDIST','有人在桥下等我',
 ['我是洛温，旧港档案馆的采声员。包里有一对拾音头、一盒备用电池，还有上个租客落在 17 室的钥匙。','这周我在给城市录一分半钟的破晓。铜桥上第一辆车、汤勺敲过锅沿、开船前最后一声铃。磁带只剩九秒，谁都想占这九秒。','今天轮到我坐金塔的第十二席。有人想要更便宜的船票，有人想吃口热的。两边都说，他们才是最早醒来的人。'],
 '钢索收紧，低一个八度。远处有人把两只碗叠起来。别剪掉。','voice','去金塔的录音间'),
 orbits:leaf('02    /    MAREA  ·  OROS','大弧线下的家',
 ['潮落城建在玛蕾亚，一颗有海洋、植被和可呼吸大气的卫星上。北方那道弧线属于气态巨行星奥洛斯。靠近它轮廓的黑点，是另一颗更小的卫星。','玛蕾亚还没被潮汐锁定。它自转时，奥洛斯会沿北方低空升起，又沉到群楼背后。行星表面的风带转得更快。','港务钟统一按班次走。这里可以快转天象，渡船、行人和录音仍按原来的速度运行。'],
 '抬头时不要盯着云，找云后那条细而亮的边。','glass','去 60 层行星长窗'),
 banks:leaf('03    /    TWO BANKS','一条河，两种早晨',
 ['南岸的临河星港先有渡口，后有街道。海水涨到最高的时候，店主把唱片和面粉放在同一层架子上。','北岸的塔群随轨道货运兴起。金塔管账，蓝塔换乘。HALO 的高层住户有自己的琴房，旧港的人要等修理铺打烊，才借得到后间排练。','城里有四座方向标。北看金塔，南认 NADIR 发射环，东侧是 LUNAR 长廊，西侧是 ORRERY 潮汐仪。'],
 '出门先看塔，再看桥。桥头灯灭，就去找船。','port','回旧港看两岸'),
 towers:leaf('04    /    MERIDIAN','楼层之间',
 ['金塔的产权曾归轨道财团。大停潮后，工人用四十七夜的抢修工时，换回 60 层和 62 层的永久公共通行权。其余办公层仍由原业主出租。','蓝塔 08 层是旧货运连桥的入口。早班过桥的人能看见金属从冷蓝一点点变暖，桥尾的金色电梯通往潮议厅和观景厅。','上面两层挂着一条会游的鱼。Lark 按童年记忆把它做了出来。去南窗找她父亲，问问旧船拴在哪儿。'],
 '去 17 室看一眼。门框边有一条铜片，刻着四十七道划痕。','deck','上 62 层观景厅'),
 commons:leaf('05    /    CHARTER','谁能替两岸说话',
 ['潮落城是港口自治市。十二人潮议会决定公用码头、住房维修和夜班基金的支出。轨道公司拥有装卸设备，不能单独决定民用票价。','六席从两岸住户中抽签，三席由行业合作社推举，三席由交通、供能和医疗机构各派一人。租客与业主有同样的抽签资格。','至少九席出席方可表决。弃权不计入有效票，多数通过，平票维持原价。议案 24 的最后一席，轮到了旧港的洛温。'],
 '会议记录向市民开放。夜里到得再晚，也能查账。','forum','去潮议厅'),
 ledger:leaf('06    /    ROOM 17','一张折过三次的账单',
 ['东堤合作社，单人间 17。洛温月收入 3,200 铢，靠零散的夜班补贴再多攒一点。下表按过去三十天的实际支出记。','同一条桥的另一头，河景公寓整租每月约 2,600 铢。小报说房间能听到风，租房的人只关心窗缝漏不漏水。'],
 '还剩 660 铢。要给母亲买一副耳机，得再攒一个月。','room','去看 17 室的陈设'),
 vote:leaf('07    /    MOTION 24','黎明前的三铢',
 ['夜班基金还剩 720 铢，给首批 240 人每人补贴 3 铢。这个班次只能选一项，另一项维持原价。','五人投给早船，五人投给热餐，一人弃权。你是本班最后一名抽签代表。列席可以不投，离开也不会失去这个席位。'],
 '只在金塔 60 层的 12 号席登记。试办期间可以改票，旧存根随之作废。','seat','去 12 号席'),
 pier:leaf('08    /    STARLING 04','船铃响过，照旧开船',
 ['04:53 的首班船把洗衣工和录音师一起带到水上。通勤者常买两张票，一张放工作服里，另一张留在家门口的铁盒里。','这艘 STARLING 是旧港保下来的短程船。检票在木栈桥尽头，靠岸后上船，返程仍在这里下船。票亭在候船处西侧。'],
 '船开走以后，黄铜票夹还会在风里响一小会儿。','fare','去旧港票亭'),
 bowl:leaf('09    /    LAST BOWL','锅底留给最后一个人',
 ['蓝塔八层，沿通往金塔的灯带找一块搪瓷招牌。厨房收进夜间温室没卖完的番茄，加一点烤过的麦粒。','上夜班的人到了这里，有些刚起床，有些就快睡了。索性不写早餐还是晚餐，牌子上只留了店名和价钱。'],
 'Nima 给不喜欢洋葱的人留了一只小锅，锅柄上缠着蓝线。','bowl','去蓝塔热餐窗'),
 hours:leaf('10    /    LOCAL  7B','门框上的四十七夜',
 ['大停潮那年，城里断了七周的潮汐电。这里留着三页工时簿。去金塔 60 层，从 17 室门外朝木工 Pike 的方向走，旧印机在书柜旁。'],
 '木工把最后一块铜片钉回了宿舍门框。那一扇门现在就在 17 室。','hours','去同业会操作印机')
};
const keys=Object.keys(folio);
const chapter={rowan:'洛温',orbits:'星历',banks:'两岸',towers:'塔楼',commons:'政体',ledger:'生计',vote:'议案',pier:'渡船',bowl:'热餐',hours:'工时'};
const money=number=>number.toLocaleString('zh-CN')+' 铢';
const mark=`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor"><circle cx="50" cy="50" r="47" stroke-width="1.4"/><path d="M17 42A34 34 0 0 1 83 42M18 63A35 35 0 0 0 82 63M32 50a18 18 0 0 1 36 0M20 52h60m-55 6h50m-45 6h40" stroke-width="2"/><circle fill="currentColor" cx="50" cy="24" r="2.2"/></svg>`;
const rows=pairs=>'<dl>'+pairs.map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+value+'</dd></div>').join('')+'</dl>';
const ledger=rows([['收入　港务档案馆','+ 3,200'],['合作社房租','− 1,120'],['三餐与热水','− 860'],['往返与通讯','− 240'],['家庭汇款与修理','− 320'],['结余','660 铢']]);
export function fieldNotes($,ballot,callbacks){
 const dialog=$('leaflet'),book=$('cityLeaf'),tabs=$('cityTabs'),lid=$('leafTitle');
 let current='',token='',night=2,pressed=-1,desk=null;
 const putAway=()=>{desk?.close();desk=null};
 const close=()=>{
    if(dialog.hidden)return;
    putAway();dialog.hidden=true;token='';document.activeElement?.blur();callbacks.close()
 };
 function open(key='rowan',access=''){
   if(!folio[key])key='rowan';
   if(dialog.hidden){callbacks.open();dialog.hidden=false;token=access}
   draw(key);$('leafClose').focus({preventScroll:true})
 }
 function button(el,id,txt,fn,selected=false){
   const b=document.createElement('button');b.type='button';b.innerHTML=txt;
   if(id)b.id=id;
   if(selected){b.className='noted';b.setAttribute('aria-pressed','true')}
   b.onclick=fn;el.appendChild(b);return b
 }
 function turn(by){draw(keys[(keys.indexOf(current)+keys.length+by)%keys.length])}
 function jump(id){close();callbacks.jump(id)}
 function receipt(k,s){
    const about=book.querySelector('.stamp');
    if(!s.redemption||s.redemption!==k)return;
    about.hidden=false;
    const text=k===1?'首班渡船　·　票号':'蓝塔热餐　·　取餐号';
    about.innerHTML='<small>'+text+'</small><strong>'+s.copy+'</strong><span>实付 '+money(k===1?s.fare:s.bowl)+'　/　夜班基金抵扣 3 铢</span>'
 }
 function draw(key){
    putAway();current=key;
    const q=folio[key],n=keys.indexOf(key);
    const s=ballot.state(),home=token==='seat',counter=key==='pier'?1:key==='bowl'?2:0;
    for(const [i,b] of [...tabs.children].entries())b.setAttribute('aria-pressed',i===n);
    const active=tabs.children[n];tabs.scrollLeft=active.offsetLeft-tabs.offsetLeft-(tabs.clientWidth-active.offsetWidth)/2;
    $('leafNo').textContent=q.tag;
    $('leafPage').textContent=String(n+1).padStart(2,'0')+'   /   '+String(keys.length).padStart(2,'0');
    lid.textContent=q.title;
    const p=text=>'<p>'+text+'</p>';
    let main=p(q.body[0]),action='',post='';
    if(key==='hours'){
       action='hours';
       if(token==='seal'){
          const morning=callbacks.hasNames?.();
          main=p('每抢修一夜，过磅员就给铜鳐钉一颗铆钉。第四十七夜，铜匠把外圈磨亮，唯独留下了最上头那一点红漆。')+
             p(morning?'老协议上写着谁能进金塔。今早，十二号线又报了「北缝」。下回排班，那六张折椅上坐的人也得算进去。':'老协议上写着谁能进金塔。有人在背面用铅笔问了一句，十二号线那班「回空」的车，怎么还得留六张椅子？')
       }
       const [number,time,where,,passage,quote]=rota[night];
       lid.textContent=where+'　·　第 '+number+' 夜';
       main=(token==='press'?'':main)+'<div class="datedSlip"><span>'+time+'　 /　 7B</span><p>'+passage+'</p><p>“'+quote+'”</p></div>';
    }
    if(key==='pier'&&(token==='model'||token==='plot')){
       main=(token==='plot'?'<p>东墙的金色光点跟着旧港的船走。它停在铜圈里时，栈桥就在船舷边。</p>':'<p>木匠留了一艘剖开水线的样船。Lark 的父亲指着第三排座位说，他女儿小时候踩在那儿看鱼。</p>')+'<div class="dockClock" aria-live="off"></div>'+main;
    }
    if(key==='ledger')main+=ledger;
    if(key==='rowan')action='tape';
    if(key==='vote'){
      const seats=Array.from({length:12},(_,i)=>'<i class="'+(i<5?'sky':i<10?'amber':i===10?'skip':s.result===1?'sky':s.result===2?'amber':'free')+'"></i>').join('');
      main+='<div class="ballot"><div>'+seats+'</div><div><b>早船　'+s.boat+'</b><em>热餐　'+s.meal+'</em><span>弃权　1</span></div></div>';
      if(s.result)main+=p('本班以 6 票对 5 票通过'+(s.result===1?'早船补贴。首班船票降至 1 铢，热餐仍是 8 铢。':'热餐补贴。热餐降至 5 铢，首班船票仍是 4 铢。'));
      else main+=p(q.body[1]);
      if(home)action='vote';
      else main+=rows([['旧港首班船','4 → 1 铢'],['蓝塔热餐','8 → 5 铢']]);
      if(s.redemption){post='<p class="stampLine">已留存　'+s.copy+'</p>'}
    }else{
      main+=q.body.slice(1).map(p).join('');
      if(key==='orbits')action='orbits';
      if(counter){
        const here=token===(counter===1?'boat':'meal');
        main+=rows([[counter===1?'首班船票面':'热餐价格',money(counter===1?s.fare:s.bowl)],['夜班补贴',s.result===counter?'本班已减 3 铢':s.result?'本班按原价':'等待表决']]);
        if(here&&s.result===counter&&!s.redemption)action='receipt';
        if(s.result===counter&&!s.redemption)post=p('本班有一张个人试用券。领取后保留存根，不扣除其他物品。');
      }
    }
    if(action==='tape'&&token==='cut'&&callbacks.canCut()){
       lid.textContent='把九秒接进破晓';$('leafNo').textContent='SIDE B　/　NIGHT ASSEMBLY';
       main=p('Ira 留好了伴奏。从第 78 秒起，有三个空位。最后一声留给谁？');action='cut'
    }
    book.innerHTML=main+'<div class="leafActions"></div><div class="stamp" hidden></div>'+post+(action==='cut'?'':'<blockquote>'+q.quote+'</blockquote>')+'<div class="leafDest"></div><div class="noStore"></div>';
    const ops=book.querySelector('.leafActions'),jumpBox=book.querySelector('.leafDest');
    if(action==='hours'){
       for(const [i,r] of rota.entries())button(ops,'night'+i,'第 '+r[0]+' 夜',()=>{night=i;draw('hours');$('night'+i).focus({preventScroll:true})},night===i);
       if(token==='press'){
          const band=document.createElement('div');band.className='inkBar';ops.append(band);
          button(band,'makeCopy',pressed===night?'再压一张':'压一张工时卡',()=>{pressed=night;close();callbacks.press(night)});
          if(pressed===night){
             button(band,'keepCopy','保存卡片　PNG',()=>takePrint(night));
             const c=impression(night);c.className='hoursCard';band.after(c)
          }
       }
    }else if(action==='vote'){
      for(const id of [1,2]){
        const txt=id===1?'早船　4 → 1 铢':'热餐　8 → 5 铢';
        button(ops,id===1?'castFerry':'castMeal',(s.result===id?'已投':'')+txt,()=>{
          if(ballot.vote(id)){callbacks.effect(id);draw('vote')}
        },s.result===id)
      }
    }else if(action==='receipt'){
      button(ops,'redeem',counter===1?'领取试行船票':'取一份夜班热餐',()=>{
        if(ballot.receipt(counter)){callbacks.effect(counter+2);draw(key)}
      })
    }else if(action==='cut'){
      desk=cuttingDesk(ops,button,callbacks);
      button(jumpBox,'returnTape','查看采声手记',()=>{token='';draw('rowan')})
    }else if(action==='tape'){
      if(callbacks.canCut())button(ops,'mixHere','打开九十秒剪辑台',()=>{token='cut';draw('rowan')});
      callbacks.tape.controls(ops,button,jump)
    }
    else if(action==='orbits')callbacks.ephemeris(ops,button);
    if(counter)receipt(counter,s);
    if(key==='vote'&&s.result){
       const id=s.result===1?'pier':'bowl';button(jumpBox,'readResult',s.result===1?'查看船票':'查看餐价',()=>draw(id));
    }
    if(!(action==='cut'||token==='press'&&key==='hours'||home&&key==='vote'||token==='boat'&&key==='pier'||token==='meal'&&key==='bowl')){
       button(jumpBox,'leafVisit',q.where+'　↗',()=>jump(q.go))
    }
    if(key==='pier'&&(token==='plot'||token==='model'))button(jumpBox,'joinFerry','到栈桥等船',()=>jump('ferry'));
    if(key==='towers')button(jumpBox,'history','读那四十七夜',()=>draw('hours'));
    if(counter&&s.result!==counter)button(jumpBox,'readMotion','查看议案',()=>draw('vote'));
    book.querySelector('.noStore').textContent=s.durable?'':'此浏览器限制了存储，记录只在本次游玩中有效。';
    book.scrollTop=0;callbacks.paint?.()
 }
 for(const key of keys)button(tabs,'',chapter[key],()=>draw(key));
 $('leafSeal').innerHTML=mark;
 $('leafPrev').onclick=()=>turn(-1);$('leafNext').onclick=()=>turn(1);
 $('leafClose').onclick=close;
 dialog.addEventListener('pointerdown',e=>{if(e.target===dialog)close()});
 function control(e){
   if(dialog.hidden)return false;
   const k=e.code;
   if(k==='KeyV')return false;
   if(k==='Tab'){
     const nodes=[...dialog.querySelectorAll('button')],first=nodes[0],last=nodes.at(-1);
     if((e.shiftKey&&document.activeElement===first)||(!e.shiftKey&&document.activeElement===last)||!dialog.contains(document.activeElement)){
       e.preventDefault();(e.shiftKey?last:first).focus()
     }
     return true
   }
   if(e.repeat)return true;
   if(k==='Escape'||k==='KeyO'||k==='KeyE')close();
   else if(k==='ArrowLeft'||k==='ArrowRight'){e.preventDefault();turn(k==='ArrowLeft'?-1:1)}
   else if(k==='KeyQ'||k==='KeyM'){close();return false}
   else if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();book.scrollBy(0,k==='ArrowUp'?-120:120)}
   return true
 }
 return {open,close,control,meter:()=>desk?.meter(),get visible(){return !dialog.hidden},state:()=>({...ballot.state(),chapter:dialog.hidden?'':current,access:token,pressed,night,cut:desk?.state()})}
}
