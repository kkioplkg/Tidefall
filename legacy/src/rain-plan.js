// The public way lies between the original Exchange and Promenade towers,
// entirely within the island. Keep these edges shared by the floor and plan.
import {rainDoor as door,scales} from './weigh-plan.js';
const {abs,min,max,hypot}=Math;
export const rainLink={x:-266.55,z:-554.806,quay:-273.756,col:0x83f2d6,segments:[19,20]};
export const canopy={x:-235.358,z:-542.292,r:4.084};
export const atRainCourt=(x,z)=>x>rainLink.x&&insideCourt(x,z);
export const rainEntrance=[-235.617,-550.336];
const {x,z,quay}=rainLink,r=scales.opening,L=door.x-door.r,R=door.x+door.r;
export const courtEdges=[
   [L,door.inner],[R,door.inner],[R,-573.276],[-233.17,-565.448],[-233.09,-557.32],
   [-231.42,-553.288],[-227.156,-550.034],[-225.942,-545.808],[-226.45,-538.815],
   [-229.302,-535.101],[-236.55,-532.32],[-241.87,-534.66],[-249.39,-539.154],
   [-258.84,-543.648],[x,z+r],[x,z-r],[-263.255,z-r],[-258.938,-554.386],
   [-253.981,-549.357],[-249.31,-547.028],[-244.392,-547.683],[-239.463,-551.064],
   [-237.397,-554.53],[-237.463,-561.26],[-240.15,-567.953],[L,-573.46]
];
export const rainCourse=[
   [door.x,-591.83],[door.x,door.inner],[door.x,-573.41],[-235.634,-563.71],
   rainEntrance,[-240.08,-546.543],[-243.108,-543.895],[-248.864,-543.811],
   [-256.017,-546.847],[-264.31,z],[quay,z]
];
export const rims=courtEdges.map(([a,b],j)=>{
   const [c,d]=courtEdges[(j+1)%courtEdges.length],u=c-a,v=d-b;
   return {a,b,u,v,q:1/(u*u+v*v),p:[a,b],end:[c,d],j,gate:j===0||j===14}
});
export function insideCourt(x0,z0,margin=.453){
   if(x0<quay||x0> -225.9||z0<door.inner-.82||z0> -532.31)return false;
   if(z0<door.inner+.31&&abs(x0-door.x)<door.r-margin)return true;
   if(x0<x+.41&&abs(z0-z)<r-margin)return true;
   let inside=false;
   for(const {a,b,u,v,q,gate} of rims){
      const m=x0-a,n=z0-b;
      if((n<0)!==(n<v)&&m<u*n/v)inside=!inside;
      if(gate||margin<=0)continue;
      const f=min(1,max(0,(m*u+n*v)*q));
      if((m-u*f)**2+(n-v*f)**2<margin*margin)return false
   }
   return inside
}
