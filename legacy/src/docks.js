import * as T from 'three';
import {foundry} from './foundry.js';
import {taxiSites} from './north-plan.js';
import {ink} from './lettering.js';

export const pads=[
 {x:0,z:120,y:0,a:Math.PI,name:'南环空港',label:'NADIR',tag:'S'},
 {x:96,z:-46,y:6,a:.76,name:'星弧长廊',label:'LUNAR',tag:'E'},
 {x:-88,z:-407,y:4.6,a:Math.PI,name:'Downtown',label:'DOWNTOWN',tag:'N'},
 {x:-90,z:-67,y:0,a:-.34,name:'潮汐仪',label:'ORRERY',tag:'W'},
 ...taxiSites
];
export const padKeys=[3,2,1,4,6,7,8];
export const gateName=i=>pads[i].name.replace('停机坪','')+'  ·  '+padKeys[i]+' 号坪';
export const gatePad=id=>({taxi:2,flight:0,lunartaxi:1,orrerytaxi:3,rivettaxi:4,bloomtaxi:5,seamtaxi:6})[id];
export function northDock({x,z,id}){
 if(gatePad(id)>=2)return gatePad(id);
 return z>-568?2:[4,5,6,2].sort((i,j)=>Math.hypot(x-pads[i].x,z-pads[i].z)-Math.hypot(x-pads[j].x,z-pads[j].z))[0]
}
export function onPier(x,z){
 return pads.some(({x:u,z:v,tag})=>(tag==='E'||tag==='W')&&
 (Math.hypot(x-u,z-v)<6.16||(Math.abs(x-u)<1.6&&z>v&&z<=v+8)));
}
export function nearestPad(x,z){
 let id=-1,d=Infinity;
 pads.forEach((p,i)=>{const gap=Math.hypot(p.x-x,p.z-z);if(gap<d){id=i;d=gap}});
 return {id,d}
}
export function docks(scene,map){
 const f=foundry(scene,map,{name:'KESTREL · berths'}),{box,beam,rod,root}=f;
 const dark=0x1d2231,gun=0x505369,paint=0xbfbdb2,amber=0xffb45e,aqua=0x86e6ff;
 const cv=document.createElement('canvas');cv.width=1024;cv.height=2048;
 const c=cv.getContext('2d'),pts=[],uv=[],ix=[];
 const line=(x,y,X,Y,w,col)=>{c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 pads.forEach(({x,y,z,name,label,tag},i)=>{
   const water=i===1||i===3,theme=water?aqua:i<4?amber:[0xff815d,0x83efc6,0xb1abff][i-4];
   let y0=y+.086;
   f.cluster('berth '+label,water?0:157);
   // Services, a short linkspan and safety rails around the water pads.
   if(water){
     box(x,y-.23,z+6.86,3.84,.46,2.35,gun,0,2);
     for(let dir of [-1,1]){
       box(x+dir*1.84,y+.47,z+6.94,.095,.93,2,dark,0,2);
       box(x+dir*1.84,y+.97,z+6.92,.089,.046,2.07,aqua,1.24);
       for(let d of [-1,1]){
        rod(x+dir*3.41,(y-5)/2,z+3.41*d,.52,y+4.93,gun,0,2);
        rod(x+dir*3.41,y-.79,z+3.41*d,.69,.205,amber,.37)
       }
     }
     rod(x,y-.31,z,6.76,.61,gun,0,2,null,'vent');
     f.cluster('berth furniture '+label,192);
     const pt=(j,r,h)=>[x+Math.sin(j*Math.PI/16)*r,y+h,z+Math.cos(j*Math.PI/16)*r];
     for(let j=2;j<=30;j++){
      beam(pt(j,6.46,0),pt(j,6.46,1),.052,gun,0,2);
      if(j===30)break;
      for(let h of [.57,1.03])beam(pt(j,6.46,h),pt(j+1,6.46,h),.044,h>.6?paint:gun);
      beam(pt(j,6.46,.21),pt(j+1,6.46,.21),.026,theme,1.05)
     }
   }
   f.cluster('touchdown '+label,water?0:157);
   rod(x,y+.016,z,5.54,.086,dark,0,2,null,'vent');
   rod(x,y+.069,z,4.61,.036,gun,0,3,null,'vent');
   rod(x,y+.105,z,3.95,.052,dark,0,2,null,'vent');
   f.cluster('berth '+label+' markings',192);
   const p=(a,r,h)=>[x+Math.sin(a)*r,y0+h,z+Math.cos(a)*r];
   for(let j=0;j<48;j++){
    const a=j*Math.PI/24,b=a+Math.PI/24;
    beam(p(a,4.21,.025),p(b-.017,4.21,.025),j%6===0?.062:.028,j%6===0?paint:theme,j%6===0?.54:1.21,2,'cube');
    if(j%3===0)beam(p(a,4.28,.019),p(a,4.51,.019),.042,paint,.37,0,'cube');
    if(!(j%4))beam(p(a,2.54,.062),p(b,2.54,.062),.029,theme,1.41,0,'cube')
   }
   // Low service pylon at the outer corner, outside the rotors.
   let side=i===2?1:-1;
   const xx=x+side*4.37,zz=z+1.87;
   box(xx,y+.749,zz,.77,1.498,.53,dark,0,2);
   box(xx,y+.25,zz,.91,.5,.64,gun,0,3);
   box(xx,y+1.45,zz,.84,.08,.59,theme,1.5);
   box(xx,y+1.04,zz,.59,.47,.54,gun,0,2);
   for(let n=0;n<4;n++)box(xx+(.5-n/3)*.411,y+1.184,zz+.277,.057,.031,.02,n===2?amber:aqua,1.44);
   const col='#'+theme.toString(16).padStart(6,'0');
   c.fillStyle='#0e1323';c.fillRect(0,i*256,1024,256);
   ink(c,'parallel',tag,120,i*256+128,126,col,126,0);
   line(216,i*256+28,216,i*256+228,3,col);
   ink(c,'arcade',label,606,i*256+95,74,'#f7f4de',661,8);
   ink(c,'mono','PAD   /   0'+padKeys[i],606,i*256+190,34,col,617,9);
   const b=pts.length/3;
   for(const [a,v] of [[0,0],[1,0],[1,1],[0,1]]){
    pts.push(x+(a-.5)*3.7,y+.149,z+3.22+(v-.5)*.92);
    uv.push(a,1-(i+v)/8)
   }
   ix.push(b,b+2,b+1,b,b+3,b+2);
 });
 const tex=new T.CanvasTexture(cv);tex.anisotropy=8;tex.colorSpace=T.SRGBColorSpace;
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);
 const o=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex}));o.name='Landing codes';root.add(o);
 return f.flush()
}
