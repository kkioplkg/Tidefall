import {Casting,pi,tau,S,ink,night,bole,oak,rosewood,bronze,brass,gilt,steel,pewter,jade,opal,snow,ivory,carmine,leather,metal,enamel,velvet,wood,satin,floor} from './meridian-brass.js';

function shell(a,solid){
 const h=new Casting(),W=11.52;
 // Origin is centred in the entrance. A player-sized margin is applied by
 // world.block, so leave the full passage between the bronze door posts.
 solid(-13,13,-13,-8.98);
 solid(-3.98,3.98,-9,-6.12);
 h.box(0,.016,-4.49,23.427,.038,8.994,0x26314a,floor);
 h.box(0,2.303,-9.094,23.541,4.59,.233,0x313247,enamel);
 h.box(0,4.73,-4.531,23.875,.202,9.09,night);
 h.box(0,3.967,-.135,23.779,1.37,.19,night);
 h.box(0,3.314,-.153,23.643,.045,.32,bronze);
 h.box(0,3.349,-.326,23.643,.024,.029,gilt,10.942);
 h.box(0,.027,.023,3.109,.061,.327,bronze);
 for(let s of S){
   const group=(l,r,back,front)=>solid(s>0?l:-r,s>0?r:-l,back,front);
   group(W,13,-9,0);
   group(1.566,13,-.212,.159);
   group(2.277,10.859,-1.639,-.21);
   group(4.15,11.56,-9,-8.057);
   group(4.535,8.971,-5.675,-4.631);
   if(s<0)group(6.24,6.9,-6.351,-5.618);
   group(10.475,11.54,-7.837,-1.273);
   h.box(s*W,2.367,-4.571,.183,4.672,9.217,bole,wood);
   // Storefront mullions, inset wood trim and returned bronze jambs.
   for(let x of [1.608,4.116,6.638,9.16,11.51]){
     h.box(s*x,1.731,-.018,.079,3.369,.19,brass);
     h.box(s*x,1.601,-.139,.049,2.881,.061,rosewood,wood);
   }
   h.box(s*6.683,.196,-.029,10.173,.357,.381,night);
   h.box(s*6.683,.402,-.051,10.133,.048,.396,brass);
   h.box(s*6.683,.443,.128,10.114,.023,.033,gilt,10.88);
   h.box(s*1.565,1.651,-.197,.106,3.2,.328,rosewood,wood);
   h.box(s*1.561,1.628,-.354,.067,3.118,.039,gilt);
   h.box(s*1.579,1.762,-.388,.021,2.472,.036,snow,11.531);
   // Gold inlay on the floor in front of the clock.
   h.box(s*1.447,.037,-2.973,.014,.002,5.687,bronze);
   h.box(s*1.405,.037,-2.973,.004,.002,5.687,brass);
   for(const z of [-1.842,-4.669,-7.14]){
     h.box(s*7.408,4.472,z,8.431,.229,.19,bole,wood);
     h.box(s*7.408,4.372,z,8.441,.081,.033,brass);
   }
   for(const x of [3.929,8.539,10.466]){
     h.box(s*x,4.335,-4.51,.261,.247,8.977,rosewood,wood);
     h.box(s*x,4.219,-4.51,.269,.065,8.984,bronze);
     h.box(s*x,4.201,-4.51,.079,.044,8.634,snow,11.124);
   }
   // Side vitrines: hide the solid wall behind curved ribbed wall lights,
   // pairs of inspection bays and vertical slats.
   h.box(s*11.193,2.166,-4.649,.497,4.269,6.732,ink);
   h.box(s*10.964,.561,-4.625,.511,1.028,6.674,rosewood,wood);
   h.box(s*10.953,1.067,-4.625,.529,.049,6.735,brass);
   for(let j=0;j<33;j++){
     const z=-1.531-j*.197;
     h.box(s*10.936,2.455,z,.127,2.708,.036,bronze);
   }
   for(const [idx,z] of [-2.51,-4.585,-6.717].entries()){
     h.box(s*10.823,2.497,z,.112,2.517,1.721,night);
     h.box(s*10.753,2.497,z,.042,2.383,1.63,jade,velvet);
     for(const t of S){
       h.box(s*10.719,2.514,z+t*.785,.037,2.397,.041,brass);
       h.box(s*10.675,2.514,z+t*.745,.039,2.339,.012,gilt,10.996);
     }
     h.ring(s*10.697,2.5,z,.598,.012,brass,metal,36,5,'x');
     h.ring(s*10.666,2.5,z,.456,.007,gilt,metal,32,4,'x');
     h.sphere(s*10.617,2.5,z,.244,gilt,metal,16);
     h.sphere(s*10.535,2.5,z+(idx-1)*.191,.237,night,enamel,16);
     const orbit=idx*1.488+s*.923;
     h.sphere(s*10.627,2.5+.456*Math.cos(orbit),z+.456*Math.sin(orbit),.032,opal,11.369,10);
     for(let j=0;j<27;j++){
       const w=pi*j/13.5;
       h.box(s*10.691,2.5+Math.cos(w)*.656,z+Math.sin(w)*.656,.012,.012,.012,
         j%3?bronze:gilt,j%3?metal:10.685);
     }
   }
   // Front cases with one exhibit between every pair of mullions.
   const center=s*6.561;
   h.box(center,.423,-.909,8.531,.753,1.367,rosewood,wood);
   h.box(center,.809,-.916,8.608,.051,1.447,brass);
   h.box(center,.863,-.913,8.57,.067,1.418,night,enamel);
   h.box(center,.73,-1.612,8.335,.019,.026,gilt,10.883);
   for(let j=0;j<12;j++){
     h.box(s*(2.631+.719*j),.437,-1.604,.631,.387,.031,bole,wood);
     h.box(s*(2.631+.719*j),.491,-1.648,.161,.022,.067,brass);
   }
   // Long bench with bent-metal footrails and a bank of drawers at each end.
   const u=6.753*s;
   h.box(u,.865,-5.142,4.47,.096,1.058,oak,wood);
   h.box(u,.808,-5.138,4.409,.025,1.042,brass);
   h.box(u,.757,-5.14,4.38,.082,1.018,rosewood,wood);
   h.box(u,.779,-4.625,4.273,.013,.023,gilt,10.916);
   for(const sign of S){
     const x=u+sign*1.674;
     h.box(x,.391,-5.144,.744,.697,.906,bole,wood);
     for(let i=0;i<3;i++){
       h.box(x,.204+i*.189,-4.687,.665,.172,.065,rosewood,wood);
       h.box(x,.227+i*.189,-4.622,.179,.019,.066,brass);
     }
   }
   h.rail([u-1.372,.257,-4.738],[u+1.372,.257,-4.738],.019,brass,metal,10);
   // Illuminated walnut compartments and instrument drawer storage.
   const q=7.74*s;
   h.box(q,2.163,-8.883,7.28,4.227,.173,bole,wood);
   h.box(q,.572,-8.548,7.35,1.045,.866,rosewood,wood);
   for(let j=0;j<6;j++){
     const x=s*(4.718+j*1.213);
     h.box(x,.578,-8.105,1.167,.896,.061,bole,wood);
     for(let k=0;k<3;k++){
       h.box(x,.326+.27*k,-8.063,1.119,.229,.033,oak,wood);
       h.box(x,.342+.27*k,-8.032,.177,.026,.052,brass);
     }
   }
   for(let j=0;j<4;j++){
     const x=s*(4.993+j*1.816);
     h.box(x,2.565,-8.767,1.727,2.937,.119,j%2?0x172336:jade,velvet);
     for(const y of [1.144,2.499,3.847]){
       h.box(x,y,-8.517,1.821,.091,.795,oak,wood);
       h.box(x,y,-8.109,1.749,.044,.036,brass);
       if(y>1.19)h.box(x,y-.066,-8.173,1.642,.031,.081,snow,11.962);
     }
   }
   for(let j=0;j<=4;j++){
     const x=s*(4.084+j*1.814);
     h.box(x,2.627,-8.491,.089,3.268,.822,bole,wood);
     h.box(x,2.591,-8.064,.031,3.203,.032,brass);
   }
   h.box(q,4.124,-8.276,7.43,.462,.953,bole,wood);
   h.box(q,3.917,-8.283,7.447,.034,.994,brass);
   h.label(s<0?7:8,q,4.089,-7.785,1.595,.339,1.31);
 }
 for(let j=0;j<2;j++){
   h.ring(0,.036,-3.594,1.81+j*.087,.005,bronze,metal,77,4,'y');
   h.ring(0,4.52,-3.594,1.81+j*.087,.037,brass,metal,77,6,'y');
 }
 for(const x of [-1.273,0,1.273])downlight(h,x,-5.578);
 a.batch(h,'EPOCH · Marble arcade and instrument cabinets',73,.62);
}
function downlight(h,x,z){
 h.cylinder(x,4.538,z,.106,.185,night,metal,14);
 h.cylinder(x,4.449,z,.097,.029,brass,metal,14);
 h.cylinder(x,4.43,z,.087,.021,snow,12.41,14);
}
function pendant(h,x,y,z){
 h.cylinder(x,(4.61+y)*.5,z,.011,4.61-y,bronze,metal,6);
 h.cylinder(x,y+.069,z,.047,.147,brass,metal,12);
 h.turn(x,y,z,[[.035,.044],[.091,.009],[.192,-.026],[.306,-.143],[.331,-.187],[.349,-.207],[.336,-.211],[.292,-.142],[.108,-.026]],jade,enamel,20,'y');
 h.ring(x,y-.2,z,.341,.012,gilt,metal,20,5,'y');
 h.cylinder(x,y-.19,z,.319,.015,0xffd797,11.615,20);
 h.sphere(x,y-.195,z,.083,snow,12.771,14);
}
function folios(h,x,y,z,count,variant=0){
 const colors=[0x3c7082,0x6f3333,0x877246,0x253b5d,0x704e3d,0x3e514e];
 let u=x;
 for(let j=0;j<count;j++){
   const k=j+variant;
   const d=.264+.058*Math.sin(k*1.231),v=.361+.124*Math.sin(k*2.274),w=.087+.026*Math.cos(1.733*k);
   h.box(u,y+v*.5,z,w,v,d,colors[k%6],wood);
   h.box(u,y+v-.006,z-.011,w-.018,.019,d-.048,ivory);
   for(const t of [.151,.683,.871])h.box(u,y+v*t,z+d*.5,w*.811,.008,.008,gilt);
   if(j%2===0)h.box(u,y+v*.466,z+d*.5,w*.31,.069,.007,ivory);
   u+=w+.009;
 }
}
function plant(h,x,y,z,height){
 const r=.198*height;
 h.turn(x,y,z,[[.64*r,0],[r,.29*height],[r,.32*height],[0,.321*height]],jade,enamel,13,'y');
 h.cylinder(x,y+.297*height,z,r*1.012,.019,brass,metal,16);
 h.cylinder(x,y+.321*height,z,r*.881,.009,bole,velvet,14);
 for(let j=0;j<21;j++){
   const tilt=.331+.64*(j%8)*.128,v=(.283+.414*(j%7)*.152)*height;
   const a=j*2.3989;
   const blade=(t,sign)=>{
     const r=height*(.039+tilt*t*t*.467),h1=height*.049*Math.sin(t*pi)*sign;
     return [x+r*Math.cos(a)+h1*Math.sin(a),y+.31*height+v*t-.443*r*t*t-Math.abs(h1)*.408,z+r*Math.sin(a)-h1*Math.cos(a)];
   };
   const color=[0x498863,0x447868,0x204846,0x2d6959,0x6b925d][j%5];
   h.skin([0,.305,.613,.844,1].map(t=>[-1,0,1].map(w=>blade(t,w))),color,satin);
 }
}
function timepiece(h,x,y,z,r,index,reverse=false){
 const dir=reverse?-1:1,faceZ=d=>z+dir*r*d;
 h.disk(x,y,z,r,.39*r,bronze,metal,26);
 h.disk(x,y,faceZ(.196),r*.934,.016,night,enamel,26);
 h.ring(x,y,faceZ(.217),r*.955,r*.041,brass,metal,27);
 h.label(1,x,y,faceZ(.244),r*1.985,r*1.985,1.312,dir<0?pi:0);
 const v=index*.821;
 h.radial(x,y,faceZ(.291),v,0,r*.472,.069*r,.016,brass);
 h.radial(x,y,faceZ(.346),v*2.45,0,r*.737,.041*r,.013,snow,11.056);
 h.disk(x,y,faceZ(.384),r*.069,.02,gilt,metal,9);
 for(let s of S)h.box(x+r*.567*s,y-.893*r,z,r*.111,r*.344,.481*r,brass);
 h.box(x,y-r*1.065,z,r*1.758,.072*r,.646*r,oak,wood);
 if(z> -2){
   h.disk(x,y,z-r*.234,r*.821,.021,night,enamel,20);
   h.ring(x,y,z-r*.266,r*.744,.012,brass,metal,23,5);
   h.label(2,x,y,z-r*.306,r,r*.286,.96,pi);
 }
}
function armillary(h,x,y,z,side){
 const p=(a,tilt,g,r)=>[x+r*Math.cos(a),y+r*Math.sin(a)*Math.cos(tilt)+g*Math.sin(tilt),
   z+r*Math.sin(a)*Math.sin(tilt)-g*Math.cos(tilt)];
 // A physically open demonstration globe: equator, meridian, ecliptic,
 // inclined marked ring and two planet pins at the ascending node.
 for(let [r,tilt,tube,col] of [[.52,0,.022,brass],[.417,1.161,.012,gilt],[.376,-1.29,.009,bronze],[.164,2.148,.007,gilt]]){
   h.skin(Array.from({length:41},(_,i)=>Array.from({length:6},(_,j)=>{
     const t=j*tau/5;return p(i*tau/40,tilt,tube*Math.sin(t),r+tube*Math.cos(t));
   })),col,metal);
 }
 for(let j=0;j<38;j++){
   const a=tau*j/38,r=j%2?.031:.017;
   h.radial(x,y,z,a,.476,.476-r,.009,.021,brass);
 }
 h.ring(x,y,z,.302,.009,brass,metal,32,5,'x');
 h.rail([x-.219*side,y-.469,z],[x+.219*side,y+.469,z],.014,steel,metal,6);
 h.sphere(x,y,z,.124,side>0?opal:gilt,enamel,18);
 h.ring(x,y,z,.131,.009,side>0?gilt:opal,11.214,26,5,'y');
 h.sphere(...p(.56*side,1.161,0,.417),.047,side>0?gilt:opal,11.142,12);
 h.turn(x,y-.571,z,[[.041,.091],[.061,-.011],[.199,-.046],[.22,-.079],[0,-.079]],bronze,metal,21,'y');
 h.ring(x,y-.617,z,.196,.009,gilt,metal,21,5,'y');
}


function worktable(h,s){
 const x=6.753*s,z=-5.11;
 h.box(x,.916,z,1.869,.009,.801,s<0?0x155151:leather,satin);
 // One bench is occupied by a watchmaker, with a working lamp, movement
 // trays, a partly dismantled movement and the jeweller's loupe.
 if(s<0){
   h.cylinder(-6.57,.264,-5.99,.073,.425,bronze,metal,11);
   h.cylinder(-6.57,.061,-5.99,.282,.043,pewter,metal,17);
   h.cylinder(-6.57,.46,-5.99,.276,.092,leather,enamel,22);
   h.ring(-6.57,.417,-5.99,.269,.011,gilt,metal,21,5,'y');
   h.ring(-6.57,.261,-5.99,.216,.013,steel,metal,21,5,'y');
   for(const j of S)h.box(-6.57+.18*j,.251,-5.99,.083,.023,.028,bronze);
 }
 // Adjustable brass task light with twin spring arms.
 const b=x+s*1.249;
 h.cylinder(b,.94,z,.162,.061,brass,metal,16);
 h.cylinder(b,.994,z,.064,.082,bronze,metal,14);
 const joints=[[b,1.031,z],[b+s*.23,1.474,z],[b-s*.283,1.71,z]];
 for(let j=0;j<2;j++){
   let u=joints[j],v=joints[j+1];
   for(let t of S)h.rail([u[0],u[1],u[2]+t*.022],[v[0],v[1],v[2]+t*.022],.012,brass,metal,7);
   h.rail([u[0]+.022,u[1]+.026,u[2]],[v[0]-.021,v[1]-.022,v[2]],.009,steel,metal,6);
 }
 for(let p of joints)h.disk(...p,.039,.079,bronze,metal,12);
 const end=b-s*.283;
 h.turn(end,1.636,z,[[.029,.071],[.091,.047],[.141,-.094],[.173,-.147],[.177,-.163],[.144,-.161],[.119,-.106],[.039,.014]],jade,enamel,22,'y');
 h.ring(end,1.479,z,.173,.009,gilt,metal,23,5,'y');
 h.cylinder(end,1.483,z,.163,.006,snow,13.274,18);
 // Every watch has a barrel, a crown, two raised hands and an individual
 // leather strap. The opened watch has already been put in the cradle.
 for(let j=0;j<4;j++){
   const u=x+(j-2)*.151,v=z+.038+.029*Math.sin(j*3.821),y=.933,r=j===1?.051:.035;
   h.box(u,.924,v,r*.678,.008,.227,j%2?leather:ink,wood);
   h.cylinder(u,y,v,r,.017,brass,metal,20);
   h.cylinder(u,y+.009,v,r*.859,.004,j===1?bronze:night,enamel,19);
   h.cylinder(u+r+.003,y,v,.008,.011,brass,metal,8,'x');
   if(j===1){
     for(let k=0;k<3;k++){
       const a=tau*k/3,u1=u+.017*Math.cos(a),v1=v+.017*Math.sin(a);
       h.cylinder(u1,y+.012,v1,.014,.006,k===1?steel:gilt,metal,13);
       h.cylinder(u1,y+.016,v1,.006,.004,bronze,metal,8);
     }
   }else{
     for(let k=0;k<12;k++)h.box(u+r*.733*Math.cos(k*pi/6),y+.011,v+r*.733*Math.sin(k*pi/6),.002,.001,.002,gilt);
     const ang=j*1.472;
     h.rail([u,y+.013,v],[u+r*.591*Math.cos(ang),y+.013,v+.024*Math.sin(ang)],.0018,gilt,metal,5);
     h.rail([u,y+.014,v],[u-.018,y+.014,v-.007],.0016,snow,metal,5);
   }
   h.box(u,y-.007,v+.103,.038,.005,.019,brass);
 }
 // A cream repair docket, a dismounted back plate and an open loupe
 // leave the bench half way through the latest service.
 h.box(x-.46,.924,z-.205,.252,.006,.141,0xf3e2bc,satin);
 h.box(x-.552,.929,z-.205,.034,.007,.153,bronze);
 for(let j=0;j<4;j++){
   h.box(x-.505,.929,z-.157-j*.029,.012,.003,.012,j%3?jade:carmine);
   h.box(x-.435,.929,z-.157-j*.029,.087+.036*Math.sin(j*.92),.002,.003,night);
 }
 h.cylinder(x+.321,.927,z-.143,.043,.012,steel,metal,15);
 h.ring(x+.321,.935,z-.143,.034,.002,bronze,metal,18,4,'y');
 h.rail([x-.428,.929,z+.198],[x-.178,.929,z+.286],.005,steel,metal,6);
 h.rail([x-.428,.929,z+.197],[x-.16,.929,z+.251],.005,steel,metal,6);
 h.box(x+.61,.928,z-.041,.397,.019,.411,oak,wood);
 for(let j=0;j<6;j++){
   const u=x+.467+j*.058;
   h.rail([u,.948,z+.083],[u,.948,z-.148],.005,steel,metal,5);
   h.rail([u,.948,z-.051],[u,.948,z-.153],.012,j%2?jade:carmine,enamel,7);
   h.box(u,.947,z+.061,.016,.011,.024,brass);
 }
 h.turn(x-.729,.924,z+.097,[[.054,0],[.054,.027],[.037,.083],[.031,.106],[.025,.104],[.037,.016]],night,enamel,13,'y');
 h.cylinder(x-.729,1.019,z+.097,.029,.004,opal,enamel,16);
 for(let j=0;j<3;j++)h.box(x-1.692,.946+.063*j,z+.037*j,.389,.061,.349,j===1?leather:night,wood);
 h.cylinder(x+1.846,.989,z-.179,.071,.141,ivory,enamel,16);
 h.cylinder(x+1.846,1.061,z-.179,.064,.004,bole,velvet,16);
 h.ring(x+1.921,.992,z-.179,.038,.01,ivory,enamel,15);
}
export function workshop(a,solid){
 shell(a,solid);
 const h=new Casting();
 for(let s of S){
   for(let j=0;j<4;j++){
     const x=s*(4.993+j*1.816);
     const y1=1.196,y2=2.551;
     if((j===0&&s<0)||(j===3&&s>0))plant(h,x,y2,-8.45,1.087);
     else if(j%2===0)timepiece(h,x,y2+.448,-8.458,.406,j-s*2);
     else{
       folios(h,x-.757,y2,-8.349,8,j);
       folios(h,x+.211,y2,-8.35,5,j+1);
     }
     if((j===2&&s<0)||j===3)timepiece(h,x,y1+.482,-8.469,.437,j+2);
     else if(j%2===0)folios(h,x-.649,y1,-8.338,14,j+1);
     else{
       for(let t of S)timepiece(h,x+t*.369,y1+.304,-8.389,.276,j+t);
     }
   }
   for(let j=0;j<4;j++){
     const x=s*(2.863+j*2.518);
     if(j===3)plant(h,x-.198*s,.899,-.93,1.32);
     else if((j===1&&s>0)||(j===2&&s<0)){
       armillary(h,x,1.551,-.839,s);
       h.label(2,x,.665,-.215,.72,.191,1.03);
     }
     else{
       const r=[s>0?.28:.37,.411,.374][j];
       timepiece(h,x,.899+r*1.097,-.973,r,j*3+s);
       h.label((j+s+2)%3===0?9:10,x,.665,-.215,.72,.142,1.03);
     }
   }
   for(const u of [5.3,8.177])pendant(h,u*s,3.059,-4.954);
   for(const u of [3.056,7.946,10.037])pendant(h,u*s,2.861,-.952);
   plant(h,8.767*s,.916,-4.815,.517);
   worktable(h,s);
 }
 a.batch(h,'EPOCH · Instruments and service bench',32);
}

