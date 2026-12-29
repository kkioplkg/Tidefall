// The rail on the old quay is set out at 700 mm centres. Keep the two
// full-height posts of this opening, just west of the lamp at x=81.
export const gate=111*.7+.035,half=2.10,pass=1.579;
const reach=Math.hypot(44,169),run=-44/reach,rise=169/reach;
export const bay=reach/20;
export function track(u,v=13.53){return [89+run*u-rise*v,-218+rise*u+run*v]}
const {min,max,hypot,abs,ceil}=Math,lerp=(x,y,t)=>x+(y-x)*t;
function grade(s,a,b,r=3){
  // Two short vertical curves, constant grade in between.
  if(s<=a)return 0;
  if(s>=b)return 1;
  const n=b-a-r,l=s-a,h=b-s;
  return l<r?l*l/(2*r*n):h<r?1-h*h/(2*r*n):(l-.5*r)/n;
}
export function course(){
  // Third component is the cutback for each rounded corner. The outer arc
  // follows the terminal west wall. The last two turns fit between the
  // existing streetlight at (83.06,-224.15) and the four existing trees.
  const corners=[
    [gate,0],[gate,-14.08,7.21],[56.72,-21.61,6.8],
    [29.33,-24.19,6.89],[29.33,-51.37,2.43],
    [...track(162),3.7],[...track(-5.31),3.16],
    [82.89,-226.68,1.60],[90,-228.88,3.51],[90,-236]
  ];
  const knots=[];
  let length=0;
  function add(x,z){
    const p=knots.at(-1);
    if(p)length+=hypot(p.x-x,p.z-z);
    knots.push({x,z,s:length})
  }
  function trim([u,v],[x,z,r]){
    const f=r/hypot(u-x,v-z);
    return [lerp(x,u,f),lerp(z,v,f)]
  }
  add(...corners[0]);
  for(let j=1;j<corners.length-1;j++){
    const p=corners[j],[x,z,r]=p;
    const [ax,az]=trim(corners[j-1],p),[bx,bz]=trim(corners[j+1],p);
    const n=max(2,ceil(hypot(x*2-ax-bx,z*2-az-bz)/(r*.122)));
    for(let i=0;i<=n;i++){
      const t=i/n,k=1-t;
      add(k*k*ax+2*t*k*x+t*t*bx,k*k*az+2*t*k*z+t*t*bz)
    }
  }
  add(90,-234);
  add(...corners.at(-1));
  // Exact chainage from the existing 20-bay viaduct. A is its northern
  // portal. The old road is to the right of a hotel-bound walker.
  const v=knots.find(p=>p.z< -85);
  const [x0,z0]=track(0),A=v.s+(v.x-x0)*run+(v.z-z0)*rise;
  const level=s=>s>=length-2.21?-1.26:3.94*grade(s,.78,22.41,2.1)
       -5.25*grade(s,70.62,104.6,5.43)
       +1.82*grade(s,A-18.14,A+3.21,3.62)
       -1.77*grade(s,A+7.83,length-2.75,1.76);
  const path=[];
  function node(x,z,s){
    const y=level(s);
    const q={x,z,s,y};
    if(path.length){
      const p=path.at(-1),len=s-p.s;
      p.tx=(x-p.x)/len;p.tz=(z-p.z)/len;
      p.len=len;
      const a=path.at(-2)||p,w=1/(1+p.tx*a.tx+p.tz*a.tz);
      // The two neighbouring panels share one mitre and one height.
      p.rx=-(a.tz+p.tz)*w;p.rz=(a.tx+p.tx)*w;
    }
    path.push(q)
  }
  for(let j=1;j<knots.length;j++){
    const a=knots[j-1],b=knots[j];
    const n=ceil((b.s-a.s)/2.06);
    for(let i=0;i<n;i++)node(lerp(a.x,b.x,i/n),lerp(a.z,b.z,i/n),lerp(a.s,b.s,i/n))
  }
  node(90,-236,length);
  Object.assign(path.at(-1),{rx:1,rz:0,tx:0,tz:-1});
  const N=path.length-1;
  // Keep a little extra shoulder room beside the braces. Open out to the
  // full width of the hotel path before the last two metres of level boards.
  const width=s=>pass+.109*min(1,max(0,(s-length+6.5)/3.5));
  function height(p,q,u,n,d){
    // The deck is a pair of triangles with a diagonal from port at the
    // start to starboard at the end. Its two side edges have unequal runs.
    const b=(p.v-p.u)*half,L=p.len+b;
    const f=u<=L*(.5+.5*d/half)?u/L:1-(n-u)/(p.len-b);
    return lerp(p.y,q.y,f)
  }
  function at(s,d=0){
    s=min(length,max(0,s));
    let lo=0,hi=N;
    while(hi>lo+1){
      const k=(hi+lo)>>1;
      if(path[k].s<=s)lo=k;else hi=k
    }
    const p=path[lo],q=path[hi],t=(s-p.s)/p.len;
    const rx=lerp(p.rx,q.rx,t),rz=lerp(p.rz,q.rz,t),norm=hypot(rx,rz);
    const n=p.len+(p.v-p.u)*d;
    return {x:lerp(p.x,q.x,t)+d*rx,y:height(p,q,n*t,n,d),z:lerp(p.z,q.z,t)+d*rz,
      tx:rz/norm,tz:-rx/norm,rx,rz,s}
  }
  const cells=new Map(),cell=(i,j)=>i+32*j;
  for(let i=0;i<N;i++){
    const p=path[i],q=path[i+1];
    p.u=p.rx*p.tx+p.rz*p.tz;p.v=q.rx*p.tx+q.rz*p.tz;
    for(let k=(min(p.x,q.x)-2)>>3;k<=(max(p.x,q.x)+2)>>3;k++){
      for(let l=(min(p.z,q.z)-2)>>3;l<=(max(p.z,q.z)+2)>>3;l++){
        const key=cell(k,l);
        if(!cells.has(key))cells.set(key,[]);
        cells.get(key).push(i)
      }
    }
  }
  function floor(x,z){
    if(x<27||x>92||z>.74||z< -237.5)return null;
    if(z>=0)return abs(x-gate)<=pass?0:null;
    if(z<=-236)return abs(x-90)<=width(length)?-1.26:null;
    const near=cells.get(cell(x>>3,z>>3));
    if(!near)return null;
    for(let j=0;j<near.length;j++){
      const p=path[near[j]],ox=x-p.x,oz=z-p.z;
      const d=oz*p.tx-ox*p.tz;
      if(abs(d)>width(length))continue;
      const u=ox*p.tx+oz*p.tz-p.u*d,n=p.len+(p.v-p.u)*d;
      if(u< -1e-7||u>n+1e-7)continue;
      if(abs(d)>width(p.s+p.len*u/n))continue;
      return height(p,path[near[j]+1],u,n,d)
    }
    return null
  }
  return {path,length,A,width,at,floor,allowed:(x,z)=>floor(x,z)!=null}
}
