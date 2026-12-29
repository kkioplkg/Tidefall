// Original old key in the hand; a second, labelled casting stays in the tray.
// Coordinates for the drawer, the CAD aperture and the rephotographed cuff
// share Room 17's floor datum. No inventory, save data or civil time writes.
import {FORUM} from './observatory-layout.js';
export const homeX=-190.522,homeY=FORUM,homeZ=-550.412;
export const slide=.434,pivot=.42105,sill=.505,tilt=.172;
export const slip=.466+slide;
export function drawerAccess(p,op){
 if(op?.[0]!=='city'||op[2]!=='ledger')return 0;
 const x=p.x-homeX,z=p.z-homeZ-.422,d=Math.hypot(x,z);
 if(Math.abs(x)>1.118||z<0||d>2.21)return 0;
 if(x*Math.sin(p.a)+z*Math.cos(p.a)<.421*d)return d<1.94?3:0;
 // Space for the brass pull, player radius and shoes, even at the corner.
 return p.z-homeZ<slip+.414?2:1
}
export function quietHands(){
 return {extension:0,visible:false,press:0,dx:0,dy:0,dz:0,lamp:1,chain:0,pendulum:0}
}
