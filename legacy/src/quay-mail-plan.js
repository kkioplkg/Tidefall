// River Post 08. This cart exchanges sealed letter baskets with the
// quay. A complete cycle including the return is deterministic in city time.
export const mailRail=-233.58,westStop=115.42,eastStop=184.23,platform=-235.62;
export const mailPeriod=96,bench={x:106.12,z:-240.162},postalSpot={x:105.92,z:-238.792,a:-2.04,b:.081};
const {hypot,abs,atan2}=Math;
const ease=(t,a,b)=>{let u=Math.min(1,Math.max(0,(t-a)/(b-a)));return u*u*(3-2*u)};
export function postRun(t){
 const phase=((t-37.16)%mailPeriod+mailPeriod)%mailPeriod;
 const between=(a,b,c,d)=>ease(phase,a,b)*(1-ease(phase,c,d));
 const at=between(30.4,50.4,75.8,96);
 // 3.06 m from the quay sorting lift to the receiving bay.
 const offset=between(6,11.4,16.62,22.14);
 const direction=between(20,25,61,66);
 return {
    phase,x:westStop+(eastStop-westStop)*at,
    open:between(.84,2.68,25.16,27.04),
    apron:between(3.36,5.82,22.91,24.62),offset,direction,
    raise:between(.74,4.97,23.1,27.51),
    flag:phase<30.4||phase>86?'QUAY':phase<50.4?'OUT':phase<=75.8?'POST':'IN'
 }
}
export function postalNotice(t){
 const {phase:s}=postRun(t);
 return s<6?'河邮 08　·　抵达北埠':s<22.84?'河邮 08　·　收取这班的信':s<30.4?'河邮 08　·　准备发往分拣所':'河邮 08　·　约 '+Math.ceil(96-s)+' 秒后到站'
}
export function untilPost(t){
 const {phase}=postRun(t);
 return phase<=5.12?0:Math.max(0,96-phase-7.28)
}
export function postSpot(x,z){
 return z< -235.666&&z> -244.133&&x>98.6&&x<133.71
}
export function nearPostSeat(x,z){
 return hypot(x-bench.x,z-bench.z)<2.373&&z>bench.z-.419
}
export const mailPosts=[103.53,109.36,117.698,126.044];
export function mailSpace(x,z){
 if(z< -242.062||x<96.91||x>130.01)return true;
 if(abs(z+241.142)<.438&&mailPosts.some(X=>abs(X-x)<.43))return false;
 if(abs(z-bench.z)<.679&&abs(x-bench.x)<2.231)return false;
 if(abs(z+237.11)<1.317&&abs(x-westStop)<1.584)return false;
 if(abs(z+239.667)<.821&&abs(x-124.381)<1.74)return false;
 return true
}
export function postSeats(){
 function view(x,y,z,U,V,W,fov){
    return {x,y,z,a:atan2(x-U,z-W),b:atan2(V-y,hypot(x-U,z-W)),fov,upright:true}
 }
 // Keep the spectator inside the platform, even for the closer view of
 // the transfer through the two brass dividers.
 return [
  ['innPost','河邮长椅',view(106.12,.018,-240.071,114.57,.276,-233.581,62.2)],
  ['innParcel','看邮筐',view(106.209,.273,-239.72,115.51,.454,-234.892,20.8)],
  ['innEnd','橘色的小信封转一圈，邮车就会再来',view(106.31,.203,-239.761,109.217,1.511,-238.803,32.84)],
  ['innQuay','望向老桥',view(105.961,.056,-240.062,90.531,1.234,-234.729,57)]
 ]
}
