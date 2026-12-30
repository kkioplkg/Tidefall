// A hint for the place where the guide was opened. No extra pins, quests
// or persistence. Use the same place name as the HUD and walk bookmarks.
import {neighbourhood} from './walk.js';
import {stamp} from './weather.js';

const localWalk={
 '旧港桥':'向东过桥就是柳岸公寓。沿右岸北行，经过旧书店和钟园，河湾后面就是金塔。',
 '柳岸':'找写着 WILLOW 27 的拱门。沿楼梯上去，LINN 牌子旁边就是你的蓝门。',
 '柳岸公寓':'窗边可以看河。去起居室翻翻便条，或把借来的《河上来信》放上书架。',
 '旧岸长街':'沿着街边橱窗散步。清早有面包和果挞，夜里还留着一盏看店的小灯。',
 '镜湖':'南岸的香蒲间有一只蓝蜻蜓。下过雨，沿水边走到船屋，看看长廊里有谁在等天晴。',
 '镜湖 · 船木长廊':'从长廊走到栈台尽头可以借艇。天好时，傍晚还能看见金塔的灯映进湖里。',
 '金塔 · 环景厅':'沿窗边绕一圈，认出走过的街区。星仪旁有另一部电梯，通往楼顶露天星台。',
 '金塔 · 露天星台':'走近黄铜望远镜按 E。按 Z 切换天体，拖动转向，滚轮或双指缩放。',
 '金塔 · 滨河门厅':'观光梯通往 148 层的环景厅。在南窗找旧港桥，向北看是城外的草原。',
 '金塔前庭':'从南门进，观光梯在门厅尽头。要是还想在街上走一会儿，可以先去东廊。',
 '河口草甸':'从坡顶迎着水面走，脚下的草会渐渐变成细沙。两张长椅，一张朝向浅滩，一张朝向金塔。',
 '西岬航标':'绕到灯塔东侧，那里有一张面朝群岛的长椅。等一等，看看远处海面的颜色怎样变。',
 '晴棚农场':'路边的歪梨摊可以自取。再往前，过了白杨树往右拐就是一号玻璃棚。'
};
function nearby(who,t,name,q){
 const m=t%1440;
 if(who.mode==='air')return who.cruise?'按 J 暂停或继续飞览，按 E 接管。想回到出发处，按 F。':'在开阔处按 E 落地，或按 F 回到起飞处。落地后可以导出书签。';
 if(who.mode==='rowing')return '用 W 和 S 划桨，A 和 D 转向。按 V 换到船头，按 E 可以沿原路返回。';
 if(who.mode==='water')return '渡船往返于柳岸与新城。按 E 可以直接靠岸，回到岸上再打开书签。';
 if(who.mode==='lift'||who.mode==='transfer')return '先在窗边看看城市。到站后，再沿着窗边慢慢走。';
 if(who.p.place==='books')return who.kept.borrowed?'《河上来信》在你这里。按 2 回柳岸公寓，在起居室左墙的书架旁按 E。':m>=600&&m<1320?'矮桌上有一本《河上来信》。按 E 借回家，或在亮着绿灯的窗边坐一坐。':'借书时间是 10:00 到 22:00。门外的绿箱子随时收还书，窗边留着一盏灯。';
 if(name==='镜湖'){
    if(m<340||m>=1160)return '沿南岸走一段，隔着湖面，能看见对岸金塔区的窗灯。';
    if(q.rain>=.04)return '蜻蜓躲起来了。沿湖去西南边的船屋，木长廊下能避雨，也能看见对岸的金塔。';
    if(m<481||m>=1104)return '沿湖往西南走，船屋的长廊里摆着几条小艇。到白天再来南岸找蓝蜻蜓。'
 }
 if(who.p.place==='stairs')return localWalk['柳岸'];
 return localWalk[name]||'按 1 去旧港桥，从栏杆前出发。按 2 回到你的柳岸公寓，按 4 去金塔环景厅。'
}
export function guideHere(who,t,q){
 const [name,district]=neighbourhood(who.p);
 const label={air:'FLIGHT',rowing:'MINNOW   /   01',lift:'MERIDIAN',transfer:'MERIDIAN',water:'FERRY'};
 document.getElementById('guideWhere').textContent=(label[who.mode]||district)+'　·　'+stamp(t);
 document.getElementById('nearby').textContent=nearby(who,t,name,q)
}
