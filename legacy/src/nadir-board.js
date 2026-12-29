import * as T from 'three';
import {S,tau,PI,lamp,light,metal,wood} from './nursery-base.js';
import {Air,loft,night,blue,black,lake,patina,steel,slate,alum,tan,brass,cider,peach,bone,ice,gold,pearl,green} from './nadir-room.js';
import {signs} from './nadir-print.js';
import {ink} from './lettering.js';
import {service,flightAt,takeoffAt} from './nadir-service.js';

export function statusCanvas(){
 const c=document.createElement('canvas');c.width=1024;c.height=448;const g=c.getContext('2d');
 const stamp=(t,x,y,n,s,k,f='narrow',track=5)=>ink(g,f,t,x,y,n,s,k,track);
 const fill=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const cream='#ffe7b7',ice='#90d8eb',sun='#ff9d36',green='#8dffb8';
 const clock=d=>String(Math.floor(d/60)).padStart(2,'0')+':'+String(Math.floor(d)%60).padStart(2,'0');
 let previous;
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 function tick(t){
   const seconds=Math.floor(t);
   if(previous===seconds)return;
   previous=seconds;
   const {i,status}=service(t);
   fill(0,0,1024,448,'#071428');
   const wing=new Path2D('M0 33 L30 23 L38 0 L48 -2 L47 22 L89 30 L95 36 L47 35 L42 54 L53 59 L52 62 L24 62 L25 59 L33 53 L30 35 L2 38Z');
   g.save();g.translate(27,42);g.rotate(-.33);g.fillStyle=sun;g.fill(wing);g.restore();
   stamp('DEPARTURES',353,52,51,cream,408,'narrow',7);
   stamp('NADIR  /  18',814,52,39,ice,288,'arcade',3);
   fill(19,99,986,2,'#54727d');
   for(const [s,x,w] of [['NO',92,48],['ORBITAL ROUTE',336,217],['LIFT IN',625,118],['STATUS',853,123]])stamp(s,x,128,21,ice,w,'mono');
   for(let j=0;j<3;j++){
      const y=153+j*94,f=flightAt(i+j),v=takeoffAt(i+j)-seconds;
      const stage=j?'ON TIME':status;
      const col=j?ice:status==='READY'||status==='LIFT'?green:sun;
      for(const [x,w,s,n,a,h]of [[19,146,f.id,32,f.primary,89],[170,324,f.name,42,cream,f.name.length*40],[502,236,v>=0?clock(v):'CLEAR',38,col,178],[748,256,stage,34,col,stage.length*23]]){
         fill(x,y,w,84,j%2?'#182835':'#142230');
         stamp(s,x+w*.5,y+41,n,a,h,s.includes(':')?'mono':'narrow');
         fill(x,y+42,w,2,'#080d1666');
         fill(x+4,y+2,w-8,1,'#526573');
      }
   }
   tex.needsUpdate=true;
 }
 return {tex,tick}
}
export function flightBoard({add,root}){
 const m=new Air(),d=new Air(),clock=new Air(),hands=[],screens=[];
 const sheet=statusCanvas();
 const mat=new T.MeshBasicMaterial({map:sheet.tex,toneMapped:false,color:new T.Color(1.485,1.36,1.18)});
 // These faces share the same physical timetable. The seconds, status
 // changes and flight number come directly from the simulated flight.
 function board(x,y,z,w,a=0){
   const h=w*448/1024,C=Math.cos(a),D=Math.sin(a);
   const q=(u,v,t)=>[x+u*C+t*D,y+v,z-u*D+t*C];
   const panel=new T.Mesh(new T.PlaneGeometry(w,h),mat);
   panel.position.set(...q(0,0,.12));panel.rotation.y=a;panel.name='NADIR · live flight board';root.add(panel);screens.push(panel);
   m.profile(x,y,z,w+.198,h+.22,.208,slate,metal,a);
   for(const s of S){
     m.profile(...q(0,s*(h*.5+.075),.112),w+.259,.094,.12,brass,metal,a);
     m.profile(...q(s*(w*.5+.055),0,.11),.103,h+.18,.107,lake,metal,a);
     for(const j of S)d.profile(...q(s*(w*.5+.049),j*(h*.5+.058),.183),.052,.052,.05,steel,metal,a);
   }
   m.profile(...q(0,-h*.5-.116,.038),w-.37,.044,.052,lamp(ice,1.47),light,a);
 }
 board(-7.926,3.776,-4.638,5.141);
 board(13.317,9.04,-13.146,6.423,-PI*.5);
 board(-13.317,2.773,-10.331,4.482,PI*.5);
 for(const s of S){
    const x=-7.926+s*2.092;
    m.cylinder(x,5.194,-4.638,.048,.774,steel,metal,10);
    m.cylinder(x,5.489,-4.638,.132,.148,brass,metal,10);
 }
 for(const s of S){
   m.box(s<0?-7.295:7.96,-1.491,.414,s<0?4.636:6.86,1.386,.207,night);
   m.labelRect(s<0?signs.orbital:signs.baggage,s<0?-7.295:7.96,-1.491,.522,s<0?4.41:6.416,s<0?.766:1.102,1.27);
 }
 m.box(0,4.997,-18.911,6.461,1.141,.21,night);
 m.labelRect(signs.gate,0,4.999,-18.799,4.145,1.021,1.282);
 for(const s of S)for(let i=0;i<4;i++){
    const x=s*(2.343+.21*i);
    m.beam([x,5.224,-18.789],[x+.089*s,4.751,-18.789],.059,.062,lamp(cider,1.423),light);
 }
 // Three clocks on each end wall have physical hands driven by scene time.
 for(const s of S){
   const x=s*13.267;
   m.box(x+.135*s,9.186,-21.422,.42,3.126,8.049,blue);
   for(const [j,dz] of [19.105,21.422,23.739].entries()){
     const r=j===1?1.043:.861,Y=9.392;
     const C=[peach,ice,cider][j];
     m.cylinder(x-.137*s,Y,-dz,r,.35,night,metal,36,'x');
     m.ring(x-.351*s,Y,-dz,r,.078,brass,metal,34,6,'x');
     m.ring(x-.393*s,Y,-dz,r-.084,.019,lamp(C,1.707),light,48,5,'x');
     m.labelRect([signs.orrery,signs.gate,signs.lunar][j],x-.254*s,7.981,-dz,j===1?1.291:1.883,.327,1.584,-s*PI*.5);
     for(let i=0;i<60;i++){
       const a=i*tau/60,l=(i%5?.086:.238)*r,P=u=>[x-.326*s,Y+u*Math.cos(a),-dz+s*u*Math.sin(a)];
       d.rail(P(r-.118),P(r-.118-l),i%5?.011:.021,lamp(i%5?C:pearl,i%5?.579:1.439),light,4);
     }
     m.cylinder(x-.45*s,Y,-dz,.091,.245,brass,metal,12,'x');
     for(const i of [0,1,2]){
       const h=new Air(),length=r*[.418,.706,.847][i],w=[.067,.048,.021][i];
       h.box(0,length*.424,0,.027,length*1.153,w,lamp(i===2?C:pearl,i===2?1.722:1.37),light);
       const needle=add(h,'local time',71,0,1.18);
       needle.position.set(x-(.357+.039*i)*s,Y,-dz);
       hands.push({needle,i,j,s})
     }
   }
 }
 add(m,'suspended signs and clock cases',188);add(d,'dial markers',62);
 return (t,cam)=>{
    if(Math.abs(cam.position.z-141)>176)return;
    sheet.tick(t);
    for(const {needle,i,j,s}of hands){
       const time=17580+(j-1)*9600+t;
       needle.rotation.x=s*time*tau/[43200,3600,60][i]
    }
    for(const p of screens)p.visible=Math.abs(cam.position.z-141)<157;
 }
}
