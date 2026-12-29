// TWO BANKS / 36 bars of Night Window. Shot times are in seconds, poses in
// metres with vertical field of view. No recording of the player's transform.
import {trainTime} from './vehicles-train.js';
const {PI,sin,cos}=Math;
const mix=(a,b,k)=>a+(b-a)*k;
const ease=x=>x*x*(3-2*x);
function camera(u,v,k,upright=false){
  const [x,y,z,a,b,fov]=u.map((s,i)=>mix(s,v[i],k));
  return {x,y,z,a,b,fov,upright};
}
function flight(vessel,mode='out',yaw=0){
  const {x,y,z,a,b,roll}=vessel;
  vessel.mode=mode;
  if(mode==='in'){
    const dx=-1.26*sin(roll),dy=1.26*cos(roll),dz=dy*sin(b)+.1*cos(b);
    return {vessel,x:x+dx*cos(a)+dz*sin(a),y:y+dy*cos(b)-.1*sin(b),z:z+dz*cos(a)-dx*sin(a),
      a:a+yaw,b:b*.47-.026,roll:roll*.6,fov:59,shift:-.081};
  }
  const d=9.65,az=a+yaw,r=d*cos(.197);
  return {vessel,x:x+sin(az)*r,y:y+1.05+d*sin(.197),z:z+cos(az)*r,
    a:az,b:0,roll:0,fov:50.5,shift:-.255};
}
const shots=[];
let end=0;
function shot(name,span,move){shots.push({name,begin:end,span,move});end+=span}
function track(name,span,a,b,vertical=false,clock=null){
  shot(name,span,(k,t,s)=>({...camera(a,b,k,vertical),sim:clock==null?t:clock+s}));
}
const home=[0,1.8,2.6,0,.165,57];
shot('Embankment',5,(k,t,s,u)=>camera(home,[.82,2.38,1.75,.044,.204,53],ease(u),true));
track('Orrery',2.5,[-89,1.71,-29,.089,.185,60],[-89.64,2.38,-39,.176,.194,57],true);
track('Lunar',2.5,[96,7.84,-17.4,.053,.1,63],[96,7.78,-28,.244,.119,64],true);
track('Afterglow',5,[.35,1.51,3.9,3.188,.237,56],[-.23,1.73,13.02,3.14,.129,61],true);
track('The second cup',2.5,[11.23,1.412,9.18,3.656,-.111,46],[11.775,1.492,9.465,3.283,-.117,50],false,4);
track('Two friends',2.5,[10.26,1.33,2.035,-2.399,-.121,44],[11.27,1.31,1.91,-2.744,-.143,44],false,1.4);
track('MOTH',5,[-6.28,1.7,20.17,1.572,.047,59],[-13.4,1.54,20.17,1.571,.024,61]);
track('Downbeat',2.5,[-18.79,1.49,19.113,2.63,-.17,38],[-18.516,1.57,19.28,2.348,-.241,40]);
track('Luz',2.5,[-18.894,1.671,19.078,2.494,.016,38],[-19.025,1.73,19.135,2.586,-.017,33]);
track('Loop arrival',5,[88.3,14.19,60.25,2.001,-.059,56],[89.61,14.25,61.084,2.733,-.036,56],false,20.55);
shot('Third car',2.5,(k,t,s)=>{
  const sim=14.48+s,p=camera([-3.79,14.452,64.1,-1.529,-.116,64],[-1.42,14.385,64.34,-1.103,-.082,62],k);
  p.x+=trainTime(sim).x;return {...p,sim}
});
shot('The window',2.5,(k,t,s)=>{
  const sim=16.98+s,p=camera([.714,14.131,65.2,-.139,.066,61],[.839,14.145,64.83,.194,.079,57],k);
  p.x+=trainTime(sim).x;return {...p,sim}
});
track('Nadir',5,[.47,1.76,96,3.169,.491,68],[.14,1.92,103,3.144,.213,63],true);
// The pilot yaws through a half turn while climbing. Let the tracking
// camera cut to the other side of the vessel instead of cutting its motion.
shot('Clearance',5,(k,t,s,u)=>{
  const r=ease(Math.max(0,(u-.328)/.672));
  const ship={x:0,y:.55+60.45*ease(u),z:120,a:PI*(1-r),b:0,roll:-.061*sin(r*PI),speed:0};
  const view=flight(ship,'out',r*PI);
  view.fov+=9*r;
  view.b=-.072*r;view.shift+=.075*r;
  return view
});
shot('Kestrel',5,(k,t,s,u)=>{
  const speed=38.4*u*(2-u),yaw=.089*sin(PI*u);
  return flight({x:0,y:61-8*ease(u),z:120-64*u*u*(3-u),a:0,b:-.042*ease(u),roll:0,speed},'out',yaw)
});
const heading=Math.atan2(88,399);
shot('Across',5,(k,t,s,u)=>flight({x:-88*(.021+.493*u),y:53-11*ease(u),z:-8-399*(.021+.493*u),a:heading,b:-.035,roll:.016*cos(u*PI),speed:40},'in',.086*sin(PI*u)));
shot('Meridian',5,(k,t,s,u)=>flight({x:-88*(.514+.484*u),y:42-6*ease(u),z:-8-399*(.514+.484*u),a:heading,b:-.033,roll:0,speed:39},'out',.098*(1-k)));
track('Downtown',5,[-151.82,6.34,-399,.046,.441,71],[-151.04,6.42,-412,-.016,.184,64],true);
track('New neighbours',2.5,[-179.26,5.95,-424.38,-.755,-.152,46],[-178.61,5.846,-424.03,-.517,-.11,46],false,2);
track('HALO',2.5,[-123.19,15.45,-404.98,1.887,-.07,65],[-126.11,15.4,-404.842,1.927,-.11,58]);
track('Glass walk',2.5,[-118.888,15.355,-413.6,.046,.015,64],[-118.823,15.329,-425.97,.083,-.03,60],false,11.2);
track('Lumen',2.5,[-127.18,15.45,-433.714,.88,-.144,56],[-129.42,15.074,-433.33,.459,-.157,48]);
track('Gold',5,[-81,114,-309,.448,.461,53],[-121,142,-290,.267,.415,52],true);
shot('Return',5,(k,t,s,u)=>camera([2.95,2.601,1.37,.189,.185,64],home,ease(u),true));
export const duration=end,cuts=shots.map(({name,span,begin})=>({name,span,begin}));
// Distances in metres. The first pull lands on the cup and the second
// crosses the aisle just as our nearest passenger leaves the frame.
// The opening, the last shot and the city vistas keep infinite depth.
function lens(name,k,u){
  const rack=(a,b)=>ease(Math.max(0,Math.min(1,(u-a)/(b-a))));
  switch(name){
   case 'The second cup':return [mix(2.48-.24*k,1.58-.40*k-.065*Math.sin(k*PI),rack(.19,.77)),.0064];
   case 'Two friends':return [mix(2.64,2.11,k),.0048];
   case 'Downbeat':return [mix(1.072,1.142,k),.0064];
   case 'Luz':return [mix(1.181,1.133,k),.0086];
   case 'Third car':return [mix(2.54-2.15*k,6.46-2.33*k,rack(.24,.67)),.0032];
   case 'The window':return [mix(2.44,24,rack(.24,.55)),.0017];
   case 'New neighbours':return [mix(2.89,2.834,k),.0051];
   case 'Lumen':return [mix(4.49,3.25,k),.0038];
  }
}
export function movie(time){
  const t=((time%duration)+duration)%duration;
  const {name,begin,span,move}=shots.find(q=>t<q.begin+q.span);
  const s=t-begin,u=s/span;
  const k=.68*u+.32*ease(u);
  return {...move(k,t,s,u),film:true,rack:lens(name,k,u)};
}
