// A covered diagonal under the old clock. The glazing is backed by
// a three metre deep switching room. The granite curb, the sign blades
// and the supporting piers all share the survey used by the walking grid.
import {Press,ink,iron,light,lit,tau,grate,metal,concrete,timber,brass,copper,tin,silver,clear,ivory,either,slate} from './north-engine.js';
import {dispatchPath} from './dispatch-path.js';
import {switchRoom} from './switch-room.js';
import {datum as y} from './north-plan.js';
import {sign} from './north-type.js';
import {centerX,centerZ,foyer,apron,core,jambs,columns,place,local,stationSurvey} from './dispatch-plan.js';
const {cos,sin,hypot,PI}=Math;
const seam=0xb7aaff,pale=0xdfedff,sky=0x88cbff,amber=0xffc679,
 navy=0x242445,night=0x131a34,steel=0x625d84,violet=0x635e96,
 red=0xff7542,leaf=0x70ffdb,sand=0xad815f,teak=0x7b4837,smoke=0x474059;
const {glass:z,lid,back:B}=foyer;
const run=(h,f)=>h.place(foyer.x,y,foyer.z,foyer.a,f);
function podium(kit,h,d){
 kit.polygon(core,.412,'north dispatcher · glass');
 kit.api.dispatch=stationSurvey;
 h.podium(apron,y-.261,.321,iron,slate,concrete);
 h.podium(apron,y+lid,6.63-lid,navy,steel,metal);
 h.rim(apron,y+5.739,.217,.353,steel);
 h.rim(apron,y+5.924,.131,.315,lit(seam,1.42),light);
 h.rim(apron,y+lid+.09,.372,.412,iron);
 h.podium(core,y+.016,.474,iron,night);
 h.podium(core,y+4.706,.651,steel,night);
 h.rim(core,y+.432,.148,.178,brass);
 for(let j=0;j<core.length-1;j++){
   const A=core[j],C=core[j+1];
   const [x,v]=A,[X,V]=C,L=hypot(X-x,V-v),n=Math.round(L/3.842);
   const ang=Math.atan2(v-V,X-x);
   h.face(A,C,y+.399,y+4.835,0x373759,grate);
   h.place((x+X)*.5,y,(v+V)*.5,ang,()=>{
      h.box(0,1.173,-.041,L,.243,.166,steel);
      h.box(0,4.561,-.066,L,.327,.267,night);
      for(let i=0;i<n;i++){
        const u=L*((i+.5)/n-.5),w=L/n;
        if(w<1.29)continue;
        h.box(u-w*.43,2.571,-.061,.226,4.248,.324,steel);
        h.box(u,2.341,-.117,w*.747,1.907,.095,iron,metal);
        h.box(u,2.444,-.177,w*.653,1.382,.064,0x5d6990,grate);
        h.lamp(u,.748,-.093,w*.591,.068,.062,j%2?amber:seam,1.113);
        if(i%2===1)h.lamp(u,3.501,-.152,w*.677,.063,.074,pale,1.341)
      }
   })
 }
 for(let j=0;j<columns.length;j++){
    const [x,v]=columns[j];
    kit.solid(x,v,.967,.967,.417,'Switchroom · pier '+j);
    const [u,z]=local(x,v);
    h.place(x,y,v,foyer.a,()=>{
       h.cylinder(0,2.713,0,.386,5.398,steel,metal,8);
       h.cylinder(0,.325,0,.551,.569,iron,grate,8);
       h.cylinder(0,.598,0,.514,.069,brass,metal,8);
       for(let k=0;k<8;k++){
          const a=k*PI*.25+PI*.125;
          const X=.374*cos(a),Z=.374*sin(a);
          h.box(X,2.462,Z,.094,3.812,.094,k%2?iron:brass);
          if(k%2===0)h.lamp(X*1.13,2.459,Z*1.13,.041,3.354,.041,seam,1.687)
       }
       for(let H of [4.073,4.62,5.137])h.cylinder(0,H,0,(H-3.18)*.214+.324,.236,steel,metal,8);
       for(let s of either)h.beam([0,3.438,0],[s*1.142,5.247,2.076],.264,.321,steel)
    });
    kit.pool(x,v,seam,6.827,7.841,1.218)
 }
 for(let j=0;j<3;j++){
   const [a,b]=columns[j],[c,e]=columns[(j+1)%3];
   h.strip([a,b],[c,e],y+4.937,.666,.547,steel);
   h.strip([a,b],[c,e],y+4.586,.062,.137,lit(pale,1.706),light)
 }
}
function casing(h,g){
 const [[L],[R]]=jambs.map(q=>local(...q));
 // Deep reveals, with actual space for the frame and its machinery.
 h.box((L-9.221)*.5,2.591,z+.049,-9.221-L,4.352,.109,steel,grate);
 h.box((R+9.221)*.5,2.591,z+.049,R-9.221,4.352,.109,steel,grate);
 h.box(0,2.469,B,19.597,4.725,.166,night,grate);
 h.box(0,4.299,z+.117,18.994,1.088,.344,steel,grate);
 h.box(0,.667,z+.139,19.263,.498,.316,steel);
 h.box(0,.871,z+.033,19.416,.143,.49,brass);
 h.box(0,3.698,z+.239,19.078,.208,.729,ink);
 for(const s of either){
    h.box(s*9.374,2.479,(z+B)*.5,.467,4.641,B-z+.139,navy);
    for(let j=0;j<2;j++)h.box(s*(10.139+j*.663),2.656,z-.084,.139,4.843,.216,silver);
    h.lamp(s*10.467,2.476,z-.142,.167,2.971,.093,sky,1.621)
 }
 const n=9,w=18.52/n;
 for(let i=0;i<=n;i++){
   const u=-9.26+i*w;
   h.box(u,2.353,z-.092,.099,2.99,.212,iron);
   h.box(u,2.516,z-.198,.056,2.242,.05,silver);
   if(i===n)continue;
   g.face([u,z],[u+w,z],.912,3.62,0x729aa8,clear);
   h.lamp(u+.5*w,3.711,z-.141,w-.202,.047,.051,pale,.812);
   h.lamp(u+.5*w,3.868,z+1.452,w-.177,.086,.428,i%3?ivory:pale,2.039)
 }
 h.box(0,1.292,z-.068,18.716,.047,.079,brass);
 h.box(0,3.315,z-.079,18.716,.094,.125,tin);
 h.box(0,4.911,z-.144,23.321,.373,.823,iron);
 h.lamp(0,4.716,z-.396,21.014,.072,.137,seam,1.513);
 sign(h,'turn',0,4.166,z-.196,3.425,PI,1.617,navy,tin);
 for(const t of [-8.899,-5.94,-2.97,0,2.97,5.94,8.899]){
    const stop=t<-5.15||t>5.44?-1.188:-3.083;
    h.box(t,5.133,(stop+z)*.5,.227,.388,z-stop,steel);
    h.lamp(t,4.92,(stop+z)*.5,.092,.072,z-stop-.283,ivory,1.313);
    if(Math.abs(t)>8)h.box(t,2.49,z-.052,.153,4.897,.226,iron)
 }
}
function promenade(h,d){
 for(const side of either){
    const u=side*6.531;
    h.box(u,4.881,.037,.24,.801,4.479,navy);
    for(let s of either)h.box(u,4.849,.037+s*1.516,.122,1.043,.129,brass);
    sign(h,side<0?'ntern':'toSeam',u-.121*side,4.134,.037,3.677,-side*PI/2,1.763,iron,tin);
    sign(h,side<0?'toSeam':'ntern',u+.067*side,4.134,.037,3.677,side*PI/2,1.763,iron,tin)
 }
 for(let k=-10;k<=10;k++){
   const u=k;
   if(Math.abs(u)<8)h.box(u,.054,.387,.993,.023,4.112,k%2?0x615970:0x5e5368,concrete);
   d.box(u,.067,-.678,.064,.014,.333,tin);
   d.box(u,.067,.678,.064,.014,.333,tin)
 }
}
export function dispatchHall(kit,h,d,g){
 podium(kit,h,d);
 run(h,()=>run(g,()=>casing(h,g)));
 switchRoom(kit,h,d);
 dispatchPath(kit,h,d);
 run(h,()=>run(d,()=>promenade(h,d)));
 for(let k=-2;k<=2;k++)kit.pool(...place(4.543*k,1.42),k%2?seam:amber,6.913,6.693,1.226)
}
