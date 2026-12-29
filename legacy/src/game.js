import {postalNotice,untilPost} from './quay-mail-plan.js';
import {riverLens} from './river-lens.js';
import {matchTime,matchView} from './auric-views.js';
import {flightOpening,flightChapters,flightSeconds} from './gold-loop.js';
import {auric,auricShots,auricSeconds,doorstep} from './auric-film.js';
import {envelope} from './postmark.js';
import {page as inesDrawing} from './sixth-page.js';
import {fieldBook} from './nursery-book.js';
import {screening} from './street-cinema.js';
import {filmstrip,northernPhoto} from './filmstrip.js';
import {darkroom} from './darkroom.js';
import {world,stations} from './world.js';
import {movie,duration,cuts} from './tour.js';
// Preserve the old archive in source. Main-line progress uses physical evidence.
import {upperCue,crownCue,doorHere,groundCue} from './north-cues.js';
import {onOrbit,arcName,onRing} from './waterfront-plan.js';
import {atRainCourt} from './rain-plan.js';
import {railJump} from './rail-clearance.js';
import {wardHeadroom} from './ward-clearance.js';
import {belowArch,inScales} from './weigh-plan.js';
import {region} from './north-plan.js';
import {projection} from './projection.js';
import {migration,length as runTime,passages} from './migration.js';
import {printFrame} from './print.js';
import {canPeer} from './meridian-glass.js';
import {facingAtlas} from './civic-lens.js';
import {drawerAccess} from './drawer-plan.js';
import {binoculars} from './telescope.js';
import {wayfinder} from './wayfinder.js';
import {chart} from './atlas.js';
import {walker} from './walker.js';
import {stairPace,footfall} from './stair-gait.js';
import {nightNotes} from './seam-notes.js';
import {transfers} from './transfer.js';
import {travel} from './travel.js';
import {inNorth} from './meridian.js';
import {nearestPad,pads,gatePad,northDock,padKeys,gateName} from './docks.js';
import {musicRoom} from './music-room.js';
import {fieldNotes} from './field-notes.js';
import {dawnScreen} from './dawn-screen.js';
import {berth,period as riverPeriod,mooring} from './river-life-route.js';
import {cityAction} from './night-vote.js';
import {albums,stylus,bulletin,localSessions} from './edition.js';
import {radioPanel} from './night-radio.js';
import {sound} from './sound.js';
const $=s=>document.getElementById(s);
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a));
import {daybook} from './solar-panel.js';
import {prepareCity} from './preparation.js';
async function start(){
 const canvas=$('view'),model=world(canvas),audio=sound(),keys=new Set(),at=$('atlas');
 const isRender=location.search.includes('render');
 if(!isRender){
   $('load').textContent='正在点亮金塔和临河街区 …';
   await prepareCity(model)
 }
 let player={...stations[0],fov:57},mode='title',clock=0,atlas=false,drag=false,bare=false,fly=false,film=0,previous='title',last=0,flash=0,steps=0,nearest=0,distance=0,idle=0;
 let movieSound=null,restoreMute=false;
 const cinema=projection($,model,audio,photo);
 let marks=new Set(),noticeTimer=0,frames=0,fps=0,since=0,floorScale=1,low=0,fast=0;
 const ram=Array(stations.length).fill(''),art=$('ref').src,credit=$('credit').textContent,hint=$('mapHint').innerHTML;
 let browsing=false;
 const trip=travel(model,say,audio),air=model.shuttle,walkGuide=$('guide').innerHTML;
 const body=walker(model,trip);
 const yardGauge=model.scene.userData.atlasCity.parallax.gauge;
 const radio=radioPanel($,audio,()=>$('audioBtn').click(),()=>{leaveLock();keys.clear()});
 const city=model.scene.userData,ballot=city.ballot;
 const lights=daybook($,city.solar,()=>{radio.close();leaveLock();keys.clear()},say,city.aurora);
 $('startSupper').onclick=()=>travelTo('table');
 const drift=city.atlasCity.harp,launch=city.atlasCity.lake.launch;
 const keysBar=$('harpKeys');
 const strings=['D','E','F♯','A','B','D ·','E ·','A ·'].map((note,i)=>{
    const button=document.createElement('button');
    button.innerHTML='<b>'+(i+1)+'</b><small>'+note+'</small>';
    button.setAttribute('aria-label','琴片 '+(i+1)+' · '+note);
    button.addEventListener('click',()=>{
      if(audio.park?.manual&&drift.prop.near(player)){audio.park.play(i);idle=0}
    });
    keysBar.append(button);return button
 });
 let harpRelease=0;
 function closeKeys(){
    if(keysBar.hidden)return;
    keysBar.hidden=true;
    harpRelease=performance.now()+1590;
    if($('toast').textContent.includes('四个音'))say('');
 }
 function windKeys(){
    if(!audio.park?.manual){closeKeys();return}
    const active=mode==='play'&&!fly&&!air.active&&!atlas&&!trip.motion&&trip.level==='ground'&&!jumpH&&drift.prop.near(player);
    if(!active){audio.park.touch(false);closeKeys();return}
    keysBar.hidden=false;
    if(active)for(let i=0;i<8;i++)strings[i].classList.toggle('strike',drift.hit[i]>.125)
 }
 const tape=city.tape=audio.tape;
 city.localRecord=()=>audio.radio.edition;
 city.receiver=()=>({levels:audio.radio.spectrum(audio.on),dial:audio.on&&audio.radio.status().volume?audio.radio.station:-1});
 const atSound=()=>fly||launch.active||trip.motion||air.active||trip.locked||jumpH>0?-1:tape.location(trip.level,player);
 function fieldPlay(n){
   if(tape.running){tape.stop();return}
   if(n===3&&!tape.size){pages.open('rowan');return}
   if(!audio.on)$('audioBtn').click();
   if(tape.play(n===3?-1:n))say(n===3?'WIRE ROOM　·　迟到的九秒':'保持位置三秒　·　只收录游戏内的声音',1770)
 }
 const screeningRoom=dawnScreen($,model,audio,{
   grade:restore=>model.grade(restore?lens:0),resize,
   visit(id){pages.close();travelTo(id)}
 });
 const pages=fieldNotes($,ballot,{
   screen:screeningRoom,station:audio.radio,tape,hasNames:()=>city.atlasCity.shift.names,canCut:()=>atSound()===3&&tape.size===3,
   listen:()=>{if(!audio.on)$('audioBtn').click()},
   open(){leaveLock();radio.close();clear();speaking=0;subtitles();say('')},
   close(){clear();hud()},
   effect(id){if(id<=2)audio.chime(id===1?5:4);else audio.counter(id===3?'print':'tray')},
   press(day){
      city.ledger.press(day,clock);
      audio.counter('print');say('第 '+[1,19,47][day]+' 夜　·　再按 E，可保存工时卡',3800)
   },
   ephemeris(area,button){city.orbit?.panel(area,button)},
   jump:travelTo
 });
 const readCity=()=>{
   if(air.active||scope.active||trip.motion||jumpH>0||atlas||mode!=='play'||still.active||music.active)return;
   const prompt=!fly&&cityAction(trip.level,player,city.observatory,ballot);
   pages.open(prompt?.[2]||'rowan',prompt?.[3])
 };
 $('cityBtn').onclick=readCity;
 const pilotHint='<kbd>X</kbd> 外部视角　<kbd>空格</kbd> 就近降落';
 const airGuide='<kbd>W S</kbd> 加减速　<kbd>A D</kbd> 转向　<kbd>Q E</kbd> 升降　<kbd>Shift</kbd> 加速　<kbd>X</kbd> 视角　<kbd>空格</kbd> 就近降落';
 let jumpH=0,vy=0,boost=false,energy=1,lens=0,echo=0,speaking=0,speaker=null;
 const eye=model.camera.position.clone();
 function subtitles(){
   if(speaking<=clock||!speaker||trip.motion||Math.hypot(speaker.x-player.x,speaker.z-player.z)>5.6){
    if(speaker)speaker.until=0;
    speaking=0;speaker=null;$('voice').hidden=true;return
   }
   eye.set(speaker.x,speaker.y+(speaker.chair?1.19:1.6),speaker.z).project(model.camera);
   if(speaker.name==='Eliot'){
    const label=trip.lakeside?.northWindow?'G '+glanceCaption():'';
    if($('phase').textContent!==label)$('phase').textContent=label
   }
   const upper=$('voice').classList.contains('high');
   $('voice').classList.toggle('high',eye.z<1&&eye.y<(upper?-.27:-.39))
 }
 const music=musicRoom(model,audio,active=>{leaveLock();clear();bare=active;sync();if(!active)hud()});
 // From Eliot's bench the three lamps are 46 degrees up. A voluntary
 // glance lets the visitor find them even from the shoulder camera.
 // No stored preference or standing pose is changed.
 const glass=riverLens();
 function railView(){
   return mode==='play'&&!fly&&!jumpH&&!scope.active&&!air.active&&!launch.active&&!trip.motion&&!trip.rest&&!trip.riding&&!trip.sailing&&trip.level==='ground'&&Math.abs(player.x)<6.85&&player.z>=.18&&player.z<6.72
 }
 let glance=null;
 const glanceCaption=()=>glance&&!glance.leaving?'回看湖面':'仰看北窗';
 function glanceBack(){
    const seat=trip.lakeside;
    if(!seat?.northWindow)return false;
    const {a,b}=player;
    const ret=glance&&!glance.leaving?glance:null;
    const dx=player.x+167.3,dz=player.z+626.308;
    const yaw=ret?ret.home.a:Math.atan2(dx,dz);
    const h=ret?ret.home.b:Math.atan2(240.413-player.y,Math.hypot(dx,dz))-.034;
    const da=Math.atan2(Math.sin(yaw-a),Math.cos(yaw-a));
    glance={seat,a,b,da,db:h-b,leaving:!!ret,home:ret?.home||{a,b},elapsed:0,duration:.558+.183*Math.abs(da)};
    hud();return true
 }
 function turnOnBench(dt){
    if(!glance)return;
    const q=glance;
    if(q.seat!==trip.lakeside){glance=null;return}
    if(q.free)return;
    const r=Math.min(1,(q.elapsed+=dt)/q.duration),k=r*r*(3-2*r);
    player.a=q.a+q.da*k;player.b=q.b+q.db*k;
    if(r===1){if(q.leaving)glance=null;else q.free=true}
 }
 const bureau=op=>trip.level==='forum'&&!fly&&!trip.motion&&!trip.rest&&jumpH===0?drawerAccess(player,op):0;
 const nearCast=op=>trip.level==='forum'&&!fly&&!trip.motion&&!trip.rest&&jumpH===0&&facingAtlas(player,op);
 const skywalk=()=>!fly&&!trip.motion&&!trip.rest&&!family?.active&&!mobile?.active(clock)&&jumpH===0&&canPeer(player,trip.level);
 const scope=binoculars(model),mobile=model.scene.userData.observatory?.mobile;
 function detach(){
   const publicLens=scope.civic||scope.mobile||scope.state()?.id==='aureole'||!!scope.state()?.sweep||String(scope.state()?.id).startsWith('orbit');
   scope.exit();$('veil').style.opacity=0;bare=false;clear();sync();hud();
   if(!publicLens&&mobile?.progress===1)say('跟在后面的小鳐　·　去金色铜鳐旁找 Lark 聊聊',4450)
 }
 $('unfocus').onclick=detach;

 const guide=wayfinder(model,trip,stations,{jump,close:toggleMap,say});
 let calibrated=model.people.signals().length===4;
 const cat=model.scene.userData.cat;
 function seesCat(){
   if(!cat||fly||air.active||trip.level!=='ground'||trip.motion||jumpH>0||!cat.near(player,clock))return false;
   const q=cat.position(clock),dx=q.x-player.x,dz=q.z-player.z;
   return !trip.rest&&player.b<.391&&-dx*Math.sin(player.a)-dz*Math.cos(player.a)>-.083;
 }
 function hello(){
   if(!seesCat()||!cat.greet(player,clock))return false;
   if(speaker)speaker.until=0;
   speaking=0;subtitles();
   const point=cat.position(clock);
   audio.purr(point,player);
   model.people.metCat();
   say('FLICKER　/　小闪'+(audio.on?'':'　·　V 打开声音'),2500);
   hud();return true
 }
 function speak(){
  if(fly||trip.motion||jumpH>0)return false;
  const contact=model.people.speak(player,clock,trip.riding);
  if(!contact)return false;
  const {name,role,line,signal,list,unlock}=contact;
  $('who').textContent=name.toUpperCase()+'　 /　 '+role;
  $('speech').textContent=line;
  $('phase').textContent=unlock?'两岸已同步　 /　 助推器回充速度提升':signal?'校时航标　 '+['N','E','S','W'].map(v=>list.includes(v)?'◆ '+v:'◇ '+v).join('　  '):'';
     if(name==='Ines')$('phase').textContent='G 看画';
   if(unlock)calibrated=true;
  if(speaker&&speaker.id!==contact.id)speaker.until=0;
  speaker=model.people.actors.find(actor=>actor.id===contact.id);
  speaking=clock+6.66;subtitles();
  $('voice').hidden=false;audio.chime(unlock?8:3);return true;
 }
 const names=['裸眼','钴蓝 · 琥珀','夕照 · 洋红','银盐 · 黑白'];
 function optics(){lens=(lens+1)%4;model.grade(lens);say('IRIS   /   '+names[lens]+'　·　L 切换镜片')}
 const roll=filmstrip($,viewPlate),letter=model.letter;
 const family=model.people.family;
 let windowZoom=null;
 const vinyl=model.scene.userData.observatory?.disc;
 const nursery=model.scene.userData.bloom;
 const passes=model.scene.userData.terminal?.passes;
 const inPort=()=>!fly&&!trip.motion&&(trip.level==='terminal'||trip.level==='gallery');
 function showPass(){
   if(!inPort()||!passes?.canSee())return false;
   leaveLock();clear();
   const s=passes.status(clock);
   viewPlate(passes.plate(),'NADIR · 观景票   /   已盖 '+s.seen.length+' 枚章　·　K 保存图版　·　E 返回'+(s.durable?'':'　·　当前浏览器仅能临时记录'));
   $('reference').dataset.post='nadir';return true;
 }
 function leafAction(a){
   if(!a)return;
   if(a.still){pauseFrame();return}
   if(a.book){
     leaveLock();clear();
     const summary=nursery.status(clock);
     viewPlate(fieldBook(summary),'夜花手记　/　'+summary.order.length+' 枚花印　·　K 保存图版　·　E 返回'+(summary.durable?'':'　·　当前浏览器仅能临时记录'));
     $('reference').dataset.post='herbarium';
     return
   }
   if(a.sound)audio.garden(a.sound,a.id,clock);
   if(a.text)say(a.text+(nursery.status(clock).durable?'':'　·　仅本次有效'),3650);
   hud()
 }
 const inGallery=()=>family&&trip.level==='deck'&&!trip.motion&&!fly&&!scope.active;
 function gather(){
   if(!inGallery())return false;
   if(family.ready){
     const lens=family.assist(player);
     if(lens){
       windowZoom={from:windowZoom?.from??player.fov,to:lens.fov};
       outdoor.follow(player,clock,lens);
       say('等两人都入镜，按 R 快拍　·　也可以按 I 定格',3120)
     }else say('走到窗前的相机标记，按 G 取景',3200);
     return true
   }
   if(family.start(player,clock)){
     speaking=0;subtitles();outdoor.cancel();
     say('“爸，过来一起拍一张。”　·　跟着 Lark 走到南窗',4320);
     hud();return true
   }
   return false
 }
 function familyPrint(){
   if(!inGallery()||!family.plate.available)return false;
   family.plate.download();say('正在保存　·　南窗合影');return true
 }
 // The rolling album is intentionally small. Expose an independent negative
 // for the 1572 x 908 paper inset without changing framing or manual optics.
 function windowNegative(view,fallback){
   const scale=Math.min(1572/canvas.width,908/canvas.height);
   const plate=document.createElement('canvas');
   plate.width=Math.max(1,Math.round(canvas.width*scale));
   plate.height=Math.max(1,Math.round(canvas.height*scale));
   const g=plate.getContext('2d',{alpha:false});
   try{
     model.resize(plate.width*2,plate.height*2,4);
     model.draw(view,clock,0,true);
     g.imageSmoothingQuality='high';g.drawImage(canvas,0,0,plate.width,plate.height);
   }finally{resize()}
   for(let quality of [.962,.891,.814]){
     const src=plate.toDataURL('image/webp',quality);
     if(src.length>256&&src.length<790000&&src.startsWith('data:image/webp;'))return src
   }
   return fallback
 }
 function retain(view){
   model.draw(view,clock,0,!fly);
   const mark=air.active?letter.proof(model.camera,model.meter):inGallery()&&family.proof(model.camera,model.meter)?4:0;
   if(inGallery()&&family.ready&&!mark&&!still.active){
     say('两张脸都要入镜　·　到南窗前按 G 取景',3260);return
   }
   const prev=roll.frames[0]?.id;
   const msg=roll.store(canvas,view,$('place').textContent,air.active?'air':trip.riding||trip.cabin?'train':trip.level,mark);
   if(roll.frames[0]?.id!==prev){
     if(mark===4){
       if(family.keep(windowNegative(view,roll.frames[0].src))){
         audio.chime(6);if(!still.active)flash=.49;
         say(family.plate.stored?'“这张给你。”　·　K 保存签名照　/　另一张在唱片柜上':'签名照仅在本页保留　·　K 可以另存',4760);return
       }
     }else if(mark){letter.keep(mark);audio.chime(mark===1?7:12)}
     if(!still.active)flash=.42
   }
   say(msg,3200)
 }
 const projector=model.scene.userData.lastRow;
 const outdoor=screening(projector,collection,audio,say);
 const still=darkroom($,model,{
   portrait:()=>inGallery()?family.focalPlane(model.camera,model.meter):null,
   names,save:photo,keep(){
     if(nearby()[1]<=5&&!scope.active&&!launch.active&&!air.active){collect();return}
     retain(still.view)
   },
   draw:p=>model.draw(p,clock,0,!fly),
   leave(){clear();idle=0;resize();sync();if(!scope.active)hud()}
 });
 function pauseFrame(){
   if(mode!=='play'||atlas||music.active||still.active)return;
   if(trip.motion&&!trip.cabin||trip.dim>.05||scope.dim>.05){say('等画面稳定后再定格');return}
   leaveLock();clear();say('');
   const title=scope.room?'17 室 · 床头柜':scope.civic?'两岸铸图 · 潮议厅':scope.mobile?'夜枭 04':scope.state()?.id==='aureole'?'金塔 · 天台星仪':scope.active?'金塔 · 观景镜':$('place').textContent;
   still.enter(scope.view||launch.current||body.current||player,lens,title,nearby()[1]<=5&&!scope.active&&!launch.active&&!air.active);
   resize();sync()
 }
 $('stillBtn').onclick=pauseFrame;
 function footReset(level='ground'){
  glass.release();
  yardGauge.exit();
  launch.reset();
  body.reset();
  passes?.stop(player);
  vinyl?.stop(clock);audio.galleryPause();
   family?.cancel();windowZoom=null;
  if(scope.active)scope.exit();
  tape.stop();letter.stop();air.reset();trip.reset(level);jumpH=vy=0;speaking=0;if(speaker){speaker.until=0;speaker=null}$('voice').hidden=true;boost=false;energy=1;
  $('veil').style.opacity=0
 }
 function hop(){
   outdoor.cancel();
   if(fly||trip.locked||trip.level!=='ground'&&!inPort())return;
   if(jumpH<.001){jumpH=.001;vy=5.56;boost=false}
   else if(!boost&&energy>=.47){
    vy=6.93;energy-=.47;boost=true;audio.chime(0);echo=.36
   }
 }
 function snapshot(i){
   try{ram[i] ||=localStorage.getItem(saveKey+'.'+i)||''}catch{}
   return ram[i];
 }
 function collection(){
   return roll.frames.concat([...marks].filter(i=>/^data:image\/jpeg;base64,/.test(snapshot(i))).map(id=>({...stations[id],id,src:ram[id]})))
 }
 function paperMoon(){
   const prints=collection();
   if(!prints.length){say('在观景点按 R 或定格后按 R 留影　·　K 留下这张旧港插画',4700);return}
   const q=prints[(prints.findIndex(v=>v.id===model.press.selected)+1)%prints.length];
   model.press.show(q.src,q,q.id,clock).then(()=>{
     audio.counter('print');
     say('已冲印　'+q.title+'　·　K 保存明信片'+(prints.length>1?'　·　E 换下一张':''));
   }).catch(()=>say('照片读取失败，请到观景点重新拍摄'));
 }
 let toPrint=null;
 function collectSheet(){
    const {take}=toPrint;
    leaveLock();clear();
    const page=take();
    viewPlate(page.image,'《潮落早报》　/　'+page.issue+'　·　K 保存本版　·　E 返回');
    $('reference').dataset.post='edition';
 }
 function interact(){
   if(fly||jumpH>0)return;
   const {pad,op}=quick();
   if(op?.[0]==='parkLaunch'){
      guide.stop();outdoor.stop();clear();
      if(launch.board(op[2])){
          body.reset();tape.stop();glance=null;
          launch.update(0,clock,player,down);audio.chime(1)
      }
      say(launch.message(),4190);hud();return
   }
   if(op?.[0]==='localLife'){
     if(op[2]===yardGauge){
         outdoor.cancel();clear();
         const read=yardGauge.focus(player,clock);
         say(read.say,2670);hud();return
      }
      if(op[2].id==='press'){
        if(toPrint){collectSheet();return}
        clear();toPrint={prop:op[2],ready:clock+.742,take:op[2].use(clock,audio)};
        hud();return
     }
     if(op[2].listen&&!audio.on)$('audioBtn').click();
     const [text,chime]=op[2].use(clock,audio);
     if(chime!=null)audio.chime(chime);
     say(text,4380);hud();return
   }
   if(['lineTable','lineReceipt','northWindow','eastLamp','westClock'].includes(op?.[0])){
      north.show(op[2]);return
   }
   if(op?.[0]==='receiver'){
      if(!audio.on)$('audioBtn').click();
      if(!radio.open)radio.toggle();else radio.close();
      return
   }
   if(op?.[0]==='tape'){fieldPlay(3);return}
   if(op?.[0]==='city'){pages.open(op[2],op[3]);return}
   if(op?.[0]==='seed'||op?.[0]==='plant'){
     leafAction(nursery.use(op[0],clock));return
   }
   if(op?.[0]==='needle'){
    if(vinyl.time(clock)>=0){
      audio.galleryPause();vinyl.stop(clock);say('唱片停转　·　'+stylus.name)
    }else{
      vinyl.play(clock);
      audio.galleryPlay(__GALLERY_PRESS__||$('score-bloom').textContent,()=>{vinyl.stop(clock);say('此浏览器无法解码唱片')});
      say(stylus.title+'　·　E 停止　·　V 静音',3200)
    }
    sync();hud();return
  }
  if(op?.[0]==='stub'){
     leaveLock();clear();viewPlate(model.scene.userData.observatory.ticket.view(),'早班渡船　/　一大一小　·　K 留下票根　·　E 返回');
     $('reference').dataset.post='stub';return
   }
   if(op?.[0]==='portrait'){
     leaveLock();clear();
     viewPlate(family.plate.view(),'南窗 · Lark 与 Arun　/　K 保存签名照　·　E 或点击返回');
     $('reference').dataset.post='window';return
   }
   if(op?.[0]==='mobile'){
     if(mobile.progress===0){say('《洄游》　LARK　/　南窗有两支望远镜，等第一条跃出后多留两秒。',4890);return}
     if(mobile.progress===1){say('铭牌背面有一行字　/　如果还有一条小的，记得告诉我。　— Lark',4960);return}
     const again=mobile.progress===3,view=mobile.turn(player,clock);
     if(view){
       speaking=0;subtitles();outdoor.follow(player,clock,view);
       audio.unfold(clock,again);sync();hud();
       if(!mobile.saved)say('本次展翅会保留到关闭页面',2600)
     }
     return
   }
   if(op?.[0]==='outdoor'){
     speaking=0;subtitles();outdoor.use(player,clock);sync();hud();return
   }
   if(op?.[0]==='fieldglass'){
     leaveLock();clear();speaking=0;subtitles();
     scope.survey(player,'crown',op[2]);say('');return
   }
   if(op?.[0]==='tea'){
      const reply=city.atlasCity.kettle.feed(clock);if(reply)say(reply,3882);
      hud();return
   }
   if(op?.[0]==='divide'){
      say(city.atlasCity.division.use(clock),4828);hud();return
   }
   if(op?.[0]==='lampCheck'){
      say(city.atlasCity.lamps.talk(clock),6257);audio.chime(2);hud();return
   }
   if(op?.[0]==='noctua'){
     leaveLock();clear();speaking=0;subtitles();scope.launch(player);say('');return
   }
   if(op?.[0]==='orrery'){
     leaveLock();clear();speaking=0;subtitles();
     scope.inspect(player);say('');return
   }
   if(op?.[0]==='scope'){
     clear();speaking=0;subtitles();
     scope.enter(op[2]);say('');return
   }
   if(op?.[0]==='letter'){
     leaveLock();clear();
     const sheet=envelope(letter.arrived);
     viewPlate(sheet.toDataURL('image/png'),'来自 Lux 的信　·　K 保存　·　E 或点击返回');
     $('reference').dataset.post='09';
     audio.counter('print');return
   }
   if(op?.[0]==='paper'){paperMoon();return}
   if(op?.[0]==='upright'||op?.[0]==='grand'){
    speaking=0;$('voice').hidden=true;music.enter(op[0]==='grand'?1:0,player,clock);return;
   }
   if(op?.[0]==='flight'){
    clear();speaking=0;$('voice').hidden=true;air.board(pad.id);audio.chime(4);say(air.message());hud();return
   }
   if(!op&&speak())return;
   clock=trip.use(player,clock,optics);sync();hud()
 }
 function showSketch(){
   // The study she showed Pavel stays available between trains.
   if(fly||trip.motion||trip.level!=='ground'||jumpH>0||!model.people.focus(player,trip.riding)?.artist)return false;
   leaveLock();clear();
   viewPlate(inesDrawing(3840).toDataURL('image/png'),'Ines   /   第六班车　·　签名画页　·　K 保存原图　·　E 返回');
   $('reference').dataset.post='aureole';
   return true
 }
 function quick(){
  const pad=nearestPad(player.x,player.z);
  const door=pad.d<6.87&&trip.level==='ground'&&!trip.motion&&!air.active;
  if(launch.active)return {pad,op:null};
  if(!door&&!trip.motion&&!air.active&&trip.level==='ground'&&!trip.rest&&!fly){
    const park=!jumpH&&launch.operation(player);
    if(park)return {pad,op:park};
    if(!jumpH&&(player.z< -555||atRainCourt(player.x,player.z))){
      const prop=city.atlasCity.local.find(q=>q.near(player,clock));
      if(prop)return {pad,op:['localLife',prop.prompt(clock,player),prop]}
    }
    const film=outdoor.operation(player,clock);
    if(film)return {pad,op:film}
    const garden=!jumpH&&nursery?.operation(player,clock);
    if(garden)return {pad,op:garden}
    const b=letter.spot;
    if(b&&Math.hypot(player.x-b.x,player.z-b.z)<2.21&&player.y<2.52&&!jumpH&&
       (player.z-b.z)*Math.cos(player.a)+(player.x-b.x)*Math.sin(player.a)>-.1){
       return {pad,op:['letter',letter.arrived?'09 号邮筒  ·  拆开回信':'09 号邮筒  ·  读一封信']}
    }
  }
  if(!fly&&!air.active&&!trip.motion&&trip.level==='deck'&&mobile){
     // The original family ticket is on the table underneath the model.
     // Raising the view toward the glass must leave both objects usable.
     const hull=player.b>.022&&Math.sin(player.a)>.625&&player.x< -184.053&&Math.abs(player.z+538.215)<3.1;
     if(model.scene.userData.observatory.ticket.near(player)&&!hull)return {pad,op:['stub','翻看旧船票　·　抬头看样船']};
     const portrait=family?.plate.near(player);
     const front=x=>Math.hypot(player.x-x,player.z+545.04)+.55*(player.x-x)*Math.sin(-player.a);
     if(vinyl.near(player)&&(!portrait||front(-183.44)<front(-184.512)))
       return {pad,op:['needle',(vinyl.time(clock)>=0?'停止播放　·　':'播放唱片　·　')+stylus.name]};
     if(portrait)return {pad,op:['portrait','看南窗合照']};
     const exhibit=!family?.active&&mobile.operation(player,clock);
     if(exhibit)return {pad,op:exhibit}
  }
  if(!fly&&!door&&!trip.motion&&!air.active&&!jumpH){
    if(trip.level==='arcWorks'&&!trip.rest&&city.atlasCity.kettle.near(player)){
       const label=city.atlasCity.kettle.prompt(clock);
       if(label)return {pad,op:['tea',label]}
    }
    if(trip.level==='arcWorks'&&city.atlasCity.division.near(player))return {pad,op:['divide',city.atlasCity.division.prompt(clock)]};
    if(trip.level==='arcWorks'&&city.atlasCity.lamps.near(player))return {pad,op:['lampCheck',city.atlasCity.lamps.prompt()]};
    if(trip.level==='arcWorks'&&city.atlasCity.noctua.near(player))return {pad,op:['noctua','夜枭 04　·　操纵双环巡检机']};
    if(trip.level==='crown'){
       const eyepiece=city.atlasCity.summit.glasses.find(k=>k.near(player));
       if(eyepiece)return {pad,op:['fieldglass',eyepiece.label,eyepiece.id]}
    }
    if(trip.level==='crown'&&city.atlasCity.summit.dial.near(player)){
       return {pad,op:['orrery','近看星仪　·　校对奥洛斯的升落']}
    }
    const tuning=city.observatory.receiver;
    if(trip.level==='forum'&&tuning){
      // The transfer frames both speakers from just under 3 m. Keep the star
      // chart available at the same spot when turning back toward the window.
      const dx=player.x-tuning.x,dz=player.z-tuning.z,d=Math.hypot(dx,dz);
      if(d<2.46||(d<3.28&&dx*Math.sin(player.a)+dz*Math.cos(player.a)>.88*d))
        return {pad,op:['receiver',audio.radio.edition?'试听唱片与《破晓》　·　长窗音乐角':'试听'+(albums.length===7?'七':'三')+'首区域配乐　·　长窗音乐角']};
    }
    if(atSound()===3)return {pad,op:['tape',tape.playTitle()]};
    const page=cityAction(trip.level,player,city.observatory,ballot);
    if(page)return {pad,op:page}
  }
  return {pad,op:door?['flight','乘浮空车  ·  '+padKeys[pad.id]+' 号坪']:trip.operation(player,clock)}
 }
 function viewPlate(img=art,msg=credit){delete $('reference').dataset.post;$('ref').alt=msg;$('ref').src=img;$('credit').textContent=msg;$('reference').hidden=false}
 function leaveLock(){if(document.pointerLockElement)document.exitPointerLock()}
 const saveKey='tidefall.photo.v1';try{marks=new Set(JSON.parse(localStorage.getItem(saveKey)||'[]').filter(i=>stations[i]))}catch{}
 const nearby=()=>stations.map((p,i)=>[i,Math.hypot(p.x-player.x,p.z-player.z,p.y-player.y)]).sort((a,b)=>a[1]-b[1])[0];
 function resize(){
  if(screeningRoom.active){screeningRoom.resize();return}
  const scale=Math.min(devicePixelRatio,Math.sqrt(2534400/(innerWidth*innerHeight)))*(still.active?1:floorScale);
  model.resize(innerWidth*scale|0,innerHeight*scale|0);
  if(still.active)still.dirtyFrame();
 }
 resize();addEventListener('resize',resize);
 function say(text,ms=2900){if(still.active){still.tip(text,ms);return}$('toast').textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').textContent='',ms)}
 function sync(){
  if(mode!=='play'||atlas||bare||still.active||music.active){radio.close();lights.close()}
  $('title').hidden=mode!=='title';$('hud').hidden=mode!=='play'||bare||atlas||still.active;
  $('film').hidden=mode!=='film';at.hidden=!atlas;
  $('audioBtn').textContent=audio.on?'声音 · 开':'声音 · 关';
  $('filmAudio').textContent=(audio.on?'声音 · 开':'声音 · 关')+'　V';
 }
 function clear(){toPrint=null;keys.clear();drag=false;$('reference').hidden=true}
 function enter(){pages.close();mode='play';atlas=false;bare=false;clear();idle=0;sync();hud()}
 function home(){audio.quietEvents();outdoor.stop();guide.stop();footReset();model.scene.userData.epoch?.reset();model.grade(lens=0);leaveLock();mode='title';player={...stations[0],fov:57};fly=false;bare=false;atlas=false;clear();sync()}
 function hearAcross(){
   if(fly||jumpH||air.active||trip.motion||trip.riding||trip.sailing||scope.active)return false;
   if(trip.rest)return trip.rest==='quay';
   const [n,d]=nearby();
   return d<5&&(n===0||n===1||n===2||n===6)
 }
 function awaitClock(){
   const epoch=model.scene.userData.epoch;
   if(!epoch||!hearAcross())return false;
   if(epoch.age(clock)<19)return true;
   epoch.start(clock);audio.windClock(clock,epoch.hitTimes,true);
   sync();hud();say('隔江报时　·　听到第八声时，看看塔尖',3020);
   return true
 }
 function toggleMovie(index=0,quiet=false){
   if(mode==='film'){
     audio.releaseReel();
     if(restoreMute&&audio.on)audio.toggle();
     restoreMute=false;mode=previous;model.grade(lens);clear();sync();return
   }
   if(!quiet&&!audio.on&&movieSound!==false){restoreMute=true;audio.toggle()}
   leaveLock();model.grade(0);$('veil').style.opacity=0;previous=mode;mode='film';film=0;atlas=false;flash=0;clear();sync();cinema.open(index);
 }
 function stepInside(){
   if(mode!=='film'||cinema.id!==2)return;
   const t=cinema.time;
   toggleMovie();immerse(t)
 }
 function immerse(t){
   const visit=doorstep(t,model,clock);
   guide.stop();outdoor.stop();audio.quietEvents();
   footReset();air.reset(2);
   player=visit.player;clock=visit.now;fly=false;flash=.232;
   if(visit.ride)trip.joinCross(player,visit.ride,visit.elapsed);
   enter();
   say(visit.ride?'11 号线　·　前往 HALO　·　X 换窗':visit.place+'　·　'+(visit.place==='Ines 身旁'?'J 聊天　·　G 看画':'WASD 步行　·　M 地图'),2460);
 }
 function jump(i){
  if(!stations[i])return;
  outdoor.stop();
  if(music.active)music.leave();
  footReset(stations[i].level);
  if(i===9||i===8)air.reset(i===9?2:0);
  player={fov:57,...stations[i]};fly=false;flash=.28;
  enter();say(stations[i].note);hud();
 }
 const rapid=transfers(model,stations,trip,travelTo);
 const north=nightNotes($,city,{
    audio,clock:()=>clock,say,go:travelTo,
    signals(){if(skywalk()){clear();scope.survey(player,trip.level);scope.preset(6);say('')}},
    valid:k=>mode==='play'&&!atlas&&!launch.active&&!air.active&&!trip.motion&&!music.active&&!scope.active&&!still.active&&!screeningRoom.active&&!pages.visible,
    leave(){leaveLock();radio.close();clear();outdoor.cancel();speaking=0;subtitles()},
    board(){clear();clock=trip.use(player,clock,optics,true);sync();hud()},
    watch(){
       // The desk's confirm button doubles as a request to look at the
       // result. The player's feet stay at the desk and can leave freely.
       player.a=1.021;player.b=-.072;idle=0;body.reset()
    }
 });
 const continueNorth=()=>{
    const night=city.atlasCity.shift.read();
    travelTo(night.started&&!night.signed?night.next[0]||'lookout':'lookout');
    if(!night.started)north.show('window');else north.show('log')
 };
 $('startNight').onclick=continueNorth;
 function travelTo(id){
   const dest=rapid.points.get(id);
   if(!dest||mode==='film'||still.active)return;
   north.close();
   if(music.active)music.leave();
   guide.stop();outdoor.stop();audio.quietEvents();
   footReset(dest.level);leaveLock();air.reset(gatePad(dest.id)??(dest.z< -280?northDock(dest):0));
   const q=rapid.resolve(dest);
   if(!q){jump(dest.z< -280?9:0);say('落点被占用，已到附近的广场');return}
   launch.settle(id);
   player=q;fly=false;flash=.181;browsing=false;
   if(id==='table'||id==='aurora'){body.reset(true);city.aurora.ready()}
   else if(id==='riverwalk'||id==='midriver'||id==='guestbook'||id==='port'||id==='postbench')body.reset(true)
   enter();audio.chime(2);
   if(id==='table'||id==='aurora'){
     say(id==='table'?'窗边的空位　·　按 E 落座，G 开关灯':'AURORA　·　走进门厅，沿地毯上楼',3590);
     hud();return
   }
   if(id==='guestbook'){say('坐到红伞下，桌上有一本摊开的留言簿　·　E 落座',3566);return}
   if(id==='postbench'){say('河邮站　·　E 在长椅上坐一会儿，X 换个角度',3472);return}
   if(id==='port'){say('第二个尖顶下，是饭厅的窗　·　K 望向旅店',3260);return}
   if(id==='midriver'){say('河心望台　·　从这里看渡船，向右走是北埠',3440);return}
   if(id==='riverwalk'){say('沿长廊过河　·　从喷泉之间直走，旅店就在前面',4160);return}
   say(dest.title+'　·　'+(id==='steps'?'往前走上台阶，到电梯口按 E':id==='deck'?'南窗望向旧港，身后是展厅':'自由步行　/　Q 传送'),2350)
 }
 function quickMenu(){
   if(mode==='title')enter();
   if(mode!=='play'||music.active||still.active)return;
   if(yardGauge.exit(player)){outdoor.cancel();say('')}
   if(scope.active)detach();
   if(atlas&&browsing!=='stops')album('stops');
   else {browsing='stops';toggleMap()}
 }
 $('goNow').onclick=()=>travelTo(guide.selected);
 $('switchStops').onclick=()=>album('stops');
 $('transferBtn').onclick=quickMenu;
 function flymode(){
  yardGauge.exit(player);outdoor.cancel();
  if(trip.rest){say('请先按 E 起身');return}
  if(trip.motion||trip.riding||trip.sailing){say('到站后可以切换摄影机');return}
  fly=!fly;vy=jumpH=0;
  if(fly)footReset();
  if(!fly){
   const arrival=model.scene.userData.terminal?.landing(player.x,player.y,player.z);
   if(arrival){
     footReset(arrival);player.y=trip.height(player.x,player.z);
     say(arrival==='gallery'?'已在南环看台降落':'已在南环候机厅降落');return
   }
   const halls=model.scene.userData.observatory?.halls||{};
   for(const [level,h] of Object.entries(halls).sort((a,b)=>Math.abs(a[1].eye-player.y)-Math.abs(b[1].eye-player.y))){
     if(Math.abs(player.y-h.eye)<5.3&&h.allowed(player.x,player.z)){
       footReset(level);player.y=h.eye;
       say(h.title?'已在'+h.title+'降落':level==='crown'?'已在金塔 80 层降落':level==='forum'?'已在金塔潮议厅降落':level==='deck'?'已在金塔观景厅降落':'已在八层连桥降落');return
     }
   }
   const loft=model.scene.userData.mezzanine;
   if(loft&&Math.abs(player.y-loft.eye)<3.5&&loft.allowed(player.x,player.z)){
    footReset('loft');player.y=loft.eye;say('已在 HALO 三层降落');return
   }
   if(Math.abs(player.y-40.8)<5&&model.scene.userData.skyport.allowed(player.x,player.z)){
    footReset('roof');player.y=40.8;say('已在空中花园降落');return
   }
   if(!model.allowed(player.x,player.z)){jump(nearby()[0]);say('已在最近的观景点降落');return}
   player.y=1.8+model.ground(player.x,player.z)
  }
  say(fly?'摄影机飞行　·　Q 降低　E 升高　F 返回步行':'已返回步行');
 }
 function collect(){
  const [i,d]=nearby();
  if(d>5){say('先靠近一个观景点　·　M 查看地图');return}
  const done=marks.has(i);marks.add(i);
  model.draw(still.view||body.current||player,clock,0,!fly);
  const card=document.createElement('canvas'),s=Math.min(1,1080/Math.max(canvas.width,canvas.height));
  card.width=Math.round(canvas.width*s);card.height=Math.round(canvas.height*s);
  card.getContext('2d').drawImage(canvas,0,0,card.width,card.height);ram[i]=card.toDataURL('image/jpeg',.91);
  let stored=true;
  try{localStorage.setItem(saveKey+'.'+i,ram[i]);localStorage.setItem(saveKey,JSON.stringify([...marks]))}catch{stored=false}
  if(!still.active)flash=.65;audio.chime(i);say(!stored?'浏览器存储不可用，本次照片仅保留至关闭页面':done?'已更新照片　·　M 查看相册':marks.size===stations.length?'十处风景已收齐　·　M 查看相册':'已收录　·　'+stations[i].title+'　'+marks.size+' / '+stations.length);
 }
 let messageNumber=-1;
 function hud(){
  if(!localSessions&&trip.motion==='twelve'){
    const s=audio.dispatcher();
    if(s?.seconds>0&&bulletin[s.name]&&s.played!==messageNumber){
       messageNumber=s.played;say(bulletin[s.name],3460)
    }
  }
  [nearest,distance]=nearby();let site=stations[nearest];
  const deg=(360-Math.round((air.active?air.position:player).a*180/Math.PI)%360)%360;
  guide.tick(player,fly,air.active?null:quick().op?.[0]);
  radio.paint();
  north.tick(mode==='play'&&!atlas&&!launch.active&&!air.active&&!music.active&&!trip.motion&&!scope.active&&!fly&&!pages.visible);
  if(pages.visible){
    pages.meter();
    const dial=$('cityLeaf').querySelector('.dockClock');
    if(dial){
      const {phase,ready}=mooring(clock);
      const left=(berth.ready-phase+riverPeriod)%riverPeriod;
      const wait=ready?'正在登船　·　'+Math.max(0,berth.close-phase).toFixed(1)+' 秒后关闸':'距下次登船约 '+Math.ceil(left)+' 秒';
      const line='04　/　'+wait;
      if(dial.textContent!==line)dial.textContent=line
    }
  }
  if(launch.active){launch.display($);return}
  if(air.active){
   const v=air.snapshot(),{to}=v,inside=v.lens==='in';
   $('hud').classList.toggle('cockpit',inside);
   $('place').textContent=v.leg?'金塔环游 · '+v.leg:v.booked?'金塔环游 · 前往北岸':to>=0?(v.phase==='land'?'着陆　':'航向　')+gateName(to):'KESTREL 09';
   $('coords').textContent=String(deg).padStart(3,'0')+'°   /   '+Math.round(v.ship.y)+' M    ·    '+Math.round(Math.abs(v.move)*3.6)+' KM/H'+(to<0||v.leg?'':'    ·    '+Math.round(v.distance)+' M');
   $('guide').hidden=false;
   const hint=v.leg||v.booked?'<kbd>X</kbd> '+(inside?'外部视角':'驾驶舱')+'　<kbd>I</kbd> 定格　<kbd>H</kbd> 隐藏界面':inside?pilotHint:airGuide;
   if($('guide').innerHTML!==hint)$('guide').innerHTML=hint;
   $('reserve').hidden=true;$('focus').hidden=true;$('target').hidden=false;
   const post=v.leg||v.booked?'':letter.hint(v);
   const auto=v.leg?'拖动环视　·　<kbd>5</kbd> 回正　<kbd>B</kbd> 自己驾驶':v.booked?'<kbd>B</kbd> 取消环游':v.phase==='auto'?'<kbd>B</kbd> '+(letter.active?'自己驾驶':'结束自动领航'):v.phase==='land'?'正在着陆':letter.active?'航邮 09':'自动领航　<kbd>1</kbd> 主城　<kbd>2</kbd> 东　<kbd>3</kbd> 南　<kbd>4</kbd> 西　<kbd>5</kbd> 环游　<kbd>6</kbd> 铆湾　<kbd>7</kbd> 晴棚　<kbd>8</kbd> 北缝';
   $('target').innerHTML=v.limit||(post?post+'　 ·　 ':'')+auto;
   return
  }
  $('hud').classList.remove('cockpit');
  $('hud').classList.toggle('following',!!body.active);
  if(trip.cabin){
    const ride=trip.cabin;
    $('place').textContent='CROSSTOWN · 11 号线';
    $('coords').textContent=trip.caption+'    ·    '+ride.stage;
    $('focus').hidden=$('reserve').hidden=true;
    $('target').hidden=true;
    const side=ride.available?'<kbd>X</kbd> 看'+(ride.angle==='金柳池'?'日蚀仪':'金柳池')+'　':'';
    const hint=side+'拖动环视　<kbd>I</kbd> 定格　<kbd>H</kbd> 隐藏界面';
    if($('guide').innerHTML!==hint)$('guide').innerHTML=hint;
    $('guide').hidden=false;
    return
  }
  $('focus').hidden=!!trip.dining;
  const see=trip.lakeside?.theatre?'<kbd>[</kbd> <kbd>]</kbd> 换天象　':trip.lakeside?.northWindow?'<kbd>G</kbd> '+glanceCaption()+'　':'';
  const hint=glass.open?'拖动环视　滚轮变焦　<kbd>I</kbd> 定格　<kbd>H</kbd> 隐藏界面':trip.dining?'拖动环视　<kbd>I</kbd> 定格　<kbd>P</kbd> 拍照　<kbd>H</kbd> 隐藏界面':trip.lakeside?see+'<kbd>X</kbd> 换视角　<kbd>I</kbd> 定格　<kbd>P</kbd> 留影　<kbd>H</kbd> 隐藏界面':walkGuide;
  if($('guide').innerHTML!==hint)$('guide').innerHTML=hint;
  const houseRoof=city.atlasCity.roofCourt.list.find(f=>f.level===trip.level);
  const roll=player.z< -516.35||trip.level==='deck'||trip.level==='crown'?'':'    ·    '+marks.size+' / '+stations.length;
  $('coords').textContent=(fly?'PHOTO':trip.lakeside?'REST':body.active?'ROWAN':houseRoof?'RF':trip.level==='ground'?'WALK':trip.level.toUpperCase())+'   /   '+String(deg).padStart(3,'0')+'°'+roll+(lens?'    IRIS '+lens:'');
  const {op,pad}=quick();
  const sow=op?.[0]==='plant',seeds=op?.[0]==='seed';
  const northWalk=!fly&&trip.level==='ground'&&player.z< -451&&player.z>=-516.35&&player.x>=-194&&player.x<=-103;
  const northStop=northWalk&&player.z< -496.35&&player.y>6.55;
  const inStair=!fly&&trip.level==='ground'&&model.scene.userData.observatory?.stairs.contains(player.x,player.z);
  const newGround=(fly||trip.level==='ground')&&player.z< -516.35;
  const zone=region(player.x,player.z);
  const house=newGround&&!fly?doorHere(player,city.atlasCity):null;
  const circle=trip.level==='deck'&&onOrbit(player.x,player.z,3.42);
   $('place').textContent=trip.level==='arcWorks'?'04　/　双环机廊':houseRoof?houseRoof.b.id+' RF · '+houseRoof.title:trip.motion==='twelve'?'12　/　星见湖线':house?house.title:newGround&&!fly&&inScales(player.x,player.z)?'WEIGH HOUSE · 旧过磅厅':newGround&&!fly&&atRainCourt(player.x,player.z)?'RAIN COURT · 金塔雨庭':newGround?(onRing(player.x,player.z)?'MERIDIAN ISLE · 金塔环岛':zone.en+' · '+zone.name):trip.level==='crown'?'MERIDIAN 80 · 塔冠天台':circle?'62　/　'+arcName(player.x,player.z):trip.level==='deck'&&player.z< -546.11?'MERIDIAN 62 · 北廊':inStair?'SAPPHIRE · 蓝塔门廊':northStop?(player.x< -148?'AMBER · 西站':'HALO · 东站'):northWalk?(player.z< -493?'AUREOLE · 金塔北庭':'AURIC · 北街'):sow?'VESPER · 夜间温室':seeds?'GRAFT · 育苗铺':trip.sailing?'STARLING · 04 号渡船':model.scene.userData.ferry?.pier(player.x,player.z)?'旧港 · 渡口':trip.rest==='supper'||(player.x>8.97&&player.x<17.11&&player.z>95.3&&player.z<114.6&&player.y<4.93)?'SUNDOG · 空港餐厅':trip.level==='terminal'?'NADIR · 南环候机厅':trip.level==='gallery'?'NADIR · 三层看台':trip.level==='forum'?'金塔 · 60 层潮议厅':trip.level==='deck'?'金塔 · 62 层':trip.level==='bridge'?'星港连桥 · 08':player.x> -220&&player.x< -196&&player.z> -411.6&&player.z< -399&&player.y<10?'EPOCH · 钟表店':trip.rest==='moth'||(player.x< -8.63&&player.x> -21.8&&player.z>15.61&&player.z<24.69)?'MOTH · 现场':trip.riding?'环线 · 03 号车厢':trip.level==='platform'?'潮汐站 · 站台':trip.level==='lift'?'升降中':trip.level==='loft'?(player.z< -429.9?'ZENITH · 音乐花园':player.z< -410?'玻璃连廊':'HALO · 河景公寓'):trip.level==='roof'?'空中花园':distance<18?site.title:player.z< -290?'Downtown':player.z< -68?'内海航道':player.z<12?'临河步道':Math.abs(player.z-64)<12?'高架大道':'临河星港';
  let prompts=[];
  const improv=op?.[2]===drift.prop&&audio.park?.manual;
  if(!fly&&trip.level==='ground'&&player.x>54.82&&player.x<101.5&&player.z>=-610.707&&player.z< -570)$('place').textContent='PARALLAX · 合环庭';
  const atInn=!fly&&trip.level==='ground'&&city.aurora.place(player);
  if(atInn)$('place').textContent=atInn.includes('河邮')?'RIVER POST · 北埠':('AURORA · '+atInn);
  else if(!fly&&trip.level==='ground'&&player.z<-.51&&city.landingWalk.allowed(player.x,player.z))$('place').textContent='RIVER WALK · 右岸长廊';
  if(op?.[2]===drift.prop) $('place').textContent='DRIFTWOOD · 风弦亭';
  if(!fly&&op)prompts.push('<kbd>E</kbd> '+op[1]);
  if(atInn&&!trip.motion){
    if(!op)prompts.push(city.aurora.cue(player));
    if(trip.dining==='innClock')prompts.push(city.aurora.clockText(clock));
    if(city.aurora.canSwitch(player))prompts.push('<kbd>G</kbd> '+(city.aurora.on()?'关灯':'开灯')+'　<kbd>Shift G</kbd> '+(city.aurora.mode()==='reading'?'开壁灯':'只留桌灯'));
    if(/^inn(Post|Parcel|End|Quay)$/.test(trip.dining)){
       prompts.push(postalNotice(clock));
       if(untilPost(clock)>2.81)prompts.push('<kbd>G</kbd> 等邮车');
    }
    if(trip.dining==='innBook')prompts.push('<kbd>J</kbd> 上一页　<kbd>K</kbd> 下一页');
    if(trip.dining==='innPrint')prompts.push('<kbd>K</kbd> '+(city.aurora.reverse?'翻回正面':'翻看背面'));
    if(trip.dining)prompts.push('<kbd>X</kbd> '+({innTea:trip.nextInn==='innBook'?'读留言簿':'看桌上',innBook:'看街角',innCup:'看街角',innRow:'望向树荫',innTree:'回到桌边',innSeat:'明信片',innPrint:'候船钟',innClock:'望向旧港',innWindow:'看饭厅',innTable:'坐回桌边',innPost:'看邮筐',innParcel:'看候车钟',innEnd:'看桥',innQuay:'坐回长椅'})[trip.dining]);
  }
  if(nearCast(op))prompts.push('<kbd>G</kbd> 看城模');
  const pull=bureau(op);
  if(pull)prompts.push(pull===1?'<kbd>G</kbd> 试试旧钥匙':pull===2?'退到地毯上，给抽屉留点位置':'转向床边的灯');
  if(op?.[2]===drift.prop)prompts.push(improv?'<kbd>1–8</kbd> 弹奏　<kbd>G</kbd> 收起':'<kbd>G</kbd> 即兴');
  if(inPort()&&passes?.canSee()&&!passes.watching){
     prompts.push('<kbd>G</kbd> 观景票');
     if(!op&&trip.level==='terminal')prompts.push('沿地灯走到南窗看起飞');
     if(!op&&trip.level==='gallery')prompts.push('连桥中央看起飞　·　两侧楼梯下楼');
  }
  if(seeds||sow){
    const stats=nursery.status(clock);
    if(seeds&&stats.held<0&&stats.order.length<2)prompts.push('<kbd>G</kbd> 换种子');
    if(sow&&stats.order.length)prompts.push('<kbd>G</kbd> 种植手记');
  }else if(!fly&&!op&&!trip.motion&&trip.level==='ground'){
    const hint=nursery?.hint(player);if(hint)prompts.push(hint);
    if(!hint&&northStop&&player.z< -509.49)prompts.push('站台中间，沿箭头到车门前')
  }
  if(op?.[0]==='outdoor'){
    const spool=projector.frame(clock);
    if(spool.active&&spool.count&&spool.age>=0)prompts.push('<kbd>G</kbd> 看我的照片');
    if(spool.active)prompts.push('<kbd>H</kbd> 隐藏界面')
  }
  if(op?.[0]==='flight'&&pads[pad.id]?.turn)prompts.push('<kbd>G</kbd> '+(guide.state?.id===pads[pad.id].turn?'取消指路':'步行去'+pads[pad.id].exit));
  if(op?.[0]==='flight'&&(pad.id===0||pad.id===2))prompts.push(pad.id===2?'起飞后按 <kbd>5</kbd> 环游金塔':'起飞后按 <kbd>O</kbd> 和纸飞机过江');
  if(!fly&&op?.[0]==='ferryBoard')prompts.push('票价 '+ballot.state().fare+' 铢　·　西侧有票亭');
  const note=tape.hint(atSound());if(note)prompts.push(note);
  if(!fly&&op?.[0]==='gold')prompts.push('<kbd>G</kbd> 金塔 60 层 · 潮议厅');
  if(!fly&&op?.[0]==='local')prompts.push('<kbd>G</kbd> 下至 08 层连桥');
  if(inGallery()){
    const message=family.prompt(player,clock);
    if(message)prompts.push(message)
  }
  if(!fly&&op?.[0]==='northLift')prompts.push('<kbd>G</kbd> '+(trip.level==='arcWorks'?'上至 62 层北廊':'4 层 · 双环机廊'));
  else if(skywalk()){
     const lakeEdge=player.z< -613&&Math.cos(player.a)>.48&&player.b>-.55;
     const route=prompts.length?'':(circle?upperCue(player,true):crownCue(player))+'　·　';
     prompts.push(route+'<kbd>G</kbd> 360° 环景镜'+(lakeEdge?' 看湖':''))
  }
  if(!fly&&op?.[0]==='paper')prompts.push('<kbd>K</kbd> 保存明信片');
  if(speaker)subtitles();
  const contact=!fly&&!trip.motion&&model.people.focus(player,trip.riding);
  const hasCat=seesCat();
  if(hasCat)prompts.push('<kbd>J</kbd> 向小闪眨眨眼');
  if(contact&&clock>=speaking&&!(hasCat&&op))prompts.push('<kbd>'+(op?'J':'E')+'</kbd> 交谈　'+contact.name+(contact.signal?'　◇ '+contact.signal:''));
  if(contact?.artist&&trip.level==='ground'&&!jumpH)prompts.push('<kbd>G</kbd> 看 Ines 的画');
  if(trip.lakeside)prompts.push('<kbd>R</kbd> 留在胶卷');
  if(trip.rest==='supper'&&!trip.motion)prompts.push('<kbd>G</kbd> '+(trip.dish===model.scene.userData.supper.menu[0]?'换松饼和冰拿铁':'换芝士堡和汽水'));
  if(trip.sailing&&!trip.motion){
    prompts.push('<kbd>G</kbd> '+(trip.queue?'取消预约':'预约下船')+'　<kbd>B</kbd> 快进靠岸')
  }
  if(trip.riding&&!trip.motion)prompts.push('<kbd>G</kbd> '+(trip.queue?'取消下车':'预约下车'));
  if(!fly&&trip.caption)prompts.push(trip.caption);
  if(distance<=5&&!trip.motion)prompts.push('<kbd>R</kbd> '+(marks.has(nearest)?'更新照片':'收录')+'　'+site.title);
  if(railView()){
    if(glass.open){
      $('place').textContent='AURORA · 隔河望窗';
      $('focus').hidden=true;
      prompts=['第二个尖顶下　·　'+({warm:'饭厅还亮着',reading:'只留了一盏桌灯',dark:'灯已熄，窗还开着'})[city.aurora.mode()],'<kbd>K</kbd> 收起望远镜']
    }else prompts.unshift('<kbd>K</kbd> 望向旅店')
  }
  if(!glass.open&&prompts.length<3&&hearAcross()&&model.scene.userData.epoch?.age(clock)>=19)prompts.push('<kbd>G</kbd> 等隔江钟声');
  if(!fly&&!prompts.length&&trip.level==='ground'&&Math.abs(player.x+107.82)<15&&Math.abs(player.z+407.75)<14)prompts.push('HALO 东侧有玻璃电梯　·　可到河景公寓');
   if(!fly&&!prompts.length&&player.x< -8.7&&player.x> -21.8&&player.z>15.61&&player.z<24.69)prompts.push('LUZ   /   Night Window　·　进门右侧可坐下听演出');
   if(!fly&&!prompts.length&&trip.level==='terminal')prompts.push('南窗可看跑道　·　两侧楼梯上看台　·　东北角乘梯下楼');
   if(!fly&&!prompts.length&&trip.level==='gallery')prompts.push('连桥北面有楼梯　·　下一层回到候机厅');
   if(!fly&&!prompts.length&&trip.level==='loft')prompts.push('沿玻璃连廊返回 HALO　·　公寓东侧乘梯下楼');
   if(!fly&&!prompts.length&&trip.level==='bridge')prompts.push('北端换乘金塔　·　南端乘梯到 Downtown 或去热餐窗');
   if(!fly&&!prompts.length&&trip.level==='forum')prompts.push('中央议席　·　北侧长窗看行星　·　东南角乘梯');
   if(!fly&&!prompts.length&&trip.level==='crown')prompts.push(crownCue(player));
   if(!fly&&!prompts.length&&trip.level==='deck')prompts.push(upperCue(player,circle));
   if(!fly&&!prompts.length&&!trip.motion&&newGround)prompts.push(house?.hint||groundCue(player,zone,guide.state));
   if(!fly&&!prompts.length&&trip.level==='ground'&&model.scene.userData.observatory?.stairs.contains(player.x,player.z))prompts.push('沿灯带走到蓝塔电梯口　·　08 层换乘金塔');
   if(!fly&&!prompts.length&&trip.level==='ground'&&player.z> -451&&model.scene.userData.observatory&&Math.abs(player.x+156.44)<12&&Math.abs(player.z+443.12)<29)prompts.push('可步行上阶　·　经蓝塔 08 层前往金塔 62 层');
   if(trip.level==='arcWorks'&&!fly&&!trip.motion){
     if(trip.lakeside?.tea){
        const label=city.atlasCity.kettle.plate(clock);
        prompts.push(label?'<kbd>G</kbd> '+label:city.atlasCity.kettle.status(clock).returning?'小车正往炉边回':'茶杯在路上')
     }else if(!op&&city.atlasCity.kettle.byRail(player)&&!city.atlasCity.kettle.status(clock).ready){
        prompts.push(city.atlasCity.kettle.status(clock).returning?'小车正往炉边回':'顺着短轨往东　·　长椅旁可以坐下')
     }else if(!prompts.length)prompts.push(city.atlasCity.lamps.active()?'到湖边铜台借夜枭　·　8 看试灯':'湖边铜台借夜枭　·　西侧有修灯台　·　东端直梯');
     else if(op?.[0]==='noctua'&&city.atlasCity.lamps.active())prompts.push('起飞后按 <kbd>8</kbd> 看试灯')
   }
   if(northWalk&&!prompts.length&&!trip.motion&&!trip.rest)prompts.push(northStop?'沿站台箭头到车门前　·　E 候车':player.z< -492?'金柳池东侧可坐　·　两侧阶梯通往 11 号线':'北行到达金柳池和 11 号线　·　M 查看步行图');
   if(prompts.length===0&&trip.level==='platform')prompts.push('03 号车门在站台中段　·　东侧电梯返回街面');
  $('target').hidden=!prompts.length;
  $('target').innerHTML=prompts.join('　　 ');
  $('guide').hidden=improv||idle>14&&!fly||op?.[0]==='outdoor'&&projector.frame(clock).active;
  $('reserve').hidden=fly||energy>.99;
  $('charge').style.width=Math.round(energy*100)+'%';
 }
 let seaMap,requestedSheet='';
 function plan(){
  const goOnChart=id=>{
    if(id.startsWith('boat-')&&launch.active){
      toggleMap();
      const berth=launch.key(id==='boat-exit'?'KeyE':'Digit'+id.slice(5));
      if(berth){Object.assign(player,berth);clear();body.reset();audio.chime(3)}
      const msg=launch.message();if(msg)say(msg);
      hud();return
    }
    if(id.startsWith('pilot-')&&air.active){
      const n=+id.slice(6);
      toggleMap();air.key('Digit'+n);
      if(letter.active)letter.stop();
      const msg=air.message();if(msg)say(msg);
      hud();return
    }
    travelTo(id)
  };
  const route=id=>{guide.open(id);$('watchRoute').click()};
  const stroll=(action,course)=>{
    if(action==='start')travelTo(course.points[0].id);
    else if(atlas)toggleMap();
    if(action==='end')guide.stop(true);
    else if(course)guide.beginWalk(course)
  };
  seaMap=chart($('plan'),model,stations,air.active?air.position:player,marks,jump,guide.state,trip.level,id=>album('places',id),goOnChart,route,requestedSheet,guide.routing,stroll);
  requestedSheet='';
  const log=model.people.summary();
  $('phaseLog').innerHTML='<div>两岸校时　'+['N','E','S','W'].map(v=>'<b class="'+(log.signals.includes(v)?'lit':'')+'">'+v+'</b>').join('')+'</div>'+
    (log.signals.length===4?'四枚航标已同步，助推器快速回充。':'在四处航标附近找 Iona、Senn、Rook 和 Mira 交谈。');
  $('count').textContent='已收录　'+marks.size+' / '+stations.length;
  if(letter.arrived)$('phaseLog').innerHTML+='<div>航邮　'+(letter.arrived&1?'◆ 去信':'◇ 去信')+'　'+(letter.arrived&2?'◆ 回信':'◇ 回信')+'　·　旧港望台向西 10 米</div>';
  $('spots').replaceChildren(...stations.map((q,i)=>{
   const b=document.createElement('button');b.innerHTML='<i>'+String((i+1)%10)+'</i><span>'+q.title+'</span><strong>'+(marks.has(i)?'已收录':'前往 ↗')+'</strong>';b.classList.toggle('done',marks.has(i));b.onclick=()=>jump(i);return b;
  }))
 }
 function album(tab,id=null){
  const places=tab==='places',open=tab===true,people=false,rapidMode=tab==='stops';
  $('rapid').hidden=!rapidMode;
  $('chartTabs').hidden=places||people||rapidMode||open;
  $('switchStops').classList.toggle('on',rapidMode);
  $('count').textContent='已收录　'+marks.size+' / '+stations.length;
  at.scrollTop=0;
  browsing=tab;$('planWrap').hidden=$('plan').hidden=open||places||people||rapidMode;$('album').hidden=!open;
  $('folks').hidden=$('person').hidden=!people;
  $('switchFolks').hidden=true;
  $('overview').hidden=places||people;$('addressCard').hidden=!places;$('addresses').hidden=!places;
  $('switchMap').classList.toggle('on',!open&&!places&&!people&&!rapidMode);$('switchAlbum').classList.toggle('on',open);
  $('switchGuide').classList.toggle('on',places);
  if(rapidMode){
    $('mapHint').innerHTML='点目的地即可抵达，落地后可自由步行。Q 关闭。<br>想沿街慢慢走，在“好去处”选择从当前位置指路。';
    const section=trip.level==='crown'||player.z< -556||trip.level==='deck'&&Math.abs(player.x+181.61)>28?3:0;
    rapid.list(section);return
  }

  if(places){
    $('mapHint').innerHTML='选照片后可直接传送，也可以从这里或附近街口步行。<br>箭头指向下一个转弯，距离按当前路段计算。按 N 取消。';
    guide.open(id);return
  }
  $('mapHint').innerHTML=open?'每处地标保存一张照片。点选照片查看全图，点空位前往拍摄。<br>再次按 R 会更新当地照片。相册只存放在当前浏览器。':$('planWrap').dataset.tip||hint;
  if(!open){seaMap?.draw();return}
  $('album').replaceChildren(...stations.map((q,i)=>{
   try{ram[i] ||=localStorage.getItem(saveKey+'.'+i)||''}catch{}
   let bt=document.createElement('button');
   if(ram[i]){
    let img=new Image();img.src=ram[i];bt.appendChild(img);
    bt.onclick=()=>viewPlate(ram[i],q.title+'　 /　 '+q.en+'　 ·　 点击返回');
   }else{bt.className='none';bt.onclick=()=>jump(i)}
   let caption=document.createElement('span');caption.innerHTML='<small>'+String((i+1)%10)+'</small>'+q.title;bt.appendChild(caption);return bt;
  }));
  roll.index(()=>album(true))
 }

 $('switchGuide').onclick=()=>album('places');
 $('switchMap').onclick=()=>album(false);$('switchAlbum').onclick=()=>album(true);
 function toggleMap(){if(mode!=='play')return;atlas=!atlas;leaveLock();clear();bare=false;sync();if(atlas){plan();album(browsing)}else hud();idle=0}
 let saving=false;
 async function photo(){
   if(saving)return;
   saving=true;
   const ratio=innerWidth/innerHeight;
   const w=Math.round(3840*Math.min(1,ratio)),h=Math.round(3840/Math.max(1,ratio));
   const showing=mode==='film',paused=still.active;
   const name='潮落城-'+(showing?cinema.name+'-'+cinema.time.toFixed(3):scope.room?'旧港 17 室':scope.civic?'两岸铸图':scope.mobile?'夜枭 04':scope.state()?.id==='aureole'?'天台星仪':scope.active?'金塔望远镜':air.active||launch.active||trip.cabin||trip.riding?$('place').textContent:northernPhoto(player,trip.level)?.title||stations[nearest].title)+'-'+Date.now()+'.png';
   try{
    // Snapshot now, before the game renders again. Offscreen conversion avoids
    // the browser's idle-time canvas encoder being starved during heavy views.
    const plate=new OffscreenCanvas(w,h);
    try{
     model.resize(w,h,0);
     if(showing)model.draw(cinema.view(),cinema.time);
     else model.draw(still.view||scope.view||launch.current||body.current||player,clock,0,!fly);
     plate.getContext('2d',{willReadFrequently:true,alpha:false}).drawImage(canvas,0,0);
    }finally{resize()}
    if(!showing){if(!paused)flash=.43;say('正在冲印　·　'+w+' × '+h)}
    else $('filmStill').textContent='正在冲印';
    const blob=await printFrame(plate);
    if(!blob?.size)throw Error('没有生成照片');
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),15000);
    if(!showing)say('照片已生成　·　'+w+' × '+h);
    else $('filmStill').textContent='已保存';
   }catch(e){if(showing)$('filmStill').textContent='保存失败';else say('照片保存失败，请重试');console.error(e)}
   finally{saving=false;if(showing)setTimeout(()=>{if(!saving)$('filmStill').textContent='拍照　P'},2000)}
 }
 $('compare').onclick=()=>viewPlate();$('reference').onclick=()=>$('reference').hidden=true;
 $('enter').onclick=enter;$('home').onclick=home;$('watch').onclick=$('exit').onclick=()=>toggleMovie();$('watchSecond').onclick=()=>toggleMovie(1);
 $('watchAuric').onclick=()=>toggleMovie(2);$('filmHere').onclick=stepInside;$('photo').onclick=photo;
 $('close').onclick=toggleMap;$('mapBtn').onclick=()=>{browsing=false;toggleMap()};$('audioBtn').onclick=$('filmAudio').onclick=()=>{
  movieSound=audio.toggle();restoreMute=false;sync();
  if(!movieSound&&!keysBar.hidden){windKeys();if(mode==='play'&&!atlas)hud()}
 };
 addEventListener('keydown',e=>{
  let k=e.code;if(e.ctrlKey||e.altKey||e.metaKey)return;
  if(north.control(e)||screeningRoom.control(e)||pages.control(e))return;
  if(atlas&&['Enter','Space'].includes(k)&&e.target.closest?.('button'))return;
  if(k.startsWith('Arrow')||k==='Space'||k==='Enter')e.preventDefault();
  if(e.repeat)return;
  if(lights.open&&k==='Escape'){lights.close();return}
  if(radio.open&&k==='Escape'){radio.close();return}
  if(still.active){still.key(k);return}
  if(music.active){e.preventDefault();music.key(k,true);return}
  if(mode==='play'&&!atlas&&!scope.active&&$('reference').hidden){
    if(k==='Comma'||k==='Period'){lights.step(k==='Comma'?-1:1);e.preventDefault();return}
    if(lights.open&&k!=='ShiftRight'&&k!=='ShiftLeft'&&k!=='Tab')lights.close()
  }
  if(mode==='play'&&!atlas&&!air.active&&(!scope.active||scope.trackingLimb)&&$('reference').hidden){
    if(k==='BracketLeft'||k==='BracketRight'){
       const phase=city.orbit.change(k==='BracketLeft'?-1:1);
       if(!scope.trackingLimb)say('奥洛斯　·　'+phase+'　/　反斜线键恢复自动　·　O 星历',2950);return
    }
    if(k==='Backslash'){const speed=city.orbit.rate?0:1;city.orbit.drive(speed);if(!scope.trackingLimb)say(speed?'天象继续运行':'已暂停天象　·　[  ] 切换阶段');return}
  }
  if(k==='KeyO'&&mode==='play'&&!air.active&&!scope.active&&$('reference').hidden&&!bare){readCity();return}
  if(k==='KeyZ'&&mode==='play'&&!atlas&&!air.active&&!scope.active&&$('reference').hidden&&!bare){radio.toggle();return}
  if(k==='KeyI'&&mode==='play'&&!atlas&&$('reference').hidden){pauseFrame();return}
  if(scope.active&&mode==='play'&&!atlas&&$('reference').hidden){
    if(k==='Escape'||k==='KeyE'){detach();return}
    if(k==='KeyM'){detach();toggleMap();return}
    if(k==='KeyT'||k==='KeyY'){detach();toggleMovie(k==='KeyY'?1:e.shiftKey&&k==='KeyT'?2:0);return}
    if(k==='KeyV')$('audioBtn').click();
    if(k==='KeyH'){bare=!bare;sync()}
    if(k==='KeyP')photo();
    if(k==='KeyL')optics();
    if(scope.room&&k==='KeyQ'){detach();quickMenu();return}
    if(scope.room&&k==='Space'){scope.passage();return}
    if(k==='KeyX'&&scope.mobile)scope.reverse();
    if(k==='KeyC'&&!scope.mobile)viewPlate();
    if(k==='KeyG')scope.passage();
    if(/^Digit[0-7]$/.test(k)||(scope.mobile||scope.civic)&&k==='Digit8')scope.preset(+k[5]);
    if(scope.mobile&&k==='Space'){const m=bare?0:scope.signal();if(m)audio.chime(m===2?4:1);e.preventDefault();return}
    if(k==='Equal'||k==='Minus')scope.wheel((k==='Equal'?-1:1)*(scope.civic?97:1));
    keys.add(k);idle=0;return
  }
  if(k==='Escape'){
   if(glass.open&&!atlas&&$('reference').hidden){glass.release();hud();return}
   if(passes?.watching&&mode==='play'&&!atlas&&$('reference').hidden){passes.stop(player);return}
   if(!$('reference').hidden)$('reference').hidden=true;
   else if(atlas)toggleMap();else if(mode==='film')toggleMovie();else if(bare){bare=false;sync()}else home();
   return
  }
  if(!$('reference').hidden&&$('reference').dataset.post){
    if(k==='KeyE')$('reference').hidden=true;
    if(k==='KeyK'){
       if($('reference').dataset.post==='window'){family.plate.download();return}
       const a=document.createElement('a');a.download=$('reference').dataset.post==='edition'?'Tidefall - Low Tide.png':$('reference').dataset.post==='aureole'?'Tidefall - Six Crossings - Ines.png':$('reference').dataset.post==='nadir'?'Tidefall - NADIR.png':$('reference').dataset.post==='herbarium'?'Tidefall - Vesper.png':$('reference').dataset.post==='stub'?'Tidefall - Starling 04.png':'Tidefall - Air Mail '+letter.arrived+'.png';a.href=$('ref').src;a.click()
    }
    return
  }
  if(k==='KeyC'){viewPlate();return}
  if(!$('reference').hidden)return;
  if(k==='KeyT'||k==='KeyY'||(k==='Space'&&mode==='title')){toggleMovie(k==='KeyY'?1:e.shiftKey&&k==='KeyT'?2:0);return}
  if(mode==='film'){
    if(k==='KeyG'&&cinema.id===2)stepInside();else cinema.key(k);
    return
  }
  if(launch.active&&mode==='play'&&!atlas&&k!=='KeyQ'&&k!=='KeyM'){
    idle=0;
    if(k==='KeyV')$('audioBtn').click();
    else if(k==='KeyL')optics();
    else if(k==='KeyR'&&launch.current)retain(launch.current);
    else if(k==='KeyP')photo();
    else if(k==='KeyH'){bare=!bare;sync()}
    else if(/^Key[WASDEX]$|^Arrow|^Digit|^Space$/.test(k)){
       keys.add(k);
       const berth=launch.key(k);
       if(berth){Object.assign(player,berth);clear();body.reset();audio.chime(3)}
       const msg=launch.message();if(msg)say(msg);
       hud()
    }
    return
  }
  if(air.active&&mode==='play'&&!atlas){
   idle=0;
   if(k==='KeyO'){
     const v=air.snapshot();
     say(v.leg||v.booked?'先按 B 结束环游，再从南环或北岸起飞邀纸飞机同行':letter.toggle());hud();return
   }
   if(k==='KeyR'){retain(player);return}
   if(/^(Digit|Space|Key[ABDEFGQSWXZ]|Arrow)/.test(k)){
     keys.add(k);air.key(k);
     if(letter.active&&/^(Digit[1-8]|Key[BG]|Space)$/.test(k)){
        const v=air.snapshot();
        if(v.booked||v.phase!=='free'&&v.to!==(letter.state().dir>0?2:0))letter.stop()
     }
     const msg=air.message();if(msg)say(msg);hud();return
   }
  }
  if(/^Digit[1-8]$/.test(k)&&audio.park?.manual&&mode==='play'&&!atlas&&!fly&&!jumpH&&drift.prop.near(player)){
    audio.park.play(+k[5]-1);e.preventDefault();idle=0;return
  }
  if(k==='KeyU'&&!atlas&&!air.active){if(mode==='title')continueNorth();else if(!fly)north.show();return}
  if(k==='KeyQ'&&(!fly||atlas)){quickMenu();return}
  // A final note on leaving Driftwood never becomes a cross-city trip.
  if(/^Digit[1-8]$/.test(k)&&mode==='play'&&!atlas&&!fly&&
    (performance.now()<harpRelease||!keysBar.hidden)&&trip.level==='ground'&&drift.prop.inShell(player)){
      e.preventDefault();say('琴键已收起　·　走回琴旁按 G 继续',1260);return
  }
  if(/^Digit[0-9]$/.test(k)){jump((+k[5]+9)%10);return}
  if(mode==='title'&&(k==='Enter'||['KeyW','KeyA','KeyS','KeyD','KeyM'].includes(k)))enter();
  if(mode!=='play')return;
  if(k==='KeyM'){if(!atlas)browsing=false;toggleMap();return}

  if(atlas)return;
  keys.add(k);idle=0;
  if(glass.open&&/^(Key[WASDEXF]|Space)$/.test(k))glass.release();
  if((k==='KeyK'||k==='KeyJ')&&trip.dining==='innBook'){
    if(!e.repeat&&!trip.motion&&city.guestbook.turn(k==='KeyK'?1:-1))audio.riverside?.('card');
    hud();return
  }
  if(k==='KeyK'&&trip.dining==='innPrint'){trip.turnCard(player);hud();return}
  if(k==='KeyK'&&railView()){glass.toggle(player);hud();return}
  if(k==='Space'){passes?.stop(player);hop()}
  if(k==='KeyX'&&!fly&&trip.dining){trip.nextDining(player);hud();return}
  if(k==='KeyX'&&!fly&&body.isWalk()){
    if(yardGauge.exit(player))outdoor.cancel();
    glance=null;
    say(body.change()?'洛温　·　跟随视角　/　站定后拖动可看角色正面':'第一人称　·　X 切换为跟随视角',2350);
    hud();return
  }
  if(k==='KeyB'&&!fly&&body.follow&&body.isWalk()){body.swap();return}
  if(trip.cabin&&k==='KeyX'){
    if(!trip.switchWindow())say('即将靠站　·　请从车门下车',1400);
    hud();return
  }
  if(k==='KeyN')guide.stop(true);
  if(k==='KeyE')interact();
  if(k==='KeyK'&&atSound()===3&&tape.save()){say('已导出　·　迟到的九秒　/　WAV');return}
  if(k==='KeyK'&&familyPrint())return;
  if(k==='KeyK'&&!fly&&quick().op?.[0]==='paper'){
    say(model.press.save()?'正在保存明信片':'冲印中，请稍等')
  }
  if(k==='KeyJ'&&!hello())speak();
  if(k==='KeyG'){
    if(!fly&&!trip.motion&&/^inn(Post|Parcel|End|Quay)$/.test(trip.dining)){
       const delay=untilPost(clock);
       if(delay>2.81){clock+=delay;flash=.163;audio.chime(2)}
       say(postalNotice(clock),1900);hud();return
    }
    if(!fly&&!trip.motion&&trip.level==='ground'&&!jumpH&&city.aurora.canSwitch(player)){
       city.aurora.toggle(audio,say,e.shiftKey);hud();return
    }
    if(trip.lakeside?.tea&&!fly){
       const line=city.atlasCity.kettle.warm(clock);say(line,2923);hud();return
    }
    if(glanceBack())return;
    if(!fly&&!jumpH&&quick().op?.[0]==='northLift'){
      clear();clock=trip.use(player,clock,optics,false,true);sync();hud();return
   }
   if(skywalk()){clear();scope.survey(player,trip.level);say('');return}
    const dock=quick();
    if(bureau(dock.op)===1){leaveLock();clear();speaking=0;subtitles();scope.drawer(player,clock,audio.touch);say('');return}
    if(nearCast(dock.op)){leaveLock();clear();speaking=0;subtitles();scope.table(player,clock);say('');return}
    if(!fly&&!jumpH&&dock.op?.[2]===drift.prop){
       if(!audio.on)$('audioBtn').click();
       const open=drift.prop.improv(audio);
       say(open?'试试湖上的四个音　·　1　2　4　3':'已收起琴键',2816);
       windKeys();hud();return
    }
    if(!fly&&!jumpH&&dock.op?.[0]==='flight'&&pads[dock.pad.id].turn){guide.direct(pads[dock.pad.id].turn);return}
    const point=atSound();
    if(point===3){pages.open('rowan',tape.size===3?'cut':'');return}
    if(point>=0){fieldPlay(point);return}
    if(!fly&&!jumpH&&trip.alternate(player))return;
    if(showPass()||showSketch())return;
    const near=quick().op?.[0];
    if(near==='seed')leafAction(nursery.cycle(clock));
    else if(near==='plant'){if(nursery.status(clock).order.length)leafAction({book:true})}
    else if(near==='outdoor')outdoor.advance(player,clock);
    else if(!gather()&&!awaitClock())trip.request()
  }
  if(k==='KeyB'&&trip.sailing)clock=trip.skip(clock);
  if(k==='KeyL')optics();
  if(k==='KeyF')flymode();
  if(k==='KeyR'){
    if(trip.cabin||inGallery()&&family.ready)retain(player);
    else if(!trip.motion&&northernPhoto(player,trip.level))retain(body.current||player);
    else collect()
  }
  if(k==='KeyH'){bare=!bare;sync()}
  if(k==='KeyP')photo();
  if(k==='KeyV')$('audioBtn').click()
 });
 addEventListener('keyup',e=>{if(music.active){music.key(e.code,false);return}keys.delete(e.code);if(e.code==='KeyC'&&!$('reference').dataset.post)$('reference').hidden=true});
 addEventListener('blur',()=>{clear();if(music.active)music.releaseAll()});
 canvas.ondblclick=async()=>{if(mode==='play'&&!still.active&&!atlas&&!music.active&&!document.pointerLockElement)try{await canvas.requestPointerLock();say('移动鼠标环视　·　Esc 释放鼠标')}catch{say('按住鼠标拖动即可环视')}};
 document.addEventListener('pointerlockchange',()=>{drag=false;keys.clear()});
 canvas.onpointerdown=e=>{if(music.active||atlas||mode==='film'||document.pointerLockElement)return;if(mode==='title')enter();drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{
  if(music.active||still.active)return;
  if(drag||document.pointerLockElement===canvas){outdoor.cancel();passes?.stop(player)}
  if(document.pointerLockElement===canvas){
   if(launch.active){launch.drag(-e.movementX*.0022,-e.movementY*.0022);return}
   if(scope.active){scope.move(-e.movementX*.0022,-e.movementY*.0022);return}
   if(e.movementX||e.movementY)glass.manual();
   if(glance&&(e.movementX||e.movementY))glance.free=true;
   player.a-=e.movementX*.0022*player.fov/57;player.b=clamp(player.b-e.movementY*.0022*player.fov/57,-1.466,1.466);return;
  }
  if(!drag)return;
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1];
  // Every input event consumes just its own delta, including observations and remote flight.
  drag=[e.clientX,e.clientY];
  if(launch.active){launch.drag(-dx*.0033,-dy*.0033);idle=0;return}
  if(scope.active){scope.move(-dx*.0033,-dy*.0033);idle=0;return}
  if(dx||dy)glass.manual();
  if(glance&&(dx||dy))glance.free=true;
  player.a-=dx*.0033*player.fov/57;player.b=clamp(player.b-dy*.0033*player.fov/57,-1.466,1.466);idle=0;
 };
 canvas.onlostpointercapture=canvas.onpointerup=()=>drag=false;
 canvas.onwheel=e=>{
   if(mode!=='play'||atlas||music.active)return;
   outdoor.cancel();
   passes?.stop(player);
   if(glass.wheel(e.deltaY))return;
   if(launch.active)launch.wheel(e.deltaY);else if(scope.active)scope.wheel(e.deltaY);else player.fov=clamp(player.fov+Math.sign(e.deltaY)*2,28,82)
 };
 const down=k=>Number(keys.has(k));
 function move(dt){
  if(keys.size&&[...keys].some(k=>/^(Arrow|Key[WASD])/.test(k))){outdoor.cancel();passes?.stop(player)}
  outdoor.look(player,clock);
  if(yardGauge.active){
     const step=yardGauge.measure(player,clock,!jumpH&&!fly&&trip.level==='ground');
     if(step==='lookAway')say('已收尺　·　站在铜印上按 E 重新举尺',2190);
     else if(step==='register'){
       audio.chime(1);say('合环　·　东堤没有沉降，今天的早船照常开。',3060)
     }else if(step==='release'){
       outdoor.cancel();
       if(/^(合环　|把远处的青环|稍稍挪动)/.test($('toast').textContent))say('')
     }else if(step==='lost')say('稍稍挪动，近处的刻线就错开了。　·　E 收尺',2040)
  }
  const run=down('ShiftLeft')||down('ShiftRight');
  if(glance&&[...keys].some(k=>k.startsWith('Arrow')))glance.free=true;
  if(glass.open){
    if(!railView()||down('KeyW')||down('KeyS')||down('KeyA')||down('KeyD'))glass.release();
    else if([...keys].some(k=>k.startsWith('Arrow')))glass.manual();
    else glass.advance(dt)
  }
  turnOnBench(dt);
  const scale=glass.open?Math.min(1,player.fov/57):1;
  player.a+=dt*1.52*scale*(down('ArrowLeft')-down('ArrowRight'));
  player.b=clamp(player.b+dt*1.04*scale*(down('ArrowUp')-down('ArrowDown')),-1.49,1.49);
  if(trip.locked)return 0;
  const startX=player.x,startZ=player.z;
  const f=down('KeyW')-down('KeyS'),s=down('KeyD')-down('KeyA');
  const speed=(run?8.83:3.52)*(fly?3.7:trip.sailing?.46:trip.riding?.47:1);
  const stairs=!fly&&trip.base==='ground'&&city.observatory&&Math.abs(player.z+447)<7;
  const norm=Math.max(1,Math.hypot(f,s));
  const axial=Math.abs(f*Math.cos(player.a)+s*Math.sin(player.a))/norm;
  const hotel=trip.base==='ground'&&!fly&&player.z< -235&&player.z> -295&&player.x>76&&player.x<149&&player.z< -265;
  const pace=hotel&&!jumpH?(run?4.63:2.39):stairs&&!jumpH?stairPace(player.x,player.z,run,speed,axial):speed;
  let rate=pace*dt/norm;
  const dx=(s*Math.cos(player.a)-f*Math.sin(player.a))*rate,dz=(-f*Math.cos(player.a)-s*Math.sin(player.a))*rate;
  if(fly){
   const extended=!!model.scene.userData.observatory;
   player.x=clamp(player.x+dx,-223-185*clamp((-player.z-271)/230,0,1),149);
   const gate=Math.max(0,Math.min(1,(14.81-Math.abs(player.x))/1.01));
   player.z=clamp(player.z+dz,extended?-935:-451,128+27.83*gate);
   player.y=clamp(player.y+(down('KeyE')-down('KeyQ'))*dt*speed,1.8+model.ground(player.x,player.z),extended?318:167);
  }else{
   let n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.12);
   for(let i=0;i<n;i++){
    if(trip.allowed(player.x+dx/n,player.z)&&!model.people.blocked(player,player.x+dx/n,player.z,trip.riding))player.x+=dx/n;
    if(trip.allowed(player.x,player.z+dz/n)&&!model.people.blocked(player,player.x,player.z+dz/n,trip.riding))player.z+=dz/n;
   }
   if(f||s)steps+=dt*(run?14.6:10)*Math.max(.9,pace/speed);
   if(jumpH>0){
    vy-=dt*13.36;jumpH=Math.max(0,jumpH+vy*dt);
    if(!jumpH){vy=0;boost=false}
    if(trip.base==='terminal'||trip.base==='gallery'){
      const cap=trip.base==='terminal'&&player.z<141?1.899:2.488;
      if(jumpH>cap){vy=Math.min(0,vy);jumpH=cap}
     }
     if(trip.base==='ground'&&player.z< -630&&player.x> -107&&player.x< -93){
       const maxLift=railJump(player.x,player.z);
       if(jumpH>maxLift){vy=Math.min(0,vy);jumpH=maxLift}
     }
     if(trip.base==='ground'){
       const lintel=city.aurora.cap(player.x,player.z);
       if(lintel!=null){
          const head=Math.max(0,lintel-trip.height(player.x,player.z)-.142);
          if(jumpH>head){vy=Math.min(vy,0);jumpH=head}
       }
       const cap=wardHeadroom(player.x,player.z)-6.505;
       if(jumpH>cap){vy=Math.min(0,vy);jumpH=Math.max(0,cap)}
     }
     if(trip.base==='ground'&&belowArch(player.x,player.z)&&jumpH>1.375){
       vy=Math.min(0,vy);jumpH=1.375
     }
     if(trip.base==='ground'&&player.z> -397.78&&player.z< -395.32&&player.x> -158.99&&player.x< -149.105&&jumpH>.923){
       vy=Math.min(0,vy);jumpH=.923
     }
     if(trip.base==='ground'&&player.z< -443&&player.z> -460){
       const cap=model.scene.userData.observatory?.stairs.cap(player.x,player.z);
       if(cap!=null&&jumpH>cap){vy=Math.min(0,vy);jumpH=cap}
     }
     if(trip.base==='ground'&&((Math.abs(player.x-96)<5&&player.z<-17&&player.z>-39)||(Math.abs(player.x)>7.85&&player.z>16&&player.z<52))){
     if(jumpH>2.04){vy=Math.min(0,vy);jumpH=2.04}
    }
   }
   energy=Math.min(1,energy+dt*(jumpH?0:calibrated?.37:.163));echo=Math.max(0,echo-dt);
   player.y=trip.height(player.x,player.z)+jumpH+((f||s)&&!jumpH?.021*Math.sin(steps):0);
  }
  if(!(f||s)||fly||jumpH||Math.hypot(player.x-startX,player.z-startZ)<.00002)return 0;
  const contact=stairs&&axial>.82?footfall(player.x,startZ,player.z,run):null;
  return contact||speed;
 }
 function tick(now){
   if(isRender)return;
   requestAnimationFrame(tick);
   if(document.hidden||atlas||!$('reference').hidden){audio.galleryPause();if(mode==='film')cinema.stale();last=now;frames=since=low=fast=0;return}
   if(screeningRoom.active){
     screeningRoom.render();last=now;frames=since=low=fast=0;return
   }
   if(still.active){audio.galleryPause();still.tick();last=now;frames=since=low=fast=0;return}
   const flying=mode==='play'&&air.active;
   if(flying&&!model.flightPacing.ready())return;
   if(now-last>485){frames=since=0}
   const dt=Math.min(.07,(now-last)*.001);last=now;
   if(mode!=='film')clock+=dt;idle+=dt;
   let walk=0;
   if(mode==='play'){
     if(toPrint){
         if(fly||jumpH>0||air.active||trip.motion||trip.level!=='ground'||!toPrint.prop.near(player,clock))toPrint=null;
         else if(clock>=toPrint.ready){collectSheet();return}
      }
      city.orbit.advance(dt);lights.tick(dt);
     if(!scope.mobile)city.atlasCity.noctua.flight.tick(dt);
     if(trip.motion!=='twelve')city.atlasCity.shift.advance(dt);
     if(tape.running)tape.tick(atSound()<0?'':trip.level,player,say);
     if(!launch.active){
        launch.update(dt,clock,player,down);
        const msg=launch.message();if(msg&&launch.operation(player)&&!music.active&&!scope.active&&!air.active)say(msg)
     }
     if(launch.active){
        launch.update(dt,clock,player,down);
        const msg=launch.message();if(msg)say(msg)
     }
     else if(music.active)music.tick(clock);
     else if(scope.active)clock=scope.tick(dt,down,clock);
     else if(air.active){
       air.update(dt,player,down);
       const msg=air.message();if(msg)say(msg);
       if(!air.active){
         if(letter.active&&letter.arrived)say(air.snapshot().id===0?'旧港望台往西十米　·　09 号邮筒里有一封信':letter.arrived&1?'去 VECTOR 看看　·　七号座的扶手上有张折好的纸':'已到 Downtown',4790);
         letter.stop();clear();audio.chime(5);hud()
       }
     }else{
       clock=trip.update(dt,clock,player);walk=move(dt);
       if(windowZoom&&family?.plate.available&&!family.ready){
         if(Math.abs(windowZoom.to-player.fov)>.101)windowZoom=null;
         else if(walk||family.state().flash>1.2||windowZoom.releasing){
           windowZoom.releasing=true;
           player.fov=windowZoom.to+=(windowZoom.from-windowZoom.to)*(1-Math.exp(-dt*4.63));
           if(Math.abs(windowZoom.to-windowZoom.from)<.1)windowZoom=null
         }
       }
     }
     $('veil').style.opacity=scope.active?scope.dim:trip.dim;
     if(!scope.active&&!(frames%5))hud()
   }
   if(mode==='film'){
     if(!cinema.advance(now))toggleMovie();
     film=cinema.time;
   }
   let p=mode==='film'?cinema.view():music.active?music.view(clock):scope.view||launch.current||player;
   const dispatch=mode==='play'&&trip.level==='deck'&&north.deskPose(player);
   if(dispatch)p=dispatch;
   if(!dispatch&&!launch.active&&!(glance&&glance.seat===trip.lakeside)&&mode==='play'&&!fly&&!air.active&&!music.active&&!scope.active&&!passes?.watching&&!mobile?.active(clock)&&!family?.active){
     p=body.camera(player,dt,jumpH,vy,!!(down('ShiftLeft')||down('ShiftRight')))
   }else if(mode==='play'&&body.active)body.reset();
   const ear=p.listener||p;
   const shoreEar=mode==='play'&&trip.level==='arcWorks'?{...ear,noctua:city.atlasCity.noctua.flight.state(),division:city.atlasCity.division.state(clock),kettle:city.atlasCity.kettle.status(clock)}:mode==='play'&&ear.x> -260&&ear.x< -105&&ear.z> -860&&ear.z< -637&&!launch.active?{...ear,lakeBirds:city.atlasCity.lake.birds,launch:launch.pose()}:ear;
   audio.update(mode==='play'&&shoreEar.z> -300&&shoreEar.z<18?{...shoreEar,supperHour:city.solar.hours}:shoreEar,mode==='film'?film:clock,walk,mode==='play'?(air.active?'air':trip.level):'ground',projector,vinyl?.time(clock),!!speaker,music.active,mode==='play'?city.atlasCity.shift:null,city.atlasCity.rain.pressure,city.atlasCity.roofCourt,mode==='play'?city.atlasCity.porters?.fleet:null,mode==='play'?city.atlasCity.lily.action:null,city.orbit);model.draw(p,mode==='film'?film:clock,flash,mode==='play'&&!fly,mode==='play'&&!fly);flash=Math.max(0,flash-3.1*dt);
   if(flying)model.flightPacing.submitted();else model.flightPacing.clear();
   if(scope.active&&mode==='play')scope.witness(clock);
   if(audio.park?.manual||!keysBar.hidden)windKeys();
   frames++;
   if(!since)since=now;
   if(now-since>2200){
    fps=Math.round(frames*1000/(now-since));frames=0;since=now;
    // A long visit to the atlas or a high-resolution print must not
    // permanently soften the scene. Use hysteresis in both directions.
    low=fps<28?low+1:0;fast=fps>47?fast+1:0;
    if(low>=2&&floorScale>.62){floorScale=Math.max(.62,floorScale*.84);low=0;resize()}
    else if(fast>=3&&floorScale<1){floorScale=Math.min(1,floorScale/.84);fast=0;resize()}
   }
 }
 window.tide={ready:true,model,stations,movie,duration,cuts,flightOpening,flightChapters,flightSeconds,auric,auricShots,auricSeconds,migration,passages,runTime,jump,status:()=>({mode,solar:city.solar.state(),inn:{...city.aurora.status(player,clock),view:trip.dining},windowGlance:!!glance,riverLens:glass.open,quaySound:audio.rightBank(),street:city.atlasCity.local.map(q=>({id:q.id,near:q.near(player,clock),...q.state(clock)})),night:city.atlasCity.shift.read(),pa:audio.dispatcher(),workSounds:audio.workSounds(),wetland:audio.wetland(),tower:audio.tower(),courts:audio.courts(),porters:audio.porters?.(),lilyAudio:audio.lilyState?.(),testLamps:city.atlasCity.lamps.read(),ternAudio:audio.ternState(),arcAudio:audio.arcState(),weighAudio:audio.weighState?.(),tape:tape.state(),sky:city.orbit.status(),assembly:pages.state(),personal:screeningRoom.state(),radio:audio.radio.status(),avatar:launch.active?{active:!!launch.current?.figure,mode:'launch'}:body.status(),film,reel:cinema.id,paused:cinema.paused,still:still.state(),outdoor:{...projector.frame(clock),sound:audio.projecting()},cat:seesCat(),waiting:cinema.waiting,screening:audio.screening(),audio:audio.on,atlas,navigation:guide.state,scope:scope.state(),terminal:passes?.status(clock),nursery:nursery?.status(clock),vinyl:{elapsed:vinyl?.time(clock),...audio.galleryStatus()},mobile:mobile?.state(clock),family:family?.state(),player:{...player},fly,marks:[...marks],frames:roll.frames.length,fps,clock,floorScale,width:canvas.width,height:canvas.height,allowed:launch.active||trip.allowed(player.x,player.z),flight:air.snapshot(),letter:letter.state(),level:air.active?'air':launch.active?'launch':trip.level,launch:launch.snapshot(),seat:trip.seat,rest:trip.rest,dish:trip.dish,queued:trip.queue,motion:trip.motion,windowSide:trip.cabin?.angle,op:quick().op?.[0],jumpH,energy,lens,music:music.state(),print:model.press.selected,drink:model.scene.userData.drink,people:model.people.summary()})};
 if(!isRender){
   const place=location.hash.match(/^#view=([a-z]+)$/)?.[1];
   const visit=place&&matchView(place,model);
   if(visit){
     footReset();air.reset(2);
     player=visit.player;fly=visit.air;clock=matchTime;body.reset(true);
     enter();
     say(visit.title+(fly?'　·　WASD 飞行　Q E 升降　F 返回步行':'　·　WASD 步行　M 地图'),3500)
   }
   const tour=location.hash.match(/^#flight=(auric|\d{1,2}(?:\.\d{1,4})?)$/);
   if(tour){
     footReset();enter();
     clock=flightOpening+air.tour(player,tour[1]==='auric'?0:Number(tour[1]));
     say(air.message());hud()
   }
   const quickLink=()=>{
      if(location.hash==='#story'){continueNorth();return}
      const line=location.hash.match(/^#tour=([a-z][a-z0-9-]{0,39})$/)?.[1];
      if(line||location.hash==='#studio'){
         travelTo('petalwalk');requestedSheet='walks';browsing=false;toggleMap();
         if(line)document.querySelector('[data-walk="'+line+'"]')?.click();
         else $('walkEdit')?.click();
         return
      }
      const sheet=location.hash.match(/^#atlas=(city|river|island|lake|walks|banks|story|tower|flight|port|ward)$/)?.[1];
      if(sheet){
        travelTo(({river:'port',lake:'lakeside',walks:'petalwalk',banks:'echo',island:'liftgate',story:'lookout',tower:'lookout',flight:'taxi',port:'port',ward:'steps'})[sheet]||'square');
        requestedSheet=sheet;browsing=false;toggleMap();return
      }
      const link=location.hash.match(/^#go=([a-z]+)(?:&light=(first|noon|honey|blue|deep))?$/);
      if(link&&rapid.points.has(link[1])){
         if(link[2]){city.solar.choose(link[2],true);lights.refresh()}
         travelTo(link[1])
      }};
   addEventListener('hashchange',quickLink);quickLink();
   const ticket=location.hash.match(/^#walk=([a-z]+|[0-9])$/)?.[1];
   if(location.hash==='#watch=auric')toggleMovie(2,true);
   const moment=location.hash.match(/^#auric=(\d{1,3}(?:\.\d{1,4})?)$/);
   if(moment)immerse(Math.min(auricSeconds-1/30,Number(moment[1])));
   if(ticket){
     if(/^[0-9]$/.test(ticket))jump((Number(ticket)+9)%10);
     else guide.fromReel(ticket);
   }
 }
 model.draw(player,clock,0,mode==='play'&&!fly);hud();sync();$('load').hidden=true;
 if(!isRender)requestAnimationFrame(tick);
}
start().catch(e=>{$('load').textContent='载入失败，请用开启硬件加速的 Chrome 或 Edge 打开。 '+e.message;console.error(e)});
