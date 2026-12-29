import {post,onDuty} from './platform-acts.js';
import {lineX,platformTop,platformX,terminals,datum} from './north-plan.js';
import {crew,produce,consignment} from './line-twelve.js';
const {PI,cos,sin,max,min}=Math;
const workers=['Pema','Sefi','Woody','Oona','Emil','Yorke'];
const breakfast=[
 '我住在西岸洗衣间楼上。最后一缸一直留着，谁晚下班谁用。',
 '棕色手套是约克的。晾了一半就穿回去，明天又得借我的。',
 '你听过放班闸的声音吧。第一下对表，第二下关泵，第三下才能走。',
 '晴棚每次把豆子装在最下面。坐车不磕碰，下了车还热乎。',
 '我女儿 Ione 叫我看蓝筐最上面。她给我挑的番茄，一直带着蒂。',
 '妮玛笑我手粗，拿不住汤勺。可第一锅汤要是没面包，怎么刮碗底？'
];
export function seamCast(scene,add){
 const city=scene.userData.atlasCity,ledger=city.shift;
 for(let j=0;j<6;j++){
    add({name:workers[j],style:[2,0,5,4,3,1][j],private:true,noBlock:true,manifest:true,role:j===4?'铆湾工班 · Ione 的父亲':'铆湾夜班 · 南站餐台',
     voice:s=>s.arrivals===2?(j===5&&s.first===produce?'以前我们总得等汤。这次汤等我们，手套还没摘，妮玛就把碗翻过来了。':breakfast[j]):j===5?'这块面包我得留一半。等菜来了，好蘸汤吃。':breakfast[j],
     sample(t){
       const q=consignment(ledger.peek(),ledger.priority,crew,j);
       Object.assign(this,q);this.private=q.where!=='south'||q.speed>0;
       const u=t+j*11.57;
       this.act=this.speed>.05?'walk':sin(u*.531)>.665?'wrist':cos(u*.871)>.52?'watch':'idle';
       this.lookYaw=sin(u*.617)*.274;this.lookPitch=.07*cos(u*.623);
       return this
     }})
 }
 // New dialogue belongs to the place. It never appends names to the old
 // collection or awards a navigation upgrade.
 const locals=[
   ['Linn',2,'北缝值班员',platformX+2.125,platformTop,-836.921,-PI/2,
    s=>s.signed?'你在北窗把那两个字接回去了。刚才真有人问我，北缝这两个字怎么写。':s.first?s.arrivals===2?'这回两张签收条都有名字了。替我去金塔北窗回一声吧。':s.arrivals?'那边的灯亮了。你看过回执了吗？':'黄线那边给你留了位置。往车厢里看，六把椅子和六只筐用的是同一排锁。':s.ready?'东西两张单都齐了。来，旁边有盏灯，咱们挪挪看。':'有人说北缝从来没上过客。可一到这点儿，六个座位全是热的。'],
   ['Mara',5,'潮闸钳工',-326.271,datum,-696.089,2.751,
    s=>s.arrivals===2?'两班都接到了。我让下夜班的先甩干手套，再去那六张椅子坐。':s.west?'最后一格是我补上去的。我坐在车门旁，每上来一个人就在指甲上划一道。':'听。第三下才算放班。有人把我们连人带椅子都记成了空车。'],
   ['Ione',0,'晴棚拣菜员',29.035,datum,-696.01,-2.556,
    s=>s.arrivals===2?'我爸刚回了个空碗的照片。看得出来是他，袖口那一圈油怎么洗都洗不掉。':s.east?'等第一锅汤的也有我爸。今晚他替人去西堤看水泵了。':'这两张纸是从一摞里撕的。你把小灯往右推，看看哪两行能对上。'],
   ['Felix',3,'南站搬运工',platformX+2.035,platformTop,-645.13,-PI/2,
    s=>!s.arrivals?'以前只写车皮号，来过几个人都不作数。':s.arrivals===2?'你往北数，六个工位，一人一碗。从今天起，回执我得多备一沓了。':s.first===crew?'那副滴水的手套是约克的。他坐在靠门那张椅子上等汤。':'菜进厨房了。我把六只空碗留着，碗底还热。']
 ];
 for(let [j,[name,style,role,x,y,z,a,voice]]of locals.entries()){
   const d=name==='Linn'?post(1):name==='Felix'?post(0):null;
   if(d){x=d.x;z=d.z}
   add({
    name,style,role,x,y:y+.019,z,voice,private:false,
    sample(t){
       if(d){onDuty(this,d,ledger.read(),t);return this}
       const u=t+j*4.27;
       this.yaw=a+.081*sin(t*.68);this.lookYaw=sin(u*.786)*.36;this.lookPitch=.127*cos(u*.677);
       this.act=cos(u*.538)>.71?'wrist':sin(.917*u)<-.734?'talk':'idle';
       return this
    }
   })
 }
}
