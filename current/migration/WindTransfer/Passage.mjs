// Paired ellipses, feeding dives and a staggered passage adapted from
// src/bird-course.js. All motion, including wingbeats, is seekable in seconds.
// Coordinates are in world metres. The water plane in Riverday is at y=0.
const {sin,cos,min,max,PI,hypot,atan2,pow,floor}=Math;
const tau=2*PI;
const smooth=t=>t<0?0:t>1?1:t*t*(3-2*t);
export const capacity=4;
export const period=88;
export function habitats(cape){
  // Keep to the leeward shallows. The skiff tacks north of the sandbar.
  // At the city lake the two adults paddle just beyond the end of the pier.
  return [
    {key:'strand',x:cape.x-20,z:cape.z-70.7,from:cape.x-89,to:cape.x+44,lane:cape.z-101,delay:0},
    {key:'lake',x:-393.5,z:-140.6,from:-512,to:-379,lane:-183,delay:11.83}
  ]
}
function foot(site,i,t,light){
  if(i<2){
    const u=tau*t/39.324+.21-i*.717,w=u+.15*sin(2*u-.32);
    return {x:site.x+(5.44-.86*i)*cos(w),z:site.z+(3.7-1.05*i)*sin(w),
            y:0,flight:0,size:i?.943:1.149,hue:i}
  }
  const j=i-2,e=t-j*.687;
  const phase=e-period*floor(e/period);
  const q=3*tau*(phase-4)/period+PI*.25;
  const leg=smooth((phase-4)/22)-smooth((phase-48)/22);
  const f=leg*light,arch=sin(PI*leg);
  // The visitors rest together in the western shallows after dusk and
  // during squalls. The launch and return include three full paddling arcs.
  const flight=smooth((arch-.021)/.13)*smooth(light/.71);
  return {x:site.from+(site.to-site.from)*f+3.141*sin(q)+1.319*j,
          z:site.lane+2.093*cos(q)-7.52*arch*light+4.61*j,
          y:(10.7*arch*light+1.03+.844*sin(2*q+j))*flight,
          flight,hue:4,size:j?1.077:1.241}
}
export function passage(site,i,seconds,sky){
  const t=seconds+site.delay;
  const light=smooth(((sky.day??1)-.116)/.427)*(1-smooth(((sky.rain??0)-.23)/.456));
  const p=foot(site,i,t,light),a=foot(site,i,t-.082,light),b=foot(site,i,t+.082,light);
  const x=b.x-a.x,z=b.z-a.z;
  const yaw=atan2(x,z),speed=hypot(x,z)/.164;
  const climbing=atan2(b.y-a.y,max(.002,speed*.164));
  const s=i*3.317+t,f=p.flight;
  const cycle=25.72+2.87*sin(i*7.704),e=s-cycle*floor(s/cycle);
  const dive=i===1?smooth((e-11.17)/1.12)-smooth((e-15.728)/1.18):0;
  const dip=.712*pow(.5+.5*sin(s*1.176+.87*cos(s*.642)),12);
  const diveTilt=i===1?smooth((e-10.71)/.951)-smooth((e-11.71)/.86)
                           -smooth((e-15.36)/.53)+smooth((e-15.93)/1.28):0;
  const rapid=smooth((speed-1.232)/2.571);
  const spread=max(f,rapid);
  const away=smooth((speed-5.3)/2.8)*(.58+.42*sin(s*.81));
  // Leave the trailing pennant clear of the shelf even as the bird pitches
  // upward on the last part of a dive, when the body is still submerged.
  return {...p,y:p.y+(.081+.018*sin(2.76*s)+.089*rapid-1.251*dive)*p.size,
      speed,yaw,spread,dive,phase:s,wet:(1-smooth(p.y/.927))*(1-.932*dive),
      flap:sin(18.74*s+2*sin(1.152*s))*(1-.95*away),dip:dip*(1-spread)+.619*diveTilt,
      roll:.044*cos(1.337*s)+.23*f*sin(.73*s),pitch:-.044*sin(s*2.782)-climbing*.541+1.12*diveTilt}
}
