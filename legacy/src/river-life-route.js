import * as T from 'three';

// The historic packet clears the two landing platforms by making both
// approaches on the west side of Lunar. The bend behind the shed keeps the
// boat out of the main vista while the city wakes up.
export const period=204,sea=-4;
export const berth={
  x:45.665,z:-16.28,entryX:47.635,doorZ:-1.97,floor:-2.78,
  wait:13.9,arrival:17.5,ready:18.6,close:24.5,departure:25.5
};
const line=new T.CatmullRomCurve3([
  [78,-96],[74,-78],[74,-57],[70,-34],[55,-21],[18,-18],[-21,-19],
  [-58,-31],[-70,-52],[-64,-89],[-44,-138],[-36,-187],[-22,-226],
  [3,-242],[29,-232],[38,-201],[31,-163],[19,-103],[10,-61],
  [22,-38],[56,-28],[77,-40],[83,-74],[94,-92],[91,-106],[84,-107]
].map(([x,z])=>new T.Vector3(x,sea,z)),true);
line.arcLengthDivisions=8400;
export const cruisingSpeed=line.getLength()/period;
export const cycle=t=>t-Math.floor(t/period)*period;

const {sin,cos,sqrt,exp,atan2,PI}=Math;
const smooth=(v,l,h)=>T.MathUtils.smoothstep(v,l,h);
const rejoin=32.4;
const at=t=>line.getPointAt(t/period);
const dock=[berth.x,berth.z];
const curve=points=>{
  const c=new T.CatmullRomCurve3(points.map(p=>p.isVector3?p:new T.Vector3(p[0],sea,p[1])));
  c.arcLengthDivisions=1200;return c;
};
const inbound=curve([at(0),at(.57),[74,-78],[74,-57],[71.9,-35.6],
  [68.4,-25.62],[64,-20.17],[59.41,-17.262],[55.9,-16.35],[53,-16.28],
  [50,-16.28],dock]);
const outbound=curve([dock,[40.15,-16.28],[36,-16.28],[26.87,-17.43],
  [18,-18],at(31.5),at(rejoin)]);
const first=inbound.getLength(),second=outbound.getLength();
const length=first+second+(period-rejoin)*cruisingSpeed;
// Integrate the acceleration and braking ramps analytically. Transit time
// through the historic vista and the eastern telescope stays unchanged.
function leg(duration,distance,v0,v1,up,down){
  const top=(distance-.5*(up*v0+down*v1))/(duration-.5*(up+down));
  function integral(t,a){
    if(t<=0)return 0;
    if(t>=a)return t-.5*a;
    const s=t/a;return a*s*s*s*(1-.5*s);
  }
  return {
    position:t=>v0*t+(top-v0)*integral(t,up)+(v1-top)*integral(t-duration+down,down),
    speed:t=>v0+(top-v0)*smooth(t,0,up)+(v1-top)*smooth(t,duration-down,duration)
  };
}
const arrive=leg(berth.arrival,first,cruisingSpeed,0,1.74,4.11);
const depart=leg(rejoin-berth.departure,second,0,cruisingSpeed,2.589,1.759);
export function ferrySpeed(t){
  const a=cycle(t);
  return a<berth.arrival?arrive.speed(a):a<berth.departure?0:
    a<rejoin?depart.speed(a-berth.departure):cruisingSpeed;
}
export function sailing(t,out,offset=0){
  const a=cycle(t);
  let d=offset+(a<berth.arrival?arrive.position(a):a<berth.departure?first:
    a<rejoin?first+depart.position(a-berth.departure):first+second+(a-rejoin)*cruisingSpeed);
  d-=Math.floor(d/length)*length;
  if(d<first)return inbound.getPointAt(d/first,out);
  if(d<first+second)return outbound.getPointAt((d-first)/second,out);
  return line.getPointAt((rejoin+(d-first-second)/cruisingSpeed)/period,out);
}
const fore=new T.Vector3(),aft=new T.Vector3(),ship=new T.Vector3();
export function packetPose(t,p={}){
  const phase=cycle(t)*2*PI/period;
  sailing(t,ship);sailing(t,aft,-4.374);sailing(t,fore,4.374);
  const bend=(ship.x-aft.x)*(fore.z-ship.z)-(ship.z-aft.z)*(fore.x-ship.x);
  const free=.23+.77*smooth(ferrySpeed(t),0,3.93);
  p.x=ship.x;p.z=ship.z;
  p.y=sea+free*(.054*sin(phase*39)+.014*cos(phase*72));
  p.yaw=atan2(fore.x-aft.x,fore.z-aft.z);
  p.pitch=.013*free*cos(phase*51);
  p.roll=free*(.012*sin(phase*56)+.0034*bend);
  return p;
}
export function mooring(t){
  const phase=cycle(t);
  return {phase,speed:ferrySpeed(t),ready:phase>=berth.ready&&phase<=berth.close,
    open:smooth(phase,berth.arrival,18.19)*(1-smooth(phase,24.93,berth.departure)),
    span:smooth(phase,17.947,berth.ready)*(1-smooth(phase,berth.close,25.049))};
}
export const school=[1,.83,.64];

// Times are marked at the crest. Member offsets are longitudinal time
// lags, perpendicular distances, and apex heights. The juvenile
// stays just below the surface on the main crossing.
export const crossings=[
  {time:32.4,x:-15,z:-72,yaw:1.06,speed:8.81,turn:.062,
    start:8.2,end:5.1,members:[[0,0,5.15],[1.46,8.73,3.63],[2.21,-6.36,0]]},
  {time:82.4,x:-37,z:-134,yaw:2.42,speed:8.97,turn:-.052,
    start:5.8,end:9.42,members:[[0,0,4.51],[1.22,6.17,0],[1.8,-6.78,2.78]]},
  {time:141.15,x:-48,z:-84,yaw:-.91,speed:8.44,turn:.052,
    start:7.85,end:3.36,members:[[0,0,4.96],[1.46,-8.7,2.66],[2.28,5.38,0]]},
  {time:177,x:-16,z:-195,yaw:-1.77,speed:7.79,turn:.11,
    start:5.64,end:5.12,members:[[0,0,0],[1.39,7.15,0],[2.11,-7.6,0]]}
];
export function nextCrossing(t){
  const phase=cycle(t);
  for(const c of crossings){
    if(phase>=c.time-c.start&&phase<c.time+c.end+7)return c;
  }
}
export const hang=peak=>sqrt(2*peak/9.81);
export function traverse(c,i,time,out){
  const [lag,port,peak]=c.members[i];
  const dt=time-(c.time+lag);
  const curve=c.turn;
  const yaw=c.yaw+curve*dt;
  const heading=yaw+.043*sin(dt*1.19+i*2.81);
  const range=2*c.speed*sin(.5*curve*dt)/curve;
  const flanking=port+.48*sin(.91*dt+i*2.81);
  const x=c.x+range*sin(.5*(yaw+c.yaw))+flanking*cos(yaw);
  const z=c.z+range*cos(.5*(yaw+c.yaw))-flanking*sin(yaw);
  const span=hang(peak),depart=Math.abs(dt)-span;
  const size=school[i];
  const depth=(2.13+.4*sin(1.65*dt+i)+.41*cos(.521*dt-i))*size;
  const breakwater=peak>0&&depart<.98;
  // Beyond the free arc, match the vertical velocity to the water entry.
  // At depth, drag takes over and the shoal settles into a slow undulation.
  const lift=peak===0?-depth:
    depart<=0?peak-4.905*dt*dt:
    -depth*(1-exp(-9.81*span*depart/depth));
  const vanish=smooth(-dt,c.start-2.4,c.start)+smooth(dt,c.end-1.91,c.end);
  out.x=x;out.z=z;out.y=sea+lift-vanish*7.5;
  out.yaw=heading;out.age=dt;out.gliding=breakwater?1-smooth(depart,-.49,.35):0;
  out.roll=.092*sin(dt*1.52+i*1.7)+(.094+.157*out.gliding)*Math.sign(curve);
  out.opacity=1-vanish;
  return out;
}
