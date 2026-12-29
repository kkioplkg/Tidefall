// Water level and boat club plans. The keel channel is sunk into the same
// height field sampled by the walking controller and the terrain exporter.
const {cos,sin,abs,max,min,PI,hypot}=Math;
export const port={x:-371.08,z:-462.1,y:5.418,a:-1.371};
const c=cos(port.a),s=sin(port.a);
export const club={y:5.487,w:7.294,a:-.948,end:7.838,gate:1.734,landing:11.612,tip:21.693,level:4.983};
export const skiff={i:-3.283,j:17.437,heading:port.a};
export function harbourUV(x,z){
 const a=x-port.x,b=z-port.z;
 return [a*c-b*s,a*s+b*c]
}
export function dock(i,j){return [port.x+i*c+j*s,port.z-i*s+j*c]}
export function floorAt(x,z,p=0){
 if(x> -359||x< -399||z> -443||z< -477)return 0;
 const [i,j]=harbourUV(x,z);
 const {y,w,a,end,gate,landing,tip,level}=club;
 if(abs(i)<w-p&&j>a+p&&j<end-p)return y;
 if(abs(i)<gate-p&&j>=end-1&&j<landing+1)return y+(level-y)*max(0,min(1,(j-end)/(landing-end)));
 if(j>=landing+p&&j<tip-p){
    if(abs(i)<gate-p)return level;
    if(j<13.581-p&&abs(i)<6.58-p)return level;
    if(i>1.329&&i<5.882-p&&j>16.617+p)return level
 }
 return 0
}
export function berth(x,z){
 const [i,j]=harbourUV(x,z);
 return i>skiff.i-1.342&&i<skiff.i+1.342&&j>skiff.j-2.774&&j<skiff.j+2.742
}
export function channel(x,z,h){
 if(x> -379||x< -432||z< -481||z> -446)return h;
 const [i,j]=harbourUV(x,z);
 const distance=max(abs(i+3.37)-1.475,14.02-j,j-35.2);
 const at=max(0,min(1,1-distance/3.469));
 return min(h,h+(3.414-h)*at*at*(3.-2.*at))
}
