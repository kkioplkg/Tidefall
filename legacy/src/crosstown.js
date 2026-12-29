// All users of line 11 share a single position and door clock. The car is
// bidirectional. Both platforms face the same side of the line.
export const west=-181.2,east=-115.85,stops=[west,east],rail=-518.64;
export const lip=-516.9,head=-509.67,foot=-496.35,street=4.6,deck=12.42;
export const dwell=6.38,run=10.26,lap=dwell+run,round=2*lap;
export const berth=-514.92;
export const clockBody={x:-142.414,y:21.049,z:-523.202};
export function moonAt(t){
 const a=(t-11.514)*Math.PI/(lap*2);
 return {a,x:clockBody.x+2.816*Math.sin(a),y:clockBody.y+2.816*Math.cos(a)}
}
export const ramps=23,step=(deck-street)/(ramps*2),going=.27,landing=foot-head-2*ramps*going;
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const mod=(x,n)=>(x%n+n)%n;
const bell=t=>smooth((t-.3)/.84)-smooth((t-dwell+1.32)/.93);
function wind(u){
   // Near constant cruising speed with acceleration over the first and
   // last three seconds. Position and tangent are exact at both buffers.
   const a=.289,m=1/(1-a);
   if(u<=0||u>=1)return u<=0?0:1;
   if(u>1-a)return 1-wind(1-u);
   if(u>=a)return (u-.5*a)*m;
   const f=u/a;
   return m*a*f*f*f*(1-f*.5)
}
export function carAt(t){
  const p=mod(t,round),stop=+(p>=lap),v=p-stop*lap,dir=1-2*stop;
  const u=wind((v-dwell)/run);
  const x=stops[stop]+dir*(east-west)*u;
  return {x,dir,stop,cycle:v,open:bell(v),closing:v>dwell-1.89&&v<dwell-.2}
}
export function carFloor(x,z){
  if(z>foot||z<lip-.6)return null;
  const d=Math.min(Math.abs(x-west),Math.abs(x-east));
  if(z<=head&&d<=9.8)return deck;
  if(d>2.14)return null;
  const q=Math.max(0,foot-z),w=ramps*going;
  return street+(Math.min(w,q)+Math.min(w,Math.max(0,q-w-landing)))*step/going;
}
export function stopAt(p){
  if(p.z>berth+2.61||p.z<lip||Math.abs(p.y-deck-1.8)>.38)return -1;
  return stops.findIndex(x=>Math.abs(p.x-x)<2.39)
}
export const terminalNames=['AMBER','HALO'];
export function railOp(p,t){
  const i=stopAt(p);if(i<0)return null;
  const v=mod(t-i*lap,round);
  return ['cross',(v<2.54?'乘车':'候车')+'  ·  11   '+(i?'往西   AMBER':'往东   HALO'),i]
}
export function railRide(p,t){
  const i=stopAt(p),dir=i?-1:1,v=mod(t-i*lap,round);
  // Like the riverside express, advance the *city clock*, never relocate
  // the tram relative to its moving shadow, carriage doors or passengers.
  const seek=v>2.54?Math.max(0,round-2.98-v):0;
  const start=v+seek-round*+(v>2.54);
  const length=lap+3.48-start;
  const end=stops[1-i];
  const signed=x=>Math.atan2(Math.sin(x),Math.cos(x));
  const pose=f=>{
    const s=f*length,k=s+start;
    // Waiting passengers stand still on the platform until the car stops.
    const x=k<=0?stops[i]:carAt(t+seek+s).x;
    const ease=smooth(s/1.18),enter=smooth((k-Math.max(1.22,start+.942))/1.82);
    const spin=smooth((k-3.63)/2.69);
    const ride=smooth((k-dwell+.77)/4.8);
    const face=smooth((k-lap+2.73)/3.56);
    const out=smooth((k-lap-1.02)/2.46);
    const door=berth-.712;
    const z=p.z+(door-p.z)*ease+(rail+.126-door)*enter+(berth+.641-rail-.126)*out;
    const yaw=-dir*(2.666*spin+.627*ride-.1514*face);
    const tilt=-.04-.133*ride-.048*face;
    const pass=smooth((k-4.59)/1.75)-smooth((k-lap+1.29)/1.534);
    const shoulder=dir*pass*(.361+.211*ride);
    return {x:x+(p.x-stops[i])*(1-ease)+shoulder,y:deck+1.8+.021*Math.sin(8.17*s)*((1-ease)+Math.sin(Math.PI*enter)+Math.sin(Math.PI*out)),z:z+.902*pass,
      a:signed(p.a)*(1-ease)+yaw,b:p.b*(1-ease)+tilt*ease}
  };
  return {pose,length,seek,end,when:t+seek,label:'11    /    '+terminalNames[i]+'   →   '+terminalNames[1-i]}
}
