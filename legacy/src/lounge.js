import * as T from 'three';
import {random} from './sky.js';

// MOTH's axes follow the front window. Positive u is screen right when
// looking in, depth d is negative inside the building, y is actual height.
const S=[-1,1],pi=Math.PI,tau=pi*2;
const rose='#ff5486',peach='#ff8372',red='#9e2e4c',velvet='#6c2543',blue='#78dfff',
      denim='#273653',ink='#101125',oak='#7d4140',walnut='#4d2730',steel='#586581',
      brass='#cf915e',bronze='#8c5445',pale='#ffce94',ivory='#ffefd8',gold='#fdb768',
      slate='#424256',deep='#1e1831',opal='#b599ff';
const metal=-1,wood=-2,tile=-3,enamel=-4,cloth=-5,floor=-6;
const spirits=['#8bb4ad','#ae8762','#a55958','#789cce','#db8754','#5f8f7e','#a76d99'];

function accessories(k){
  const {box,quad,beam,lathe,cylinder,card}=k;
  function path(fn,count,r,color,power=0){
    let a=fn(0);
    for(let i=1;i<=count;i++){
      const b=fn(i/count);
      beam(...a,...b,r,color,power);a=b;
    }
  }
  function hoop(x,y,z,r,width,c,power=0,axis='z',n=36){
    lathe(x,y,z,[[-width,r-width],[-width,r+width],[width,r+width],[width,r-width],[-width,r-width]],c,power,n,axis)
  }
  // The two arcs meet at the horns. Each section has a return and the
  // inner curve is machined to a different radius from the outer face.
  function moon(x,y,z,r,yaw,tone,power){
    const sn=Math.sin(yaw),cs=Math.cos(yaw);
    const point=(u,v,d)=>[x+cs*r*u+sn*d,y+r*v,z-sn*r*u+cs*d];
    const slice=(t,d)=>{
      const a=t*4.404-2.202,b=t*3.291-1.645;
      return [point(-Math.cos(a),Math.sin(a),d),point(.66-.811*Math.cos(b),.809*Math.sin(b),d)]
    };
    for(let j=0;j<42;j++){
      const [a,b]=slice(j/42,0),[d,c]=slice((j+1)/42,0);
      const [e,h]=slice(j/42,-.091),[f,g]=slice((j+1)/42,-.091);
      quad(a,b,c,d,tone,power);quad(h,e,f,g,bronze,metal);
      quad(a,d,f,e,brass,metal);quad(c,b,h,g,brass,metal);
    }
  }
  function glass(x,y,z,i=0){
    const c=i%2?peach:gold;
    lathe(x,y,z,[[.001,0],[.001,.046],[.008,.046],[.014,.009],[.086,.009],[.153,.059],[.163,.062],[.168,.058],[.093,.0]],brass,metal,10);
    cylinder(x,y+.152,z,.055,.003,c,.493);
    cylinder(x+.047,y+.171,z,.025,.014,'#f6ac74',.52,'x');
    beam(x-.016,y+.122,z,x-.034,y+.215,z+.009,.003,ivory,.61);
  }
  function bottle(x,y,z,tone,i=0,n=8){
    const h=.182+.041*(i%3),r=.051+.006*(i%2);
    lathe(x,y,z,[[0,r*.92],[.033,r],[h,r],[h+.046,.022],[h+.142,.022]],tone,enamel,n);
    cylinder(x,y+.084,z,r+.002,.069,i%3===0?bronze:ivory,i%3?.373:metal,'y',n);
    cylinder(x,y+h+.133,z,.026,.043,i%3?ink:brass,metal,'y',n);
    box(x+r*.853,y+.077,z,r*.311,.019,.052,tone,.462);
  }
  function candle(x,y,z){
    cylinder(x,y+.022,z,.073,.038,brass,metal);
    cylinder(x,y+.092,z,.057,.111,pale,.786);
    cylinder(x,y+.159,z,.063,.018,bronze,metal);
    lathe(x,y+.193,z,[[-.034,.009],[0,.024],[.047,0]],ivory,1.83,8);
  }
  function pendant(x,z,y=2.471,r=.191,ceiling=3.917,tone=pale){
    cylinder(x,(ceiling+y)*.5,z,.011,ceiling-y,brass,metal,'y',6);
    cylinder(x,ceiling-.083,z,.072,.134,bronze,metal);
    lathe(x,y,z,[[-r,0],[-r*.8,r*.58],[-r*.4,r*.936],[0,r],[r*.43,r*.9],[r*.851,r*.51],[r,.09*r]],tone,1.016,13);
    hoop(x,y,z,r,.008,brass,metal,'y',18);
    cylinder(x,y+r*.958,z,r*.39,r*.369,brass,metal);
    cylinder(x,y-r*.88,z,r*.42,r*.129,bronze,metal);
  }
  function vase(x,y,z){
    lathe(x,y,z,[[0,.082],[.09,.119],[.164,.091],[.209,.051],[.24,.052]],'#356675',metal,12);
    for(let j=0;j<5;j++){
      const u=x+Math.cos(2.432*j)*.143,v=z+Math.sin(2.432*j)*.143,h=y+.389+j*.069;
      beam(x,y+.204,z,u,h,v,.006,'#819565');
      lathe(u,h,v,[[-.074,0],[-.011,.047],[.044,.039],[.041,.008]],j%2?peach:rose,.526,7);
      beam(u-.021,h-.062,v,u-.084,h-.026,v-.071,.017,'#6e9674',cloth);
    }
  }
  return {moon,path,hoop,glass,bottle,candle,pendant,vase};
}

function room(k,m,barrier){
 const {box,quad,cylinder,beam,card,panel,lathe}=k;
 const {path,hoop,moon,pendant,vase}=m;
 barrier(-4.48,4.48,-12.51,-12.294);
 for(const s of S){
   barrier(s*4.303,s*4.597,-12.338,.42);
   barrier(s*1.61,s*4.527,.221,.693);
   box(s*4.447,1.975,-6.018,.123,3.93,12.841,deep,enamel);
   box(s*4.321,.146,-6.039,.138,.223,12.691,walnut,wood);
   box(s*4.257,.148,-6.039,.044,.024,12.612,s>0?opal:rose,1.091);
   for(let j=0;j<3;j++){
     const z=-1.544-j*3.51;
     box(s*4.238,1.954,z,.216,3.916,.186,walnut,wood);
     box(s*4.115,1.843,z,.036,3.31,.043,brass,metal);
   }
   box(s*4.184,3.668,-7.761,.341,.44,9.191,ink,metal);
   box(s*3.988,3.523,-7.834,.061,.044,8.962,s>0?opal:peach,1.12);
   for(let j=0;j<6;j++){
     const z=-3.293-j*1.623;
     box(s*3.887,3.719,z,.256,.337,.196,bronze,metal);
     beam(s*3.87,3.57,z,s*3.224,3.923,z,.068,brass,metal);
   }
 }
 box(0,.005,-5.792,8.947,.05,13.161,'#78464a',floor);
 box(0,3.99,-6.031,8.965,.17,13.027,deep,enamel);
 box(0,2.069,-12.409,8.881,4.131,.119,ink);
 box(0,3.301,-1.281,8.876,.166,3.732,walnut,wood);
 box(0,3.591,-3.117,8.879,.849,.148,walnut,wood);
 box(0,4.337,-.531,8.836,1.037,1.876,deep);
 for(let j=-5;j<=5;j++)box(j*.753,3.192,-1.211,.065,.109,3.591,bronze,wood);
 box(0,3.138,-3.109,8.777,.059,.154,brass,metal);
 box(0,3.112,-3.105,8.727,.03,.087,rose,1.33);
 card(0,2.961,-.082,.871,.361,'label8',1.11,pi);
 box(0,2.962,-.046,.942,.411,.059,ink);
 card(0,2.96,-.008,.841,.331,'label0',1.137);
 for(let i=-5;i<=5;i++)box(i*.696,3.844,-5.812,.098,.15,5.34,oak,wood);
 for(let z of [-3.459,-7.779,-8.69]){
   box(0,3.756,z,8.241,.163,.209,ink);
   box(0,3.66,z,7.847,.044,.04,brass,metal);
 }
 // At the window the lighting is cooler and the low plinths leave the
 // bar and the performers visible past the front glass from the promenade.
 for(let s of S){
   const x=s*3.144;
   barrier(x-1.046,x+1.046,-1.368,.385);
   box(x,.279,-.532,2.049,.495,1.611,walnut,wood);
   panel(x,.512,.184,2.049,.134,1.591,brass,metal,.062);
   box(x,.312,.271,1.966,.041,.067,rose,.891);
   for(let j=0;j<3;j++)pendant(x+s*(j-1)*.484,-.229,2.652-.223*j,.107+j*.039,3.22,j===1?rose:ivory);
   if(s<0){
     // Pressing lathe: transparent acetate, a stamper and an old lacquer disk.
     cylinder(x,.652,-.612,.524,.142,ink,metal,'y',28);
     cylinder(x,.755,-.612,.483,.067,rose,1.244,'y',28);
     cylinder(x,.803,-.612,.452,.073,walnut,wood,'y',28);
     cylinder(x,1.303,-.811,.039,.994,brass,metal);
     for(let j=0;j<3;j++){
       const y=1.341+j*.052,u=x+(j-1)*.274;
       cylinder(u,y,-.698+j*.129,.488,.058,j===1?brass:ink,metal,'z',36);
       hoop(u,y,-.653+j*.129,.421,.012,j===1?blue:pale,.818);
       cylinder(u,y,-.632+j*.129,.129,.017,red,.96,'z',28);
       for(let r of [.193,.274,.342])hoop(u,y,-.63+j*.129,r,.004,'#e8c78e',.317);
     }
     card(x,1.431,-.314,.569,.553,'v2',1.59);
   }else{
     // Gramophone with a slim brass bell, acoustic pipe and ribbed dust cap.
     panel(x,.787,-.121,1.134,.409,1.031,oak,wood,.072);
     cylinder(x,.992,-.616,.436,.073,ink,metal,'y',24);
     cylinder(x,1.035,-.616,.134,.024,peach,1.09,'y',16);
     for(const t of [-1,1])beam(x+t*.44,.985,-1.07,x+t*.35,1.385,-.873,.031,brass,metal);
     beam(x,1,-.916,x,1.63,-1.027,.077,brass,metal);
     lathe(x,1.675,-.809,[[-.339,.061],[-.036,.133],[.146,.251],[.337,.481],[.383,.53],[.429,.51],[.318,.417],[.111,.198],[0,.109]],brass,metal,24,'z');
     cylinder(x,1.675,-.825,.158,.024,ink,0,'z',24);
     hoop(x,1.675,-.406,.522,.018,pale,1.317);
     for(let i=0;i<16;i++){
       let t=tau*i/16,h=Math.cos(t),u=Math.sin(t);
       beam(x+h*.139,1.675+u*.139,-.774,x+h*.498,1.675+u*.498,-.409,.008,i%2?brass:peach,i%2?metal:.66);
     }
     vase(x+.781,.579,-.644);
   }
   const u=s*1.693;
   box(u,.054,-.756,.023,.027,2.752,brass,metal);
   for(let j=0;j<6;j++)box(u,.073,-1.901+j*.321,.046,.016,.116,j%2?peach:rose,.934);
 }
}


function stage(k,m,barrier){
 const {box,beam,card,cylinder,lathe,panel,quad}=k;
 const {moon,hoop,path}=m;
 barrier(-4.39,4.39,-12.414,-8.833);
 // Rounded ends, raised floor, shadow line, front nosing and a shallow step.
 box(0,.133,-10.622,8.691,.214,3.513,walnut,wood);
 box(0,.082,-8.819,8.57,.089,.128,ink,metal);
 box(0,.148,-8.819,8.559,.036,.098,rose,1.31);
 box(0,.211,-8.839,8.704,.051,.123,brass,metal);
 for(let k=-12;k<=12;k++)box(k*.323,.081,-8.747,.026,.071,.049,k%4?brass:pale,k%4?metal:.981);
 for(const s of S){
   box(s*3.318,.073,-8.679,1.34,.096,.362,oak,wood);
   box(s*3.318,.082,-8.485,1.339,.032,.034,pale,.81);
   barrier(s*2.589,s*4.09,-8.824,-8.491);
 }
 // A radial velvet fan and an inset golden lunar disc. The moth is a
 // sculpted continuation of the bent-tube emblem over the front window.
 for(let j=-32;j<=32;j++){
   const u=j*.13;
   const x=u*.64,y=1.782-.256*Math.abs(u),d=-12.299;
   beam(x,.328,d,u,3.822,-12.243,.029,j%4===0?brass:velvet,j%4?cloth:metal);
 }
 for(let s of S){
   for(let i=0;i<19;i++){
     const x=s*(2.303+.107*i),d=-12.06+.112*Math.cos(i*1.681);
     cylinder(x,2.043,d,.154,3.593,i%3?red:velvet,cloth,'y',10);
     beam(x,.319,d+.13,x,3.726,d+.13,.013,i%3?velvet:rose,i%3?cloth:15);
   }
   for(const [u,z] of [[3.694,-10.981],[3.273,-9.626]]){
     panel(s*u,.86,z,1.031,1.234,.699,ink,metal,.077);
     for(let i=0;i<2;i++){
       const y=.562+i*.561,r=i===0?.254:.208;
       cylinder(s*u,y,z+.028,r,.067,denim,metal,'z',24);
       hoop(s*u,y,z+.061,r-.016,.009,brass,.641);
       lathe(s*u,y,z+.063,[[0,r-.039],[.023,.103],[.067,.071],[.069,0]],ink,enamel,24,'z');
     }
     for(let i=0;i<5;i++)box(s*(u-.073+.039*i),1.418,z+.011,.026,.019,.029,i%3?rose:blue,15);
   }
   box(s*3.244,1.826,-10.049,.517,.647,.456,ink);
   for(let j=0;j<7;j++)box(s*(3.03+j*.07),1.837,-9.813,.031,.565,.039,steel,metal);
   // Moving head fixtures hanging from the overhead truss.
   for(let j=0;j<3;j++){
     const x=s*(.761+j*1.01),z=-8.853;
     cylinder(x,3.719,z,.06,.391,ink,metal);
     cylinder(x,3.431,z,.184,.334,slate,metal);
     cylinder(x,3.246,z,.153,.054,j===1?rose:j===2?blue:ivory,j===0?1.43:16);
   }
 }
 cylinder(0,2.083,-11.985,1.662,.144,deep,metal,'z',72);
 for(let j=0;j<3;j++)hoop(0,2.083,-11.89,1.478+j*.126,.013,j===2?brass:j===1?rose:pale,j===1?1.02:j===2?metal:.626,'z',66);
 moon(.06,2.126,-11.779,1.37,0,pale,19);
 for(let j=0;j<45;j++){
   const angle=tau*j/45;
   const start=1.743,end=start+(j%5?.071:.199);
   beam(Math.cos(angle)*start,2.083+Math.sin(angle)*start,-12.012,Math.cos(angle)*end,2.083+Math.sin(angle)*end,-12.012,.013,
     j%3===0?rose:pale,j%3===0?15:.651);
 }
 const logo=k=>{
   const X=.496,Y=2.276;
   const point=([u,v])=>[X+u*.0081*k,Y-v*.0081,-11.642];
   const Q=(a,b,c,power)=>{
     const line=t=>point([0,1].map(i=>(1-t)**2*a[i]+2*t*(1-t)*b[i]+t*t*c[i]));
     path(line,10,.048,bronze,metal);
     path(t=>{const p=line(t);p[2]+=.036;return p},10,.023,rose,power);
   };
   Q([0,-8],[33,-54],[85,-59],1.89);
   Q([85,-59],[111,-25],[38,5],1.81);
   Q([38,5],[84,27],[39,71],1.713);
   Q([39,71],[18,28],[0,-8],1.936);
   for(let [u,v,x,y] of [[6,0,61,-40],[10,1,60,-19],[15,10,37,44],[0,-13,16,-50]]){
     beam(...point([u,v]),...point([x,y]),.012,ivory,1.061);
   }
 };
 logo(-1);logo(1);
 // Instrument is set for a standing player. Its front edge is audience-side.
 const d=-10.289;
 for(let s of S){
   box(s*.58,.273,d,.076,.074,.572,ink,metal);
   beam(s*.569,.281,d-.12,-s*.478,1.091,d-.12,.028,steel,metal);
   beam(s*.569,.281,d+.09,-s*.478,1.091,d+.09,.028,steel,metal);
   cylinder(0,.732,d,.081,.348,ink,metal,'z',10);
 }
 panel(0,1.129,d+.319,1.712,.147,.567,ink,metal,.028);
 box(0,1.177,d+.176,1.644,.142,.201,red,enamel);
 for(const s of S)box(s*.823,1.151,d+.031,.046,.2,.561,oak,wood);
 // The animated keybed is driven by Night Window in music-room.js.
 for(let i=-7;i<=7;i++){
   cylinder(i*.094,1.279,d+.232,.019,.059,i%3?slate:peach,i%3?metal:.923,'y',8);
   box(i*.094,1.252,d+.173,.053,.017,.037,i%2?blue:rose,15);
   if(Math.abs(i)>2)box(i*.091,1.13,d+.33,.061,.023,.032,i%3?peach:blue,15);
 }
 card(0,1.135,d+.357,.399,.073,'h2',1.62);
 // Boom travels above the keys, outside the player's right forearm.
 const mic=-.971;
 cylinder(mic,.271,d-.18,.212,.052,ink,metal,'y',16);
 cylinder(mic,.956,d-.18,.018,1.373,brass,metal,'y',8);
 cylinder(mic,1.591,d-.18,.049,.179,ink,metal,'y',10);
 beam(mic-.166,1.551,d-.159,-.229,1.747,-10.427,.011,steel,metal);
 beam(-.278,1.739,-10.425,-.081,1.734,-10.425,.016,ink,metal);
 const mx=-.071,my=1.734,mz=-10.425;
 lathe(mx,my,mz,[[-.066,0],[-.064,.012],[-.055,.025],[-.04,.031],[-.019,.031],
   [-.012,.023],[.073,.018],[.082,.012],[.082,0]],ink,metal,18,'z');
 for(let i=0;i<8;i++){
   const a=pi*.49*i/8;
   hoop(mx,my,mz-.026-.038*Math.sin(a),.031*Math.cos(a),.00155,steel,metal,'z',16)
 }
 hoop(mx,my,mz-.037,.032,.002,brass,metal,'z',20);
 hoop(mx,my,mz-.017,.03,.0025,rose,.77,'z',20);
 hoop(mx,my,mz+.054,.022,.002,brass,metal,'z',20);
 path(t=>[mx-.884*t,1.734-.356*4*t*(1-t)-.143*t,-10.346+.044*Math.sin(t*4.23)-.09*t],18,.005,ink,enamel);
 for(let s of S){
   const u=1.52*s;
   box(u,.37,-9.21,.657,.281,.408,ink,metal,.274);
   for(let j=0;j<8;j++)box(u-.247+j*.071,.415,-9.026,.025,.177,.026,steel,metal,.274);
   path(t=>[u+.623*Math.sin(t*2.91),.252,-9.262-t*2.461],13,.012,ink,metal);
 }
}


function bar(k,m,barrier){
 const {box,beam,card,cylinder,lathe,panel,quad}=k;
 const {moon,path,hoop,glass,bottle,candle,pendant,vase}=m;
 const x=-4.409,z=-5.37,range=1.317;
 const p=(t,y,r=0)=>[x+(2.115+r)*Math.cos(t),y,z+(2.812+r)*Math.sin(t)];
 function band(y,h,front,back,c,f){
   for(let i=0;i<32;i++){
     const t=(2*i/32-1)*range,b=t+range/16;
     const a=p(t,y,front),A=p(t,y+h,front),v=p(b,y,front),V=p(b,y+h,front);
     const l=p(t,y,back),L=p(t,y+h,back),r=p(b,y,back),R=p(b,y+h,back);
     quad(a,A,V,v,c,f);quad(l,r,R,L,c,f);quad(A,L,R,V,c,f);quad(l,a,v,r,c,f);
     if(!i)quad(a,l,L,A,c,f);
     if(i===31)quad(v,V,R,r,c,f);
   }
 }
 band(.033,.98,-.125,-.438,walnut,wood);
 band(.128,.029,-.107,-.172,peach,1.31);
 band(.931,.051,-.084,-.194,brass,metal);
 band(1.003,.109,.123,-.574,'#b58065',wood);
 band(1.035,.019,.131,.119,brass,metal);
 band(1.119,.008,.056,.029,ivory,.683);
 for(let j=-27;j<=27;j++){
   const t=range*j/27;
   cylinder(...p(t,.52,-.106),.03,.775,j%4===0?brass:oak,j%4===0?metal:wood,'y',7);
   if(j%6===0)beam(...p(t,.252,-.071),...p(t,.244,.203),.019,brass,metal);
 }
 path(t=>p((2*t-1)*range,.243,.207),36,.023,brass,metal);
 // Use narrow collision slices so the curved rail can be followed on foot.
 for(let i=0;i<14;i++){
   const t=(2*i/14-1)*range,u=t+range/7;
   const start=p(t,0,.165),end=p(u,0,.165);
   barrier(-4.428,Math.max(start[0],end[0]),start[2],end[2]);
 }
 // Set the sill by the staff passage and hide a second rail within the shape.
 box(-4.189,1.444,z,.217,2.77,5.909,ink,enamel);
 for(let s of S){
   const d=z+s*1.916;
   for(const k of S){
     box(-4.111,1.591,d+k*.872,.495,2.935,.12,oak,wood);
     box(-3.841,1.627,d+k*.869,.046,2.731,.033,brass,metal);
   }
   for(let j=0;j<4;j++){
     const y=.873+.516*j;
     box(-4.111,y,d,.536,.071,1.663,brass,metal);
     box(-3.837,y-.039,d,.052,.024,1.647,j%2?rose:gold,.929);
   }
   box(-4.037,2.966,d,.367,.211,1.731,walnut,wood);
   box(-3.839,2.829,d,.027,.047,1.592,pale,1.24);
   box(-4.208,.529,d,.494,.823,1.597,walnut,wood);
 }
 moon(-4.021,2.041,z,.862,pi/2,gold,1.466);
 hoop(-4.129,2.044,z,.951,.029,brass,metal,'x',52);
 hoop(-4.092,2.044,z,.879,.015,rose,1.36,'x',52);
 card(-3.958,2.031,z-.211,1.023,.993,'v2',1.487,pi/2);
 box(-4.111,1.011,z,.517,.096,5.241,oak,wood);
 for(let i=-2;i<=2;i++){
   const u=p(i*.423,2.349+.086*Math.cos(i*2.173),-.184);
   pendant(u[0],u[2],u[1],.139,3.887,i%2?pale:peach);
 }
 for(let s of S){
   const u=-1.922,d=z+s*1.63;
   barrier(u-.253,u+.253,d-.253,d+.253);
   lathe(u,.031,d,[[0,0],[0,.29],[.048,.296],[.076,.072],[.667,.048],[.694,.197]],brass,metal,14);
   hoop(u,.337,d,.184,.022,brass,metal,'y',16);
   beam(u-.184,.337,d,u+.184,.337,d,.014,brass,metal);
   lathe(u,.742,d,[[-.079,.257],[0,.291],[.119,.287],[.158,.217],[.158,0]],velvet,cloth,19);
   hoop(u,.707,d,.276,.016,peach,.713,'y',17);
 }
 for(const i of [-1,0,1]){
   const t=i*.616;
   const [u,y,d]=p(t,1.114,-.117);
   glass(u,y,d,i);candle(u-.051,y,d+.165);
 }
 vase(-3.626,1.115,z+2.39);
 bottle(-3.524,1.115,z-2.413,spirits[2],1);
 // A folded receipt and a small metal shaker at the service end.
 const q=p(-.967,1.114,-.271);
 lathe(...q,[[0,.061],[.177,.081],[.236,.046],[.281,.037],[.287,0]],steel,metal,15);
 box(q[0]-.053,1.125,q[2]+.13,.136,.009,.172,ivory,.543,0,.49);
}

function booths(k,m,barrier){
 const {box,beam,lathe,cylinder,quad,card}=k;
 const {glass,candle,pendant,hoop,moon}=m;
 // Continuous channel-tufted back, stitched seat edge and padded returns.
 for(let row=0;row<2;row++){
   const x=3.447,z=-3.31-row*3.15,tone=row===0?'#973654':'#39315f';
   barrier(2.956,4.342,z-1.314,z+1.314);
   box(x+.111,.193,z,1.16,.317,2.801,walnut,wood);
   box(x-.483,.184,z,.041,.023,2.677,peach,.78);
   box(x-.091,.377,z,.827,.219,2.464,tone,cloth);
   for(let i=-10;i<11;i++){
     const p=z+.124*i;
     cylinder(x+.482,.837,p,.113,1.048,tone,cloth,'y',10);
     cylinder(x+.482,1.358,p,.09,.053,brass,metal,'y',9);
   }
   box(x+.453,1.389,z,.287,.082,2.763,walnut,wood);
   box(x+.282,1.386,z,.049,.024,2.703,rose,.839);
   cylinder(x-.483,.454,z,.062,2.434,tone,cloth,'z',11);
   for(let s of S){
     const d=z+s*1.277;
     box(x+.041,.607,d,.961,.691,.198,tone,cloth);
     cylinder(x+.036,.951,d,.127,.978,tone,cloth,'x',12);
     // The two inside returns stay beneath the seated eye line so even
     // the first booth can see beyond the next one to the stage.
     const end=z+s*1.466,inside=(row===0)===(s<0);
     if(inside){
       box(x+.021,.721,end,1.178,.799,.088,walnut,wood);
       box(x+.021,1.111,end,1.204,.036,.104,brass,metal);
       box(x+.311,2.019,end,.513,1.827,.081,walnut,wood);
       box(x+.036,2.013,end,.042,1.822,.093,brass,metal);
       box(x+.006,2.021,end,.027,1.674,.029,s>0?rose:gold,1.05);
       box(x-.594,.731,end,.061,.794,.055,brass,metal);
       box(x-.633,.784,end,.024,.584,.034,s>0?rose:gold,.82);
     }else{
       box(x+.021,1.607,end,1.178,2.571,.088,walnut,wood);
       box(x-.594,1.641,end,.061,2.527,.053,brass,metal);
       box(x-.648,1.724,end,.043,1.51,.034,s>0?rose:gold,1.05);
     }
   }
   // A separate little table leaves clear legroom for two people.
   const u=2.11;
   barrier(u-.294,u+.294,z-.298,z+.298);
   cylinder(u,.081,z,.287,.084,ink,metal);
   cylinder(u,.393,z,.049,.678,brass,metal);
   cylinder(u,.691,z,.434,.076,oak,wood,'y',24);
   hoop(u,.699,z,.427,.014,brass,metal,'y',24);
   candle(u+.193,.739,z);
   for(let s of S){
     const d=z+s*.24;
     cylinder(u,.742,d,.095,.018,bronze,metal,'y',14);
     glass(u,.756,d,s+row);
   }
   pendant(u,z,2.387,.192,3.861,row?opal:pale);
   for(let n=0;n<3;n++)hoop(4.279,2.359,z,.789+n*.091,.013,n===1?blue:brass,n===1?.933:metal,'x',44);
   for(let i=-8;i<=8;i++){
     const d=z+i*.096,h=.184+.529*(1+Math.cos(i*.724+row*1.227));
     box(4.229,2.322,d,.057,h,.029,brass,metal);
     box(4.196,2.329+h*.5,d,.041,.061,.028,i%2?rose:blue,15);
   }
   if(row)card(4.112,2.347,z,1.063,1.036,'v12',1.41,-pi/2);
   else{
     cylinder(4.122,2.34,z,.474,.029,ink,metal,'x',32);
     for(let n=0;n<4;n++)hoop(4.089,2.34,z,.24+n*.059,.008,n%2?rose:blue,.836,'x',28);
     cylinder(4.08,2.34,z,.163,.024,rose,.715,'x',22);
     cylinder(4.059,2.34,z,.033,.019,ink,metal,'x',12);
   }
 }
}


function details(k,m){
 const {box,beam,lathe,cylinder,panel,quad,card}=k;
 const {path,hoop,bottle}=m;
 const pick=random(1301);
 // Faceted mobile uses a different reflected highlight on each face.
 const x=-.24,z=-4.741;
 cylinder(x,3.595,z,.012,.531,brass,metal);
 cylinder(x,3.398,z,.077,.111,steel,metal);
 const sphere=(t,a,r)=>[x+r*Math.cos(a)*Math.sin(t),3.059+r*Math.sin(a),z+r*Math.cos(a)*Math.cos(t)];
 for(let j=0;j<16;j++){
   const a=pi*(j/16-.5),b=a+pi/16,n=Math.max(7,Math.round(32*Math.cos((a+b)*.5)));
   for(let i=0;i<n;i++){
     const t=tau*i/n;
     const l=sphere(t,a,.357),r=sphere(t+tau/n,a,.357),u=sphere(t+tau/n,b,.357),v=sphere(t,b,.357);
     quad(l,r,u,v,[rose,ivory,blue,opal,pale][(i+j*3)%5],18);
   }
 }
 for(let s of S)for(let j=0;j<4;j++)for(let n=0;n<8;n++){
   const u=-4.034,y=.909+.516*j,d=-5.37+s*1.916+(n-3.5)*.193;
   if(pick()<.132)continue;
   bottle(u+pick()*.047,y,d,spirits[Math.floor(pick()*spirits.length)],j+n,7);
 }
 for(let j=0;j<9;j++){
   const z=-5.37+(j-4)*.159;
   cylinder(-3.931,1.144,z,.057,.169,j%2?steel:bronze,metal,'y',9);
   cylinder(-3.931,1.229,z,.047,.007,ink);
 }
 for(const s of S){
   // Paper gig posters in the window reveals. Back sides are opaque.
   box(s*4.313,1.602,-.721,.095,1.836,1.021,brass,metal);
   card(s*4.239,1.604,-.721,.967,1.749,s>0?'p10':'p15',1.176,-s*pi/2);
   // Cable reels and the stage patch bay are visible from the front row.
   const u=s*2.048;
   panel(u,.47,-9.488,.784,.454,.439,ink,enamel,.037);
   for(let i=0;i<8;i++){
     const a=u-.296+.085*i;
     box(a,.58,-9.473,.052,.025,.031,i%2?peach:blue,15);
     cylinder(a,.415,-9.467,.029,.031,brass,metal,'z',8);
     if(i%3===0)path(t=>[a+s*.149*Math.sin(t*4.1),.407-.153*Math.sin(t*2.44),-9.46+.328*Math.sin(t*2.201)],9,.013,ink,metal);
   }
   card(u,.497,-9.452,.449,.061,'plate2',.866);
   for(let j=0;j<4;j++){
     const t=j+.667;
     path(v=>[s*(3.017-.078*Math.cos(4*pi*v+t)),3.551-.523*Math.sin(v*pi),-8.906-.924*v],14,.009,ink,metal);
   }
   for(let j=0;j<13;j++){
     const d=-1.791-.796*j,drop=pick()*.487+.09;
     const u=s*(2.661+.263*Math.sin(j*.976));
     if(j<2||j>8){
       const top=j>8?3.939:3.203;
       cylinder(u,(top+3.12-drop)*.5,d,.008,top-3.12+drop,brass,metal,'y',6);
       cylinder(u,3.12-drop,d,.034,.144,j%2?peach:pale,17,'y',9);
     }
   }
 }
 for(let j=0;j<65;j++){
   const x=(pick()-.5)*6.312,z=-3.4-pick()*4.471;
   lathe(x,3.889,z,[[-.061,0],[-.027,.035],[.031,.032],[.039,0]],j%2?blue:rose,17,6);
 }
}

// Scattering is one indexed transparent mesh with depth tests left on. The
// cones die away at the rim and aim through the empty air above the stage.
function mist(parent,x,z){
  const p=[],uv=[],rgb=[],ix=[];
  const colour=new T.Color();
  for(let s of S)for(let i=0;i<3;i++){
    const u=s*(.761+i*1.01),d=-8.853;
    const left=p.length/3;
    colour.set([ivory,rose,blue][i]);
    for(let j=0;j<=16;j++){
      const a=tau*j/16,c=Math.cos(a),v=Math.sin(a);
      for(let q=0;q<2;q++){
        const r=q===0?.116:.84+i*.33;
        p.push(u+(i===0?-.362:-1.282)*s*q+c*r,3.218-2.961*q,d-1.724*q+v*r);
        uv.push(j/16,q);rgb.push(colour.r,colour.g,colour.b);
      }
      if(j===0)continue;
      const k=left+(j-1)*2;ix.push(k,k+1,k+2,k+1,k+3,k+2);
    }
  }
  const geo=new T.BufferGeometry();
  for(const [key,list,n] of [['position',p,3],['uv',uv,2],['shade',rgb,3]])geo.setAttribute(key,new T.Float32BufferAttribute(list,n));
  geo.setIndex(ix);geo.computeVertexNormals();
  const material=new T.ShaderMaterial({
    uniforms:{time:{value:0}},transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,
    vertexShader:`attribute vec3 shade;varying vec3 eye,n,col;varying vec2 st;
      void main(){
        n=normalMatrix*normal;
        vec4 point=modelViewMatrix*vec4(position,1.);
        eye=-point.xyz;st=uv;col=shade;gl_Position=projectionMatrix*point;
      }`,
    fragmentShader:`varying vec3 eye,n,col;varying vec2 st;uniform float time;
      void main(){
        float rim=abs(dot(normalize(eye),normalize(n)));
        float m=.78+.18*cos(2.*time+st.y*5.+st.x*6.283);
        float v=.085*pow(rim,1.66)*m*pow(max(0.,1.-st.y),1.54);
        gl_FragColor=vec4(col,v);
      }`
  });
  const mesh=new T.Mesh(geo,material);
  mesh.position.set(x,0,z);mesh.rotation.y=pi*.5;
  mesh.name='MOTH · light haze';mesh.renderOrder=3;parent.add(mesh);
  return (t,camera)=>{
    mesh.visible=!!camera&&Math.hypot(camera.position.x-x,camera.position.z-z,camera.position.y)<43;
    material.uniforms.time.value=t;
  }
}

export function moth(k,barrier,parent,x,z){
 const kit=accessories(k);
 room(k,kit,barrier);stage(k,kit,barrier);bar(k,kit,barrier);booths(k,kit,barrier);
 k.startFine();details(k,kit);
 return mist(parent,x,z);
}


// The other two bays still close overnight. Their window displays are
// fabricated, down to the pressure dials and hydroponic propagation trays.
export function windows(k,id){
 const {hue,box,quad,panel,beam,lathe,cylinder,card,startFine}=k;
 const {hoop,path,pendant,vase,bottle,glass}=accessories(k);
 const greenhouse=id===21;
 const pick=random(2301);
 function plant(x,y,d,s){
   lathe(x,y,d,[[0,.208*s],[.31*s,.26*s],[.33*s,.268*s],[.36*s,.262*s],[.368*s,0]],greenhouse?'#327264':bronze,metal,10);
   hoop(x,y+.302*s,d,.244*s,.011,brass,.716,'y',10);
   for(let i=0;i<17;i++){
     const t=i*2.393,p=Math.cos(t),r=Math.sin(t),h=(.69+.451*pick())*s;
     const pigment=['#529880','#72bb8f','#378576','#82bab2'][i%4];
     const point=(u,j)=>{
       const width=.094*Math.sin(pi*u)*s*j,dist=s*(.04+.57*i/17)*u*u;
       return [x+dist*p-width*r,y+.34*s+u*(h-i*.028*s*u)-Math.abs(width)*.316,d+dist*r+width*p];
     };
     for(let n=0;n<6;n++)for(let j of S){
       const a=point(n/6,0),b=point(Math.max(.009,n)/6,j),c=point(Math.min(5.991,n+1)/6,j),e=point((n+1)/6,0);
       quad(a,b,c,e,pigment,cloth);quad(e,c,b,a,pigment,cloth);
     }
   }
 }
 for(let s of S){
   const x=s*2.94;
   box(x,.171,-.788,2.257,.284,1.813,walnut,wood);
   box(x,.357,-.765,2.331,.09,1.808,brass,metal);
   box(x,.413,-.762,2.362,.035,1.855,hue,.858);
   box(x,.468,-.788,2.361,.072,1.838,greenhouse?deep:oak,wood);
   for(let j=0;j<4;j++){
     const y=.503+j*.589;
     box(x,y,-3.083,2.443,.064,.538,oak,wood);
     box(x,y-.044,-2.819,2.431,.027,.045,hue,1.206);
     for(let sign of S)box(x+sign*1.174,y+.286,-3.063,.064,.546,.466,bronze,metal);
   }
   for(let i=0;i<3;i++)pendant(x+s*(i-1)*.622,-.223,2.311+.263*Math.cos(i*3.141),.098,3.217,i%2?hue:ivory);
 }
 if(greenhouse){
   for(let s of S){
     const x=2.946*s;
     hoop(x,1.509,-1.16,.994,.051,brass,metal,'z',36);
     hoop(x,1.509,-1.081,.931,.021,hue,1.31,'z',36);
     for(let j=-2;j<=2;j++)box(x+j*.233,.683,-.829,.174,.338,.19,'#305956',enamel);
     plant(x,.734,-.791,1.269);
     for(let j of S)plant(x+.742*j,.508,-.41,.472);
     for(let j=-3;j<=3;j++){
       const u=x+.309*j;
       const h=2.861-.29*pick();
       cylinder(u,(h+3.21)*.5,-1.544,.011,3.209-h,bronze,metal);
       lathe(u,h,-1.544,[[-.089,0],[-.033,.043],[.077,.024],[.136,0]],j%2?blue:hue,1.336,8);
     }
   }
   for(let r of [.748,.863,.962])hoop(0,1.938,-3.211,r,.019,r===.863?hue:brass,r===.863?1.669:metal);
   card(0,1.897,-3.157,1.522,1.522,'v21',1.74);
   panel(0,.507,-1.991,3.249,.958,.712,'#284d58',wood,.161);
   box(0,1.027,-2.21,3.34,.134,.787,oak,wood);
   for(let j=-2;j<=2;j++)plant(.544*j,1.094,-2.107,.393);
   startFine();
   for(let s of S)for(let j=0;j<4;j++)for(let i=0;i<5;i++){
     const x=2.98*s+(i-2)*.437,y=.537+j*.589;
     lathe(x,y,-3.011,[[0,.102],[.271,.119],[.302,.069],[.379,.069]],'#56867d',metal,8);
     cylinder(x,y+.163,-3.011,.122,.091,i%3===0?hue:pale,i%3?.368:.739);
     cylinder(x,y+.393,-3.011,.071,.033,brass,metal);
   }
 }else{
   // Sunset stripes behind the cold brew installation.
   for(let j=-8;j<=8;j++){
     const w=Math.sqrt(.912-.0117*j*j);
     box(0,1.995+.108*j,-3.341,w*2,.076,.094,j<0?peach:gold,.829+.029*j);
   }
   panel(0,.51,-1.831,3.797,.942,1.018,walnut,wood,.076);
   box(0,1.034,-2.241,3.926,.106,1.161,brass,metal);
   for(let s of S){
     const x=s*2.959;
     if(s<0){
       // Fluted copper boilers, sight glass and steel taps.
       for(let i of S){
         const u=x+.451*i;
         cylinder(u,.724,-.751,.344,.419,ink,metal,'y',20);
         lathe(u,.917,-.751,[[0,.299],[.096,.351],[.846,.35],[.923,.273],[1.009,.114],[1.026,0]],brass,metal,19);
         for(let v of [.963,1.651,1.729])hoop(u,v,-.751,.359,.019,ink,metal,'y',20);
         cylinder(u,1.879,-.616,.126,.25,walnut,metal,'z',12);
         cylinder(u,1.879,-.481,.109,.036,ivory,.976,'z',16);
         beam(u,1.879,-.455,u+.071*i,1.948,-.455,.011,ink);
         cylinder(u,1.144,-.322,.044,.323,brass,metal,'z');
         cylinder(u,1.114,-.171,.031,.178,ink,metal);
         cylinder(u,1.263,-.226,.012,.142,bronze,metal);
         cylinder(u,1.324,-.226,.021,.112,hue,.746,'x');
       }
       path(t=>[x+.454*Math.cos(pi*t),1.889+.41*Math.sin(pi*t),-.724],13,.029,brass,metal);
     }else{
       panel(x,.646,-.167,1.908,.268,1.042,ink,enamel,.057);
       panel(x,1.437,-.244,1.969,.432,.896,'#9c4933',enamel,.091);
       for(let j=-1;j<=1;j++){
         const u=x+j*.571;
         box(u,1.284,-.204,.463,.068,.093,brass,metal);
         cylinder(u,1.226,-.318,.104,.152,steel,metal);
         beam(u,1.21,-.323,u+.176,1.159,-.131,.031,ink);
         for(let k of S)box(u+.124*k,1.446,-.216,.103,.043,.046,k===1?hue:peach,.93);
         cylinder(u,.893,-.363,.116,.226,ivory,.69);
         cylinder(u,1.009,-.363,.101,.011,walnut);
         cylinder(u,1.786,-.677,.186,.287,oak,wood);
         hoop(u,1.928,-.677,.181,.017,brass,metal,'y',16);
       }
       box(x,1.022,-1.116,1.829,.547,.196,walnut,wood);
       for(let j of S){
         box(x+j*.882,1.019,-.813,.109,.552,.582,steel,metal);
         box(x+j*.882,1.019,-.521,.086,.493,.008,brass,metal);
       }
     }
     glass(s*.931,1.091,-2.019);vase(1.386*s,1.091,-2.324);
   }
   startFine();
   for(let s of S)for(let j=0;j<4;j++)for(let n=0;n<6;n++){
     const u=s*2.937+(n-2.5)*.334;
     const y=.537+j*.589;
     if(j%2)bottle(u,y,-2.944,spirits[(n+j)%7],n%3);
     else{
       box(u,y+.191,-2.941,.233,.386,.227,n%3===0?oak:brass,enamel);
       box(u,y+.191,-2.819,.228,.124,.023,ivory,.654);
       box(u,y+.38,-2.941,.264,.046,.213,ink);
     }
   }
 }
}

