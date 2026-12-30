import {gardenEntries,gardenGate} from './garden-lift.js';
import {byTouch} from './flight-buttons.js';
import {walkhouse} from './door.js';
import {rowing} from './rowing.js';
import {launch as jetty,shore,timber} from './slipway.js';
import {follow} from './follow.js';
import {railView,lookout} from './coast.js';
import {area,clamp,ease,lerp} from './weather.js';
import {street,dist,onUpper,floorOf,neighbourhood} from './walk.js';
import {home as H,meridian as M,road,eye,link,iris as I,banks} from './layout.js';
import {stops,ridePath} from './salon.js';
import {fore} from './spires.js';
import {opening} from './porches.js';
import {piers,mooring,cruiseTime,stopNear,fromBow} from './channelrun.js';
import {underRoof} from './seam-plan.js';
const covered=({x,z,place:k})=>k==='stall'||k==='packing'||k==='jam'||k==='halt'&&underRoof(x,z);
import {indoors} from './inn-plan.js';
import {aim,rail} from './lens.js';
const {abs,cos,sin,min,max,PI,hypot,ceil,round,sign,expm1,atan2}=Math;
const turn=(a,b,k)=>a+atan2(sin(b-a),cos(b-a))*k;
const marker=(id,name,caption,pose,level='street')=>({id,name,caption,pose,level});
const doorFor=name=>{const [x,z,w,d,H,a]=fore.find(t=>t[7]===name);return opening(x,z,w,d,a,name).F};
const hallView=(name,b=0)=>{const F=doorFor(name),[x,z]=F.at(b,1.25),[X,Z]=F.at(.172,-6.35);return aim(x,road+eye+.052,z,X,5.854,Z,64,.715)};
export const marks=[
 marker('origin','旧港桥','出发点 · 铁栏杆边',{...rail}),
 marker('willow','柳岸公寓','新家 · 二层起居室',aim(85.301,H.y+eye,33.05,84.63,8.78,26.41,73,.59)),
 marker('pier','河边小径','面包店与咖啡桌',aim(87.729,road+eye,-48.4,102.75,6.21,-66.162,69,.84)),
 marker('margot','河畔旅店','玛戈餐馆 · 进门左转上楼',aim(99.537,road+eye,-65.138,105.258,5.462,-65.156,66,.713)),
 marker('iris','鸢尾拱廊','花店与旧书店',aim(134.7,road+eye,-130.4,134.7,6.121,-144,69,.872)),
 marker('sonnet','十四行诗','窗边的立体书',aim(127.36,road+eye,-148.77,123.71,4.395,-149.89,67,.57)),
 marker('clock','河湾钟楼','报时池和棋桌',aim(7.813,road+eye,-622.74,14.998,11.631,-612.4,73,.748)),
 marker('bridge','白榆长桥','向北望金塔',aim(-140.285,link.level(link.len/2)+eye,-555,-350,164,-1180,66,.93)),
 marker('forum','长桥广场','圆顶阅览室外',aim(-106.18,road+eye,-646.21,-82.36,26.53,-685.74,77,.783)),
 marker('city','新城大道','玻璃与石材的交界',aim(-283.61,road+eye,-861.73,-353,96,-1150,73,.71)),
 marker('plaza','金塔前庭','从南门入内',aim(-350,road+eye,-1021,-350,32,-1110,75,.88)),
 marker('lift','观光梯','由门厅上至环景厅',aim(-350,road+eye,-1107.81,-350,5.54,-1111.41,71,.91)),
 marker('glass','环景厅','148 层 · 回望旧港',aim(-338.09,M.lounge+eye,-1149.581,-9,0,-426,46,.12),'glass'),
 marker('north','北窗','148 层 · 平原与河流',aim(-355.36,M.lounge+eye,-1210.33,-884,0,-2780,62,.111),'glass'),
 marker('summit','露天星台','塔顶 · 俯瞰两岸',aim(-339.74,M.roof+eye,-1149.26,-62,0,-623,54,.109),'summit'),
 marker('park','镜湖栈桥','西岸 · 长椅望金塔',aim(-392,road+eye+.089,-97,-350,192,-1180,56,.785)),
 marker('boathouse','镜湖船屋','西南岸 · 六点起借艇',(()=>{
    const [x,z]=shore(jetty.u,.356),[X,Z]=shore(jetty.u,19.932);
    return aim(x,timber.h+eye,z,X,2.92,Z,67,.513)
 })()),
 marker('farm','晴棚农场','镜湖往西 · 一号温室',aim(-910.212,road+eye,-155,-926.16,5.33,-165.71,65,.67)),
 marker('garden','西岸花房','橙树与棕榈 · 公共温室',aim(-304,road+eye,-409.48,-314.94,10.128,-447.91,54,.84)),
 marker('ship','星航展厅','DUNE · 首航客轮',hallView('Dune',.17)),
 marker('sound','潮汐档案室','PALE QUAY · 河畔声音收藏',hallView('Pale Quay')),
 marker('quay','柳岸渡口','乘船穿过桥洞，去新城',mooring()),
 marker('ferry','新城渡口','星航展厅西侧 · 回柳岸',mooring(1))
];
if(reachStudy)marks.push(
 marker('school','学校街','联排后的球场与小黑板',aim(-276.93,road+eye,-1775.63,-297.617,6.305,-1752,64,.679)),
 marker('seam','北缝 · 花园路','8 号 · 穿过厨房看秋千',aim(-156.9767,4.975,-1931.3256,-141.6691,6.84,-1927.8851,63,0.688)),
 marker('halt','北缝小站','木雨棚与旧班车',aim(-214.382,road+eye,-2034.722,-214.21,5.263,-2042.759,69,.673))
);
export const stopsById=Object.fromEntries(marks.map(m=>[m.id,m]));
// The smaller cape study had its own floor. Only the continuous edition
// admits northern locations into the street graph.
import {cityAir} from './reach/airspace.js';
import {flightBand} from './reach/water-flight.js';
import {across,span as flightTime,cue} from './reach/crosswind.js';
import {crossings} from './reach/waypoints.js';
import {windStudy,bankName,reachStudy} from './wind/edition.js';
import {views} from './wind/spots.js';
export const coastStop=marker('cape',bankName,windStudy?'城外 · 风吹过浅洲':'城外 · 河口观海台',railView,reachStudy?'street':'cape');
stopsById.cape=coastStop;
if(windStudy)for(const {id,title,place,v} of views.slice(1))stopsById[id]=marker(id,title,place,{...v},reachStudy?'street':'cape');
if(reachStudy){
 Object.assign(stopsById,gardenEntries);
 for(const m of crossings)stopsById[m.id]=m;
 marks.push(...crossings.slice(0,3),stopsById.inland,coastStop,stopsById.strand,...crossings.slice(3))
}
const door={...stops.entrance},westDock=Object.values(stops);
const torso={z:0,x:0,h:road,level:'street',a:0,b:0,fov:65,shift:.85,y:road+eye,place:'rail'};
function pose(p){return {x:p.x,y:p.y,z:p.z,a:p.a,b:p.b,fov:p.fov,shift:p.shift}}
export function commute(pose0,up,t,g,bias=0,nod=0){
 const S=up?door:stops.glass,K=up?stops.glass:door;
 const trip=ease(2.923,18.288,t),y=lerp(S.h,K.h,trip);
 const cabin=g.track.at(y);
 const out=ease(18.944,20.829,t),inside=ease(.537,2.322,t);
 const toDoor=ease(0,.51,t),open=ease(.034,.735,t)-ease(2.173,2.854,t)+ease(18.417,19.011,t)-ease(20.682,21.354,t);
 g.track.gate(open,t<6?S.h:K.h);
 const a=up?0:-PI;
 let x=lerp(lerp(pose0.x,S.x,toDoor),cabin.x,inside),z=lerp(lerp(pose0.z,S.z,toDoor),cabin.z,inside);
 x=lerp(x,K.x,out);z=lerp(z,K.z,out);
 // Face old town while the car follows the setbacks in the tower.
 const horizon=-PI+.309;
 let bearing=turn(pose0.a,a,toDoor);
 bearing=turn(bearing,horizon,ease(1.821,4.139,t));
 bearing=turn(bearing,up?0:-PI,ease(17.016,19.282,t));
 const look=.173+.221*ease(116,543,y);
 return {x,z,y:y+eye-.066*inside*(1-out),a:bearing+bias,
   b:clamp(lerp(pose0.b,0,toDoor)-look*ease(2.123,5.931,t)*(1-ease(16.473,18.962,t))+nod,-1.42,1.44),
   fov:lerp(pose0.fov,72,inside),shift:.193}
}
export function resident(g,notice=()=>{},switchPlace=()=>{}){
 const ground=street(g),skyline=reachStudy?cityAir(g):null;
 if(reachStudy)for(const {pose:a,level} of marks){
   if(a.z>=-1827||level!=='street')continue;
   const h=ground.probe(a.x,a.z,level);
   if(h==null)throw Error('The trailhead is obstructed: '+a.x+', '+a.z);
   a.y=h+eye
 }
 const p={...torso},kept={flower:false,postcard:false,concert:false};
 if(g.farm)g.farm.walker=p;
 const shoulder=follow(g,p,ground,notice);
 let voyage=null;
 let outing=null;
 let mode='walk',flight=null,seat=null,lift=null,warp=null,run=0,stepLength=0,axisX=0,axisZ=0,delta=0,hop=0,velocity=0,bounce=.0,walking=false;
 const paddle=rowing(g,p,notice,q=>{
    Object.assign(p,q);mode='walk';stop();shoulder.bail()
 });
 let last=0,time=0,bound=-1e3,tour=false,transition=0;
 const inHome=()=>p.place==='home',walk=()=>mode==='walk';
 function stop(){
    axisX=axisZ=delta=velocity=bounce=hop=run=0;walking=false
 }
 function stand(){
    if(mode==='postcard'){g.inn.letter.show(false);mode='walk';stop();return}
    if(!seat)return;
    Object.assign(p,seat);seat=null;g.taken=null;mode='walk';stop()
 }
 function clean(){
    if(mode==='postcard')stand();
    paddle.release();
    shoulder.bail();
    if(voyage)g.ferry.park(voyage.out?0:1);
    voyage=null;
    mode='walk';seat=flight=lift=warp=outing=null;g.taken=null;stop();
    g.iris.book.release();g.track.gate(0,0);transition=0
 }
 function place(q,level='street',h=floorOf(level)){
    if(h===road&&level==='street'&&abs(q.x-H.x)<15.2&&abs(q.z-H.z)<14.1){
       const u=q.x-H.x,v=q.z-H.z;
       // An address on the stair uses its actual tread elevation. Still
       // require the position to pass the same ground probe as walking.
       if(walkhouse.pass(u,v)&&abs(q.y-eye-walkhouse.top(u,v))<.02)h=walkhouse.top(u,v);
       else if(abs(q.y-eye-H.y)<.02&&g.willow.allowed(u,v,.276))h=H.y
    }
    if(h===road&&level==='street'&&q.y>6.5&&q.y<15&&q.x>103&&q.x<118&&
       g.inn?.probe(q.x,q.z,q.y-eye,.263))h=q.y-eye;
    const hh=ground.probe(q.x,q.z,level,h);
    if(hh==null)return false;
    clean();
    Object.assign(p,torso,q,{y:hh+eye,level,h:hh,place:ground.kind});
    g.track.at(level==='street'?road:M.lounge);
    return true
 }
 function at(id,quiet=false){
    const s=stopsById[id];
    if(!s||!place(s.pose,s.level,s.id==='willow'?H.y:floorOf(s.level)))return false;
    if(id==='quay'||id==='ferry')g.ferry.park(id==='ferry'?1:0);
    if(!quiet)switchPlace(s);
    return true
 }
 function save(){
    const prev=paddle.boat?.before||voyage?.before||lift?.before||warp?.before||flight||seat||p;
    return {...pose(prev),level:prev.level,h:prev.h}
 }
 function load(q){
    if(!q||!['glass','summit','garden112','street','cape'].includes(q.level)||!['x','z','h','a','b','fov','shift'].every(k=>Number.isFinite(q[k]))||q.fov<16||q.fov>94||abs(q.b)>1.52)return false;
    if(q.level==='garden112'&&abs(q.h-floorOf(q.level))>.0001)return false;
    return place(q,q.level,q.h)
 }
 function fly(){
    if(p.level==='garden112'&&!flight){notice('在花园门口乘梯回环景厅，到露天星台再起飞。');return}
    if(paddle.active()){notice('按 E 还艇后再起飞。');return}
    if(lift||warp||voyage)return;
    if(flight){
       Object.assign(p,flight);flight=outing=null;mode='walk';stop();notice('已回到起飞的位置。');return
    }
    stand();
    if(covered(p)||indoors(p.place)||p.place==='home'||p.place==='boatshed'||p.place==='meridian'||p.place==='mailhall'||p.place==='eastwalk'||p.place==='eastshop'||p.place==='portico'||p.place==='books'||p.place==='arcade'||p.place==='stairs'||p.level==='glass'){
       notice('走到室外，再放出飞行相机。');return
    }
    flight={...p};mode='air';stop();
    p.fov=68;p.shift=.287;p.b=-.128;p.y+=7.6;
    notice(byTouch()?'按住右边的箭头升降。点「返回」回到起飞处。':reachStudy?'空格上升　Ctrl 下降　·　E 在开阔处落地　F 回起点':'飞行相机　·　空格上升　Ctrl 下降　F 回到原处',4600)
 }
 function scenic(){
    if(!reachStudy)return false;
    if(outing){
       outing.hold=!outing.hold;
       if(!outing.hold){outing.pan=0;outing.tilt=0;outing.zoom=1}
       notice(outing.hold?'飞览暂停　·　拖动环顾，按 J 继续':'继续飞览',1810);
       return true
    }
    if(lift||voyage||warp||paddle.active()){notice('到站后即可飞览。');return false}
    stand();
    const departure=flight||{...p};
    clean();flight=departure;
    outing={t:0,pan:0,tilt:0,zoom:1,hold:false};
    mode='air';Object.assign(p,torso,across(0));
    notice('旧港到西岬　·　拖动环顾，按 J 暂停，按 E 接管。',4900);
    return true
 }
 function takeFlight(){
    outing=null;stop();p.shift=.32;
    notice(byTouch()?'按住箭头升降。点「返回」回到起飞处。':'现在可以自由飞行。按 E 落地步行，按 F 返回出发处。',4100)
 }
 // The flying camera may rejoin a walk without a map jump. Probe both
 // the footprint and a short step in each direction before leaving it.
 function touchDown(){
    const {x,z,a,b,fov}=p;
    const h=ground.probe(x,z,'street',road,.445);
    if(h==null||p.y<h+1.469||!['crossing','street','field','coast','bridge','rail','landing','sunnybank'].includes(ground.kind))return null;
    if(skyline?.ceiling(x,z))return null;
    if(abs(x-M.x)<39&&abs(z-M.z)<81)return null;
    const zone=ground.kind;
    for(const [i,j] of [[.621,0],[-.621,0],[0,.621],[0,-.621]]){
       const top=ground.probe(x+i,z+j,'street',h);
       if(top==null||abs(top-h)>.391)return null
    }
    return option(zone==='crossing'||zone==='bridge'?'在桥面落脚':'在这里落地步行',()=>{
       if(!flight||!place({x,z,a,b:clamp(b,-.296,.467),fov:clamp(fov,42,81),shift:.32},'street',h))return;
       notice('已落地　·　'+neighbourhood(p)[0],2300)
    },'touchdown')
 }
 let slew=null;
 function changeBody(noMotion=false){
    if(!g.taken?.sight)return;
    const goal=g.taken.sight();
    if(noMotion){Object.assign(p,goal);slew=null;return}
    slew={a:p.a,b:p.b,fov:p.fov,goal,t:0}
 }
 function sit(q,inside=false){
    slew=null;
    if(q.scope)q.moon=false;
    seat={...p};g.taken=q;mode='sit';stop();
    Object.assign(p,{x:q.x+(inside?H.x:0),y:q.y+(inside?H.y:0),z:q.z+(inside?H.z:0),a:q.a,b:q.b,fov:q.fov,shift:q.scope?0:(q.shift??.518)});
    const touch=globalThis.matchMedia?.('(pointer:coarse)').matches;
    const steer=touch?'拖动转向　·　双指缩放':'拖动转向　·　滚轮缩放　·　Z 切换天体';
    const help=q.scope?steer:touch?'拖动环顾　·　移动起身':'拖动环顾　·　E 或移动起身';
    notice((q.message??help)+(q.bearing&&touch?'　左右拖动，双指缩放。':''))
 }
 function glance(u,v){
    slew=null;
    if(mode==='postcard')return;
    g.iris.book.release();
    if(outing){
       outing.pan+=u;
       outing.tilt=clamp(outing.tilt+v,-1.315,1.315);return
    }
    if(paddle.active()){paddle.glance(u,v);return}
    if(voyage){voyage.bias+=u;voyage.nod=clamp(voyage.nod+v,-1.228,1.306);return}
    if(lift){lift.bias+=u;lift.nod=clamp(lift.nod+v,-1.01,1.36);return}
    if(warp)return;
    p.a+=u;p.b=clamp(p.b+v,-1.435,1.436);
 }
 function zoom(n){
    slew=null;
    if(mode==='postcard')return;
    if(outing){outing.zoom=clamp(n,19,86)/across(outing.t).fov;return}
    if(!lift&&!warp){g.iris.book.release();p.fov=g.taken?.scope?clamp(n,6,42):clamp(n,19,86)}}
 function jump(){
    if(!walk()||hop>0||velocity||covered(p)||indoors(p.place)||inHome()||p.place==='books'||p.place==='stairs')return;
    velocity=3.979
 }
 function stopAt(){
    const x=p.x-M.x,z=p.z-M.z;
    if(p.level==='street')return abs(x)<2.616&&z<=74.459&&z>=69.017?'entrance':null;
    const garden=gardenGate(p);if(garden||p.level==='garden112')return garden;
    if(p.level==='glass'&&abs(x)<4.666&&z>24.666)return 'glass';
    if(abs(x+2.18)<4.4&&z> -5.14&&z<1.337)return p.level==='summit'?'summit':'inner';
    return null
 }
 function finishRide(){
    const {up}=lift,K=up?stops.glass:door;
    place({x:K.x,z:K.z,a:up?0:-PI,b:up?.085:.021,fov:71,shift:.648},up?'glass':'street');
    notice(up?'148 层　·　穿过星仪，正面乘梯上星台，右边的绿门去 112 层花园。':'滨河门厅　·　前方是新城大道。',4400);
 }
 function flightAction(d){
    if(d==='entrance'||d==='glass'){
       lift={up:d==='entrance',t:0,bias:0,nod:0,before:{...p}};mode='lift';
    }else{
       const garden=d==='gardenChange'?'garden112':d==='garden112'?'garden-change':null;
       warp={up:d==='inner',garden,t:0,before:{...p}};mode='transfer'
    }
    stop()
 }
 function board(i){
    const out=!i;
    voyage={before:{...p},out,t:0,bias:0,nod:0};
    g.ferry.park(i);mode='water';stop();
    notice('渡船约行驶两分钟。拖动环顾，E 可直接靠岸。',5160)
 }
 function ashore(){
    if(!voyage)return;
    const to=voyage.out?1:0;
    const tag=piers[to].id;
    const fallBack=voyage.before;
    if(!at(tag,true)){load(fallBack);return}
    p.a=piers[to].F.a-PI;p.b=.045;p.shift=.9;p.fov=69;
    notice(to?'已到新城渡口。星航展厅就在岸上，沿河往前是金塔。':'已到柳岸渡口。拱廊在前面，往右走能回家。',7400)
 }
 function option(label,fn,code){return {label,fn,code}}
 function action(){
    if(lift)return option('跳过升降　·　'+(lift.up?'环景厅':'滨河门厅'),finishRide,'ride');
    if(voyage)return option('直接靠岸　·　'+piers[voyage.out?1:0].name,ashore,'land');
    if(warp)return null;
    if(seat)return option(g.taken?.scope?'离开望远镜':'起身',stand,'stand');
    if(mode==='postcard')return option('把明信片放回桌上',stand,'putback');
    if(p.place==='aurora'){
       const card=g.inn.letter;
       if(dist(p,card.at.x,card.at.z)<1.922)return option('翻看窗边的明信片',()=>{
          stop();shoulder.bail();mode='postcard';kept.postcard=true;card.show(true)
       },'letter')
    }
    if(outing)return option('接管飞行　·　J '+(outing.hold?'继续':'暂停')+'　·　F 返回',takeFlight,'takeflight');
    if(flight)return reachStudy?touchDown():null;
    const ask=paddle.prompt();
    if(ask){
       const [label,fn,id]=ask;
       return option(label,()=>{
          if(id==='borrow'){stop();shoulder.bail();mode='rowing'}
          fn()
       },id)
    }
    const slip=stopNear(p);
    if(slip>=0)return option('乘渡船去'+piers[1-slip].name+'　·　约 2 分钟',()=>board(slip),'board');
    const d=stopAt();
    if(d)return option(({entrance:'乘观光梯去 148 层',glass:'乘观光梯回滨河门厅',gardenChange:'去 112 层空中花园',garden112:'回到 148 层环景厅',summit:'回到 148 层环景厅',inner:'去露天星台'})[d],()=>flightAction(d),d);
    if(inHome()){
       const x=p.x-H.x,z=p.z-H.z,q=g.willow.prompt(x,z);
       const extra=g.flat?.pick(x,z,p.a,p.b,q,kept,notice);
       if(extra)return extra;
       if(kept.keptQuay&&g.quayArchive&&z>1&&z<2.47&&x>=3.19&&x<3.91&&(z<1.69||x<3.62))
          return option(g.sound?.elapsed>=0?'停止播放':'重听《旧港的九秒》',()=>g.quayArchive.copy.listen(notice),'quay-home');
       if(kept.flower&&x>4.193&&z>2.17&&z<3.224&&x<5.15)
          return option('看看带回来的花',()=>notice('花店说，夜里别关窗。这一束是长在西岸草地上的晚香。',5000),'keepsake');
       if(q)return option(q.label,()=>{
          if(q.seat)return sit(g.willow.seats.find(n=>n.id===q.seat),true);
          if(q.id==='lamp')g.flat?.lights.clear();
          notice(g.willow.use(q),4540)
       },q.id);
    }
    if(p.place==='arcade'){
       const b=g.iris.prompt(p);
       if(b)return option(b[1],()=>notice(g.iris.use(p,time,b[0]).line,6810),b[0]);
       if(dist(p,I.x+4.32,I.z-7.64)<3.82)return option(kept.flower?'和花店主人打招呼':'接过花店送的乔迁花束',()=>{
          notice(kept.flower?'“窗台上有风就好。这里的花都喜欢河风。”':'“新搬来的吗？带回家放在窗边吧。”　花束会送到柳岸公寓。',5390);
          kept.flower=true
       },'flower')
    }
    let best=2.246,A=null;
    for(let s of g.sitting){
       if(s.available&&!s.available())continue;
       if((s.zone||p.place==='books'||p.place==='jam')&&s.zone!==p.place)continue;
       const d=hypot(s.x-p.x,s.z-p.z,s.y-p.y);
       if(d<best){best=d;A=s}
    }
    // In a furnished room the next seat can be behind the glass or
    // across a counter. Prefer the nearest object on this side of the wall.
    let near=null;
    for(let item of g.stories||[]){
       if(!item.local||abs(p.y-item.y)>1.61||item.zone&&item.zone!==p.place)continue;
       const d=dist(p,item.x,item.z);
       if(d<item.r&&d<best){best=d;near=item}
    }
    if(near)return option(typeof near.label==='function'?near.label(kept):near.label,()=>near.visit(kept,notice),near.id);
    if(A)return option(A.label,()=>sit(A),A.id);
    for(let item of g.stories||[]){
       if(!item.local&&abs(p.y-(item.y??4.91))<2.31&&dist(p,item.x,item.z)<item.r)return option(item.label,()=>item.visit(kept,notice),item.id)
    }
    return null
 }
 function use(){const o=action();o?.fn();return o?.code}
 function update(dt,t,u=0,v=0,y=0,fast=false,stealth=false){
    time=t;transition=0;
    if(paddle.active()){paddle.update(dt,u,v,fast);return}
    if(voyage){
       const s=voyage;s.t+=dt;
       if(s.t>=cruiseTime){ashore();return}
       const f=cruiseTime-s.t;
       transition=max(ease(0,.723,s.t)-ease(1.188,1.916,s.t),ease(.0,.336,f)-ease(1.363,2.234,f));
       const o=g.ferry.sail(s.t,s.out);
       if(s.t<.81)return;
       if(f<1.086){
          const q=mooring(s.out?1:0);q.a-=PI;q.b=.045;q.fov=69;
          Object.assign(p,q);return
       }
       if(!s.aboard){s.aboard=true;p.fov=68.09;p.place='deck'}
       Object.assign(p,fromBow(o,t,s.bias,s.nod));
       return
    }
    if(lift){
       lift.t+=dt;
       if(lift.t>=21.4){finishRide();return}
       Object.assign(p,commute(lift.before,lift.up,lift.t,g,lift.bias,lift.nod));
       return
    }
    if(warp){
       warp.t+=dt;transition=ease(0,.36,warp.t)-ease(.795,1.205,warp.t);
       if(warp.t>.47&&!warp.switched){
          warp.switched=true;
          if(warp.garden){
             const {pose,level}=gardenEntries[warp.garden];
             const h=ground.probe(pose.x,pose.z,level,floorOf(level));
             if(h==null){notice('电梯门前有东西挡着。');return}
             Object.assign(p,pose,{h,y:h+eye,level,place:level});
             if(level==='glass'){p.a=-PI+.177;p.b=-.084}
             notice(level==='glass'?'148 层　·　经过星仪，到南窗乘观光梯下楼。':'112 层　·　窗前有两条长椅。回程走到身后的门口。',4760)
          }else{
             const s=warp.up?stops.summit:stops.inner;
             const level=warp.up?'summit':'glass';
             Object.assign(p,{x:s.x,z:s.z,y:s.h+eye,level,h:s.h,place:level,a:-PI+.077,b:warp.up?-.213:.047,fov:71,shift:.31})
          }
       }
       if(warp.t>1.21){mode='walk';warp=null;transition=0}
       return
    }
    if(outing&&(u||v||y))takeFlight();
    if(outing){
       const o=outing;
       if(!o.hold)o.t=min(flightTime,o.t+dt);
       Object.assign(p,across(o.t));
       p.a+=o.pan;
       p.b=clamp(p.b+o.tilt,-1.435,1.436);
       p.fov=clamp(p.fov*o.zoom,19,86);
       walking=!o.hold;
       if(o.t>=flightTime-1e-7){
          const {a,b,fov}=p;
          if(at('lantern',true)){
             Object.assign(p,{a,b,fov});
             notice('西岬航标　·　已落地。往灯塔走，门前有块旧铜牌。',5660)
          }else takeFlight()
       }
       return
    }
    if(mode==='postcard'){
       if(u||v||y)stand();
       else {g.inn.letter.advance(dt);return}
    }
    if(seat&&(u||v||y))stand();
    if(seat){
       if(slew&&g.taken?.scope){
          slew.t+=dt;
          const f=ease(0,.43,slew.t),to=slew.goal;
          p.a=turn(slew.a,to.a,f);p.b=lerp(slew.b,to.b,f);
          p.fov=lerp(slew.fov,to.fov,f);
          if(slew.t>=.43)slew=null
       }
       return
    }
    // Slow down gradually near the water. Leave a little time to see the
    // stonework, even with the coarse touch pad. Shift still crosses town.
    const speed=flight?(fast?131:stealth?4.48:lerp(10.9,35.6,ease(10,32,p.y))):
       (fast?7.26:stealth?1.38:3.418);
    const L=max(1,hypot(u,v)),pace=speed/L,k=-expm1(-dt*(flight?11:19));
    const side=cos(p.a),forward=sin(p.a);
    axisX=lerp(axisX,(u*side-v*forward)*pace,k);axisZ=lerp(axisZ,(-v*side-u*forward)*pace,k);
    if(!u&&!v&&hypot(axisX,axisZ)<.015)axisX=axisZ=0;
    if(flight){
       const X=clamp(p.x+axisX*dt,-4630,2260),Z=clamp(p.z+axisZ*dt,-5680,1750);
       let roof=0;
       if(reachStudy&&p.z> -1912&&p.x>-1392){
          const side=skyline.move(p,X,Z);roof=side.above;
          if(side.bumped&&t-bound>5.38){
             notice(side.bridge?'前方是桥拱。沿水面从中央桥孔穿过，或升高越过桥面。':'前面有楼。升高一些，或从旁边绕行。',2840);bound=t
          }
       }else{p.x=X;p.z=Z}
       const [low,high]=flightBand(g,p.x,p.z,p.y,roof);
       p.y=clamp(p.y+y*speed*.748*dt,low,high);
       walking=!!(u||v||y||axisZ||axisX);return
    }
    const x0=p.x,z0=p.z;
    if(axisX||axisZ){
       const why=ground.step(p,axisX*dt,axisZ*dt);
       if(why==='边界'&&t-bound>6){notice(reachStudy?'已到步行范围的边缘。按 F 飞过这里，或打开地图选一处落脚点。':'再远就是郊外了。按 F 用飞行相机看看平原。',4200);bound=t}
    }
    const d=hypot(x0-p.x,z0-p.z);stepLength+=d;
    if(velocity||hop){velocity-=dt*9.29;hop+=velocity*dt;if(hop<0){hop=velocity=0}}
    shoulder.move(dt,d,p.x-x0,p.z-z0,hop,velocity);
    walking=d>.00011||hop>0;
    run=lerp(run,walking&&hop<.002?1:0,k);
    bounce=sin(stepLength*(fast?3.63:4.906))*run*(fast?.037:.019);
    p.y=p.h+eye+hop+bounce
 }
 function view(){
    if(mode==='postcard')return g.inn.letter.view();
    if(paddle.active())return paddle.view();
    let q=pose(p);
    if(voyage&&p.place==='deck')q.roll=p.roll||0;
    if(g.iris.book.state().focus)q=g.iris.view(p,q,time,walk()&&!hop);
    return shoulder.view(q,time,walk())
 }
 at('origin',true);
 return {p,shoulder,place,at,ground,skyline,load,save,kept,fly,scenic,
   get rowing(){return paddle.boat},switchEye(){if(paddle.active())paddle.lens();else shoulder.toggle()},
   get cruise(){return outing&&{name:cue(outing.t),t:outing.t,hold:outing.hold,duration:flightTime}},stand,use,action,glance,jump,zoom,changeBody,update,view,stop,
   get shield(){return !flight&&(covered(p)||indoors(p.place)||lift||p.level==='glass'||p.level==='garden112'||inHome()&&p.z>H.z||p.place==='stairs'||p.place==='arcade'||p.place==='winter'||p.place==='liner'||p.place==='echo'||p.place==='portico'||p.place==='meridian'||p.place==='mailhall'||p.place==='eastwalk'||p.place==='eastshop'||p.place==='portside'||p.place==='boatshed')?1:0},
   get mode(){return mode},get voyage(){return voyage},get moving(){return walking||paddle.active()||!!voyage||!!lift||!!warp},get ride(){return lift},get fade(){return transition},get steps(){return stepLength},get airborne(){return !!flight}}
}
