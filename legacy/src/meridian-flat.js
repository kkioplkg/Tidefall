import * as T from 'three';
import {random} from './sky.js';

const pi=Math.PI,tau=2*pi,S=[-1,1],warm=0xffd494,ivory=0xffecc7,ice=0x9df3e6,ink=0x191b2b,
  blush=0xc97455,oak=0xac724c,walnut=0x683834,copper=0x955644,brass=0xd09a63,green=0x2e615f,
  chalk=0xe8dbc3,ocean=0x34506b,rock=0x413948,blue=0x78b9cc,honey=0xffb660;
const swatch=[0x964847,0x406363,0x925849,0xb69764,0x232943,0x3c6f7c,0xc58453,0xd8bd94,0x764343,0x638c7c,0x7b5754];

// Folded leaves and pleated fabric use one double-sided, indexed mesh.
// The rib and back faces have slightly different colours.
function botanics(a){
 const positions=[],colours=[],indices=[],colour=new T.Color(),dice=random(31088);
 const {rod,stop,f,floor}=a;
 const vertex=(x,y,z,color,power)=>{
   colour.setHex(color).multiplyScalar(power);
   colours.push(colour.r,colour.g,colour.b);positions.push(x,floor+y,z);
 };
 function plant(x,z,size=1,y=0,pot=0x774639){
   const radius=size*.245;
   if(y<.04)stop(x,z,2*radius,2*radius);
   rod(x,y+size*.203,z,radius,size*.406,pot,0,2,[pi,0,0],'vent');
   rod(x,y+size*.391,z,radius*1.061,.051*size,brass,0,4);
   rod(x,y+size*.42,z,radius*.974,.026*size,ink);
   rod(x,y+.039*size,z,radius*.889,.057*size,ink);
   // Flowering rosettes cluster around the floor lamps. Windows instead get
   // the taller, cool foliage so it reads as a silhouette against the sky.
   if(pot===copper||pot===0x774639){
     for(let i=0;i<5;i++){
       const t=i*2.399+x;
       const u=x+size*.219*Math.cos(t),v=z+size*.219*Math.sin(t),h=y+size*(1.18+.091*i);
       a.beam([x,y+.412*size,z],[u,h,v],.009*size,0x588166,0,1);
       for(let k=0;k<4;k++){
         const angle=t+k*pi/2;
         a.ball(u+Math.cos(angle)*.033*size,h+.013*size,v+Math.sin(angle)*.033*size,
           .053*size,.109*size,.057*size,k%2?0xf2a360:0xffcb86,.437,2,
           [Math.sin(angle)*.717,0,-Math.cos(angle)*.717]);
       }
     }
   }
   for(let k=0;k<15;k++){
     const ang=tau*.38196*k+dice()*.41,dx=Math.sin(ang),dz=Math.cos(ang);
     const length=(1.12-dice()*.35)*size,wid=(.07+dice()*.06)*size;
     const tilt=.16+.82*k/15;
     const pigment=[0x66b499,0x519283,0x448971,0x7a9c64,0x709c84][k%5];
     const base=positions.length/3;
     for(let i=0;i<=8;i++){
       const t=i/8;
       const u=(.04+(t+.24*t*t)*tilt*.54)*length;
       const v=t*(1.1-.89*t*tilt*tilt)*length;
       const py=y+size*.411+v,px=x+dx*u,pz=z+dz*u;
       const w=wid*Math.pow(Math.sin(Math.pow(t,1.45)*pi),1.33);
       vertex(px-dz*w,py,pz+dx*w,pigment,.39+.41*t);
       vertex(px,py+w*.31,pz,pigment,.74+.76*t);
       vertex(px+dz*w,py,pz-dx*w,pigment,.49+.48*t);
       if(i===0)continue;
       const p=base+(i-1)*3;
       indices.push(p,p+1,p+4,p,p+4,p+3,p+1,p+2,p+4,p+4,p+2,p+5);
     }
   }
 }
 function vine(x,y,z,length){
   const n=Math.ceil(length/.091);
   const swatches=[0x477560,0x559a73,0x80a568,0x69aa83];
   let px=x,py=y,pz=z;
   for(let k=1;k<=n;k++){
     const t=k/n,dx=x+.088*Math.sin(t*7+x),dy=y-t*length,dz=z+.091*Math.cos(t*10+z);
     a.beam([px,py,pz],[dx,dy,dz],.009,0x647a42,0,1);
     px=dx;py=dy;pz=dz;
     const az=(k%2?0:pi)+dice()*.779,ux=Math.cos(az),uz=Math.sin(az);
     const v=.106+dice()*.139-.038*t,tone=swatches[k%4];
     const b=positions.length/3;
     for(let j=0;j<=4;j++){
       const s=j*.25,h=dy+v*(.117*s-.647*s*s);
       const u=dx+ux*v*s,r=dz+uz*v*s,w=v*.304*Math.sin(pi*Math.pow(s,.797));
       vertex(u-w*uz,h,r+w*ux,tone,.71);
       vertex(u,h+.247*w,r,tone,1.451);
       vertex(u+w*uz,h,r-w*ux,tone,.88);
       if(!j)continue;
       const p=b+(j-1)*3;
       indices.push(p,p+1,p+4,p,p+4,p+3,p+1,p+2,p+4,p+4,p+2,p+5);
     }
   }
 }
 function curtain(x,z,w,h=2.65,col=0xb78361){
   let start=positions.length/3;
   for(let j=0;j<=64;j++){
     const u=j/64,v=17*pi*u;
     const c=.71+.24*Math.sin(v+.9);
     vertex(x+(u-.5)*w,.082+.027*Math.sin(v),z+.12*Math.sin(v+.13),col,c*.69);
     vertex(x+(u-.5)*w*.924,h,z+.068*Math.sin(v),col,c);
     if(j>0){
       const p=start+(j-1)*2;indices.push(p,p+2,p+1,p+2,p+3,p+1)
     }
   }
 }
 function finish(){
   const g=new T.BufferGeometry();
   g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
   g.setAttribute('color',new T.Float32BufferAttribute(colours,3));g.computeVertexNormals();
   const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x17100d}));
   mesh.name='03 · day lilies & linen';f.root.add(mesh);
 }
 return {plant,curtain,vine,finish};
}
function details(a){
 const {box,rod,beam,ball,hoop,cushion,light,stop,tile,shadow}=a;
 const {plant,curtain,vine,finish}=botanics(a);
 function art(i,x,y,z,w,h,yaw=0,gain=.74){
   const sn=Math.sin(yaw),cs=Math.cos(yaw);
   box(x,y,z,w+.075,h+.075,.081,brass,0,4,[0,yaw,0]);
   box(x+sn*.044,y,z+cs*.044,w+.014,h+.014,.024,ink,0,2,[0,yaw,0]);
   tile(i,x+sn*.06,y,z+cs*.06,w,h,yaw,gain);
 }
 function pendant(x,z,y=2.236,r=.251,col=warm){
   const top=z< -425?3.18:2.77;
   rod(x,(top+y)/2,z,.011,top-y,brass);
   rod(x,top-.034,z,.114,.059,brass,0,4);
   rod(x,y+.108,z,.049,.261,copper,0,4);
   rod(x,y+.072,z,r,.155,brass,0,4,null,'vent');
   rod(x,y-.036,z,r*.875,.065,col,1.23);
   ball(x,y-.069,z,r*1.57,.129,r*1.57,col,1.51);
   light(x,y-.131,z,col===ice?-.77:.83);
 }
 function lamp(x,z,y=0,h=1.58,col=warm){
   const s=h*.16;
   if(y===0)stop(x,z,.269,.269);
   rod(x,y+h*.036,z,.159,.049,brass);
   rod(x,y+h*.5,z,.021,h,brass,0,4);
   rod(x,y+h,z,s,h*.28,col,1.19,2,null,'vent');
   for(let b of S)rod(x,y+h+b*.141*h,z,s*(b<0?1:.869),.014,brass);
   light(x,y+h,z,.63);
 }
 function rug(x,z,w,d,c,trim=0xb69875){
   box(x,.014,z,w,.023,d,c,0,6);
   for(let s of S){
     for(let [t,m] of [[.073,.026],[.133,.013],[.201,.033]]){
       box(x,.027,z+s*(d*.5-t),w-2*t,.005,m,trim,.203,6);
       box(x+s*(w*.5-t),.027,z,m,.005,d-2*t+m,trim,.203,6);
     }
     const n=Math.floor(d/.073);
     for(let i=0;i<n;i++)box(x+s*(w*.5+.026),.011,z+(i-n*.5)*.07,.079,.014,.032,trim,0,6);
   }
   for(let j=-2;j<=2;j++){
     const r=Math.min(d*.13,w*.102);
     box(x+1.65*j*r,.031,z,r,.011,r,trim,.21,6,[0,.785,0]);
     box(x+1.65*j*r,.038,z,.8*r,.005,.8*r,c,.34,6,[0,.785,0]);
   }
 }
 function mug(x,y,z,c=chalk,r=.056){
   rod(x,y+.064,z,r,.128,c,0,2,[pi,0,0],'vent');
   rod(x,y+.129,z,r*.856,.004,0x361c19);
   hoop(x+r,y+.072,z,.08,c,.12,2,[0,.37,0]);
   rod(x,y+.008,z,r*1.56,.015,c);
 }
 function notes(x,y,z,n=4){
   for(let i=0;i<n;i++){
     const yaw=Math.sin(i*15+x)*.17;
     box(x,y+.02+.041*i,z,.216,.037,.28,swatch[(i+1)*3%10],0,6,[0,yaw,0]);
     box(x+.004,y+.02+.041*i,z+.008,.201,.028,.279,chalk,.22,6,[0,yaw,0]);
   }
 }
 function chair(x,z,s,c,width=.777){
   stop(x,z,width,.76);
   for(let k of S){
     for(let j of S){
       beam([x+k*width*.43,.016,z+j*.347],[x+k*width*.361,.392,z+j*.279],.039,oak,0,1,'cube');
       shadow(x+k*width*.43,z+j*.347,.031,.031,.76);
     }
     cushion(x+k*(width*.5-.051),.573,z,.121,.303,.673,c,0,6);
   }
   cushion(x,.432,z,width,.224,.754,c,0,6);
   cushion(x,.816,z-.286*s,width-.07,.71,.221,c,0,6,[-.14*s,0,0]);
 }
 function sofa(x,z,s,tone,n=3){
   const width=.823*n+.43;
   stop(x,z,width,1.055);
   for(let k of S){
     for(let j of S){
       rod(x+k*(width*.5-.17),.112,z+j*.315,.047,.214,brass,0,4);
       shadow(x+k*(width*.5-.17),z+j*.315,.07,.07,.87);
     }
     cushion(x+k*(width*.5-.102),.55,z,.204,.534,.989,tone,0,6);
   }
   cushion(x,.301,z,width,.24,1.023,tone,0,6);
   for(let j=0;j<n;j++){
     const u=x+.82*(j-(n-1)*.5);
     cushion(u,.447,z+.095*s,.815,.21,.796,tone,0,6);
     cushion(u,.756,z-.351*s,.842,.713,.287,tone,0,6,[-.091*s,0,0]);
   }
   for(let k of S){
     const u=x+k*(width*.5-.547);
     cushion(u,.836,z-.106*s,.534,.568,.231,k<0?0xc69a61:0x58847b,0,6,[-s*.217,-k*.169,s*k*.211]);
     if(k===1)cushion(u-.378,.702,z+.01*s,.516,.364,.217,0xd4b7a4,0,6,[-s*.28,-.16,.034]);
   }
 }
 function table(x,z,r=.61,h=.475,c=oak){
   stop(x,z,1.79*r,1.79*r);
   rod(x,.074,z,r*.584,.072,ink);
   rod(x,.117,z,r*.58,.022,brass);
   rod(x,h*.53,z,.066,h-.092,brass,0,4);
   rod(x,h-.076,z,r*.964,.031,brass);
   rod(x,h-.031,z,r,.062,c,0,1,null,'vent');
 }
 function wall(x,z,w,d,color){
   const h=z< -426?3.19:2.796;
   stop(x,z,w,d,.31,true);box(x,h*.5,z,w,h,d,color,0,1);
   for(const y of [.113,h-.087])box(x,y,z,w+.044,.092,d+.044,brass,0,4);
 }
 function tray(x,y,z){
   rod(x,y+.022,z,.222,.037,chalk,0,2,[pi,0,0],'vent');
   for(let j=0;j<5;j++){
     const u=x+.113*Math.sin(tau*j/5),w=z+.114*Math.cos(tau*j/5);
     ball(u,y+.089,w,.157,.143,.156,j%2?0xd8702e:0xbac36a,.4,2);
     rod(u,y+.159,w,.009,.069,copper,0,2,[.187,0,-.332]);
   }
 }
 return {plant,curtain,vine,finish,art,pendant,lamp,rug,mug,notes,chair,sofa,table,wall,tray};
}


export function furnish(a){
  const b=details(a);
  residence(a,b);gallery(a,b);library(a,b);
  b.finish();
  return animate(a);
}


function residence(a,b){
 const {box,rod,ball,beam,cushion,hoop,stop,light,tile}=a;
 const {plant,curtain,art,pendant,lamp,rug,mug,notes,sofa,table,wall,tray}=b;
 // Private rooms are set behind a brass-edged threshold on the river floor.
 wall(-121.53,-408.093,.186,4.749,0x5c3935);
 wall(-121.53,-401.396,.186,5.244,0x5c3935);
 for(const z of [-405.706,-404.027]){
   box(-121.536,1.248,z,.259,2.5,.096,brass,0,4);
   box(-121.39,1.263,z,.028,1.973,.023,warm,1.16);
 }
 box(-121.53,2.589,-404.871,.226,.424,1.921,walnut,0,1);
 box(-121.53,.017,-404.871,.315,.014,1.688,brass,0,4);
 tile(3,-121.408,2.578,-404.871,1.747,.286,pi/2,1.63);
 for(const [index,z] of [-408.845,-407.099,-402.992,-401.212].entries()){
   for(let k=-4;k<=4;k++)box(-121.412,1.414,z+.166*k,.055,2.609,.054,brass,0,4);
   art('trip'+index,-121.303,1.393,z,1.056,1.455,pi/2,.87);
   box(-121.243,2.277,z,.188,.081,.996,brass);
   box(-121.23,2.216,z,.097,.036,.869,ivory,1.11);
 }
 // An upright piano with seven octaves, hinged music rest and damper pedals.
 const px=-133.236,pz=-403.121;
 wall(-133.593,-403.477,.139,3.41,0x4c393b);
 stop(px+.057,pz,.737,1.611);stop(px+1.165,pz,.474,.932);
 box(px-.083,.669,pz,.456,1.279,1.574,ink);
 box(px+.017,1.303,pz,.667,.071,1.654,0x4d332d,0,1);
 box(px+.194,.747,pz,.593,.147,1.554,walnut,0,1);
 box(px+.245,.817,pz,.49,.037,1.472,ink);
 box(px+.156,1.057,pz,.036,.347,1.427,0x5c3326,0,1);
 box(px+.176,1.223,pz,.014,.024,1.309,honey,.65);
 // Animated keybed is mounted independently by music-room.js.
 for(let k of S){
   box(px+.248,.487,pz+k*.749,.435,.789,.092,ink);
   box(px+.253,.101,pz+k*.733,.621,.096,.134,brass);
   box(px+.225,1.034,pz+.127*k,.029,.279,.252,oak,0,1);
   tile('score',px+.245,1.039,pz+.127*k,.239,.246,pi/2,.84);
   for(let j of S){
     rod(px+1.165+k*.134,.239,pz+.314*j,.034,.476,walnut);
     a.shadow(px+1.165+k*.134,pz+.314*j,.038,.038,.751);
   }
 }
 for(let k=-1;k<=1;k++)box(px+.31,.095,pz+.084*k,.216,.044,.056,brass,0,4,[0,0,-.196]);
 cushion(px+1.165,.481,pz,.464,.124,.966,0x743b35,0,6);
 notes(px+.106,1.339,pz-.457,3);plant(px-.077,pz+.52,.493,1.341);
 art('chart',px-.217,2.019,pz,1.573,.887,pi/2,.74);
 pendant(px+.778,pz,2.301,.202);
 plant(-132.34,-401.267,1.44,0,green);
 rug(-126.31,-401.91,4.182,3.246,0x2c5255);
 sofa(-126.392,-402.988,1,0xb75a48);
 table(-126.559,-401.342,.644,.436);
 notes(-126.431,.437,-401.578,2);mug(-126.822,.437,-401.312);
 plant(-126.403,-401.135,.248,.437,green);
 lamp(-128.281,-403.085);
 curtain(-129.81,-399.04,1.627);
 curtain(-122.596,-399.04,1.511);
 pendant(-126.561,-401.401,2.178,.366);
 plant(-122.359,-399.823,1.239,0,ink);
 // A still-playing record. The spindle and tonearm stay anchored while only
 // the little label and its index mark turn.
 const rx=-122.111,rz=-402.386;
 stop(rx,rz,.687,2.154);
 box(rx,.433,rz,.682,.784,2.094,oak,0,1);
 box(rx,.823,rz,.731,.066,2.17,walnut,0,1);
 box(rx-.346,.489,rz,.023,.579,1.963,ink);
 for(let i=0;i<35;i++){
   const z=rz-.882+.047*i;
   box(rx-.369,.432,z,.066,.324+.043*Math.sin(i),.033,swatch[i%11],0,6,[.105,0,0]);
 }
 box(rx,.916,rz,.499,.123,.599,ink);
 rod(rx,.99,rz,.226,.036,brass);
 rod(rx,1.013,rz,.217,.018,0x182231);
 for(let k=0;k<4;k++)hoop(rx,1.023,rz,.236+k*.05,0x3a414d,0,2,[pi/2,0,0]);
 rod(rx,1.037,rz,.081,.015,blush);
 rod(rx,1.061,rz,.008,.049,brass);
 rod(rx+.19,1.021,rz+.224,.039,.099,copper);
 beam([rx+.19,1.086,rz+.224],[rx-.077,1.066,rz+.136],.011,brass);
 box(rx-.077,1.058,rz+.136,.045,.047,.034,ink);
 for(let k of S){
   const z=rz+k*.736;
   box(rx,1.195,z,.38,.681,.341,ink);
   for(let j of S){
     rod(rx-.197,1.184+j*.151,z,.134,.049,0x323247,0,2,[0,0,pi/2]);
     hoop(rx-.233,1.184+j*.151,z,.222,brass,.26,2,[0,pi/2,0]);
     ball(rx-.24,1.184+j*.151,z,.062,.119,.119,ink);
   }
   art(k<0?'trip1':'trip3',-121.743,2.031,rz+k*.399,.766,.991,-pi/2,.81);
 }
 // Sleeping alcove. A wheeled suitcase, tickets, reading lamp and a travel
 // itinerary on the wall distinguish it from the leased common areas.
 wall(-127.415,-407.864,.142,5.103,0x67483c);
 wall(-131.76,-405.397,3.61,.169,0x815644);
 wall(-130.002,-409.916,4.902,.111,0x62443c);
 art('flora',-130.216,1.935,-409.803,2.032,1.029);
 const bx=-130.318,bz=-408.409;
 stop(bx,bz,2.009,2.537);
 rug(bx,bz+.181,3.433,3.403,0x744044);
 box(bx,.248,bz,1.996,.335,2.365,oak,0,1);
 box(bx,.754,bz-1.133,2.033,1.176,.132,walnut,0,1);
 for(let j=-4;j<=4;j++)cushion(bx+j*.213,.843,bz-1.034,.202,.881,.111,0x895548,0,6);
 cushion(bx,.501,bz,1.925,.294,2.244,chalk,0,6);
 cushion(bx,.637,bz+.334,2.006,.277,1.806,0x496e76,0,6);
 cushion(bx,.743,bz+.757,2.06,.109,.666,0xba7751,0,6);
 for(let k of S){
   cushion(bx+.432*k,.74,bz-.708,.767,.262,.492,chalk,0,6,[.229,k*.064,.096*k]);
   cushion(bx+1.006*k,.522,bz+.318,.104,.431,1.704,0x40626a,0,6);
   cushion(bx+1.039*k,.567,bz+.754,.063,.448,.653,0xae6744,0,6);
   const x=bx+k*1.404;
   stop(x,bz-.75,.592,.657);
   box(x,.353,bz-.75,.592,.571,.614,walnut,0,1);
   for(const v of [.267,.514]){
     box(x,v,bz-.437,.524,.224,.061,oak,0,1);
     box(x,v,bz-.394,.166,.027,.037,brass);
   }
   if(k<0)lamp(x,bz-.742,.644,.591);
   else notes(x,.642,bz-.71,4);
 }
 const sx=-132.704,sz=-406.512;
 stop(sx,sz,.443,.742);
 cushion(sx,.54,sz,.434,.844,.718,green);
 for(let k of S){
   for(let h of S)ball(sx+.14*h,.116,sz+.264*k,.12,.133,.12,ink);
   box(sx+.222,.536,sz+.22*k,.029,.827,.05,brass);
   rod(sx,1.121,sz+.166*k,.024,.476,brass);
 }
 box(sx,1.363,sz,.063,.066,.413,ink);
 tile('trip0',sx+.23,.62,sz,.136,.178,pi/2,.73);
 art('trip2',-127.552,1.529,-408.226,.93,1.229,-pi/2);
 art('trip3',-127.552,1.529,-406.983,.93,1.229,-pi/2);
 pendant(-128.348,-407.13,2.394,.203);
 // Breakfast counter and kitchen under the north-facing transom window.
 const kx=-124.444,kz=-409.717;
 wall(kx,kz-.493,5.71,.106,0x4e4241);
 stop(kx,kz,5.224,.888);
 box(kx,.472,kz,5.191,.866,.78,walnut,0,1);
 box(kx,.916,kz,5.279,.076,.868,0xccb79c,0,3);
 for(let j=-3;j<=3;j++){
   const x=kx+.733*j;
   box(x,.487,kz+.401,.695,.731,.069,green,0,1);
   box(x+.24,.641,kz+.448,.036,.263,.052,brass);
   box(x,2.208,kz-.154,.718,.902,.461,oak,0,1);
   box(x,2.208,kz+.089,.678,.854,.032,walnut,0,1);
   box(x,1.901,kz+.131,.327,.024,.034,brass);
   box(x,1.732,kz-.01,.682,.041,.094,warm,1.47);
   if(j%2)light(x,1.689,kz+.156,.462);
 }
 box(kx,.96,kz,1.086,.029,.502,ink);
 for(let s of S)hoop(kx+.243*s,.98,kz,.406,copper,.51,2,[pi/2,0,0]);
 const u=kx-1.507;
 box(u,.965,kz,.803,.035,.478,0x4a5963);
 box(u,.986,kz,.68,.013,.389,ink);
 rod(u,1.201,kz-.258,.026,.454,brass);
 box(u,1.424,kz-.124,.051,.054,.318,brass);
 rod(u,1.371,kz+.031,.028,.15,brass);
 tray(kx+.916,.955,kz+.093);plant(kx+2.24,kz-.032,.594,.953,ivory);
 box(kx+1.612,1.242,kz,.457,.58,.412,ink);
 box(kx+1.612,1.367,kz+.249,.48,.324,.162,copper);
 mug(kx+1.612,1.022,kz+.296);
 for(let j=0;j<4;j++)rod(kx-2.328+.116*j,1.128,kz+.045,.046,.349,swatch[j+3]);
 table(-126.064,-407.028,.658,.793);
 mug(-125.883,.794,-406.813,green);
 tray(-126.209,.794,-407.166);
 pendant(-126.064,-407.028,2.091,.291);
 for(let j of S){
   const u=-126.051+.394*j,z=-406.25;
   stop(u,z,.373,.373);rod(u,.29,z,.058,.491,brass);
   rod(u,.071,z,.203,.07,ink);rod(u,.507,z,.207,.078,copper);
   rod(u,.566,z,.207,.078,green,0,6);
 }
}


function gallery(a,b){
 const {box,beam,rod,hoop,ball,stop,tile,light}=a;
 const {lamp,plant,table,pendant,sofa,rug,chair,notes,mug,art}=b;
 // A suspended orrery above a recirculating planter. No parts cross the lift
 // landing. The two planted islands flank an uninterrupted view of the river.
 rug(-116.304,-404.84,8.861,1.926,0x233948,0xc8a477);
 for(let k=0;k<3;k++){
   const x=-113.421-k*2.656;
   box(x,2.691,-404.85,.153,.139,6.441,0x77452f,0,1);
   for(let s of S){
     box(x,2.611,-404.85+s*2.299,.105,.021,1.688,ivory,1.28);
     light(x,2.524,-404.85+s*2.299,.383);
   }
 }
 for(let z of [-400.126,-404.889,-408.504])pendant(-119.007,z,2.42,.282,ice);
 const px=-114.39,pz=-408.377;
 stop(px,pz,3.904,1.056);
 box(px,.293,pz,3.879,.536,1.072,rock,0,3);
 box(px,.433,pz,3.918,.034,1.11,ice,1.031);
 box(px,.557,pz,3.948,.101,1.133,brass,0,4);
 box(px,.606,pz,3.782,.035,.987,ink,0,3);
 for(let j=-3;j<=3;j++){
   const x=px+j*.529,size=[.762,.61,.421,.241,.318,.639,.821][j+3];
   plant(x,pz+.18*Math.cos(j*2.456),size,.62,green);
 }
 rod(px,1.27,pz,.019,1.311,brass);ball(px,1.874,pz,.488,.488,.488,warm,2.03);
 light(px,1.879,pz,1.07);
 for(let k=0;k<3;k++)hoop(px,1.867,pz,1.413+k*.468,k===1?warm:brass,k===1?.72:.135,4,[1.282,.231*k,.18]);
 for(let s of S){
   const x=px+s*1.744;
   rod(x,1.682,pz-.582,.061,2.159,brass);
   beam([x,2.689,pz-.582],[x,2.689,-410.374],.054,brass);
   box(x,1.607,pz-.494,.038,1.701,.034,warm,1.67);
 }
 plant(-111.514,-406.912,1.179,0,ink);
 plant(-117.222,-409.488,1.097,0,copper);
 plant(-112.033,-402.195,1.346,0,ink);
 plant(-120.461,-400.738,1.566,0,copper);
 // Quiet seats at the window, a book turned upside down and tea left out.
 rug(-114.762,-401.293,4.273,3.103,0x8e4c42);
 sofa(-114.744,-402.665,1,green,2);
 lamp(-116.201,-402.621,0,1.676,warm);
 table(-114.736,-401.112,.589);
 mug(-114.463,.482,-401.001,blush);notes(-114.847,.481,-401.19,3);
 chair(-116.413,-400.728,-1,blush,1.037);
 pendant(-114.745,-401.111,2.217,.317);
 for(let k of S){
   box(-119.013+k*1.357,.019,-405.881,.041,.017,8.253,brass,.37);
   for(let j=0;j<17;j++)box(-119.013+k*1.286,.016,-402.003-.482*j,.03,.017,j%3?.089:.244,warm,.62);
 }
 // Local artwork and a rail of postcards from the pilot's crossings.
 art('flora',-121.753,1.728,-408.055,2.269,1.365,-pi/2,.74);
 box(-121.826,.869,-407.894,.526,.051,2.51,oak,0,1);
 stop(-121.826,-407.894,.528,2.539);
 for(let k of S)box(-121.761,.533,-407.894+k*1.026,.153,.662,.204,brass);
 for(let j=0;j<7;j++){
   const z=-408.711+j*.276;
   box(-121.906,1.036,z,.076,.28,.225,brass);
   tile('trip'+j%4,-121.953,1.045,z,.197,.246,-pi/2,.83);
 }
 plant(-121.911,-406.89,.59,.896,ivory);
 art('chart',-127.227,1.714,-407.664,2.274,1.319,pi/2,.73);
 for(let k=0;k<6;k++)box(-127.261,1.336,-405.52-.195*k,.093,2.594,.055,brass,0,4);
 box(-124.384,2.719,-406.012,5.723,.133,.131,oak,0,1);
 box(-124.292,2.618,-406.018,4.639,.053,.043,warm,.852);
 for(let j=0;j<10;j++){
   box(-125.038-j*.369,2.728,-401.41,.047,.076,4.936,brass,0,4);
 }
 art('trip3',-131.785,1.498,-405.204,1.229,1.731,0,.76);
 for(let x of [-132.912,-130.638]){
   for(let k=-2;k<=2;k++)box(x+k*.109,1.417,-405.276,.043,2.633,.073,brass,0,4);
 }
}


function library(a,b){
 const {box,beam,rod,hoop,ball,stop,tile,light,cushion,f,floor}=a;
 const {plant,table,pendant,rug,chair,notes,mug,art,lamp,curtain}=b;
 const pick=random(16620);
 // Spines have distinct widths, heights, linen colours and foil rules. Leave
 // sections open for reading lamps, planters and the lending desk attendant.
 const sz=-439.081;
 stop(-124,sz,19.24,.809);
 for(let j=0;j<6;j++){
   const x=-132.038+j*3.221;
   box(x,1.476,sz-.227,3.231,2.88,.2,walnut,0,1);
   for(let s of S){
     box(x+s*1.562,1.463,sz,.086,2.876,.626,oak,0,1);
     box(x+s*1.558,1.451,sz+.336,.071,2.871,.051,brass,0,4);
   }
   box(x,1.433,sz,.091,2.807,.606,copper);
   box(x,2.696,sz+.233,2.901,.438,.206,ink);
   tile(6+j,x,2.711,sz+.353,2.318,.32,0,1.34);
   box(x,.112,sz,3.226,.224,.771,walnut,0,1);
   for(let k=0;k<=5;k++){
     const y=.211+.441*k;
     box(x,y,sz,3.117,.048,.665,oak,0,1);
     box(x,y-.028,sz+.227,2.993,.016,.039,warm,k%2?1.07:.426);
     if(k===5)continue;
     for(let s of S){
       let u=-.671;
       const stack=k===2&&(j+(s+1)/2)%3===1;
       if(stack){
         plant(x+s*.81,sz+.069,.279,y+.028,copper);
         notes(x+s*.81+.391,y+.028,sz+.139,5);
         continue;
       }
       while(u<.623){
         const w=.037+.095*pick();
         const h=.219+.16*pick();
         const xx=x+s*.777+u+w*.5;
         const color=swatch[Math.floor(pick()*swatch.length)];
         box(xx,y+.028+h*.5,sz+.093,w,h,.292,color,0,6);
         if(pick()<.78)box(xx,y+h-.024,sz+.242,w*.841,.011,.009,j%2?chalk:brass,.379);
         if(pick()<.38)box(xx,y+.117,sz+.239,w*.511,.051,.009,chalk,.293);
         u+=w+.011;
       }
     }
   }
   box(x,3.137,sz+.614,1.824,.057,.14,ivory,1.67);
   light(x,2.821,sz+.641,.723);
 }
 // A shallow circulation counter with a 1.2 m clear aisle behind it.
 const dx=-124.483,dz=-436.017;
 stop(dx,dz,3.623,.848);
 box(dx,.561,dz,3.53,1.085,.73,green,0,1);
 box(dx,1.109,dz,3.756,.114,.95,oak,0,1);
 box(dx,.119,dz,3.568,.104,.791,brass);
 for(let j=-14;j<=14;j++)box(dx+.116*j,.613,dz+.378,.029,.914,.081,j%4?oak:brass);
 box(dx,.64,dz+.434,2.991,.57,.11,ink);
 tile(2,dx,.639,dz+.504,2.831,.421,0,1.44);
 notes(dx-.788,1.171,dz+.074,5);notes(dx-1.044,1.171,dz+.099,4);
 plant(dx+1.461,dz+.083,.549,1.173,ink);mug(dx+1.073,1.177,dz+.147);
 rod(dx+.571,1.374,dz,.032,.431,brass);
 box(dx+.571,1.544,dz,.782,.44,.069,ink);
 tile('chart',dx+.571,1.548,dz+.043,.729,.378,0,1.63);
 for(let x of [dx-1.131,dx+.125,dx+1.283])pendant(x,dz,2.454,.246);
 rug(dx,-433.784,4.921,3.099,0x713b34);
 for(let k of S){
   const x=dx+k*2.662;
   plant(x,dz+.39,1.448,0,k<0?green:copper);
 }
 // Circular reading tables with upholstered low chairs and hanging lamps.
 for(const [x,z,tone] of [[-116.32,-435.961,green],[-124.944,-431.31,ocean],[-130.741,-431.717,blush]]){
   table(x,z,.773,.776);
   for(const k of S){
     chair(x+.784*k,z+.73*k,k,tone,.719);
     mug(x+.389*k,.78,z+.194*k,k<0?chalk:green);
   }
   notes(x-.189,.781,z-.041,3);pendant(x,z,2.32,.357);
 }
 for(let i=0;i<3;i++){
   const z=-431.01-i*2.498;
   art('trip'+i,-114.018,1.703,z,1.219,1.636,-pi/2,.8);
   box(-114.173,2.682,z,.351,.102,1.291,oak);
   box(-114.273,2.628,z,.088,.033,1.173,warm,1.33);
 }
 for(let [x,z] of [[-115.771,-430.49],[-132.912,-430.711],[-128.251,-430.84],[-116.93,-432.973]]){
   plant(x,z,1.221,0,green);
 }
 curtain(-128.993,-429.826,1.464,3.14,0x915250);
 curtain(-122.129,-429.826,1.537,3.14,0x915250);
 // Piano recital nook. The bent rim, soundboard and strings are independent
 // physical components, with a real keybed and separate coloured felt strip.
 const x=-130.744,z=-436.821;
 stop(x,z+.272,2.467,3.207);
 rug(x,z+.515,5.143,3.586,0x224a4b);
 for(let j=-10;j<=10;j++){
   const v=z+.251*j;
   box(-133.858,1.613,v,.147,3.15,.149,j%4?walnut:brass,0,1);
   box(-133.702,1.64,v,.09,.36+1.33*(1+Math.sin(j*.751)),.061,j%3?brass:warm,j%3?.419:1.09);
 }
 const path=new T.Shape();
 path.moveTo(-.84,.604);path.lineTo(-.84,-.78);path.bezierCurveTo(-.84,-1.213,-.64,-1.398,-.263,-1.398);
 path.bezierCurveTo(.43,-1.398,.03,-.637,.646,-.477);path.bezierCurveTo(.861,-.403,.851,-.197,.851,.577);
 path.lineTo(-.84,.604);path.closePath();
 for(let [height,tone,s] of [[.749,0x171424,1],[.946,0xad7340,.931],[.966,0x45312d,.86]]){
   const g=new T.ExtrudeGeometry(path,{depth:height===.749?.225:.025,bevelEnabled:true,bevelSize:.013,bevelThickness:.009,bevelSegments:2,curveSegments:10});
   const mesh=new T.Mesh(g,new T.MeshPhongMaterial({color:tone,specular:0xb48c68,shininess:59,emissive:0x130b0a}));
   mesh.name='Lumen · recital grand';
   mesh.rotation.x=pi/2;mesh.scale.set(s,s,1);mesh.position.set(x,floor+height+(height===.749?.225:.025),z);
   f.root.add(mesh)
 }
 for(let i=0;i<35;i++){
   const x0=x-.698+i*.04;
   beam([x0,1.014,z+.428],[x0-.022,1.016,z-.288-.777*(1-i/34)],.004,brass,.327);
 }
 for(let k of [-.688,-.184,.386])beam([x+k,1.027,z+.379],[x+k-.018,1.027,z-.537+k*.548],.026,brass,.23);
 box(x,.786,z+.699,1.69,.117,.39,ink);
 // The grand and the upright share their physical 88-key mechanism.
 for(let k of S){
   box(x+.781*k,.855,z+.713,.091,.223,.354,ink);
   for(const [u,v] of [[k*.687,.376],[k*.145-.197,-.796]]){
     rod(x+u,.4,z+v,.053,.746,ink);
     ball(x+u,.099,z+v,.139,.127,.143,brass,0,4);
   }
   box(x+k*.131,1.147,z+.485,.251,.271,.03,walnut);
   tile('score',x+k*.131,1.148,z+.512,.237,.251,0,.79);
 }
 for(const k of S)for(const s of S)rod(x+k*.361,.26,z+1.511+.131*s,.031,.432,brass);
 cushion(x,.495,z+1.511,.917,.132,.487,0x9d5044,0,6);
 lamp(-132.491,-436.052);
 plant(-128.73,-436.98,1.59,0,copper);
 for(let k=0;k<3;k++){
   const d=1.73+k*.668;
   hoop(x,2.59+k*.179,z+.16,d,k===0?brass:warm,k===0?0:1.014,4,[pi/2,0,0]);
   for(let j=0;j<4;j++){
     const u=x+Math.cos(j*pi*.5)*d*.46,v=z+.16+Math.sin(j*pi*.5)*d*.46;
     rod(u,2.88+.091*k,v,.009,.591-.166*k,brass);
   }
 }
 light(x,2.444,z+.086,.887);
 // Uprights in the garden double as the two end posts for a suspended
 // bronze planting rail. Leave at least 2.45 m clear across the aisle.
 for(const u of [-128.139,-121.598]){
   const v=-432.91;
   stop(u,v,.596,.603);
   rod(u,.171,v,.311,.251,rock,0,3);
   rod(u,1.68,v,.091,3.052,oak,0,1);
   for(let j=0;j<5;j++)rod(u,.416+j*.64,v,.136,.072,brass);
   for(let k of S)beam([u,2.14,v],[u+.778*k,3.106,v],.052,brass);
   for(let j=-3;j<=3;j++){
     b.vine(u+j*.171,3.031,v+(j%2?.117:-.116),.88-.156*Math.abs(j)+.13*Math.cos(u*.23+j));
   }
 }
 box(-124.866,3.043,-432.91,9.36,.134,.243,oak,0,1);
 for(let j=-6;j<=6;j++){
   const x=-124.866+j*.689;
   b.vine(x-.233,3.016,-432.812,.162+.127*(1.+Math.sin(j*4.1)));
   const length=.117+.351*(.5+.5*Math.sin(j*2.046));
   rod(x,3.029-length*.5,-432.91,.014,length,brass);
   ball(x,3.031-length,-432.91,.141,.178,.141,j%3?warm:ice,1.679);
 }
 art('flora',-133.877,1.632,-431.488,2.055,1.297,pi/2,.804);
 for(let j=-4;j<=4;j++){
   const x=-133.811,z=-431.481+j*.283;
   b.vine(x,3.105,z,.403+.279*Math.cos(j*.91));
   box(x,3.09,z,.217,.136,.273,brass);
 }
}

// One small dynamic batch carries both the moving planetary model in the
// vestibule and the highlights on the spinning vinyl across the landing.
function animate(a){
 const bodies=new T.InstancedMesh(new T.SphereGeometry(.5,12,9),new T.MeshBasicMaterial(),14);
 bodies.instanceMatrix.setUsage(T.DynamicDrawUsage);bodies.name='03 · soft orbit';
 bodies.userData.animated=true;bodies.frustumCulled=false;a.f.root.add(bodies);
 const m=new T.Matrix4(),point=new T.Vector3(),scale=new T.Vector3(),q=new T.Quaternion();
 const pivot=new T.Vector3(-114.39,a.floor+1.867,-408.377);
 const planes=[0,1,2].map(k=>new T.Euler(1.282,.231*k,.18));
 const colour=new T.Color();
 for(let j=0;j<14;j++){
   bodies.setColorAt(j,colour.setHex([ice,ivory,0xff9866,0x98baff,0xe28d74,0x9cc692][j%6]).multiplyScalar(j<6?1.39:.812));
 }
 const axis=new T.Vector3(0,1,0);
 const tick=(t,p)=>{
   bodies.visible=p.x> -144&&p.x< -82&&p.z< -375&&p.z> -429;
   if(!bodies.visible)return;
   for(let k=0;k<6;k++){
     const i=k%3,r=(1.413+i*.468)*.47,phase=(k>=3?pi:0)+i*1.839+t*(.231+.276/(i+1));
     point.set(r*Math.cos(phase),r*Math.sin(phase),0).applyEuler(planes[i]).add(pivot);
     bodies.setMatrixAt(k,m.compose(point,q.identity(),scale.setScalar(k<3?.126+.017*i:.071)));
   }
   for(let k=0;k<8;k++){
     const theta=t*3.49066+.213*k;
     const r=k===0?.052:.065;
     point.set(-122.111+r*Math.sin(theta),a.floor+1.046,-402.386+r*Math.cos(theta));
     scale.set(k===0?.033:.009,.007,k===0?.018:.012);
     bodies.setMatrixAt(k+6,m.compose(point,q.setFromAxisAngle(axis,theta),scale));
   }
   bodies.instanceMatrix.needsUpdate=true;
 };
 tick(0,pivot);return tick;
}

