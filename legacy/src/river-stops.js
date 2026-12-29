import {onPorch} from './aurora-porch-plan.js';
import {postalSpot} from './quay-mail-plan.js';
import {doorway,tableView} from './aurora-plan.js';
import {gate} from './landing-walk-plan.js';

// A single set of landings for M, Q and local links. The middle lookout follows
// the walkable deck if the packet channel or the shore ever moves again.
export function riverStops(model){
 const at=model.scene.userData.landingWalk.at(156);
 const stop=(id,label,title,p,fov,story,hue='#ffcb91')=>({
   id,label,title,x:p.x,z:p.z,a:p.a,b:p.b,fov,story,hue,level:'ground',river:true,photo:id
 });
 return [
  stop('riverwalk','RIVER WALK','右岸长廊',{x:gate,z:2.108,a:0,b:.091},62,
    '面朝河水，沿铁栏向右。穿过两盏灯之间的豁口，木栈道沿着右岸，通往对岸。','#a1dacf'),
  stop('midriver','PACKET CHANNEL','河心望台',{...at,a:.448,b:.178},56,
    '在这里朝左看。晚班渡船从金塔下方驶来，沿着柳洲外缘转弯。','#a1dacf'),
  stop('postbench','RIVER POST','北埠河邮站',postalSpot,62,
    '过桥右转，玻璃顶下有条长椅。E 坐下，G 等下一班邮车。钟面上的信封转一圈，车来一次。'),
  stop('aurora','AURORA HOTEL','河畔旅店',doorway,66,
    '从两座喷泉之间穿过，走进旅店。沿地毯走完三段楼梯，在回廊尽头向窗边走。'),
  stop('table','RIVER TABLE','窗边的空位',{...tableView,b:-.245},53,
    'G 开关灯，Shift + G 单开桌灯。E 坐下，X 看桌上的明信片，K 翻面。回旧港按 K，能看见这扇窗。'),
  stop('guestbook','RIVER NOTES','红伞下的留言簿',onPorch,onPorch.fov,
    '在旅店左边的红伞下，E 坐下，X 低头。按 K 往后翻，按 J 翻回去。几位常客在这儿留了话。','#f79b7a')
 ]
}
