// Metric contours shared by the cartographers and the casting workshop.
import {reeds,stalk} from './reed-plan.js';
import {lake,shore,isles} from './waterfront-plan.js';
import {shoreBeds,petalBeds,outline,gardenTrail} from './terrace-plan.js';
import {bankPoint} from './shore-rock.js';
const contour=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j));
const path=contour(lake.n,i=>shore(i,8.08));
const banks=isles.map((_,id)=>contour(64,i=>{
 const [x,,z]=bankPoint(id,i*Math.PI/32,.97);
 return [x,z]
}));
const beds=petalBeds.concat(shoreBeds).map(b=>outline(b,28));

export const reedBanks=reeds.map(q=>{
 const edge=(j,k)=>{const v=stalk(q,j/22,k);return [v.x,v.z]};
 return contour(22,i=>edge(i,-1)).concat(contour(20,i=>edge(21-i,1)))
});
export {banks,beds,path,gardenTrail,contour};
