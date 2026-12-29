// All coordinates in metres, +x east and -z north. No dependency on the
// renderer: the road, collision solver, guide and atlas use these same curves.
import {chord,banks,road} from '../layout.js';
import {ease} from '../weather.js';
const {PI,sin,cos,hypot,ceil,floor,abs,min,max}=Math;
export const bridge=chord([-985,-2172],[-1225,-2044],3.75);
const B=bridge;
export const deckHeight=s=>road+.036+7.85*sin(PI*max(0,min(1,s/B.len)))**2;
export const ribbon=(s,u=0,y=0)=>B.p(s,deckHeight(s)+y,u);
export function riverBridge(x,z){
 if(x> -938||x< -1262||z> -1997||z< -2203)return null;
 const [s,u]=B.uv(x,z);
 if(s<0||s>B.len)return null;
 return [s,u]
}
export const width=s=>B.half+1.76*ease(28,13,abs(s-.5*B.len));
export function quilt(nodes,span=7){
 const pts=[];
 for(let i=0;i<nodes.length-1;i++){
   const a=nodes[max(0,i-1)],b=nodes[i],c=nodes[i+1],d=nodes[min(i+2,nodes.length-1)];
   const D=hypot(b[0]-c[0],b[1]-c[1]);
   const u=D/(D+hypot(b[0]-a[0],b[1]-a[1])),w=D/(D+hypot(c[0]-d[0],c[1]-d[1]));
   const count=ceil(D/span);
   for(let j=0;j<count;j++){
     const t=j/count,f=1-t,s=t*t*(3-2*t);
     pts.push(b.map((value,k)=>value+(c[k]-value)*s+t*f*((c[k]-a[k])*u*f-(d[k]-value)*w*t)))
   }
 }
 pts.push(nodes.at(-1));
 return pts
}
const first=t=>[banks(-t)[1]+3.478,-t];
const streetEnd=[1716.4,1753.3,1790.1,1810,1818,1826.99].map(first);
// Optional branches still have entrances at both ends. End tangents of
// the approaches line up with the centre of the crossing.
export const crossing=Array.from({length:39},(_,i)=>B.at(i*B.len/38));
export const approach=streetEnd.concat(quilt([
 [-873.4,-1834],[-875.1,-1850],[-877,-1874],[-888,-1915],[-897,-1945],
 [-899,-1982],[-916,-2031],[-927,-2078],[-934,-2125],[-929,-2161],
 [-939,-2187],[-957,-2186.934],B.at(0)
]));
export const outwalk=[B.at(B.len),[-1258,-2026.4],[-1282,-2024],[-1316,-2048],[-1347,-2090],
 [-1406,-2166],[-1498,-2219],[-1569,-2312],[-1609,-2347],[-1662,-2431],
 [-1672,-2492],[-1652,-2586],[-1644,-2644],[-1674,-2700],[-1734,-2776],
 [-1744,-2855],[-1717,-2975],[-1741,-3050],[-1765,-3153],[-1791,-3219],
 [-1833,-3277],[-1962,-3364],[-2052,-3434],[-2108,-3499],[-2246,-3538],
 [-2322,-3561],[-2384,-3622],[-2429,-3656],[-2508,-3698],[-2581,-3729],
 [-2619,-3761],[-2643,-3773],[-2660,-3784],[-2677,-3792],[-2679.4,-3801.75]];
export const toFields=quilt(outwalk);
export const westwalk=quilt([[-2677,-3792],[-2717,-3787],[-2757,-3771],[-2792,-3763],
 [-2872,-3776],[-2960,-3794],[-3044,-3826],[-3161,-3868],[-3258,-3936],[-3356,-4004],
 [-3412,-4043],[-3459,-4061],[-3478,-4079],[-3480,-4091]]);
const crest=quilt([[-3459,-4061,56.23],[-3495,-4055,58.35],[-3550,-4033,59.26],[-3622,-4011,47.7],
 [-3680,-3982,42.33],[-3751,-3994,36.45],[-3819,-4043,33.81],[-3909,-4167,43.631],[-3967,-4230,50.7],
 [-3981,-4280,52.03],[-3995,-4326,49.72],[-3992,-4343,49.616]],5);
export const beyond=crest.map(([x,z])=>[x,z]);
export const fromCity=approach.concat(crossing.slice(1),toFields.slice(1));
export const beachwalk=quilt([[-2679.4,-3801.75],[-2676,-3817],[-2680,-3825],[-2693,-3845.31]],3);
export const inlandwalk=quilt([[-2643,-3773],[-2631,-3791]],5);
const bendWalk=quilt([[-2246,-3538],[-2251,-3528],[-2256,-3513]],5);
export const travelLines=[fromCity,westwalk,beyond,beachwalk,inlandwalk,bendWalk];
const tile=24,table=new Map();
const cell=(x,z)=>x*4096+z;
export const tracks=[approach.slice(streetEnd.length-1),toFields.slice(0,-2),westwalk,beyond,bendWalk];
for(const chain of tracks){
 for(let i=1;i<chain.length;i++){
   const [x,z]=chain[i-1],[X,Z]=chain[i],dx=X-x,dz=Z-z,k=1/(dx*dx+dz*dz);
   const item={x,z,dx,dz,k,profile:chain===beyond?[crest[i-1][2],crest[i][2]]:null};
   for(let a=floor((min(x,X)-18)/tile);a<=floor((max(x,X)+18)/tile);a++)
     for(let b=floor((min(z,Z)-18)/tile);b<=floor((max(z,Z)+18)/tile);b++){
       const h=cell(a,b);
       if(!table.has(h))table.set(h,[]);
       table.get(h).push(item)
     }
 }
}
export function crownGrade(x,z,h){
 const bin=table.get(cell(floor(x/tile),floor(z/tile)));
 if(!bin)return h;
 let lowest=400,height=h;
 for(const L of bin){
   if(!L.profile)continue;
   const u=x-L.x,w=z-L.z,t=max(0,min(1,(L.dx*u+L.dz*w)*L.k));
   const d=(u-t*L.dx)**2+(w-t*L.dz)**2;
   if(d>=lowest)continue;
   lowest=d;height=(1-t)*L.profile[0]+t*L.profile[1]
 }
 return h+(height-h)*ease(18,4,Math.sqrt(lowest))*.984
}
export function verge(x,z,signed=false){
 const bin=table.get(cell(floor(x/tile),floor(z/tile)));
 if(!bin)return 100;
 let best=400,sign=1;
 for(const L of bin){
   const u=x-L.x,w=z-L.z;
   const t=max(0,min(1,(L.dx*u+L.dz*w)*L.k));
   const d=(u-t*L.dx)**2+(w-t*L.dz)**2;
   if(d<best){best=d;sign=L.dx*w<L.dz*u?-1:1}
 }
 return (signed?sign:1)*Math.sqrt(best)
}
export const northSide=(x,z)=>z< -1827&&z>= -4940&&x>= -4720&&x<=610;
export function countryLabel({x,z,place}){
 if(place==='crossing')return ['风弦桥','THE LYRE'];
 if(z> -1827)return null;
 if(hypot(x+3992,z+4352)<126)return ['西岬航标','THE WEST LIGHT'];
 if(x< -3010)return ['长风岬','WESTER HEAD'];
 if(z>-2220)return ['北岸步道','NORTH BANK'];
 if(z> -3180)return [x< -1420?'银汊原':'河网湿地',x< -1420?'SILVER BRAIDS':'THE CHANNELS'];
 if(z> -3600&&x>-2890)return ['回流湖','OXBOW'];
 if(z< -3838&&x< -2460&&x> -2780)return ['浅滩','TIDAL SANDS'];
 return ['河口草甸','LINN    /    TIDAL MEADOW']
}
