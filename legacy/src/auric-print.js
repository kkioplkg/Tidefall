import * as T from 'three';
import {ink} from './lettering.js';
// Printed wayfinding and shop marks only. No facade, landscape or room
// is represented by a painted plane.
const data=[
 ['AURIC','MERIDIAN     /     NORTH WALK','parallel',0],
 ['ARCADE','THE GALLERIES  /  01','narrow',2],
 ['CROSSTOWN','11     EAST    +    WEST','arcade',1],
 ['MERIDIAN','GOLD HALL    /    01','narrow',0],
 ['DOWNTOWN','SOUTH SQUARE     /     03','narrow',1],
 ['BLUE LINE','08  SKYWAY     /    62  VIEW','arcade',1],
 ['EAST','CROSSING   /    HALO','parallel',2],
 ['NORTH','GOLD HALL    /    PLATFORM','narrow',0],
 ['Opal','LATE   BREAKFAST   CLUB','brush',3],
 ['TIDE','ORBITAL   /   RECORDS','arcade',1],
 ['DAYBREAK','MERIDIAN   LIGHT   WORKS','narrow',0],
 ['PALISSADE','GARDEN    HOTEL','parallel',2],
 ['FOLD','ORBITAL     /    FABRICS','parallel',3],
 ['COBALT','BLUE     /     08','narrow',1],
 ['Crescent','NIGHT     EXCHANGE','brush',2],
 ['FONT','DRAWING   /   SUPPLIES','narrow',0],
 ['OVERTONE','JAZZ     HI-FI','arcade',3],
 ['STEREO','LATE    SESSIONS','narrow',3],
 ['MORNING','PASTRY     HOUSE','parallel',0],
 ['VALE','FLORAL   STUDIO','narrow',2],
 ['11   WEST','BOUND    FOR   AMBER','arcade',0],
 ['11   EAST','BOUND   FOR   HALO','arcade',1],
 ['AUREOLE','LIGHT    GARDEN','narrow',0],
 ['LAST CALL','DEPARTURES   /   04  53','parallel',3],
 ['NORTH  01','WALK    /    LIFTS','mono',1],
 ['SOUTH  03','PLAZA    /    AIRSHIP','mono',0],
 ['GATE  N','ARRIVALS   /   NORTH','arcade',1],
 ['AIR TAXI','SOUTH QUAY    +    LUNAR','narrow',0],
 ['LANTERN','NIGHT   LIBRARY','parallel',2],
 ['AEROMAIL','POST     /     N06','narrow',0],
 ['OBSERVATORY','MERIDIAN     /     62','narrow',1],
 ['SAPPHIRE','NORTH     /     COURT','arcade',1],
 ['A1','NORTH   WALK','parallel',0],['B2','SKY   GALLERY','arcade',1],['C3','THE   ARCADE','narrow',2],['D4','PUBLIC   HALL','narrow',3],
 ['AMBER','11    /    WEST   TERMINUS','narrow',0],['HALO','11    /    EAST   TERMINUS','narrow',1],
 ['11   CROSSTOWN','AMBER      /       HALO','arcade',0],['Nocturne','THE    CONCERT    HALL','brush',3]
];
export const layout=i=>[(i%4)*512,Math.floor(i/4)*208,512,i<36?208:175];
const palette=[
 ['#19172a','#ffcd7c','#fff0cb'],['#0b2035','#7acbff','#e6faff'],
 ['#11262a','#85ebc6','#faf6be'],['#2e1227','#ff8a82','#ffe1c6']
];
export function makePrint(){
 const ca=document.createElement('canvas');
 ca.width=ca.height=2048;
 const ctx=ca.getContext('2d');
 data.forEach(([a,b,face,style],i)=>{
   const [dark,col,pale]=palette[style],[x,y]=layout(i);
   ctx.save();ctx.translate(x,y);if(i>=36)ctx.scale(1,.836);
   const back=ctx.createLinearGradient(0,0,512,209);
   back.addColorStop(0,dark);back.addColorStop(.47,'#0b111b');back.addColorStop(1,dark);
   ctx.fillStyle=back;ctx.fillRect(0,0,512,208);
   ctx.strokeStyle=col;ctx.lineWidth=2;
   ctx.strokeRect(11,11,490,186);
   const u=a.length<3;
   const star=face==='parallel',script=face==='brush';
   if(star)for(let j=-1;j<=1;j++){
      ctx.beginPath();ctx.ellipse(256+12*j,43,28,11,-.34,0,6.284);ctx.stroke()
   }
   if(script){
     ctx.lineWidth=4;ctx.beginPath();ctx.arc(256,91,64,-Math.PI*1.156,.123);ctx.stroke()
   }
   if(!star&&!script){
     ctx.fillStyle=col;
     for(let s of [-1,1]){
       const mx=u?109:184;
       ctx.fillRect(253+s*mx,32,u?27:6,6);
       ctx.fillRect(256+(s===-1?-mx+17:17),34,mx-36,2)
     }
   }
   ink(ctx,face,a,256,star?102:script?77:93,script?67:u?78:76,col,Math.min(434,86*a.length),u?11:face==='arcade'?5:6,{slant:face==='arcade'?.124:0});
   ink(ctx,'mono',b,256,163,21,pale,Math.min(406,17*b.length),9);
   ctx.restore()
 });
 const tex=new T.CanvasTexture(ca);tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace;
 return tex
}
