import {stylus} from './edition.js';
import * as T from 'three';
import {DECK as Y} from './observatory-layout.js';
import {BRASS,STEEL,brass,honey,black,bronze,carbon,pearl,steel} from './observatory-material.js';
import {ink} from './lettering.js';

// A counter-balanced S arm, a record with a paper label and a belt-driven
// platter. The turntable phase is derived from city time, so a print or
// a freeze-frame also stops the spindle, even after a map visit.
function cutting(){
 const s=1536,c=document.createElement('canvas');c.width=c.height=s;
 const g=c.getContext('2d');g.translate(s/2,s/2);
 const circle=(r,col,k=0)=>{g.beginPath();g.arc(0,0,r,0,2*Math.PI);
    if(k){g.lineWidth=k;g.strokeStyle=col;g.stroke()}else{g.fillStyle=col;g.fill()}};
 circle(770,'#070b17');
 for(let i=281;i<755;i+=2.7){
   const v=.19+.14*Math.sin(i*13)+.08*Math.sin(i*.088);
   if((i-281)%104>8)circle(i,'rgba(96,115,139,'+v+')',1.62)
 }
 for(let j of [286,385,489,593,697,749,759])circle(j,'#161827',4);
 for(let i=-22;i<22;i++){
   g.save();g.rotate(.0192*i);
   const v=.05*Math.exp(-.029*i*i);
   g.fillStyle='rgba(194,219,255,'+v+')';g.fillRect(-747,0,1494,16);g.restore();
 }
 circle(268,'#93452e');circle(256,'#eab064');circle(248,'#863629');
 const paper='#ffd995';
 circle(185,paper,3);circle(53,'#301e24');circle(49,paper,5);circle(45,'#692929');
 g.fillStyle=paper;
 for(let j=0;j<52;j++){
    const a=j*2*Math.PI/52;
    g.save();g.rotate(a);g.fillRect(191,0,8+24*Math.pow(Math.cos(3*a),6),5);g.restore()
 }
 const type=(val,y,sz,w)=>ink(g,'narrow',val,0,y,sz,paper,w,3);
 type(stylus.label,-103,43,252);type('SOUTH WINDOW',95,28,253);type('33   /   1',142,21,122);
 g.fillStyle=paper;for(let i=-5;i<6;i++)g.fillRect(i*12-2,-144-16*Math.cos(i*.89),4,9);
 const tx=new T.CanvasTexture(c);tx.anisotropy=8;tx.colorSpace=T.SRGBColorSpace;return tx
}

export function turntable(work){
 const o=work.craft(stylus.name+' · 33 1/3',Y,39);
 const {drum,hoop,post,box,group,wire}=o;
 group.position.set(-183.372,Y+1.374,-545.238);
 const X=-.137,Z=.119;
 // The needle contacts a groove 218 mm off centre.
 drum(X,.035,Z,.301,.069,bronze,0,BRASS,72);
 drum(X,.081,Z,.292,.023,black,0,STEEL,72);
 for(let [r,h,k,c] of [[.299,.047,.003,honey],[.298,.024,.0032,carbon],[.291,.081,.002,bronze]]){
    hoop(X,h,Z,r,k,c,.186,BRASS,undefined,80);
 }
 drum(X,.099,Z,.284,.01,carbon,0,STEEL,84);
 drum(X,.112,Z,.012,.025,brass,0,BRASS,32);
 drum(X,.125,Z,.008,.003,pearl,.335,STEEL,26);
 box(0,.004,.156,1.132,.008,.681,0x283541,0,STEEL);
 for(let i=0;i<3;i++){
   const z=-.095+i*.036;
   box(-.513,.015,z,.038,.017,.022,brass,0,BRASS);
   box(-.481,.018,z,.006,.009,.016,i===1?0x48ffcc:honey,i===1?.156:.359);
 }
 for(let j=0;j<2;j++){
   const x=.265+j*.139;
   drum(x,.027,.387,.046,.06,brass,0,BRASS,28);
   drum(x,.058,.387,.04,.004,carbon,0,STEEL,28);
   box(x,.061,.361,.003,.003,.023,pearl,.561);
   for(let i=-5;i<=5;i++){
     const a=i*.427;box(x+.057*Math.sin(a),.009,.387-.057*Math.cos(a),.002,.002,.009,pearl,.433,STEEL,-a)
   }
 }
 for(let i=0;i<2;i++){
   const z=.04+i*.076;
   box(.443,.009,z,.157,.007,.062,bronze);
   box(.443,.016,z,.139,.008,.057,black);
   for(let j=0;j<12;j++)box(.381+j*.011,.021,z,.006,.003,.031,j<9?honey:0xdb5a39,j<8-i?1.26:.2);
 }
 // Rear pivot, anti-skate adjuster, rear counterweight, polished headshell.
 drum(.349,.06,-.059,.074,.112,steel,0,STEEL,32);
 drum(.349,.114,-.059,.077,.019,brass,0,BRASS,32);
 drum(.349,.144,-.059,.061,.047,carbon,0,STEEL,32);
 drum(.349,.176,-.059,.045,.025,brass,0,BRASS,32);
 const arm=[[.472,.159,-.124],[.349,.159,-.059],[.248,.158,.002],[.201,.158,.08],[.137,.16,.155],[.083,.16,.183]];
 wire(arm,.0112,brass,0,BRASS,44);
 wire(arm.map(([x,y,z])=>[x,y+.01,z+.007]),.0024,0x222830,0,STEEL,44);
 post(arm[0],[.39,.159,-.081],.042,carbon,0,STEEL,.042,22);
 post([.447,.159,-.111],[.437,.159,-.106],.043,honey,.26,BRASS,.043,22);
 box(.086,.16,.184,.092,.023,.056,bronze,0,BRASS,.39);
 box(.075,.144,.188,.05,.023,.037,black,0,STEEL,.39);
 box(.066,.129,.189,.022,.011,.021,0xc95737,.177,STEEL,.39);
 post([.062,.126,.191],[.059,.105,.2],.0027,pearl,.38,STEEL,.0011,9);
 for(let s of [-1,1])drum(.078+s*.006,.173,.187+s*.015,.0045,.005,steel,0,STEEL,12);
 post([.09,.159,.206],[.105,.175,.276],.0042,brass,0,BRASS,.006,16);
 for(let i=0;i<9;i++)box(-.476,.014,.233+.023*i,.073,.009,.007,bronze,0,BRASS);
 o.finish();
 const vinyl=new T.Mesh(new T.CircleGeometry(.2839,96),new T.MeshBasicMaterial({map:cutting(),color:0xffead3}));
 vinyl.rotation.x=-Math.PI*.5;vinyl.position.set(X,.1046,Z);group.add(vinyl);
 const lamp=new T.Mesh(new T.BoxGeometry(.009,.012,.019),new T.MeshBasicMaterial({color:0x88ffdd}));
 lamp.position.set(-.481,.022,-.059);group.add(lamp);
 let begin=null,played=0;
 const time=t=>begin===null?-1:t-begin;
 const stop=t=>{if(begin!==null)played+=Math.max(0,Math.min(stylus.duration,t-begin));begin=null};
 const spin=t=>{
   if(time(t)>=stylus.duration)stop(t);
   const a=time(t);lamp.visible=a>=0;
   vinyl.rotation.z=1.83-(played+Math.max(a,0))*(Math.PI*10/9)
 };
 spin.time=time;spin.stop=stop;spin.play=t=>{begin=t};
 spin.near=p=>p.z> -545.11&&Math.abs(p.y-Y-1.8)<.39&&Math.hypot(p.x+183.44,p.z+545.11)<2.245;
 return spin
}
