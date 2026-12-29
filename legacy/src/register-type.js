import * as T from 'three';
import {ink} from './lettering.js';
import {impression} from './timecards.js';

// The job tickets on the platen use the same dies as the souvenir.
export function gilt(){
 const c=document.createElement('canvas');c.width=2048;c.height=1024;
 const g=c.getContext('2d'),tiles={};
 const ivory='#ffedc9',rose='#fc9e66',mint='#91e3cd',azure='#92d5ec',inkBlue='#142837';
 function area(id,x,y,w,h,colour,fn){
   g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();g.fillStyle=colour;g.fillRect(0,0,w,h);
   fn(w,h);g.restore();tiles[id]=[(x+1)/2048,1-(y+h-1)/1024,(x+w-1)/2048,1-(y+1)/1024]
 }
 const word=(face,s,x,y,h,w,col=ivory,tr=5)=>ink(g,face,s,x,y,h,col,w,tr);
 const line=(x,y,w,h,col=rose)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const plates=[
   ['repair','THE  TIDE  WORKS','TIMECARDS    +    LOCAL    7B',mint],
   ['registry','CIVIC  RECORDS','MERIDIAN    /    BOTH    BANKS',rose],
   ['passage','NIGHT   47','PUBLIC    RIGHT    OF    WAY',rose],
   ['goldUp','60    /    62','ASSEMBLY    +    SOUTH   GLASS',mint],
   ['light','Night  Watch','PORT    ACOUSTICS    /    04:53',azure],
   ['freedom','STARLING    04','RIVER    CIRCLE     /     OLD    PORT',azure]
 ];
 for(const [i,[id,name,sub,col]] of plates.entries())area(id,(i%3)*682,Math.floor(i/3)*170,682,170,i===2?'#582831':inkBlue,()=>{
   const brush=i===4;
   word(brush?'brush':i===0||i===5?'parallel':'narrow',name,341,65,brush?101:78,Math.min(536,name.length*55),col,brush?1:7);
   word('mono',sub,341,135,17,461,ivory,11);
   for(let x of [30,652]){
     line(x,29,2,36,col);line(x,105,2,36,col);
     g.save();g.translate(x,85);g.rotate(.785);line(-8,-8,16,16,col);g.restore()
   }
 });
 for(let i=0;i<3;i++)area('copy'+i,i*682,340,682,409,inkBlue,()=>g.drawImage(impression(i),0,0,682,409));
 for(const [i,[s,col]] of [['I',mint],['II',ivory],['III',rose],['IV',azure],['V',mint],['VI',ivory],['VII',rose],['VIII',azure]].entries()){
   area('volume'+i,i*128,749,128,125,inkBlue,()=>{word('narrow',s,64,55,57,Math.min(96,s.length*32),col);line(34,100,60,4,col)})
 }
 for(const [i,w] of ['60','62','08','47'].entries()){
   area('level'+w,1024+i*256,749,256,275,inkBlue,()=>{
     word('narrow',w,125,99,122,152,i===2?azure:rose);
     word('mono',['ASSEMBLY','RIVER','SKYBRIDGE','NIGHTS'][i],128,210,21,168,mint,6);
     for(let j=0;j<4;j++)line(44+j*51,247,14,4,ivory)
   })
 }
 for(const [i,tag] of ['WEST   WINDOW','EAST   BANK','04     /     DOCK','RADIO     03'].entries())area('plaque'+i,i*256,874,256,150,'#32232a',()=>{
   word('narrow',tag,128,61,34,211,ivory);line(30,99,196,3,rose);
   for(let j=0;j<=12;j++)line(30+16*j,99,2,j%3?9:19,rose)
 });
 const atlas=new T.CanvasTexture(c);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8;atlas.userData.tiles=tiles;return atlas
}
