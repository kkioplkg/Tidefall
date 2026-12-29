import * as T from 'three';
import {Hull} from './vehicles-material.js';

// All measurements here are metres, local +X is the nose. Navigation and
// haze use world distance. Only model detail responds to optical zoom.
const tau=2*Math.PI, sides=[-1,1];
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=x=>(x=clamp(x),x*x*(3-2*x));
const mix=(a,b,u)=>a+(b-a)*u;
const floorBlend=(a,b)=>{const k=Math.max(0,1-Math.abs(a-b)/12);return Math.max(a,b)+3*k*k};
const laneZ=[-323,-387,-451,-198];
function elevation(j,x){
 if(!j)return 101.5;
 if(j===1)return floorBlend(30+20*smooth((-x-350)/122),82+(x+65)*.33);
 if(j===2)return floorBlend(31+28*smooth((x-375)/63),98-(x+5)*.139);
 // River taxis duck below the shuttle approach at 26 m and rise only
 // outside the inner basin to cross the low and high estuary rooftops.
 const r=Math.abs(x);
 return 17.74+6.8*smooth((r-93)/76)+53*smooth((r-209)/141)
       // Keep the final taxi leg above the eastern 81 m hangar even
       // during a 6.84 m downward dodge. Match both seam elevations.
       +16.2*smooth((r-370)/80);
}
// Vehicles leave in small groups with clear sky between them. All in a
// given corridor share a cruise speed. Headway is invariant even at the seam.
const services=[
 {speed:-8.5,dispatch:[[27,48],[161],[288,307,334],[477],[648,673],[789,811,836],[954]]},
 {speed:10.8,dispatch:[[33,61],[206,228,261],[388,406],[527],[739,764],[875,893,921]]},
 {speed:-13.1,dispatch:[[51,85],[167,194],[337],[487,508,545],[696,715],[867],[944,961]]},
 {speed:15.4,dispatch:[[93,124],[253],[408,446],[562],[677,711,759],[922]]}
];
function schedule(){
 const fleet=[];
 for(const [j,{speed,dispatch}] of services.entries()){
   let i=0;
   for(const bias of dispatch.flat()){
     const id=fleet.length,unit=(53*id+71*j+17)%29;
     const type=unit<13?0:unit<23?1:2;
     const c=liveries[type][(id*7+j*3)%liveries[type].length];
     fleet.push({id,j,bias,type,v:speed,paint:new T.Color(c),phase:12.339*id,ion:j===1||j===3&&i%4===0?1:0});
     i++
   }
 }
 return fleet;
}
// Evaluate separation in the cross-section at the shuttle, not at the
// approaching car. This also works on the two diagonals. The bend and roll
// are functions of the positions alone, even when a movie jumps in time.
function locate(out,v,t,ship){
 const {j,bias}=v,x=((bias+t*v.v)%1000+1000)%1000-500;
 const z=laneZ[j],y=elevation(j,x),u=t*.926+v.phase;
 let climb=(elevation(j,x+.41)-elevation(j,x-.41))/.82,sway=0,lift=0,veer=0,bank=0;
 if(ship&&Math.abs(x-ship.x)<53&&Math.abs(z-ship.z)<16){
   const dx=x-ship.x,dy=elevation(j,ship.x)-ship.y-.54,dz=z-ship.z;
   const r=Math.sqrt(dy*dy+dz*dz);
   if(r<12){
     // Reserve the closest twelve metres for a straight, clear pass.
     // A gentle lateral component keeps port and starboard readable.
     const reach=clamp((48-Math.abs(dx))/36);
     // Keep the low approach clear of quay roofs. Reduce travel in the
     // same passing direction so crossing the axis never swaps sides.
     const berth=j===3?8.4-1.56*smooth((Math.abs(x)-11)/25):8.4;
     const amount=(berth-Math.min(r,6))*(1-smooth((r-6)/6));
     const offset=amount*smooth(reach),slope=-Math.sign(dx)*amount*reach*(1-reach)/6;
     const uy=r>.0001?dy/r:1,uz=r>.0001?dz/r:0;
     lift=uy*offset;veer=uz*offset;
     climb+=uy*slope;sway=uz*slope;bank=.116*uz*Math.sin(reach*tau);
   }
 }
 out.x=x;out.y=y+lift+.076*Math.sin(u);out.z=z+veer;
 out.nose=Math.atan2(v.v<0?-climb:climb,Math.sqrt(1+sway*sway));
 out.yaw=(v.v<0?Math.PI:0)-Math.atan(sway);out.bank=bank+.011*Math.sin(.749*u);
 return out;
}
const liveries=[
 [0x95a5c8,0x813d58,0x436290,0xaf4345,0xb9bdbe,0x546484],
 [0xf1aa46,0xc07338,0xf1bf76,0x579aa5],
 [0x6ca8b3,0xcac4b9,0x9d6559,0x787e92]
];
const ink=0x161725,iron=0x343546,steel=0x84879b,pale=0xd7e0ef,white=0xffffff,
 peach=0xffc17a,cyan=0x9eefff,red=0xff4239,tan=0x70584c;
const trim=1,shell=2,windowPane=3,filament=4,jet=5,livery=6,strobe=7,plume=8,marker=9;
const cars=[
 // [longitudinal position, half-beam, keel, belt] and canopy sections.
 {name:'Sable',aft:-1.31,motor: .904,fan:.614,
 body:[[-1.833,.441,-.11,.119],[-1.701,.668,-.198,.199],[-1.23,.75,-.254,.19],
 [-.79,.729,-.254,.154],[-.19,.729,-.242,.122],[.381,.774,-.232,.117],[1.107,.751,-.183,.086],
 [1.536,.593,-.143,.021],[1.887,.375,-.076,-.009]],
 cabin:[[-1.49,.497,.141,.198],[-.96,.62,.136,.383],[-.601,.62,.121,.564],
 [-.21,.627,.11,.612],[.297,.616,.091,.562],[.742,.591,.079,.349],[1.219,.478,.073,.089]]},
 {name:'Oriel',aft:-1.514,motor:.96,fan:.67,
 body:[[-2.066,.563,-.23,.112],[-1.936,.751,-.306,.123],[-1.366,.815,-.336,.15],
 [-.413,.802,-.336,.132],[.513,.802,-.34,.146],[1.29,.804,-.322,.144],
 [1.711,.753,-.254,.113],[1.924,.666,-.189,.061],[1.986,.461,-.147,.028]],
 cabin:[[-1.777,.594,.086,.205],[-1.462,.669,.119,.601],[-1.163,.69,.12,.732],
 [-.513,.707,.119,.748],[.14,.703,.121,.744],[.73,.69,.124,.69],[1.113,.673,.108,.491],[1.541,.608,.096,.117]]},
 {name:'Thread',aft:-1.711,motor:1.015,fan:.712,
 body:[[-2.213,.684,-.244,.117],[-2.157,.789,-.301,.144],[-1.6,.822,-.36,.156],[-.714,.841,-.362,.148],
 [.571,.84,-.356,.156],[1.439,.816,-.339,.159],[1.994,.779,-.306,.133],[2.124,.713,-.224,.117]],
 cabin:[[.499,.704,.137,.429],[.588,.735,.125,.713],[.976,.739,.124,.76],
 [1.398,.734,.128,.696],[1.681,.719,.113,.547],[2.043,.662,.079,.144]]}
];
const at=(p,w,f,s=1)=>[p[0],mix(p[2],p[3],f),s*p[1]*w];
function buildVehicle(kind,fine){
 const h=new Hull(),spec=cars[kind],{body,cabin,fan}=spec;
 const tail=body[0][0],nose=body.at(-1)[0],noseY=kind?.007:-.048;
 const band=(rows,w0,y0,w1,y1,s,c,m)=>h.skin(rows.map(p=>[at(p,w0,y0,s),at(p,w1,y1,s)]),c,m);
 function ends(p){
   const profile=[[0,0],[.743,0],[.967,.183],[1,.362],[1.003,.59],[.981,.757],[.871,.99],[.609,1.027],[0,1.036]];
   for(let s of sides)for(let j=0;j<profile.length-1;j++)
      h.tri(at(p,0,.512),at(p,...profile[j],s),at(p,...profile[j+1],s),j<3?ink:white,j<3?trim:shell);
 }
 ends(body[0]);ends(body.at(-1));
 for(const s of sides){
   // Deck, chine and inset rocker strip. Body colours are per vehicle.
   h.skin(body.map(p=>[at(p,0,0,s),at(p,.743,0,s),at(p,.967,.183,s),at(p,1,.362,s)]),ink,trim);
   h.skin(body.map(p=>[at(p,1,.362,s),at(p,1.003,.59,s),at(p,.981,.757,s),at(p,.871,.99,s),at(p,.609,1.027,s)]),white,shell);
   band(body,.609,1.027,0,1.036,s,kind?steel:iron,shell);
   band(body,1.008,.359,1.008,.418,s,pale,trim);
   const sections=cabin.map(p=>[at(p,1.025,-.031,s),at(p,1,.25,s),at(p,.87,.733,s),at(p,.728,.939,s),at(p,.443,.991,s),at(p,0,1,s)]);
   h.skin(sections,white,windowPane);
   const top=kind===0?[2,5]:kind===1?[2,6]:[1,4];
   h.skin(cabin.slice(...top).map(p=>[at(p,.733,.951,s),at(p,.411,1.014,s),at(p,0,1.027,s)]),white,shell);
   for(const i of kind===0?[2,4]:kind===1?[1,3,5]:[1,3]){
     const p=cabin[i],q=sections[i].slice(0,4);
     h.skin([q,q.map(([x,y,z])=>[x+.035,y+.006,z+s*.014])],ink,trim);
     if(fine)for(let k=0;k<3;k++)h.rail(q[k],q[k+1],.017,iron,trim,5);
   }
   if(fine){
     for(const i of kind===0?[3,5]:kind===1?[3,5]:[5]){
       const p=body[i];
       h.rail(at(p,1.007,.353,s),at(p,.961,.844,s),.009,ink,trim,4);
       h.rail(at(p,.961,.844,s),at(p,.863,1.008,s),.009,ink,trim,4);
       if(i!==5||kind>0)h.box(p[0]+.129,mix(p[2],p[3],.716),s*(p[1]+.01),.201,.031,.024,steel,trim);
     }
     h.rail([nose-.907,.069,s*.598],[nose-.843,.16,s*.886],.021,ink,trim);
     h.box(nose-.781,.169,s*.895,.181,.071,.099,white,shell);
     h.box(nose-.763,.169,s*.947,.092,.017,.007,peach,filament);
     const floor=body[3][2];
     h.rail([tail+.445,floor,s*.391],[nose-.562,floor,s*.391],.047,iron,trim,7);
     for(let j=-3;j<4;j++)h.box(j*.134,floor-.018,s*.179,.059,.035,.318,steel,trim);
     h.box(.039,floor-.037,s*.35,1.012,.024,.022,cyan,jet);
     for(let k of sides){
       h.box(k*.754,floor-.014,s*.221,.457,.053,.286,iron,trim);
       h.box(k*.717,floor-.046,s*.227,.314,.014,.238,ink,trim);
       for(let j=0;j<5;j++)h.box(k*(.617+j*.049),floor-.052,s*.224,.017,.019,.175,j===4?tan:steel,trim);
       const a=[k*(kind?1.208:.898),floor-.006,s*fan],b=[k*1.138,floor-.008,s*.328];
       h.rail(a,b,.033,steel,trim);
       h.rail(b,[k*1.383,floor+.062,.161*s],.027,iron,trim);
     }
   }
   // Head lights, tail brake line, wing-root hot spots.
   h.rail([nose+.009,noseY,s*.069],[nose+.006,noseY,s*(kind?.367:.268)],.022,pale,filament);
   h.rail([nose+.006,noseY,s*(kind?.367:.268)],at(body.at(-1),.948,.805,s),.022,cyan,filament);
   h.rail(at(body.at(-1),.948,.805,s),at(body.at(-2),.962,.808,s),.018,cyan,filament);
   h.rail([tail-.007,.056,s*.079],[tail-.008,.056,s*(kind?.491:.332)],.028,red,filament);
   h.rail([tail-.008,.056,s*(kind?.491:.332)],[tail+.093,.081,s*body[1][1]*.89],.023,red,filament);
   h.box(tail+.291,.074,s*(spec.motor+.102),.144,.038,.082,s>0?cyan:red,strobe);
   // Swept nacelle support with an illuminated chamfer.
   const u=spec.aft,v=spec.motor*s;
   const blade=[[u-.264,.018,s*.492],[u+.811,.076,s*.628],[u+.227,.077,v],[u-.403,.042,v]];
   h.q(...blade,white,shell);
   for(let j=0;j<4;j++){
     const a=blade[j],b=blade[(j+1)%4],down=([x,y,z])=>[x,y-.16,z];
     h.q(a,b,down(b),down(a),iron,trim);
   }
   h.rail(blade[1],blade[2],.018,peach,filament);
   powerplant(h,u,v,s,fine);
   if(fine){
     for(let sign of sides)turbine(h,sign*(kind?1.208:.898),-.192-kind*.049,fan*s);
   }else{
     h.box(.994,-.249,s*fan,.473,.068,.374,iron,trim);
     h.box(.994,-.287,s*fan,.23,.031,.184,pale,jet);
   }
 }
 for(let p of [cabin[0],cabin.at(-1)]){
   h.q(at(p,-1,0),at(p,1,0),at(p,.72,.95),at(p,-.72,.95),ink,trim);
   h.tri(at(p,.72,.95),at(p,0,1),at(p,-.72,.95),ink,trim);
 }
 h.box(tail-.012,-.046,0,.028,.091,.32,ink,trim);
 h.end(tail-.035,-.046,0,.284,.081,-1,pale,livery,3);
 h.box(tail-.023,.013,0,.031,.017,.22,peach,filament);
 if(fine){
   const w=kind===0?.278:kind===1?.375:.541;
   const y=body.at(-1)[2]+.038;
   h.box(nose,y,0,.027,kind?.082:.032,2*w,ink,trim);
   h.box(nose+.015,y+.007,0,.015,.017,1.715*w,steel,trim);
   for(let i=-4;i<=4;i++)h.box(nose+.019,y,1.766*w*i/9,.016,kind?.074:.032,.013,iron,trim);
   if(kind)for(let i=-6;i<=6;i++)h.box(tail-.014,body[0][2]+.066,i*.072,.031,.068,.021,steel,trim);
   for(let s of sides){
     const a=cabin[0],b=cabin.at(-1);
     for(let p of [a,b])h.rail(at(p,0,1.061),at(p,.721,.979,s),.014,ink,trim);
     const strip=cabin.map(p=>at(p,1.029,.011,s));
     for(let i=1;i<strip.length;i++)h.rail(strip[i-1],strip[i],.018,ink,trim);
     for(let i=1;i<body.length;i++){
       const a=at(body[i-1],.868,.991,s),b=at(body[i],.868,.991,s);
       h.rail(a,b,.009,steel,trim,4);
     }
   }
 }
 if(kind===0)sable(h,fine);else if(kind===1)oriel(h,fine);else thread(h,fine);
 const geo=h.bake();
 geo.deleteAttribute('mechanism');
 return geo;
}

// Tapered co-axial motors. The impeller, throat, hot rim and the stream
// are separate surfaces so the exit also reads from directly behind.
function powerplant(h,x,z,s,fine){
 const n=fine?18:8,y=-.023;
 function lathe(p,c,m){
   h.skin(Array.from({length:n+1},(_,i)=>{
     const a=tau*i/n;
     return p.map(([u,r])=>[x+u,y+r*Math.sin(a),z+r*Math.cos(a)]);
   }),c,m);
 }
 lathe(fine?[[.492,.095],[.427,.163],[.269,.204],[.073,.212],[-.198,.199],[-.317,.167]]:
   [[.492,.091],[.21,.203],[-.317,.167]],white,shell);
 lathe([[.492,.096],[.505,.088],[.505,0]],ink,trim);
 lathe([[-.316,.167],[-.427,.149],[-.441,.118],[-.386,.093]],iron,trim);
 lathe([[-.389,.114],[-.399,0]],pale,jet);
 lathe([[-.284,.18],[-.31,.178]],pale,jet);
 lathe([[.334,.192],[.358,.186]],steel,trim);
 if(fine){
   lathe([[-.381,.161],[-.408,.155]],steel,trim);
   lathe([[-.441,.137],[-.449,.113]],pale,jet);
   lathe([[.505,.091],[.511,.066],[.511,0]],tan,trim);
   for(let i=0;i<9;i++){
     const a=tau*i/9;
     const p=(u,r,t=0)=>[x+u,y+r*Math.sin(a+t),z+r*Math.cos(a+t)];
     h.q(p(.513,.079),p(.513,.037,.45),p(.517,.027,.77),p(.518,.073,.24),steel,trim);
     for(let j=0;j<4;j++){
       const u=.117-.053*j;
       h.q(p(u,.221),p(u-.024,.219),p(u-.024,.219,.314),p(u,.222,.314),ink,trim);
     }
   }
   h.rail([x-.264,y+.013,z+s*.192],[x-.029,y+.013,z+s*.215],.009,red,filament,4);
 }
}
function turbine(h,x,y,z){
 const shape=(profile,c,m)=>h.skin(Array.from({length:17},(_,i)=>{
   const a=tau*i/16;
   return profile.map(([dy,r])=>[x+r*Math.cos(a)*1.2,y+dy,z+r*Math.sin(a)]);
 }),c,m);
 shape([[.074,.162],[-.049,.192],[-.128,.169],[-.143,.136],[-.098,.116]],iron,trim);
 shape([[-.132,.162],[-.145,.143]],pale,jet);
 shape([[-.095,.122],[-.095,.015]],cyan,jet);
 for(let j=0;j<5;j++){
   const a=tau*j/5;
   h.rail([x,y-.116,z],[x+.161*Math.cos(a),y-.125,z+.132*Math.sin(a)],.012,ink,trim,4);
 }
 shape([[-.106,.04],[-.141,.027],[-.141,0]],steel,trim);
}
function sable(h,fine){
 for(let s of sides){
   // Two swept, canted vertical fins form the swallowtail.
   const q=[[-1.83,.02,.934],[-1.949,.516,1.126],[-1.722,.473,1.098],[-1.207,.103,.93]].map(([x,y,z])=>[x,y,z*s]);
   h.q(...q,white,shell);
   h.rail(q[0],q[1],.021,red,filament);
   h.rail(q[1],q[2],.017,pale,trim);
   if(fine){
     h.rail([-.966,.113,s*.671],[-.095,.093,s*.711],.011,peach,filament);
     h.panel(-.168,-.008,s*.76,.512,.103,s,pale,livery,0);
     for(let j=0;j<4;j++){
       let x=1.226+.067*j;
       h.rail([x,.076-.011*j,s*.358],[x+.045,.063-.013*j,s*.529],.015,ink,trim,4);
     }
     h.rail([-1.252,.221,s*.358],[-1.538,.374,s*.512],.029,iron,trim);
   }
 }
 h.box(-1.595,.369,0,.206,.043,1.433,ink,trim);
 h.box(-1.698,.362,0,.016,.022,.891,red,filament);
}
function oriel(h,fine){
 // Raised luminous taxi blade, roof antenna, framed sliding doors.
 h.box(-.279,.772,0,.737,.077,.291,ink,trim);
 h.box(-.279,.893,0,.622,.184,.177,peach,filament);
 for(let s of sides){
   h.panel(-.279,.891,s*.093,.604,.153,s,white,livery,1);
   h.panel(-.124,-.071,s*.824,.872,.182,s,white,livery,4);
   h.box(-1.394,.015,s*.821,.686,.041,.038,peach,filament);
   if(!fine)continue;
   h.rail([-.579,.152,s*.724],[-.579,.629,s*.61],.013,steel,trim);
   h.box(.854,-.063,s*.808,.722,.142,.015,ink,trim);
   for(let j=0;j<9;j++)h.box(.547+j*.073,j%2===0?-.026:-.098,s*.827,.069,.068,.012,pale,trim);
   for(let j of [-1.193,.415]){
     h.rail([j,.099,s*.784],[j,-.227,s*.799],.009,ink,trim);
   }
 }
 if(fine){
   h.rail([-1.183,.745,0],[-1.375,.986,0],.013,steel,trim);
   h.box(-1.366,.986,0,.042,.05,.041,peach,strobe);
   for(let j of [-1,-.5,0,.5,1])h.box(1.995,-.092,j*.121,.031,.058,.069,iron,trim);
 }
}
function thread(h,fine){
 // Removable insulated pod with corner hardware and split rear doors.
 const rows=[[-2.159,.692,.106,.671],[-2.042,.762,.106,.792],[-1.702,.762,.106,.815],[.286,.762,.106,.815],[.439,.734,.106,.681]];
 for(let s of sides){
   h.skin(rows.map(p=>[at(p,1,0,s),at(p,1,.876,s),at(p,.848,1,s),at(p,0,1,s)]),pale,shell);
   h.panel(-.867,.451,s*.774,1.608,.358,s,white,livery,2);
   h.box(-.856,.164,s*.769,2.491,.054,.046,iron,trim);
   h.box(-.881,.689,s*.764,2.457,.021,.022,peach,filament);
   h.box(-2.189,.447,s*.676,.053,.505,.05,red,filament);
   h.box(-2.19,.388,s*.351,.036,.542,.628,steel,trim);
   h.box(-2.225,.386,s*.195,.038,.56,.019,ink,trim);
   h.box(-.873,.812,s*.61,2.221,.077,.063,iron,trim);
   if(!fine)continue;
   h.box(-2.24,.46,s*.185,.036,.05,.157,iron,trim);
   for(let j of [.251,.479,.621])h.box(-2.234,j,s*.549,.046,.044,.173,ink,trim);
   for(let j of [-2.023,-1.768,.058,.293]){
     h.box(j,.418,s*.784,.043,.619,.037,steel,trim);
     h.box(j,.819,0,.043,.036,1.341,steel,trim);
   }
   for(let i=0;i<6;i++)h.box(.641+i*.072,-.043,.841*s,.03,.138,.024,ink,trim);
 }
 endsPod(rows[0]);endsPod(rows.at(-1));
 function endsPod(p){
   h.q(at(p,-1,0),at(p,1,0),at(p,1,.899),at(p,-1,.899),ink,trim);
   h.q(at(p,-1,.899),at(p,1,.899),at(p,.848,1),at(p,-.848,1),pale,shell);
 }
}
function markings(){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=1024;
 const g=cv.getContext('2d');
 for(let j=0;j<64;j++){
   const i=j%4,x=i*256,y=Math.floor(j/4)*64;
   g.fillStyle=j===1?'#ffcd6b':j===3?'#ede1cd':'#131825';
   g.fillRect(x,y,256,64);
   if(j>4)continue;
   g.save();g.translate(x+128,y+34);
   g.fillStyle=j===1||j===3?'#0b1523':j===2?'#8be9eb':'#f3ebdd';
   g.textAlign='center';g.textBaseline='middle';
   g.font=['italic 900 44px Arial','bold 49px Bahnschrift,Arial','italic 700 37px Bahnschrift,Arial','bold 39px monospace','bold 34px Bahnschrift,Arial'][j];
   g.fillText(['S A B L E','T A X I','T / FREIGHT','X  59–6K','ORIEL   /   07'][j],0,0,225);
   if(j===0||j===2){g.fillStyle='#ff9c59';g.fillRect(-121,25,107,3)}
   g.restore();
 }
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
 return tex;
}
function distant(){
 const h=new Hull();
 // A true 3D outside profile is visible even in a low-angle reflection.
 const profile=[[-1.765,.465,-.218,.103],[-1.132,.812,-.24,.27],[.442,.785,-.225,.36],[1.794,.37,-.148,-.009]];
 for(let s of sides){
   h.skin(profile.map(([x,w,a,b])=>[[x,a,0],[x,a,w*s],[x,b,w*s*.819],[x,b+.089,0]]),iron,trim);
   h.panel(-1.337,-.023,.837*s,.407,.118,s,pale,marker);
   h.panel(.949,.042,.753*s,.248,.067,s,pale,filament);
 }
 for(let [x,w,a,b] of [profile[0],profile.at(-1)]){
   h.q([x,a,-w],[x,a,w],[x,b,.819*w],[x,b,-.819*w],iron,trim);
 }
 h.end(-1.779,-.012,0,1.319,.09,-1,pale,marker);
 h.end(1.806,-.072,0,.587,.048,1,pale,filament);
 const g=h.bake();g.deleteAttribute('mechanism');return g;
}
function jets(){
 const h=new Hull();
 for(let s of sides)for(let k=0;k<3;k++){
   const sn=Math.sin(k*Math.PI/3),cs=Math.cos(k*Math.PI/3);
   const pt=(t,i)=>[-.432-t,i*cs*(.172-.069*t),s+i*sn*(.172-.069*t)];
   h.q(pt(0,-1),pt(1,-1),pt(1,1),pt(0,1),white,plume);
 }
 const g=h.bake();g.deleteAttribute('mechanism');return g;
}

// Fit a cool overhead softbox, warm lights seen through thin haze below,
// and the moving narrow reflections of both shores to the car's normals.
function finish(clock,atlas,lens,band,flame=false){
 return new T.ShaderMaterial({
   uniforms:{clock,atlas:{value:atlas},lens,skyLight:band},side:T.DoubleSide,forceSinglePass:true,
   transparent:flame,depthWrite:!flame,blending:flame?T.AdditiveBlending:T.NormalBlending,
   vertexShader:`
    attribute vec4 tintSlot;
    attribute vec4 identity;
    varying vec4 tone;
    varying vec3 n,p,local,detail;
    varying vec4 windowRay;
    varying vec2 st;
    void main(){
      vec4 wp=instanceMatrix*vec4(position,1.);
      n=mat3(instanceMatrix)*normal;p=wp.xyz;local=position;
      tone=tintSlot;
      if(tintSlot.w==2.)tone.rgb*=instanceColor;
      st=uv;detail=identity.xyz;
      windowRay=vec4((cameraPosition-p)*mat3(instanceMatrix),identity.w);
      gl_Position=projectionMatrix*viewMatrix*wp;
    }`,
   fragmentShader:`
    uniform sampler2D atlas;
    uniform float clock,lens;
    uniform vec4 skyLight;
    varying vec4 tone;
    varying vec3 n,p,local,detail;
    varying vec4 windowRay;
    varying vec2 st;
    // Project a small set of silhouettes in cabin space through the
    // curved glass. The seats and dash have different parallax depths.
    float cover(vec3 eye,vec3 centre,vec3 radii){
      vec3 ray=eye/radii,b=(local-centre)/radii;
      vec3 q=b-ray*max(0.,dot(ray,b)/dot(ray,ray));
      return 1.-smoothstep(.736,1.172,dot(q,q));
    }
    void main(){
      float slot=tone.w,phase=detail.x;
      vec3 glow=mix(vec3(.086,.784,1.65),vec3(1.79,.657,.173),detail.y);
      vec3 d=cameraPosition-p;
      float range=length(d);
      vec3 V=normalize(d),N=normalize(n);
      if(dot(V,N)<0.)N=-N;
      vec3 R=reflect(-V,N);
      float farMix=smoothstep(71.,208.,range*lens);
      float pulse=.939+.047*cos(7.1*clock+phase)+.014*sin(17.*clock);
      if(slot==8.){
        float u=clamp(-local.x-.432,0.,1.);
        float edge=1.-smoothstep(.212,.5,abs(fract(st.y*16.)-.5));
        float jet=(.978-u)*(.978-u)*(1.-u)*edge;
        float cells=sin(37.*u-clock*17.+phase);
        vec3 fire=glow*pulse*jet*(.471+.182*cells*cells);
        gl_FragColor=vec4(fire*detail.z,1.);return;
      }
      vec3 c=tone.rgb;
      if(slot<4.){
        vec3 sky=vec3(.28,.34,.575)*(.52+.47*N.y);
        vec3 lit=vec3(.914,.717,.586)*max(0.,dot(N,normalize(vec3(-4.,6.,-3.))));
        vec3 river=vec3(.229,.127,.154)*max(.0,-N.y);
        vec3 key=vec3(.227,.205,.296)+sky+.611*lit+river;
        float fres=pow(1.-max(0.,dot(N,V)),3.);
        float row=exp(-abs(R.y+.061)*8.);
        float strip=.5+.5*cos(20.*R.z+9.*R.x+p.x*.19);
        float bands=mix(.07,smoothstep(.58,.89,strip),row);
        vec3 district=mix(vec3(.278,.462,.84),vec3(1.,.537,.21),smoothstep(-.73,.49,R.x));
        vec3 highlight=district*(.096+row*bands*.879);
        highlight+=vec3(.71,.613,.498)*pow(max(.0,dot(R,normalize(vec3(-.436,.866,-.268)))),63.);
        highlight+=vec3(.461,.532,.861)*smoothstep(.58,.93,R.y)*.35;
        c=c*key+highlight*(slot==1.?.119:.217)+fres*vec3(.117,.139,.204);
        if(slot==3.){
          vec3 eye=normalize(windowRay.xyz);
          float model=windowRay.w;
          float chair=model<.5?-.112:(model<1.5?.401:1.16);
          float lift=model<.5?.0:.101;
          float tunnel=smoothstep(.11,.581,local.y);
          vec3 cabin=mix(vec3(.013,.018,.034),vec3(.041,.078,.141),tunnel);
          cabin+=vec3(.041,.029,.063)*max(.0,-eye.y);
          float seats=0.;
          for(int i=0;i<2;i++){
            float signZ=i==0?-.304:.304;
            vec3 base=vec3(chair,.221+lift,signZ);
            vec3 toHead=base+vec3(.072,.132,0.);
            seats=max(seats,cover(eye,base+vec3(-.104,-.121,0.),vec3(.074,.279,.132)));
            seats=max(seats,cover(eye,base+vec3(.031,-.063,0.),vec3(.119,.156,.174)));
            seats=max(seats,cover(eye,toHead,vec3(.082,.109,.078)));
            if(model==1.)seats=max(seats,cover(eye,base-vec3(.969,.121,0.),vec3(.086,.317,.173)));
          }
          cabin=mix(cabin,vec3(.006,.009,.021),.538*seats);
          float dash=cover(eye,vec3(chair+.364,.153+lift,-.273),vec3(.026,.013,.174));
          cabin+=vec3(.027,.099,.128)*dash;
          float stripe=exp(-abs(R.y+.128)*27.)*(.3+.7*smoothstep(.36,.88,cos(p.x*.46+51.*R.z)));
          c=cabin+highlight*(.242+.497*fres)+fres*.101+stripe*district*.672;
          c+=exp(-abs(R.y-.628)*29.)*vec3(.052,.084,.145);
        }
        c=mix(c,vec3(.041,.037,.063)+tone.rgb*.036,.69*farMix);
      }else if(slot==4.){
        c*=1.51-.981*farMix;
      }else if(slot==5.){
        c=glow*pulse*1.93;
      }else if(slot==6.){
        c=texture2D(atlas,st).rgb*(st.y<.875?.747:1.126);
      }else if(slot==7.){
        float flash=1.-smoothstep(.009,.037,abs(fract(.35*clock+phase)-.25));
        c*=.529+2.39*flash;
      }else{
        c=glow*.843;
      }
      float fog=(1.-exp(-range*range*.0000011));
      vec3 haze=vec3(.089,.057,.111);
      float day=dot(skyLight.xyz,vec3(1.));
      vec3 air=skyLight.x*vec3(.718,.578,.544)+skyLight.y*vec3(.531,.694,.861)+skyLight.z*vec3(.668,.309,.226);
      float retreat=smoothstep(89.,463.,range);
      // Sunlight from the right of the channel catches the upper plates.
      c+=air*(.032+.103*max(.0,N.y))*(.31+.69*retreat);
      haze=mix(haze,air/max(day,.0001),day);
      c=mix(c,haze,min(.81,fog+(day*.368+.137)*retreat));
      // No glows or artificial speedlines above the distant skyline.
      if(abs(detail.z)<.999){
        float b=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
        if(detail.z<0.?1.+detail.z>b:detail.z<b)discard;
      }
      gl_FragColor=vec4(c,1.);
    }`
 });
}

// Only the short low route casts enough light to reach the water. This
// small caustic lives just above the water plane, in addition to the
// actual vehicle silhouette already drawn by the mirrored camera.
function wash(clock){
 return new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{clock},
   vertexShader:`
     attribute vec4 identity;
     varying vec3 p,coords;
     void main(){
       vec4 world=instanceMatrix*vec4(position,1.);
       p=world.xyz;
       coords=vec3(uv-.5,identity.z)*(identity.y>.5?-1.:1.);
       gl_Position=projectionMatrix*viewMatrix*world;
     }`,
   fragmentShader:`
     varying vec3 p,coords;
     uniform float clock;
     void main(){
       vec2 d=coords.xy;
       float z=p.z+.211*sin(.8*p.x+.51*clock)+.06*sin(p.x*1.91);
       float rough=sin(z*7.+clock*1.3)+.55*sin(z*17.-clock*1.47)+.29*sin(z*29.+clock);
       rough+=.57*sin(p.x*3.71+z*9.1+clock*1.8)+.61*sin(p.x*7.84+sin(z*3.)+clock*1.033);
       float shimmer=mix(smoothstep(.55,1.45,rough),.16,smoothstep(.09,.261,fwidth(z)));
       float power=max(0.,1.-4.*dot(d,d));
       float luminance=power*power*abs(coords.z)*(.024+.104*shimmer);
       vec3 light=coords.z>0.?vec3(.093,.532,.899):vec3(.961,.388,.051);
       gl_FragColor=vec4(light*luminance,1.);
     }`
 });
}

export function skyTraffic(scene){
 const root=new T.Group();root.name='Air corridors';root.userData.animated=true;scene.add(root);
 const band=scene.userData.solar?.uniforms.lightBand||{value:new T.Vector4()};
 const clock={value:0},lens={value:1},fleet=schedule(),atlas=markings(),body=finish(clock,atlas,lens,band);
 const m=new T.Matrix4(),q=new T.Matrix4(),rotation=new T.Euler(0,0,0,'YZX');
 const state={},detail=[],mid=[],batches=[];
 function group(name,geo,material=body){
   const data=new T.InstancedBufferAttribute(new Float32Array(4*fleet.length),4);
   data.setUsage(T.DynamicDrawUsage);geo.setAttribute('identity',data);
   const batch=new T.InstancedMesh(geo,material,fleet.length);
   batch.name=name;batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
   batch.setColorAt(0,fleet[0].paint);batch.instanceColor.setUsage(T.DynamicDrawUsage);
   batch.count=0;batch.visible=false;root.add(batch);batches.push(batch);
   return batch;
 }
 for(let [i,c] of cars.entries()){
    detail.push(group(c.name+' / airframe',buildVehicle(i,true)));
    mid.push(group(c.name+' / approach',buildVehicle(i,false)));
 }
 const far=group('Coasting lights',distant()),halos=group('Ion exhaust',jets(),finish(clock,atlas,lens,band,true));
 const water=group('River taxis / ion wash',new T.PlaneGeometry(10.5,9.2).rotateX(-Math.PI*.5),wash(clock));
 function push(batch,v,matrix,amount){
    const i=batch.count++;
    batch.setMatrixAt(i,matrix);batch.setColorAt(i,v.paint);
    batch.geometry.attributes.identity.setXYZW(i,v.phase,v.ion,amount,v.type);
 }
 // A five-degree lens could promote hundreds of off-screen hulls. Test
 // individual vehicles against the widened optical cone, including their
 // virtual images below the road and river. Keep scene depth authoritative.
 const frustum=new T.Frustum(),projection=new T.Matrix4(),sphere=new T.Sphere();
 function inScope(x,y,z,r=4.1){
    sphere.center.set(x,y,z);sphere.radius=r;
    return frustum.intersectsSphere(sphere);
 }
 let shuttle;
 function update(t,camera,interactive=false){
   clock.value=t;
   if(interactive&&!shuttle)shuttle=scene.getObjectByName('KESTREL 09 / magnetic shuttle');
   const vessel=scene.userData.cinematicShip||(interactive&&shuttle?.visible?shuttle.position:null);
   const p=camera.position;
   const scale=lens.value=camera.userData?.lodScale||1;
   const scope=scale<.999;
   if(scope){
     camera.updateMatrixWorld();
     projection.makeScale(.82,.82,1).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse);
     frustum.setFromProjectionMatrix(projection);
   }
   for(const b of batches)b.count=0;
   for(const v of fleet){
     const {x,y,z,yaw,nose,bank}=locate(state,v,t,vessel);
     const waterLane=v.j===3&&x>-66&&x<89;
     if(scope&&!inScope(x,y,z)&&!inScope(x,-8-y,z)&&
        !(p.z> -164&&inScope(x,-y,z))&&!(waterLane&&inScope(x,-4,z,7.3)))continue;
     const d2=((p.x-x)**2+(p.y-y)**2+(p.z-z)**2)*scale*scale;
     const coverage=smooth((500-Math.abs(x))/29);
     if(coverage<=.001)continue;
     m.makeRotationFromEuler(rotation.set(bank,yaw,nose,'YZX')).setPosition(x,y,z);
     // Complementary stochastic coverage gives the silhouette a gradual
     // hand-off to the model. Never keep both when the blend is complete.
     const blend=smooth((Math.sqrt(d2)-88)/35);
     if(blend>.001)push(far,v,m,-coverage*blend);
     if(blend<.999){
       push((d2<39**2?detail:mid)[v.type],v,m,coverage*(1-blend));
       if(d2<82**2){
         const spec=cars[v.type];
         q.makeScale(1,1,spec.motor).setPosition(spec.aft,-.023,0);
         q.premultiply(m);
         push(halos,v,q,coverage*(1-smooth((Math.sqrt(d2)-44)/38)));
       }
       if(waterLane){
         const amount=smooth((x+66)/12)*smooth((89-x)/14)*smooth((103-Math.sqrt(d2))/34);
         q.makeTranslation(x-.186,-3.979,z);
         if(amount>0)push(water,v,q,amount);
       }
     }
   }
   for(const b of batches){
      b.visible=b.count>0;
      if(!b.visible)continue;
      b.computeBoundingSphere();
      b.instanceMatrix.needsUpdate=b.instanceColor.needsUpdate=b.geometry.attributes.identity.needsUpdate=true;
   }
 }
 return update;
}

// Pure readout for surveying clearances with exactly the renderer's timing.
export function airSurvey(){
 const fleet=schedule();
 return (t,ship)=>fleet.map(v=>locate({id:v.id,type:v.type,lane:v.j},v,t,ship));
}
