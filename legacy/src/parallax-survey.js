// A footprint for the paper atlas and the cast bronze table. All corners
// are sampled from the site sections including the three steps of water.
import {bevel} from './north-plan.js';
import {runnel,levels,bower,bowerUnits,ribs,mirrorBay,siteCurve,station,glass,atGlass,axisLine,yardBeds} from './parallax-plan.js';
const beds=levels.map(([a,b,v,w,H,r])=>bevel((a+b)*.5,v,b-a,w,r,.764).map(p=>runnel.at(...p)));
const seats=bowerUnits.map((_,i)=>[[-1,1],[-1,0],[1,1]].map(([s,t])=>{
  const [u,y,v]=ribs(i,s,t);
  return [...bower.at(u,v),y]
}));
const canopy=[...seats.map(p=>p[0].slice(0,2)),...seats.map(p=>p[2].slice(0,2)).reverse()];
const plate=[station.x,station.z],front=[glass.x,glass.z],datumLine=[plate,axisLine(21.864)];
export const eastYard={beds,seats,canopy,mirrorBay,plate,front,datumLine,siteCurve,yardBeds,
    heel:atGlass(-7.42,0),vane:atGlass(-2.48,0),balance:atGlass(4.067,0),axis:glass.axis};
export function yardInset({land,road,dot,meter,k}){
   land(canopy,'#31726b','#f4ce99',.84);
   for(const [i,bar] of seats.entries()){
      if(i%2===1)road(bar,'#f2bf85',.44,.714)
   }
   for(const b of beds)land(b,'#4f9eaa','#a2efe1',.694);
   for(const q of yardBeds)dot(...meter(q),Math.max(.71,1.851*k),'#4b8464');
   road(siteCurve,'#ffc674',.53,.981);
   road(datumLine,'#c7efe4',.36,.683);
   land(mirrorBay,'#916752','#ffcb88',1.013);
   dot(...meter(front),Math.max(1.22,1.808*k),'#143140','#aedbd6',.86);
   dot(...meter(plate),Math.max(1.628,k*1.636),'#6f4d3e','#ffe4a6',.886)
}
