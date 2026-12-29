import {sCurve} from './nursery-life.js';
import {X,Y,Z} from './nursery-base.js';

const {sin,cos,PI}=Math;
export function keeper(scene,actors){
 if(!scene.userData.bloom)return;
 const a={
   id:actors.length,name:'Dahlia',style:6,job:'local',nursery:true,signal:'',fixed:true,offset:0,
   x:X-3.86,y:Y+.028,z:Z+.216,role:'GRAFT · 住在花房楼上',
   line:'我小时候睡楼上。夜里听到抽屉响，就知道外婆在给谁分种子。她总舍不得让人空手回去。',
   reply:'那边的窗台我给你留着。种子是借的，等花开了，给下一个人留一点就行。',
   speed:0,stride:0,period:19.37,until:0,yaw:PI,act:'idle',
   sample(t){
     const t0=(t%19.37+19.37)%19.37;
     const check=sCurve(4.7,5.44,t0)*(1-sCurve(6.94,7.55,t0));
     const glance=sCurve(11.3,12.32,t0)*(1-sCurve(16.9,17.83,t0));
     const data=scene.userData;
     const ledger=data.film?data.montage?.bloom:data.bloom?.status(t+this.offset);
     const sec=data.film?t-(ledger?.issued??-120):ledger?.issued??110;
     const packet=sCurve(0,.34,sec)*(1-sCurve(2.34,3.07,sec));
     const turn=Math.max(packet,check,glance);
     this.lookYaw=.69*Math.max(packet,check)-.61*glance-.088+.029*cos(3.9*t);
     this.lookPitch=.57-.38*turn+.035*sin(t*1.41);
     this.act='idle';this.yaw=PI;
     this.writing=1-turn;
     this.letterTime=t;
     return this
   }
 };
 actors.push(a.sample(0))
}
const advice=[
 '蓝星铃要等风静下来才肯开。隔壁那棵树上也有，你瞧，蓝的那一排。',
 '我喜欢珊瑚鸢。花瓣顶上缺了一小口，第一年我以为是虫咬的。',
 '日晷花有十三片长瓣，数的时候从最短那片开始。别被里面那一圈骗了。'
];
export function nurseryTalk(scene,a,t,k,notes,line){
 const f=scene.userData.bloom?.status(t);
 if(!f)return line;
 if(a.nursery){
    if(f.returned)return notes.June?'朱恩说收到了？南岸总是风大。她肯定又把晾衣绳借给花藤爬了。':'她们连夜把种子带去南岸了。下次坐浮空车从南环出发，记得朝窗外看。';
    if(f.held>=0)return advice[f.held];
    if(f.order.length===3)return '三盆都开啦。柜台上有只空纸袋，把那几粒种子装进去吧。朱恩在对岸等着呢。';
    if(f.order.length)return k%2?'开第一朵花的时候，你看见那对透明的翅膀了吗？小时候我以为是两小块窗玻璃。':advice[f.order.at(-1)];
    if(notes.June)return '朱恩还在楼顶养蕨吗？她连一只旧茶壶都能种出花来。我特地给她留了三只陶盆。'
 }
 if(a.name==='June'&&f.returned)return k%2?'达莉娅猜对了。晾衣绳已经让给花藤了。我只好趁天还没亮，把衣服挂到客厅里。':'原来是你种的！我刚拆开袋子，窗前就飞来一只透翅蛾。它也搭了早班船。';
 if(a.name==='June'&&notes.Dahlia)return '她那只秤可老了。小时候我们俩称过一只蛾，指针一点没动。';
 if(a.name==='Iona'&&f.order.length&&k%2)return '窗台上的花一开，玻璃里就有两座花园。我每天要来这里绕一小圈。';
 return line
}
