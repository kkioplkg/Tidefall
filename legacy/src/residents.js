import {houseNeighbours} from './household.js';
import {publicWalks} from './living-streets.js';
import {seamCast} from './north-cast.js';
import {portraitRows} from './profiles.js';
import {travellerId} from './walker.js';
import {sitForPortrait} from './window-family.js';
import {identify} from './profiles.js';
import {customers,passengerLine} from './nadir-people.js';
import {citizens} from './auric-residents.js';
import {crownResidents,residentialWindows} from './passengers.js';
import {keeper,nurseryTalk} from './nursery-keeper.js';
import {regulars} from './diners.js';
import {nightSession,civicReply} from './civic-lives.js';
import {upperNeighbours} from './upper-neighbours.js';
import {passingLives} from './passengers.js';
import {neighbours} from './neighbours.js';
import {pilots} from './pilots.js';
import {planShift,registry} from './shift.js';

function unobstructed(p,q,walls){
 const dx=q.x-p.x,dz=q.z-p.z;
 for(let [x,X,z,Z] of walls){
   if((p.x<x&&q.x<x)||(p.x>X&&q.x>X)||(p.z<z&&q.z<z)||(p.z>Z&&q.z>Z))continue;
   if(Math.abs(dx)<.001||Math.abs(dz)<.001)return false;
   const a=(x-p.x)/dx,b=(X-p.x)/dx,c=(z-p.z)/dz,d=(Z-p.z)/dz;
   if(Math.min(1,Math.max(a,b),Math.max(c,d))>Math.max(0,Math.min(a,b),Math.min(c,d)))return false;
 }
 return true
}
export function residents(scene,ground,walls,open){
 const actors=registry.map(planShift);
 neighbours(scene,actors);
 passingLives(scene,actors);
 upperNeighbours(scene,actors);
 regulars(scene,actors);
 keeper(scene,actors);
 residentialWindows(scene,actors);
 customers(scene,actors);
 crownResidents(scene,actors);
 for(const a of scene.userData.approachCast||[]){a.id=actors.length;actors.push(a)}
 citizens(scene,actors);
 // Append late occupants without moving any of the existing portrait IDs.
 crownResidents(scene,actors,true);
 nightSession(scene,actors);
 if(actors.length>travellerId)throw Error('Crowd atlas overlaps player row');
 function append(a){
   const id=actors.length+(actors.length>=travellerId?1:0);
   if(id>=portraitRows)throw Error('Resident atlas full');
   const actor=Object.assign({id,northern:true,private:true,fixed:true,x:0,y:0,z:0,yaw:0,job:'local',period:47,act:'idle',speed:0,stride:0,offset:0,until:0},a);
   actor.sample(0);actors.push(actor)
 }
 seamCast(scene,append);
 const crossing=publicWalks(scene,append,open,ground);
 scene.userData.atlasCity.crossing=crossing;
  houseNeighbours(scene,append);
  for(let r of scene.userData.atlasCity.seated)append(r);
 for(const diner of scene.userData.atlasCity.refectory?.guests||[])append(diner);
 identify([...actors,{id:travellerId,name:'Rowan'}]);
 const pose=pilots(scene);
 let last=-1000,playing=false;
 // Historical contact counters are read once for dialogue continuity.
 // Keep them and old quotes byte-for-byte intact. Only beacon progress
 // needs to survive a restart while the residents' notebook is put away.
 const memoryKey='tidefall.contacts.1',signalKey='tidefall.beacons.1';
 const sightingKey='tidefall.stories.ray';
 let sawRay=false;
 try{sawRay=localStorage.getItem(sightingKey)==='1'}catch{}
 function witness(){
    sawRay=true;try{localStorage.setItem(sightingKey,'1')}catch{}
 }
 let notes={},durable=true;
 try{
   const stored=JSON.parse(localStorage.getItem(memoryKey)||'{}');
   for(const p of [...actors,{name:'Flicker'}])if(!p.private&&Number.isSafeInteger(stored?.[p.name])&&stored[p.name]>0)notes[p.name]=stored[p.name]
 }catch{durable=false}
 try{
    const old=JSON.parse(localStorage.getItem(signalKey)||'[]');
    if(Array.isArray(old))for(const a of actors.slice(0,4))if(old.includes(a.signal)&&!notes[a.name])notes[a.name]=1
 }catch{durable=false}
 const mobile=scene.userData.observatory?.mobile;
 const family=sitForPortrait(scene,actors);
 function remember(name,beacon){
    notes[name]=(notes[name]||0)+1;
    if(!beacon)return true;
    try{localStorage.setItem(signalKey,JSON.stringify(signals()));durable=true}catch{durable=false}
    return durable
 }
 function metCat(){return remember('Flicker')}
 const signals=()=>actors.slice(0,4).filter(p=>notes[p.name]).map(p=>p.signal);
 function tick(t,camera,play){
   let dt=play&&playing?Math.max(0,Math.min(.13,t-last)):0;
   scene.userData.signals=signals();
   const p=scene.userData.listener||camera.position;
   family?.tick(t,play,p);
   for(let a of actors){
     let chatting=play&&a.until>t&&Math.hypot(p.x-a.x,p.z-a.z)<5.6;
     if(chatting&&!a.train&&!a.work)a.offset+=dt;
     const before=t-(play?a.offset:0);
     a.sample(before);
     if(play&&!a.noBlock&&!a.atWindow&&!chatting&&dt>0&&Math.abs(p.y-a.y-1.8)<1.4&&Math.hypot(p.x-a.x,p.z-a.z)<.94&&a.speed>0){
       const dist=(p.x-a.x)*Math.sin(a.yaw)+(p.z-a.z)*Math.cos(a.yaw);
       if(dist>0){a.offset+=dt;a.sample(before-dt);a.act='idle';a.speed=0}
     }
     if(!a.fixed)a.y=a.loft?scene.userData.mezzanine.floor+.023:a.id===10?39.025:a.id===19?12.33:ground(a.x,a.z)+.027;
     if(!chatting&&play&&!a.atWindow&&a.hall==='deck'&&mobile?.active(t)&&(a.name==='Lark'||a.name==='Arun')){
        a.yaw=Math.atan2(-184.23-a.x,-534.61-a.z);
        a.lookYaw=.071*Math.sin(t*.847);
        a.lookPitch=a.name==='Lark'?-.27:-.35;
        a.act='watch'
     }
     if(chatting&&!a.sitting){
        a.speed=0;a.act='talk';
        const aim=Math.atan2(p.x-a.x,p.z-a.z);
        const dxz=Math.max(.5,Math.hypot(p.x-a.x,p.z-a.z));
        a.lookPitch=Math.max(-.41,Math.min(.31,-Math.atan2(p.y-a.y-(a.chair?1.225:1.6),dxz)*.71));
        if(!a.chair&&!a.nursery&&!a.duty)a.yaw=aim;
        a.lookYaw=Math.atan2(Math.sin(aim-a.yaw),Math.cos(aim-a.yaw));
     }else if(!a.fixed){
        a.lookYaw=a.lookPitch=0;
     }
   }
   crossing(actors,play?p:null);
   scene.userData.atlasCity.porters?.update(t,camera,play,p,actors);
   pose(t,camera,actors,!!play&&playing);last=t;playing=!!play;
 }
 // Never offer a conversation through a shop wall or from another floor.
 function focus(p,riding=false){
   let target=null,best=Infinity;
   for(let a of actors){
     if(a.private||!!a.train!==!!riding||a.within&&!a.within(p))continue;
     if(a.airport&&(p.z<130.22||Math.abs(p.x)>13.53||p.z>155.7))continue;
       if(a.diner&&(p.x<9.08||p.x>14.31||p.z<95.84||p.z>114.27))continue;
     if(a.diner&&a.chair&&(p.x>12.93||p.z<107.58||p.z>110.86))continue;
     if(a.name==='Niko'&&(p.x<12.75||Math.abs(p.z-a.z)>1.43))continue;
     if(a.civic&&(
       a.corner==='kitchen'&&(p.z> -465.086||p.x< -161.631)||
       a.corner==='press'&&p.z< -545.12||
       a.corner==='room'&&p.z< -551.21&&p.x< -188.48||
       a.corner==='studio'&&p.z< -545.322
     ))continue;
     if(a.nursery&&(p.z> -396.43||p.z< -399.02||p.x< -154.04||p.x> -151.212))continue;
     if(a.epoch&&p.z< -411.5)continue;
     if(a.epoch&&a.chair&&(Math.abs(p.x-a.x)>2.41||p.z> -406.99||p.z< -409.47))continue;
     const dx=a.x-p.x,dz=a.z-p.z,dist=Math.hypot(dx,dz);
     if(a.chair&&dx*Math.sin(a.yaw)+dz*Math.cos(a.yaw)>dist*.36)continue;
     if(dist>3.95||Math.abs(a.y+1.6-p.y)>1.39)continue;
     const dot=(-dx*Math.sin(p.a)-dz*Math.cos(p.a))/Math.max(.01,dist);
     const score=dist-dot;
     if((dot<.24&&dist>1.24)||score>=best)continue;
     const barriers=a.civic?[]:a.loft?scene.userData.mezzanine.walls:walls;
     if(a.id!==10&&a.id!==19&&!a.nursery&&!a.airport&&!a.stall&&!a.counter&&!a.chair&&a.name!=='Niko'&&!unobstructed(a,p,barriers))continue;
     if(a.stall&&(Math.abs(p.x-a.x)>2.36||p.z>10.33))continue;
     if(a.bar&&(p.z>21.9||p.z<19.73||Math.abs(p.x-a.x)>2.2))continue;
     if(a.counter&&!a.bar){
       if(Math.abs(p.x-a.x)>2.61||p.z>a.z)continue;
       if(!unobstructed({x:a.x,z:-405.94},p,barriers))continue;
     }
     if(a.table&&Math.hypot(dx,dz)>2.51)continue;
     if(a.chair&&!a.table&&!a.train&&!a.epoch&&!a.airport&&!a.diner){
       // The raked seats face slightly inwards. Clear the padded front
       // edge of the bench before testing the path to the speaker.
       const step=a.name==='Emi'||a.name==='Lev'?.84:.79;
       const front={x:a.x+Math.sin(a.yaw)*step,z:a.z+Math.cos(a.yaw)*step};
       if(!unobstructed(front,p,barriers))continue;
     }
     target=a;best=score
   }
   return target
 }
 function blocked(p,x,z,riding=false){
   const near=a=>!a.noBlock&&!!a.train===!!riding&&Math.abs(p.y-a.y-1.72)<1.1&&Math.hypot(a.x-x,a.z-z)<Math.min(.67,Math.hypot(a.x-p.x,a.z-p.z)-.0001);
   const neighbours=scene.userData.innCast;
   return actors.some(near)||!!(neighbours?.length&&neighbours[0].id>(actors.at(-1)?.id??-1)&&neighbours.some(near))
 }
 function speak(p,t,riding=false){
   const a=focus(p,riding);if(!a)return null;
   if(a.voice){
      a.until=t+6.7;
      return {id:a.id,name:a.name,role:a.role,line:a.voice(scene.userData.atlasCity.shift.read()),list:signals(),first:false,unlock:false,saved:true}
   }
   const k=notes[a.name]||0;
   let line=k?a.reply:a.line;
   const old=signals().length;
   if(a.name==='Lux'&&notes.Flicker)line='小闪在七号座吧？那张椅子太大，塞在我家连转身都难。搬出来放露天电影，反倒有邻居陪它看。';
   if(a.name==='Bran'&&notes.Flicker)line='你也看见了！原来它的爪子是白的。我室友发来的照片，拍得像它刚踩过蓝墨水。';
   if(scene.userData.lastRow?.frame(t).seen){
      if(a.name==='Lux')line='最后那只伸出来的爪子，我画了十二遍。后来把信封递到七号座，它用的是另一只爪。';
      if(a.name==='Rue')line='看见片头那个邮筒了吗？是我爸留给我的。现在拿它装一整年的废底片，差一点才满。';
      if(a.name==='Bran')line='小闪坐在椅子上看电影的时候，信封一飘过来，它就抬头。像是想接住。'
   }
   if(a.name==='Bryn'&&notes.Neris)line='她说会来？那我就在这儿等。她以前总是走得比我快，现在老爱穿那双磨脚的鞋。';
   if(a.name==='Neris'&&notes.Bryn)line='她是不是又嫌我慢了？拿好这杯热巧克力就走。她最爱喝掉最上面那层泡沫。';
   if(a.name==='Arun'&&notes.Lark)line='她还记得那条鱼啊。她趴在栏杆上，说那鱼一定要飞起来了。我举着她，手都麻了。';
   if(a.name==='Lark'&&notes.Arun)line='爸爸带我坐过的最后一班渡船，原来他也还记得。后来船停开了，他总说太可惜。';
   if(a.name==='Arun'&&sawRay)line=mobile?.progress?'小的那条也跳了？以前它总贴着船底游。去告诉我女儿吧，她就在金色那条旁边。':'别急着离开镜筒。再等两秒，会有个小的跟上来。';
   if(a.name==='Lark'&&sawRay)line='第一条的翅膀挺漂亮吧。你再看一次，别眨眼。小的总要晚两秒。';
   if(a.name==='Lark'&&mobile?.progress){
     if(mobile.progress===1){
       mobile.share();
       line='真的还有一条？我爸记得，我一直不太敢信。你按一下旁边的开关吧，我把小的藏在天花板上了。'
     }else line=mobile.progress===2?'开关就在铜牌边上。我还给它的翅尖镶了金边。':'展开以后刚好慢半拍。像我小时候跟在爸爸后面，小跑两步，还是差那么一点。'
   }
   if(a.name==='Arun'&&mobile?.progress===3)line='她说缠了快一百圈铜丝，才试出这个弧度。你看，连它小尾巴往哪边弯，她都记得。';
   if(a.name==='Pia'&&notes.Drew&&k)line='有人在录环线？真好。等以后再听，车门一关，坐你对面那个人就回来了。';
   if(a.name==='Drew'&&notes.Pia&&k)line='旧渡口的录音！我听过一小段，水声里还夹着船上广播喊人的声音。';
   if(a.name==='Hugo'&&notes.Fran)line='她连纸上那点咖啡渍都认得。你说，谁会想到我才是没出过远门的那个。';
   if(a.name==='Fran'&&notes.Hugo)line='还说什么花。我闻到他那件大衣上熟悉的烤面包味，就知道是他了。';
   if(a.name==='Niko'&&scene.userData.meal&&k)line=scene.userData.meal.includes('莓果')?'我把最酸的那几粒藏在下面了。吃到最后，就不会觉得太甜。':'把汽水里的那一片西柚挤一下，试试。油腻的味道是不是轻了点？';
   if(a.name==='Sia'&&notes.Jules)line='他讲那颗豆子了吧？我就是那个把晚饭留了一粒，非要塞到钟里的人。';
   if(a.name==='Jules'&&notes.Sia)line='她又说这首曲子是她挑的吧。她那时候才六岁，倒是什么都记得。';
   if(a.name==='Nox'&&notes.Reed)line='里德真是的。这么讲，整条街都知道我练了一下午了。';
   if(a.name==='Reed'&&notes.Nox)line='他没听到？我录了，开头我有点紧张，可能笑得大声了点。';
   if(a.name==='Nell'&&notes.Oren&&k)line='他拍到两座塔了吗？他说就差半秒钟，已经多坐三圈车了。';
   if(a.name==='Oren'&&notes.Nell&&k)line='她看见两个月亮了？那我下次试试把相机从窗外转回来。';
   if(a.name==='Nova'&&notes.Quill)line='原来蝴蝶是他女儿画的！难怪左右的翅膀不一样。';
   if(a.name==='Quill'&&notes.Nova)line='诺瓦还留着那张照片？那时候门上只有半边翅膀。';
   if(a.name==='Nia'&&notes.Eli)line='你见过他啦。下回路过帮我问一声，他是不是又把薄荷放太阳底下晒着了。';
   if(a.name==='Ash'&&notes.Ada)line='她是不是连第十页都没看到？我每次见她都在听琴。';
   if(a.name==='Sia'&&scene.userData.epoch?.running(t))line='等最后一下，金塔就亮了。';
   if(a.name==='Sol'&&scene.userData.drink===2)line='是薄荷味儿！从这儿就能闻到。她每次都说不爱喝甜的，最后一口也没留下。';
   if(a.name==='Eli'&&notes.Sol&&!k)line='你见到他了？那我该准备第二杯了。';
   if(a.name==='Ivo'&&notes.Kaia)line='她跟你提姐姐了？我猜她听完这首还是会选《Amber Run》。';
   if(a.name==='Alma'&&notes.Micah)line='哎呀，他告诉你了？这次我可真没跟谁约好。';
   if(a.name==='Drew'&&notes.Remy)line='你去听过了！那一段里有个吱呀声，是有人拉开了我旁边的窗子。';
   if(a.name==='Dex'&&notes.Mae)line='她跟你提了弹错的那个音吧？我已经录下来了，明天带给她。';
   if(a.name==='Ren'&&notes.Aya)line='她又跟你讲那块木板了？这张长椅换过两次，只有那块还留着。';
   if(a.name==='Ellis'&&notes.Ada)line='阿达还在那边听吗？她那本书从上个月就停在第九页了。';
   if(a.id===0&&notes.Rook&&!k)line='鲁克的频率收到了。你听，南岸的嗡鸣和这里的塔灯已经在同一拍。';
   if(a.id===2&&notes.Iona)line='伊奥娜让你来的？她的脉冲我已经对上了。收好，这是南环的起飞时刻。';
   if(a.id===1&&notes.June)line='琼又在花园里等卫星了吧？你看那条弧线。光一越过去，我的夜班就结束了。';
   if(a.id===10&&notes.Senn)line='塞恩让你来看花吧。这些叶片记录的光，刚刚从行星的背面绕过来。';
   if(a.signal&&old===4&&k===1)line='四个航标都对好了。听，整条河都在用同一个节拍。';
   const post=scene.userData.airLetter?.arrived;
   if(post){
     if(a.name==='Rook'&&k>1)line='它往左一歪，我下意识也偏了一下。以前都是我带着妹妹放纸飞机，这回换它领航了。';
     if(a.name==='Rue')line=post===3?'两张邮票，凑齐了。蓝的那枚是 Lux 连夜拿过来的，背面还粘着半根猫毛。':'有纸飞机那一格我替你留着边。要不要盖个戳？我刻了两枚，来回各一枚。';
     if(a.name==='Lux'&&(post&1))line=post===3?'你的那一格我留了好久。后来小闪总想抓，我就把它多放了一遍。':'七号座的扶手你看了吗？叠得有点歪，展开还能看见背面的电影票。';
     if(a.name==='Bran'&&notes.Flicker)line='你摸摸那封回信的戳。小闪刚按完爪子就跑了，害我沿街擦到观星社。';
   }
   if(a.name==='Arun'||a.name==='Lark'){
      const daughter=a.name==='Lark';
      if(family?.active){
        const step=family.state().phase;
        if(step==='gather')line=daughter?'爸，站到窗子前。对，就以前码头那个方向。':'我把眼镜收起来吧，省得玻璃反光。';
        else if(step==='posing')line=daughter?'靠近一点嘛，爸。咱们上一次合照，你还抱得动我呢。':'你说三、二、一的时候，慢一点儿。她总在一的时候眨眼。';
        else line=daughter?'给你留了一张。另一张我放在唱片柜上，搁在我爸最喜欢的那张唱片边上。':'好，上回我抱你，这回你扶我。'
      }else if(family?.plate.available){
        line=daughter?'照片就摆在唱片柜上。有人说我笑起来跟他一模一样，你觉得呢？':'你拍的那张她带去印了两份。我的那份，她说不许再夹进钱包里。'
      }
   }
   line=nurseryTalk(scene,a,t,k,notes,line);
   line=passengerLine(scene,a,t,k,notes,line);
   line=civicReply(scene,a,line,t);
   a.until=t+6.7;
   const saved=remember(a.name,a.signal);
   const list=signals(),unlock=old<4&&list.length===4;
   return {id:a.id,name:a.name,role:a.role,line,first:!k,signal:a.signal,list,unlock,saved}
 }
 const summary=()=>({sawRay,signals:signals(),known:Object.keys(notes),counts:{...notes}});
 return {family,get durable(){return durable},tick,focus,blocked,speak,summary,actors,signals,witness,metCat,entries:()=>[],get sawRay(){return sawRay}}
}
