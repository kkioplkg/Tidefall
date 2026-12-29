// The ferry and the walking map stop at the public quay. These waters
// continue towards the filter works beyond the limit of the air taxi.
const {sin,cos,hypot,abs}=Math;
export function channel(z){
 const v=z+811,a=sin(v*.0129),b=cos(v*.0274-.11);
 return [317+v*.158+a*47.26-b*9.66,26.559+4.77*sin(v*.029)+5.114*cos(v*.041)]
}
export const tidalFields=[
  [834,-634,114,104],[553,-789,87,81],
  ...[-531.93,-531.93-72*7.411].map(z=>[channel(z)[0],z,channel(z)[1]+15,18]),
  [-756,-604,126,97],[-515,-753,65,117]
];
export const guild=(x,z)=>tidalFields.some(([a,b,w,d])=>hypot((x-a)/(w+19),(z-b)/(d+16))<1);
export function inlet(x,z){
 if(guild(x,z))return true;
 if(x<145||z> -539)return false;
 const [c,w]=channel(z);
 return abs(x-c)<w+31
}
