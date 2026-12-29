// The civic winter garden sits on a parcel between the lake, the flower
// market and the former service quay. No display engine units are used.
import {datum} from '../plan.js';
import {height as hill} from '../west/plan.js';
const {abs,min,max,floor,hypot}=Math;
export const ground=datum, rise=17.5, top=ground+rise;
export const market={x:-317.1746912,z:-533.91,b:2.205};
export const grove={x:-350,z:-454.04,b:2.697};
export const rail={x:-283.681,z:-428.8,end:-481.3,w:.748,down:ground,up:top,run:52.5,rise};
export const cabins={platform:rail.x-1.375,gate:.92,call:rail.x-3.107};
export const well={l:cabins.platform,r:rail.x+1.478,t:rail.z-7.77,b:rail.z+2.92,y:ground-2.947};
export const greenhouse={x:-306.1,z:-496.06,y:top,w:16,d:28};
export const road={x:-261.7,west:-350,north:-529,south:-404};
export const curve=[[-350,-529],[-293.85,-529],[-290.95,-526.1],[-290.95,-500.85],[-285.43,-495.28],[-281.72,-489.27],[-271.17,-481.37],[-265.94,-479.11],[-261.7,-475.58],[-261.7,-410.79],[-268.49,-404],[-345.17,-404],[-350,-408.83]];
export const court=[
 [-326.4,-515.17],[-295.84,-515.17],[-293.12,-512.45],[-293.12,-498.61],
 [-288.046,-495.23],[cabins.platform,-492.24],[cabins.platform,-476.97],[-326.4,-476.97]
];
// Landings are real level platforms. One rise is 17.5 cm on both stairways.
export const apex=[[-331.88,-482.47],[-326.4,-482.47],[-326.4,-476.97],[-331.88,-476.97]];
export const middle=[[-322.42,-457.54],[-315.69,-457.54],[-315.69,-450.54],[-322.42,-450.54]];
export const turns=[
 {id:'low',x:-341.85,z:grove.z,nx:1,nz:0,f:0,counts:[16,17,17],run:.315,rest:1.84,w:5.38},
 {id:'high',x:-319.055,z:-457.54,nx:0,nz:-1,f:50,counts:[17,17,16],run:.315,rest:1.84,w:5.38},
 {id:'north',x:-329.14,z:-524.72,nx:0,nz:1,f:0,counts:[16,17,17,17,17,16],run:.316,rest:2.13,w:4.67}
];
export const flights=[];
export const pitch=rise/100,hop=i=>ground+pitch*i;
for(const r of turns){
 const {id,x,z,nx,nz,counts,w,run,rest}=r;
 r.at=(u,v=0)=>[x+nx*u-nz*v,z+nz*u+nx*v];
 r.uv=(X,Z)=>[(X-x)*nx+(Z-z)*nz,(Z-z)*nx-(X-x)*nz];
 let u=0,k=r.f;
 const strips=r.strips=[];
 for(const [j,n]of counts.entries()){
    const a=u,b=u+n*run,c=counts.length-1===j?b:b+rest;
    const s={id,j,a,b,c,n,run,y:hop(k),Y:hop(k+n),k,w,x,z,nx,nz};
    strips.push(s);flights.push(s);u=c;k+=n
 }
 r.l=u;r.y=hop(r.f);r.Y=hop(k);r.b=w*.5
}
export function location(x,z,pad=0){
 for(const run of turns){
    const {nx,nz}=run,dx=x-run.x,dz=z-run.z;
    const u=dx*nx+dz*nz,v=dz*nx-dx*nz;
    if(u< -pad||u>run.l+pad||abs(v)>run.b+pad)continue;
    const s=run.strips.find(q=>q.c>=u)||run.strips.at(-1);
    const phase=(u-s.a)/s.run;
    const tread=min(s.n,max(0,1+floor(phase)));
    return {run,s,u,v,tread,phase,street:hop(s.k+tread),slope:hop(s.k+max(0,min(s.n,phase+.5)))}
 }
 return null
}
export function signed(x,z,P){
 let inside=false,m=Infinity;
 for(let i=0,j=P.length-1;i<P.length;j=i++){
   const [a,b]=P[i],[c,d]=P[j],u=c-a,v=d-b;
   if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside;
   const t=min(1,max(0,((x-a)*u+(z-b)*v)/(u*u+v*v)));
   m=min(m,(x-a-t*u)**2+(z-b-t*v)**2)
 }
 return Math.sqrt(m)*(inside?1:-1)
}
export const covers=(x,z,P,pad=0)=>signed(x,z,P)>=pad-1e-6;
export const onRoof=(x,z)=>covers(x,z,court)||covers(x,z,apex);
export const portal=(x,z)=>abs(z-grove.z)<grove.b&&x>=grove.x-1.45&&x<grove.x+1.43;
export const towpath=(x,z)=>abs(x-market.x)<market.b&&z>market.z-1.414&&z<road.north+1.38;
export const contains=(x,z)=>x>=-351.451&&x<=road.x&&z> -535.326&&z<=road.south&&
   (portal(x,z)||towpath(x,z)||covers(x,z,curve));
export const middleY=hop(50);
export function threshold(x,z){
   let a=Math.min(1,Math.max(0,1-(x+350)/7.73));a*=a*(3.-2.*a);
   if(a===0)return ground;
   return ground+(hill(-350,z)-ground)*a
}
export const bridgeY=(x,z)=>ground+.203*Math.sin(Math.PI*min(1,max(0,(z-market.z)/(road.north-market.z))))**2;
export function height(x,z){
 if(towpath(x,z))return bridgeY(x,z);
 if(x<=grove.x&&portal(x,z))return hill(x,z);
 if(x< -342.26)return threshold(x,z);
 if(onRoof(x,z))return top;
 if(covers(x,z,middle))return middleY;
 return location(x,z,.161)?.slope??ground
}
