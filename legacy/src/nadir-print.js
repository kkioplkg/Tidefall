import * as T from 'three';
import {ink} from './lettering.js';
import {Craft,steel,glaze,lacquer,wood,stone,wool,emit,vinyl,tiles,dye,mul} from './supper-craft.js';
const tags={};
const ivory='#ffedbc',mint='#8affdf',orange='#ffab52',inkNight='#07182a',lake='#0c3741',azure='#7ce4ff',pink='#ff805b';
export const signs=tags;
export class Cabin extends Craft{
 // Reuse the south bank's luggage and upholstery dies while retaining
 // the concourse's lighting, moving belt and local ticket stock.
 point(p,c,k,u=0,v=0){
   const slot=k===steel?2:k===glaze||k===lacquer?4:k===wood?3:k===vinyl||k===wool?5:
     k===tiles||k===stone?6:k===dye?7:k>=emit?13:1;
   return super.point(p,k>=emit?mul(c,k-emit):c,slot,u,v);
 }
 label(x,y,z,w,h,bounds,exposure,yaw,tilt){
   super.label(x,y,z,w,h,this.ticket?tags.ticket:bounds,exposure,yaw,tilt)
 }
}
export function stationPrint(){
 const c=document.createElement('canvas');c.width=c.height=2048;const g=c.getContext('2d');
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const pen=(s,x,y,n,c,w,face='narrow',t=5)=>ink(g,face,s,x,y,n,c,w,t);
 function panel(id,x,y,w,h,base,fn){
   tags[id]=[x,y,w,h];
   g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
   rect(0,0,w,h,base);fn();g.restore();
 }
 const orbit=(x,y,r,b)=>{
   g.save();g.translate(x,y);g.rotate(-.445);g.fillStyle=b;
   g.beginPath();g.arc(0,0,r*.71,0,2*Math.PI);g.fill();
   g.lineWidth=r*.091;g.strokeStyle=b;g.beginPath();g.ellipse(0,0,r*1.35,r*.365,0,0,2*Math.PI);g.stroke();
   g.fillStyle=inkNight;g.beginPath();g.ellipse(0,0,r*.68,r*.205,0,0,2*Math.PI);g.fill();
   g.restore()
 };
 panel('ticket',0,0,512,128,ivory,()=>{
   rect(0,0,94,128,'#f55518');pen('S',47,60,73,inkNight,49);
   pen('NDR',165,63,68,inkNight,106);
   for(let i=0;i<43;i++)rect(247+i*5.46,21,1+(i*7%13)*.27,86,inkNight);
 });
 const labels=[
   ['door','02','LIFT','ORBITAL     /     TERRACE',mint],
   ['back','G','LIFT','K E S T R E L     /     S 1',orange],
   ['claim','03','BAGGAGE','FROM     /     LOW ORBIT',orange],
   ['stair','03','TERRACE','FLIGHT    VIEWING    DECK',mint],
   ['meridian','01','ATLAS','A   SMALL   WORLD',azure],
   ['gate','S','NADIR','R U N W A Y     /     1 8',ivory],
   ['wind','18','AIR SIDE','STAND    CLEAR',pink]
 ];
 labels.forEach(([id,n,s,cap,tint],i)=>{
    panel(id,(i+1)%4*512,Math.floor((i+1)/4)*128,512,128,inkNight,()=>{
      rect(8,9,98,110,tint);pen(n,57,64,73,inkNight,n.length===1?39:72,'arcade',0);
      pen(s,302,47,62,ivory,Math.min(s.length*55+48,339),'narrow');
      pen(cap,302,100,18,tint,288,'mono');
    })
 });
 for(const [i,id,a,b,sub,col]of [
   [0,'orrery','ORRERY','07','CIRCUMPOLAR      /      EXPRESS',orange],
   [1,'lunar','LUNAR','11','A T L A S     /     N I G H T',mint],
   [2,'orbital','DEPARTURES','S','N A D I R       O R B I T A L',azure],
   [3,'house','Blue Hour','03','L O U N G E       /       O P E N',orange],
   [4,'baggage','RECLAIM','03','B A G G A G E      /      S O U T H',orange],
   [5,'steps','OBSERVATION','03','L E V E L      A B O V E',mint]
 ]){
   panel(id,i%2*1024,256+Math.floor(i/2)*176,1024,176,i===3?'#38152b':inkNight,()=>{
     if(i===3)orbit(119,90,64,mint);else{
       const d=new Path2D('M17 32 L55 12 L188 12 L188 163 L17 163Z');g.fillStyle=col;g.fill(d);pen(b,101,85,95,inkNight,b.length===2?116:56,'arcade');
     }
     pen(a,597,64,i===3?103:78,ivory,i===3?591:687,i===3?'brush':'narrow',4);
     pen(sub,598,139,23,col,528,'mono');
     for(let i=0;i<5;i++)rect(950+i*11,27,4,116,col);
   })
 }
 // A period travel screenprint seen on the two long walls. It is an
 // interior poster with physical cover strips and brass mounting screws.
 for(const i of [0,1]){
    panel('poster'+i,i*1024,784,1024,778,i?'#281627':inkNight,()=>{
     const primary=i?pink:azure,secondary=i?orange:mint;
     const grad=g.createLinearGradient(0,0,0,760);
     grad.addColorStop(0,i?'#250f2d':'#0c202f');grad.addColorStop(.66,i?'#aa3040':'#196376');grad.addColorStop(1,i?'#fa9743':'#45d4ab');
     rect(0,0,1024,778,grad);
     for(let j=0;j<143;j++){
       const x=37+(j*419+24)%967,y=81+(j*j*36+31*j)%513;
       rect(x,y,j%7===0?4:2,j%7===0?4:2,ivory);
     }
     const sun=g.createLinearGradient(0,115,0,530);sun.addColorStop(0,ivory);sun.addColorStop(.63,secondary);sun.addColorStop(1,primary);
     g.beginPath();g.arc(i?669:317,i?362:331,201,0,2*Math.PI);g.fillStyle=sun;g.fill();
     for(let j=0;j<13;j++)rect(0,317+j*14,1024,1+j*.56,i?'#6d2437':'#17546d');
     g.save();g.translate(530,365);g.rotate(i?-.51:.45);
     for(let j=0;j<3;j++){
       g.strokeStyle=j?primary:ivory;g.lineWidth=j?3:8;g.beginPath();g.ellipse(0,0,681,104+12*j,0,0,Math.PI*2);g.stroke();
     }
     g.restore();
     for(let k=0;k<4;k++){
       let d='M-5 820 ';
       for(let j=0;j<30;j++){
         let x=j*37,y=497+52*k+Math.cos(j*1.26+k*2)*16+Math.sin(j*.44+k)*34;
         if(k===1||k===3)d+='L'+x+' '+(y-j*j%9*19)+' L'+(x+27)+' '+(y-j*j%9*19)+' ';
         else d+='L'+x+' '+y+' ';
       }
       const path=new Path2D(d+' L1050 820Z');g.fillStyle=(i?['#af3640','#503148','#322138',inkNight]:['#25727a','#194362','#0d2b41',inkNight])[k];g.fill(path)
     }
     pen(i?'LUNAR':'ORRERY',512,82,95,ivory,786,'arcade',11);
     pen(i?'THE   LONG   DAY':'A   CITY   IN   MOTION',512,714,33,primary,594,'mono');
     g.strokeStyle=ivory;g.lineWidth=4;g.strokeRect(21,19,982,740);
    })
 }
 for(let j=0;j<8;j++)panel('zone'+j,(j%4)*512,1562+Math.floor(j/4)*242,512,242,inkNight,()=>{
   const col=j%2?orange:mint;
   orbit(99,110,53,col);
   pen(['S01','S02','S03','S04','01','02','03','18'][j],312,105,121,ivory,224,'arcade',4);
   rect(32,188,448,2,col);pen(['SOUTH','SOUTH','SOUTH','SOUTH','CONCOURSE','ARRIVALS','TERRACE','RUNWAY'][j],255,216,21,col,276,'mono')
 });
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;return tex
}
