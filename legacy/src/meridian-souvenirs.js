import * as T from 'three';
import {ink} from './lettering.js';
import {random} from './sky.js';

// Album sleeves, travel prints, pressed leaves and the old ferry map.
// Only the actual printed surfaces use this atlas. Frames and cases have depth.
export function prints(root){
 const random01=random(8612),tau=Math.PI*2;
 const paper='#ffe6bc',amber='#ffc46a',mint='#a3f9db',navy='#132034';
 const canvas=document.createElement('canvas'); canvas.width=canvas.height=2048;
 const g=canvas.getContext('2d'),slots={},vertices=[],uv=[],gain=[],ix=[];
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const circle=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,tau);g.fill()};
 function stroke(c,w,points,fill=false){
   g.beginPath();for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
   if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 }
 function start(id,x,y,w,h,c){
   slots[id]=[x,y,w,h];g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,h);g.clip();box(0,0,w,h,c)
 }
 for(let i=0;i<4;i++){
   start('trip'+i,i*512,0,506,675,paper);
   const grad=g.createLinearGradient(0,0,0,540);
   const p=[['#222042','#dd6951','#ffc64d'],['#163952','#328584','#e1c277'],['#2c1741','#984f70','#fac86d'],['#16395e','#2f78ad','#bcf1da']][i];
   grad.addColorStop(0,p[0]);grad.addColorStop(.71,p[1]);grad.addColorStop(1,p[2]);
   box(16,16,474,532,grad);
   g.save();g.beginPath();g.rect(16,16,474,532);g.clip();
   for(let j=0;j<65;j++)circle(random01()*510,random01()*266,random01()*1.7,paper);
   const u=i%2?143:339;
   circle(u,182,94,p[2]);
   for(let k=0;k<8;k++){
     g.beginPath();g.ellipse(u,182,149+k*3,23+k,-.33,0,tau*.5);g.strokeStyle=paper;g.lineWidth=2;g.stroke();
   }
   circle(280,98,11,paper);
   for(let j=0;j<4;j++){
     const points=[0,600],h=353+j*57;
     for(let x=0;x<550;x+=17){
       let y=h+Math.cos(x*.016+i*2+j*4)*47+Math.sin(x*.051+i*3+j*1.2)*21+random01()*19;
       if(i===3)y=512+Math.cos(x*.029)*10;
       points.push(x,y);
     }
     stroke([p[2],p[1],p[0],navy][j],1,[...points,560,620],true);
   }
   if(i===3||i===1){
     for(let j=0;j<24;j++){
       const x=j*23-3,w=13+random01()*39,h=76+random01()*205;
       box(x,549-h,w,h,navy);box(x+w*.51,500-h,2,66,paper);
       for(let k=0;k<9;k++)if(random01()<.56)box(x+2,553-h+13*k,w*.74,3,paper);
     }
   }else{
     for(let j=0;j<2;j++){
       let x=98+j*105,y=320+j*40;
       stroke(navy,1,[x-18,550,x-4,y,x+4,y,x+21,550],true);
       box(x-12,y+25,24,9,paper);box(x-2,y-39,4,39,navy);circle(x,y-42,3,paper);
       for(let k=0;k<5;k++)box(x-11,y+83+k*19,22,3,paper);
     }
   }
   for(let j=0;j<20488;j++)box(16+random01()*474,16+random01()*532,1,1,j%2?'#ffdb7b58':'#08081c44');
   g.restore();
   ink(g,'parallel',['NADIR','VESTA','LYRA','OLD QUAY'][i],253,596,51,navy,394,13);
   ink(g,'mono',['NIGHT FLIGHT','LAGOON','SUMMER  OCTAVE','LOOP 03'][i],253,646,17,navy,275,11);
   g.restore()
 }
 start('flora',0,684,756,492,'#123c40');
 for(let i=0;i<25;i++){
   g.save();const u=26+random01()*695;
   g.translate(u,496);g.rotate((random01()-.5)*1.64);
   const height=random01()*317+110;
   g.strokeStyle=amber;g.lineWidth=2;g.beginPath();g.moveTo(0,0);g.lineTo(0,-height);g.stroke();
   for(let j=0;j<12;j++){
     g.beginPath();g.ellipse((j%2?16:-16),-height*(.22+j*.07),31,j<9?9:6,j%2?-.82:.82,0,tau);
     g.fillStyle=['#ccd395','#9abc89','#358379','#3f9a7e','#c7914c'][i%5];g.fill();
   }
   g.restore()
 }
 ink(g,'mono','NIGHT GARDEN',378,55,28,paper,419,11);g.restore();
 start('chart',764,684,763,492,navy);
 for(let j=0;j<19;j++)box(j*44,0,1,490,'#394962');
 for(let j=0;j<13;j++)box(0,j*42,760,1,'#394962');
 for(let j=0;j<377;j++)circle(random01()*790,random01()*498,.3+random01()*1.6,paper);
 circle(185,200,68,amber);circle(185,200,65,'#ba6747');
 for(let j=0;j<8;j++){
   g.beginPath();g.ellipse(185,200,136+57*j,95+j*19,.2,0,tau);g.lineWidth=1.6;g.strokeStyle=paper;g.stroke();
   let t=j*3.63;
   circle(185+(136+57*j)*Math.cos(t),200+(95+j*19)*Math.sin(t),6+1.52*j,j%2?mint:amber);
 }
 ink(g,'mono','HARBOUR   /   019',568,56,24,paper,315,7);g.restore();
 start('score',1536,684,508,492,paper);
 ink(g,'narrow','RIVER RETURN',254,43,29,navy,207,11);
 for(let j=0;j<6;j++){
   let y=88+j*63;
   for(let k=-2;k<=2;k++)box(26,y+k*6,459,1.7,navy);
   for(let k=0;k<20;k++){
     const x=35+k*22,dy=(Math.round(9*random01())-4)*3;
     circle(x,y+dy,4.7,navy);box(x+3,y+dy-21,2,21,navy);
     if(k%4===0)box(x+6,y+dy-21,10,3,navy);
   }
 }
 g.restore();
 const signs=[
   ['HALO  /  03','RIVER LOFT  /  LUMEN'],['LIFT  /  G','DOWNTOWN'],
   ['LUMEN','MUSIC GARDEN'],['RIVER  /  03','RESIDENCE'],
   ['SKYBRIDGE','LUMEN    20 M'],['HALO','RIVERSIDE  /  LIFT'],
   ['FICTION','LUMEN   /   A'],['TRAVEL','LUMEN   /   B'],
   ['MUSIC','LUMEN   /   C'],['ART','LUMEN   /   D'],
   ['SCIENCE','LUMEN   /   E'],['HISTORY','LUMEN   /   F']
 ];
 signs.forEach(([title,tag],i)=>{
   start(i,i%2*1024,1186+Math.floor(i/2)*143,1018,138,'#171c27');
   const lit=i%2?mint:amber;
   for(let j=0;j<3;j++){
     if(i<2)stroke(lit,4,[74,94-j*24,99,72-j*24,124,94-j*24].map((v,k)=>k%2&&i===1?132-v:v));
     else{
       g.rotate(.0);g.beginPath();g.ellipse(99,67,52,20,Math.PI*j/3,0,tau);g.strokeStyle=lit;g.lineWidth=3;g.stroke();
     }
   }
   ink(g,'parallel',title,564,50,56,lit,Math.min(706,69*title.length),17);
   ink(g,'mono',tag,564,107,22,paper,Math.min(621,26*tag.length),13);g.restore()
 });
 function tile(id,x,y,z,w,h,yaw=0,power=1,tilt=0){
   const [a,b,c,d]=slots[id],base=vertices.length/3;
   for(const [s,t] of [[0,0],[1,0],[1,1],[0,1]]){
     const dx=w*(s-.5),dy=h*(t-.5);
     vertices.push(x+Math.cos(yaw)*dx+Math.sin(yaw)*Math.sin(tilt)*dy,y+Math.cos(tilt)*dy,z-Math.sin(yaw)*dx+Math.cos(yaw)*Math.sin(tilt)*dy);
     uv.push((a+2+(c-4)*s)/2048,1-(b+2+(d-4)*(1-t))/2048);gain.push(power,power,power);
   }
   ix.push(base,base+1,base+2,base,base+2,base+3)
 }
 function flush(){
   const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
   const geo=new T.BufferGeometry();
   for(const [name,arr,n] of [['position',vertices,3],['uv',uv,2],['color',gain,3]])
     geo.setAttribute(name,new T.Float32BufferAttribute(arr,n));
   geo.setIndex(ix);
   const mesh=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,vertexColors:true}));
   mesh.name='03 · album sleeves & library indices';root.add(mesh);
 }
 return {tile,flush};
}
