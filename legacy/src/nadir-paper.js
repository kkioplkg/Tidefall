import {flights} from './nadir-service.js';
import {ink} from './lettering.js';
import {random} from './sky.js';

export function ticketPlate(f,seen,idx){
 const c=document.createElement('canvas');c.width=2400;c.height=1500;
 const g=c.getContext('2d'),rand=random(3129+idx*79),tau=2*Math.PI;
 const cream='#fff0c8',night='#0a1e29',black='#071524',cyan='#87e5db',red='#b83c2d';
 const color=f.primary;
 const pen=(s,x,y,h,w,col,face='narrow',track=7)=>ink(g,face,s,x,y,h,col,w,track);
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const line=(a,b,c,d,w,col)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.lineWidth=w;g.strokeStyle=col;g.stroke()};
 const circle=(x,y,r,col,w=0)=>{g.beginPath();g.arc(x,y,r,0,tau);if(!w){g.fillStyle=col;g.fill()}else{g.lineWidth=w;g.strokeStyle=col;g.stroke()}};
 const path=(s,col)=>{g.fillStyle=col;g.fill(new Path2D(s))};
 rect(0,0,2400,1500,black);
 for(let i=0;i<90;i++){
   const x=(i-23)*86;
   line(x,0,x+512,1500,2,'#1a2b39');
 }
 pen('T I D E F A L L     /     N A D I R',516,115,38,713,cream,'mono',0);
 pen('O B S E R V A T I O N     S E R I E S',1833,115,28,756,cyan,'mono',0);
 // Die-cut outline and the perforated, retained portion of the ticket.
 g.save();g.shadowColor='#03070d';g.shadowOffsetX=10;g.shadowOffsetY=16;g.shadowBlur=64;
 g.beginPath();g.roundRect(139,203,2122,1095,38);g.fillStyle=cream;g.fill();g.restore();
 const border=1852;
 g.save();
 g.beginPath();g.roundRect(139,203,2122,1095,38);g.clip();
 const gradient=g.createLinearGradient(0,203,0,1148);
 gradient.addColorStop(0,night);gradient.addColorStop(.45,f.dark);gradient.addColorStop(1,color);
 rect(139,203,1713,733,gradient);
 for(let j=0;j<270;j++){
   const x=rand()*1702+144,y=rand()*662+203;
   circle(x,y,.7+2.2*rand(),j%4?'#d6ddd98a':cream);
 }
 // A handbuilt print of the same two-duct launch crossing the limb.
 const x=1386,y=607;
 const sun=g.createLinearGradient(0,353,0,883);
 sun.addColorStop(0,cream);sun.addColorStop(.5,color);sun.addColorStop(1,f.dark);
 circle(x,y,309,sun);
 for(let j=0;j<19;j++)rect(1031,542+j*16,676,.9+.517*j,f.dark);
 g.lineWidth=3;g.strokeStyle=cream;
 for(let j=0;j<3;j++){
    g.beginPath();g.ellipse(1387,583,502+15*j,158+14*j,-.317,-.37,2.57);g.stroke()
 }
 g.save();g.translate(1399,529);g.rotate(.29);
 for(const s of [-1,1]){
   g.save();g.scale(s,1);
   path('M0 -190 L23 -158 L44 -89 L52 -21 L188 -3 L244 62 L224 67 L60 38 L31 101 L102 161 L84 171 L20 146 L0 164Z',night);
   path('M94 -13 L129 -45 L157 -33 L166 49 L141 75 L102 74 L89 48Z',night);
   path('M100 68 L150 68 L137 186 L119 260Z',cream);
   path('M111 75 L139 75 L123 172Z',color);
   path('M0 -127 L19 -117 L23 -86 L0 -99Z',cream);
   g.restore()
 }
 g.restore();
 for(let j=0;j<3;j++){
   let a=139;
   while(a<1852){
     const w=27+62*rand(),h=86+rand()*149-j*49;
     rect(a,929-h,Math.min(w,1852-a),h,[f.dark,'#162635',night][j]);
     if(rand()<.29)rect(a+.66*w,913-h,4,33,night);
     for(let k=0;k<19&&k*11<h-13;k++)if(rand()<.47)rect(a+9,925-h+k*11,w*.46,3,idx===1?cream:color);
     a+=w+rand()*9;
   }
 }
 rect(139,918,1713,18,night);
 pen('NADIR',458,333,106,467,cream,'arcade',9);
 pen('P L A N E T A R Y    T E R M I N A L',466,435,26,473,color,'mono',0);
 line(232,493,877,493,3,color);
 pen('NDR',373,581,98,264,cream,'narrow',3);
 line(554,578,649,578,9,color);path('M629 548 L673 578 L629 608Z',color);
 pen(f.code,843,581,98,264,cream,'narrow',3);
 pen(f.name,557,690,39,623,cream,'mono',19);
 rect(1852,203,416,193,color);
 pen(f.id,2054,298,104,239,night,'arcade',5);
 pen('DECK',2054,478,39,194,night,'mono',14);
 pen('03',2052,615,171,245,night,'narrow',3);
 line(1923,747,2192,747,3,night);
 pen('RUNWAY',2054,807,36,223,night,'mono',10);
 pen('18',2054,928,129,184,f.dark,'narrow');
 for(let j=0;j<71;j++){
   rect(1912+j*4.02,1049,1.1+rand()*2.71,103,night)
 }
 pen('ND 18  /  '+f.id,2054,1211,26,275,night,'mono');
 const coords=[259,435,611];
 flights.forEach((s,j)=>{
    const x=coords[j]+43,y=1115;
    const col=seen.includes(j)?red:'#33241b4f';
    g.save();g.translate(x,y);g.rotate((.5-rand())*.58);
    for(const r of [72,81])circle(0,0,r,col,4);
    pen(s.id,0,0,42,105,col,'narrow',1);
    pen(s.code,0,-45,14,56,col,'mono');
    pen(seen.includes(j)?'SEEN':'OPEN',0,43,13,66,col,'mono');
    g.restore();
 });
 pen('OBSERVATION PASS',1316,1048,59,751,night,'narrow',14);
 pen('CORMORANT     /     SOUTH   FIELD',1316,1151,33,768,f.dark,'mono',4);
 line(923,1216,1709,1216,4,night);
 rect(border-3,220,6,1061,'#07152422');
 for(let j=0;j<48;j++)rect(border-3,223+j*23,6,13,black);
 for(let i=0;i<37433;i++)rect(139+rand()*2122,203+rand()*1095,1+rand()*3,rand()*2.8,i%2?'#210f1e15':'#fcffe015');
 g.restore();
 for(const y of [204,1298])circle(border,y,31,black);
 pen('SOUTH    BANK       /       04  53',499,1391,31,674,cream,'mono');
 pen('0'+seen.length+'     /     03',1992,1388,41,374,cyan,'arcade');
 return c.toDataURL('image/png')
}
