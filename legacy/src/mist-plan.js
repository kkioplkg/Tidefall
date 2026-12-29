// Catchment survey in metres. Azimuths start at the south and
// increase eastward. Each gap serves a real crossing in the garden.
const {PI,sin,cos,hypot,sqrt,min,max,ceil}=Math;
const tau=PI*2,teal=0x56e4c2,petal=0xec9585;
export const fans=[
  [-181,-900,13.56,19.49,teal],
  [-222,-899,11.72,14.37,petal],
  [-159,-884,8.97,11.87,0x9acaff]
];

export const bowl=(i)=>.973+fans[i][2]*3.463/13.56;

// Tapered planting shelves and water steps under the three umbrellas.
// [umbrella, arc limit pair, extra reach, height, inside radius change]
export const shells=[
   [0, 14, 63, 3.131,.987, .018],
   [0,102,161, 3.715,1.316,.128],
   [0,192,251, 3.06, 1.173,.492],
   [0,291,332, 2.938,.779,.744],
   [1, 13, 65, 2.775,.997,.319],
   [1,108,172, 3.175,1.343,.16],
   [1,203,241, 2.328,1.054,.127],
   [1,288,347, 3.21, .783,.159],
   [2, 30, 91, 2.321,.917,.172],
   [2,121,156, 2.514,1.317,.193],
   [2,209,256, 3.027,1.081,.293],
   [2,282,321, 2.371,.764,.089]
];
export function rim(id,t,k){
 const [i,s,e,w,H,d]=shells[id],[x,z]=fans[i];
 const a=(s+(e-s)*t)*PI/180;
 const wave=sin(PI*t);
 const along=.16+.84*wave**.66;
 const r=bowl(i)+3.143+d+.153*cos(t*tau+id)+.184*sin(2*tau*t+1.322*id)
       +k*along*w*(.9+.157*sin(t*tau+2.14*id));
 return [x+sin(a)*r,z+cos(a)*r]
}
export const steps=18;
export const meanders=shells.map((row,id)=>[0,1].flatMap(k=>Array.from({length:steps+1},(_,i)=>rim(id,k?1-i/steps:i/steps,k))));

// An accessible inlaid channel starts in the broad gap between each
// pair of planted crescents. The tree roots and valve remain clear.
export const links=[
 [[-182.617,-893.028],[-182.306,-889.559],[-180.006,-885.827],[-178.313,-880.056],[-177.641,-873.997],[-177.351,-866.638],[-176.51,-860.66],[-176.511,-854.63]],
 [[-188.101,-899.883],[-191.948,-899.349],[-195.719,-897.418],[-198.549,-892.645],[-202.164,-886.366],[-207.431,-886.188],[-210.251,-887.383],[-210.947,-890.816],[-211.882,-895.752],[-215.435,-898.621]],
 [[-173.881,-899.753],[-170.337,-899.63],[-164.422,-899.842],[-160.374,-897.478],[-159.28,-894.767],[-158.822,-890.011]]
];
function channel(q){
 let L=0,last=null;
 const steps=[];
 for(let j=1;j<q.length;j++){
    const a=q[j-2]||q[0],b=q[j-1],c=q[j],d=q[j+1]||c;
    const n=ceil(hypot(b[0]-c[0],b[1]-c[1])*1.984);
    for(let k=j===1?0:1;k<=n;k++){
        const t=k/n,m=t*t;
        const p=i=>b[i]+.5*((c[i]-a[i])*t+(2*a[i]-5*b[i]+4*c[i]-d[i])*m
           +(-a[i]+3*b[i]-3*c[i]+d[i])*m*t);
        const x=p(0),z=p(1);
        if(last)L+=hypot(last[0]-x,last[1]-z);
        steps.push(last=[x,z,L])
    }
 }
 const edge=steps.map(([x,z],i)=>{
    const [a,b]=steps[i-1]||steps[i],[u,v]=steps[i+1]||steps[i],f=1/hypot(u-a,v-b);
    return [(b-v)*f,(u-a)*f]
 });
 const point=(i,r=0)=>[steps[i][0]+edge[i][0]*r,steps[i][1]+edge[i][1]*r];
 return {steps,edge,L,point}
}
export const canals=links.map(channel);
