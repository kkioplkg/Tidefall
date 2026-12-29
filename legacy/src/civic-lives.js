import {FORUM,BRIDGE} from './observatory-layout.js';
import {seat} from './civic-seats.js';

const {sin,cos,PI}=Math;
const publicSeats={
 Maren:['潮议厅 · 一席，渡船轮机员',
  '四点五十三分那班船，左舷第三扇窗漏风。偏有个护理员天天坐那儿，想多看两眼他女儿家的阳台。',
  '他说便宜三铢，一个月就能省出一趟回家的票。用不着每次都隔着玻璃看阳台了。',
  '我得去换个密封条。明早他准还坐那个位子，剩下的三铢能给女儿买份报纸。',
  '我没投热餐，可我明白。我们轮机房有炉子，装卸班连个烧水的地方都没有。'],
 Joss:['潮议厅 · 八席，清洁合作社',
  '擦完南窗要走两千多步，等我的人下到蓝塔，第一锅早就空了。我们想让第二锅也只卖五铢。',
  '我女儿 Nima 开那个热餐窗。她不肯卖隔夜汤，所以最怕我问今天还剩多少。',
  '票便宜了，我们可以早一班到。说不定这回赶得上她那锅汤。',
  '你去告诉 Nima，算到收档也别把炉子关了。我带四个人过去。'],
 Venn:['潮议厅 · 十一席，供能署',
  '两份估算都出自我手，今天我弃权。你桌上那盏没亮的灯归你。去门口那张小桌，把你的票记上。',
  '三铢乘两百四十，刚好七百二十。公账上小数点后面那两位，我看得比天上的风带还久。',
  '首班船的旧价牌翻过去了。要是售票夹没响，再拍一下左手那只铜匣。',
  '这回是热餐。食堂的结算慢，要等明早，把交回来的两百四十张票一张一张压平。'],
 Leda:['合作社 · 17 室的老住户',
  '进屋看看。这是照旧港十七室做的。床头那盏灯是我带来的，搬走那年，我以为再也不会进那扇门了。',
  '我听说你还留着我的旧钥匙。楼下换过锁了。先别扔，钥匙柄能撬开那个老抽屉。',
  '省下的三铢别都花在船上。我房间里那件白衬衣，袖口还差两颗扣子。','我记得你下了夜班不吃饭。这回便宜了三铢，别没收工就饿着。'],
 Ira:['录音间 · 夜间剪辑师',
  '空的那九秒我给你留着。连桥正中、蓝塔的汤锅、旧港的票夹，哪儿先到就从哪儿录。',
  '耳机左边有点松动，压住它。先听远一点的，近处那一下再轻也跑不掉。',
  '船铃最好别放在最后。我担心有人听到铃声，会以为自己错过了船。','卖汤那家的勺子柄断过两回，第三回焊上去，听起来刚好是个降半音。'],
 Avril:['金塔 · 观测员',
  '我妈从来不说几点下班。她说，等奥洛斯的边缘碰到酒店顶楼的那棵树。小的时候我真去数过树。',
  '要拍它升起来，从六十层长窗看。想把两岸也拍进去，得下楼，到河对岸最旧的那段栏杆后面。'],
 Nima:['蓝塔 · 热餐窗的 Nima',
  '锅把上绑蓝线的那一份不放洋葱。我爸以前每逢夜班就说自己不饿，后来才知道他吃不了这个。',
  '他在金塔八号席。再迟一点也没事，第二锅还在火上。',
  '票价下来了，爸说能早点过桥。锅里的汤还是八铢，面包我多切了两片。',
  '窗口上的八刚变成了五。拿稳，蓝碗烫手。我爸嘴硬，你就在他面前多喝两口。'],
 Pike:['听证旁席 · 木工',
  '你摸摸 17 室那道门框，四十七条槽。罢工那年，每抢修完一夜，他们就在上头多锉一道。',
  '我想把它换下来，馆里没让。后来想通了。手上沾着机油去开门，总得有个不滑的地方。']
};
export function civicReply(scene,a,fallback,at){
 const r=publicSeats[a.name];if(!r)return fallback;
 const s=scene.userData.ballot.state(),t=scene.userData.tape;
 if(a.name==='Leda'){
    a.showCuff=-20;
    if(scene.userData.bedside?.recollect?.()){
       a.showCuff=at;
       return '一白一蓝，对吧？我妈给我缝错过一回。后来我自己买扣子，也总挑这两色。'
    }
    if(!s.result&&scene.userData.bedside?.opened)return '还得拿钥匙柄撬吧？搬进去那天，抽屉就卡住了。我爸修了两回，最后把钥匙留给了我。'
 }
 const record=scene.userData.localRecord?.();
 if(record&&a.name==='Ira'){
    return ['你把桥留在最后。我把耳机摘了才发觉，咱们脚下真有一点颤。','碗一响我就饿了。我给妮玛留了话，让她明天多摆一副勺子。','我本来怕那声铃把人催走。结果整屋的人等到了最后一秒。'][+record[2]]+' 长窗那台机子能放你的《破晓》。'
 }
 if(a.name==='Ira'&&t?.size===3){
   const first=['第一声像是从桥底下冒出来的。','开头那两声碰碗，我听得出是蓝的那只。','你一上来就让船开走了。'][t.state().order[0]];
   return first+'剩下的别剪了。去机子前面按 K，给自己留一份。'
 }
 const run=scene.userData.atlasCity?.shift?.read();
 if(run?.arrivals){
   const west=run.first==='crew',both=run.arrivals===2;
   if(a.name==='Nima'){
      const slip=s.redemption===2?'票根收好。':'';
      if(both)return slip+(west?'汤送到的时候，那六个人的面包还剩半块。约克说拿它蘸汤，谁也别跟他抢。':'六个碗我一直扣着保温。Emil 下车的时候，头一回没隔着玻璃问我汤还剩多少。');
      return slip+(west?'车上先下来的都是人。我把面包先切了，等晴棚的菜一到就开火。':'今天这把小青菜还沾着水。我把碗扣住了，等人一到就能盛。')
   }
   if(a.name==='Pike'&&run.signed)return '喇叭里喊北缝了。把那六个人的名字往工时簿上补一补，我的笔够粗。';
   if(a.name==='Joss'&&both)return '妮玛托人捎了句话，说别急着散会。六个碗全洗干净了，她给我留了锅底。'
 }
 if(a.name==='Nima'&&s.redemption===2)return '我看见你把票根收进录音机袋子了。喝完记得还碗，擦得最干净的那只留给我爸。';
 if(a.name==='Maren'&&s.redemption===1)return '你的票给我看看。号码打得有点浅，下回换色带，给你留半截好不好？';
 return s.result&&r[s.result+2]||fallback
}
export function nightSession(scene,actors){
 const api=scene.userData.observatory;
 if(!api?.halls?.forum)return;
 function cast(name,style,[x,z],yaw,chair=0,corner=''){
   const kitchen=name==='Nima',id=actors.length;
   const [role,line,reply]=publicSeats[name]||[];
   const a={name,id,style,role,line,reply,x,z,y:(kitchen?BRIDGE:FORUM)+.013,
     yaw,chair,corner,civic:true,private:!role,period:31,
     speed:0,stride:0,hall:kitchen?'bridge':'forum',job:'local',signal:'',fixed:true,offset:0,until:0,
     sample(t){
       const b=t+id*5.433,d=sin(.461*b),s=sin(.384*b);
       this.lookYaw=.28*d+.061*cos(.781*b);
       this.lookPitch=.091*sin(.52*b);
       this.act=d>.771?'wrist':'idle';
       this.yaw=yaw+(chair?.016:.094)*s;
       if(chair){
         this.lookPitch+=d<-.23?-.18:.168;
         this.act=cos(b*.764)>.671?'talk':s<-.712?'wrist':'idle';
         if(!scene.userData.ballot.result&&name==='Venn')this.lookYaw=.342*s
       }
       if(kitchen){
         this.act=d>.17?'wrist':s<-.73?'talk':'idle';
         this.lookPitch=.191+.112*d;this.lookYaw=.513*s
       }
       if(name==='Leda'){
         this.act='idle';
         this.lookYaw=.194*d-.526*Math.max(0,cos(t*.3927));
         this.yaw=yaw+.066*s-.143*Math.max(0,cos(t*.3927));
       }
       if(name==='Avril'){
         this.lookPitch=-.284-.143*sin(b*.61);
         this.act=d>.671?'watch':'idle'
       }
       if(name==='Ira'){
         const active=scene.userData.tape?.running;
         this.lookPitch=active?.14:.111*s;
         this.lookYaw=active?-.423:.22*s;
         this.act=active?'watch':this.act
       }
       return this
     }
   };
   actors.push(a)
 }
 for(let [i,name,style] of [[0,'Maren',4],[1,'Port · 02',1],[3,'Port · 04',2],[4,'Port · 05',5],
   [6,'Ward · 07',4],[7,'Joss',3],[8,'Ward · 09',0],[10,'Venn',7]]){
   const f=seat(i);cast(name,style,f.at(0,5.341),f.angle+PI,.472,'seat')
 }
 cast('Leda',6,[-187.52,-550.572],.29,0,'room');
 cast('Ira',1,[-169.511,-543.732],-.691,0,'studio');
 cast('Avril',2,[-183.319,-552.119],2.934,0,'north');
 cast('Nima',0,api.kitchen.staff,api.kitchen.a,0,'kitchen');
 cast('Pike',5,[-190.167,-542.74],.609,0,'press')
}
