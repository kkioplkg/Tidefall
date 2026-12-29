// One metric profile for the footlights, the three tread nosings, the
// musician's camera, and the soles of the third-person walker.
const {cos,sin,hypot,atan2,sqrt,abs,PI,max,min}=Math;
export const stage={x:-496.82,z:-516.823,y:12.476,a:.807};
const cs=cos(stage.a),sn=sin(stage.a);
export const shell={
 x:stage.x-1.648*cs+1.391*sn,z:stage.z+1.648*sn+1.391*cs,a:stage.a,
 r:8.447,b:5.915,d:2.359,h:.525,step:.38,y:stage.y+.525
};
export const location=(u,v)=>[shell.x+u*cs+v*sn,shell.z-u*sn+v*cs];
export function axis(x,z){
 const dx=x-shell.x,dz=z-shell.z;
 return [cs*dx-sn*dz,sn*dx+cs*dz]
}
export function rimXZ(t,k=0){
 const w=cos(t),v=sin(t),r=shell.r+k,h=(v<0?shell.b:shell.d)+k;
 return location(w*r,v*h)
}
export function floorLevel(x,z,footprint=0){
 if(abs(x-shell.x)>11||abs(z-shell.z)>11)return 0;
 const [u,v]=axis(x,z),b=v<0?shell.b:shell.d;
 for(let i=0;i<3;i++){
    const delta=i*shell.step+footprint;
    if((u/(shell.r+delta))**2+(v/(b+delta))**2<1)return stage.y+shell.h*(3-i)/3
 }
 return 0
}
const [x,z]=location(-.368,-.326),a=stage.a+.916;
const seatZ=1.386;
export const bed={
 x,y:shell.y,z,a,gap:.02506,name:'THE SHELL',
 seated:{x:x+seatZ*sin(a),z:z+seatZ*cos(a),a}
};
export function recital(q){
 const dx=q.x-bed.seated.x,dz=q.z-bed.seated.z;
 if(dx*dx+dz*dz>2.676)return false;
 const u=cos(a)*dx-sin(a)*dz,v=sin(a)*dx+cos(a)*dz;
 return abs(u)<1.046&&v>-.413&&v<1.54
}
