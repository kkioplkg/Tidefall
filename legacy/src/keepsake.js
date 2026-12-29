import * as T from 'three';
import {DECK} from './observatory-layout.js';
import {black,bronze,brass,ink,BRASS,GRILLE,honey} from './observatory-material.js';

// The photograph lives on the actual gramophone cabinet in the gallery.
// It has a different lifetime from the ten loose frames in the contact book.
const key='tidefall.window.1';
const valid=s=>typeof s==='string'&&s.length<790000&&/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(s);
const cream='#f3e5ce',shadow='#252a36',pen='#195e6a';
const paper=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function autograph(g){
  const path=(d,col,w=4.8)=>{g.strokeStyle=col;g.lineWidth=w;g.stroke(new Path2D(d))};
  g.save();
  g.lineCap=g.lineJoin='round';g.translate(192,1021);g.scale(1.07,1.07);g.rotate(-.057);
  path('M0 44C36 54 79 -20 68 -21C52 -24 32 19 17 49C7 70 24 44 58 49Q80 53 92 44M107 35C80 18 64 73 103 37C70 88 144 15 118 33Q117 39 135 29C132 55 152 46 166 24M149 55C158 27 187 -20 178 -21Q156 -6 154 39C205 3 150 44 200 51Q226 55 238 47',pen);
  path('M-18 74Q55 57 269 60',pen,2.6);
  g.restore();g.save();g.translate(1196,1023);g.scale(1.2,1.15);g.rotate(-.033);
  path('M-15 61L55 -12L39 54M-4 29L76 17M58 51Q95 2 65 39Q95 12 92 30L106 24M116 17C87 65 133 43 143 18Q116 67 171 26L157 52Q208 -2 189 31Q174 58 228 40',shadow,5);
  path('M64 66L241 57',shadow,2);
  g.restore()
}
function ray(g,x,y,size,ink,angle){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(size,size);g.lineCap='round';g.lineJoin='round';g.strokeStyle=ink;
 function line(d,w){g.lineWidth=w;g.stroke(new Path2D(d))}
 for(let side of [-1,1]){
   g.save();g.scale(side,1);
   line('M0 3 Q21 -22 53 -28 Q89 -35 121 -7 C98 -16 79 -3 63 11 Q34 36 4 19',3.72);
   line('M9 11 C32 -15 62 -28 85 -21 M21 20 Q41 -3 58 -6',2.3);
   g.fillStyle=ink;g.beginPath();g.arc(11,-1,3,0,Math.PI*2);g.fill();g.restore()
 }
 line('M0 -8 Q0 16 4 24 Q13 46 -6 60 Q-28 81 -11 92',3);
 g.restore()
}
export function printWindow(photo){
 const w=1680,h=1160,page=paper(w,h),g=page.getContext('2d',{alpha:false});
 g.fillStyle=cream;g.fillRect(0,0,w,h);
 g.strokeStyle='#d0ba91';g.strokeRect(14.5,14.5,w-29,h-29);
 const W=1572,H=908,x=54,y=53;
 g.fillStyle='#101c29';g.fillRect(x,y,W,H);
 const scale=Math.min(W/photo.width,H/photo.height),dw=scale*photo.width,dh=scale*photo.height;
 if(dw<W-.1){
   g.fillStyle='#21384a';g.fillRect(x,y,W,H);
   for(const s of [-1,1]){
     g.save();g.translate(w/2+s*(dw+W)/4,y+H/2);g.rotate(-Math.PI/2);
     const r=Math.min(1,(W-dw)/590);
     g.lineWidth=1;g.strokeStyle='#879995';g.beginPath();g.moveTo(-391,0);g.lineTo(-174,0);g.moveTo(174,0);g.lineTo(391,0);g.stroke();
     if(r>.235)ray(g,0,-16*r,1.17*r,'#e0bb7e',0);g.restore()
   }
 }
 g.imageSmoothingQuality='high';
 g.drawImage(photo,x+(W-dw)/2,y+(H-dh)/2,dw,dh);
 g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#2e3b46';g.font='34px Georgia,serif';g.fillText('By the south window',w/2,1033);
 g.font='17px "Space Mono",Consolas,monospace';g.fillStyle='#86674b';g.fillText('M E R I D I A N    /    6 2      +      0 4 · 5 3',w/2,1087);
 autograph(g);ray(g,93,1044,.291,pen,-.17);ray(g,1551,1043,.401,'#886137',.21);
 return page
}
const X=-184.512,Z=-544.96,Y=DECK+1.15;
export function souvenir(scene,work){
 const o=work.craft('For Arun · from the south window',Y,28);
 const {round,box,post,group}=o;
 group.position.set(X,Y,Z);group.rotation.y=.211;
 box(0,.021,.016,.728,.042,.229,ink,0,GRILLE);
 round(0,.051,.014,.712,.029,.214,.009,brass,.083,BRASS);
 for(const side of [-1,1]){
   post([.248*side,.04,-.048],[.248*side,.351,-.012],.017,bronze,0,BRASS);
   post([.205*side,.1,.077],[.306*side,.045,.077],.012,brass,.11,BRASS)
 }
 round(0,.369,.039,.791,.576,.058,.023,bronze,0,BRASS);
 box(0,.369,.072,.762,.538,.018,black,0,GRILLE);
 box(0,.369,.082,.747,.523,.013,brass,.1,BRASS);
 for(let s of [-1,1])for(let t of[-1,1]){
   post([s*.372,.369+t*.261,.087],[s*.372,.369+t*.261,.091],.006,honey,.276,BRASS)
 }
 o.lamp(X+.184,Y+.746,Z+.76,0xffc790,1.87,1.74);o.finish();
 const empty=paper(4,4),tex=new T.CanvasTexture(empty);
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const image=new T.Mesh(new T.PlaneGeometry(.721,.498),new T.MeshBasicMaterial({map:tex,color:0xfff7ec}));
 image.position.set(0,.369,.0911);group.add(image);
 let page=null,stored=true,generation=0;
 function develop(src){
    const ticket=++generation,photo=new Image();
    page=null;
    photo.onload=()=>{
       if(generation!==ticket||!photo.naturalWidth||!photo.naturalHeight)return;
       page=printWindow(photo);tex.image=page;tex.needsUpdate=true
    };
    photo.src=src
 }
 function keep(src){
    if(!valid(src))return false;
    // Use the same signed-print negative on first exposure and after reloading.
    // The WebGL backbuffer is discarded at the end of the animation frame.
    develop(src);
    try{localStorage.setItem(key,src);stored=true}catch{stored=false}
    return true
 }
 try{
   const src=localStorage.getItem(key);
   if(valid(src))develop(src)
 }catch{stored=false}
 function near(p){return !!page&&Math.abs(p.y-DECK-1.8)<.41&&p.z>Z&&Math.hypot(p.x-X,p.z-Z)<2.174}
 function tick(){group.visible=group.visible&&!!page&&!scene.userData.film}
 function download(){
   if(!page)return;
   const a=document.createElement('a');a.download='Tidefall - South Window.png';a.href=page.toDataURL('image/png');a.click()
 }
 return {tick,near,get available(){return !!page},get stored(){return stored},keep,download,view:()=>page?.toDataURL('image/png')}
}
