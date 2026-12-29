// The manifest contains places, not a contact list. Read it from U, or
// work directly on a press, listening receiver, table, station or receipt.
import {bulletin,localSessions} from './edition.js';
import {crew,produce,translated,other,boardingPlan,half,seconds,unload} from './line-twelve.js';
import {watchView} from './night-window.js';
import {gates} from './north-plan.js';
const points=new Map(gates.map(g=>[g.id,g]));
const colour={window:'#e5b479',west:'#ff9b76',east:'#8ce8be',desk:'#b1bffa',receipt:'#ffd392',log:'#aadede'};
const title={window:'金塔 62 层',west:'铆湾交班闸',east:'晴棚装筐台',desk:'北缝总站',receipt:'金塔南站',log:'洛温的采声包'};
const number={window:'01',west:'02A',east:'02B',desk:'03',receipt:'04',log:'00'};
const station={window:'NORTH WINDOW',west:'RIVET BASIN',east:'SUNFOLD',desk:'NORTH SEAM',receipt:'MERIDIAN',log:'FIELD RECORDING'};
const cmd=(a,t,kl='',extra='')=>'<button type="button" data-act="'+a+'" class="'+kl+'" '+extra+'>'+t+'</button>';
const travel=(id,label='')=>cmd('go-'+id,(label||points.get(id)?.title)+'　↗','nwTravel');
const close=t=>cmd('close',t||'回到街上','nwPlain');
const both=s=>[s.west?'':travel('rivet'),s.east?'':travel('glasshouse')].join('');
const next=s=>s.first?s.arrivals?travel('lookout','回北窗答铃'):travel('seam'):s.ready?travel('seam','去北缝试排'):both(s);
function answer(s){
  if(s.signed)return '北缝已恢复报站';
  if(s.first)return s.arrivals?'回到 62 层北窗答铃':'等到站回执，或随车去金塔';
  if(s.ready)return '在北缝为两份班单试排';
  if(s.west)return '去晴棚看装筐时间';
  if(s.east)return '去铆湾核对工时卡';
  return s.started?'核对铆湾和晴棚的两张班单':'北窗还亮着'
}
function order(s){
 const c=s.first===crew;
 return c?'放下六只折椅，先接西堤的夜班。晴棚把菜移到背阴的格架，首筐跟下一班走。':
 '把折椅收上去，六筐菜先去金塔。值班员把取暖器转向候车椅，下一班接西堤的六个人。'
}
function received(s){
 if(s.arrivals===2)return s.first===crew?
   '汤送过来了。约克把先分到的面包掰成小块，蘸着汤吃。最后一块给送筐的人留着。':
   '最后一个坐下的是 Ione 的爸爸。妮玛说，这辈子头一回给他们盛汤，六只碗能一起翻过来。';
 return s.first===crew?'约克把手套挂好了。面包一人一块。妮玛让他们先吃着，鲜菜汤得等下一趟。':
 '蓝筐的封条交到餐窗。菜已经下锅，六只碗还倒扣着，等西堤那班人。'
}
function soundstrip(done){
 let bars='';
 for(let i=0;i<89;i++){
    const gap=i>32&&i<60,r=Math.sin(i*3.274)*.42+.57*Math.cos(.273*i)+.083*Math.cos(5*i);
    const h=gap&&!done?3:Math.round(7+Math.abs(r)*46*(.37+.65*Math.sin(i*.122)**2));
    bars+='<i style="height:'+h+'px"'+(gap?' class="break"':'')+'></i>'
 }
 return '<div class="nwSound '+(done?'fixed':'')+'"><div>'+bars+'</div><footer><span>REEL　47</span><b>'+(done?'北缝 · 12':'⋯　空白　⋯')+'</b><span>04:53</span></footer></div>'
}
function text(who,line){
 return '<blockquote><b>'+who+'</b>'+line+'</blockquote>'
}
function evidence(s){
 return '<div class="nwData">'+[['W','西堤放班',s.west],['E','首筐出棚',s.east]].map(([a,b,c])=>'<div class="'+(c?'written':'')+'"><b>'+a+'</b><span>'+b+'</span><strong>'+(c?'04:53':'— —')+'</strong></div>').join('')+'</div>'
}
function manifest(s){
 const first=translated[s.first],last=translated[other(s.first)];
 return '<div class="nwTicket"><small>LINE 12　　　NORTH SEAM　→　MERIDIAN</small>'+
   '<div><span>先发</span><b>'+first+'</b><em>'+(s.arrivals?'已到站':'途中')+'</em></div>'+
   '<div><span>接续</span><b>'+last+'</b><em>'+(s.arrivals===2?'已到站':'下一班')+'</em></div>'+
   '<small>04:53　 /　 47　　·　　'+(s.signed?'北窗已答铃':'北窗待答铃')+'</small></div>'
}
function stamp(s){
 let marks='';
 for(let i=0;i<6;i++)marks+='<i><b>0'+(i+1)+'</b><span></span></i>';
 return '<div class="nwPunch'+(s.west?' marked':'')+'"><div><span>RIVET　 /　 WEST LOCK</span><b>'+ (s.west?'04:53':'04:5_')+'</b></div><section>'+marks+'</section><small>泵室三班　 ·　 #047　　　'+(s.west?'06　人':'空架回送')+'</small><em>交班</em></div>'
}
function east(s){
 return '<div class="nwStack"><div class="nwInvoice"><div>SEED HALL　/　装车</div><span>北缝　　04 ︱ 53</span><b>06　·　BLUE</b></div>'+
   '<div class="nwSheet"><i>＋</i><span>LAST BOWL　/　餐窗</span><b>到货　　▱　▱　▱</b><em>＋</em></div></div>'+
   (s.east?'':'<label class="nwRange"><span>错开</span><input type="range" min="0" max="100" step="1" value="17" id="nwSlide" aria-label="移动灯板让两个十字对齐"><span>重合</span></label>')
}
function seats(choice){
 let marks='';
 for(let i=0;i<6;i++)marks+='<i><b></b><em></em></i>';
 return '<div class="nwTrain '+choice+'">'+marks+'</div>'
}
function westDoor(s){
   const {wait,load}=boardingPlan(s.time,true,s.first);
   return (wait>4.271?'候下一班':'西侧上车')+' · '+(translated[load]||'回空车')
}
export function nightNotes($,city,{audio,leave,go,clock,say,board,watch,valid,signals}){
 const api=city.atlasCity,ledger=api.shift;
 const box=$('nightCase'),sheet=$('nightBody'),open=$('nightOpen'),track=$('nightMark');
 let current='',choice='',moving=false,seen=0,align=17,last='',busy=0,backTo=null;
 function closeCase(){
    if(!box.open)return;
    clearTimeout(busy);busy=0;current='';moving=false;
    box.close();backTo?.blur();backTo=null
 }
 function show(k='log'){
    if(!valid(k))return;
    if(!box.open){backTo=document.activeElement;leave()}
    if(['window','desk'].includes(k))ledger.prove(k);
    if(k==='receipt'&&ledger.read().arrivals)ledger.prove(k);
    box.dataset.site=k;current=k;moving=false;choice='';align=17;seen=ledger.read().arrivals;
    paint();
    if(!box.open)box.showModal();
    if(k==='window')audio.field?.(ledger.names?'reply':'gap');
    if(k==='east'&&!ledger.read().east)$('nwSlide')?.focus({preventScroll:true});
    else $('nightClose').focus({preventScroll:true})
 }
 function paint(){
    const s=ledger.read(),k=current;
    if(!k)return;
    const c=colour[k],places=['window','west','east','desk','receipt'];
    box.style.setProperty('--accent',c);
    $('nightSite').textContent=number[k]+'　/　'+station[k];
    $('nightRoom').textContent=title[k];
    const head=(h,r='')=>'<h2 id="nightLabel">'+h+'</h2>'+(r?'<p>'+r+'</p>':'');
    let b='',actions='';
    if(k==='log'){
       b=head('北窗还亮着',!s.first?'每天清晨 04:53，有辆写着「回空」的车从湖的东岸开出来。洛温在旧广播里听见，车到站时有人从里面敲了六下。':s.signed?'有了站名，下一轮排班就得把乘客也算进去。'+(s.arrivals===2?received(s):'口袋里的钥匙不再叮当作响。'):s.arrivals?received(s):order(s));
       b+=s.first?manifest(s):evidence(s);
       b+='<div class="nwGoal">'+answer(s)+'</div>';
       if(!s.started)actions=travel('lookout','去 62 层北窗')+travel('seam','去北缝');
       else if(s.signed)actions=travel('seam','回车站')+travel('lookout','重听广播')+(s.arrivals===2?travel('returns','去南站看早饭'):'');
       else if(s.first)actions=(s.arrivals?travel('lookout','回北窗'):travel('seam','乘车去金塔'))+travel('returns','去接收台');
       else actions=next(s);
       if(!s.signed)actions+=cmd('follow',s.tracking?'收起追踪':'显示追踪','nwPlain');
       b+='<small class="nwAside">'+(s.first?'两班都到站并答铃后，可回北缝重排。':'04:53 是交班车的发车时刻。两张单的先后由你决定，不用赶。')+'</small>'
    }
    if(k==='window'){
       b=head(s.signed?'北缝，下一站金塔':s.arrivals?'有人从金塔回了一声':'报站里少了两个字');
       b+=soundstrip(s.signed);
       if(!localSessions&&!s.signed)b+=text('北窗收讯',bulletin.gap);
       if(s.signed){
         b+=text('报站录音　/　04:53','「北缝，北缝。请把湿外套挂上去，别坐在筐带上。下一站，金塔。」');
         b+='<p>值夜员扳下铜柄。塔腰的三扇灯窗依次打开，把回信送到湖对岸。'+(s.arrivals>1?'工班和头一批菜都到了。':'还差'+translated[other(s.first)]+'，下趟就到。')+'</p>';
         actions=cmd('listen',audio.on?'重听答铃':'开启声音试听','nwHot')+close('留在北窗')
       }else if(s.arrivals){
         b+=text('南站回电　/　Felix',received(s));
         b+='<p>把十七室旧钥匙上的铜片贴近话筒，回一短一长。北缝值班员在等你把站名接回报站里。</p>';
         actions=cmd('reply','答铃，接回站名','nwHot')+close('再听一会儿')
       }else{
         b+=text('洛温　/　采声员','「我认得这个缺口。十七室那把旧钥匙，边上也有一个。」');
         b+='<p>'+(s.first?'北缝已放行。等金塔收到第一批，听筒就能接通。':'大停潮后，北缝只在工班表里留了一个格子。看湖两边。西堤放班，晴棚出菜，两盏灯同时亮起。')+'</p>';
         actions=s.first?travel('returns','去南站等车'):next(s);actions+=cmd('listen',audio.on?'听缺口':'开启声音试听','nwPlain')
       }
    }
    if(k==='window')actions+=cmd('signals','看两岸信号','nwPlain');
    if(k==='west'){
       b=head(s.west?'六道磨痕':'旧卡还差最后一栏')+stamp(s);
       b+=text('Mara　/　潮闸钳工',s.west?'「今晚一共坐了六个人。回空是指货架，谁说车里没人？」':'「把纸插到底。头两声是潮闸，第三声才算下班。」');
       if(s.west){
         b+='<p>工时卡背面写着，西堤泵室的六个人在北岸收工。新班表准备拆掉他们一直坐的折椅。</p>';
         actions=next(s)+close()
       }else actions=cmd('press','压下打卡机','nwHot')+cmd('read','直接核对尾页','nwPlain')
    }
    if(k==='east'){
       b=head(s.east?'一车，两份班单':'对齐两张薄纸')+east(s);
       b+=text('Ione　/　拣菜员',s.east?'「那六张椅子翻上去，正好放下六筐。等这口汤的人里，也有我爸。」':'「一张从棚里带来，一张从餐窗捎来。拖动灯板，让十字落在同一处。」');
       if(s.east){
         b+='<p>蓝筐从北岸上车。04:53，是赶上蓝塔第一锅汤的那一班。</p>';actions=next(s)+close()
       }else actions=cmd('auto','自动对齐','nwPlain')+cmd('check','透光核对','nwHot','disabled')
    }
    if(k==='desk'){
       b=head(s.first?'这班车的去向':s.ready?'先让谁上车':'没有乘客的末班车');
       if(!s.ready){
          b+=evidence(s)+text('Linn　/　北缝值班员','「别急着签。西堤那六张打卡纸和晴棚的出货单，你看过哪一份？」');
          b+='<p>座椅和货架共用同一排锁扣。两份单子都在，就能把这趟回空车改成两班接驳。</p>';
          actions=both(s)+close('先搁一搁')
       }else if(!s.first||choice==='again'||choice){
          b+='<p>两班都开。你来试排，Linn 签字。只改今晚的顺序，议案 24 和餐费照旧。</p>';
          const planned=choice===crew||choice===produce;
          b+='<div class="nwPlans">'+[crew,produce].map(v=>cmd('pick-'+v,seats(v)+'<b>'+(v===crew?'先接人':'先送菜')+'</b><small>'+(v===crew?'放下折椅':'收椅装筐')+'</small>',choice===v?'selected':'','aria-pressed="'+(choice===v)+'"')).join('')+'</div>';
          b+='<p class="nwSummary">'+(planned?order({first:choice}):'选一个方案，查看谁需要再等一班。')+'</p>';
          actions=cmd('send','确认本次试排','nwHot',planned?'':'disabled')+close('先不签')
       }else{
          b+=manifest(s)+'<p>'+(s.arrivals?received(s):order(s))+'</p>';
          actions=cmd('ride',westDoor(s),'nwHot');
          if(s.arrivals===2)actions+=travel('bowl','去蓝塔餐窗');
          if(s.signed&&s.arrivals===2)actions+=cmd('again','试排下一轮','nwPlain');
          actions+=close('站台看发车')
       }
    }
    if(k==='receipt'){
       b=head(s.arrivals?s.arrivals===2?'两张签条，六份早饭':'到站回执':'接收台还没响')+manifest(s);
       if(s.arrivals)b+=text('Felix　/　搬运工',received(s));
       b+='<p>'+(s.arrivals===2?'两张签条压在接收台上。往北几步，六张靠背椅都坐满了。'+(s.signed?'':'到金塔 62 层北窗，用铜片答铃。'):s.arrivals?'第二批跟下一班车。'+(s.signed?'北窗的答铃已经传回来了。':'到金塔 62 层北窗，用铜片答铃。'):'车还在途中。站在车门外，等接收员把签条送上来。')+'</p>';
       if(s.arrivals)b+='<p>顺南坡下到弯廊，看看铜钩上的刻痕。一划先到，两划随后。</p>';
       actions=s.arrivals?travel('lookout',s.signed?'重听报站':'去北窗答铃'):cmd('ride','乘车去北缝','nwHot');actions+=travel('press','读《潮落早报》')+close('留在站台')
    }
    if(k!=='log'){
       b+='<footer class="nwStrip">'+places.map(p=>'<i class="'+(p===k?'now ': '')+(s[p]?'okay':'')+'"></i>').join('')+'<small>04:53　/　'+(s.signed?'已答铃':'回空线')+'</small></footer>'
    }
    sheet.innerHTML=b+'<div class="nwFoot">'+actions+'</div>'+(!s.saved?'<p class="nwVolatile">浏览器未开放存储，这份排班只在当前页面保留。</p>':'');
    if(k==='east')fit();
    box.scrollTop=0
 }
 function fit(){
   const control=$('nwSlide'),s=ledger.read();
   if(!control&&!s.east)return;
   const v=s.east?73:align;
   const ok=Math.abs(v-73)<3;
   if(control)control.value=v;
   sheet.style.setProperty('--sheet',(ok?0:(v-73)*.522)+'%');
   const e=sheet.querySelector('[data-act="check"]');
   if(e)e.disabled=!ok;
   sheet.querySelector('.nwStack')?.classList.toggle('fit',ok)
 }
 function click(e){
   const b=e.target.closest('button[data-act]');
   if(!b||moving||b.disabled)return;
   const act=b.dataset.act,s=ledger.read();
   if(act==='close'){closeCase();return}
   if(act.startsWith('go-')){closeCase();go(act.slice(3));return}
   if(act==='signals'){closeCase();signals();return}
   if(act==='ride'){closeCase();board();return}
   if(act==='follow')ledger.follow(!s.tracking);
   if(act==='listen'){
      if(!audio.on)$('audioBtn').click();
      audio.field?.(s.signed?'reply':'gap');b.textContent=s.signed?'重听答铃':'重听缺口';return
    }
   if(act==='press'){
      audio.field?.('stamp');api.fieldHit=clock();
      ledger.prove('west');moving=true;
      sheet.querySelector('.nwPunch')?.classList.add('thump');
      busy=setTimeout(()=>{moving=false;paint()},912);
      return
   }
   if(act==='read')ledger.prove('west');
   if(act==='auto'){align=73;fit();$('nwSlide')?.focus();return}
   if(act==='check'&&Math.abs(align-73)<3){ledger.prove('east');audio.field?.('glass')}
   if(act.startsWith('pick-'))choice=act.slice(5);
   if(act==='again')choice='again';
   if(act==='send'&&ledger.send(choice)){
      choice='';seen=0;audio.field?.('dispatch');
      closeCase();watch();say('12 号线　·　试排生效　/　面向车门按 E 同行',4722);return
   }
   if(act==='reply'&&ledger.sign()){audio.field?.('reply');say('北缝站　·　报站已接通',3260)}
   paint()
 }
 sheet.addEventListener('click',click);
 sheet.addEventListener('input',e=>{if(e.target.id==='nwSlide'){align=Number(e.target.value);fit()}});
 $('nightClose').onclick=closeCase;
 box.addEventListener('cancel',e=>{e.preventDefault();closeCase()});
 box.addEventListener('click',e=>{if(e.target===box){
    const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCase()
 }});
 function control(e){
    if(!box.open)return false;
    if(e.code==='KeyE'){
       e.preventDefault();
       if(!e.repeat&&!moving){
          const b=sheet.querySelector('button.nwHot:enabled');
          if(b)b.click();else if(!sheet.querySelector('button.nwHot'))closeCase()
       }
    }
    if(e.code==='Escape'||e.code==='KeyU'){e.preventDefault();if(!e.repeat)closeCase()}
    return true
 }
 function tick(visible){
   const s=ledger.read(),event=ledger.take();
   if(event){
     const line=translated[event.who]+'抵达金塔　·　'+(event.batch===1?'北窗可以答铃了':'两批均已签收');
     if(s.tracking) say(line,3861)
   }
   const on=visible&&s.tracking&&!s.signed&&!box.open;
   track.hidden=!on;
   if(on){
      const a=answer(s);
      if(last!==a){track.textContent='04:53　/　'+a;last=a}
   }
   if(box.open&&current==='desk'&&s.first){
      const door=sheet.querySelector('[data-act="ride"]');
      if(door&&door.textContent!==westDoor(s))door.textContent=westDoor(s)
   }
   if(box.open&&!moving&&seen!==s.arrivals){
      seen=s.arrivals;
      if(current==='receipt'&&s.arrivals)ledger.prove('receipt');
      paint()
   }
 }
 open.onclick=()=>show();
 track.onclick=()=>show();
 function deskPose(p){
   if(!box.open||current!=='window'||innerWidth<768||innerHeight<313)return;
   return watchView(p,innerWidth,innerHeight,innerWidth-box.getBoundingClientRect().left)
 }
 return {show,close:closeCase,control,tick,deskPose,get visible(){return box.open}}
}
