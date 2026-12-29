// Habits are defined in world space. Paired conversations share a beat
// and look targets. Seat heights come from the physical furniture.
import {markets} from './promenade.js';
import {planShift} from './shift.js';

const {sin,cos,PI,abs,atan2}=Math;
const cycle=(t,w)=>((t%w)+w)%w;
const arc=(a,b)=>atan2(sin(b-a),cos(b-a));
export function neighbours(scene,actors){
 const above=scene.userData.mezzanine;
 function place(name,style,x,z,yaw,role,line,reply,extra={}){
   const a={id:actors.length,name,style,x,z,yaw,role,line,reply,signal:'',offset:0,until:0,
    job:'local',act:'idle',y:z< -300?4.623:.023,speed:0,stride:0,fixed:true,period:24,...extra};
   a.sample=t=>{
    const phase=cycle(t+a.id*1.761,24);
    a.yaw=yaw;a.lookPitch=0;a.lookYaw=0;
    a.act=phase<3?'wrist':phase<8?'watch':'idle';
    if(a.habit)a.habit(t,phase);
    return a;
   };
   actors.push(a);return a;
 }
 function pair(a,b,seed,rest=false){
  for(const [self,other,delay] of [[a,b,0],[b,a,6.6]]){
   self.habit=(t,phase)=>{
    const beat=cycle(t+seed+delay,13.2);
    const replying=beat<4.96;
    const toward=atan2(other.x-self.x,other.z-self.z);
    self.act=replying?'talk':rest&&beat<6.5?'watch':'idle';
    const facing=arc(self.yaw,toward);
    const turn=Math.min(1,Math.max(0,(beat-3.92)/1.65))*Math.min(1,Math.max(0,(8.1-beat)/1.87));
    self.lookYaw=facing*(rest?.66:.8)*(1-turn*.9);
    self.lookPitch=(self.chair&&!other.chair?-.27:other.chair&&!self.chair?.23:0)+.05*sin(.7*t+delay);
    if(!self.chair)self.yaw+=facing*.2;
   }
  }
 }
 function route(name,style,role,line,reply,nodes,level){
   const b=planShift([name,'local',role,line,reply,'',...nodes],actors.length);
   b.style=style;b.loft=level==='loft';actors.push(b);return b;
 }

 const quay={chair:.517,y:.001};
 pair(place('Ren',3,11.76,4.015,PI-.32,'临河步道 · 老邻居','搬走了三年，我还记得这张长椅哪块木板会吱呀响。','她说给我留个靠窗的座位。到这儿才知道，整条河都是窗。',quay),
      place('Aya',4,12.63,4.015,PI+.32,'临河步道 · 老邻居','这家伙以前总说要去另一颗星球。你看，绕了一圈又回到这里。','别坐左边。那块木板一响，他又要讲小时候的事了。',quay),0,true);
 place('Sol',1,-12.48,4.015,PI,'临河步道 · 等人','我妈刚下夜班。她走过来之前，这杯还能热多久？','她说留在港口看最后一趟车。看来我得再买一杯了。',quay);
 place('Kali',2,-48.46,4.015,PI,'临河步道 · 素描本','我给行星画了个小圆。画完才发现，窗户纸根本装不下它。','就把边上这一段弧留给你吧。',quay);
 place('Vin',5,66.18,4.015,PI,'临河步道 · 听众','夜里坐这儿，电台里刚好播到我喜欢的那一段。','想听整首？过了桥就有一家唱片店。',quay);
 const mothA=place('Mae',4,-7.12,23.16,2.50,'MOTH · 初次见面','我写的曲子今晚第一次有人跳了。刚才一直没敢往台上看。','其实最后那个音弹错了。她说听起来像列车拐弯。');
 const mothB=place('Dex',5,-6.16,21.87,-.64,'MOTH · 常客','我跟她说，最后那个音千万别改。','她想把唱片压成透明的。对着金塔，可以看见声音的纹路。');
 pair(mothA,mothB,4.2);
 const lowA=place('Kaia',0,9.79,28.64,.52,'LOWTIDE · 淘碟','我想给姐姐带张唱片。她从小在北岸长大，没听过这边的雨。','《Amber Run》翻到最后，能听见小摊收伞。');
 const lowB=place('Ivo',1,10.49,29.88,-2.78,'LOWTIDE · 淘碟','她在这里听了三遍，还没选好。上一张就说是最后一张。','你来挑一张吧。进门就能碰到试听台。');
 pair(lowA,lowB,1.4);
 place('Vera',6,-10.14,39.26,-2.17,'IRIS · 试镜','我想要一副在家里也能看到晚霞的眼镜。','戴久了，摘下来才发现，原来的夜色这么蓝。');
 pair(place('Amos',3,6.46,40.18,-.36,'余晖街 · 看橱窗','以前这家店还在修灯。楼上的人一停电，就拿着蜡烛排到街角。','今天是结婚纪念日，我想找一盏她小时候见过的灯。'),
      place('Wren',2,6.19,41.39,2.8,'余晖街 · 看橱窗','我知道他在找什么。老灯罩上有个小小的月亮。','再陪他找一会儿吧。我们好久没这样慢慢逛了。'),8.6);
 place('Kit',7,7.21,46.04,1.07,'余晖街 · 橱窗前','那个小机器人会跟着我的手转头。','我妹妹说，它在等关门，好跟旁边那台换个位置。');
 route('Orla',0,'余晖街 · 去听现场','北岸音乐花园有架琴，今天轮到我弹了。','就在 HALO 东边上楼，穿过那段玻璃桥。',[[-1.51,49.75],[-1.68,31.43],[-1.61,17.39],[-1.7,26.62]]);
 route('Rio',1,'余晖街 · 散步','你有没有试过下雨的时候沿着招牌走？每个店门口，鞋的颜色都不一样。','我喜欢那片绿色，照得水坑像一块玻璃。',[[1.51,16.7],[1.46,29.9],[1.54,44.21],[1.39,48.36]]);
 route('Bex',7,'旧港 · 刚下车','我们约好在星环下面碰头。我说的是招牌上的小环，他去了南边。','算了，走过去吧。也就一条街。',[[-20.8,8.42],[-30.15,8.68],[-45.9,8.21],[-61.3,7.68]]);
 route('Alba',6,'旧港 · 看江','我每次都多走一站，喜欢听汽笛声。','往东走那座桥，栏杆的影子会投到水面上。',[[21,6.85],[30,7.26],[52,7.17],[83,7.08]]);

 const seat={chair:.487,y:4.60};
 pair(place('Emi',2,-177.43,-426.48,.28,'北岸长椅 · 新邻居','我们刚搬来，楼下钟楼的指针比我家客厅还大。','昨晚睡不着才发现，对面也有人在等第一束光。',seat),
  place('Lev',1,-176.56,-426.48,-.37,'北岸长椅 · 新邻居','我种了三盆薄荷，一天就被风吹倒两盆。','她用我的旧唱片盒做了花架。现在窗台上都是香味。',seat),1.1,true);
 pair(place('Suri',6,-121.49,-426.78,.34,'北岸长椅 · 等开场','我们提前一个小时就来了。正好看一会儿观景梯。','一趟到顶要多久？我每次数着数着就忘了。',seat),
  place('Beau',5,-120.46,-426.78,-.31,'北岸长椅 · 等开场','我说买前排，她偏偏挑了靠后的座位，说能看见别人听歌的样子。','她每次都说不哭。票根都被揉皱了。',seat),3.8,true);
 place('Tavi',0,-163.53,-408.02,PI/2,'金塔广场 · 看海','我爸在南岸开过一家船模店。天晴的时候，从这里能看见他常去的街角。','顺着那条河走，灯最多的地方就是旧港。',seat);
 place('Pip',5,-141.6,-440.9,-PI/2,'蓝塔街口 · 歇脚','楼上的窗帘一开一合，刚好能对上耳机里的鼓点。','我坐在这里听完了一整张专辑。',seat);
 place('Lena',4,-93.7,-426.28,0,'北岸长椅 · 等车','今天本来想早点回家。你看那颗小月亮，像不像高楼掉下来的一枚扣子？','等它落到屋顶上我就走。',seat);
 place('Bo',7,-201.6,-413.66,PI,'北岸西街 · 读者','我最爱看旧旅行手册。好些地方已经改了名字。','这座广场以前是水。书上还画着一条轮渡。',seat);
 pair(place('Elin',4,-177,-404.35,PI,'SOL · 观星社','今晚我们把望远镜借给邻居。新来的那家人还没见过行星升起来。','从旧港的尖栅栏看过去，弧线最清楚。',{counter:true}),
      place('Oli',5,-177,-405.95,0,'SOL · 观星社','我给孩子们带了一盒粉笔，让他们在地上接着画那道弧线。','你猜怎么着？画到了隔壁门口，还是没能合上。'),6);
 pair(place('Finn',7,-122,-404.35,PI,'HALO · 访客','她总说带我去听她练琴。今天终于有时间了。','听见楼上有人弹了吗？',{counter:true}),
      place('Cleo',0,-122,-405.95,0,'HALO · 访客','北岸的房子隔音很好。我反倒有点想念隔壁的钢琴。','往东出门，玻璃梯上三楼。要是有空，就来听听吧。'),11.2);

 if(above){
   route('Indi',4,'玻璃桥 · 看落日','我每天在这里多走一个来回。往东看有灯，往西看有水。','在桥上站一会儿，就能听见那边的音乐。',[[-119.69,-424.5],[-119.69,-415.1]],'loft');
   place('Ada',6,-124.6,-437.2,0,'ZENITH · 听众','我带来的书还没翻开，刚才那首曲子又弹了一遍。','从玻璃桥回去，靠窗有架琴。你也可以试试。',{y:above.floor+.022,loft:true});
   place('Ellis',1,-124.4,-406.2,PI,'HALO · 河景公寓','搬进来那天只带了一架琴。现在这里连一把多余的椅子都塞不下了。','今天风很轻。窗边的唱机可以用，你挑一张吧。',{y:above.floor+.022,loft:true});
 }
 function seller(id,name,style,role,line,reply){
   const {service:[x,y,z,yaw]}=markets[id];
   place(name,style,x,z,yaw,role,line,reply,{y,stall:id});
 }
 seller('coffee','Eli',5,'NACRE · 咖啡车','有个人每晚买两杯，每次都跟我说，第二杯晚一点做。','他在河边等妈妈下班。薄荷那杯是留给她的。');
 seller('paper','Rue',6,'PAPER MOON · 画片摊','我留了一块空版给来这里拍照的人。自己拍的夜色，寄给自己。','拿几张不同地方的来。按 E 换照片，喜欢哪张就按 K 留下。');
 function table(slot,name,style,line,reply){
   const [x,z,yaw]=markets.seats[slot];
   return place(name,style,x,z,yaw,'NACRE · 夜宵',line,reply,{y:.004,chair:markets.chair,table:true});
 }
 pair(table(0,'Noa',7,'我们在争论月亮升起来的时候，江面先变白还是杯口先变白。','你坐得离灯近，当然觉得杯子比较亮。'),
      table(1,'Yori',2,'他上次也跟我打这个赌。结果云一来，谁都没赢。','我宁愿赌明天早上还有人陪我坐这里。'),3.2,true);
 table(3,'Cora',4,'我在这儿记一张清单，都是以前不敢一个人做的事。','第一条，自己来看夜景。已经可以划掉了。');

 const band=place('Luz',0,-19.74,20.1675,PI/2,'MOTH · 演奏者','','',{y:.24,stage:true,private:true});
 band.habit=t=>{
   band.act='idle';band.lookYaw=.19*sin(t*.74);
   band.lookPitch=.17+.15*sin(1.607*t+.13)+.041*sin(3.26*t);
 };
 const bar=place('Remy',7,-14.4,23.465,PI,'MOTH · 夜场','你来得正好。这一段是她在最后一班电车上写的。','等会儿的低音像不像过桥时铁轨的声音？',{y:.033,bar:true,counter:true});
 const guest=place('Leni',4,-14.37,21.33,0,'MOTH · 听众','我每星期都来听一次。她每回都会把最后一小节换掉。','今天这个结尾，我想拿来做闹铃。',{y:.033});
 pair(bar,guest,7.3);
 pair(place('Kitto',3,-16.154,16.91,.29,'MOTH · 常客','每年过生日我都坐这边，离鼓点最近，又不会被灯照到。','你能帮我记住刚刚那首歌的名字吗？',{y:.031,chair:.476,table:true}),
      place('Nova',6,-14.766,16.91,-.29,'MOTH · 常客','我们第一次见面的时候，窗户上还没挂那只蝴蝶。','我有张旧照片，就是街口画片摊印的。',{y:.031,chair:.476,table:true}),7.45,true);

 for(const q of scene.userData.downtownSeats||[]){
  place('Home '+q.building,[0,5,3,6,2,7,4,2,1][q.building],q.x,q.z,q.yaw,'','','',{y:q.y-.545,chair:.545,private:true});
 }
}
