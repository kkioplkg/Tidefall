import * as T from 'three';
import {ink} from './lettering.js';

const wineRed='#9f2026';

const iceColour='#76dcfc';

const gold='#dc8436';

// The same profile is used by the metal letters on the canopy, the
// espresso cups and the paper docket on the table. Paths are scaled in mm.
export const alphabet=[
 [[30,4],[26,4,13,4,11,4],[2,4,1,16,10,16],[12,16,22,16,24,16],[33,16,32,30,22,30],[18,30,6,30,3,30]],
 [[40,4],[40,20],[40,34,64,34,64,20],[64,4]],
 [[74,30],[74,4],[99,30],[99,4]],
 [[109,30],[109,4],[122,4],[141,4,140,30,122,30],[115,30]],
 [[158,3.8],[175,3.8,175,30.2,158,30.2],[140.8,30.2,140.8,3.8,158,3.8]],
 [[206,4],[195,4],[174,4,174,30,193,30],[206,30],[206,17.6],[194.5,17.6]]
];
export const signs={
 dog:[0,0,512,512],open:[512,0,512,256],hours:[512,256,512,128],galley:[512,384,512,128],
 burger:[1024,0,512,512],stack:[1536,0,512,512],
 docket:[0,512,256,384],ticket:[256,512,512,224],pass:[256,736,512,160],
 speed:[768,512,1280,192],inc:[768,704,1280,192],
 mural:[0,896,1280,512],flights:[1280,896,768,512],
 gate:[0,1408,768,256],pods:[0,1664,768,256],route:[0,1920,768,128],
 strata:[768,1408,768,256],poster:[768,1664,768,384],
};
const small=['roast','soda','fizz','hot','sauce','dark','pickle','night','seat','station',
 'cafe','oz','brand','grill','mix','air','desk','ground','gate1','gate2'];
small.forEach((name,i)=>signs[name]=[1536+128*(i%4),1408+128*Math.floor(i/4),128,128]);
signs.drawing=[...signs.grill.slice(0,2),256,128];
const cards=[['night','BERRY','FUDGE'],['station','LIME','MALT'],['oz','COCOA','MELON']];
signs.cakes=cards.flatMap(([name])=>[0,1].map(i=>{
 const [x,y]=signs[name];return [x,y+i*64,128,64];
}));
export function printed(){
 const cv=document.createElement('canvas');cv.width=cv.height=2048;
 const g=cv.getContext('2d');
 const blue='#102637',dark='#0b1520',teal='#13525a',sea='#257980',jade='#7af1d5',
 ivory='#ffe1a0',pearl='#fff2cd',paper='#f4d6a9',inkBlack='#4a2629',red='#fb4829',sun='#ffae41',lav='#8798fb';
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const line=(points,c,w=1,curve=false)=>{
   g.strokeStyle=c;g.lineWidth=w;g.beginPath();
   g.moveTo(...points[0]);
   for(const p of points.slice(1))p.length===2?g.lineTo(...p):g.bezierCurveTo(...p);
   curve?g.closePath():null;g.stroke();
 };
 function fill(points,c){
   g.fillStyle=c;g.beginPath();g.moveTo(...points[0]);
   for(const p of points.slice(1))p.length===2?g.lineTo(...p):g.bezierCurveTo(...p);
   g.closePath();g.fill();
 }
 function circle(x,y,r,c,b=0,start=0,end=2*Math.PI){
   g.beginPath();g.arc(x,y,r,start,end);
   if(b){g.lineWidth=b;g.strokeStyle=c;g.stroke()}
   else{g.fillStyle=c;g.fill()}
 }
 const ellipse=(x,y,a,b,c)=>{
   g.beginPath();g.ellipse(x,y,a,b,0,0,Math.PI*2);g.fillStyle=c;g.fill();
 };
 const text=(str,x,y,size,c=pearl,w=null,style='mono',spacing=8,opt={})=>ink(g,style,str,x,y,size,c,w,spacing,opt);
 function tile(id,colour,draw){
   const [x,y,w,h]=signs[id];
   g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();
   rect(0,0,w,h,colour);
   g.lineJoin='round';g.lineCap='round';draw(w,h);g.restore();
 }
 function name(x,y,width,color,weight=4.4){
   g.save();g.translate(x,y);g.scale(width/212,width/212);g.transform(1,0,-.189,1,0,0);g.translate(-101,-17);
   for(const stroke of alphabet)line(stroke,color,weight);
   g.restore();
 }
 function flare(x,y,r,c){
   fill([[x,y-r],[x+.17*r,y-.17*r],[x+.84*r,y],[x+.17*r,y+.17*r],[x,y+r],[x-.17*r,y+.17*r],
    [x-.84*r,y],[x-.17*r,y-.17*r]],c);
 }
 function sunrise(x,y,r){
   circle(x,y,r,sun);
   for(let i=0;i<5;i++)rect(x-r-1,y+r*(.05+i*.173),2*r+2,3+r*.011*i,blue);
 }
 function hound(x,y,r){
   g.save();g.translate(x,y);g.scale(r/250,r/250);
   circle(0,0,237,ivory,6);circle(0,0,223,teal,3);
   sunrise(3,-4,192);
   // A long-eared hound looking up at the first light of the morning.
   const silhouette=[[-159,129],[-101,118,-71,54,-75,25],[-108,-34,-119,-105,-78,-172],
     [-72,-182,-67,-174,-62,-161],[-48,-121,-41,-96,-23,-72],[4,-98],[35,-83],
     [59,-57],[146,-73],[162,-54],[130,-13],[99,6],[46,25],[22,49],[22,114],
     [62,172],[15,213],[-81,199],[-135,169]];
   fill(silhouette,blue);line(silhouette,pearl,7,true);
   fill([[-82,-138],[-76,-116,-62,-89,-53,-61],[-73,-27],[-89,-56,-93,-94,-82,-138]],red);
   fill([[27,-51],[50,-55],[37,-38]],ivory);
   circle(145,-60,12,blue);
   line([[17,5],[56,-1],[84,-21]],gold,5);
   fill([[-110,99],[20,59],[18,86],[-131,133]],red);
   for(let j=0;j<3;j++)line([[-178+j*20,147+j*16],[-61+j*19,113+j*16]],ivory,6);
   circle(5,108,13,sun);circle(5,108,8,blue,3);
   flare(82,-138,29,pearl);flare(123,-119,12,pearl);flare(-157,-71,12,pearl);
   g.restore();
 }
 function plane(x,y,k,c){
   g.save();g.translate(x,y);g.scale(k,k);
   fill([[-80,14],[-36,-1],[-22,-41],[-13,-41],[-10,-8],[52,-17],[78,-4],[13,10],[2,23],[-19,24],[-15,11]],c);
   line([[-116,22],[-40,10]],c,4);line([[-100,30],[-51,22]],c,2);g.restore();
 }
 tile('dog',blue,()=>hound(256,256,256));
 tile('open',dark,()=>{
   for(let i=0;i<2;i++){
     const b=15+6*i;
     g.beginPath();g.roundRect(b,b,512-2*b,256-2*b,51);
     g.strokeStyle=i?teal:jade;g.lineWidth=i?3:6;g.stroke();
   }
   text('Open',252,106,116,red,309,'brush',0,{slant:.15});
   text('ALL   NIGHT',256,197,23,ivory,281,'mono',17);
   for(const x of [66,444])flare(x,90,16,pearl);
 });
 tile('hours',teal,()=>text('TWENTY FOUR HOURS',256,65,38,ivory,461,'narrow',9));
 tile('galley',teal,()=>{
   text('GALLEY',211,65,58,pearl,314,'parallel',7);
   circle(432,64,37,sun,5);line([[423,43],[444,65],[423,86]],ivory,6);
 });
 tile('burger',inkBlack,()=>{
   circle(261,222,153,red);text('THE',91,58,23,ivory,83,'mono');
   text('Solar Melt',253,99,79,pearl,418,'brush',0,{slant:.2});
   g.save();g.translate(260,262);g.rotate(-.111);
   for(let j=0;j<3;j++)line([[-234+j*12,22+j*15],[-144+j*14,22+j*15]],sun,6-j);
   ellipse(0,80,156,29,blue);ellipse(0,62,154,30,sun);
   fill([[-147,53],[-154,38],[-131,17],[144,9],[153,37],[122,56]],blue);
   fill([[-159,12],[161,5],[64,47],[5,26],[-97,55]],ivory);
   ellipse(0,-4,147,23,red);
   for(let j=-3;j<=3;j++)ellipse(j*43,-23+4*(j%2),32,14,j%2?teal:jade);
   fill([[-151,-40],[-141,-169,117,-142,148,-43],[77,-19,-76,-21,-151,-40]],sun);
   for(let j=-4;j<=4;j++)ellipse(j*22,-71-11*(j%2),7,3,pearl);
   g.restore();
   text('S U N D O G   /   0 1',256,453,24,ivory,382);
   flare(62,234,24,ivory);flare(425,167,35,pearl);
 });
 tile('stack',teal,()=>{
   circle(254,222,148,sun);
   text('Blue Hour',241,74,83,pearl,411,'brush',0,{slant:.14});
   ellipse(249,338,199,35,ivory);
   for(let j=0;j<4;j++){
     ellipse(243,315-31*j,157,41,inkBlack);
     ellipse(243,306-31*j,157,39,j%2?sun:gold);
   }
   fill([[147,194],[337,192],[341,219,287,217,301,281],[299,325,261,315,269,263],
     [269,201,204,244,195,264],[186,284,165,264,164,242]],red);
   ellipse(222,200,62,26,pearl);ellipse(235,186,48,29,ivory);ellipse(236,168,26,24,pearl);
   for(let j=0;j<6;j++)circle(275+j*13,206-j%2*18,15,j%2?blue:lav);
   text('BERRY    /    STACK',256,444,34,pearl,405,'parallel',9);
   flare(115,149,27,pearl);flare(409,262,18,ivory);
 });
 tile('docket',paper,()=>{
   name(129,38,196,inkBlack);text('SOUTH  LOOP',128,74,14,inkBlack,177);
   line([[22,101],[233,101]],inkBlack,2);
   const rows=[['TABLE    S9','02:07'],['HOUSE SET','01'],['DRINK','01'],['SIDE','01']];
   for(let [i,[a,b]] of rows.entries()){
     text(a,84,129+i*31,14,inkBlack,122);
     text(b,199,129+i*31,14,inkBlack,i===0?56:28);
   }
   for(let i=0;i<16;i++)rect(24+13*i,251,7,1.5,inkBlack);
   text('Thank you',129,286,32,red,183,'brush',0);
   for(let j=0;j<48;j++)rect(28+j*4.18,320,1+(j%3===1?2:0),29+6*(j%4===1),inkBlack);
 });
 tile('ticket',paper,()=>{
   rect(0,0,512,44,teal);text('BOARDING   CARD',182,22,19,ivory,295);
   rect(367,0,145,224,red);text('S 07',438,87,37,pearl,105,'arcade');
   text('ND',69,101,56,inkBlack,82,'parallel');text('DT',297,101,56,inkBlack,86,'parallel');
   plane(182,113,.421,teal);text('02    /    SOUTH   LOOP',183,174,19,inkBlack,309,'mono');
   for(let j=0;j<27;j++)rect(389+j*3.78,147,1+(j%2),44,inkBlack);
 });
 tile('pass',blue,()=>{
   text('SOUTH LOOP',222,52,42,jade,411,'narrow');text('OVERNIGHT   SERVICE',225,111,21,pearl,376);
   flare(465,55,24,sun);
 });
 tile('speed',blue,()=>{
   for(let j=0;j<3;j++)for(let s of [-1,1])line([[640+s*392,57+36*j],[640+s*(584-j*36),57+36*j]],j===0?red:ivory,9);
   text('NIGHT    SERVICE',640,91,79,pearl,695,'arcade',13);
 });
 tile('inc',dark,()=>{
   for(let s of [-1,1]){
     const x=640+s*523;circle(x,96,56,sun,6);
     line([[x-29*s,96],[x+22*s,96]],ivory,6);line([[x,72],[x+23*s,96],[x,120]],ivory,6);
   }
   text('SHUTTLE    CHECK-IN',640,96,83,ivory,846,'narrow',8);
 });
 function routePoster(w,h){
   const sky=g.createLinearGradient(0,0,w*.37,h);
   sky.addColorStop(0,'#27365b');sky.addColorStop(.577,'#a75249');sky.addColorStop(.99,'#ffb15b');
   g.fillStyle=sky;g.fillRect(0,0,w,h);
   const W=w/1280,H=h/512;g.save();g.scale(W,H);
   sunrise(864,245,153);
   for(let j=0;j<5;j++){
     const y=199+j*39;
     line([[0,y],[342,y-37],[725,y-14],[998,y-49],[1280,y-47]],'#f7a875',.8+j*.6);
   }
   for(let j=0;j<3;j++){
     for(let k=0;k<29;k++){
       const x=46*k-15*j,y=336+31*j-43*(.67+.53*Math.sin(k*4.767+j*.219));
       rect(x,y,49,217,[teal,blue,dark][j]);
     }
   }
   for(const [x,y,h1,c] of [[633,69,317,sun],[791,142,226,jade],[591,191,178,lav],[428,184,220,red]]){
     rect(x-27,y+76,54,h1-64,blue);rect(x-14,y+32,28,h1-24,blue);rect(x-1,y,3,h1,c);
     for(let t of [-1,1])line([[x+t*26,y+159],[x+t*14,y+91],[x+t*11,y+58],[x,y+28]],c,4);
   }
   circle(1124,263,111,dark,32);circle(1124,263,108,ivory,3);
   plane(1004,166,1.279,pearl);
   for(let j=0;j<4;j++)line([[1020,185-j*5],[1156,165-j*9],[1282,146-j*4]],pearl,2);
   rect(0,392,1280,120,'#14354a');
   for(let j=0;j<161;j++){
     const x=(23+j*34.918)%1280,y=399+(j*43.71)%107;
     rect(x,y,6+j%51,1+j%3,j%3?teal:gold);
   }
   g.restore();
 }
 tile('mural',blue,(w,h)=>{
   routePoster(w,h);
   text('On the',211,104,72,pearl,334,'brush',1);
   text('night shift',226,204,89,pearl,416,'brush',0);
   name(231,440,328,ivory);
 });
 tile('flights',dark,()=>{
   text('DEPARTURES',239,54,47,sun,401,'arcade',7);
   text('S   /   01',646,56,29,pearl,174);
   line([[28,108],[741,108]],teal,4);
   const routes=[['N09','DOWNTOWN','READY'],['W06','ORRERY','ON TIME'],['E07','LUNAR','ON TIME'],['N11','DOWNTOWN','LATER']];
   for(const [i,[id,city,status]] of routes.entries()){
     const y=166+i*88;
     rect(30,y-35,703,69,i%2?blue:'#182027');
     text(id,108,y,26,pearl,97);
     text(city,352,y,33,ivory,231,'narrow',7);
     text(status,606,y,24,i%3?jade:sun,166);
   }
 });
 tile('gate',blue,()=>{
   plane(125,153,.883,sun);
   text('DEPARTURES',479,112,65,pearl,494,'narrow',7);
   text('SOUTH  LOOP    /    A',477,188,22,jade,476);
 });
 tile('pods',blue,()=>{
   circle(109,121,64,iceColour,5);
   line([[74,119],[105,144],[148,97]],pearl,9);
   text('BAG  DROP',454,108,71,ivory,452,'narrow');
   text('SELF  SERVICE',459,185,25,sun,443);
 });
 tile('route',dark,()=>{
   const words=['NADIR','ORRERY','LUNAR','DOWNTOWN'];
   line([[71,35],[679,35]],teal,8);
   words.forEach((word,i)=>{
     circle(73+202*i,35,12,i===0?sun:jade);
     text(word,79+202*i,85,22,i===0?ivory:pearl,i===3?144:107,'mono');
   });
 });
 tile('strata',blue,()=>{
   for(let j=0;j<3;j++)fill([[41+j*19,167-j*28],[181,113-19*j],[141,167-j*28]],j?pearl:sun);
   text('STRATA',473,102,88,pearl,476,'parallel',8,{slant:.143});
   text('FLIGHT   EQUIPMENT',469,187,26,jade,432);
 });
 tile('poster',teal,(w,h)=>{
   routePoster(w,h);
   text('ACROSS',135,84,48,pearl,223,'parallel');
   text('THE TIDE',146,149,45,pearl,252,'narrow');
   text('FIRST    FLIGHT',163,342,24,ivory,259);
 });
 const glyphs=[
   ['ROAST',blue,ivory],['SODA',red,pearl],['FIZZ',sun,inkBlack],['HOT',wineRed,pearl],['SMOKE',inkBlack,ivory],
   ['ZERO',dark,jade],['DILL',teal,ivory],['NIGHT',blue,red],['09',teal,ivory],['STAND',blue,pearl],
   ['CAFE',paper,inkBlack],['12  OZ',inkBlack,paper],['SUNDOG',blue,ivory],['GRILL',blue,sun],['MIX',teal,pearl],
   ['KESTREL',dark,jade],['SCAN',blue,sun],['GND',teal,pearl],['01',teal,sun],['02',teal,jade]
 ];
 small.forEach((key,i)=>tile(key,glyphs[i][1],()=>{
   const [word,bg,c]=glyphs[i];
   const card=cards.find(([name])=>name===key);
   if(key==='ground'){
     rect(0,0,128,128,'#dcb27b');
     for(let j=0;j<5;j++)line([[4,25+j*22],[125,25+j*22]],'#9e8057',.61);
     line([[64,0],[63,128]],'#f4d59d',2);
     line([[65,0],[65,128]],'#986d43',.7);
     text('Fran',46,40,35,blue,73,'brush',0,{slant:.19});
     text('SOUTH LOOP',62,75,11,blue,87,'mono',2);
     text('09   /   11',51,98,12,inkBlack,67,'mono',1);
     for(let i=0;i<4;i++)circle(116,17,30+i*.9,'#8f451c69',1+i*.19,.08,5.36);
     circle(103,55,3,'#99542596');circle(109,61,1.7,'#99542592');
     line([[89,96],[93,84,98,91,104,91],[113,73,116,97,97,106],[89,96]],red,2);
   }else if(card){
     rect(0,0,128,128,inkBlack);
     for(let j=0;j<2;j++){
       text(card[j+1],64,30+64*j,22,j?ivory:pearl,102,'narrow',6);
       line([[15,50+64*j],[113,50+64*j]],j?sun:red,2);
     }
   }else if([8,18,19].includes(i)){
     circle(64,64,57,c,3);text(word,64,64,49,pearl,73,'arcade');
   }else if(i===12)hound(64,64,67);
   else{
     text(word,64,67,word.length>4?24:29,c,101,'narrow',5);
     flare(64,23,11,c);line([[34,103],[96,103]],c,3);
   }
 }));
 // Child's crayon drawing taped to the service unit.
 tile('drawing','#ffeac3',()=>{
   const draw=(points,c)=>{line(points,c,4);g.save();g.translate(1.5,1.5);line(points,c,1.3);g.restore()};
   circle(52,33,17,sun);circle(52,33,18,red,2);
   for(let i=0;i<11;i++){const a=i*.571;draw([[52+21*Math.cos(a),33+21*Math.sin(a)],[52+28*Math.cos(a),33+26*Math.sin(a)]],sun)}
   circle(49,32,2,inkBlack);circle(58,31,2,inkBlack);
   draw([[47,39],[51,42],[58,39]],inkBlack);
   draw([[23,97],[19,78],[25,68],[19,55],[39,64],[56,71],[39,82],[47,99],[32,105],[23,97]],blue);
   circle(33,70,2.4,blue);circle(54,71,4,blue);
   draw([[76,89],[99,75],[85,50],[97,51],[124,69],[153,65],[164,75],[128,81],[111,103],[98,104],[103,86],[76,89]],'#316fab');
   draw([[92,71],[70,72]],red);draw([[101,97],[76,103]],red);
   draw([[5,115],[59,111],[89,118],[125,114],[156,112],[233,117]],teal);
   text('FOR',202,29,18,teal,55,'mono',3);
   text('Sunny',202,57,28,inkBlack,84,'brush',0);
   draw([[181,88],[183,74],[194,79],[202,86],[213,73],[226,78],[223,91],[205,105],[181,88]],red);
 });
 const map=new T.CanvasTexture(cv);map.anisotropy=5;map.colorSpace=T.SRGBColorSpace;
 return map;
}
