// The last two survey lines of the original grid meet an old field lane.
// Values are metres in the city frame. Keep the floodplain beyond the lots.
import {frame} from './mesh.js';
import {road} from './layout.js';
const {min,PI,atan2}=Math;
export const seamY=road+.058;
export const seamTop=(z,H)=>z< -1728?min(9.62,H):z< -1644?min(19.73,H):H;
export function reserveSeam(x,z){
 if(z> -1666||z< -2168||x< -411||x> -56)return false;
 if(z< -1828)return (x< -317?z< -1829&&z> -2132:x> -91?z> -2114:true);
 return x> -330&&x< -235&&z< -1659||x> -256&&x< -193&&z< -1752||x> -229&&x< -121&&z< -1806
}
// Grade only the disused nursery field. The bend in the tidal channel
// starts beyond -2220. Neither the bank nor its drainage is moved.
export function gradeSeam(x,z,h){
 if(x< -490||x>32||z< -2219||z> -1876)return h;
 const t=min(1,(x+490)/77,(32-x)/80,(z+2219)/59);
 return h+(road-h)*t*t*(3-2*t)
}
export const gate=[-165.5,-1846.03];
export const laneFrame=s=>frame(gate[0]+s*(.278-.00192*s),gate[1]-s,atan2(1,.278-.00384*s));
export const close=[-215.51,-1839.68];
export const court=[-290.58,-1788.5];
export const hall=[-214.2,-2041.2];
export const underRoof=(x,z)=>Math.abs(x-hall[0])<10.36&&Math.abs(z-hall[1])<3.17;
export const lanePoints=[
 ...Array.from({length:41},(_,j)=>laneFrame(j*4).at(0,0)),
 [-174.36,-2016.72],[-179.5,-2024.75],[-187.86,-2031.31],[-196.43,-2033.32],[-238.56,-2033.32]
];
const types=[
 [8.47,9.12,1,true],[9.72,9.93,2,false],[7.42,8.41,2,true],
 [9.92,8.67,1,false]
];
export const lots=Array.from({length:14},(_,i)=>{
 const index=i>>1,side=i%2?1:-1,s=30+17.125*index;
 const [w,d,floors,dormers]=types[[1,2,0,3,2,1,3,1,1,0,2,3,0,2][i]];
 const tone=[1,3,4,5,0,2,3,4,5,1,2,4,0,3][i];
 const front=4.67+(17*i%5)*.239,N=laneFrame(s);
 const F=frame(...N.at(0,side*(5+front+d*.5)),N.a+(side>0?PI:0));
 const L=side*8.5625;
 const border=[s-L,s+L].map(t=>[laneFrame(t).at(0,side*5),laneFrame(t).at(0,side*36)]);
 return {index,side,s,w,d,floors,tone,dormers,F,front,border,num:String(i+1).padStart(2,'0'),seed:301+13*i}
});
export const kitchen=lots[7];
export const northAt=(x,z)=>{
 if(z< -2164||z> -1660||x< -418||x> -68)return '';
 if(z> -1827)return x> -332&&x< -111&&z< -1728?'croft':'';
 if(z> -1850&&x< -218)return 'croft';
 if(x> -264&&x< -157&&z< -2019&&z> -2054)return 'halt';
 if(x< -213||z< -2019)return 'orchard';
 return 'northseam'
};

// The office-block grid ends just short of the ring road. Retain the
// original streets after the cut-through; their lampposts are in place.
export const cutThrough=[[-268.76,-1269.9],[-265,-1275.2],[-264,-1286],[-265.63,-1303],[-268.33,-1326],[-269.74,-1347.4],[-265.4,-1356.07],[-254.58,-1362.27],[-238.12,-1374.67],[-227.38,-1392.63]];
export const schoolWay=[cutThrough.at(-1),[-239.04,-1481.14],[-244.67,-1569.24],[-241.88,-1657.81],
 [-231.56,-1747.85],close,gate,[-115.49,-1852.38]];
export const schoolPath=[[-223.44,-1794.41],[-238.71,-1796.93],[-251.268,-1798.027],
 [-257.19,-1799.392],[-266.182,-1795.55],[-275.11,-1772.176],[-297.427,-1766.496]];
export const nursery=[[-254.4,-1832.69],[-257.47,-1883.72],[-269.441,-1915.7],[-275.36,-1967.38],
 [-266.48,-2007.461],[-238.56,-2033.32]];
export const classGate=frame(-294.729,-1755.353,PI+.026);
