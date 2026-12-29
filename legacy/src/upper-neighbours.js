import {planShift} from './shift.js';

// A recording on the upper floor and a family waiting on the bridge
// link the two lifts. No conversation has to be visited in a set order.
const lines={
 Neris:['蓝厅 · 下班路上','我妹妹不肯在楼下等。她喜欢看这座桥从蓝色一点一点变成金色。','我答应陪她去上面看一眼。一直走到暖光的那头，换一趟电梯就到了。'],
 Bryn:['连桥 · 等姐姐','我姐每次说「再等五分钟」，都够我从这里走到对面再走回来。','我没催她。这么好的天，应该慢一点过才对。'],
 Otis:['连桥 · 散步','我发现过桥的时候不能低头看脚。得看前面那扇窗，才像在天上走。','上次我妈跟我走到一半才发现，下面那辆车就是我们的。'],
 Lark:['金塔 · 悬鱼作者','我小时候趴在渡船上看水，突然游过去一片影子。它拐弯时，翅尖是金色的。','我做了好几次都不像。后来我爸说，水底下的鱼不会有那么多棱角。可这是我记得的那条。'],
 Arun:['金塔 · 旧渡口的邻居','小时候我把小船拴在那座桥旁边。桥还在，岸边那棵树长得快认不出来了。','有一回我们在水上等到天亮，谁都没说话。过了几十年，想起那天还是觉得高兴。'],
 Pia:['金塔 · 随身听','这面录的是旧渡口，背面不小心录进了我爸打呼噜。','我小时候嫌他吵。现在每次听完这面，总忍不住翻过去，再听一遍。']
};
const {sin,cos}=Math;
export function upperNeighbours(scene,actors){
 for(const q of scene.userData.observatory?.people||[]){
   const {x,y,z,yaw,name,hall,style,chair=0,end}=q;
   const id=actors.length,[role,line,reply]=lines[name];
   const a=end?planShift([name,'local',role,line,reply,'',[x,z],end],id):{
    id,name,role,line,reply,x,z,yaw,job:'local',signal:'',period:32,offset:0,until:0,speed:0,stride:0
   };
   const cycle=a.sample;
   Object.assign(a,{hall,chair,style,y:y+.015,fixed:true});
   a.sample=t=>{
     if(a.atWindow)return a;
     a.lookYaw=a.lookPitch=0;
     if(cycle){cycle(t);return a}
     a.yaw=yaw;
     const beat=cos(t*.417+id);
     a.act=beat>.74?'wrist':'idle';
     a.lookYaw=.32*sin(.71*t+id);
     if(name==='Pia'){
       a.lookPitch=.14+.085*sin(t*3.19);
       a.lookYaw=.14*sin(t*.804);
     }else if(name==='Arun'){
       a.lookPitch=.17+.096*cos(.494*t);
       if(beat<-.57)a.act='watch'
     }else if(name==='Lark'){
       a.lookPitch=-.14-.19*(beat+1)*.5;
       a.lookYaw=.34+.16*sin(.58*t);
     }else if(name==='Bryn'){
       a.lookYaw+=.46*sin(.334*t);
     }
     return a
   };
   actors.push(a)
 }
}
