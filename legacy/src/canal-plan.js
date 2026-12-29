// Three different spans over the existing shops of the east towpath.
// Lengths and levels are relative to the original surveyed parcels.
// Both the walking city and the cast at the north window read these values.
const {sin,cos,PI}=Math;
export const canalHeight=(id,h)=>id===29?17.25:id===39?19.75:h;

export function canalFace(b){
 const [u,v]=b.footprint[7],[U,V]=b.footprint[0];
 const x=(u+U)*.5,z=(v+V)*.5,angle=Math.atan2(V-v,u-U);
 const point=(p,d)=>[x+cos(angle)*p+sin(angle)*d,z-sin(angle)*p+cos(angle)*d];
 return {x,z,angle,point,w:Math.hypot(U-u,V-v)}
}
export function collectorBase(b){
 const t=b.id%2?1:-1,X=b.x+t*.044*b.w;
 const shape=([a,v])=>[X+a*t*b.w,b.z+v*b.d];
 const outline=[[.062,-.43],[.142,-.372],[.384,.016],[.379,.098],[-.019,.412],[-.103,.412],[-.477,-.008],[-.458,-.094]].map(shape);
 return t<0?outline.reverse():outline
}
export function towerGlass(b){
 const {point}=canalFace(b),[x,z]=point(0,.072);
 return {x,z,lo:6.131,hi:28.764,r:1.276,
   bend:[b.l+6.663,b.t+6.495],top:b.h,collector:[b.x+.044*b.w,b.z]}
}
export function weaving(b){
 const north=b.t+2.081,south=b.b-2.616,span=(south-north)*.5;
 const west=b.l+.915,east=b.r-2.698;
 const folds=[0,1].map(i=>({front:north+span*i,ridge:north+span*(i+.215),
    back:north+span*(i+1),height:i===0?b.h-.16:b.h-1.628}));
 return {north,south,span,west,east,folds,low:11.176,core:b.l+7.739}
}
export function terraces(b){
 return [
    {l:b.l+3.917,r:b.r-1.262,t:b.t+3.372,b:b.b-1.289,rise:9.834,cut:5.012},
    {l:b.l+9.772,r:b.r-1.772,t:b.t+8.628,b:b.b-1.811,rise:13.987,cut:3.848},
    {l:b.l+15.15,r:b.r-3.028,t:b.t+14.027,b:b.b-4.132,rise:b.h,cut:3.654}
 ]
}
// The sorter's return track lives entirely over the west bank. The
 // load-bearing lintel at the north end of the glasshouse is at -695.731.
export const sorter={l:29.832,r:35.286,z:-697.518,radius:.85,level:5.456,drop:1.998};
const reach=sorter.r-sorter.l,elbow=PI*sorter.radius,lap=2*(reach+elbow);
export function trolley(d){
 const {l,r,z,radius:R}=sorter;
 d=((d%1+1)%1)*lap;
 if(d<=reach)return [r-d,z-R,PI];
 d-=reach;
 if(d<elbow){
    const a=d/R;
    return [l-R*sin(a),z-R*cos(a),PI+a]
 }
 d-=elbow;
 if(d<=reach)return [l+d,z+R,2*PI];
 const a=(d-reach)/R;
 return [r+R*sin(a),z+R*cos(a),a]
}
export function belt(t,j){
 // The close pair of shoes dwells over each end of the scale.
 const u=t/6+.32,b=Math.floor(u),p=Math.min(1,Math.max(0,(u-b-.132)/.818));
 return trolley((b+p*p*(3-2*p)+j)/4+(reach+.5*elbow)/lap)
}
export function sorterClearance(x,z){
 const {l,r,z:Z,level,drop}=sorter;
 if(x<l-2.16||x>r+2.16||Math.abs(z-Z)>2.18)return Infinity;
 return Math.hypot(Math.max(l-x,x-r,0),z-Z)<2.13?level-drop-.512:Infinity
}
