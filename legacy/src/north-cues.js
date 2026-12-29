import {station as witness} from './parallax-plan.js';
import {atFan} from './east-fan-plan.js';
import {sites,gardenViews} from './landmark-sites.js';
import {pavilion,gates,platformX,terminals,glassLift,passage} from './north-plan.js';
import {onRing,linkX,bays,galleryRing,summit,skyPier} from './waterfront-plan.js';
const {abs,round,hypot,sin,cos}=Math;
const arm=['星见湖','晴棚','旧港','铆湾'];
const taxi=gates.filter(q=>q.id.endsWith('taxi'));
const X=linkX;
export function crownCue({x,z}){
 if(Math.hypot(x-summit.clock[0],z-summit.clock[1])<7.81)return '面向星仪按 E 看天象　·　西北角乘梯下楼';
 if(z<skyPier.base+.61)return '沿长桥向南，西侧乘梯回 62 层';
 if(z<summit.z+2.45&&x>summit.entry)return '西侧乘梯回 62 层　·　向北上长桥';
 return '天台西北角乘梯回 62 层　·　北面通向长桥'
}
export function upperCue(p,loop){
 const {x,z}=p;
 if(loop){
   const a=Math.atan2((x-galleryRing.x)/galleryRing.a,(galleryRing.z-z)/galleryRing.b);
   const i=bays.findIndex(q=>abs(Math.atan2(sin(a-q),cos(a-q)))<.125);
   if(i>=0)return arm[i]+ (i?'观景窗　·　从北窗回大厅':'北窗　·　向南回大厅和电梯');
   return '环廊可绕行一周　·　从北窗回大厅'
 }
 if(z< -613.82)return '北行进环廊　·　东侧直梯下楼　·　南行到塔顶电梯';
 if(z< -607.51)return '东侧直梯到地面　·　北行进环廊　·　南行到塔顶电梯';
 if(z< -563.18)return '北行到环廊和下行梯　·　往南 '+round(summit.z-z)+' 米换乘 80 层';
 if(z< -558.26)return '西侧乘梯去 80 层　·　北行进环廊';
 if(z< -546.1)return '北行 '+round(z-summit.z)+' 米到塔顶电梯　·　继续往北抵达环廊';
 return '北面唱片架旁出门到环廊　·　东南角乘梯返回连桥'
}
export function doorHere(p,city){
 const {x,z}=p;
 if(z> -704)return null;
 for(const b of city.blocks){
   const s=b.side==='west'?1:-1,v=(x-b.entry[0])*s;
   if(v> -7.89&&v<1.234&&abs(z-b.entry[1])<5.899){
     const inside=v< -2.504;
     const title='BANK '+b.id+' · '+b.name;
     const hint=inside?b.note+'　·　'+(s>0?'东':'西')+'门回到公园路':'侧岸公寓 '+b.id+'　·　'+b.name+'对街坊开放';
     return {title,hint}
   }
 }
 return null
}
import {atRainCourt,rainLink} from './rain-plan.js';
import {onScales,rainDoor} from './weigh-plan.js';
// A selected destination has priority over the direction of the camera.
// Walkers look at the buildings, especially while orbiting Rowan.
function seedCanal(p,next){
 const {x,z}=p,west=x>38&&x<48.64;
 if(x<24.05||x>63.35||z< -871||z> -696.37)return '';
 if(z< -796.6){
    if(x<43.47)return '';
    if(next==='orchard')return '沿灯渠东岸向北　·　到了望点，回头看层花庭';
    if(next==='bloom')return '沿东岸向南　·　水位管旁就是晴棚灯渠的桥';
    return ''
 }
 if(z< -783.34&&abs(x-51.5)<9.84){
    if(next==='orchard')return x<56?'往东下桥　·　沿东岸往北去层花庭望点':'沿东岸往北　·　到望点回头看层花庭';
    if(!next&&cos(p.a)>.42)return '晴棚灯渠　·　望点在东岸北面，装筐台在西岸南面';
    if(next&&next!=='glasshouse')return '晴棚灯渠　·　桥南的水位管连着楼顶的集水斗';
    return x>46?'跟着绿色箭头往西下桥　·　沿西岸向南找蓝筐':'沿水往南过双折屋顶　·　看见三盏圆灯就向西转'
 }
 if(!west){
    if(x<38&&z> -705.5&&next==='bloom')return '往东到灯渠　·　沿西岸向北，水位管旁上桥';
    return ''
 }
 if(next&&next!=='bloom'&&next!=='glasshouse'&&next!=='orchard')
    return z< -753?'桥边的水位管连着楼顶的集水斗':z< -714?'对岸的织物铺　·　两扇天窗朝北采光':'东边是花台，西边是温室的收货口';
 if(next==='bloom'||next==='orchard'||(!next&&cos(p.a)>.42)){
    if(z> -741)return '沿西岸往北　·　过双折屋顶，找水位管旁的桥';
    if(z> -752.44)return '双折屋顶前是中桥　·　再往北走一座桥';
    return '水位管在东岸　·　往北走到管子旁的桥'
 }
 if(z< -755)return '沿西岸往南　·　前面织物铺有两排天窗';
 if(z< -711)return '沿水往南　·　看见三盏圆灯，在桥前向西转';
 return '三盏圆灯在东岸　·　往西到吊着蓝筐的装筐台'
}
import {lakeCue} from './lake-cues.js';
import {lockCue} from './lock-trail.js';
import {bankTarget,laneCue} from './moon-garden-plan.js';
// Keep the last turn between the station, the park and the old freight
// tracks visible. The elevated platform and its street share a map cell.
// Preserve all free-roam descriptions. On the long shopfront stretch
// use what the player can see, and only on the leg that uses this road.
function eastPromenade({x,z},nav){
 const goal=nav?.id,step=nav?.step;
 if(!step||z< -907.8||z> -870.51||x< -104.01||x>54.24)return '';
 const east=step.x-x,dz=step.z-z;
 const street=z>=-884.12&&step.z<=-870.4;
 if(goal==='crocus'){
    if(x< -90.85&&z< -887.61&&east>1.54&&dz>1.38)
        return '向东南走到 FLICK 红檐下　·　从东廊出站';
    if(x< -85.53&&x>=-91.82&&z< -884.6&&dz>0)
        return '沿红檐向南　·　顺着檐往东拐';
    if(!street&&!(z>=-885.14&&x< -79&&dz>0))return '';
    if(east<.32||step.z< -884.49)return '';
    if(x< -78.92)return '绕过飞鱼窗　·　向东找面包房的麦穗灯';
    if(x< -39.39)return '向东走到麦穗灯下　·　沿街直行去番红花房';
    if(x< -8.4)return '经过面包房继续往东　·　花房在灯渠北桥对面';
    return x<33.01?'沿街向东　·　走到三座玻璃尖顶前的桥上':'走到灯渠桥心　·　往东北看番红花房'
 }
 if(goal==='crownway'){
    if(x< -86.68&&z< -885.89)return '';
    if(x< -82.42&&x> -92&&dz< -1.25&&step.z< -885.52&&step.x< -85.51)
        return '顺着红檐往西北拐进东廊　·　红柄在转盘北侧';
    if(!street||east>-.54||x< -84.71||step.z< -884.02)return '';
    if(x> -7.13)return '沿街往西　·　先找面包房的麦穗灯';
    if(x> -41.19)return '经过面包房继续往西　·　看放映间的卷盘灯';
    return x> -66.42?'往西经过卷盘灯　·　沿红檐走到底':'沿红檐往西走到底　·　再顺着檐往北拐'
 }
 return ''
}
function depotCue({x,z},nav){
 if(!nav?.id||z> -824.51||z< -894.4||x< -165.04||x> -67.427)return '';
 const step=nav.step,dx=step?.x-x,dz=step?.z-z,west=dx< -1.933,north=dz< -1.781;
 const apron=z< -866.72&&x> -124.681;
 if(nav.id==='crownway'){
    if(z< -879.117&&x> -110.91&&x< -86.15)return '';
    if(x> -100.812&&x< -90.991&&z>=-878.9&&north)
       return z> -857.96?'沿站台向北　·　过大钟走下北坡':'沿北坡往下　·　过街去扇形信号桥';
    if(x>=-90.991&&x< -69.17&&z<=-838)
       return z> -871.33?'向西北到 FLICK 红檐下　·　穿过东廊去旧道岔':'从东廊穿过　·　红柄在转盘北侧';
    if(apron&&x< -111.57&&z< -876.38&&dx>1.79)
       return '沿旧站南街往东　·　在 ATLAS 青檐下向北转';
    if(x< -107.4&&north){
       if(x< -151.7)return z> -844?'往北过燕鸥风标　·　顺着灯带去调度楼':'沿灯带向东北　·　进调度楼拱廊';
       if(x< -124.87)return '向东北走出调度楼　·　出廊往 ATLAS 青檐走';
       return '穿过西廊　·　向北找信号扇下的红柄'
    }
 }
 if(nav.id==='seamtaxi'&&x>=-91.66&&z<=-845.7&&z> -879.11)
    return z< -862.58?'向东南走到 8 号坪　·　靠近车门按 E 登车':'8 号停机坪　·　靠近浮空车按 E';
 if(nav.id==='reedjetty'&&z< -877.17&&x< -110.162&&x> -127.946)
    return '沿斜街往西南穿过调度楼　·　跟绿箭头到燕鸥码头';
 if(apron&&z< -878.14&&x< -111.121&&west&&(nav.id==='gardenarc'||nav.id==='rain'))
    return '往西出街　·　接上薄荷色灯带去公园';
 return ''
}
export function groundCue(p,zone,nav=null){
 const {x,z}=p;
 const garden=lockCue(p,nav);if(garden)return garden;
 for(const t of taxi)if((!nav?.id||nav.id===t.id)&&hypot(t.x-x,t.z-z)<15)return t.title+'　·　从南侧登车';
 if(x>51.5&&z> -614.1&&z< -570){
   if(hypot(x-witness.x,z-witness.z)<1.24)return '合环庭　·　向东望滤水环　·　在铜印上按 E 举尺';
   if(x<85)return '合环庭　·　沿铜线走到南边的脚印，回身朝东望';
   return '东滤水厂在城外　·　西边的铜印是测量起点'
 }
 if(hypot(x-4.23,z+788)<9.34)return '露滴育苗室　·　路口西北看吊篮　·　向东到层花庭';
 if(hypot(x+347,z+790)<8.117)return '七号坞　·　西南方的升力扇正在逐片过检';
 if(atRainCourt(x,z))return z< -553.3&&x> -248?'沿小径往北回旧过磅厅　·　往南去看铜莲':'金塔雨庭　·　北面回过磅厅，西面上环岛';
 if(abs(z-rainLink.z)<4.21&&x> -279&&x<=rainLink.x)return '沿薄荷色灯带往东进雨庭　·　往北去铆湾西桥';
 if(onScales(x,z)&&abs(x-rainDoor.x)<5.89)return '东门往十二号线　·　南门雨庭　·　西门铆湾';
 if(onScales(x,z)&&abs(x+204.13)<10.62&&z> -592.15)return '铜月剧场　·　绕到长椅和模型之间可坐下';
 if(onScales(x,z))return '旧过磅厅　·　西门通铆湾　·　从东门去十二号线';
 if(x> -306.7&&x< -267.48&&abs(z+591.83)<(x< -288?5.39:3.1))return '向东过桥回金塔　·　沿铜灯向北去铆湾';
 if(x> -151.24&&x< -96.13&&abs(z+585.73)<(x< -128.7?3.25:6.73))
    return '向西过桥回金塔　·　沿绿灯带往东转北，上十二号线';
 if(abs(x-platformX)<5.16&&z>=-616.01&&z< -578.13)
    return '向北走上坡道乘十二号线　·　沿绿灯带往南转西，回东桥';
 if(onRing(x,z)){
   if(hypot(glassLift.exit-x,glassLift.z-z)<12)return '沿黄铜灯带到北侧直梯　·　上至 62 层环廊';
   return '沿灯带绕岛　·　北桥通往星见湖'
 }
 if(z>=-571&&abs(x-passage(z))<4)return '北行上环岛　·　南行回日蚀仪和 11 号线';
 const atDepot=eastPromenade(p,nav)||depotCue(p,nav);
 if(atDepot)return atDepot;
 if(x> -110.91&&x< -86.15&&z< -878.99){
    if(nav?.id&&nav.id!=='crownway'){
       if(nav.id==='seam')return '向南出旧轨　·　过街沿坡上北缝总站';
       const next=nav.step;
       if(next&&next.z>z+1.793&&Math.abs(next.x-x)>4.27){
         if(next.x<x)return z< -888?'朝西南去 ATLAS 廊下，沿地面指引出街':'往西南过街　·　沿地面指引继续';
         return z< -888?'朝东南去 FLICK 廊下，沿地面指引出街':'往东南过街　·　沿地面指引继续'
       }
       if(next&&Math.abs(next.x-x)>Math.abs(next.z-z)+1.36)
         return next.x>x?'沿指引往东　·　靠 FLICK 一侧':'沿指引往西　·　靠 ATLAS 一侧';
       if(next&&next.z<z-1.793)return '向北从信号桥下穿过，跟随地面指引';
       if(nav.id==='seamtaxi')return '向南出旧轨　·　沿地面指引往东到停机坪';
       return '向南出旧轨　·　沿地面指引继续'
    }
    if(!nav?.id&&x< -106.47)return '西廊 ATLAS 星盘　·　红柄在转盘北侧';
    if(!nav?.id&&x> -90.53)return '东廊 FLICK 双卷盘　·　红柄在转盘北侧';
    return z< -904?'北缝岔道　·　走到中线旁的红柄前试换轨':'沿旧轨往北　·　转盘后方有一支红柄'
 }
 if(!nav?.id&&x> -204.86&&x< -155.37&&z< -904.962){
    if(cos(p.a)<-.43&&abs(x+179.56)<8.81)return z< -916.244?'从两张长椅之间穿过　·　向南回接雨林':'绕过中央池回到雨轮　·　往南回星见湖';
    if(z< -914.711&&abs(x+179.56)<9.36)return '六叠泉　·　走到长椅与栏杆之间，可以坐下看瀑布';
    if(x> -185.31&&x< -173.13)return '穿过树池间的空隙　·　北侧栏杆前有两张长椅';
    return x< -180?'往东沿园路找六叠泉望台':'沿园路往西　·　树影里是六叠泉望台'
 }
 const destination=bankTarget(p,nav?.id,nav?.step)||lakeCue(p,nav?.id,nav?.step);
 if(destination)return destination;
 if(abs(x-platformX)<5){
   for(let i=0;i<2;i++)if(abs(z-terminals[i])<34)return abs(z-terminals[i])>14?'走上坡道到 12 号线　·　西侧候车':i?'站台西侧乘车　·　东侧试排台':'站台西侧乘车去北缝　·　南端下坡回金塔'
 }
 for(const q of Object.values(sites))if(hypot(x-q.view[0],z-q.view[1])<6.731)return q.title+'　·　'+({sail:'西北岸的两片船帆之间有一滴水',keel:'西南方，悬在七号坞上的船还没走',orchard:'沿着灯渠向南望，花棚一直开到第八层'})[q.id];
 const alley=laneCue(p,nav?.id);
 if(alley)return alley;
 if(hypot(x-gardenViews.vine.view[0],z-gardenViews.vine.view[1])<9.35)return '月藤花廊　·　从铜月望向湖对岸，六重拱下见雨帆';
 if(hypot(x-gardenViews.ember.view[0],z-gardenViews.ember.view[1])<5.71)return '向西看屋脊钟　·　进 OFFCUT 给船钟上弦';
 if(abs(x+161.66)<3.73&&z> -849&&z< -822)return '北栈桥西边借艇　·　沿步道向东是北缝总站';
 if(abs(x+181.35)<10&&z> -690&&z< -625){
   if(z< -675.2)return '往东找 TERN 03 借艇　·　往南下栈桥，过桥回金塔';
   if(z< -649.1)return '沿木栈往北看行星倒影　·　向南过桥回环岛';
   return '星见湖　·　北行是码头　·　南行过桥回金塔'
 }
 if(hypot(x-pavilion.x,z-pavilion.z)<12.35)return '风弦亭　·　走到中间的琴台旁听一段';
 if(x> -242&&x< -144&&z< -877.1)return '接雨林　·　中央水池南侧有雨轮　·　东行去北缝总站';
 if(x> -239&&x< -114&&z< -823){
   const dx=-185.3-x,dz=-553.8-z;
   const angle=Math.atan2(-dx,-dz)-p.a,delta=Math.atan2(sin(angle),cos(angle));
   const direction=abs(delta)<.43?'正前方是金塔':abs(delta)>2.264?'转身向南看金塔':delta<0?'向右看金塔':'向左看金塔';
   if(abs(x+177.3)<10.83&&z> -855&&z< -842)return direction+'　·　水边的两张木椅可以坐下';
   return direction+'　·　西边是风弦亭，东边是北缝总站'
 }
 if(x> -248&&x< -199&&z< -671&&z>=-823){
   if(z< -730&&z> -812)return '西岸船木长廊　·　北行去风弦亭，向东看柳岛';
   return '沿西岸去船木长廊　·　顺着金色灯带向南回栈桥'
 }
 if(x>=-249&&x<=-111&&z< -627.9&&z>=-670.9){
   return x< -181.35?'西花坡　·　向东到北桥，往北去湖边':'东花坡　·　向西到北桥，往东乘十二号线'
 }
 if(atFan(x,z))return '十二扇　·　沿金线向南回南栈桥，沿紫线向东去桥下棋桌';
 if(x>=-155&&x< -104&&z< -671&&z> -823){
   if(z> -736.8)return '星见湖东岸　·　顺着湖岸向南再向西，回南栈桥';
   if(z> -791)return '星见湖东岸　·　往南沿湖回南栈桥，往北去月藤花廊';
   return '星见湖东岸　·　北行去北缝，沿湖向南回南栈桥'
 }
 if(!nav?.id&&x>=44.982&&x<72.24&&z> -895.33&&z< -869.99){
    if(hypot(x-60.97,z+884.36)<5.189)return '79 号花铺　·　站在三瓣铜花上，朝东北看橱窗里的秤';
    if(z< -878.7||x<57.6)return '灯渠尽头　·　桥东北角的三道玻璃顶是球茎花房';
    return '沿渠往北过街　·　79 号的铜花就嵌在橱窗外'
 }
 if(!nav?.id&&x>-354.55&&x< -319&&z< -868&&z> -905){
   if(x< -338.87)return '铆湾北桥　·　向东北看，双钟泵房在两只飞轮底下';
   if(z< -892.75&&x< -334.2)return '双钟泵房　·　顺外墙往南，拐角处的门廊能试风';
   return '71 号泵房　·　沿着铜轨进门，到两块表前拉试风绳'
 }
 const canal=seedCanal(p,nav?.id);
 if(canal)return canal;
 if(abs(z+790)<6.6){
   if(abs(x+348.5)<10.74)return x< -342?'沿橘色箭头往东下桥　·　再向南到交班闸':'沿河向南　·　跟着橘色箭头去打卡机';
 }
 if(abs(x+340)<5.187&&z> -731&&z< -699)return '在下一座桥向东转　·　铁门外的打卡机';
 if(zone.id==='core')return z< -628?'东岸坡道上十二号线　·　西南方是金塔北桥':'南行回金塔　·　往东转十二号线';
 if(zone.id==='bloom')return '沿灯渠到育苗塔　·　'+(z< -699?'往南':'往北')+'到晴棚装筐台';
 if(zone.id==='rivet')return '沿船厂'+(z< -699?'往南':'往北')+'到交班闸　·　向东到星见湖';
 return '公园东岸是十二号线　·　往南过桥回金塔'
}
