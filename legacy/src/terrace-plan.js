// East and west parterres at the old lock. Control points are distances
// from the north end of the Meridian bridge: outwards and towards the lake.
// The same outline is consumed by the park mesh, map, clearance checks and
// landscape contribution tests. The bridge's centre never becomes a lot.
import rows from './shore-gardens.json';
import {lakePier} from './waterfront-plan.js';
const {cos,sin,PI,min,max,sqrt,hypot}=Math;
export const strains={
 iris:  {base:0,petal:0xe5caff,tint:0xc388ee,foliage:[0x423766,0x715282,0x433667],autumn:true},
 orchid:{base:0,petal:0xfba8dc,tint:0xcab0ff,foliage:[0x973752,0x66384c,0x944a67],autumn:true},
 mist:  {base:0,petal:0x93efdd,tint:0xf0e8bb,foliage:[0x23594a,0x397576,0x295355],willow:true},
 ember: {base:1,petal:0xffad7f,tint:0xffda81,foliage:[0x924039,0x833341,0xa95538],autumn:true},
 russet:{base:2,petal:0xffca6e,tint:0xffbe78,foliage:[0xa66f39,0x906435,0xa55534],autumn:true}
};
export const shoreBeds=rows.map(r=>({...r,world:true,side:r.bank==='east'?1:-1}));
// From the tower the west bank should read as a dark windbreak.
// The east bench looks across a break in the crowns to the water.
// Each group occupies a bed, not the open route along either side.
// Columns: station on the curve, lateral offset, crown height, foliage.
export const lockOrchard=[
 [[.128,.12,13.86,'fir'],[.244,-.39,8.16,'reed'],[.29,.341,11.8,'fir'],
  [.55,-.36,16.48,'willow'],[.647,.39,11.52,'reed'],[.724,-.13,14.63,'willow'],[.876,.14,8.96,'fir']],
 [[.128,.18,8.51,'plum'],[.24,-.32,13.86,'plum'],[.302,.338,10.1,'flame'],
  [.613,.267,8.15,'flame'],[.718,-.25,14.34,'plum'],[.817,.18,12.62,'rose']],
 [[.499,.122,5.9,'reed']],
 [[.119,.1,12.51,'fir'],[.245,-.329,8.34,'reed'],[.69,.19,7.63,'willow'],[.782,-.231,10.73,'willow']],
 [[.088,-.14,4.16,'willow'],[.795,.218,5.16,'willow']],
 [[.23,-.314,9.747,'plum'],[.482,.318,12.16,'rose'],[.604,-.327,7.88,'flame']]
];
// Height is measured from the earth directly below the pin. The
// longest wings are in the middle of the bed, away from the footpath.
export const windPins=[
 [3,.367,-.207,.562,1.59],[3,.436,.327,.753,1.93],[3,.512,.257,.49,1.431],
 [4,.182,.27,.512,1.43],[4,.237,-.128,.791,1.823],
 [4,.279,.352,.4,1.541],[4,.316,-.359,.681,2.337],
 [4,.381,.276,1.217,2.78],[4,.439,.381,.778,1.834],
 [4,.494,-.257,.72,1.626],[4,.532,.332,.5,1.427],
 [4,.583,-.353,.613,2.063],[4,.622,.185,.826,2.41],
 [4,.684,.067,.471,1.842],[4,.726,.221,.363,1.397]
].map(([bed,t,v,scale,height],n)=>({bed,t,v,scale,height,n}));
export const lockFoliage={
 fir:0x1e4954,reed:0x34645f,willow:0x347561,plum:0x832f4c,flame:0xa44c4b,rose:0x974558
};
export const petalBeds=[
  {side:-1,points:[[5.59,7.07],[21.2,4.841],[42.77,4.053],[62.58,16.16]],width:4.226,height:1.918,trees:lockOrchard[0].length},
  {side:-1,points:[[8.79,15.721],[27.82,12.882],[47.123,24.992],[61.57,48.32]],width:5.193,height:2.673,trees:lockOrchard[1].length},
  {side:-1,points:[[40.728,15.081],[50.1,17.578],[60.161,24.654],[62.828,38.69]],width:2.928,height:.996,trees:lockOrchard[2].length},
  {side:1,points:[[5.944,6.907],[19.3,4.633],[41.137,4.953],[56.141,14.283]],width:4.19,height:2.069,trees:lockOrchard[3].length},
  {side:1,points:[[9.349,16.293],[31.144,13.459],[48.93,22.971],[61.112,49.508]],width:5.501,height:1.613,trees:lockOrchard[4].length},
  {side:1,points:[[45.153,17.281],[59.271,18.432],[66.734,25.423],[65.388,42.72]],width:3.72,height:1.627,trees:lockOrchard[5].length}
];
function point(b,t){
 const q=1-t;
 return [0,1].map(i=>b.points[0][i]*q*q*q+3*b.points[1][i]*q*q*t+3*b.points[2][i]*q*t*t+b.points[3][i]*t*t*t)
}
// s ranges from -1 on the city side to +1 on the lake side.
export function petal(b,t,s=0){
 const [d,v]=point(b,t),P=point(b,t+.001),X=P[0]-d,Z=P[1]-v;
 const w=b.width*(.019+.978*max(0,sin(PI*t))**.641);
 const u=s*w/hypot(X,Z);
 if(b.world)return [d-u*Z,v+u*X];
 return [lakePier.x+b.side*(d-u*Z),-627.73-v-u*X]
}
export const outline=(b,n=42)=>[
 ...Array.from({length:n+1},(_,j)=>petal(b,j/n,-1)),
 ...Array.from({length:n+1},(_,j)=>petal(b,1-j/n,1))
];
export function surface(b,t,s){
 const f=max(0,sin(PI*t));
 const p=1-s*s;
 return .231+.118*f+b.height*f**.7*p*(.701+.214*sin(5.42*t-.083)+.076*sin(14.36*t+3.11*s))
}

// North entrance from the station and its twin copper lines.
export const gardenGate=[-145.63,-875.72];
export const gardenTrail=[
 [-95.118,-875.764],[-101.552,-875.764],[-106.736,-871.832],[-127.708,-871.842],
 [-139.44,-871.842],[-145.821,-871.714],[-150.431,-870.906],
 [-152.822,-868.191],[-153.61,-866.337],[-156.001,-865.62],
 [-165.632,-863.822],[-172.113,-861.18],[-176.581,-854.687]
];
