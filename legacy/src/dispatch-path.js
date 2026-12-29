// Bronze seams in the pavement. Mitred joints leave the colour on
// the same side through each turn. Blades also encode the direction
// for anyone who cannot distinguish lavender and green.
import {metal,brass,tin,iron,lit,light,either} from './north-engine.js';
import {datum as y} from './north-plan.js';
import {mosaic} from './north-type.js';
import {spur,gardenLink} from './dispatch-plan.js';
const violet=0xbaafff,mint=0x6bffcf,cream=0xffd594;
const {hypot}=Math;
function side(a,b){
 const dx=b[0]-a[0],dz=b[1]-a[1],L=hypot(dx,dz);
 return [-dz/L,dx/L]
}
function turn(path,i){
 const a=path[i-1],b=path[i],c=path[i+1];
 if(!a)return side(b,c);
 if(!c)return side(a,b);
 const [u,v]=side(a,b),[U,V]=side(b,c),s=1/(1+u*U+v*V);
 return [(u+U)*s,(v+V)*s]
}
// The deck has an extra tenth of a metre. Hide the step inside a
// bronze sleeve at the last flush board on the paved shore.
function track(kit,h,d,path,branch){
 const offsets=path.map((p,i)=>turn(path,i));
 for(let j=1;j<path.length;j++){
    const [x,z]=path[j-1],[X,Z]=path[j],L=hypot(X-x,Z-z);
    const deck=branch?j===1:j<4;
    const H=y+(deck?.139:branch?.062:.09);
    const [u,v]=offsets[j-1],[U,V]=offsets[j];
    const p=(k,l,Y=0)=>[x+(X-x)*k+l*(u+(U-u)*k),H+Y,z+(Z-z)*k+l*(v+(V-v)*k)];
    const n=Math.ceil(L/1.434);
    for(const s of either){
       if(branch&&s===1)continue;
       const t=branch?0:.349*s,b=branch?cream:s>0?violet:mint;
       const base=deck?-.071:-.038;
       const [ax,h0,az]=p(0,t,base),[bx,,bz]=p(1,t,base);
       h.strip([ax,az],[bx,bz],h0,deck?.137:.071,.143,branch?brass:tin);
       // Even with distance detail off, the tint continues to the far intersection.
       h.trim(p(0,t),p(1,t),branch?.049:.071,lit(b,branch?1.049:1.152),light);
       for(let i=0;i<n;i++){
          const a=(i+.5)/n,c=.195/L;
          if(branch){
             const tip=p(a,0,.018),L=p(a+c,-.081,.017),R=p(a+c,.081,.017);
             const base=p(a+c*1.36,0,.017);
             d.q(tip,L,base,R,lit(cream,1.37),light)
          }else if(i%3===1){
             for(let k of either)d.trim(p(a-s*c,t+.107*k,.016),p(a,t,.016),.042,lit(b,1.528),light)
          }else d.trim(p(a+.027/L,t-.077,.015),p(a-.027/L,t+.077,.015),.041,brass)
       }
    }
    const [a,,b]=p(.45,0);
    kit.pool(a,b,branch?cream:mint,3.122,3.201,.213)
 }
}
function tile(h,from,to,id,w,H){
 const [x,z]=from,angle=Math.atan2(x-to[0],z-to[1]);
 h.place(x,y,z,angle,()=>{
   h.box(0,H-.029,0,w+.178,.051,w*.25+.139,brass);
   h.box(0,H-.006,0,w+.09,.028,w*.25+.076,iron,metal)
 });
 mosaic(h,id,y+H+.014,from,to,w,w*.25,1.191)
}
export function dispatchPath(kit,h,d){
 track(kit,h,d,spur,false);
 track(kit,h,d,gardenLink,true);
 // On opposite sides. The legible tile gives the correct destination
 // when read forward in each lane.
 tile(h,[-153.99,-847.206],spur[4],'toSeam',1.976,.115);
 tile(h,[-146.431,-855.832],spur[5],'ntern',2.109,.121);
 tile(h,[-118.487,-871.651],spur[7],'ntern',1.74,.117);
 tile(h,[-163.142,-852.815],gardenLink[1],'wheelStamp',1.937,.095)
}
