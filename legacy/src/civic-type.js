import * as T from 'three';
import {ink} from './lettering.js';

// Enamel inserts and small working displays, laid out in the game's five
// existing outline faces. Addresses share the same pierced arc on both piers.
export function civicType(){
 const c=document.createElement('canvas');c.width=c.height=2048;
 const g=c.getContext('2d'),tiles={};
 const cream='#ffefd1',sand='#fbb363',mint='#76ecdd',sky='#7bc7ee',snow='#def4ff';
 function panel(id,x,y,w,h,base,paint){
   g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
   g.fillStyle=base;g.fillRect(0,0,w,h);
   paint(w,h);g.restore();
   tiles[id]=[(x+1)/2048,1-(y+h-1)/2048,(x+w-1)/2048,1-(y+1)/2048]
 }
 const word=(face,s,x,y,h,c,w,tr=4,slant=0)=>ink(g,face,s,x,y,h,c,w,tr,{slant});
 const small=(s,x,y,w,c=cream,h=19)=>word('mono',s,x,y,h,c,w,10);
 const bar=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 function circle(x,y,r,c,l=0,start=0,end=Math.PI*2){
   g.beginPath();g.arc(x,y,r,start,end);
   if(l){g.lineWidth=l;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}
 }
 function seal(x,y,r,col){
   g.save();g.translate(x,y);g.scale(r/100,r/100);
   circle(0,0,96,col,3);circle(0,0,73,col,8,.43,Math.PI-.43);
   circle(0,0,73,col,3,Math.PI+.33,Math.PI*2-.33);
   circle(0,-8,33,col,6,Math.PI,2*Math.PI);
   for(let i=0;i<3;i++)bar(-58+i*8,4+11*i,116-16*i,4,col);
   circle(0,-55,6,col);g.restore()
 }
 panel('assembly',0,0,1536,260,'#102333',()=>{
  seal(141,130,106,sand);
  word('parallel','NIGHT ASSEMBLY',846,111,111,cream,1119,6);
  small('M E R I D I A N      /      P U B L I C   G A L L E R Y',841,207,1097,mint,21);
  for(let i=0;i<12;i++)bar(1454,27+i*18,i%3===0?52:22,6,i%3?mint:sand)
 });
 panel('floor60',1536,0,512,260,'#102333',()=>{
  word('narrow','60',259,105,148,sand,243);small('PUBLIC FLOOR',257,210,244,snow,19);
  for(let s of [31,456])for(let j=0;j<6;j++)bar(s,31+j*34,20,6,mint)
 });
 const strips=[
   ['gates','ASSEMBLY','60    /    NIGHT SESSION',sand],['sky','RIVER GALLERY','62     /    SKYBRIDGE    08',mint],
   ['lantern','OROS','PLANET  WINDOW   60',sky],['archive','LEDGER','HOUSEHOLD   ACCOUNTS',sand],
   ['aboard','FIRST FERRY','04  53    /   OLD HARBOUR',sky],['galley','Last Bowl','SAPPHIRE   /   NO. 8',sand],
   ['transit','PIER  04','NIGHT FARES    /    WEST',sky],['atHome','ROOM  17','HOUSING   COOPERATIVE',mint],
   ['voices','WIRE ROOM','THE  PORT  RECORDINGS',mint],['poll','SEAT 12','RESIDENT    /    ROWAN',cream],
   ['assemblyUp','60    /    62','ASSEMBLY    +    RIVER',sand],['nights','MERIDIAN','NIGHT   LINE    /    08',sky]
 ];
 for(const [i,[id,s,sub,col]] of strips.entries())panel(id,i%3*680,260+Math.floor(i/3)*178,680,178,i===5?'#441f26':'#0c1d2a',()=>{
    if(i===5)word('brush',s,331,65,112,cream,433,3,.07);
    else word(i===4||i===8?'parallel':'narrow',s,337,68,77,col,Math.min(592,64*s.length),7,i===6?.085:0);
    small(sub,337,137,Math.min(558,18*sub.length),i===5?sand:snow,18);
    for(let k=0;k<5;k++){bar(15,39+k*23,7+k*4,3,col);bar(657-k*4,39+k*23,7+k*4,3,col)}
 });
 for(const [i,price] of ['1','4','5','8'].entries())panel('rate'+price,i*512,972,512,200,i<2?'#102c41':'#422328',()=>{
   word('narrow',price,383,97,139,cream,101,4);
   word('mono',i<2?'FERRY':'BOWL',152,75,50,i<2?sky:sand,219);
   small('NIGHT RATE',152,142,204,snow,19);bar(291,26,3,148,i<2?sky:sand);
   circle(466,54,16,cream,3);bar(453,52,27,3,cream)
 });
 for(let k=0;k<3;k++)panel('ballot'+k,0,1172+k*218,1256,218,'#0d182a',()=>{
   small('MOTION 24    /    SHIFT ALLOWANCE',330,37,571,cream,21);
   const f=5+(k===1),b=5+(k===2);
   for(let i=0;i<12;i++){
     const tint=i<5?sky:i<10?sand:i===10?'#7b838b':k===2?sand:k===1?sky:cream;
     const x=61+i*61;
     circle(x,114,21,tint,4);if(i!==11||k)circle(x,114,13,tint);
     small(String(i+1).padStart(2,'0'),x,173,33,tint,15);
   }
   word('narrow','0'+f+'   /   0'+b,1004,92,92,snow,353,4);
   small(k===1?'FERRY   04 53':k===2?'LAST   BOWL':'FLOOR   OPEN',1004,176,302,k===1?sky:sand,18)
 });
 panel('chart',1256,1172,792,654,'#121f2d',()=>{
   small('OROS   /   OCCULTATION TABLE',395,57,631,cream,24);
   for(let i=0;i<12;i++)bar(44,104+i*42,704,1,'#43596e');
   for(let j=0;j<17;j++)bar(44+44*j,104,1,467,'#43596e');
   for(let i=0;i<19;i++){
     g.beginPath();
     for(let j=0;j<=176;j++){
       const u=j/176;g.lineTo(44+704*u,321+9.41*i-Math.sin(u*5.4+.046*i-.78)*(174-i*2.6))
     }
     g.strokeStyle=i%6?(i<9?'#416789':'#896044'):i<9?mint:sand;g.lineWidth=i%6?1.6:3.2;g.stroke()
   }
   circle(392,210,14,cream);circle(392,210,32,sand,2);
   small('M A R E A     /     T I D E   S U R V E Y',396,608,609,mint,18)
 });
 for(let i=0;i<12;i++)panel('number'+i,i*170,1826,170,180,'#1d2230',()=>{
   word('narrow',String(i+1).padStart(2,'0'),85,82,87,i<5?sky:i<10?sand:cream,112);
   for(let k=0;k<3;k++)bar(52+26*k,146,12,3,mint)
 });
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;map.userData.tiles=tiles;
 return map
}
