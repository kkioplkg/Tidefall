import * as T from 'three';
import {impression} from './postmark.js';
import {markets} from './promenade.js';

const {PI,cos,sin}=Math;
const base='#f6ead4',ink='#1a2736',verm='#ab472a',ash='#675741';
// This is printed on the counter in the world and is also the downloadable
// keepsake. An album photograph is fitted without trimming its edges.
function printCard(canvas,img,site,index){
 const w=1800,h=1125;canvas.width=w;canvas.height=h;
 const g=canvas.getContext('2d');
 function rect(x,y,a,b,c){g.fillStyle=c;g.fillRect(x,y,a,b)}
 function line(c,width,...p){
   g.beginPath();for(let [x,y] of p)g.lineTo(x,y);
   g.lineWidth=width;g.strokeStyle=c;g.stroke()
 }
 function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*PI);g.fill()}
 function text(s,x,y,size,c=ink,font='Bahnschrift, Arial',align='left',space=0){
   g.fillStyle=c;g.font=size+'px '+font;g.textAlign=align;g.letterSpacing=space+'px';g.fillText(s,x,y)
 }
 function outline(x,y,r,c,n){
   g.beginPath();g.arc(x,y,r,0,2*PI);g.lineWidth=n;g.strokeStyle=c;g.stroke()
 }
 rect(0,0,w,h,base);
 const serial=String(index+1).padStart(2,'0'),cx=1614;
 const x=48,y=48,W=1392,H=870;
 if(img){
   rect(x,y,W,H,'#e2d5bf');
   const s=Math.min(W/img.width,H/img.height);
   g.drawImage(img,x+(W-img.width*s)*.5,y+(H-img.height*s)*.5,img.width*s,img.height*s);
 }else{
   const col=g.createLinearGradient(0,y,0,H);
   col.addColorStop(0,'#17273b');col.addColorStop(.66,'#655780');col.addColorStop(1,'#c77d61');
   g.save();g.beginPath();g.rect(x,y,W,H);g.clip();rect(x,y,W,H,col);
   disc(1270,1414,1112,'#cc764a');outline(1270,1414,1112,'#f0b172',8);outline(1270,1414,1134,'#eda965',2);
   disc(1085,247,42,'#e9bd84');disc(1093,250,40,'#403d5b');
   for(let i=0;i<115;i++)disc(34+(i*761.7)%1380,46+(i*615.41)%459,.7+1.63*cos(15*i)**2,'#f5c88b');
   for(let j=0;j<2;j++)for(let i=0;i<63;i++){
    const u=i*24+26,h=39+(j?45:162)*sin(i*4.8+j*57)**2,top=719-h;
    rect(u,top,19+i%10,h+4,j?ink:'#7b5252');
    for(let q=0;q<8;q++)if(top+q*18<=685&&cos(i+q)>.25)rect(u+4,top+10+q*18,8,6,'#ffb363')
   }
   for(let [u,top,wd] of [[269,405,44],[454,218,65],[521,139,87],[612,263,44],[654,438,35],[815,372,43]]){
     const k=top+59;
     rect(u,k,wd,724-k,ink);
     g.beginPath();g.moveTo(u,k);g.lineTo(u+wd*.35,top);g.lineTo(u+wd*.84,top-14);g.lineTo(u+wd,k);g.fillStyle=ink;g.fill();
     line('#ffb363',4,[u+6,696],[u+6,k],[u+wd*.35,top+4],[u+wd*.79,top-9],[u+wd-6,k],[u+wd-6,691]);
     rect(u+wd*.35,top+11,2,656-top,'#ffc06b');
     for(let i=0;i<32&&k+i*14<680;i++)rect(u+wd*.48,k+i*14,wd*.3,2,i%5===0?'#fbc379':'#9e6648');
   }
   rect(0,716,w,240,'#202d41');rect(0,720,w,7,'#ee974f');
   for(let i=0;i<431;i++){
    const u=11+(i*847.8)%1433,k=727+(i*137.3)%204;if(sin(i)*.6>(1-Math.abs(u-542)/400))continue;
    rect(u,k,8+(i*74.123)%58,1+i%4,cos(i)>.3?'#ed9b54':'#795765')
   }
   g.restore();
 }
 text('TIDEFALL',48,1034,80,ink,'Georgia','left',5);
 text(site?.en||'THE EMBANKMENT',1438,1009,42,ink,'Bahnschrift, Arial','right',4);
 text('04:53    /    '+(img?'FRAME   '+serial:'ART   EDITION')+'     •     SOUTH QUAY',1438,1060,23,ash,'Consolas','right',3);
 line('#d1bca3',2,[1479,48],[1479,1077]);
 if(site?.mark===1||site?.mark===2)impression(g,1615,203,1,site.mark);
 else{
 const tx=1615,ty=195;
 rect(1505,57,219,286,'#e5ccb2');rect(1513,65,203,270,verm);
 for(let i=0;i<14;i++)for(let x of [1504,1726])disc(x,60+i*21.6,5.9,base);
 for(let i=0;i<11;i++)for(let y of [56,344])disc(1505+i*22,y,5.9,base);
 disc(tx,ty-26,67,base);disc(tx+21,ty-42,62,verm);
 g.save();g.translate(tx,ty-26);g.rotate(-.47);g.strokeStyle=base;g.lineWidth=3;g.beginPath();g.ellipse(0,0,99,21,0,0,2*PI);g.stroke();g.restore();
 text('Q U A Y',tx,289,28,base,'Georgia','center');text('09',tx,319,19,base,'Consolas','center');
 g.save();g.globalAlpha=.83;g.translate(1542,339);g.rotate(-.25);
 outline(0,0,92,ink,4);outline(0,0,84,ink,1.7);
 text('POST',0,-38,25,ink,'Georgia','center',5);text('04  53',0,10,30,ink,'Consolas','center',4);text('ORBIT',0,55,18,ink,'Consolas','center',4);
 for(let k=-1;k<=1;k++){
   const a=Array.from({length:83},(_,i)=>[77+i*2.55,17*k+6*sin(i*.14)]);line(ink,2.7,...a)
 }
 g.restore();
 }
 g.save();g.translate(1640,469);g.rotate(PI/2);text('PAPER MOON',0,0,45,ink,'Georgia','left',6);text('L E T T E R P R E S S',1,53,20,ash,'Consolas');g.restore();
 for(let i=0;i<5;i++)rect(1529+i*40,1021,36,36,[ink,'#78636b',verm,'#db9a64','#217777'][i]);
}
export function paper(scene){
 const desk=markets.tray,card=document.createElement('canvas');
 printCard(card,null,null,-1);
 const tex=new T.CanvasTexture(card);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const mat=new T.ShaderMaterial({
   uniforms:{image:{value:tex},age:{value:1}},
   vertexShader:`
    varying vec2 tc;
    void main(){tc=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,
   fragmentShader:`
     uniform sampler2D image;uniform float age;
     varying vec2 tc;
     void main(){
       vec3 c=texture2D(image,tc).rgb;
       float mark=age*1.12-.057-(1.-tc.y);
       float grain=fract(52.982*fract(dot(tc*vec2(1800.,1125.),vec2(.06711,.0058))));
       vec3 paper=vec3(.9,.75,.57);
       c=mix(paper,c,smoothstep(-.012,.033,mark));
       c=c*(.78+.05*grain)*vec3(1.1,.96,.87)+vec3(.003,.004,.006);
       c+=vec3(.21,.85,.73)*exp(-50001.*mark*mark);
       gl_FragColor=vec4(c,1.);
     }
   `
 });
 const mesh=new T.Mesh(new T.PlaneGeometry(desk.width,desk.height),mat);
 mesh.name='Paper Moon · print';mesh.rotation.set(desk.pitch,desk.yaw,0,'YXZ');
 mesh.position.set(desk.x,desk.y+.002,desk.z-.003);
 scene.add(mesh);
 let issued=-100,request=0,pick=-1,stamp='Tidefall',ready=true;
 function tick(t,camera){
    mesh.visible=Math.abs(camera.position.x-desk.x)<24&&Math.abs(camera.position.z-desk.z)<24;
    mat.uniforms.age.value=Math.min(1,Math.max(0,(t-issued)/.72));
 }
 async function show(url,site,i,t){
    const id=++request;
    ready=false;
    try{
      const img=new Image();img.src=url;await img.decode();
      if(request!==id)return;
      printCard(card,img,site,i);
      pick=i;stamp=site.title;issued=t;tex.needsUpdate=true;
    }finally{if(id===request)ready=true}
 }
 function save(){
   if(!ready)return false;
   card.toBlob(blob=>{
     if(!blob)return;
     const download=document.createElement('a');
     download.download='Paper Moon - '+stamp+'.png';
     download.href=URL.createObjectURL(blob);download.click();
     setTimeout(()=>URL.revokeObjectURL(download.href),20000);
   });
   return true;
 }
 return {tick,show,save,get ready(){return ready},get selected(){return pick}}
}
