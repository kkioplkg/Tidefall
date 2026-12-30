// Sunnybank has lamps at the turns where the farm lane branches. The
// orchards and the paths across the plain stay dark.
import {frame,Draw,wood,bronze,linear} from './mesh.js';
import {building,part,business,brass,ink} from './streetkit.js';
import {road} from './layout.js';
import {houses,yard,shed} from './farm-plan.js';
const {PI,abs,sin}=Math;
const straw=0xffc67f,shade=0x385047,late=[17.75,21.75];

function waylight(q,n){
 const h=1.749+.16*sin(n*1.63),lamp=n%3?late:[17.5,20.92];
 q.post(0,0,0,.204,.123,ink,bronze,9,.105);
 q.post(0,.171,0,h-.128,.087,0x986536,wood,9,.069);
 q.post(0,h,0,.051,.141,shade,bronze,10);
 q.post(0,h+.037,0,.027,.131,brass,bronze,10);
 q.bulb(0,h+.209,0,.202,.328,.202,lamp,straw,q.shell,.916);
 for(let x of [-.109,.109])for(let z of [-.109,.109])
    q.post(x,h+.045,z,.343,.009,shade,bronze,6);
 q.post(0,h+.348,0,.132,.239,shade,bronze,10,.051);
 q.post(0,h+.469,0,.047,.033,brass,bronze,8,.016);
 q.light(0,h+.142,0,3.143,5.276,0xffc382,lamp,true);
 q.stop(0,0,.199,.199,'场院路灯')
}

function barnLights(q){
 const doors=q.sub(0,9.11);
 for(let s of [-1,1]){
    doors.trim(2.298*s,4.094,.26,.058,.081,.443,shade,bronze);
    doors.post(2.298*s,3.941,.452,.151,.283,shade,bronze,10,.064);
    doors.bulb(2.298*s,3.902,.452,.292,.094,.271,late,straw,q.shell,.866);
    doors.light(2.298*s,3.812,.51,4.86,5.91,0xffba6f,late,true);
    const wall=q.sub(s*4.523,0,s*PI/2);
    for(let j of [-6,0,6]){
       if(s===1&&j<0)continue;
       const h=j===6?late:[17.98,20.87];
       wall.bulb(j,3.022,.141,1.226,1.184,.008,h,0xffc987,q.shell,j===6?.652:.389);
       wall.light(j,3.14,.301,1.085,3.705,0xffc987,h)
    }
 }
}
// At long range glass is replaced by a second solid shell. Sample the
// same pendant positions into the sloping panels of that shell so it
// catches their scattered light. No image plane or extra skyline layer.
function greenhouse(q,distant,index){
 const hours=index===0?[17.61,20.74]:index===1?[17.4,20.117]:[18.07,21.23];
 const tint=[0xffd198,0xffc177,0xffdfa8][index];
 const lamps=index===0?[-4.3,-12.4,-19.2,-25.7]:index===1?[-6.7,-21.6]:[-3.1,-15.3,-26.1];
 for(let z of lamps){
    // The open packing room already has its own cable and pendants.
    if(index===0)continue;
    q.post(0,2.741,z,1.417,.021,shade,bronze,6);
    q.post(0,2.579,z,.188,.371,shade,bronze,12,.079);
    q.bulb(0,2.527,z,.531,.119,.248,hours,tint,q.shell,.818);
    q.light(0,2.439,z,5.47,5.88,tint,hours,true)
 }
 const slot=business(hours);
 for(let side of [-1,1]){
    for(let j=0;j<15;j++){
       const near=Math.min(...lamps.map(z=>abs(z+2*j+1)));
       const v=.034+.307*Math.exp(-near*near*.112);
       const panel=(pt,from,to,power)=>{
          const pts=[pt(from,.082),pt(to,.082),pt(to,1.918),pt(from,1.918)];
          distant.polygon(side>0?pts:pts.reverse(),linear(tint,v*power),60,slot)
       };
       const slope=(u,z)=>q.pt(side*u,4.258-.4*u,-2*j-z);
       const wall=(h,z)=>q.pt(4.042*side,h,-2*j-z);
       panel(slope,.105,1.37,.588);
       panel(slope,1.477,2.781,.454);
       panel(slope,2.878,3.932,.264);
       panel(wall,1.522,2.51,.772);
       panel(wall,.533,1.414,.468)
    }
 }
}
export function eveningFields(p){
 const set=building(p,frame(0,0),'Sunnybank evening','old',road+.033);
 const distant=new Draw('Sunnybank · light behind frosted glass');
 const q=part(set);
 const lamps=[[-903.55,-151.73],[-922.81,-158.886],[-938.88,-151.752],
    [-972.145,-151.839],[-994.671,-158.456],[-1018.318,-148.918],
    [-936.56,-181.214],[-935.831,-208.171],[-987.417,-181.343]];
 lamps.forEach(([x,z],i)=>waylight(q.sub(x,z,.261*i),i));
 barnLights(q.sub(...shed,PI,.021));
 for(let [i,{x,z,a}] of houses.entries())greenhouse(q.sub(x,z,a,yard-q.Y),distant,i);
 set.finish(990);
 const glow=p.add(distant,{role:'greenhouse lighting',layer:false,cast:false,hide:125,cut:1450});
 p.ticks.push(c=>{if(c.m<1040||c.m>1280)glow.visible=false})
}
