import * as T from 'three';
import {angle,bay,ledge,storey,plaza,local,innAllowed,innFloor,innCap,tripName,sideOfTable,roomPoint,readingSeat,companionSeat,part} from './aurora-plan.js';
import {chairAt} from './aurora-porch-plan.js';
import {bayRoom} from './aurora-room.js';
import {innShell} from './aurora-hall.js';
import {postSpot,nearPostSeat} from './quay-mail-plan.js';
import {mooring,period,berth} from './river-life-route.js';

const tau=Math.PI*2,clamp=x=>Math.min(1,Math.max(0,x));
const key='tidefall.aurora.supper.1';
export function aurora(scene){
 const group=new T.Group();group.name='Aurora Hotel · Old Ferry Landing';
 group.position.set(113,0,-268);group.rotation.y=-angle;scene.add(group);
 const city=scene.userData;
 const lamp={value:1},room={value:1},aperture={value:1};
 const inn=bayRoom(group,city,lamp,room);
 const hall=innShell(group,city,aperture);
 let mode='warm',follow=true,last,touched=false,instantNext=true;
 try{
    const v=localStorage.getItem(key);
    if(['dark','warm','reading'].includes(v)){mode=v;follow=false}
 }catch{}
 function setLight(value,save=false,instant=false){
    follow=value==='sky';
    touched=!follow;
    if(!follow)mode=value==='reading'?'reading':value&&value!=='dark'?'warm':'dark';
    if(instant){instantNext=true;illuminate(1)}
    if(save)try{if(follow)localStorage.removeItem(key);else localStorage.setItem(key,mode)}catch{}
    return mode!=='dark'
 }
 function toggle(audio,say,quiet=false){
    const on=setLight(quiet?(mode==='reading'?'warm':'reading'):mode==='dark',true);
    audio?.riverside?.('switch');
    say(mode==='reading'?'只留桌上这盏灯。':on?'灯亮了。回旧港按 K 看看第二个尖顶下的窗。':'灯关了，剩下河面的光。',2570)
 }
 function illuminate(f){
   let desk=Number(mode!=='dark'),walls=Number(mode==='warm');
   if(follow){
      const {x,y,z,w}=city.solar.uniforms.lightBand.value;
      const blue=Math.max(0,1-x-y-z-w);
      // At sunset the table is already in use. The wall sconces come
      // on after the sun has gone and are extinguished after supper.
      desk=clamp(.21*x+.823*z+.61*w+blue);
      walls=clamp(.033*x+.06*z+.034*w+.965*blue);
      mode=walls>.31?'warm':desk>.099?'reading':'dark'
   }
   lamp.value+=(desk-lamp.value)*f;room.value+=(walls-room.value)*f;
   if(Math.abs(lamp.value-desk)<.0006)lamp.value=desk;
   if(Math.abs(room.value-walls)<.0006)room.value=walls;
   aperture.value=.26*lamp.value+.74*room.value
 }
 function tick(t,camera,playing){
   const {x,y,z}=camera.position;
   const p=local(x,z),d=Math.hypot(p.x-bay,p.z-ledge,y-storey-1.45);
   const dt=last==null?.02:Math.min(.14,Math.abs(t-last));last=t;
   illuminate(instantNext||follow&&!playing?1:1-Math.exp(-dt*8.45));instantNext=false;
   // A telescope resolves the actual room, not its street-distance stand-in.
   const apparent=d*Math.min(1,Math.tan(camera.fov*Math.PI/360)/.543);
   inn.tick(t,p,y,apparent);
   hall.tick(t,p,y,d,camera,playing,apparent);
 }
  function clockText(t){
   const {phase,ready}=mooring(t);
   const eta=Math.ceil((berth.arrival+period-phase)%period);
   const v=eta>59?Math.floor(eta/60)+' 分 '+eta%60+' 秒':eta+' 秒';
   return ready?'STARLING 正在旧港登船':phase>=berth.arrival&&phase<berth.departure?'STARLING 靠泊中':'渡船约 '+v+' 后靠岸'
 }
 function seat(p){
   const q=sideOfTable(p.x,p.z);
   if(!q||Math.min(q.left,q.right)>2.387)return;
   return q.u<=.21?readingSeat:companionSeat
 }
 function op(p,t){
    const chair=chairAt(p);
    if(chair)return ['innTea',chair.book?'在留言簿前坐下':'坐在露台上'];
    if(nearPostSeat(p.x,p.z))return ['innPost','在长椅上坐一会儿'];
    const q=sideOfTable(p.x,p.z);
    if(!q)return;
    if(q.dial<1.031&&q.v>-.966)return ['innClock','看候船钟　·　'+clockText(t)];
    if(q.card<.873&&Math.abs(q.u)<.721)return ['innPrint','看看桌上的明信片'];
    if(q.v>-.617&&Math.abs(q.u)<.743)return ['innWindow','倚窗望向余晖街'];
    if(seat(p))return ['innSeat',q.u<=.21?'在围巾这边坐下':'在对面坐下']
 }
 function place(p){const tag=tripName(p.x,p.z);if(tag!=='右岸广场')return tag;
    const chair=chairAt(p);return chair?(chair.book?'红伞下的留言簿':'河边茶座'):tag}
 function canSwitch(p){return !!sideOfTable(p.x,p.z)}
 function cue(p){
   const q=local(p.x,p.z);
   if(!place(p))return '';
   const name=part(q.x,q.z);
   if(postSpot(p.x,p.z))return '河邮车交换信件　·　棚下有一张长椅';
   if(name==='plaza')return '循铜灯走到 AURORA　·　进门上楼';
   if(name==='lobby')return '沿楼梯上楼　·　河畔公共饭厅';
   if(name==='stairs')return '循窗边的灯上楼　·　经过两处转角';
   if(name==='landing')return '走进有灯的拱门　·　临河饭厅';
   return '走近木桌可以坐下　·　窗边看候船钟'
 }
 function status(p,t){
   return {on:mode!=='dark',mode,touched,follow,desk:lamp.value,walls:room.value,post:inn.back,intensity:aperture.value,room:inn.loaded,place:place(p),ferry:clockText(t),door:hall.door,journal:city.guestbook.state()}
 }
 return {tick,flip:inn.flip,get reverse(){return inn.back},allowed:innAllowed,floor:innFloor,cap:innCap,toggle,on:()=>mode!=='dark',mode:()=>mode,setLight,seat,op,cue,place,canSwitch,
  status,clockText,get follow(){return follow},ready:inn.ready}
}
