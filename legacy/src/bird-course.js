// Tidefall's long-tailed lake birds. A moving pair cross the lake twice
// per cycle. Others paddle between little shelves in the shallows.
// Pure motion samples also drive the ripple field and the offline checks.
import {datum} from './north-plan.js';
const {sin,cos,min,max,abs,PI,hypot,atan2,pow}=Math;
const tau=PI*2,smooth=t=>t<0?0:t>1?1:t*t*(3-2*t);
export const flocks=[
 // Pond centre, elliptical patrol, period, rotation, size, plumage
 [-181.8,-690.71,5.28,3.27,39.324,.21,1.162,0],
 [-181.8,-690.71,4.35,2.47,39.324,.493,.942,1],
 [-186.1,-701.4,7.93,4.02,52.763,4.8,1.071,2],
 [-176.45,-837.96,4.999,2.684,34.727,1.81,1.124,1],
 [-176.45,-837.96,4.024,2.31,34.727,1.33,.942,0],
 [-186.541,-829.637,4.55,5.11,52.741,2.73,1.064,2],
 [-223.646,-720.8,3.65,8.09,57.81,.421,1.078,0],
 ...[1,2,3,4].map(k=>[-223.646,-720.8,3.65,8.09,57.81,.221-k*.207,.432+.047*sin(k),3]),
 [-217.906,-754.43,4.152,6.295,41.214,1.644,.954,1],
 [-213.864,-784.41,2.145,3.053,32.872,1.132,.946,2],
 [-136.445,-740.26,5.12,7.006,63.27,.26,1.115,1],
 [-136.445,-740.26,4.45,6.713,63.27,.611,1.087,0],
 [-148.778,-777.01,6.555,11.319,61.71,.878,1.035,2],
 // Two seasonal visitors, keeping a staggered formation over the lake.
 [0,0,0,0,0,0,1.253,4],[0,0,0,0,0,0,1.061,4]
];
function foot(i,t){
 const [x,z,rx,rz,period,start,size,hue]=flocks[i];
 if(!period){
    const j=i-flocks.length+2;
    const t0=t-j*.45,q=t0*tau/82;
    const e=t0-82*Math.floor(t0/82);
    const a=smooth((e-17)/22),b=smooth((e-57)/22),f=a-b;
    const h=sin(PI*f),flight=smooth((h-.034)/.173);
    return {x:-196.3+4.17*cos(3*q-.937)+9.52*sin(PI*f)+2.16*j,
            z:-758.03+65.87*cos(PI*f)+2.137*sin(3*q-.937)+1.86*j,
            y:datum+14.32*h*flight+flight*(1.72*sin(7*q+j)+1.99),
            flight,hue,size}
 }
 const u=tau*t/period+start,w=u+.15*sin(2*u-.32);
 return {x:x+rx*cos(w),z:z+rz*sin(w),y:datum,flight:0,hue,size}
}
export function swim(i,t,startle=0){
 const p=foot(i,t),a=foot(i,t-.082),b=foot(i,t+.082);
 const x=b.x-a.x,z=b.z-a.z;
 const yaw=atan2(x,z),speed=hypot(x,z)/.164;
 const climbing=atan2(b.y-a.y,max(.002,speed*.164));
 const s=i*3.317+t,f=p.flight;
 const onWater=p.y-datum<.231;
 const underwater=(i===2||i===5||i===11||i===12||i===15);
 const period=20.72+2.87*sin(i*7.704),e=s-period*Math.floor(s/period);
 const dive=underwater?(smooth((e-4.17)/1.12)-smooth((e-8.728)/1.18)):0;
 const dip=.712*pow(.5+.5*sin(s*1.176+.87*cos(s*.642)),12)*(1-startle);
 const diveTilt=underwater?(smooth((e-3.71)/.951)-smooth((e-4.71)/.86)-smooth((e-8.36)/.53)+smooth((e-8.93)/1.28)):0;
 const rapid=smooth((speed-1.232)/2.571);
 const spread=max(f,rapid,.836*startle);
 const away=smooth((speed-9.41)/3.07)*(.55+.45*sin(s*.81));
 return {...p,y:p.y+(.081+.018*sin(2.76*s)+.089*rapid-1.455*dive)*p.size,
     speed,yaw,spread,dive,phase:s,contact:onWater&&!f&&!dive,wet:(1-smooth((p.y-datum)/.927))*(1-.844*dive),
     flap:sin(18.74*s+2*sin(1.152*s))*(1-.95*away),dip:dip*(1-spread)+.619*diveTilt,
     roll:.044*cos(1.337*s)+.23*f*sin(.73*s),pitch:-.044*sin(s*2.782)-climbing*.541+1.12*diveTilt-.148*startle}
}
