// Elevation bands for low free flight. The same address may have open
// river, a vaulted ceiling and a walkable bridge, in that order.
import {banks,link,originWidth,road,span} from '../layout.js';
import {bankHeight,landing,onDeck} from '../reserve.js';
import {strandY} from '../strand.js';
import {access} from '../slipway.js';
import {bankFloor} from '../bank-plan.js';
import {cutwaters,vaultClearance} from '../bridge-profile.js';
const {min,max,abs}=Math;
const xmin=min(link.x,link.X)-19,xmax=max(link.x,link.X)+19;
const zmin=min(link.z,link.Z)-19,zmax=max(link.z,link.Z)+19;
export const skim=2.83;
const eye=1.91;

// Positive is the floor over the crown, negative is the underside of the
// open waterway. A blocked step is never accepted as a vertical shortcut.
const blocked=Infinity;
export function arch(x,z,y){
 if(y>12||x<xmin||x>xmax||z<zmin||z>zmax)return 0;
 const [s,r]=link.uv(x,z),t=abs(r);
 if(s< -3||s>link.len+3||t>link.half+4.484)return 0;
 let pier=false;
 if(t>link.half+.482){
    for(let i=0;i<cutwaters.length;i++){
       const main=i===2||i===3;
       const edge=link.half+(i===0||i===5?2.499:.577);
       const rad=main?2.573:1.852;
       if(abs(s-cutwaters[i])<rad+.141&&abs(t-edge)<rad+.194){pier=true;break}
    }
    if(!pier)return 0
 }
 const floor=link.level(s)+eye;
 if(y>=floor-.478)return floor;
 if(pier)return blocked;
 const high=vaultClearance(s);
 return high>=skim&&y<=high?-high:blocked
}

// The city floor is level except for the lake, low quay and constructed
// landings. Approach vertical embankments gently instead of snapping up
// the full height of the wall. Do not use the street slab below an arch.
export function cityGrade(g,x,z){
 if(z< -1827||z>374||abs(x)>span)return g.groundAt(x,z)??0;
 const deck=access(x,z);
 if(deck)return deck[1];
 if(onDeck(x,z))return landing.y;
 const quay=bankFloor(x,z,.04);
 if(quay)return quay[1];
 const [w,e]=banks(z);
 if(x>w&&x<e){
    const bridge=max(-z,z-originWidth,0);
    return max(0,road-.57*bridge,road-.57*(e-x),strandY(-z,0)-.57*(x-w))
 }
 if(x<=w&&x>w-12.39)return strandY(-z,w-x);
 if(x< -210&&x> -772&&z<36&&z> -467)return bankHeight(x,z);
 return road
}
export function flightBand(g,x,z,y,roof){
 const coast=g.cape?.clearance?.(x,z)??0;
 const base=max(skim,cityGrade(g,x,z)+eye,coast+2.46,roof);
 const h=arch(x,z,min(12,y));
 if(h<0)return [skim,-h];
 if(h===blocked){
    // A camera recovered directly inside masonry can escape upwards.
    const [s]=link.uv(x,z);
    return [max(base,link.level(s)+eye),2290]
 }
 return [max(base,h),2290]
}
