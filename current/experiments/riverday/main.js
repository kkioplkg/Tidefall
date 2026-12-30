import {keepsake} from './keepsake.js';
import {flightButtons,byTouch} from './flight-buttons.js';
import {guideHere} from './guide-here.js';
import {bookmarkPanel} from './bookmark-panel.js';
import {arrival,blueHour,calendar,area,drift,clock,stamp,label,clamp} from './weather.js';
import {strolls} from './strolls.js';
import {rail,aim} from './lens.js';
import {balconies} from './reach/tower-views.js';
import {arches} from './reach/span-views.js';
import {flightBand} from './reach/water-flight.js';
import {studio} from './render.js';
import {resident,marks,commute,stopsById} from './resident.js';
import {neighbourhood} from './walk.js';
import {route,gauge} from './layout.js';
import {navigator as pathfinder} from './directions.js';
import {atlas} from './atlas.js';
import {almanac} from './forecast.js';
import {soundscape} from './ears.js';
import {pulse} from './rain.js';
const {max,min,abs,hypot,PI,floor,round}=Math;
const $=id=>document.getElementById(id);
const canvas=$('world'),body=document.body,query=new URLSearchParams(location.search);
import {windStudy,reachStudy} from './wind/edition.js';
import {views,sundial,nextLight,nextMoment} from './wind/spots.js';
const storageKey='Tidefall.Linn.riverday.2';
const still=query.has('still'),pilot=query.has('play');
const storeMode=!windStudy&&!still&&!query.has('seed')&&!query.has('fresh')&&!pilot;
function read(){
 if(storeMode)try{
    const o=JSON.parse(localStorage.getItem(storageKey));
    if(o&&Number.isFinite(o.t)&&o.t>=0&&o.t<1e11&&Number.isInteger(o.seed))return o
 }catch{}
 return null
}
function fail(e){
 body.classList.remove('loading');
 $('problem').hidden=false;
 $('problem').querySelector('pre').textContent=e?.message||String(e);
 console.error(e)
}
let toast,sceneTime=0,change=1;
function notice(txt,ms=2730){
 $('toast').hidden=false;$('toast').textContent=txt;
 clearTimeout(toast);toast=setTimeout(()=>$('toast').hidden=true,ms)
}
function begin(){
 const model=studio(canvas,reachStudy&&(!still||query.has('warm'))),g=model.game;
 const who=resident(g,notice,still?undefined:arrive),p=who.p;
 let saved=read();
 const pinned=Number.parseInt(query.get('seed'),10);
 const seed=Number.isSafeInteger(pinned)?pinned:(saved?.seed??(still||!storeMode?331:Math.floor(1+Math.random()*2147483645)));
 const cal=calendar(seed),time=clock(arrival);
 g.calendar=cal;g.clock=time;g.kept=who.kept;g.resident=who;
 const zone=()=>area(p.x,p.z),sample=(v,t)=>cal.sample(t,area(v.x,v.z),drift(v.x,v.z));
 function draw(v,m,t=12,o={}){
    const q=sample(v,m);return model.paint(v,q,t,{flash:pulse(q,t),...o})
 }
 const book=keepsake(g);
 const debug={who,book,marks,guide:()=>pathfinder(g,who),commute,ground:who.ground,gauge,route,model,draw,aim,cal,rail,time,ready:false};
 globalThis.river=debug;
 if(still){
    model.resize(innerWidth,innerHeight,2);
    if(reachStudy&&query.has('warm')){
       model.prepare().then(()=>{body.classList.remove('loading');debug.ready=true},fail);
       return
    }
    body.classList.remove('loading');debug.ready=true;return
 }
 const sound=soundscape(notice),menu=$('panel'),hud=$('hud');
 let quality=clamp(+saved?.quality||(windStudy&&innerWidth>=930?2:1),0,2);if(saved?.quality===0)quality=0;
 let state='title',active='',defer=0,aimed=0,down=false,readyTime=0,prevRegion='',disk=0,okSave=true,advance=0,freezeUntil=0,ext=0;
 g.exploring=()=>state==='play'&&!active;g.sound=sound;
 let pointer=null,pinch=null,stick={x:0,y:0,run:false},held=new Set();
 const buttons=flightButtons(who,stick,()=>{
    release();who.fly();if(who.airborne)hint=0;change=2
 });
 function seek(to){
    const from=time.t;
    time.jump(to);
    g.brio.sketch.seek(from,time.t)
 }
 const map=atlas(g,who,travel,close,notice),wx=almanac({cal,time,zone,notice,here:()=>drift(p.x,p.z),seek,onJump(){sceneTime+=.076;freezeUntil=performance.now()+460;change=2},onDismiss:close});
 let titleBase=0,where=0,hint=0,hotkey='',lastMode='',entered=false;
 const shelf=windStudy?bookmarkPanel(book,label=>{
    sound.stopTake();wx.r.stop();map.cancel();
    if(g.iris.book.state().focus)g.iris.book.release();
    time.rate=1;prevRegion='';lastAction=null;hint=0;close();
    change=2;lastFrame=performance.now();freezeUntil=lastFrame+520;
    notice(label+'　·　已回到书签处',3340)
 }):null;
 function refresh(){
    if(windStudy){
       $('startLabel').textContent='去草甸';
       $('blue').textContent='桥上蓝调';
       $('address').textContent='LINN    /    TIDAL MEADOW';
       $('welcome').textContent='河流在这里汇入开阔的水面。回头能望见金塔。';
       return
    }
    $('startLabel').textContent=saved?'继续散步':'午后抵达';
    $('blue').textContent=saved?'桥上蓝调':'留在蓝调';
    $('address').textContent=saved?'DAY '+String(floor(saved.t/1440)+1).padStart(2,'0')+'　 /　 '+stamp(saved.t):'WILLOW QUAY　 /　 27';
    $('welcome').textContent=saved?'上次停在'+(saved.name||'旧港桥')+'，你可以从那里继续。':'今日起，旧港桥东边的柳岸公寓就是你的家。'
 }
 function persist(){
    if(state!=='play'||!storeMode)return;
    try{
       const a={t:time.t,seed,quality,home:g.willow.state,kept:who.kept,pose:who.save(),name:neighbourhood(who.p)[0]};
       localStorage.setItem(storageKey,JSON.stringify(a));saved=a
    }catch{okSave=false;$('saving').textContent='浏览器阻止了本地存档。此页关闭后进度会重置。'}
 }
 function setQuality(k){
    quality=k;
    for(let a of document.querySelectorAll('[data-quality]'))a.setAttribute('aria-pressed',+a.dataset.quality===k);
    change=1
 }
 function release(){
    sound.still();
    buttons.clear();held.clear();pointer=pinch=null;stick.x=stick.y=0;$('moPad').firstElementChild.style.transform='';
    who.stop()
 }
 function arrive(m){
    prevRegion='';change=1;map.cancel();hint=0;
    if(m.id==='origin')intro('向右过桥是新家。沿右岸北行，街角有一座拱廊。',7400);
    if(m.id==='ship')intro('走近模型按 E，能读到首航那天的票根。',5900);
    if(m.id==='sound')intro('左边的桌上能听见旧港破晓的九秒钟。走近黄铜管可以读藏品卡。',5910);
    if(m.id==='park')intro('沿栈桥走到底，可以坐在长椅上。晴天有人在东边的草地放风筝。',6700);
    if(m.id==='boathouse')intro('借艇栈台就在正前方。走到尽头按 E。想看登记簿，就从这里沿长廊往右走。',7800);
    if(m.id==='farm')intro('歪梨招牌下可以自取。沿路往前，过了白杨树再向右拐，就到一号玻璃棚。',7970);
    if(m.id==='garden')intro('这里是公共花房。门口右手边的橙树上挂着一块小牌。',6210);
    if(m.id==='willow')intro('把行李收好，或坐在窗边看看河面。',5810);
    if(m.id==='iris')intro('沿拱廊往前，旧书店在左，花店在右。',5300);
    if(m.id==='sonnet')intro('按 E 翻阅桌上的书。右前方还有一本金塔立体书。',5700);
    if(m.id==='clock')intro('池内的小球每天走一圈。铜线标出今天的日出和日落。',6060);
    if(m.id==='pier')intro('BRIO 在河边，每天早六点出炉，下午三点收摊。',5660);
    if(m.id==='plaza')intro('从前方的南门进，观光梯就在门厅尽头。',5680);
    if(m.id==='glass')intro('转身经过星仪，正面乘梯上星台，右边的绿门去 112 层花园。',6230);
    if(m.id==='garden112')intro('走到长椅边按 E 坐下。回程走近身后的电梯，再按 E。',6630);
    if(reachStudy&&m.id==='cape')intro('向前下坡到浅滩，往左沿小径去长风岬。按 M 选目的地，可以一路走回旧港。',7500);
    else if(m.id==='cape')intro(windStudy?'沿草坡走到水边，或按 9 直接过去。按 0 回望金塔。':'身后是看金塔的栈道。按 F 放飞相机，按 1 回旧港。',windStudy?4150:7900);
    if(reachStudy){
       if(m.id==='wester')intro('沿草脊向西走，白塔就在下一个岬角。按 M 查看沿途的路。',6900);
       if(m.id==='lantern')intro('门上留着两段话。绕到灯塔东侧，有张面朝群岛的长椅。',6630);
       if(m.id==='lyre')intro('往西北是银汊原。过桥沿草地上的小径走，就能听见海声。',7170);
       if(m.id==='braids')intro('沿河向北是回流湖，右手边的长椅可以坐下看水鸟。',6100);
       if(m.id==='bend')intro('小径往西通向草甸。隔着湖湾回望，还看得见金塔。',6700)
    }
    if(m.id==='summit')intro('沿着玻璃护栏往北走，能看见河流穿过的平原。',5340)
 }
 function intro(line,ms){
    hint=performance.now()+ms;$('intro').textContent=line;$('intro').hidden=false
 }
 function close(){
    shelf?.clear();
    const onTitle=state==='title';
    release();menu.hidden=true;body.classList.remove('modal','clean');
    map.hide();wx.hide();$('guide').hidden=true;$('start').hidden=!onTitle;hud.hidden=onTitle;
    active='';change=1;aimed=0;canvas.focus({preventScroll:true});
 }
 function open(id){
    if(active===id){close();return}
    shelf?.clear();
    if(state==='title')start(id==='atlas'?'blue':'resume',false);
    release();hud.hidden=true;body.classList.add('modal');body.classList.remove('clean');
    menu.hidden=false;active=id;
    $('toast').hidden=true;
    $('atlas').hidden=id!=='atlas';$('weather').hidden=id!=='weather';$('guide').hidden=id!=='guide';
    if(id==='weather')wx.open();
    if(id==='atlas'){
       map.open();
       if(reachStudy)$('flyAlong').textContent=who.cruise?(who.cruise.hold?'继续飞览':'暂停飞览'):'全境飞览'
    }
    if(id==='guide'){
       setQuality(quality);
       if(windStudy)guideHere(who,time.t,sample(p,time.t))
    }
    $(id).scrollTop=0;
    $(id).querySelector('button.close').focus({preventScroll:true})
 }
 function start(kind='resume',greet=true){
    if(state!=='title')return;
    state='play';$('start').hidden=true;hud.hidden=false;change=2;readyTime=performance.now();
    if(saved){
       g.willow.setState(saved.home);
       Object.assign(who.kept,saved.kept||{});
       time.jump(saved.t)
    }
    if(windStudy){
       // A new visit to the title screen is not a new stay in the city.
       const blue=kind==='blue',initial=blue?blueHour:sundial[0].m;
       let target=initial;
       if(entered){
          target=floor(time.t/1440)*1440+initial%1440;
          if(target<floor(time.t))target+=1440;
          else target=max(target,time.t)
       }
       time.rate=1;seek(target);entered=true;
       who.at(blue?'origin':'cape',true)
    }else if(kind==='blue'){
       time.jump(floor(time.t/1440)*1440+blueHour);who.at('origin',true)
    }else if(!saved||!who.load(saved.pose)){
       who.at('origin',true);if(!saved)time.jump(arrival)
    }
    close();
    if(greet){
       if(saved&&kind!=='blue')notice('欢迎回来　·　'+neighbourhood(p)[0],2610);
       else arrive(windStudy&&kind!=='blue'?stopsById.cape:marks[0]);
    }
    lastFrame=performance.now();freezeUntil=lastFrame+180
 }
 function titles(){
    sound.stopTake();persist();release();wx.r.stop();state='title';who.at('origin',true);close();map.cancel();
    titleBase=sceneTime;refresh();change=1;hud.hidden=true;$('toast').hidden=true;intro('',0)
 }
 function travel(id){
    if(state==='title')start('resume',false);
    const done=who.at(id);
    if(done){close();persist();notice(stopsById[id].name+'　·　'+stamp(time.t),1580)}
    else notice('这里暂时无法落脚。');
    return done
 }
 const small=matchMedia('(prefers-reduced-motion:reduce)');
 function soundBtn(){
    const b=sound.toggle();
    $('volume').setAttribute('aria-pressed',b);
    $('soundState').setAttribute('href',b?'#soundIcon':'#muteIcon')
 }
 $('startGame').onclick=()=>start('resume');$('blue').onclick=()=>start('blue');
 $('openMap').onclick=()=>open('atlas');
 $('watch').onclick=()=>open('weather');$('atlasBtn').onclick=()=>open('atlas');
 $('volume').onclick=soundBtn;$('guideBtn').onclick=()=>open('guide');
 $('titles').onclick=titles;$('actHere').onclick=interact;$('photo').onclick=photo;
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=close);
 document.querySelectorAll('[data-quality]').forEach(b=>b.onclick=()=>setQuality(+b.dataset.quality));
 menu.addEventListener('pointerdown',e=>{if(e.target===menu)close()});
 function sail(){
    if(active)close();
    release();
    if(who.scenic()){hint=0;map.cancel();change=2;prevRegion=''}
 }
 if(reachStudy)$('flyAlong').onclick=sail;
 function aimScope(){
    if(!g.taken?.scope||active||state!=='play')return;
    who.changeBody(small.matches);change=2;aimed=performance.now();canvas.focus({preventScroll:true})
 }
 $('aimScope').onclick=aimScope;
 function interact(){
    const q=who.use();
    if(reachStudy&&who.airborne&&!q)notice('脚下不适合落脚。移到平地或桥面，再按 E。F 可回到起飞处。',3670);
    if(q==='touchdown'){release();prevRegion=''}
    hint=0;change=1;persist()
 }
 function escape(){
    if(active==='guide'&&shelf?.back())return;
    if(active){close();return}
    if(body.classList.contains('clean')){body.classList.remove('clean');return}
    if(state==='title')return;
    if(wx.r.active){wx.r.stop();return}
    if(g.iris.book.state().focus){g.iris.book.release();return}
    if(who.mode==='sit'||who.mode==='postcard'){who.stand();return}
    if(who.mode==='air'){who.fly();return}
    if(who.mode==='lift'||who.mode==='water'||who.mode==='rowing'){who.use();return}
    if(map.pin){map.cancel();return}
    open('guide')
 }
 const quick={Digit1:'origin',Digit2:'willow',Digit3:'plaza',Digit4:'glass',Digit5:'park',Digit6:'ship',Digit7:'quay',Digit8:'cape'};
 function stepLight(replay=false){
    if(!windStudy||state!=='play'||active)return;
    const photo=replay?nextLight(time.t):null;
    wx.r.stop();seek(photo?photo.m:nextMoment(time.t,sample(p,time.t).event));
    change=2;freezeUntil=performance.now()+500;
    const q=sample(p,time.t);
    const condition=q.kind==='bow'&&q.double?'双虹':label(q);
    notice((replay?'回看　·　':'')+condition+'　·　第 '+(1+floor(time.t/1440))+' 日　'+stamp(time.t),2310);
    canvas.focus({preventScroll:true})
 }
 if(windStudy){
    $('daylight').onclick=e=>stepLight(e.shiftKey);
    for(let {key,id} of views)quick['Digit'+key]=id
 }
 function keydown(e){
    let k=e.code;
    if(e.metaKey||e.altKey||e.ctrlKey&&k!=='ControlLeft'&&k!=='ControlRight')return;
    if(k==='Escape'){e.preventDefault();if(!e.repeat)escape();return}
    const target=e.target;
    if(target?.tagName==='INPUT'&&k.startsWith('Arrow'))return;
    if(target?.tagName==='BUTTON'&&(k==='Space'||k==='Enter')&&(active||state==='title'))return;
    if(k==='KeyT'||k==='KeyM'||k==='Slash'){
       if(!e.repeat)open(k==='KeyT'?'weather':k==='KeyM'?'atlas':'guide');
       e.preventDefault();return
    }
    if(active){
       if(k==='KeyR'&&!e.repeat)wx.r.toggle();
       if(active==='weather'&&k==='Enter'&&!e.repeat&&target?.tagName!=='BUTTON')wx.jump(wx.selected);
       return
    }
    if(quick[k]){
       if(!e.repeat)travel(quick[k]);e.preventDefault();return
    }
    if(state==='title'){
       if(!e.repeat&&(k==='Enter'||k==='Space')){e.preventDefault();start('resume')}
       return
    }
    if(k==='Tab')return;
    if(k.startsWith('Arrow')||k==='Space'||k==='ShiftLeft'||k==='ShiftRight')e.preventDefault();
    held.add(k);if(e.repeat)return;
    switch(k){
       case 'KeyL':stepLight(e.shiftKey);break;
       case 'KeyO':soundBtn();break;
       case 'KeyR':wx.r.toggle();break;
       case 'KeyE':interact();break;
       case 'KeyV':who.switchEye();change=2;break;
       case 'KeyJ':if(reachStudy)sail();break;
       case 'KeyF':who.fly();if(who.airborne)hint=0;change=2;break;
       case 'Space':who.jump();break;
       case 'KeyN':map.toggle();break;
       case 'KeyH':body.classList.toggle('clean');break;
       case 'KeyP':photo();break;
       case 'KeyZ':if(g.taken?.scope)aimScope();else who.zoom(p.fov<49?66:31);break;
    }
 }
 addEventListener('keydown',keydown);
 addEventListener('keyup',e=>held.delete(e.code));
 canvas.addEventListener('wheel',e=>{
    if(state!=='play'||active)return;
    e.preventDefault();who.zoom(p.fov*Math.exp(clamp(e.deltaY,-124,124)*.00163));aimed=performance.now()
 },{passive:false});
 canvas.addEventListener('contextmenu',e=>e.preventDefault());
 const finger=e=>({id:e.pointerId,x:e.clientX,y:e.clientY,touch:e.pointerType==='touch'});
 const span=other=>max(8,hypot(pointer.x-other.x,pointer.y-other.y));
 canvas.onpointerdown=e=>{
    if(state!=='play'||active)return;
    if(pointer){
       if(!pointer.touch||e.pointerType!=='touch'||pinch||(!g.taken?.scope&&!g.taken?.bearing))return;
       const other=finger(e);
       pinch={other,start:span(other),lens:Math.tan(p.fov*Math.PI/360),seat:g.taken}
    }else pointer=finger(e);
    canvas.setPointerCapture(e.pointerId);
    canvas.focus({preventScroll:true})
 };
 canvas.onpointermove=e=>{
    if(!pointer)return;
    if(pinch){
       if(pointer.id===e.pointerId)pointer=finger(e);
       else if(pinch.other.id===e.pointerId)pinch.other=finger(e);
       else return;
       if(pinch.seat===g.taken){
          who.zoom(Math.atan(pinch.lens*pinch.start/span(pinch.other))*360/Math.PI);
          aimed=performance.now()
       }
       return
    }
    if(pointer.id!==e.pointerId)return;
    const a=e.clientX-pointer.x,b=e.clientY-pointer.y;pointer.x+=a;pointer.y+=b;
    const f=(e.pointerType==='touch'?2:1)*Math.PI*p.fov/180/max(307,innerHeight)*1.85;
    who.glance(-a*f,-b*f);aimed=performance.now()
 };
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{
    if(pointer?.id===e.pointerId){pointer=pinch?.other??null;pinch=null}
    else if(pinch?.other.id===e.pointerId)pinch=null
 };
 const pad=$('moPad');
 function slide(e){
    if(!pad.hasPointerCapture(e.pointerId))return;
    const b=pad.getBoundingClientRect();
    let x=(e.clientX-b.left-49)/36,y=(e.clientY-b.top-49)/36,t=max(1,hypot(x,y));
    x/=t;y/=t;stick.x=x;stick.y=-y;pad.firstElementChild.style.transform='translate('+x*31+'px,'+y*31+'px)'
 }
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);slide(e)};
 pad.onpointermove=slide;pad.onlostpointercapture=()=>{stick.x=stick.y=0;pad.firstElementChild.style.transform=''};
 $('moFast').onclick=()=>{$('moFast').setAttribute('aria-pressed',stick.run=!stick.run)};
 const key=(...arr)=>+arr.some(v=>held.has(v));
 let lastFrame=performance.now(),renderTime=-1,lastSample=-1,lastUpdate=-1,lastAction='',fps=0,weight=33,lastPoint=0,frame=0,reveal=false,started=false;
 function pump(dt,t){
    const turn=key('ArrowLeft')-key('ArrowRight'),tilt=key('ArrowUp')-key('ArrowDown'),fast=key('ShiftRight','ShiftLeft')||stick.run;
    const u=key('KeyD')-key('KeyA')+stick.x,v=key('KeyW')-key('KeyS')+stick.y;
    if(turn||tilt){
       const k=g.taken?.scope?p.fov/59:1;
       who.glance(turn*dt*1.623*k,tilt*dt*1.16*k);aimed=performance.now()
    }
    const lift=clamp(key('Space')-key('ControlLeft','ControlRight','KeyC')+stick.rise,-1,1);
    // Sub-steps keep the collision radius consistent at lower GPU rates.
    const n=max(1,Math.ceil(dt/.027));
    for(let i=0;i<n;i++)who.update(dt/n,t,u,v,lift,fast,key('KeyX'))
 }
 function hudUpdate(now,q){
    buttons.draw();
    const c=who.cruise;
    const [a,b]=c?[c.name,(c.hold?'已暂停':'飞览')+'　·　'+floor(c.t/60)+'∶'+String(floor(c.t)%60).padStart(2,'0')+' / 2∶48']:who.rowing?['镜湖 · MINNOW',who.rowing.home?'正在返航':who.rowing.bow?'船头视角　/　V 跟船':'自由划船　/　V 船头']:who.voyage?['河湾渡船',who.voyage.out?'LINN  /  DUNE':'LINN  /  WILLOW']:who.airborne?(reachStudy?['飞行相机',byTouch()?'按住箭头升降　·　右下角返回':'空格 ↑　CTRL ↓　·　X 慢飞　·　F 返回']:['飞行相机','FREE CAMERA']):who.ride?['观光梯','MERIDIAN  /  '+round(p.y-1.604)+' M']:neighbourhood(p);
    const title=a+b;
    if(title!==prevRegion){prevRegion=title;$('area').textContent=a;$('locality').textContent=b}
    wx.header(q);map.tick();
    const act=who.action(),text=act?.label||'';
    if(text!==lastAction){
       lastAction=text;$('actHere').hidden=!text;$('actionRow').hidden=!text;
       $('say').textContent=text;$('aimScope').hidden=!g.taken?.scope
    }
    if(g.taken?.scope&&$('nextBody').textContent!==g.taken.nextBody)$('nextBody').textContent=g.taken.nextBody
    $('intro').hidden=who.airborne||hint<=now||!!text||!!map.pin||!$('toast').hidden;
    $('keys').style.opacity=(now-readyTime<13900&&!text)?'1':'0';
    $('keys').hidden=who.airborne||now-readyTime>14800;
    if(lastMode!==who.mode){lastMode=who.mode;hud.classList.toggle('reading',lastMode==='sit');change=2}
 }
 function size(level,frame=false){
    const ratio=innerWidth/innerHeight;
    let dpr=min(1.38,devicePixelRatio);
    const tall=ratio<1,aim=max(innerWidth,innerHeight);
    // Stop the resolution changing while the player is moving.
    const edge=frame?min(4096,max(2400,aim*1.42)):level===0?[876,1280,1664][quality]:[1276,1836,2432][quality];
    const v=frame?edge:min(aim*dpr,edge);
    const w=round(tall?v*ratio:v),h=round(tall?v:v/ratio);
    const sig=w+'/'+h+'/'+level;
    if(sig!==lastSample){
       model.resize(w,h,level);lastSample=sig
    }
    return [w,h]
 }
 let taking=false;
 async function photo(){
    if(taking||active||state!=='play')return;
    taking=true;sound.still();
    const m=time.t;
    try{
       const [w,h]=size(2,true);draw(who.view(),m,sceneTime);
       const file=await new Promise(r=>canvas.toBlob(r,'image/png'));
       if(!file)throw Error('empty');
       const link=document.createElement('a');
       link.href=URL.createObjectURL(file);link.download='潮落城-'+neighbourhood(p)[0]+'-'+(floor(m/1440)+1)+'-'+stamp(m).replace(':','')+'.png';
       link.click();setTimeout(()=>URL.revokeObjectURL(link.href),14000);
       notice('已拍照　·　'+w+' × '+h+'　PNG',3200)
    }catch(e){notice('照片保存失败，请降低浏览器窗口尺寸后再试。')}
    finally{taking=false;change=2;lastFrame=performance.now()}
 }
 function loop(now){
    if(document.hidden||taking){lastFrame=now;requestAnimationFrame(loop);return}
    let dt=clamp((now-lastFrame)/1000,0,3);lastFrame=now;
    if(active&&change===0){requestAnimationFrame(loop);return}
    const title=state==='title';
    const prev=sceneTime;
    if(!active){
       sceneTime+=dt;
       if(!title){
          if(now>=freezeUntil)time.step(dt);
          pump(min(dt,.279),sceneTime)
       }
    }
    const q=title?cal.sample(blueHour):sample(p,time.t);
    const moving=!title&&(who.moving||now-aimed<252);
    if(moving&&!who.ride)lastPoint=now;
    const fast=moving||(!title&&now-lastPoint<383);
    const level=title?1:fast?0:quality===2&&now-lastPoint>850?2:1;
    const interval=title?(small.matches?511:119):level===2?(windStudy&&(p.level==='cape'||reachStudy&&p.z< -1830)&&!small.matches?41:139):fast?0:53;
    if(change||now-renderTime>=interval){
       const d=now-renderTime;
       if(renderTime>0&&d<500)weight=weight*.917+d*.083;
       renderTime=now;
       size(level);
       const view=title?{...rail,fov:innerWidth/innerHeight<1?68:52.7}:who.view();
       const flash=small.matches?0:pulse(q,sceneTime);
       const nums=model.paint(view,q,sceneTime,{flash});
       // Transfer fades belong to the world, even when the HUD is hidden.
       $('wash').style.opacity=title?0:who.fade;
       frame++;
       Object.assign(debug,{frame,last:view,q,stats:nums,level,fps:1000/weight,state,active});
       if(!title){
          sound.mix(q,who,sceneTime,flash);
          if(!active)hudUpdate(now,q);
          if(!active&&now-disk>3900){persist();disk=now}
       }
       change=0;
       if(!reveal){
          reveal=true;body.classList.remove('loading');debug.ready=true;lastFrame=performance.now();
          if(windStudy){
             readyTime=lastFrame;
             if(state==='play'&&!who.airborne&&!visit&&stopsById[jump]&&(p.level==='cape'||reachStudy))arrive(stopsById[jump]);
             if(reachStudy&&state==='play'){
                if(query.has('tour'))sail();
                else if(!map.lead(query.get('to')))map.trace(query.get('walk'))
             }
          }
       }
    }
    requestAnimationFrame(loop)
 }
 function visibility(){
    release();persist();lastFrame=performance.now();sound.suspend(document.hidden);
    if(document.hidden)wx.r.stop();
    change=2
 }
 document.addEventListener('visibilitychange',visibility);
 addEventListener('pagehide',persist);
 addEventListener('blur',release);
 addEventListener('resize',()=>{change=2;lastSample=-1});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();persist();fail(new Error('图形上下文已丢失，请刷新页面恢复。'))});
 canvas.addEventListener('webglcontextrestored',()=>location.reload());
 Object.assign(debug,{start,travel,wx,map,time,open,close,photo,persist,titles,sound,interact,setQuality});
 setQuality(quality);refresh();close();
 let jump=location.hash.slice(1)||(windStudy?'cape':'');
 const visit=Object.hasOwn(strolls,jump)?strolls[jump]:null;
 if(Object.hasOwn(stopsById,jump)||visit){
    start('resume',false);
    if(windStudy||query.has('seed')){
       const previewMinute=Number(query.get('at'));
       if(query.has('at')&&Number.isFinite(previewMinute)&&previewMinute>=0&&previewMinute<4320)time.jump(previewMinute);
       else if(windStudy||query.has('fair'))time.jump(sundial[0].m)
    }
    const placed=visit?who.place(visit[1],visit[2]):travel(jump);
    if(visit){
       if(placed){close();notice(visit[0]+'　·　'+stamp(time.t),1820)}
       else travel('origin')
    }
    if(placed&&windStudy&&(p.level==='cape'||reachStudy)){
       const args=(query.get('look')||'').split(',').map(Number);
       if(args.length===4&&args.every(Number.isFinite)){
          const [heading,tilt,focal,shift]=args;
          p.a=-heading%360*Math.PI/180;p.b=clamp(tilt*Math.PI/180,-1.435,1.436);
          p.fov=clamp(focal,19,86);p.shift=clamp(shift,0,1);
       }
       sceneTime=5
    }
    const perch=query.get('perch');
    const stops=jump==='plaza'?balconies:jump==='bridge'?arches:null;
    if(placed&&reachStudy&&stops&&p.level==='street'&&Object.hasOwn(stops,perch)){
       const v=aim(...stops[perch]),roof=who.skyline.ceiling(v.x,v.z);
       const [minEye,maxEye]=flightBand(g,v.x,v.z,v.y,roof);
       if(v.y>=minEye&&v.y<=maxEye){
          who.fly();
          if(who.airborne){Object.assign(p,v);hint=0}
       }
    }
 }
 else if(pilot)start('resume',false);
 if(reachStudy){
    document.querySelector('#waiting span').textContent='云层与河面的光正在铺开';
    model.prepare().then(()=>{lastFrame=performance.now();requestAnimationFrame(loop)},fail)
 }else requestAnimationFrame(loop)
}
function launch(){try{begin()}catch(e){fail(e)}}
if(windStudy&&!still)requestAnimationFrame(()=>requestAnimationFrame(launch));
else launch()
