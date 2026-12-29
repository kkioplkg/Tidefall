import {ink} from './lettering.js';

const paper='#f6ead4',navy='#182938',blue='#20565f',teal='#178482',
      sea='#89c3ac',gold='#ffa959',red='#c94834',white='#fff0cd';
const tau=Math.PI*2;
function studio(g){
 const line=(c,n,d)=>{g.lineWidth=n;g.strokeStyle=c;g.stroke(new Path2D(d))};
 const fill=(c,d)=>{g.fillStyle=c;g.fill(new Path2D(d))};
 const disc=(c,x,y,r,b=r,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,b,a,0,tau);g.fill()};
 const ring=(c,x,y,r,n)=>{g.lineWidth=n;g.strokeStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.stroke()};
 const rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const at=(x,y,s,r,fn)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);fn();g.restore()};
 const star=(c,x,y,r)=>at(x,y,r,0,()=>fill(c,'M0-1L.18-.19 .88 0 .2.2 0 1-.2.2-.88 0-.18-.19Z'));
 const mark=(c,x,y,size,angle)=>at(x,y,size,angle,()=>{
   fill(c,'M-13 4C-30 2-34 23-19 22Q-1 15 15 22C31 28 33 6 16 4Q0-20-13 4Z');
   for(const s of [-1,1]){
      disc(c,11*s,-17,6.9,10,.22*s);
      disc(c,25*s,-6,6,9,.36*s)
   }
 });
 return {line,fill,disc,ring,rect,at,star,mark}
}
export function impression(g,x,y,s,kind,tilt=0){
 const reply=kind===2,main=reply?teal:red,shade=reply?blue:'#983228';
 const {line,fill,disc,ring,rect,at,star,mark}=studio(g);
 at(x,y,s,tilt,()=>{
   rect('#e5cfad',-110,-144,220,288);rect(main,-102,-136,204,272);
   for(let i=0;i<14;i++)for(let x of [-110,110])disc(paper,x,-140+i*21.6,6);
   for(let i=0;i<11;i++)for(let y of [-144,144])disc(paper,-110+i*22,y,6);
   rect(shade,-95,-129,190,258);
   rect(main,-93,-127,186,254);
   rect(shade,-93,-127,186,28);
   ink(g,'mono',reply?'SOUTH QUAY':'NORTH BANK',0,-112,12.9,paper,154,7);
   disc(gold,8,-20,67);
   for(let i=0;i<8;i++)rect(main,-69,17+i*5,145,.3+i*.37);
   if(reply){
     // Flicker's seal.
     fill(navy,'M-61 28Q-69 2-55-17L-58-71Q-36-62-24-42Q-4-49 19-45L49-70L53-21Q72-4 65 26Q47 55 0 57Q-42 55-61 28Z');
     fill(white,'M-46 31Q-43 9-32 7L-15 3Q-8-18 2-20Q10 0 20 7Q36 7 44 36Q14 66-30 47Z');
     fill(red,'M48-64L52-19Q30-36 18-35Z');
     fill('#f28a46','M-55-65L-38-50L-53-25Z');
     for(const k of [-1,1]){
       disc(k===1?gold:sea,29*k,-5,10,9);
       disc(navy,29*k,-5,4,8);disc(white,29*k+3,-8,2);
       for(let h=0;h<3;h++)line(white,1.72,'M'+19*k+' '+(20+5*h)+'l'+59*k+' '+(-11+10*h))
     }
     fill(red,'M-8 14H8L0 21Z');line(navy,2.1,'M0 21v6q6 5 10 0M0 27q-6 5-10 0')
   }else{
     for(const [a,h,w] of [[-88,8,19],[-67,-12,23],[-41,9,24],[-15,-36,19],[10,-19,34],[45,4,14],[60,-21,11],[77,1,15]])
       rect(navy,a,h,w,56-h);
     fill(white,'M-91-14L83-81L6 16L-17-23Z');
     fill(blue,'M-17-23L83-81L-3-10L-4 29Z');
     fill(sea,'M-4 29L-3-10L9 7Z');
     line(main,5,'M-71-22L-25-31M-1-3L8 7');
     for(let [u,v,w] of [[-69,-56,13],[-42,-69,7],[67,-3,9]])star(white,u,v,w)
   }
   ink(g,'narrow',reply?'07':'09',-59,94,44,white,52,4);
   ink(g,'mono','AIR',5,85,14,white,57,10,{align:'left'});
   ink(g,'mono','MAIL',5,106,14,white,73,7,{align:'left'});
   at(-37,138,1,-.216,()=>{
     g.globalAlpha=.82;
     ring(navy,0,0,79,4);ring(navy,0,0,73,1.8);
     ink(g,'mono','PORT',0,-50,14,navy,60,4);
     if(reply)mark(navy,0,-1,.97,.03);
     else {
       ink(g,'narrow','04 53',0,-1,33,navy,103,8);
       line(navy,2.3,'M-53-26H53M-53 23H53')
     }
     ink(g,'mono','ORBIT',0,49,13.4,navy,70,5);
     for(let i=-1;i<=1;i++)line(navy,2.6,'M78 '+(17*i)+'q20-8 42 0t42 0t42 0')
   })
 });
}

// The die from the counter is used here too. There are four handwritten
// notes. The last one is readable even after the two contact prints roll off.
export function envelope(state){
 const canvas=document.createElement('canvas');
 canvas.width=2100;canvas.height=1312;
 const g=canvas.getContext('2d'),{rect,disc,mark,at,star,line,fill}=studio(g);
 rect(paper,0,0,2100,1312);
 for(let j=0;j<42;j++){
    const x=j*65-32;
    for(let y of [0,1284])fill(j%2?blue:red,'M'+x+' '+y+'h34l-16 28h-34Z')
 }
 for(let i=0;i<28000;i++){
   const a=i*3490.546041%2100,b=116.7*i*i%1312;
   rect(i%3?'#85552d11':'#fff6ce81',a,b,1+(i%3)*.82,1.1)
 }
 // An engraved view of the journey, printed with two plates.
 g.save();g.translate(91,100);g.beginPath();g.rect(0,0,677,1008);g.clip();
 rect(blue,0,0,678,1009);disc(gold,413,454,342);
 for(let i=0;i<64;i++)rect(red,46,448+i*5.5,700,.2+i*.084);
 at(411,436,1,-.37,()=>{
    g.lineWidth=5;g.strokeStyle=paper;g.beginPath();g.ellipse(0,0,511,75,0,0,Math.PI);g.stroke()
 });
 disc(white,133,104,37);disc(blue,143,94,35);
 for(let i=0;i<70;i++){
   const u=i*767.62%644+21,v=i*617.28%375+24;
   if(Math.hypot(u-413,v-454)>359)star(paper,u,v,i%5?2.47:7.8)
 }
 for(const [x,y] of [[-44,351],[433,209],[326,498]]){
   at(x,y,.89,0,()=>{fill(paper,'M0 0H57Q69-17 91-12Q115-44 148-12Q169-17 192 0H335V4H0Z');rect(paper,11,11,177,2)})
 }
 for(let j=0;j<2;j++){
   const c=j?navy:teal;
   for(let i=0;i<33;i++){
     let h=69+Math.sin(i*4989.77+j)**2*(j?122:202);
     rect(c,i*21,751-h,19,h);
     if(i%4===0)rect(c,i*21+7,735-h,3,h)
   }
 }
 for(const [x,y,w] of [[171,425,58],[246,340,83],[335,483,47],[421,369,40]]){
   g.save();g.translate(x,y);
   fill(navy,'M0 400V65L'+w*.33+' 0L'+w+' 35V400Z');
   line(gold,3,'M5 400V72L'+w*.35+' 11L'+(w-5)+' 41V400');
   for(let y=82;y<390;y+=19)rect(gold,12,y,w*.41,4);
   g.restore()
 }
 rect(teal,0,727,678,290);
 for(let i=0;i<146;i++)rect(i%3?blue:gold,i*782.38%700,732+i*53.11%221,i%53+2,2.8);
 for(let i=0;i<10;i++){
    const x=28+69*i;
    rect(navy,x-4,824,9,243);
    fill(navy,'M'+x+' 759l19 52-19 31-19-31Z');disc(navy,x,827,10)
 }
 rect(navy,0,864,678,15);rect(navy,0,950,677,58);
 ink(g,'mono','THE   EMBANKMENT',334,978,19,white,419,10);
 g.restore();
 ink(g,'narrow','TIDEFALL',302,1165,51,navy,418,7);
 ink(g,'mono','04 53',684,1161,22,blue,155,6);
 line('#d2b596',2,'M856 98V1202');
 // The two actual postmarks are collected in either order.
 for(const [i,x] of [[1,1582],[2,1856]]){
   if(i&state)impression(g,x,249,.982,i,i===1?-.056:.059);
   else {
     g.save();g.setLineDash([6,5]);g.strokeStyle='#bc966e';g.lineWidth=2;g.strokeRect(x-104,105,208,282);g.restore();
     ink(g,'mono',i===1?'09':'07',x,201,43,'#a5815d',86,5);
     ink(g,'mono',i===1?'NORTH':'SOUTH',x,277,18,'#a5815d',121,5)
   }
 }
 ink(g,'narrow','AIR MAIL',1149,159,72,red,375,6,{slant:.09});
 ink(g,'mono','P O R T    C I N E M A',1149,235,17,navy,379,2);
 for(let y of [282,292,302])rect(red,962,y,372,2);
 const rows=[
   ['给第一次路过的人，','今晚我剪掉了一个镜头。','信封飞到江心，有人伸手去接，','差一点，纸飞机就落在手里。','你愿意帮我把这一格补上吗？'],
   ['给从南环飞来的人，','去信到了，翅膀上还有一小滴水。','小闪醒了，正把它往椅背下藏。','我替它叠了封回信，用的是蓝纸。','从金塔往南飞时，记得看看窗外。'],
   ['给从金塔飞来的人，','回信比去信先到，怪事。','小闪昨晚在银幕前按了一个爪印，','我就把那一格胶片剪成了邮票。','你再飞一趟吧，看看去信在哪儿。'],
   ['给陪纸飞机过江的人，','我把去信和回信接在了一起。','一只手都没入镜，可那条河上，','终于有两个人在互相等信了。','七号座旁边的位子留给你。']
 ][state];
 function write(s,x,y,sz,col){
   g.fillStyle=col;g.font=sz+'px "KaiTi","STKaiti","Microsoft YaHei UI",sans-serif';g.letterSpacing='2px';g.fillText(s,x,y,1020)
 }
 for(let j=0;j<rows.length;j++)write(rows[j],960+(j?28:0),529+96*j,46,navy);
 ink(g,'brush','Lux',1783,1028,57,red,196);
 mark(navy,1921,999,1.42,-.36);
 line('#baa886',1.5,'M959 1094H1988');
 write(['南环起飞按 O，在江上按 R 拍下纸飞机。','从 Downtown 起飞按 O，在江上按 R。','从南环起飞按 O，在江上按 R。','带底片去身后的 PAPER MOON 冲印吧。'][state],961,1163,32,blue);
 return canvas
}
