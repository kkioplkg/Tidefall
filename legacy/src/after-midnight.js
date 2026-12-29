import * as T from 'three';
import {ink} from './lettering.js';

const TAU=Math.PI*2;
// Four variations in a print run. The masks are drawn once, shared by
// the radio dial, the actual LP jackets in the lounge and the player.
export const sleeves=[
 ['FIRST FERRY','04:53   /   OLD PORT','#113751','#8adddf','#ffbd77'],
 ['COPPER HOURS','MERIDIAN   /   02','#482336','#ff895b','#ffd484'],
 ['A WINDOW IN ORBIT','OROS   /   60','#112642','#60abc6','#b3faee'],
 ['FIRST FERRY','ALT.   /   AIR TAXI','#311f50','#ac82ed','#ffc493']
];
export const channel=['ferry','copper','orbit','air'];
export function jacket(i){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d');
 const [name,edition,bg,a,b]=sleeves[i];
 const bar=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const disc=(x,y,r,col,w=0,start=0,end=TAU)=>{
    g.beginPath();g.arc(x,y,r,start,end);
    if(w){g.strokeStyle=col;g.lineWidth=w;g.stroke()}else{g.fillStyle=col;g.fill()}
 };
 const word=(font,t,x,y,h,w,col='#ffedcb',tr=6)=>ink(g,font,t,x,y,h,col,w,tr);
 bar(0,0,512,512,bg);g.save();g.beginPath();g.rect(0,71,512,328);g.clip();
 if(i===0){
    disc(268,224,124,b);disc(267,223,146,b,2);
    for(let j=0;j<26;j++){
       g.beginPath();g.moveTo(-10,213+j*9);
       for(let x=-10;x<524;x++)
         g.lineTo(x,214+9*j+Math.sin(x*.032+.53*j)*7+Math.sin(x*.012-.6*j)*26);
       g.lineTo(525,459);g.lineTo(-10,459);g.fillStyle=bg;g.fill();
       g.strokeStyle=a;g.lineWidth=j%3?2:3.5;g.stroke()
    }
    for(let x of [111,421])disc(x,154+(421-x)*.062,4,b)
 }else if(i===1){
   disc(255,242,160,a,3);disc(255,242,138,a,7);disc(255,242,113,b);
   for(let j=0;j<25;j++){
     const x=j*21-5,h=169+61*Math.sin(j*11.656)+108*Math.sin(j*2.37);
     bar(x,429-h,20,h+22,bg);bar(x+2,427-h,4,h-20,j%2?b:a);
     if(j%3===2)for(let k=0;k<8;k++)bar(x+9,430-h+k*9,6,2,b)
   }
 }else if(i===2){
   g.save();g.translate(248,433);g.rotate(-.363);
   for(let j=0;j<16;j++)disc(0,0,114+j*9,j<12?a:b,j%5===0?5:2);
   g.restore();
   for(let j=0;j<4;j++){
    g.save();g.translate(261,231);g.rotate(-.347);
    g.beginPath();g.ellipse(0,0,303,53+j*7,0,0,TAU);g.strokeStyle=b;g.lineWidth=2;g.stroke();g.restore()
   }
   disc(335,147,51,b);disc(358,131,43,bg);
 }else{
    for(let j=0;j<29;j++){
       const h=12+15*j;
       g.beginPath();g.moveTo(0,h+81);g.bezierCurveTo(188,h+86,173,h-54,512,h-126);g.strokeStyle=j%5? a:b;g.lineWidth=j%5?2:5;g.stroke()
    }
    disc(338,240,121,bg);disc(338,240,108,b,4);disc(338,240,94,a,2);
    for(let j=0;j<9;j++)bar(285-j*4,190+j*12,162-j*11,4,b);
 }
 g.restore();
 word('mono','T I D E F A L L     /     7 B',183,35,14,303,a);
 word('narrow','0'+(i+1),446,37,35,55,b);
 word(i===3?'brush':'parallel',name,256,437,i===3?57:40,i===3?352:437,'#ffecd0',i===3?4:6);
 word('mono',edition,258,484,17,300,b,13);
 return c
}
export function jacketAtlas(){
 const c=document.createElement('canvas');c.width=c.height=1024;
 const g=c.getContext('2d'),tiles={};
 for(let i=0;i<4;i++){
    const x=(i%2)*512,y=i>1?512:0;
    g.drawImage(jacket(i),x,y);
    tiles['record'+i]=[(x+1)/1024,1-(y+511)/1024,(x+511)/1024,1-(y+1)/1024]
 }
 const art=new T.CanvasTexture(c);art.userData.tiles=tiles;art.colorSpace=T.SRGBColorSpace;art.anisotropy=8;
 return art
}
