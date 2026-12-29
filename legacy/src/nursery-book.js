import {ink} from './lettering.js';
import {flowerPrint,specimens} from './nursery-type.js';
import {random} from './sky.js';

const gold='#d4a969',page='#f9e9c6',line='#1a5048',inked='#0b2428',sprig='#538973',
     accent='#cb5037',dusk='#111d2a',moss='#155656',tau=Math.PI*2;
const {cos,sin,PI}=Math;
const notes=[
 ['ESTUARY','Six points turn to meet the low tide.','The bells close at first light.'],
 ['TIDAL FLATS','The notched petals catch the wind.','The night ferries carry its pollen.'],
 ['SOUTH RIDGE','Thirteen rays keep a little daylight.','It opens long after sunset.']
];
// Alternate edition of the same printed transfer system used by the seed
// library. The catalogued order, empty spaces and transit seal are personal.
export function fieldBook({order,returned}){
 const c=document.createElement('canvas');c.width=2400;c.height=1500;
 const g=c.getContext('2d',{alpha:false}),dice=random(76423);
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
 const stroke=(path,col,w=1)=>{g.strokeStyle=col;g.lineWidth=w;g.stroke(typeof path==='string'?new Path2D(path):path)};
 const path=(d,col)=>{g.fillStyle=col;g.fill(typeof d==='string'?new Path2D(d):d)};
 const dot=(x,y,r,color,w=0)=>{const a=new Path2D();a.arc(x,y,r,0,tau);w?stroke(a,color,w):path(a,color)};
 const label=(text,x,y,h,col,w,face='mono',spacing=7)=>ink(g,face,text,x,y,h,col,w,spacing);
 function text(s,x,y,face,col,align='center'){
   g.textAlign=align;g.textBaseline='middle';g.font=face;g.fillStyle=col;g.fillText(s,x,y)
 }
 function spark(x,y,r,col){
   g.save();g.translate(x,y);g.scale(r,r);
   path('M0 -1 Q.08 -.08 .66 0 Q.08 .08 0 1 Q-.08 .08 -.66 0 Q-.08 -.08 0 -1Z',col);g.restore()
 }
 function leaf(x,y,angle,len,w,col,reversed=false){
   g.save();g.translate(x,y);g.rotate(angle);g.scale(w/60,len/155);
   const d='M0 0 C-44 -43 -24 -117 16 -155 C14 -112 48 -54 0 0Z';
   path(d,col);stroke(d,inked,2.15);
   const tint=reversed?line:gold;
   stroke('M0 -3 Q-5 -83 14 -148',tint,2);
   for(let j=0;j<6;j++){
     const t=j/6,b=8*t*t;
     stroke('M'+b+' '+(-16-18*j)+'l'+(18-9*t*t)+' -24 M'+b+' '+(-16-18*j)+'l'+(-16+13*t*t)+' -29',tint,1.19)
   }
   g.restore()
 }
 function skyline(x,y,col,r){
   for(let j=-19;j<=19;j++){
     const h=(2+13*dice()+42*Math.pow(1-Math.abs(j/19),1.61)*dice())*r,b=x+j*9*r;
     rect(b,y-h,8*r,h,col);
     if(j%5===0)rect(b+3*r,y-h-8*r,r,10*r,col)
   }
 }
 function glasshouse(){
   g.save();g.translate(2026,207);g.scale(.92,.92);
   stroke('M-222 5 H222 M-197 3 L-197 -41 L-116 -97 L-33 -41 H-13 L96 -117 L211 -41 V4 M-197 -41 H211 M-33 -41 V4 M-13 -41 V4',line,4);
   for(let j=0;j<16;j++)rect(-187+j*26,-39,2,41,line);
   for(let j=0;j<17;j++)stroke('M96 -41 L'+(-13+j*14)+' '+(-41-73*(1-Math.abs(j-8)/8)),line,1.36);
   for(let j=0;j<2;j++)stroke('M-191 '+(-25+j*14)+' H211',line,2);
   dot(-116,-65,12,line,2);dot(97,-78,13,page);dot(97,-78,13,line,2);
   spark(97,-78,11,accent);rect(-125,-32,20,36,line);rect(84,-32,24,36,line);
   g.restore()
 }
 function specimen(i){
   const s=specimens[i],x=466+i*734,y=923,rank=order.indexOf(i),labeled=rank>=0;
   g.save();g.translate(x,y);
   const shape='M-330 0V-298A330 330 0 0 1 330 -298V0Z';
   const tones=['#123649','#552739','#473024'],paper=['#b7d3c2','#ebc8af','#e4c789'];
   path(shape,labeled?tones[i]:'#d7d5b7');stroke(shape,line,3.2);
   g.save();g.clip(new Path2D(shape));
   g.globalAlpha=labeled?.59:.15;
   const stars=labeled?gold:line;
   for(let k=0;k<5;k++)dot(-6,-305,253+26*k,stars,k===0?1.5:.79);
   for(let j=0;j<8;j++)stroke('M-360 '+(-221+j*17)+'H360',stars,1.2);
   for(let j=0;j<63;j++){
     const u=(dice()-.5)*617,v=-607+dice()*373;
     if(j%11)spark(u,v,1.84+dice()*4,stars);else spark(u,v,12+dice()*16,page)
   }
   g.globalAlpha=1;
   if(labeled){
     const center=[[-23,-401],[26,-389],[-28,-397]][i];
     const lamp=s.color;
     for(let k=0;k<45;k++){
        const a=tau*k/45;
        const ray=r=>[center[0]+cos(a)*r,center[1]+sin(a)*r];
        stroke('M'+ray(184)+' L'+ray(k%5===0?217:199),gold,k%5===0?2.21:1.51)
     }
     dot(...center,177,lamp,1.36);
     skyline(0,-112,'#0d2329',1.8);
     for(let j=0;j<6;j++){
       stroke('M-336 '+(-118+j*19)+' Q-149 '+(-192+j*23)+' 0 '+(-113+j*17)+' T342 '+(-121+j*19),gold,1.4)
     }
     for(let j=0;j<23;j++){
       const b=-321+j*29,d=56+dice()*80;
       leaf(b,33,.3*sin(j*2.38),d,23+dice()*41,j%3?inked:line)
     }
     const stem='M1 17 Q-46 -108 16 -216 T'+center;
     stroke(stem,inked,21);stroke(stem,sprig,14);stroke(stem,gold,2.2);
     for(let j=0;j<7;j++){
        const side=j%2===0?-1:1;
        const base=-15+Math.abs(j-2)*9;
        leaf(base,-6-39*j,side*(1.361-.094*j),190+.51*(6-j)*24,92-j*4,[line,sprig,'#7bb28f'][j%3],j%3===2)
     }
     for(let side of [-1,1]){
       const u=side*206,v=-235-38*side;
       const st='M-6 -27 Q'+(u*1.27)+' -119 '+u+' '+v;
       stroke(st,inked,13);stroke(st,sprig,7);
       leaf(u*.862,-161,side*1.267,116,37,sprig);
       flowerPrint(g,i,u,v,side<0?72:88)
     }
     flowerPrint(g,i,...center,178);
     rect(-90,-49,180,50,gold);
     label('GROWN   0'+(rank+1),0,-23,19,inked,148,'narrow',12)
   }else{
     g.globalAlpha=.19;flowerPrint(g,i,0,-373,147,true);g.globalAlpha=1;
     label('0'+(i+1),0,-370,92,line,113,'narrow');
     label('AWAITING A SEED',0,-115,21,line,282);
   }
   g.restore();
   rect(-330,4,660,239,labeled?paper[i]:'#ebe2bc');
   rect(-330,239,660,4,line);
   label(s.tag,0,74,66,inked,i===1?502:386,'narrow',8);
   text(notes[i][1],0,156,'italic 30px Georgia',line);
   text(notes[i][2],0,197,'italic 30px Georgia',line);
   label('0'+(i+1)+'    /    '+notes[i][0],0,289,23,accent,283);
   g.restore()
 }
 rect(0,0,2400,1500,inked);rect(28,28,2344,1444,page);
 for(let j=0;j<2;j++){g.strokeStyle=line;g.lineWidth=j?1.8:5;g.strokeRect(49+j*12,49+j*12,2302-j*24,1402-j*24)}
 label('VESPER',324,155,115,line,443,'narrow',5);
 label('NIGHT NURSERY',328,241,20,accent,431,'mono',23);
 rect(593,99,2,150,line);
 label('A  FIELD  GUIDE  TO',1200,117,24,line,434,'mono',11);
 text('Flowers of the Night',1200,205,'italic 97px Georgia',inked);
 for(const s of [-1,1]){
   spark(1200+s*521,199,36,accent);
   spark(1200+s*455,131,13,line)
 }
 rect(1805,99,2,150,line);
 glasshouse();
 label('NORTH BANK    /    DOWNTOWN',2048,244,17,line,377);
 for(let i=0;i<3;i++)specimen(i);
 rect(101,1268,2198,3,line);
 label('GRAFT  +  VESPER',315,1324,27,line,384,'arcade',6);
 label('SEED LENDING LIBRARY',315,1385,18,line,375);
 for(const x of [622,1778])rect(x,1302,2.5,104,line);
 label('T I D E F A L L',1200,1379,19,line,276,'mono');
 text(returned?'One for the windows across the water.':'Take one. Grow one. Pass it on.',1200,1325,'italic 45px Georgia',inked);
 if(returned){
   g.save();g.translate(2053,1353);g.rotate(-.038);
   for(let j=0;j<2;j++)stroke('M-204 '+(-49+j*7)+' h408 v'+(98-14*j)+' h-408 Z',accent,j?1.23:4.11);
   label('SOUTHBOUND',0,-13,35,accent,348,'narrow',13);
   label('DELIVERED   +   03',0,25,14,accent,290);
   g.restore()
 }else{
   label('SPECIMENS',2053,1319,20,line,253);
   label('0'+order.length+'  /  03',2053,1384,44,accent,221,'narrow')
 }
 // Very fine fibre on ink as well as paper. Anchored to page coordinates.
 const scan=g.getImageData(0,0,c.width,c.height),data=scan.data;
 for(let j=0;j<data.length;j+=4){
   const n=(dice()+dice()-1)*13;
   data[j]+=n;data[j+1]+=n;data[j+2]+=n
 }
 g.putImageData(scan,0,0);
 return c.toDataURL('image/png')
}
