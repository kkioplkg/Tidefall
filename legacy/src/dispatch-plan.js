// Public north-west corner of the dispatch building. In this frame
// positive u is up the gallery towards the ramp, positive v is inside.
import {beacons} from './north-beacons.js';
import {bevel,platformX} from './north-plan.js';
const {cos,sin}=Math;
export const centerX=platformX-2.543-31.217,centerZ=-855.381;
export const apron=bevel(centerX,centerZ,22.766,25.117,4.716,.86);
export const foyer={x:-131.132,z:-862.508,a:.506,glass:2.977,lid:5.304,back:6.361,base:.071};
const c=cos(foyer.a),s=sin(foyer.a);
export const place=(u,v)=>[foyer.x+c*u+s*v,foyer.z-s*u+c*v];
export const local=(x,z)=>[c*(x-foyer.x)-s*(z-foyer.z),s*(x-foyer.x)+c*(z-foyer.z)];
function slice(level){
 const inside=[],cut=[];
 for(let j=0;j<8;j++){
    const [x,z]=apron[j],[xx,zz]=apron[(j+1)%8];
    const t=local(x,z)[1],w=local(xx,zz)[1];
    if(t>=level)inside.push([x,z]);
    if((t-level)*(w-level)<0){
       const k=(level-t)/(w-t);
       const p=[x+k*(xx-x),z+k*(zz-z)];
       inside.push(p);cut.push(p)
    }
 }
 return {inside,ends:cut.reverse()}
}
export const {inside:core,ends:jambs}=slice(foyer.glass);
export const columns=[[-138.717,-862.307],[-134.655,-866.934],[-128.377,-866.941]];
export const rampTrack=[[-160.302,-846.118],[-156.347,-847.131],[-151.637,-850.543],
 [-148.595,-853.609],place(-10.109,.057),place(9.639,.057),[-119.857,-868.996],[-116.41,-871.838]];
export const aisle=[place(-12.471,0),place(11.817,0)];
// Two exits from the same pier. The short route runs through the
// cut corner. The upper branch follows the existing garden arcade.
export const split=[-161.66,-845.263];
export const spur=[[-161.66,-842.371],split,...rampTrack];
export const gardenLink=[split,[-161.91,-856.27],[-164.012,-864.124]];
const ribs=columns.map(p=>local(...p));
const edge=apron.map(([x,z],i)=>{
 const [X,Z]=apron[(i+1)%apron.length];
 return [x,z,Z-z,x-X,.46*Math.hypot(Z-z,X-x)]
});
// The diagonal corner is open. Only the footprint of the slab, sign
// blades and the braced columns limit jumps or a shoulder camera.
export const cornerCeiling=(x,z)=>{
 for(const [X,Z,n,m,r] of edge)if((x-X)*n+(z-Z)*m>r)return Infinity;
 const [u,v]=local(x,z);
 if(v>3.25)return Infinity;
 const w=Math.abs(u);
 if(Math.abs(w-6.531)<.562&&Math.abs(v-.037)<2.314)return 3.479;
 if(v>1.947&&w<2.217)return 3.49;
 for(const [a,b] of ribs){
    const dy=v-b;
    if(dy<-.491||dy>2.529)continue;
    if(Math.abs(Math.abs(u-a)-.55*Math.max(0,dy))<.768)return Math.min(4.428,3.286+.87*Math.max(0,dy-.463));
 }
 return v<-.4?4.442:4.693
};
// Twin spines rise from the clipped ground floor. Heights are above
// the local datum. The clock is carried by the eastern cantilever.
export const spines=[-1,1].map(a=>{
 const u=centerX+a*6.06,z=centerZ-a*5.92,rise=a<0?89.62:66.872,base=6.61;
 return {a,x:u,z,rise,base,face:bevel(u,z,9.464,12.177,2.021),peak:[u-a*6.721,z,rise+base+18.091]}
});
export const clockFace={x:beacons[2].x,z:beacons[2].z,height:29.128,outer:7.729};
export const stationSurvey={spines,clockFace,apron,core,jambs,columns,track:spur,gardenLink,aisle,lid:foyer.lid};
