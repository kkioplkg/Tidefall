// Top view of the stationary Kestrel, in hull coordinates. Each [z, x]
// is a longitudinal cut and a half beam. End caps include the tail fins
// and the tapered split nose. The same boundary follows all four bearings.
const profile=[[-2.71,.445],[-2.416,1.137],[-2.078,1.284],[-1.708,1.362],[1.022,1.676],[2.708,1.762]];
const sides=profile.slice(1).map(([z1,x1],i)=>{
  const [z,x]=profile[i],dx=x1-x,dz=z1-z;
  return {x,z,dx,dz,inv:1/(dx*dx+dz*dz)}
});
export const personalSpace=.54;
const {cos,sin,abs,min,max}=Math;
export function inBerth(pad,X,Z,space=personalSpace){
 const u=X-pad.x,v=Z-pad.z;
 if(u*u+v*v>(3.25+space)**2)return false;
 const s=sin(pad.a),c=cos(pad.a),x=abs(c*u-s*v),z=s*u+c*v;
 const r=space*space;
 if(x>1.762+space||z< -2.71-space||z>2.708+space)return false;
 // End faces and rounded corners. The side panels are gently tapered,
 // so leaving the gangway from either direction gives the same clearance.
 if(z< -2.71&&(z+2.71)**2+max(0,x-.445)**2<=r)return true;
 if(z>2.708)return (z-2.708)**2+max(0,x-1.762)**2<=r;
 for(const e of sides){
   const a=x-e.x,b=z-e.z;
   if(b>=0&&b<=e.dz&&a*e.dz<=b*e.dx)return true;
   const f=max(0,min(1,(a*e.dx+b*e.dz)*e.inv));
   if((a-e.dx*f)**2+(b-e.dz*f)**2<=r)return true
 }
 return false
}
