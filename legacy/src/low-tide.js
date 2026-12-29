// One impression belongs to the instant the reader pulls the handle.
// The copy desk reads a snapshot. Taking a sheet never writes to the ledger.
import {colours,blockprint} from './news-woodcut.js';
import {stream} from './north-plan.js';
const {paper,teal,ink,red,ochre}=colours;
const {PI,min,max}=Math;
export function copyDesk(s){
   const {first,arrivals,signed,west,east}=s,workers=first==='crew';
   let headline,body,beat,photo;
   if(!first){
      headline='一班「空车」，为什么有六张椅子？';
      beat='北缝站';
      photo='过去，出站的工人总把靠窗那张让给最后一个下班的人。';
      body=[
        '车一过湖，十二号线就少报了一站。班表把北缝开出的车写成「回空」。听说下次换班表，连那一排折椅也要拆了。',
        '记者去西堤问过修闸的人。末班的六张打卡纸，刚好塞满一只手套。晴棚也有一张出货单，时刻栏里写着同一个数。',
        '拣菜员说，椅子一翻，正好空出六个筐位。她父亲每晚坐靠窗那把。'
      ];
   }else if(!arrivals){
      headline=workers?'先接六个下夜班的人，菜再等一班':'先把菜运过湖，北岸留了一盏暖灯';
      beat='北岸发车';
      photo=workers?'向着金塔的那面窗，隔着玻璃能看见一件旧工衣。':'第一批货已装好。往常放手套的地方，露出一角蓝筐。';
      body=[
        '两张单子在北缝值班室碰了头。今晚，值班员把一趟回空车拆成两趟接驳，先后都往金塔去。',
        workers?'西堤的工人先上车。锁扣轻轻一掰，六张椅子就放了下来。晴棚把菜筐搬到背阴的格架上，等车回来。':'晴棚的菜先上车。站台上还剩六个人。值班员把取暖器转了半圈，朝着候车椅，把手柄留在外头。',
        '餐窗已经把炉火调小。等南站发回第一张签条，才知道谁先赶上了早饭。'
      ];
   }else if(arrivals===1){
      headline=workers?'六双手套到站，第一口吃的是面包':'菜已下锅，餐窗还扣着六只碗';
      beat='南站首签';
      photo=workers?'南站坡下，刻着一划的铜钩上晾着约克的手套。':'南站坡下，刻着一划的铜钩上挂着一只蓝筐盖。';
      body=workers?[
        '六个人在金塔南站接收台北边坐下。约克刚挂好手套，蓝塔餐窗送来的面包就到了。',
        '「趁边上还是脆的，吃吧。」这是妮玛捎来的话。她平常把面包留到最后，给赶不上头锅汤的人。',
        '晴棚的六只筐还在下一班的单子上。约克慢慢掰着手里那一份，他准备留一半，等汤。'
      ]:[
        '南站来电，晴棚的第一批菜已经送到蓝塔。妮玛把蓝筐上的封条递还给搬运工，转身揭开了锅盖。',
        '餐窗边上倒扣着六只碗。有人走来想拿，她指了指北边。「这一排有人了。」',
        '第二班车接西堤下夜班的工人。拣菜员的父亲也在那班车的名单上。'
      ];
   }else{
      headline=workers?'最后一块面包，留给送筐的人':'等到最后一个人，六只碗一起翻过来';
      beat='两班收齐';
      photo=workers?'先下车的是西堤夜班。第二趟，六张椅子又变成了货架。':'去时装了六筐菜。车回到北岸，工人把折椅一张张放了下来。';
      body=workers?[
        '金塔南站收到了两张签条。第一张跟着工人的手套，第二张夹在晴棚送来的蓝筐上。',
        '汤送到的时候，约克已经把面包掰成一小堆。他从掌心拣了一块蘸汤吃。最后一块推到桌子那头，等送筐的人回来拿。',
        '从前贴着「回空」两个字的班表上，今晚有人画了一只碗，碗沿冒着三道热气。'
      ]:[
        '晴棚的菜在北缝上车，到金塔南站卸下，再转送蓝塔。汤好了，六只碗还扣在餐窗前。',
        '最后坐下的是拣菜员的父亲。他认得这一锅菜，女儿下班回家时，袖口偶尔还夹着一片叶子。',
        '妮玛说，给这班人盛了这么多年汤，今天头一回，六只碗可以一起翻过来。'
      ];
   }
   const report=signed?'北缝回到报站里':arrivals?'北窗在等回音':first?'南站等第一张签条':west&&east?'两张单子都找到了':east?'从晴棚到西堤':west?'西堤下班以后':'过磅厅的两种数';
   const wire=signed?'北窗回了一短一长。今晚，车里的孩子听见了「北缝」两个字，问下一趟能不能在那儿下车。':
     arrivals?'从环岛北侧搭直梯去金塔六十二层，北窗那儿能听见报站缺掉的地方。南站的声音已经传上去了。':
     first?'出过磅厅东门，过绿桥沿灯带直走，先别上坡。弯廊里有两只铜钩。看铜钩下的刻痕，一划先到，两划随后。手套是西堤的，蓝筐盖是晴棚的。':
     west&&east?'两岸的钟没走错。北缝站的值班员摊开了新班表，货架和折椅共用一排锁扣，得分两趟走。':
     east?'出货单上的时刻跟西堤放班重了。沿湖往西边去，找泵室门口那台还能响三声的打卡机。':
     west?'打卡纸上写着收工的时间。湖东晴棚还存着一张出货单，抄写员建议把两张薄纸对着光看。':
     '铜秤的正面刻着六只空架的重量，背面还有一排小字。过磅员说，后来大家给空架添了椅子。';
   return {headline,beat,body,photo,wire,report,first,
      ready:signed,id:!first?'notice':first+'-'+arrivals+(signed?'-return':''),
      issue:beat+(signed?' · 北窗回电':''),serial:first?'N'+String(s.cycle).padStart(2,'0')+'   /   '+arrivals+(signed?'B':'A'):'NORTH   /   12'}
}
export function frontPage(s,scale=2){
   const copy=copyDesk(s),a=document.createElement('canvas');
   a.width=1600*scale;a.height=1000*scale;
   const c=a.getContext('2d',{alpha:false,willReadFrequently:true});
   c.scale(scale,scale);
   const song='SimSun,"Songti SC","Noto Serif CJK SC",serif',sans='"Microsoft YaHei","PingFang SC",sans-serif';
   const news='Georgia,"Times New Roman",serif',code='"Courier New",monospace';
   const fill=(x,y,w,h,t=ink)=>{c.fillStyle=t;c.fillRect(x,y,w,h)};
   const line=(x,y,w,t=ink,h=2)=>fill(x,y,w,h,t);
   function txt(str,x,y,size,font=sans,colour=ink,w=400,align='left',maxW=1550){
      c.fillStyle=colour;c.font=w+' '+size+'px '+font;c.textBaseline='alphabetic';c.textAlign=align;c.fillText(str,x,y,maxW)
   }
   function prose(segments,x,y,width,n,leading,limit){
      const lines=[];
      function split(s){
         const parts=[];let row='',p='';
         const units=s.match(/[0-9A-Za-z]+|./gu)||[];
         for(let i=0;i<units.length;i++){
            const v=units[i];
            const tail=units[i+1]||'';
            const keep=/[，。？！、：」”）》]/.test(tail)||/[「“《（]/.test(v);
            if(c.measureText(row+v+(keep?tail:'')).width>width&&row){
               if(/[，。？！、：」”）》]/.test(v)){p=row.slice(-1);row=row.slice(0,-1)}
               parts.push(row);row=p;p=''
            }
            row+=v
         }
         if(row)parts.push(row);
         return parts
      }
      for(let i=n;i>=18;i-=.5){
         c.font='500 '+i+'px '+sans;
         const q=segments.map(split);
         const lead=leading*i/n;
         const height=(q.flat().length-1)*lead+(q.length-1)*10;
         if(height>limit&&i>18)continue;
         for(const section of q){
            for(const row of section){lines.push(row);txt(row,x,y,i,sans,ink,500,'left',width);y+=lead}
            y+=10
         }
         return {lines,size:i,final:y-10-lead}
      }
   }
   fill(0,0,1600,1000,paper);
   line(52,32,1496,ink,3);
   txt('LOW TIDE',44,136,120,news,ink,900,'left',605);
   c.save();c.translate(715,95);c.rotate(-.38);
   for(const r of [43,33,15]){
     c.beginPath();c.arc(0,0,r,0,PI*2);c.fillStyle=r===33?paper:red;c.fill()
   }
   fill(-66,-5,132,10,paper);fill(-65,0,130,4,ink);fill(-55,9,110,3,ink);
   c.restore();
   txt('潮 落 早 报',790,124,78,song,ink,900,'left',404);
   fill(1229,55,2,77);
   txt('MERIDIAN   /   WEIGH HOUSE',1548,74,21,code,teal,700,'right',294);
   txt('金塔旧过磅厅   ·   夜班特刊',1548,121,25,sans,ink,700,'right',294);
   line(52,155,1496,ink,7);line(52,168,1496);
   fill(54,193,162,54,red);
   txt('十二号线',135,231,31,sans,paper,800,'center');
   txt(copy.headline,245,240,58,song,ink,900,'left',1053);
   txt(copy.serial,1548,214,23,code,teal,700,'right',208);
   txt('04:53   /   早 班',1548,245,21,sans,ink,700,'right',210);
   line(52,265,1496,ink,2);
   blockprint(c,54,284,859,425,copy.first);
   txt('木刻',55,744,21,sans,red,800);
   txt(copy.photo,123,744,23,sans,ink,500,'left',795);
   fill(939,284,2,470,ink);
   txt('驻站通讯   /   '+copy.beat,965,316,29,sans,teal,750);
   txt('DISPATCH',1548,314,22,code,teal,700,'right');
   line(966,334,582,teal,2);
   const body=prose(copy.body,966,379,578,26.5,41,361);
   line(52,771,1496,ink,4);
   fill(811,796,1.6,145);
   txt('湖岸来信',55,825,26,sans,red,750);
   txt(copy.report,193,825,33,song,ink,850,'left',545);
   const left=prose([copy.wire],55,871,727,24.5,35,71);
   txt('街角',839,825,26,sans,red,750);
   txt('第八片铜皮',931,825,33,song,ink,850);
   const right=prose(['修钟铺原想用旧铜皮补屋顶，徒弟却折出一朵莲花。想听它合拢的声音，穿过大厅西南角的小门，沿水声往雨庭走。'],839,871,703,24.5,35,71);
   c.save();c.translate(1436,810);c.rotate(-.032);c.strokeStyle=copy.ready?teal:red;c.lineWidth=2.5;
   c.strokeRect(-94,-22,188,45);
   txt(copy.ready?'北 窗 已 回 电':'环 岛 东 门 印',0,10,24,song,copy.ready?teal:red,800,'center',169);
   c.restore();
   line(54,961,1493,ink,2);
   const rand=stream(91327);
   for(let j=0;j<14070;j++){
      const u=rand(),w=rand(),v=rand(),dark=rand()>.46;
      c.globalAlpha=.028+v*.067;
      fill(1600*u,w*1000,.43+1.41*v,.492+rand()*1.366,dark?ink:paper)
   }
   c.globalAlpha=1;
   return {canvas:a,...copy,typeset:{body,left,right}}
}
