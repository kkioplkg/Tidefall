// Shared survey for the 3D models, transit, district guide and map.
// City grid in metres, +x east and -z north. The map icon marks a
// structure. Visitors land at its view on the public side of the street.
export const sites={
 sail:{id:'sail',name:'雨帆',title:'雨帆望点',en:'RAINSAIL',
       x:-212,z:-874,mark:[-230,-888],roof:91.3,ward:'shift',accent:'#bdeaff',
       view:[-132.942,-801.571],aim:[-212,-873],pitch:.325,fov:64,
       line:'两翼之间悬着一滴水。旧船帆第一次接住大雾的那天，北缝终于恢复了夜间供水。',
       walk:'站在湖东岸向西北望。沿湖向北，经过借艇栈桥，沿铜线进接雨林。',
       use:'落点在东岸弯道。去接雨林转动雨轮，或到旁边的风弦亭听一段。'},
 keel:{id:'keel',name:'龙骨门',title:'龙骨门望点',en:'KEEL GATE',
       x:-375,z:-770,mark:[-355,-766],roof:148.74,ward:'rivet',accent:'#ff9969',
       view:[-302.87,-837.43],aim:[-355,-769],pitch:.746,fov:81,
       line:'七号坞把浮船吊到夜班工人的头顶。船腹朝下的四个推口，天亮前要挨个拆开检查。',
       walk:'从铆湾停机坪往北到十字街口，再向东走到修表铺西北角，转身朝西南看。',
       use:'落点在船坞外的街角。去南边的交班闸压下工时卡，听 Mara 说说放班的三声响。'},
 orchard:{id:'orchard',name:'层花庭',title:'层花庭望点',en:'SKY ORCHARD',
       x:32.138,z:-763.648,mark:[33,-762],roof:122.56,ward:'bloom',accent:'#85efc2',
       view:[60.117,-870.541],aim:[32,-764],pitch:.428,fov:71,
       line:'八层花棚错开接雾，清水沿着主干落回两座育苗室。贴蓝带的首筐要赶上蓝塔的第一锅汤。',
       walk:'沿晴棚灯渠向北，到最后一座桥转身，朝南看玻璃花冠。',
       use:'落点在灯渠东岸。沿灯渠南下，过桥往西是停机坪和装筐台。'}
};
export const gardenViews={
 vine:{id:'vine',name:'月藤花廊',title:'月藤花廊',en:'MOONVINE',ward:'shift',
   view:[-109.05,-799.38],aim:[sites.sail.x,sites.sail.z],pitch:.264,fov:74,
   line:'十二号线开通后，育苗室把第一批夜开的藤送到车站脚下。园丁年年剪枝，让远处的雨帆一直留在拱门里。',
   walk:'从桥下棋桌穿过高架向北，沿桥西侧走到地上的铜月。向西北看，六道拱门越过湖岸。', 
   use:'站在铜月里看雨帆。沿地上的叶脉走出花廊，就到环湖步道。'},
 ember:{id:'ember',name:'铜叶坡',title:'铜叶坡',en:'COPPER GROVE',ward:'shift',
   view:[-234.51,-807.081],aim:[-272.17,-804.473],pitch:.359,fov:61,
   line:'过了放班的钟点，总有人从修表铺绕来，把夹在工时卡里的铜叶换成一片新的。',
   walk:'从船木长廊向北，到红树边向西。隔着树冠能看到修表铺屋脊上的钟。',
   use:'沿树间的路向西去 OFFCUT，给铺里的船钟上弦。回到湖边向北是风弦亭。'},
 boathouse:{id:'boathouse',name:'船木长廊',title:'船木长廊',en:'WILLOW WALK',ward:'shift',
   view:[-235.13,-760.29],aim:[-236,-789],pitch:.063,fov:69,
   line:'退役的三条渡船各留下一段船肋，铆湾的木匠用它们替西岸遮雨。从廊下沿湖跑一圈，约五百三十三米。',
   walk:'从南栈桥上岸后向西绕湖，顺着木栈道走到带铜边的长檐下。',
   use:'向东认柳树，向北是风弦亭。继续顺着步道，能走回南栈桥。'},
 petalwalk:{id:'petalwalk',name:'南桥花坡',title:'南桥花坡',en:'LOCK GARDENS',ward:'shift',
   view:[-181.35,-632.517],aim:[-181.35,-683],pitch:.091,fov:63,
   line:'北桥过去是闸口，铜针还指着旧航道。上次赛艇拆下来的帆布，在东坡变成了十五只燕鸥。',
   walk:'从金塔北侧直梯出来，沿金色灯带过桥，在红叶林和金色花坡之间找铜针。',
   use:'站上铜针向北看雨帆，直走到栈桥。往西沿琥珀线去放样间，往东沿薄荷线穿过燕鸥花田到南站。'}
};
export const northernViews={...sites,...gardenViews};
export const scenicStops=Object.values(northernViews).map(o=>{
   const [x,z]=o.view,[u,v]=o.aim;
   return {id:o.id,x,z,a:Math.atan2(x-u,z-v),b:o.pitch,level:'ground',title:o.title,label:o.en,
           ward:o.ward,story:o.line,walk:o.walk,use:o.use,anchor:9,fov:o.fov,travel:true}
});
