import {Craft,pi,tau,S,cs,sn,path,matte,steel,glaze,lacquer,wood,tiles,wool,emit,tube,dark,
 coal,chrome,mirror,gunmetal,brass,copper,walnut,oak,ivory,almond,cream,coral,flame,hot,sun,
 blue,teal,lagoon,mint,ice} from './supper-craft.js';
import {alphabet,signs} from './supper-print.js';

const steelColour=0x495967;

const bronzeTrim=0x97664d;

const leftDoor=8.031,rightDoor=10.629,cornerX=17.671,cornerZ=-1.629,radius=1.629;
const curve=(r,y,a)=>[cornerX+r*cs(a),y,cornerZ+r*sn(a)];
function quadrant(h,l,r,y,t,c,k=steel,n=19){
 const b=y-t*.5,u=y+t*.5;
 const pts=path(n,t=>[curve(l,b,t*pi*.5),curve(r,b,t*pi*.5),curve(r,u,t*pi*.5),curve(l,u,t*pi*.5)]);
 for(let i=0;i<4;i++)h.skin(pts.map(a=>[a[i],a[(i+1)%4]]),c,k);
}
function edging(h,y,v,depth,t,c,k=steel){
 h.box(cornerX*.5,y,v,cornerX,t,depth,c,k);
 h.box(19.3+v,y,(-11+cornerZ)*.5,depth,t,11+cornerZ,c,k);
 quadrant(h,radius+v-depth*.5,radius+v+depth*.5,y,t,c,k);
}
function windowRail(h,y,t,v,d,c,k=steel){
 for(const [x,u] of [[0,leftDoor],[rightDoor,cornerX]]){
   h.box((x+u)*.5,y,v,u-x,t,d,c,k);
 }
 h.box(19.3+v,y,(-11+cornerZ)*.5,d,t,11+cornerZ,c,k);
 quadrant(h,radius+v-d*.5,radius+v+d*.5,y,t,c,k);
}
function outerWall(h,glass){
 // The corner pane, sill and rolled canopy are concentric. No post
 // passes through the line between booth 09 and the KESTREL landing ring.
 const bars=[.097,2.744,5.389,leftDoor,rightDoor,12.438,15.388,cornerX];
 windowRail(h,.287,.559,.01,.329,teal,lacquer);
 windowRail(h,.138,.18,.046,.373,dark);
 windowRail(h,.217,.052,.121,.216,chrome);
 windowRail(h,.403,.079,.143,.193,lagoon,lacquer);
 windowRail(h,.464,.021,.158,.183,mint,emit+.74);
 windowRail(h,.544,.062,.016,.437,mirror);
 windowRail(h,.583,.027,.009,.406,ivory,glaze);
 for(let j=0;j<bars.length;j++){
   const u=bars[j];
   if(j!==3&&j<bars.length-1){
     const v=bars[j+1];
     glass.q([u,.565,.047],[v,.565,.047],[v,3.182,.047],[u,3.182,.047],mirror);
   }
   if(j===3||j===4)continue;
   h.box(u,1.846,.045,.072,2.576,.157,chrome,steel);
   h.box(u,1.931,.134,.024,2.329,.027,teal,lacquer);
   h.box(u,1.761,-.047,.036,2.387,.042,bronzeTrim,steel);
 }
 for(const z of [cornerZ,-3.672,-6.97,-9.308,-10.931]){
   h.box(19.357,1.824,z,.157,2.537,.072,chrome,steel);
   h.box(19.449,1.929,z,.026,2.314,.027,teal,lacquer);
 }
 glass.q([19.347,.576,-10.957],[19.347,.576,cornerZ],[19.347,3.169,cornerZ],[19.347,3.169,-10.957],mirror);
 glass.skin(path(28,t=>[curve(radius+.047,.567,t*pi*.5),curve(radius+.047,3.161,t*pi*.5)]),mirror);
 windowRail(h,2.761,.047,.051,.142,chrome);
 windowRail(h,2.857,.012,.048,.101,cream,emit+.419);
 windowRail(h,2.934,.019,.032,.069,chrome);
 windowRail(h,3.089,.134,.011,.261,blue,lacquer);
 // Ribbed enamel guard panels under the windows.
 for(const [left,right] of [[.19,7.92],[10.71,17.92]]){
   const n=Math.floor((right-left)/.106);
   for(let i=0;i<n;i++)h.box(left+(i+.5)*(right-left)/n,.313,.184,.018,.109,.026,lagoon,glaze);
 }
 for(let i=0;i<83;i++)h.box(19.486,.313,-1.699-i*.111,.024,.107,.018,lagoon,glaze);
 // A pair of nested sliding leaves retract into the reveals at both sides.
 for(let s of S){
   const x=9.33+s*1.299;
   h.box(x,1.524,.03,.137,3.043,.482,teal,glaze);
   h.box(x,1.574,.292,.073,2.919,.072,chrome,steel);
   h.box(x,1.676,.33,.034,2.473,.039,ivory,emit+1.307);
   h.box(x-s*.041,1.64,-.213,.071,3.182,.082,chrome);
   h.box(x+s*.223,.278,-.128,.267,.462,.244,gunmetal);
   const p=x+s*.718;
   glass.q([x,.074,-.174],[p+s*.654,.074,-.174],[p+s*.654,2.886,-.174],[x,2.886,-.174],ice);
   for(const y of [.088,1.033,2.833])h.box(p,y,-.17,1.383,y===1.033?.058:.091,.069,chrome);
   h.box(p+s*.665,1.476,-.17,.043,2.781,.058,chrome);
   h.box(p,.783,-.174,1.342,.341,.068,teal,lacquer);
   h.box(p,.913,-.128,1.323,.022,.023,mint,emit+.529);
   h.rail([x+s*.12,.918,-.33],[x+s*.12,1.579,-.33],.024,brass,steel,8);
   for(let y of [.943,1.551])h.rail([x+s*.12,y,-.317],[x+s*.12,y,-.153],.016,chrome,steel,6);
   for(let j=0;j<9;j++)h.disk(x+s*(.232+j*.12),1.363,-.135,.021,.009,almond,glaze,7);
 }
 h.box(9.33,3.004,.016,2.684,.181,.627,coal);
 h.box(9.33,2.906,.013,2.557,.035,.181,cream,emit+2.14);
 h.box(9.33,.029,.059,2.515,.058,.446,gunmetal,steel);
 for(let j=0;j<4;j++)h.box(9.33,.058,-.044+j*.073,2.452,.007,.018,chrome);
 for(let j=0;j<9;j++)h.box(9.33,.043,-.377-j*.106,2.314,.012,.079,0x16232b,wool);
 const lit=7.163;
 for(const s of S)h.rail([lit+s*.263,2.873,.055],[lit+s*.231,2.348,.075],.007,chrome,steel,5);
 h.cushion(lit,2.19,.055,.86,.459,.066,.104,.007,dark,steel,4,'z');
 h.label(lit,2.194,.091,.846,.423,signs.open,1.798);
 h.label(11.337,.786,-.125,.913,.207,signs.hours,.874);
}
function roll(h){
 // Stainless and coloured ply laminations turn the corner in one sweep.
 edging(h,3.131,.293,1.38,.131,teal,lacquer);
 edging(h,3.213,.254,1.302,.069,steelColour,steel);
 edging(h,3.134,.987,.082,.127,chrome);
 edging(h,3.19,1.039,.058,.053,lagoon,lacquer);
 edging(h,3.081,1.028,.055,.022,mint,emit+1.418);
 edging(h,3.079,.751,.037,.029,coral,emit+1.222);
 edging(h,3.312,.159,1.037,.091,dark);
 edging(h,4.046,.041,.569,1.426,blue,lacquer);
 edging(h,4.151,.311,.081,1.137,teal,lacquer);
 edging(h,4.768,.236,.881,.108,chrome);
 edging(h,4.879,.181,.935,.161,dark);
 edging(h,4.749,.688,.041,.039,cream,emit+1.075);
 for(let j=0;j<3;j++){
   const y=3.41+j*.083;
   edging(h,y,.411,.123,.04,j===1?flame:chrome,j===1?emit+.917:steel);
 }
 for(let j=0;j<9;j++){
   const y=3.693+j*.107;
   edging(h,y,.368,.067,.021,j%2?lagoon:teal,lacquer);
 }
 for(let u=0;u<18;u+=.433)h.box(u+.18,3.076,.598,.011,.031,.691,gunmetal);
 for(let z=1.5;z<10.85;z+=.433)h.box(19.899,3.076,-z,.711,.031,.011,gunmetal);
 for(let u of [1.47,4.105,6.684,8.875,9.785,11.497,13.866,16.842]){
   h.cylinder(u,3.061,.57,.104,.037,chrome,steel,12);
   h.cylinder(u,3.039,.57,.079,.016,ivory,emit+2.263,12);
 }
 for(let z of [-2.592,-4.936,-7.244,-9.532]){
   h.cylinder(19.899,3.061,z,.101,.041,chrome,steel,12);
   h.cylinder(19.899,3.039,z,.079,.019,ivory,emit+2.221,12);
 }
}
function dog(h,x,y,z,size,yaw=0){
 h.at(x,y,z,yaw,()=>{
   h.disk(0,0,0,size,.157,dark,steel,45);
   for(let s of S){
     h.at(0,0,0,s<0?pi:0,()=>{
       h.ring(0,0,.087,size-.009,.036,chrome,steel,42,6,'z');
       h.ring(0,0,.098,size-.048,.018,sun,emit+1.91,45,5,'z');
       h.disk(0,0,.094,size-.051,.037,blue,matte,43);
       // Circular UV-mapped enamel medallion. The lip is physical metal.
       const r=size-.069,tile=signs.dog;
       const index=h.v.length/3;
       for(let i=0;i<48;i++){
         const a=tau*i/48;
         const u=(tile[0]+(.5+.494*cs(a))*tile[2])/2048;
         const v=1-(tile[1]+(.5-.494*sn(a))*tile[3])/2048;
         const j=h.point([r*cs(a),r*sn(a),.115],[1.71,1.71,1.71],20,u,v);
         if(i>1)h.f.push(index,j-1,j);
       }
     });
   }
 });
}
function wordmark(h,x,y,z,w,yaw=0){
 const scale=w/216;
 h.at(x,y,z,yaw,()=>{
   h.cushion(0,0,0,w+.464,42*scale,.173,.243,.044,blue,lacquer,6,'z');
   const map=(x,y)=>[(x-104-(y-17)*.192)*scale,(17-y)*scale,.166];
   for(const [i,letters] of alphabet.entries()){
     let last=map(...letters[0]),points=[last];
     for(const seg of letters.slice(1)){
       if(seg.length===2)last=map(...seg),points.push(last);
       else{
         const [x1,y1,x2,y2,x3,y3]=seg;
         const a=last,b=map(x1,y1),c=map(x2,y2),d=map(x3,y3);
         for(let j=1;j<=10;j++){
           const t=j*.1,q=1-t;
           points.push(a.map((v,k)=>v*q*q*q+b[k]*3*t*q*q+c[k]*3*t*t*q+d[k]*t*t*t));
         }
         last=d;
       }
     }
     h.tube(points.map(([u,v,d])=>[u,v,d-.044]),scale*3.282,hot,lacquer,6);
     h.flash(1,i,()=>h.tube(points,scale*2.384,coral,tube+2.307,7));
     h.tube(points.map(([u,v,d])=>[u,v,d+scale*2.267]),scale*.739,ivory,emit+2.885,5);
     if(i!==4)for(let p of [points[0],points.at(-1)]){
       h.orb(...p,scale*2.391,coral,emit+2.096,8);
     }
   }
 });
}
function distantFrontage(){
 const h=new Craft();
 h.box(9.646,2.471,-5.507,19.284,4.939,10.983,blue,matte);
 h.box(9.638,1.814,.018,18.999,2.549,.099,0x533534,glaze);
 h.box(9.633,3.217,.392,19.296,.182,1.261,teal,lacquer);
 h.box(9.64,3.105,.958,19.227,.056,.093,mint,emit+1.419);
 h.box(9.614,.467,.108,19.267,.031,.151,mint,emit+.89);
 h.box(9.616,4.764,.432,19.267,.049,.309,ivory,emit+.91);
 for(let x of [.09,2.74,5.389,8.031,10.629,12.438,15.388,17.67,19.277]){
   h.box(x,1.823,.077,.079,2.561,.131,chrome);
 }
 for(let s of S)h.label(4.313+.049*s,4.04,1.735,1.231,1.233,signs.dog,1.567,s*pi*.5);
 h.label(15.263,4.084,.536,3.236,.483,signs.speed,1.31);
 h.box(9.322,4.057,.324,6.727,.207,.186,coral,emit+1.274);
 h.box(19.36,3.092,-5.533,.767,.067,10.797,mint,emit+.942);
 return h;
}
function frontage(a){
 const h=new Craft(),glass=new Craft();
 outerWall(h,glass);roll(h);
 wordmark(h,9.32,4.068,.491,6.701);
 wordmark(h,19.774,4.069,-6.214,5.448,pi*.5);
 // A projecting enamel blade and two smaller inlaid light boxes.
 h.box(4.334,4.051,.533,.131,1.258,.273,teal,glaze);
 for(let y of [3.568,4.541])h.rail([4.334,y,.412],[4.334,y,1.162],.037,brass,steel,8);
 dog(h,4.321,4.04,1.736,.714,-pi*.429);
 dog(h,19.73,4.034,-2.283,.576,pi*.447);
 h.cushion(15.263,4.08,.457,3.451,.636,.148,.161,.032,blue,lacquer,6,'z');
 h.label(15.263,4.084,.536,3.236,.483,signs.speed,1.31);
 for(let j=0;j<3;j++){
   const x=1.974,y=4.072+.136*j-.119;
   h.box(x,y,.484,2.875-.381*j,.047,.049,j===2?ivory:hot,emit+1.021);
 }
 const shell=a.batch(h,'Enamel marquee and steel shell',72);
 a.batch(distantFrontage(),'Far window lights',147,a.finish,0,shell);
 a.batch(glass,'Curved exterior glazing',43,a.pane,1.22);
}
function ventilator(h,x,y,z){
 h.cylinder(x,(4.781+y)*.5,z,.034,4.781-y,gunmetal,steel,8);
 h.cylinder(x,y,z,.187,.281,teal,lacquer,19);
 h.cylinder(x,y-.129,z,.159,.061,chrome,steel,17);
 h.cylinder(x,y-.178,z,.113,.046,ivory,emit+1.637,16);
 h.ring(x,y,z,.188,.012,brass,steel,18,5);
 h.flash(3,x,()=>{
   for(let j=0;j<4;j++){
     h.at(x,y,z,pi*j*.5,()=>{
       h.box(.193,0,0,.342,.026,.074,gunmetal);
       h.at(.783,0,.029,-.093,()=>{
         h.cushion(0,0,0,1.142,.03,.193,.089,.006,oak,wood,3);
         h.box(.349,.016,0,.044,.011,.171,brass);
         h.box(.349,-.016,0,.044,.011,.171,brass);
       },1,.141);
     });
   }
 },z);
}
function structure(a){
 const h=new Craft(),detail=new Craft();
 h.box(9.65,.013,-5.51,19.34,.052,11.044,0x273f48,tiles);
 h.box(.047,2.478,-5.478,.135,4.956,11.037,teal,lacquer);
 h.box(9.649,2.463,-10.931,19.354,4.941,.177,dark);
 h.box(9.667,4.757,-5.519,19.365,.382,11.051,coal,matte);
 h.box(9.651,3.969,-.313,19.292,1.481,.173,teal,lacquer);
 h.box(19.066,3.971,-5.436,.326,1.522,10.911,teal,lacquer);
 h.box(9.629,3.363,-.429,19.359,.067,.199,cream,emit+.793);
 h.box(18.889,3.346,-5.584,.172,.057,10.735,cream,emit+.759);
 // Spotted golden mosaic stripe around the dining area.
 for(const d of [2.727,2.816,4.681,4.773]){
   h.box(9.594,.042,-d,19.076,.006,.015,brass,steel);
 }
 h.box(9.316,.048,-.804,2.497,.019,1.614,0x143a3d,wool);
 for(let i=0;i<21;i++)h.box(9.316,.058,-.078-i*.067,2.389,.005,.018,dark,wool);
 for(const s of S)for(let i=0;i<5;i++){
   const u=9.31+s*(.299+i*.147);
   h.rib([u,-1.491,.062],[u+s*.111,-1.379,.062],.026,.006,0xc67a37,wool,.026,'y');
   h.rib([u,-1.267,.062],[u+s*.111,-1.379,.062],.026,.006,0xc67a37,wool,.026,'y');
 }
 h.label(9.317,.064,-1.358,.339,.339,signs.dog,.488,0,-pi*.5);
 // Low acoustic rafters, cable troughs and suspended uplights.
 for(let j=0;j<13;j++){
   const x=.359+1.539*j;
   h.box(x,4.37,-5.56,.106,.373,10.956,walnut,wood);
   h.box(x,4.202,-5.514,.126,.061,10.819,bronzeTrim);
   if(j%3===1)h.box(x,4.166,-5.473,.018,.031,10.396,ivory,emit+.773);
 }
 for(let d of [2.909,5.014,8.26]){
   h.box(9.561,4.113,-d,18.953,.189,.129,teal,lacquer);
   h.box(9.543,4.001,-d,18.934,.058,.172,chrome,steel);
   h.box(9.521,3.964,-d,18.883,.027,.063,d===2.909?mint:ivory,emit+1.518);
 }
 for(const u of [5.273,13.274])ventilator(detail,u,3.561,-3.839);
 for(let j=0;j<3;j++){
   const y=.177+.06*j;
   h.box(.189,y,-5.468,.089,.024,10.733,chrome);
   h.box(9.661,y,-10.762,19.259,.024,.076,chrome);
 }
 // Coving and baseboards close the opaque screen to the neighbouring shop.
 h.box(.143,.548,-5.415,.075,.937,10.871,blue,lacquer);
 h.box(.158,1.047,-5.431,.097,.058,10.843,copper);
 h.box(.157,3.637,-5.421,.093,.054,10.863,ivory,emit+.797);
 h.box(9.595,3.812,-10.677,19.013,.18,.304,copper);
 h.box(9.532,3.717,-10.602,18.924,.034,.037,ivory,emit+1.319);
 a.batch(h,'Terrazzo arcade and ribbed soffit',64,a.finish,.486);
 const fans=a.batch(detail,'Belt-driven ventilators',28);
 fans.geometry.boundingBox.expandByScalar(.16);
}
export function diningShell(a,solid,light){
 // Leave a true opening right through the street collision strips.
 solid(-.07,leftDoor,-.76,.207);solid(rightDoor,19.37,-.76,.207);
 solid(-.03,.127,0,11.06);solid(19.171,20.06,-.76,11.063);
 solid(0,19.3,10.786,11.09);
 for(let i=0;i<7;i++){
   const x=1.036+i*2.806;
   light(8.382,95.3+x,4.282,i%3?'#ff9361':'#57e3cf',.45);
 }
 for(const x of [10.478,13.087,16.811,19.275])light(x,115.289,3.604,'#ffb275',.44);
 light(7.003,104.639,3.286,'#ffb271',.788);
 light(7.12,99.601,2.513,'#f45939',.56);
 light(7.319,113.485,2.779,'#4fdcd3',.54);
 frontage(a);structure(a);
}
