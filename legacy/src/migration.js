// Migration · 40 measures in three. Camera and story beats belong to the
// screening, leaving the player's dish, clock, lift and seat untouched.
import {deckView} from './river-life-ride.js';
const bar=2.25;
// Focus pulls are set independently from the dolly distance. Keep the
// horizon clear on the wide shots and allow close lights to form discs.
const lenses={
 Carillon:[1.68,1.53,.006],Clockwork:[1.562,1.311,.0078],
 Sunny:[.9,.755,.0051],Breakfast:[.729,.8,.0062],Fran:[1.018,.995,.009],
 Homecoming:[1.736,1.617,.0081],'Field notes':[.877,.67,.009],
 Lark:[1.294,1.147,.0122],'Brass and silk':[6.52,5.42,.0057],
 Arun:[1.214,1.114,.0116],'The lens':[2.469,1.931,.0064],
 'The crossing':[19.64,17.46,.0038],'The smallest':[13.2,16,.0057]
};
const cuts=[];
let cursor=0;
function scene(name,bars,clock,move){
  cuts.push({name,begin:cursor*bar,span:bars*bar,clock,move});
  cursor+=bars;
}
function pair(u,v,k){
  const [x,y,z,a,b,fov]=u.map((s,i)=>s+(v[i]-s)*k);
  return {x,y,z,a,b,fov}
}
function aim([x,y,z],[X,Y,Z],fov){
  return [x,y,z,Math.atan2(x-X,z-Z),Math.atan2(Y-y,Math.hypot(x-X,z-Z)),fov];
}
function track(name,bars,clock,start,end,upright=false){
  scene(name,bars,clock,k=>({...pair(start,end,k),upright}));
}
function aboard(name,bars,clock,start,end){
  scene(name,bars,clock,(k,t)=>{
    const {x,y,z,a,b,fov}=pair(start,end,k);
    return {...deckView(t,x,z,a,b,y),fov};
  });
}
// 01 — The river, in brass
track('EPOCH',2,48,[-208.24,6.28,-409.23,3.23,.113,51],[-208.006,6.22,-407.63,3.135,.228,43]);
track('Carillon',1,52.5,aim([-211.033,6.38,-406.286],[-210.669,6.57,-404.59],65),aim([-210.835,6.28,-406.216],[-210.669,6.55,-404.59],62));
track('Clockwork',2,54.75,[-207.86,6.28,-406.62,3.228,-.244,46],[-208.06,6.115,-406.388,3.109,-.181,45]);
track('West quay',2,14,[-201.3,33.5,-226.55,2.282,-.033,40],[-204.3,34.8,-229.6,2.234,-.068,42],true);
// 08 — An address kept ten years
track('First shift',2,6,[5.921,1.652,105.711,-1.57,.046,54],[10.327,1.51,105.343,-1.565,-.013,57],true);
track('Sunny',1,24,[10.652,1.26,112.692,1.018,.074,61],[10.652,1.258,112.692,1.14,-.106,68]);
track('Breakfast',1,26.25,[10.652,1.262,112.692,2.068,-.417,66],[10.56,1.378,112.61,2.197,-.594,46]);
track('Fran',1,11.47,aim([11.618,1.42,109.398],[10.821,.79,109.24],29),aim([11.556,1.49,109.24],[10.821,.79,109.24],27));
track('Homecoming',2,13.72,[12.27,1.404,109.126,1.523,-.129,53],[12.086,1.332,109.393,1.452,-.092,51]);
// 15 — A field guide to the estuary
track('All aboard',2,14.24,[50.14,.97,-8.76,.582,-.245,58],[49.53,.84,-9.52,.467,-.214,54]);
aboard('Departure',2,24.11,[-1.453,2.629,1.126,3.12,-.165,58],[-1.463,2.574,-.849,3.823,-.067,41]);
aboard('Over her shoulder',1,38.56,[-1.328,2.642,-1.126,-.049,-.17,60],[-1.369,2.53,-1.677,-.221,-.156,53]);
aboard('Field notes',2,67,aim([-.764,2.823,-4.434],[-.903,2.04,-4.091],34),aim([-.846,2.683,-4.117],[-.905,2.036,-4.091],29));
track('Another reader',2,13.5,[31.89,68.18,102.37,-.447,.071,35],[32.68,68.446,101.293,-.311,.048,29]);
// 24 — The ascent
track('A glass river',2,7.4,[-158.96,33.08,-479.03,.207,.01,62],[-161.439,32.932,-490.33,.21,-.016,60]);
scene('62 floors',2,30,(k,t,s,model)=>{
  const u=.458+s/20.8;
  return {...model.scene.userData.observatory.rides[1].ride(u,true),
    upright:true,montage:{lift:{index:1,u,up:true}}};
});
track('Lark',2,42,aim([-173.628,244.044,-536.944],[-174.57,243.974,-537.89],33),aim([-173.829,244.057,-536.978],[-174.49,244.009,-537.948],32));
track('Brass and silk',2,46.5,[-174.865,244.17,-532.75,.692,.245,59],[-177.74,244.48,-532.61,.327,.361,46]);
track('Arun',1,51,aim([-186.12,244.024,-529.781],[-187.03,243.989,-530.699],35),aim([-186.018,244.069,-530.085],[-187.01,244.012,-530.804],33));
track('The lens',1,53.25,[-176.174,244.22,-529.733,2.744,-.256,59],[-176.12,244.22,-529.342,2.536,-.301,40]);
// 34 — The second one always follows
scene('Sightline',2,76.61,k=>({x:-176.523423,y:243.13863,z:-526.777477,
  a:-2.8147-.002*k,b:-.545+.005*k,fov:11.5-6.5*k,scope:true}));
aboard('The crossing',1,81.11,[-.653,2.767,-6.236,.189,-.033,34],[-.716,2.822,-6.221,.57,-.033,38]);
scene('The smallest',2,83.36,(k,t,s)=>{
  const sim=t-s*.432;
  const p=pair(aim([-26.1,.56,-114.3],[-35.24,-2.9,-124.4],36),aim([-17.1,-.17,-122.8],[-26.49,-3.5,-136.13],37),k);
  return {...p,sim};
});
track('Daybreak',2,87.86,[-179.4,244.22,-526.41,-2.78,-.448,55],[-180.213,244.28,-525.61,-2.806,-.307,64],true);
export const passages=cuts.map(({name,begin,span})=>({name,begin,span}));
export const length=cursor*bar;
export function migration(time,model){
  const t=(time%length+length)%length;
  const {begin,span,clock,move,name}=cuts.find(q=>t<q.begin+q.span);
  const s=t-begin,sim=clock+s,u=s/span;
  const k=u*(.49+.51*u*(3-2*u));
  const pose=move(k,sim,s,model);
  const plane=lenses[name];if(plane)pose.rack=[plane[0]+k*(plane[1]-plane[0]),plane[2]];
  if(t<5*bar)pose.montage={age:t};
  if(t>=9*bar&&t<11*bar)pose.montage={meal:0,served:t-9*bar-1.228};
  return {sim,...pose,film:true,reel:1};
}
