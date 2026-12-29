// Riverday occupies the same physical metres as the older quay. All
// locations below belong to a fresh alternate layout, not to that save.
import {survey,crossings,way} from './estuary.js';
const {min,max,floor,cos,sin,hypot,abs,atan2,PI}=Math;
export const road=3.24,eye=1.67,river=0;
export const origin={x:0,z:1.291};
export const home={x:83.78,z:26.1,y:road+4.314,w:12.8,d:10.8,levels:5};
export const bandstand={x:104.62,z:155.74,deck:6.37,border:9.6,rise:.12,rim:.088,entry:.328+PI/3};
export const iris={x:134.7,z:-156.41,angle:0,entry:-137.31,end:-175.51};
export const meridian={x:-350,z:-1180,y:640,roof:583.44,lounge:571.26,door:-1096.86};
export const T=meridian;
export const gauge=survey.gauge;
export const span=1312;
export const originWidth=18;
export function banks(z){
 const s=-z;
 let j=1;while(j<gauge.length-1&&s>gauge[j][0])j++;
 const [a,b,c]=gauge[j-1],[d,e,f]=gauge[j];
 const k=min(1,max(0,(s-a)/(d-a)));
 return [b+(e-b)*k,c+(f-c)*k]
}
export const waterAt=(x,z)=>x>banks(z)[0]&&x<banks(z)[1];
export function chord([x,z],[X,Z],half=0){
 const len=hypot(x-X,z-Z),u=(X-x)/len,w=(Z-z)/len;
 const a=atan2(-w,u);
 return {x,z,X,Z,u,w,a,len,half,
   at:(s,r=0)=>[x+s*u-r*w,z+s*w+r*u],
   p:(s,y,r=0)=>[x+s*u-r*w,y,z+s*w+r*u],
   uv:(px,pz)=>[(px-x)*u+(pz-z)*w,(pz-z)*u-(px-x)*w]}
}
export const link=chord(...crossings,9.638);
link.level=(s)=>road+4.49*sin(PI*max(0,min(1,s/link.len)))**2;
export const route=way;
export const keyViews={
    quay:[0,4.91,1.291,0,.153,52.7,1],
    old:[90,4.91,-86,.068,.094,69,.876],
    reach:[-140,9.4,-555,.492,.204,66,.93],
    gates:[-349.8,4.91,-1067,0,.14,72,.8]
};
export const bankAt=(z,d)=>banks(z)[d];

