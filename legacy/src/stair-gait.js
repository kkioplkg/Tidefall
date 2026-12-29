// The capsule and the lens travel smoothly. Ankle targets belong to the
// individual bronze treads of the Sapphire staircase. Also used on film.
import {steps,BLUE,ease,mix} from './observatory-layout.js';
const {X,Z,H,run,n}=steps;
const {sin,cos,abs,min,max,PI,floor}=Math;
const pitch=run/n,rise=(BLUE-H)/n;
const longitudinal=(d,two)=>d/pitch+(two?.26:0);
const edge=(x,z)=>abs(x-X)<1.55&&z<=Z+1.4&&z>=Z-run-1.3;
export function approachWeight(x,z){
  if(!edge(x,z))return 0;
  return ease(Z-z,-1.34,-.062)*ease(z-Z+run,-1.23,0)*ease(abs(x-X),1.45,1.016)
}
export function stairPace(x,z,fast,speed,axial){
  const weight=approachWeight(x,z);
  return mix(speed,fast?2.215:1.002,weight*(.54+.46*axial))
}
export function shoulderWidth(x,z){
  if(z>Z+4||z<Z-18||abs(x-X)>5)return 0;
  return ease(Z-z,-3.69,-.115)*ease(z-Z,-17.45,-14)*ease(abs(x-X),4.32,1.82)
}
// Test the whole arm, with a soft release on both sides. Releasing the
// ceiling from a single ray sample used to pop the camera up by a metre.
export function portalCap(p,cx,cz){
  if(abs(p.z-Z)>9||abs(p.x-X)>8)return Infinity;
  const dx=max(0,min(p.x,cx)-X-1.83,X-max(p.x,cx)-1.83);
  const dz=max(0,min(p.z,cz)-Z-.36,Z-max(p.z,cz)-.36);
  return H+2.612+.424*Math.pow(dx*dx+dz*dz,.705)
}
function contact(d,two){return floor(longitudinal(d,two)/(two?2:1))}
export function footfall(x,from,z,fast){
  if(!edge(x,z)||abs(z-from)<1e-5)return null;
  const up=from>z,at=q=>up?Z-q:q-Z+run;
  // Keep the landing when one slow frame crosses the last edge in full.
  if(at(z)<-.22||at(from)>run+.04)return null;
  const number=contact(at(z),fast);
  return {number,strike:number>=0&&number<=(fast?n/2:n)&&number!==contact(at(from),fast),fast}
}
const top=j=>H+min(n,max(0,j))*rise;
export function plant(figure,fast,atRest=false,landing=.337){
  const {yaw,z,ground}=figure,dir=cos(yaw),up=dir<0;
  if(abs(dir)<.82)return null;
  // The local coordinate increases in the direction of travel. A running
  // stride skips a tread and has a short unsupported interval.
  const s=up?Z-z:z-Z+run;
  if(s<-.326||s>run+landing)return null;
  const span=fast?2:1,period=2*span;
  const beat=longitudinal(s,fast)/period;
  const duration=fast?.38:.5;
  const feet=[];
  for(let j=0;j<2;j++){
    const time=beat-.5*j,cycle=floor(time),phase=time-cycle;
    const slot=cycle*period+j*span;
    const toe=up?.088:.016,side=j?.102:-.102;
    const k=atRest?floor(s/pitch):slot;
    const ankle=q=>(q+.5)*pitch-toe;
    const plank=q=>up?q+1:n-q;
    const u=atRest?0:max(0,(phase-duration)/(1-duration));
    const a=ankle(k),b=ankle(k+period);
    const pos=mix(a,b,ease(u,.126,.874));
    const zTarget=up?Z-pos:Z-run+pos;
    const reach=(zTarget-z+sin(yaw)*side)/dir;
    const shoe=sin(u*PI);
    const v=ease(u,0,1)+(up?.271:-.271)*shoe;
    const y0=top(plank(k)),y1=top(plank(k+period));
    const f=max(0,min(1,v));
    // At the last riser, part of the leg's arc is over a level landing.
    // Preserve the lift over the nosing even though the height change is smaller.
    const clearance=(y0===y1?0:period*rise-abs(y1-y0))*(up?1-f:f);
    const h=mix(y0,y1,f)+(.11+(fast?.041:0)+clearance*.493)*shoe;
    feet.push({number:plank(k),plant:!u,z:zTarget,y:h,local:[reach,h-ground,u]})
  }
  return {fast,beat:beat-floor(beat),feet}
}
