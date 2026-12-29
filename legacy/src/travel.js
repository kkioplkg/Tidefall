import {porchViews} from './aurora-porch-plan.js';
import {postSeats} from './quay-mail-plan.js';
import {supperViews,writingView} from './aurora-plan.js';
import {shiftOp} from './line-twelve.js';
import {cabin} from './cross-window.js';
import {railOp,railRide} from './crosstown.js';
import {markets,nightDrinks} from './promenade.js';
import {trainTime} from './vehicles-train.js';
const pi=Math.PI;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const blend=(a,b,t)=>a+(b-a)*t;
const arc=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t;
const between=(p,q,t)=>({
 x:blend(p.x,q.x,t),z:blend(p.z,q.z,t),y:blend(p.y,q.y,t),a:arc(p.a,q.a,t),b:blend(p.b,q.b,t)
});
const at=(p,x,z,r)=>Math.hypot(p.x-x,p.z-z)<r;
const cycle=t=>(t%47.5+47.5)%47.5;
export function stationLift(u,up=true){
 const enter=ease(u/.176),rise=ease((u-.19)/.44),leave=ease((u-.669)/.331);
 const turn=ease((u-.142)/.38);
 return {x:99.3+2.38*enter,y:1.8+12.3*rise,z:54.65+5.47*leave,
   a:up?-pi/2-pi*.5*turn-.99*ease((u-.81)/.19):pi/2+pi*.52*ease((u-.087)/.27)-pi*ease((u-.404)/.30),
   b:.05-.108*Math.sin(pi*u)};
}
export function platform(x,z){
 return (x>=68.6&&x<=121.4&&z>=59.31&&z<=61.24)||
        (x>=100.86&&x<=102.5&&z>=55.72&&z<=59.85);
}
function aisle(x,z){
 const u=Math.abs(x);
 return u<=6.24&&((z>=63.47&&z<=64.53)||(u>3.36&&u<4.34&&z>62.91&&z<65.09))
}
export function travel(model,say,audio){
 const shared=model.scene.userData;
 const gate=shared.terminal;
 const roof=shared.skyport,loft=shared.mezzanine,tower=shared.observatory,diner=shared.supper,ferry=shared.ferry;
 let meal='',lastServed=-Infinity,localBoarding=false;
 function portal(index,up,p){
   if(!tower)return false;
   const landing=tower.rides[index][up?'bottom':'top'];
   return at(p,landing.x,landing.z,landing.radius)
 }
 let site='ground',motion=null,seat=false,queue=false,railX=0,shade=0,clock=0,rest=null;
 const shoreRest=p=>shared.atlasCity.weigh.seatAt(p)||shared.atlasCity.parkSeat?.(p)||shared.atlasCity.parallax.seatAt(p);
 const benches=[-138.2,-120.2,-102.2,-66.2,-30.2,30.2,48.2,84.2,120.2,138.2];
 const place=()=>ferry?.active?'ferry':motion?.type==='lift'?'lift':motion?.type==='twelve'?'twelve':site;
 function reset(level='ground'){
   if(rest?.shore?.tea)shared.atlasCity.kettle.release(clock);
   localBoarding=false;shared.atlasCity?.lift?.reset();shared.atlasCity?.summit?.reset();ferry?.reset();gate?.reset(level);shared.liftCall=null;site=level;motion=null;seat=false;queue=false;shade=0;rest=null;
 }
 function allowed(x,z){
   if(ferry?.active)return ferry.allowed(x,z);
   if(rest)return Math.hypot(x-rest.end.x,z-rest.end.z)<.36;
   if(tower?.halls[site])return tower.halls[site].allowed(x,z);
   if(site==='terminal')return gate.allowed(x,z);
   if(site==='gallery')return gate.upper(x,z);
   if(site==='loft')return loft.allowed(x,z);
   if(site==='roof')return roof.allowed(x,z);
   if(site==='platform')return platform(x,z);
   if(site==='train')return aisle(x-railX,z);
   return model.allowed(x,z)
 }
 function height(x,z){
   if(ferry?.active)return ferry.height(x,z);
   if(rest)return rest.end.y;
   if(tower?.halls[site])return tower.halls[site].eye;
   if(site==='terminal'||site==='gallery')return gate.height(x,z,site==='gallery');
   if(site==='loft')return loft.eye;
   if(site==='roof')return 40.8;
   if(site==='platform')return 14.1;
   if(site==='train')return 14.58;
   return model.ground(x,z)+1.8;
 }
 function operation(p,t=clock){
   if(motion)return null;
   if(!rest&&p.z< -692){
     for(const f of shared.atlasCity?.roofCourt?.list||[]){
       if(site==='ground'&&at(p,f.door.x,f.door.z,1.598))
         return ['houseStairs','沿楼梯去'+f.title+'　·　'+f.b.id+' RF',f];
       if(site!==f.level)continue;
       if(at(p,f.landing.x,f.landing.z,1.072))
         return ['houseStairs','下楼　·　'+(f.west?'公用洗衣间':'插枝房'),f];
       if(at(p,f.control.x,f.control.z,1.817)){
          if(f.closing(t))return ['rainRoof','正在收水',f];
          const valve=shared.atlasCity.rain.elapsed(t)<16.66||f.state(t).open>.01;
          return ['rainRoof',valve?'关回水阀':f.west?'开回水阀　·　撑起雨篷':'开回水阀　·　给菜畦浇水',f]
       }
       return null
     }
   }
   if((site==='deck'||site==='crown')&&shared.atlasCity?.summit?.near(p,site==='deck'))return ['zenith',site==='deck'?'升到 80 层　·　塔冠天台':'下到 62 层　·　观景环廊'];
   if((site==='ground'||site==='deck'||site==='arcWorks')&&shared.atlasCity?.lift?.near(p))return ['northLift',site==='ground'?'北侧直梯　·　直上金塔 62 层':'北侧直梯　·　下到金塔环岛'];
   if(site==='arcWorks'){
      if(rest)return ['rise','起身'];
      const tea=shared.atlasCity.kettle.seatAt(p);
      if(tea)return ['teaSeat',tea.label]
   }
   const line=shiftOp(p,site,shared.atlasCity.shift);
   if(line)return line;
   if(site==='terminal'||site==='gallery')return gate.op(p,site,t);
   if(site==='ground'){
     if(rest?.inn)return ['innRise','起身'];
     if(ferry?.active||ferry?.near(p))return ferry.operation(p,t);
     if(!rest&&p.z< -236&&p.z> -296){
       const entry=shared.aurora?.op(p,t);
       if(entry)return entry
     }
     if(rest)return ['rise','起身'];
     if(p.z< -509){
       const spot=shoreRest(p);
       if(spot)return ['shoreSeat',spot.label];
       return railOp(p,t)
     }
     if(at(p,-160.783,-501.3,1.584))return ['pond','坐看列车和日蚀仪  ·  AUREOLE'];
     const streetLift=gate?.op(p,site,t);
     if(streetLift)return streetLift;
     if(diner?.near(p))return ['supper','靠窗坐下  ·  SUNDOG'];
     if(tower?.stairs.near(p.x,p.z))return ['blue','乘电梯到蓝塔 08　·　换乘金塔'];
     if(portal(0,true,p)&&p.z>=-444.55)return ['blue','快捷乘梯到蓝塔 08　·　也可步行上阶'];
     const epoch=model.scene.userData.epoch;
     if(epoch?.near(p)&&!epoch.running(t))return ['chime','让行星钟报时  ·  EPOCH'];
     if(p.x> -13.73&&p.x< -10.18&&p.z<20.46&&p.z>=17.45)return ['booth','坐下听演出  ·  NIGHT WINDOW'];
     if(p.z>1.33&&p.z<4.35&&benches.some(x=>Math.abs(x-p.x)<1.59))return ['quay','坐下看江'];
     if(at(p,markets.coffee.x,markets.coffee.z,1.53))return ['coffee','点一杯  ·  '+nightDrinks[((model.scene.userData.drink??-1)+1)%3]];
     if(at(p,markets.paper.x,markets.paper.z,1.56))return ['paper','相册冲印  ·  Paper Moon'];
     if(loft&&at(p,loft.ground.x,loft.ground.z,loft.radius))return ['loft','上楼  ·  HALO 03 河景公寓'];
     if(at(p,roof.ground.x,roof.ground.z,roof.radius))return ['aerie','上楼  ·  AERIE 39'];
     if(p.x>96.8&&p.x<100.5&&Math.abs(p.z-54.65)<1.38)return ['transit','乘梯前往站台'];
     if(at(p,9.24,29.26,2.45))return ['music','试听唱片  ·  LOWTIDE'];
     if(at(p,-9.24,38.36,2.45))return ['lens','试换镜片  ·  IRIS'];
     return null
   }
   if(site==='bridge'){
     if(portal(0,false,p))return ['blue','下楼  ·  Downtown 广场'];
     if(portal(1,true,p))return ['gold','上楼  ·  金塔 62 观景厅'];
     return null
   }
   if(site==='forum'){
     const gate=tower.civic.top;
     if(at(p,gate.x,gate.z,gate.radius))return ['local','乘梯到金塔 62 层观景厅'];
     return null
   }
   if(site==='deck'){
     if(portal(1,false,p))return ['gold','下楼  ·  金塔 08 连桥'];
     const i=tower.scopes?.findIndex(q=>at(p,q.x,q.z,q.radius))??-1;
     return i<0?null:['scope','望远镜  ·  '+(i?'东窗':'西窗'),i]
   }
   if(site==='loft'){
     if(at(p,loft.entry.x,loft.entry.z,loft.radius))return ['loft','乘梯返回  ·  Downtown'];
     if(at(p,-132.19,-403.12,1.90))return ['upright','弹琴  ·  河景公寓'];
     if(at(p,-130.74,-435.3,2.04))return ['grand','弹琴  ·  LUMEN'];
     if(p.x< -121.85&&at(p,-122.11,-402.39,1.9))return ['vinyl','播放唱片  ·  RIVER LOFT'];
     return null;
   }
   if(site==='roof')return at(p,roof.entry.x,roof.entry.z,roof.radius)?['aerie','下楼  ·  临河步道']:null;
   const phase=cycle(t),atStop=phase>=27.92&&phase<=31.32;
   if(site==='platform'){
     if(Math.abs(p.x-101.68)<1.44&&p.z<60.71)return ['transit','乘梯下楼'];
     const d=Math.abs(Math.abs(p.x-95)-3.85);
     if(d<1.85){
       if(atStop)return ['board','登上 03 号车厢'];
       if(phase>=22&&phase<27.92)return ['wait','即将到站  ·  '+Math.ceil(27.92-phase)+' 秒'];
       return ['wait','快进至列车进站']
     }
     return null
   }
   if(site==='train'){
     if(atStop)return ['exit','下车  ·  潮汐站'];
     return seat?['seat','起身']:['seat','靠窗坐下']
   }
 }
 function animated(p,type,label,length,pose,after,align=0){
   const start={...p};
   motion={type,label,length:length+align,elapsed:0,after,pose:s=>{
     if(s<align)return between(start,pose(0),ease(s/align));
     return pose(clamp((s-align)/length))
   },yaw:0,tilt:0}
 }
 function elevator(p,kind){
   const high=kind==='aerie',up=site==='ground';
   const view=high?roof.ride:u=>stationLift(u,up);
   const stop=up?(high?'roof':'platform'):'ground';
   const caption=high?'A E R I E   /   39':'T I D A L   /   01';
   animated(p,'lift',caption,high?9.5:7.6,u=>view(up?u:1-u),()=>{
     site=stop;audio.chime(up?4:0);
     say(up?(high?'空中花园　·　沿花径走到前方的观景台':'向右沿站台走　·　找到 03 号车门'):'已到街面')
   },.94);
 }
 function councilRide(p){
   const car=tower.service,up=site==='forum',fov=p.fov||59;
   const call=shared.liftCall={up,index:1,route:'service',u:0};
   audio.chime(2);
   animated(p,'lift',up?'MERIDIAN   /   62':'MERIDIAN   /   60',car.seconds,u=>{
     call.u=u;
     const q=car.ride(u,up);
     q.upright=true;q.fov=blend(fov,q.fov,ease(u/.192));
     return q
   },()=>{
     site=up?'deck':'forum';shared.liftCall=null;audio.chime(4);
     say(up?'62 层　·　从南窗看旧港':'60 层　·　潮议厅正在听取夜班居民意见',3000)
   },.78)
 }
 function alternate(p){
   if(motion)return false;
   const op=operation(p)?.[0];
   if(op==='local'||op==='gold'&&site==='bridge')towerRide(p,1,true);
   else if(op==='gold'&&site==='deck')councilRide(p);
   else return false;
   return true
 }
 function towerRide(p,index,civic=false){
   const up=site===(index?'bridge':'ground'),car=civic?tower.civic:tower.rides[index];
   const level=index?(up?(civic?'forum':'deck'):'bridge'):(up?'bridge':'ground');
   if(!index&&up)localBoarding=tower.stairs.near(p.x,p.z);
   // On foot, meet the car on the landing. In both directions the lift
   // controller and the passenger use the same trimmed timeline.
   const walkIn=!index&&localBoarding;
   const start=walkIn?.29:0;
   const atDoor=walkIn&&up?Math.min(7.54,Math.max(4.88,car.axis.from(p.x,p.z)[1])):5.96;
   const call={up,index,u:up?start:0,route:civic?'civic':null};
   shared.liftCall=call;
   const caption=index?(up?(civic?'MERIDIAN   /   60':'M E R I D I A N   /   62'):'M E R I D I A N   /   08'):
                       (up?'S A P P H I R E   /   08':'D O W N T O W N   /   G');
   const fov=p.fov||57;
   animated(p,'lift',caption,car.seconds*(1-start),elapsed=>{
     const u=(up?start:0)+elapsed*(1-start);
     call.u=u;
     const q=car.ride(u,up),phase=up?u:1-u;
     if(walkIn&&phase<car.board){
       const d=ease((phase-start)/(car.board-start));
       [q.x,q.z]=car.axis.at(0,blend(atDoor,car.center,d));
       q.a=up?car.axis.angle:arc(Math.PI+.108,car.axis.angle+Math.PI,d);
       q.b=up?.026:-.081
     }
     // A shift lens keeps architectural verticals parallel while the
     // camera looks over the river. Ease the lens into the cabin.
     q.fov=blend(fov,q.fov||62,ease(u/.095));q.upright=true;
     return q
   },()=>{
     site=level;shared.liftCall=null;
     say(level==='ground'?(walkIn?'蓝塔门廊　·　直走下台阶回广场':'Downtown　·　已回到广场'):level==='forum'?'金塔 60 层　·　北面长窗可望见母行星':level==='deck'?'金塔 62 层　·　南侧全景窗俯瞰两岸':
       index?'沿桥向南回到蓝塔　·　乘梯返回地面':'沿桥向北走　·　到金色门厅换乘上 62 层',4900)
   },walkIn&&up?.65:.87)
 }
 function order(t){
   if(!diner||t-lastServed<1.65)return;
   meal=diner.serve(t);lastServed=t;
   shared.meal=meal;
   audio.counter('tray');
 }
 function relax(p,kind,t){
   const leave=kind==='rise',club=leave?rest.club:kind==='booth',table=leave?rest.table:kind==='supper';
   const garden=leave?rest.garden:kind==='pond';
   const shore=leave?rest.shore:kind==='teaSeat'?shared.atlasCity.kettle.seat:kind==='shoreSeat'?shoreRest(p):null;
   const point=leave?rest.end:shore?shore:garden?{x:-161.969,z:-501.3,y:5.876,a:-.727,b:.322}:table?diner.seat:club?{x:-11.616,z:17.047,y:1.29,a:2.074,b:.069}:
    {x:benches.find(x=>Math.abs(x-p.x)<1.59),z:3.942,y:1.241,a:.23,b:.168};
   const start={...p},end=leave?rest.from:point;
   if(!leave)rest={club,table,garden,shore,end:point,from:start};
   if(leave&&shore?.tea)shared.atlasCity.kettle.release(t);
   if(table&&!leave)order(t);
   if(club&&!leave&&!audio.on)audio.toggle();
   const corner=shore?{x:point.x+Math.sin(point.yaw)*.813,z:point.z+Math.cos(point.yaw)*.813}:garden?{x:-161.073,z:-501.3,y:6.24}:table?diner.corner:{x:club?-11.527:point.x,z:club?18.91:3.035,y:1.72};
   animated(p,'rest','',table?1.47:1.26,u=>{
    const a=ease(u),v=leave?1-a:a;
    const q=between(start,end,a);
    const home=rest.from;
    for(let c of ['x','z'])q[c]=v<.52?blend(home[c],corner[c],ease(v/.52)):blend(corner[c],point[c],ease((v-.52)/.48));
    q.y=blend(home.y,point.y,ease((v-.44)/.56));
    q.b-=.109*Math.sin(pi*u);
    q.fov=blend(start.fov||57,leave?end.fov||57:shore?point.fov:garden?50:table?point.fov:club?54:57,a);
    q.upright=leave?!!end.upright:!club&&!table;
    return q;
   },()=>{
     if(leave)rest=null;
     else if(shore)say((shore.place||(shore.wing?'星见湖北岸 · 水位刻度':'星见湖'))+'　·　X 换视角　·　E 起身',2870);
     else if(garden)say('金柳池　·　约每 17 秒有一班车经过　　H 收起界面，E 起身',3250);
     else if(table)say('SUNDOG　/　'+meal,2100);
     else say(club?'LUZ   /   Night Window　·　V 声音　E 起身':'临河步道　·　E 起身')
   });
 }
 function board(p,t){
   const s=p.x>95?1:-1,x=95+s*3.85,entry={x,z:60.46,y:14.1,a:pi,b:-.08};
   const angle=s*pi/2;
   animated(p,'board','03   /   进站',1.33,u=>({
    x,y:14.1+.48*ease((u-.304)/.5)+.016*Math.sin(6*pi*u),
    z:blend(entry.z,64,ease(u)),a:arc(pi,angle,ease((u-.665)/.335)),b:-.08+.09*u
   }),()=>{
    railX=95;site='train';queue=false;
    say('环线列车　·　E 靠窗坐下　G 预约下车',3500)
   },.52)
 }
 function sit(p){
   const s=p.x>=railX?1:-1;
   const from={...p,x:p.x-railX},to=seat?
    {x:from.x,y:14.58,z:64,a:s*pi/2,b:0}:
    {x:Math.abs(from.x)<1.49?s*.735:s*2.15,y:14.12,z:65.22,a:s*.53,b:-.053};
   animated(p,'sit','',.88,u=>{
    const a=ease(u),b=ease((u-.25)/.66);
    const q=between(from,to,a);
    q.z=blend(from.z,to.z,seat?ease(u/.58):b);q.y-=.044*Math.sin(u*pi);
    q.x+=railX;return q
   },()=>{seat=!seat});
 }
 function exit(p){
   const s=p.x>95?1:-1,x=95+s*3.85;
   const from={...p},center={...from,z:64,y:14.58,a:-s*pi/2,b:0};
   const door={x,z:64,y:14.58,a:0,b:-.12};
   animated(p,'exit','T I D A L   /   到站',2.43,u=>{
     if(u<.23)return between(from,center,ease(u/.23));
     if(u<.568)return between(center,door,ease((u-.23)/.338));
     const r=(u-.568)/.432;
     return {x,y:14.58-.48*ease((r-.29)/.49),z:64-3.84*ease(r),a:-1.5*ease((r-.69)/.31),b:-.12+.12*r}
   },()=>{
    site='platform';seat=queue=false;shade=0;
    say('已下车　·　沿站台直走，左转乘梯回街面')
   })
 }
 // Join a running car from the reel at a position expressed relative
 // to the carriage. Continue in world time while easing out of the lens.
 function joinCross(p,ride,at=0){
   const view=cabin(ride,{...p},at);
   animated(p,'cross',ride.label,view.remaining,view.pose,()=>{
     if(at)p.upright=true;
     audio.chime(5);say('11 号线到站　·　'+(ride.end< -150?'AMBER　从西阶下到唱片铺':'HALO　从东阶下到东廊'))
   });
   motion.cabin=view;
 }
 function switchWindow(){
   const m=motion;
   if(!m?.cabin?.switch())return false;
   m.home={a:m.yaw,b:m.tilt,at:m.elapsed};
   return true
 }
 function upToRoof(p,f){
    const up=site==='ground';
    const approach=up?f.door:{...f.landing,a:f.a};
    const end=up?f.landing:{...f.door,a:f.a+pi};
    const step=(q,d)=>({...q,x:q.x-Math.sin(f.a)*d,z:q.z-Math.cos(f.a)*d});
    const near=step(approach,up?.813:.347),out=step(end,up?.391:.763);
    audio.chime(up?1:0);
    animated(p,'stairs',f.b.id+'　/　'+(up?f.title:'街面'),1.651,u=>{
       shade=Math.min(ease((u-.049)/.252),ease((.934-u)/.28));
       return u<.5?between(approach,near,ease(u/.446)):between(out,end,ease((u-.519)/.481))
    },()=>{
       site=up?f.level:'ground';
       say(up?(f.west?'晾晒台　·　右手边的铜阀接着公园的雨篷':'屋顶苗圃　·　铜阀开了，两岸一起浇水'):'回到'+(f.west?'公用洗衣间':'插枝房')+'外的骑楼',3516)
    },.42)
 }
 function diningView(p,action){
   if(motion||site!=='ground')return;
   const exit=action==='innRise',read=action==='flip';
   if(read){shared.aurora.flip();audio.riverside?.('card')}
   if(!rest?.inn){
     const views=action==='innPost'?postSeats():action==='innTea'?porchViews(p):supperViews(p);
     if(!views.length)return;
     rest={inn:true,from:{...p},views,view:Math.max(0,views.findIndex(v=>v[0]===action))}
   }else if(!exit&&!read)rest.view=(rest.view+1)%rest.views.length;
   const {from,views,view}=rest,target=exit?from:views[view][0]==='innPrint'&&shared.aurora.reverse?writingView:views[view][2],start={...p};
   rest.end=target;
   const duration=exit?.73:action==='innSeat'?1.04:read?.98:.91;
   animated(p,'rest','',duration,u=>{
     const f=ease(u),q=between(start,target,f);
     const crest=4*f*(1-f);
     q.fov=blend(start.fov||57,target.fov||57,f);
     q.upright=f<.46?!!start.upright:!!target.upright;
     q.y+=crest*(read?.085:action==='innSeat'?.024:.156);
     if(read){
        const lift=Math.sin(Math.PI*f);
        q.a+=.014*lift;q.b+=.037*lift;q.fov+=4.75*lift
     }
     return q
   },()=>{
     if(exit)rest=null;
     else if(views[0][0]==='innTea'){
       const read=views[view][0]==='innBook';
       say(read?'K 往后翻　·　J 往前翻':view===0&&views[1][0]==='innBook'?'X 读一读前几桌留下的字':views[view][1],read?1740:2125)
     }
     else if(views[0][0]==='innPost')say(view===0?'北埠　·　坐看河邮车':views[view][1],1670);
     else if(view===2)say(shared.aurora.clockText(clock),3000);
     else if(view===1)say(shared.aurora.reverse&&innerWidth<900?'「外婆，你叫了一辈子的新港，从我记事起，就叫旧港了。我明早去星港。今晚，还是老地方。」':read?'':'K 翻过明信片',shared.aurora.reverse?6100:1900);
     else if(view===3)say('找一找 Afterglow 灯牌下的铁栏。',2850);
     else if(view===0)say('G 开关灯　·　X 看桌上的明信片　·　E 起身',3000)
   })
 }
 function use(p,t,lens,fromDesk=false,arc=false){
   const op=operation(p,t);
   let id=op?.[0],phase=cycle(t);
   if(id?.startsWith('inn')){diningView(p,id);return t}
   if(id==='houseStairs'){upToRoof(p,op[2]);return t}
   if(id==='rainRoof'){
      const f=op[2];
      if(f.closing(t)){say('等最后几滴落完',1377);return t}
      const off=f.run(t);
      audio.chime(off?1:3);
      say(off?'回水阀已关　·　等最后几滴落完':f.west?'听，篷上的雨声。水还要过湖去浇菜。':'西岸的雨篷先张开。再等一会儿，水就来了。',3615);
      return t
   }
   if(id?.startsWith('ferry'))return ferry.use(p,t,say);
   if(fromDesk&&(id==='lineTable'||id==='lineReceipt'))id='starmere';
   if(id==='starmere'){
     const shift=shared.atlasCity.shift,ride=shift.board(p.z< -740);
     const end=ride.fromNorth?'金塔南站':'北缝总站';
     const inRide=ride.fromNorth?'北缝　→　金塔':'金塔　→　北缝';
     audio.chime(2);
     animated(p,'twelve','12　/　'+inRide+'　·　拖动环视',ride.length,f=>{
       shift.restore(ride.initial+f*ride.length);
       return ride.pose(f)
     },()=>{
       audio.chime(4);
       say('12 号线　·　'+end+'　/　'+(ride.fromNorth?'转身看接收台，沿南坡可回金塔':'东侧书桌是试排台'),3380)
     },.521);
     return t
   }
   if(id==='zenith'){
     const up=site==='deck',car=shared.atlasCity.summit.call(up);
     audio.chime(4);
     animated(p,'lift','Z E N I T H    /    '+(up?'80':'62'),car.length,car.pose,()=>{
       car.finish();site=up?'crown':'deck';audio.chime(up?5:3);
       say(up?'塔冠天台　·　最高层　312.8 米':'62 层北廊　·　北行去环廊，南行回观景厅',3421)
     },.68);
     return t
   }
   if(id==='northLift'){
     const target=arc?(site==='arcWorks'?'deck':'arcWorks'):site==='ground'?'deck':'ground';
     const lift=shared.atlasCity.lift.call(site,target);
     const deck=target==='deck',bay=target==='arcWorks';
     audio.chime(1);
     animated(p,'lift','M E R I D I A N　/　'+(deck?'62　N':bay?'04　ARC WORKS':'01　ISLAND'),lift.length,lift.pose,()=>{
       lift.finish();site=target;audio.chime(deck?4:bay?3:1);
       say(deck?'62 层北窗挑台　·　左前方有一枚带缺口的铜片':bay?'04 双环机廊　·　左侧是配重井，右侧能看见湖':'金塔环岛　·　北桥去公园，东桥往十二号线',2840)
     },.79);return t
   }
   if(id==='cross'){
     const ride=railRide({...p},t);
     audio.chime(2);
     joinCross(p,ride);
     return t+ride.seek
   }
   if(id==='pass'){
     const message=gate.passes.issue(t);
     audio.chime(3);say(message+(gate.passes.status(t).durable?'':'　·　仅本次有效'),4360);
   }
   if(id==='launch'){
     audio.chime(4);
     const target=gate.passes.start(p,t);
     say('跑道 18　/　'+gate.passes.status(target).flight.name+'　·　E 或移动结束跟拍',2860);
     return target
   }
   if(id==='release')gate.passes.stop(p);
   if(id==='terminal'){
     const up=site==='ground';
     animated(p,'lift','N A D I R   /   '+(up?'02':'G'),6.4,u=>gate.ride(u,up),()=>{
       site=up?'terminal':'ground';gate.reset(site);
       audio.chime(up?4:0);
       say(up?'沿行星仪两旁去南窗　·　两侧楼梯通向看台':'已到街面　·　前方是浮空车起降坪',4200)
     },.72);
   }
   if(id==='local')councilRide(p);
   if(id==='blue'||id==='gold')towerRide(p,id==='blue'?0:1);
   if(id==='loft'){
     const up=site==='ground';
     animated(p,'lift','H A L O   /   03',7.7,u=>loft.ride(u,up),()=>{
       site=up?'loft':'ground';audio.chime(up?4:0);
       say(up?'直走到河景公寓　·　向右过玻璃桥去 ZENITH':'已到 Downtown 街面',4700);
     },.86);
   }
   if(id==='aerie'||id==='transit')elevator(p,id);
   if(id==='teaSeat'||id==='shoreSeat'||id==='pond'||id==='rise'||id==='booth'||id==='quay'||id==='supper')relax(p,id,t);
   if(id==='chime'){
     const epoch=model.scene.userData.epoch;
     if(epoch?.near(p)&&!epoch.running(t)){
       epoch.start(t);audio.windClock(t,epoch.hitTimes);
       say('EPOCH　·　行星钟开始报时',1900)
     }
   }
   if(id==='coffee'){
     const id=((model.scene.userData.drink??-1)+1)%3;model.scene.userData.drink=id;
     const name=model.cafe.serve(id);audio.counter('cup');say('NACRE   /   '+name+'　·　热饮已放到柜台')
   }
   if(id==='vinyl')say('RIVER LOFT   /   '+audio.record(true));
   if(id==='music')say('LOWTIDE   /   '+audio.record());
   if(id==='lens')lens();
   if(id==='wait'){
     const skip=phase>=22&&phase<27.92?27.98-phase:(22.48-phase+47.5)%47.5;
     if(skip>.01)return t+skip
   }
   if(id==='board'){board(p,t);t-=Math.max(0,phase-30.28)}
   if(id==='seat')sit(p);
   if(id==='exit'){
     t-=Math.max(0,phase-29.75);
     exit(p)
   }
   return t;
 }
 function request(){
   if(ferry?.active)return ferry.request(say);
   if(rest?.table&&!motion){
     if(clock-lastServed>=1.65){order(clock);say('SUNDOG　/　'+meal,2100)}
     return
   }
   if(site!=='train')return;
   queue=!queue;say(queue?'到站后自动下车　·　再按 G 取消':'将继续乘车')
 }
 function update(dt,t,p){
   if(ferry?.active)return clock=ferry.update(dt,t,p,say);
   shade=0;
   if(!motion&&(site==='terminal'||site==='gallery')){
     site=gate.next(site,p.x,p.z);
     if(gate.passes.watching)gate.passes.update(t,p,say,audio);
   }
   if(site==='train'){
     let x=trainTime(t).x;
     if(x>=165){
      // Both endpoints are deep inside the two covered rail tunnels.
      // Remap the whole scene clock during darkness, never just the car.
      t+=47.5+26.5-(x*-1+165+260)/17.28-2.7-cycle(t);
      x=trainTime(t).x;
     }
     shade=ease((Math.abs(x)-155)/9);
     p.x+=x-railX;railX=x;
     if(queue&&!motion&&cycle(t)>=27.92&&cycle(t)<29.69)exit(p)
   }
   if(motion){
     const m=motion;
     if(m.last&&(m.type==='lift'||m.type==='cross'||m.type==='twelve')){
       if(m.cabin&&m.last.fov)m.cabin.zoom(p.fov-m.last.fov);
       if(m.home){
         const delta=ease((m.elapsed+dt-m.home.at)/1.04)-ease((m.elapsed-m.home.at)/1.04);
         m.yaw-=m.home.a*delta;m.tilt-=m.home.b*delta;
         if(m.elapsed+dt>=m.home.at+1.04)m.home=null
       }
       m.yaw+=p.a-m.last.a;
       m.tilt=Math.max(-1.22,Math.min(1.22,m.tilt+p.b-m.last.b));
     }
     m.elapsed=Math.min(m.length,m.elapsed+dt);
     const q=m.pose(m.elapsed);
     q.a+=m.yaw;q.b=Math.max(-1.49,Math.min(1.49,q.b+m.tilt));
     Object.assign(p,q);m.last=q;
     if(m.elapsed>=m.length){motion=null;m.after()}
   }
   clock=t;return t
 }
 return {reset,allowed,height,operation,alternate,request,update,use,joinCross,switchWindow,
   turnCard(p){if(rest?.inn&&!motion&&rest.view===1)diningView(p,'flip')},
   nextDining(p){if(rest?.inn&&!motion)diningView(p,'next')},
   get dining(){return rest?.inn?rest.views[rest.view][0]:''},
   get nextInn(){return rest?.inn?rest.views[(rest.view+1)%rest.views.length][0]:''},
   get cabin(){return motion?.cabin},
   skip:t=>ferry?.active?ferry.skip(t,say):t,
   get sailing(){return !!ferry?.active},
   get level(){return place()},get base(){return ferry?.active?'ferry':site},get locked(){return ferry?.active?ferry.locked:!!motion||seat||!!rest},get lakeside(){return !motion&&rest?.shore||null},get rest(){return rest?(rest.inn?'aurora':rest.shore?'shore':rest.garden?'pond':rest.table?'supper':rest.club?'moth':'quay'):''},
   get dish(){return meal},
   get riding(){return site==='train'},get dim(){return ferry?.active?ferry.dim:shade},
   get motion(){return ferry?.motion||motion?.type||''},get caption(){return ferry?.caption||motion?.label||''},
   get queue(){return ferry?.active?ferry.queue:queue},get seat(){return ferry?.active?ferry.seat:seat},get x(){return railX}};
}
