// u grows along a shop front. Positive v faces the lake and the railway.
// Elevations are measured from the original plinth. Keep both stair wells
// at their surveyed locations when the far wing is rebuilt.
import {bevel,homeLayout,roofAddress,datum} from './north-plan.js';
import graft from './graft-spec.json';
export {graft};
const {cos,sin}=Math;
export function graftCorner(wing,open){
 const [u,y]=graft.hip,[x,h]=wing>0?graft.postR:graft.postL;
 const t=wing>0?graft.roofRise*open:0;
 return [u+cos(t)*(x-u)-sin(t)*(h-y),y+sin(t)*(x-u)+cos(t)*(h-y)]
}
export const seedBay={floor:4.782,soffit:10.398,ridge:10.729,glazing:12.102,back:8.098};
export function graftRoof(house){
 const [u,y,z]=graft.seat,n=graft.bay[0],s=graft.bay.at(-1);
 const axes=[graft.postL,graft.hip,graft.postR];
 const members=axes.map(([x,h])=>({line:[house.position(u+x,z+n),house.position(u+x,z+s)],rise:y+h}));
 const [X,H]=graftCorner(1,1);
 return {members,open:[house.position(u+X,z+n),house.position(u+X,z+s)],height:y+H}
}

export const supper={
  height:4.839,front:13.199,wall:8.428,soffit:9.724,
  window:[[-10.228,8.413],[10.228,8.413],[10.228,11.543],[8.644,13.616],[-8.644,13.616],[-10.228,11.543]],
  chimney:[-5.796,-11.433,10.601,32.754],shoulder:[-12.761,-5.834,10.583,26.331],
  flues:[[4.614,-4.462,42.941,46.416],[8.42,-3.78,42.941,45.245]],
  seats:[[-2.72,-1.565,0,3],[5.90,-.745,-Math.PI*.5,6]]
};

// Local canopy sizes and ridge outline are also used by the model room.
// The middle row is the change of pitch. Both flues sit within the ridge.
export function hoodLegs(L){
 return [-1,1].flatMap(s=>[-1,1].map(e=>[.42*L+s*5.226,-3.868+e*4.182,s,e]))
}
export function hoodLevels(L){
 const x=.42*L;
 return [[14.44,15.261,2.747,39.107,-3.823],[14.44,15.261,2.747,39.46,-3.823],
  [11.88,12.737,2.151,39.83,-3.933],[7.913,5.799,1.171,41.84,-4.173],
  [7.941,5.831,1.161,42.067,-4.173],[7.941,5.831,1.161,42.884,-4.173]]
 .map(([w,d,r,y,z])=>({corners:bevel(x,z,w,d,r,.901),y}))
}

// The fluted end of the range sits above three progressively narrower
// floors. The terrace at the other end stops two storeys lower.
export function supperSteps(L,D){
 const u=-.44*L,v=.42*L;
 const row=(x,z,w,d,y,h,c)=>({x,z,w,d,y,h,c,outline:bevel(x,z,w,d,2,.88)});
 return [
   row(u,-1.693,L*.918,D*.811,10.7,16.823,0x425564),
   row(u,-4.524,L*.829,12.32,16.976,22.476,0x43666a),
   row(v,-1.408,L*.982,D*.798,10.7,18.052,0x345058),
   row(v,-2.571,L*.872,16.201,18.133,24.951,0x395865),
   row(v,-3.881,L*.805,13.194,25.098,33.147,0x346161)
 ]
}

// No. 42 hangs three drying sheets on a lifted frame. The high end
// faces the old slipway. All six panels have a fixed hem at each rail.
export const foldStoreys=[
 {u:7.223,v:-.61,w:13.819,d:24.42,r:1.911,base:10.59,head:14.339},
 {u:7.214,v:-5.443,w:13.316,d:14.488,r:1.37,base:14.33,head:20.591}
];
export const foldPoles=[.931,5.083,9.235,13.387];
export const foldBents=[
 {v:-10.917,base:20.673,heads:[32.53,30.778,34.182,37.661]},
 {v:.238,base:20.673,heads:[30.577,31.136,29.892,29.174]},
 {v:9.748,base:14.403,heads:[19.293,23.486,24.187,30.515]}
];
export const foldColumn=(i,j)=>[foldPoles[i],foldBents[j].heads[i],foldBents[j].v];
export function foldPoint(i,j,u,t){
  const a=foldBents[j],b=foldBents[j+1];
  const ray=({heads})=>heads[i]*(1-u)+heads[i+1]*u;
  const lift=Math.sin(Math.PI*t);
  const drape=(i===1?1.024:1.364)*(j===1?1.11:1);
  const crease=.172*Math.sin(6*Math.PI*u+.42*t)*lift;
  return [foldPoles[i]+(foldPoles[i+1]-foldPoles[i])*u,ray(a)*(1-t)+ray(b)*t-lift*drape+crease,a.v+(b.v-a.v)*t]
}
export const foldTubs=[[4.071,-6.25,1.544,2.166],[10.027,-5.03,2.118,3.669]];

// One face is set diagonally on the corner, visible from the copper
// groves and through the gap below the sheets on no. 42.
export const pendulum={u:-10.651,v:2.557,y:28.592,yaw:-.819};
export function clockCorner({u,v,yaw}=pendulum){
 return (p,z)=>[u+p*cos(yaw)+z*sin(yaw),v-p*sin(yaw)+z*cos(yaw)]
}
export function regulatorSteps(L,D){
 const V=-D*.219,W=2*L-1.913;
 const row=(u,v,w,d,y,head,r)=>({u,v,w,d,y,head,outline:bevel(u,v,w,d,r,.88)});
 const steps=[row(0,6.353,W,9.254,10.683,14.523,1.02),
  row(-.472*L,V,.906*L,16.466,10.678,24.21,1.717),
  row(.472*L,V,.906*L,14.893,10.678,18.49,1.717)];
 const saw={u:.03,w:W-.876,a:2.213,b:11.413,h:14.798};
 return {steps,saw};
}
export function gables({u,w,a,b,h}){
 const step=w*.25;
 return [0,1,2,3].map(j=>{
    const x=u-w*.5+step*j;
    return {x,step,u:x+step*.756,a,b,h,peak:h+3.846+(j===0?.714:j===1?.349:0)}
 })
}

// This corner rises out of the lower sawtooth roofs, above their opaque
// gables. The projecting head sits on a pair of masonry pilasters.
export const clockShelf=[[-14.113,-2.093],[-7.814,-2.093],[-6.394,.481],[-6.394,4.774],[-7.858,6.077],[-10.568,6.077],[-14.113,.986]];
export const clockPlinth=24.417;
export function shopTime(time,first){
 const elapsed=4*3600+53*60+time-first;
 const hour=-2*Math.PI*((elapsed/43200)%1),minute=-2*Math.PI*((elapsed/3600)%1);
 const run=Math.max(0,Math.min(1,(time-Math.floor(time))*3-1));
 return {hour,minute,balance:.51*Math.cos(Math.PI*time),escape:-(Math.floor(time)%12+run*run*(3-2*run))*Math.PI/6}
}

// Street, relief and chart all use the roof height fixed by each
// household. Moving a book on the shelf cannot raise an extra storey.
export function terraceWing(b,side){
 const {depth,L}=homeLayout(b),annex=roofAddress(b);
 const shift=b.id===72?1:0;
 const u=side*L*.418,v=side*.417-1.094;
 const w=annex.W,d=annex.D;
 const head=annex.y-datum-.352+(side>0?3.334*(1-shift):0);
 return {u,v,w,d,head,outline:bevel(u,v,w,d,2.226,1)}
}
