import * as T from 'three';
import {ink} from './lettering.js';
import {random} from './sky.js';

// Flat printed matter only. The roofs, roses, leaf logo, counter and its
// illuminated borders are solids in the scene. All labels share one atlas.
export const transfers=[
 [0,0,1024,352],[1024,0,1024,352],
 [0,352,1024,120],[1024,352,1024,120],
 [0,472,384,524],[384,472,384,524],[768,472,384,524],
 [1152,472,448,524],[1600,472,448,524],
 [0,996,1024,236],[1024,996,1024,236],
 [0,1232,512,176],[512,1232,512,176],[1024,1232,512,176],[1536,1232,512,176],
 [0,1408,512,640],[512,1408,512,640],[1024,1408,512,640],[1536,1408,512,640]
];
const paper='#fcdf9d',cream='#fff9dd',pink='#ff8660',emerald='#84ffd8',sky='#6cecff',
 indigo='#0d202a',claret='#842f31',moss='#13594f';
const tau=Math.PI*2;
export const specimens=[
 {name:'Starbell',tag:'STARBELL',color:'#78dce1',dark:'#112945',type:0},
 {name:'Coral Kite',tag:'CORAL KITE',color:'#fa745c',dark:'#542237',type:1},
 {name:'Sundial',tag:'SUNDIAL',color:'#ffbd4a',dark:'#65351c',type:2}
];
// Botanical diagrams on the seed packets and the pages of the field book.
export function flowerPrint(g,id,x,y,r,mono=false){
  const s=specimens[id];
  const petal=mono?cream:s.color;
  const liner=mono?s.dark:cream;
  g.save();g.translate(x,y);g.scale(r/100,r/100);
  const shape=(d,c,w=0)=>{let path=new Path2D(d);if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(path)}else{g.fillStyle=c;g.fill(path)}};
  const dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=c;g.fill()};
  const n=[6,5,13][id],path=[
    'M0 6 C-6 -16 -29 -32 -25 -61 Q-5 -68 0 -102 Q5 -68 25 -61 C27 -35 6 -16 0 6Z',
    'M0 0 C-11 -31 -58 -59 -26 -94 Q-9 -82 0 -67 Q7 -86 26 -94 C50 -61 20 -36 0 0Z',
    'M0 -10 C-6 -16 -21 -54 0 -97 C20 -60 6 -17 0 -10Z'
  ][id];
  for(let band=0;band<2;band++){
   g.save();if(band){g.rotate(Math.PI/n);g.scale(.661,.661)}
   for(let j=0;j<n;j++){
     g.save();g.rotate(j*tau/n);
     shape(path,band?liner:petal);shape(path,s.dark,1.6);
     shape('M0 -7 Q-3 -43 0 -65',band?petal:liner,2);
     if(id!==2)shape('M0 -23 Q-12 -46 -16 -55 M0 -23 Q14 -46 16 -55',s.dark,1.1);
     g.restore()
   }
   g.restore();
  }
  dot(0,0,24,s.dark);dot(0,0,19,paper);dot(0,0,12,claret);
  for(let i=0;i<15;i++)dot(16*Math.sin(i*tau/15),16*Math.cos(i*tau/15),1.7,s.dark);
  g.restore()
}
export function nurseryAtlas(){
 const c=document.createElement('canvas');c.width=c.height=2048;
 const g=c.getContext('2d'),dice=random(0x1a85a),pen=(s,x,y,h,col,w,font='narrow',tracking=6)=>ink(g,font,s,x,y,h,col,w,tracking);
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const line=(d,c,k=4)=>{const path=new Path2D(d);g.strokeStyle=c;g.lineWidth=k;g.stroke(path)};
 const frame=(x,y,w,h,col,k=2)=>{g.lineWidth=k;g.strokeStyle=col;g.strokeRect(x,y,w,h)};
 const disk=(x,y,r,c,l=0)=>{g.beginPath();g.arc(x,y,r,0,tau);if(l){g.lineWidth=l;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}};
 function tile(i,f){
  const [x,y,w,h]=transfers[i];g.save();g.translate(x,y);
  g.beginPath();g.rect(0,0,w,h);g.clip();f(w,h);g.restore()
 }
 tile(0,()=>{
   g.rotate(-.057);
   ink(g,'brush','Vesper',491,146,194,'#acfced',792,-1,{stroke:1.6});
   line('M146 291 Q502 218 832 315',emerald,4);
   line('M697 91 Q763 35 879 68 M757 60 L739 33 M808 58 Q813 31 860 28',paper,5)
 });
 tile(1,()=>{
   pen('GRAFT',506,170,171,'#ffca83',866,'arcade',14);
   for(let i=0;i<5;i++){
     box(103+47*i,284,29,9,cream);
     box(103+47*i,47,29,9,cream);
     box(713+47*i,284,29,9,cream);box(713+47*i,47,29,9,cream)
   }
   pen('SEED   /   LIBRARY',512,289,25,pink,318,'mono',10);
   pen('04',511,49,26,paper,73,'mono')
 });
 for(let j=0;j<2;j++)tile(j+2,()=>{
   pen(j?'LENDING   /   RETURNS':'NIGHT   NURSERY',512,58,51,j?paper:emerald,j?775:649,'mono',21);
   for(let side of [1,-1]){
    box(512+side*440-43,56,86,4,j?pink:paper);
    disk(512+side*415,58,11,j?pink:paper)
   }
 });
 for(let i=0;i<3;i++)tile(i+4,()=>{
   const {tag,color,dark}=specimens[i];box(0,0,384,524,paper);box(13,13,358,498,dark);
   frame(19,19,346,486,color,3);pen('GRAFT',192,61,42,paper,195,'arcade');
   pen('RIVERBANK   /   0'+(1+i),192,107,15,color,260,'mono');
   disk(192,269,133,color,1.6);disk(192,269,143,color,2.8);
   flowerPrint(g,i,192,269,119);
   pen(tag,192,445,40,paper,273,'narrow',7);pen('HEIRLOOM   SEED',192,481,12,color,238,'mono',16);
   for(let j=0;j<1400;j++)box(384*dice(),524*dice(),.5+3*dice(),1,'#43291a50')
 });
 for(let j=0;j<2;j++)tile(7+j,()=>{
  box(0,0,448,524,j?claret:moss);
  frame(15,15,418,494,paper,4);frame(28,28,392,468,paper);
  pen(j?'02':'01',226,174,167,paper,237,'narrow',5);
  box(81,301,285,3,paper);pen(j?'EXCHANGE':'NURSERY',225,374,54,cream,309,'narrow');
  pen('NORTH   QUAY',224,456,20,paper,280,'mono',16)
 });
 tile(9,()=>{
  box(0,0,1024,236,indigo);frame(13,13,998,210,paper,3);
  pen('GRAFT',166,89,55,paper,218,'arcade');
  pen('SEED  BANK',166,160,23,pink,192,'mono');
  box(316,39,3,158,paper);pen('TAKE ONE',610,91,66,cream,486,'narrow',10);
  pen('BRING  ONE  BACK',603,171,29,paper,457,'mono');
  line('M918 49 V178 M880 140 L918 180 L956 140',pink,10)
 });
 tile(10,()=>{
  box(0,0,1024,236,'#082829');frame(11,12,1002,212,emerald,3);
  pen('NOCTURNE',354,86,72,cream,546,'narrow',12);
  pen('FIRST   LIGHT  /  04:53',351,177,28,emerald,552,'mono');
  box(676,40,3,159,emerald);flowerPrint(g,0,834,116,89)
 });
 for(let j=0;j<4;j++)tile(11+j,()=>{
  box(0,0,512,176,j===3?claret:paper);
  frame(12,12,488,152,j===3?cream:indigo,3);
  pen(j===3?'OPEN':specimens[j].tag,254,69,59,j===3?cream:indigo,387,'narrow',5);
  pen(j===3?'TILL  DAWN':'LOT     09 / 0'+(j+1),256,136,21,j===3?paper:claret,326,'mono')
 });
 for(let j=0;j<4;j++)tile(15+j,()=>{
   const {color,dark,tag}=specimens[j%3];
   box(0,0,512,640,dark);
   frame(16,16,480,608,color,3);frame(24,24,464,592,color);
   pen('BOTANICAL  \u00b7  SURVEY'.replace('\u00b7','/'),255,74,21,paper,345,'mono',3);
   if(j<3){
     disk(256,305,163,color,1.3);
     flowerPrint(g,j,256,305,143,true);
     pen(tag,254,518,51,color,391,'narrow');pen('THE  NORTH  COLLECTION',256,583,17,paper,324,'mono')
   }else{
     for(let i=0;i<5;i++){
       box(66,131+i*88,376,2,color);
       const col=i%2?color:paper;
       pen(['FRESH CUTS','WATER','LOANS','GRAFTS','DELIVERY'][i],193,174+i*88,27,col,220);
       pen(['04','06','02','12','19'][i],392,174+i*88,27,col,54,'mono')
     }
   }
 });
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex
}
