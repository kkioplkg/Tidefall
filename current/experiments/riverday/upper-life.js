import {frame} from './mesh.js';
import {meridian as M} from './layout.js';
import {bearings} from './upper-bearings.js';
import {galleryRays} from './upper-rays.js';
import {northTable} from './upper-table.js';
import {starDeck} from './upper-scope.js';

// The southern couches are five metres long. The old interaction point
// at each midpoint looked straight into one of the two structural piers.
// Give each end a view, keeping the same couch and collision footprint.
function windowSeats(p){
 for(const [x,toSouth,toSide] of [[-14.2,-.097,-1.466],[15.7,.105,1.413]]){
    const seat=p.sitting.find(s=>s.id==='salon.'+M.lounge+'.'+x);
    if(!seat)continue;
    const F=frame(seat.x,seat.z,seat.a-Math.PI);
    const end=(sign,yaw)=>{
       const [u,v]=F.at(sign*1.142,.185);
       return {x:u,z:v,a:yaw+Math.PI,b:.031,fov:48}
    };
    Object.assign(seat,end(-Math.sign(x),toSouth));
    p.sitting.push({...seat,...end(Math.sign(x),toSide),id:seat.id+'.end'})
 }
}

export function makeUpperLife(p){
 windowSeats(p);
 bearings(p);
 galleryRays(p);
 northTable(p);
 starDeck(p)
}
