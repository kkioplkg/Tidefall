// The old customs kiosk is a bakery now. Distances relative to the
// standing baker. Local +Z points over the counter toward the path.
const {cos,sin,abs,hypot,max,min}=Math;
export const brio={x:-419.871,z:-532.48,y:5.106,a:1.037};
const c=cos(brio.a),s=sin(brio.a);
export const bakery=(u,v)=>[brio.x+u*c+v*s,brio.z-u*s+v*c];
export const walkIn=[.5,7.735];
export function pastry(x,z){
 const dx=x-brio.x,dz=z-brio.z;
 return [dx*c-dz*s,dx*s+dz*c]
}
export function flat(x,z,y){
 if(x< -437||z< -556||x> -400||z> -516)return y;
 const [u,v]=pastry(x,z);
 const t=max(0,min(1,1-max(-5.68-u,u-13.877,-3.72-v,v-4.45)/4.831));
 return y+(brio.y-y)*t*t*(3-2*t)
}
export const surface=[
  [-2.97,-1.16,3.231,6.242,0],
  [8.271,1.927,2.54,2.281,0],
  [5.341,.052,3.13,4.131,0],
  [6.148,-1.294,2.824,2.789,0]
].map(([u,v,r,w,d])=>{
   const [x,z]=bakery(u,v),[i,j]=bakery(u+w,v+d);
   return [x,z,r,i-x,j-z]
});
