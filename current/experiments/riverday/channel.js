// The river is surveyed perpendicular to the centreline. At the outside
// of a bend the banks have different stationing; horizontal scan-lines are
// generated only at the end so water, paths, map and collisions agree.
const {sin,cos,hypot,abs,min,max,floor,ceil,round}=Math;
function curve(p){
 const tangent=(i,j)=>{
     const l=p[max(0,i-1)],m=p[i],r=p[min(i+1,p.length-1)];
     if(m===l||m===r)return (r[j]-l[j])/(r[0]-l[0]);
     const a=(m[j]-l[j])/(m[0]-l[0]),b=(r[j]-m[j])/(r[0]-m[0]);
     return a*b<=0?0:2*a*b/(a+b)
 };
 const slopes=p.map((m,i)=>[1,...m.slice(1).map((_,j)=>tangent(i,j+1))]);
 return (u)=>{
    let i=0;
    while(i<p.length-2&&p[i+1][0]<u)i++;
    const a=p[i],b=p[i+1],d=b[0]-a[0],v=(u-a[0])/d;
    const t=v*v*(3.-2.*v);
    return a.map((x,j)=>j===0?u:x+(b[j]-x)*t+d*v*(1-v)*((1-v)*slopes[i][j]-v*slopes[i+1][j]))
 }
}
export function channel(path,stops){
 const axis=curve(path);
 const shore=(u,side=1)=>{
    const [s,x,w]=axis(u);
    const dx=(axis(u+.05)[1]-axis(u-.05)[1])*10;
    const k=.5*w*side/hypot(1,dx);
    return [s-dx*k,x+k]
 };
 function at(s,side){
    let l=s-610,h=s+610;
    for(let i=0;i<26;i++){
       const u=(l+h)*.5;
       if(shore(u,side)[0]>s)h=u;else l=u
    }
    return shore((l+h)*.5,side)[1]
 }
 const gauge=stops.map(s=>[s,...[-1,1].map(k=>round(at(s,k)*1000)/1000)]);
 return {axis,shore,gauge,at}
}
export function samples(...bands){
 const result=[];
 for(let i=1;i<bands.length;i++){
   const [s,d]=bands[i-1],b=bands[i][0];
   const n=max(1,round((b-s)/d));
   for(let j=0;j<n;j++)result.push(s+(b-s)*j/n)
 }
 result.push(bands.at(-1)[0]);
 return result
}
