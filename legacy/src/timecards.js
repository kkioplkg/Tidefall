import {ink} from './lettering.js';

// Pages from a municipal time book. They can be read without starting
// or changing the allowance vote or knowing any of the residents.
export const rota=[
  ['01','03:16','南泵房','01    /    PUMP HOUSE','南泵房的底窗炸了。第一班赶去的人没带工具，都带了自家的门板。木工把门板一块块竖在水里，钉成一道堰。','我家那块好认，挨着锁眼有道磕痕。'],
  ['19','05:04','临时宿舍','19    /    DORMITORY','修到第十九夜，工人罢工两小时，要求保留一部让居民坐的电梯。留守的人守着水泵。洗衣房借出一台烘干机，排队的家属把湿鞋塞了进去。','两小时怎么算？照算。你看这里有手印。'],
  ['47','04:53','金塔南窗','47    /    SOUTH GLASS','最后一道闸合上时，川流的声音突然停了。大家听见河对岸的船铃。那天清晨签下的协议，把金塔六十层和六十二层留给了两岸的人。','我跟房东要回了那块门板。没舍得装回去。']
];
const colours=['#8b3435','#245a64','#2a4460'];
export function impression(i){
 const [n,time,,caption]=rota[i],bg='#e2c697',p=colours[i],red='#9c4933',dark='#362e32';
 const c=document.createElement('canvas');c.width=1200;c.height=720;const g=c.getContext('2d');
 const word=(face,s,x,y,h,w,col=dark,tr=6)=>ink(g,face,s,x,y,h,col,w,tr);
 const bar=(x,y,w,h,col=p)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const arc=(x,y,r,k,col)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle=col;g.lineWidth=k;g.stroke()};
 bar(0,0,1200,720,bg);
 let a=7300+i;
 // Repeatable pulp flecking, so the keepsake and the in-room proof match.
 for(let j=0;j<48600;j++){
   a=a*16807%2147483647;const x=a%1200;
   a=a*16807%2147483647;bar(x,a%720,2+(a%3),1,j%2?'#a4703b1a':'#f9faf239')
 }
 bar(36,28,1130,5);bar(36,682,1130,5);bar(36,154,1130,3);bar(36,163,1130,2);
 word('narrow','THE  TIDE  WORKS',333,90,64,552,p);
 word('mono','UNIT   7B   /   THIRD  WATCH',903,71,21,434,p);
 word('mono','HOURLY    REGISTER    /    MAREA',902,116,17,450,p);
 word('parallel',n,207,309,208,264,p,2);
 word('mono','NIGHT',207,455,20,197,p);
 bar(394,198,3,282);bar(416,333,719,2);
 word('narrow',caption,693,247,44,500);
 word('mono','MERIDIAN    /    PUBLIC    ACCESS',690,298,17,493,p);
 for(const [x,t,v] of [[495,'OUT',time],[664,'TIDE',['HIGH','LOW','FALL'][i]],[847,'LINE','04']]){
   word('mono',t,x,376,21,99,p);word('mono',v,x,434,36,v.length>3?138:105)
 }
 g.save();g.translate(1038,374);g.rotate(-.293);
 arc(0,0,97,6,red);arc(0,0,87,2,red);arc(0,-22,28,3,red);
 for(const s of [-1,1])bar(-66,27*s,132,3,red);
 bar(-74,-21,148,45,bg);
 word('narrow','FILED',0,2,34,134,red);word('mono','7B',0,52,17,43,red);
 g.restore();
 bar(36,510,1130,2);word('mono','PASSAGE   GRANTED',251,618,26,364,p);
 word('mono','60    +    62    /    BOTH    BANKS',249,568,18,377,p);
 for(let j=0;j<47;j++){
   const x=505+13*j+Math.floor(j/10)*6;
   bar(x,548,8,72,j<Number(n)?p:'#be9e6b');
   if((j+1)%10===0||j===46)word('mono',String(j+1),x,646,14,26,p);
 }
 for(let j=0;j<4;j++){let x=278+97*j;bar(x,0,51,17,'#a58a58')}
 return c
}
export function takePrint(day){
 const src=impression(day),a=document.createElement('a');
 a.download='Tidefall-Night-'+rota[day][0]+'.png';a.href=src.toDataURL('image/png');a.click()
}

export function register(){
 let day=2,origin=-1000,when=-1000,carry=0;
 return {
   press(d,t){day=d;origin=t;when=-1;carry=0},
   // Wait while the document covers the press. Its first visible stroke
   // starts when the player puts the reading sheet down.
   run(t,reading=false){
     if(t<origin)when=-1000;
     if(when===-1&&!reading)when=t;
     const u=when===-1?-1:t-when;
     if(when>=0&&u>=.61)carry=day+1;
     const a=Math.max(0,Math.min(1,u/.49,(1.341-u)/.62));
     return {day,down:a*a*(3-2*a),issued:carry,out:u<0?0:Math.max(0,Math.min(1,(u-1.247)/.709))}
   }
 }
}
