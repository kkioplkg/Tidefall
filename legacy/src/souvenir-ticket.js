import * as T from 'three';
import {ink} from './lettering.js';
import {DECK} from './observatory-layout.js';

// Two stubs still attached along the perforation. The same plate is used
// for the folded paper on the album and for the readable inspection view.
function starling(){
 const w=1800,h=800,c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');
 let seed=16203;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const paper='#f6e2b8',dark='#132f3d',bay='#23636c',red='#b54332',rust='#a95734',soft='#dbb676';
 const box=(x,y,W,H,col)=>{g.fillStyle=col;g.fillRect(x,y,W,H)};
 const circle=(x,y,r,c,k=0)=>{g.beginPath();g.arc(x,y,r,0,2*Math.PI);if(k){g.lineWidth=k;g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}};
 const path=(p,col,k=0)=>{const dr=new Path2D(p);if(k){g.strokeStyle=col;g.lineWidth=k;g.stroke(dr)}else{g.fillStyle=col;g.fill(dr)}};
 const text=(s,x,y,size,color,width,font='mono',gap=10)=>ink(g,font,s,x,y,size,color,width,gap);
 const line=(x,y,a,b,k,col)=>{g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.lineWidth=k;g.strokeStyle=col;g.stroke()};
 const star=(x,y,r,col)=>{g.beginPath();for(let i=0;i<16;i++){
    const a=i*Math.PI/8,m=i%2?.18:i%4?.51:1;
    g.lineTo(x+Math.cos(a)*r*m,y+Math.sin(a)*r*m)
 }g.fillStyle=col;g.fill()};
 box(0,0,w,h,paper);box(27,27,1323,746,dark);box(36,36,1305,728,paper);
 box(1364,28,408,744,red);box(1371,35,394,730,paper);
 box(53,51,1270,166,bay);
 text('STARLING',404,134,104,paper,606,'narrow',7);
 text('R I V E R   T R A N S I T',1043,104,24,paper,461);
 text('04     /     OLD QUAY',1043,164,35,paper,462,'narrow');
 box(53,236,445,434,dark);
 const sky=g.createLinearGradient(0,230,0,670);sky.addColorStop(0,'#193743');sky.addColorStop(.62,'#5c9e9a');sky.addColorStop(1,'#134757');
 box(53,236,445,434,sky);
 circle(201,424,145,soft);circle(201,424,162,paper,3);circle(201,424,181,soft,1.7);
 for(let j=0;j<73;j++)circle(60+428*rand(),243+158*rand(),.8+1.6*rand(),paper);
 star(386,302,27,paper);star(335,328,13,paper);
 for(let i=0;i<52;i++){
    const y=478+rand()*81;
    box(53+i*8.38,y-92*rand(),10,130,i%3===0?bay:'#264753')
 }
 box(53,522,445,148,bay);box(53,523,445,7,soft);
 for(let j=0;j<144;j++){
   const x=54+391*rand();box(x,531+131*rand(),11+38*rand(),1.1+3.4*rand(),j%4?dark:paper)
 }
 path('M88 527 L463 527 L432 573 L118 573Z',dark);
 path('M103 531 L458 531 L446 542 L106 542Z',red);
 box(139,443,290,83,paper);box(184,387,156,50,dark);
 box(173,381,184,11,red);box(128,431,309,15,red);box(297,348,12,37,dark);
 for(let i=0;i<4;i++)box(193+36*i,398,27,28,paper);
 for(let i=0;i<9;i++)box(148+30*i,461,22,44,dark);
 text('FIRST CROSSING',277,713,25,dark,369);
 text('SOUTH BANK',762,337,96,dark,428,'narrow',4);
 text('TWO     /     ONE WAY',751,453,34,bay,404);
 for(let z of [517,666])box(536,z,748,4,bay);
 box(1017,263,4,237,bay);
 text('PIER',1150,296,29,dark,156);
 text('03',1150,418,118,red,154,'narrow',1);
 text('04:53',690,590,64,red,264,'narrow',2);
 text('A  /  1     +     C  /  1',1065,593,27,dark,389);
 text('TF   04   008   0517',917,716,23,bay,678);
 text('VALID',1568,103,35,red,263,'narrow');
 text('04',1568,259,188,red,223,'narrow');
 text('053  017',1568,402,26,red,279);
 line(1406,445,1732,445,4,red);
 text('SERIES',1566,698,33,red,238,'narrow');
 g.save();g.translate(1558,554);g.rotate(-.205);
 circle(0,0,122,bay,7);circle(0,0,108,bay,2);star(0,-65,25,bay);star(0,71,18,bay);
 box(-166,-39,332,78,paper);line(-166,-40,166,-40,6,bay);line(-166,40,166,40,6,bay);
 text('BOARDED',0,0,49,bay,298,'narrow');g.restore();
 for(let j=0;j<18;j++)line(1356,j*44+10,1356,j*44+34,3.5,rust);
 const age=g.createRadialGradient(870,331,230,880,336,1040);
 age.addColorStop(0,'#cc793600');age.addColorStop(1,'#6a3d1640');box(0,0,w,h,age);
 for(let x of [510,1048,1352]){
   const grad=g.createLinearGradient(x-32,0,x+42,0);grad.addColorStop(0,'#c4862c00');
   grad.addColorStop(.36,'#f9e9b049');grad.addColorStop(.45,'#61422c43');grad.addColorStop(1,'#a4652900');
   box(x-32,0,74,h,grad)
 }
 for(let i=0;i<42000;i++)box(w*rand(),h*rand(),.5+4.2*rand(),.7+1.72*rand(),i%2?'#85523431':'#ffe7ba4c');
 g.globalCompositeOperation='destination-out';
 for(let i=0;i<23;i++)circle(1356,5+36*i,3.25,dark);
 for(let s of [0,w])for(let j=0;j<20;j++)circle(s,20+40*j,10+3*rand(),dark);
 for(const y of [0,h])circle(1356,y,25,dark);
 circle(1434,200,24,dark);circle(1679,213,24,dark);
 g.globalCompositeOperation='source-over';
 return c
}
const x=-186.571,z=-538.157;
export function ticket(work){
 const slip=starling();
 const tex=new T.CanvasTexture(slip);tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace;
 const o=work.craft('Starling · last crossing',DECK,18);
 const {group}=o;
 group.position.set(x,DECK+.76,z);group.rotation.y=-.293;
 o.box(.002,-.0004,.0006,.234,.00069,.102,0x1a2729,0);
 o.finish();
 const paper=new T.PlaneGeometry(.241,.1071,36,4);
 const pts=paper.attributes.position;
 for(let i=0;i<pts.count;i++){
   const u=pts.getX(i)/.12,v=pts.getY(i)/.053;
   const forward=.00354+.003*Math.pow(u,6)+.001* Math.sin(5*u)+.0011*v+.00164*Math.exp(-Math.abs(u-.51)*58);
   pts.setZ(i,forward)
 }
 const mesh=new T.Mesh(paper,new T.MeshBasicMaterial({map:tex,color:0xf7e3c3,alphaTest:.43,side:T.DoubleSide}));
 mesh.rotation.x=-Math.PI/2;group.add(mesh);
 return {near:p=>Math.abs(p.y-DECK-1.8)<.4&&Math.hypot(p.x-x,p.z-z)<1.943,view:()=>slip.toDataURL('image/png')}
}
