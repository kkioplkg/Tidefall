// Free panning and optical stops use the real scene and the same clock.
// A second pose keeps the walker at the eyepiece, even while taking photos.
import {drawerLens} from './drawer-lens.js';
import {tableLens} from './civic-lens.js';
import {beacons} from './north-beacons.js';
import {noctuaLens} from './noctua.js';
import {orreryLens} from './orrery-lens.js';
import {panorama} from './meridian-glass.js';
import {cycle,crossings,hang,traverse} from './river-life-route.js';
const crest=crossings[1].time;
const $=key=>document.getElementById(key);
const {atan2,hypot,tan,atan,min,max,PI,cos,sin}=Math;
const range=(x,l,h)=>min(h,max(l,x));
const field=tan(57*PI/360);
const zoom=fov=>field/tan(fov*PI/360);
const angle=ratio=>atan(field/ratio)*360/PI;
const focus=[
  ['余晖街',0,22,13,5.5],
  ['空中花园',-47.5,40.8,2.4,10],
  ['星弧长廊',96,10,-32,8],
  ['江心',-45,-3.8,-136.4,12.44],
  ['潮汐仪',-90,6,-39,9.2]
];
const format=n=>String(Math.round(n)).padStart(3,'0');
export function binoculars(model){
 const projected=model.camera.position.clone(),centre={};
 // A landmark counts only when the animal itself crosses the field of view.
 function witness(t){
   if(instrument&&surround){if(!surround.work&&!surround.civic)markRelays();return}
   const mobile=model.scene.userData.observatory?.mobile;
   if(!instrument||surround||shade>.05||look.fov>13.5||model.people.sawRay&&mobile?.progress)return;
   const q=crossings[1],when=cycle(t);
   for(const i of [0,2]){
     const [delay,,height]=q.members[i];
     if(Math.abs(when-q.time-delay)>.78*hang(height))continue;
     traverse(q,i,when,centre);
     projected.set(centre.x,centre.y,centre.z).project(model.camera);
     if(Math.abs(projected.x)<.9&&Math.abs(projected.y)<.9&&Math.abs(projected.z)<1){
       if(!model.people.sawRay)model.people.witness();
       if(i===2)mobile?.observed()
     }
   }
 }
 let surround=null,instrument=null,look=null,place=0,motion=null,dragging=0,shutter=null,shade=0,now=0;
 const panel=$('scope'),label=$('scopeLabel');
 const orbit=model.scene.userData.orbit;
 $('lastLimb').onclick=()=>orbit.change(-1);
 $('nextLimb').onclick=()=>orbit.change(1);
 $('driveLimb').onclick=()=>orbit.drive(orbit.rate?0:1);
 const surveyMarks=$('signalRefs');
 const pins=beacons.map(({name,short,colour,id})=>{
   const tag=document.createElement('span');
   tag.dataset.id=id;tag.style.setProperty('--ink','#'+colour.toString(16).padStart(6,'0'));
   tag.append(document.createElement('i'),name);
   const sub=document.createElement('small');sub.textContent=short;tag.append(sub);
   surveyMarks.append(tag);return tag
 });
 // Only the sixth panorama exposes this scale. It follows the real masts
 // after the scene renders. Neither lamp visibility nor its rhythm is
 // simulated by a second timer in the interface.
 function markRelays(){
   const off=surround.index!==6||surround.motion;
   if(off!==surveyMarks.hidden)surveyMarks.hidden=off;
   if(off)return;
   const sys=model.scene.userData.atlasCity;
   for(const [i,{x,y,z,beam}] of sys.relays.entries()){
      projected.set(x,y,z).project(model.camera);
      const tag=pins[i],hide=Math.abs(projected.x)>.96||Math.abs(projected.y)>.84||projected.z>=1;
      if(tag.hidden!==hide)tag.hidden=hide;
      if(hide)continue;
      tag.style.left=(projected.x*.5+.5)*100+'%';
      tag.style.top=(.5-projected.y*.5)*100+'%';
      tag.classList.toggle('shining',beam.visible)
   }
 }
 panel.addEventListener('wheel',e=>{
   if(instrument){e.preventDefault();wheel(e.deltaY)}
 },{passive:false});
 const description=()=>place>0?focus[place-1][0]:instrument.index?'东窗 · 江心':'西窗 · 星港';
 function controls(){
    const cast=!!surround?.civic,home=!!surround?.drawer;
    panel.classList.toggle('panoramic',!!surround);
    panel.classList.toggle('civicView',cast);
    $('castNote').hidden=!cast;
    $('sightTargets').setAttribute('aria-label',home?'床头柜与衣柜':cast?'城模型录':'望远镜预设');
    panel.classList.toggle('dialView',!!surround?.work);
    $('dialNote').hidden=!surround?.work;
    panel.querySelector('header .micro').textContent=home?'SOUTH QUAY　 /　 ROOM 17':cast?'MERIDIAN   /   60　 ·　 1∶400':surround?.mobile?'NOCTUA　 /　 04　 ·　 X 换镜头':surround?.work?'AUREOLE   /   47　 ·　 80F':surround?'MERIDIAN   /   '+surround.floor+'   ·   360°':'MERIDIAN　/　62';
    panel.classList.toggle('noctua',!!surround?.mobile);
    $('glassFoot').textContent=cast?'拖动环视　滚轮变焦　I 定格　P 拍照':surround?.mobile?'W S 升降　A D 横移　Z C 退进　拖动环视　滚轮变焦　X 镜头':'拖动环视　滚轮变焦　I 定格　P 拍照　H 隐藏';
    const buttons=$('sightTargets').children;
    buttons[0].textContent=home?'0　上屉':cast?'0　两岸':surround?.mobile?'0　北壁':'0　复位';
    $('sightTargets').dataset.selected='-1';
    $('sightTargets').hidden=home&&!surround.open;
    surveyMarks.hidden=true;$('orbitStamp').hidden=true;
    for(let i=1;i<buttons.length;i++){
       const title=surround?surround.labels[i-1]:focus[i-1]?.[0];
       buttons[i].hidden=!title;buttons[i].textContent=title?i+'　'+title:''
    }
 }
 function launch(p){
    surround=noctuaLens(model,p);look=surround.lens;
    instrument={index:'noctua'};show()
 }
 function drawer(p,time,touch){
    surround=drawerLens(model,p,touch);look=surround.lens;
    instrument={index:'drawer'};now=time;show()
 }
 function table(p,time){
    surround=tableLens(model,p,time);look=surround.lens;
    instrument={index:'brass'};now=time;show()
 }
 function inspect(p){
    surround=orreryLens(model,p);look=surround.lens;
    instrument={index:'aureole'};show()
 }
 function survey(p,level,preset=0){
    surround=panorama(model,p,level,preset);look=surround.lens;
    instrument={index:'orbit'+surround.floor};show()
 }
 function enter(id){
   const q=model.scene.userData.observatory?.scopes?.[id];if(!q)return;
   instrument={...q,index:id};
   look={...q.outside,a:q.a,b:q.b,fov:id?17.6:13.84,scope:true};
   show()
 }
 function show(){
   controls();motion=null;place=0;shade=0;shutter=null;
   panel.hidden=false;$('hud').classList.add('observing');
   panel.getAnimations().forEach(a=>a.cancel());
   panel.animate([{opacity:1,backgroundColor:'#020714'},{opacity:1,backgroundColor:'transparent'}],{duration:460,easing:'ease-out'});
   dial()
 }
 function exit(){
   surround?.exit?.();surround=null;controls();instrument=null;look=null;motion=null;shade=0;shutter=null;
   panel.hidden=true;$('hud').classList.remove('observing')
 }
 function restrict(){
   look.a=range(look.a,-3.57,-2.14);look.b=range(look.b,-.99,.32)
 }
 function move(x,y){
   if(surround)return surround.move(x,y);
   if(x===0&&y===0)return;
   motion=null;place=0;
   look.a+=x/zoom(look.fov);look.b+=y/zoom(look.fov);restrict()
 }
 function wheel(delta){
   if(surround)return surround.wheel(delta);
   motion=null;
   look.fov=angle(range(zoom(look.fov)*Math.exp(-Math.sign(delta)*.157),1.6,15));
   dial()
 }
 function preset(i){
   if(surround)return surround.preset(i);
   const p=focus[i-1],start={...look};
   let end;
   if(i===0)end={a:instrument.a,b:instrument.b,fov:instrument.index?17.6:13.84};
   else if(p){
     const [,x,y,z,k]=p;
     const dx=x-look.x,dz=z-look.z;
     const framing=i===4?min(1,max(.24,model.camera.aspect/1.49)):1;
     end={a:atan2(dx,dz)-PI,b:atan2(y-look.y,hypot(dx,dz)),fov:angle(k*framing)}
   }else return;
   place=i;
   motion={start,end,u:0,span:.58+1.58*hypot(start.a-end.a,start.b-end.b)}
 }
 function passage(){
   if(surround)return surround.moving();
   if(!instrument||shutter)return;
   shutter={age:0,jumped:false}
 }
 $('waitTide').onclick=$('rotateGlass').onclick=passage;
 function dial(){
   const bat=((-Math.round(look.a*180/PI))%360+360)%360;
   if(surround){
      place=surround.index;
      if(surround.drawer)$('sightTargets').hidden=!surround.open;
      $('rotateGlass').textContent=surround.drawer?'G　'+surround.action:surround.spin?'G　停在此处':surround.mobile?'G　自动巡检':'G　自动环视';
      $('rotateGlass').setAttribute('aria-pressed',String(surround.spin))
   }
   $('scopeBearing').textContent=format(bat)+'°　'+(look.b>0?'+':'')+(look.b*180/PI).toFixed(1)+'°';
   $('scopeZoom').textContent=zoom(look.fov).toFixed(1)+' ×';
   label.textContent=surround?surround.title:description();
   $('orbitStamp').hidden=!surround||!!surround.civic||place!==7&&!surround.work;
    if(surround?.civic)$('castNote').textContent=surround.note;
   if(surround?.work)$('dialNote').textContent=surround.note;
   if(surround&&!surround.civic&&(place===7||surround.work)){
      const a=orbit.limbAt(),angle=a.height*180/PI;
      const state=angle<0?'已落下':cos(a.phase)>.027?'升起中':cos(a.phase)<-.027?'西沉中':'高悬';
      $('rimHeight').textContent=state+'　'+(angle>=0?'+':'')+angle.toFixed(1)+'°';
      $('driveLimb').textContent=orbit.rate?'暂停天象':'恢复自动'
   }
   const before=cycle(crest-now);
   const passing=before<3.9||before>cycle(-6.15);
   const tag=passing?'鳐群过境':Math.ceil(before)+' 秒后';
   $('tideTime').textContent=tag;
   $('waitTide').classList.toggle('live',passing);
   const reticle=surround?.reticle||0;
   $('scopeMark').classList.toggle('sighted',reticle===2);
   $('scopeMark').style.opacity=reticle?.93:surround?place===5&&!surround.work&&!surround.civic?.38:0:place===4?.21:1;
   $('lensScale').style.setProperty('--pan',(-36*((look.a*180/PI)%5)/5)+'px');
   if($('sightTargets').dataset.selected!==String(place)){
      $('sightTargets').dataset.selected=place;
      for(const b of $('sightTargets').children)b.classList.toggle('sel',Number(b.value)===place)
   }
 }
 function tick(dt,down,t){
   now=t;
   if(shutter){
     // The observer stays upstairs. Advance the city clock only once in
     // complete darkness so the ferry and the wildlife cannot drift apart.
     shutter.age+=dt;
     shade=range(min(shutter.age/.22,(.79-shutter.age)/.38),0,1);
     if(!shutter.jumped&&shutter.age>=.265){
       now+=cycle(crest-3.6-now);
       shutter.jumped=true;
       preset(4);
       Object.assign(look,motion.end);motion=null;dial()
     }
     if(shutter.age>=.79)shutter=null;
     return now
   }
   const x=down('ArrowLeft')-down('ArrowRight')+down('KeyA')-down('KeyD');
   const y=down('ArrowUp')-down('ArrowDown')+down('KeyW')-down('KeyS');
   const amount=dt*(down('ShiftLeft')||down('ShiftRight')?1.84:.83);
   if(surround?.mobile)move((down('ArrowLeft')-down('ArrowRight'))*amount,(down('ArrowUp')-down('ArrowDown'))*amount);
    else move(x*amount,y*amount);
   if(surround){surround.tick(dt,down,t);if(++dragging%4===0||surround.index!==place)dial();return now}
   if(motion){
     const m=motion;
     m.u=min(1,m.u+dt/m.span);
     const u=m.u*m.u*(3-2*m.u);
     for(const k of ['a','b'])look[k]=m.start[k]+(m.end[k]-m.start[k])*u;
     look.fov=m.start.fov+(m.end.fov-m.start.fov)*u+
       sin(u*PI)*min(11,80*hypot(m.end.a-m.start.a,m.end.b-m.start.b));
     if(m.u===1)motion=null
   }
   if(++dragging%3===0||motion)dial();
   return now
 }
 for(let i=0;i<=focus.length+3;i++){
    const button=document.createElement('button');
    button.value=i;button.hidden=i>focus.length;button.textContent=i+'　'+(i?focus[i-1]?.[0]||'':'复位');
    button.onclick=()=>preset(i);$('sightTargets').append(button)
 }
 return {enter,survey,inspect,launch,table,drawer,get room(){return !!surround?.drawer},get civic(){return !!surround?.civic},get mobile(){return !!surround?.mobile},reverse(){surround?.reverse?.()},signal(){return surround?.reticle&&$('scopeMark').style.opacity==='0'?0:surround?.signal?.()},exit,preset,move,wheel,tick,passage,witness,get dim(){return shade},get trackingLimb(){return !surround?.civic&&(surround?.index===7||!!surround?.work)},get active(){return !!instrument},get view(){return look},
   state:()=>instrument?{id:instrument.index,place,drawer:surround?.info,moving:surround?surround.motion:!!motion||!!shutter,sweep:surround?.spin,ratio:zoom(look.fov),pose:{...look}}:null}
}
