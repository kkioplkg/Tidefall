// Occluders are measured as part of the construction, before any view
// is chosen. Use only continuous opaque surfaces. In particular, a door
// or an unlit pane must not behave like a whole closed building.
import {precinct} from './auric-plan.js';
import {bounds,datum} from './north-plan.js';
import {piers} from './waterfront-plan.js';
const {min,max,abs}=Math;
export function opaque(scene){
 const data=scene.userData;
 if(!data.northWalls)data.northWalls=[];
 const spans=data.northWalls;
 return (a,b,low,high)=>{
    if(high<=low+.1||hypot2(b[0]-a[0],b[1]-a[1])<.03)return;
    spans.push([a[0],a[1],b[0],b[1],low,high])
 }
}
const hypot2=(x,y)=>x*x+y*y;
const rect=(x,X,z,Z)=>[[x,z],[X,z],[X,Z],[x,Z]];
// Clip a convex polygon by a half-plane in the horizontal x,z plane.
function cut(p,A,B,C){
 const q=[];
 let a=p[p.length-1],u=A*a[0]+B*a[1]+C;
 for(const b of p){
    const v=A*b[0]+B*b[1]+C;
    if((v>=0)!==(u>=0)){
       const t=u/(u-v);
       q.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
    }
    if(v>=0)q.push(b);
    a=b;u=v
 }
 return q
}
function area(p){
 let total=0,a=p[p.length-1];
 for(const b of p){total+=a[0]*b[1]-a[1]*b[0];a=b}
 return total
}
// Subtract a convex occluded quadrilateral, keeping the exterior
// fragments separate. Each unhandled fragment is a reason to draw.
function remove(list,shape){
 const next=[],sign=area(shape)>0?1:-1;
 const half=[];
 let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity;
 for(let j=0;j<shape.length;j++){
   const a=shape[j],b=shape[(j+1)%shape.length];
   x=min(x,a[0]);z=min(z,a[1]);X=max(X,a[0]);Z=max(Z,a[1]);
   const dx=(b[0]-a[0])*sign,dz=(b[1]-a[1])*sign;
   half.push([-dz,dx,dz*a[0]-dx*a[1]])
 }
 outer:for(let p of list){
   let l=Infinity,b=Infinity,r=-Infinity,t=-Infinity;
   for(const [u,v]of p){l=min(l,u);r=max(r,u);b=min(b,v);t=max(t,v)}
   if(l>X||r<x||b>Z||t<z){next.push(p);continue}
   for(const [A,B,C]of half){
     if(A*(A>=0?r:l)+B*(B>=0?t:b)+C<0){next.push(p);continue outer}
   }
   for(const [A,B,C]of half){
     let lo=Infinity,hi=-Infinity;
     for(let i=0;i<p.length;i++){
       const d=A*p[i][0]+B*p[i][1]+C;
       lo=min(lo,d);hi=max(hi,d)
     }
     if(lo>=0)continue;
     if(hi<=0){next.push(p);continue outer}
     const q=cut(p,-A,-B,-C);
     if(q.length>=3&&abs(area(q))>1e-8)next.push(q);
     p=cut(p,A,B,C);
     if(p.length<3)continue outer
   }
 }
 return next
}
export function waterSight(scene){
 const walls=scene.userData.northWalls||[];
 const {left:l,right:r,front:f,back:b}=precinct;
 // The two mica slabs share an edge. Their exact dimensions matter
 // when looking across the parapet from the train or the first stair.
 const plates=[
    [-223,-51,-451,-396,4.6],[l,r,b,f,4.6],
    [-242,-36,-530.28,-446.404,2.108],
    [-248.5,-223.5,-457.92,-399.92,2.06],[-50,-28,-500,-404,2.06],
    [-156,-34,-414.41,-355.59,1.497]
 ];
 // Same three solid slabs as groundWorks(). Use planes just INSIDE
 // the stone. A glimpse of the harbour at either outer edge still wins.
 const ground=[],rim=[];
 const {l:west,r:east,n:tail,s:head}=bounds;
 const [L,R,N]=piers;
 for(const [x,X,z,Z] of [[west,east,tail,N],[west,L,N,head],[R,east,N,head]]){
    ground.push([x+.02,X-.02,z+.02,Z-.02,datum-.044]);
    const p=rect(x+.032,X-.032,z+.032,Z-.032);
    for(let i=0;i<4;i++)rim.push([...p[i],...p[(i+1)%4],datum-5.547,datum-.059])
 }
 const spans=[];
 for(const [x,X,z,Z,h]of plates.slice(0,2)){
    const p=rect(x,X,z,Z);
    for(let i=0;i<4;i++)spans.push([...p[i],...p[(i+1)%4],-1.599,h-.023])
 }
 // Put broad, full-height screens first. Small fragments left by a
 // stepped façade can then be eliminated without a fine screen grid.
 spans.push(...walls.slice().sort((a,b)=>hypot2(b[2]-b[0],b[3]-b[1])-hypot2(a[2]-a[0],a[3]-a[1])));
 const harbour=spans.filter(q=>max(q[1],q[3])> -567);
 const park=rim.concat(spans.filter(q=>min(q[1],q[3])< -567));
 // The sea behind the north district can also be hidden by the two
 // permanent city plinths. Keep every screen inside its closed box:
 // meridian.js (172 x 9.795 x 55), auric-ward.js (206 x 3.583 x 83.917).
 // The road cap overlaps its own face in projection. The tunnel beneath
 // the adjacent pedestrian extension remains open.
 ground.push([-241.94,-36.06,-530.22,-446.48,2.032]);
 park.push([-222.94,-450.94,-51.06,-450.94,-3.8,4.502],
           [-222.96,-396.04,-51.04,-396.04,-3.89,4.562],
           [-241.97,-530.24,-36.03,-530.24,-1.425,2.063]);
 // Count only the uninterrupted high panels already registered for the
 // waterfront. Keep a small inset at corners and at the lintels.
 for(const [a,b,c,d,lo,hi] of harbour){
   if(lo<2||hi-lo<=5||Math.min(b,d)< -567||Math.max(b,d)>=-390)continue;
   const x=(c-a)*.001,z=(d-b)*.001;
   park.push([a+x,b+z,c-x,d-z,lo+.011,hi-.011])
 }
 function sees(camera,vp,stream=false){
   const {x,y,z}=camera.position;
   const north=z< -570&&z>=tail&&x>=west&&x<=east&&scene.userData.atlasCity;
   if(y<4.718||y>35||camera.near>.15)return true;
   if(!north&&(stream||z> -389||z< -553||x< -227||x> -47))return true;
   let p=rect(-700,700,-510,0);
   const e=vp.elements;
   for(const i of [0,1,2])for(const s of [-1,1]){
      const a=e[3]+s*e[i],b=e[11]+s*e[8+i],c=e[15]+s*e[12+i]-4*(e[7]+s*e[4+i]);
      p=cut(p,a,b,c+.0001);
      if(!p.length)return false
   }
   let left=[p];
   const ratio=h=>(y+4)/(y-h);
   const at=(a,b,k)=>[x+(a-x)*k,z+(b-z)*k];
   for(const [a,A,c,C,h]of north?ground:plates){
     const k=ratio(h);
     left=remove(left,[at(a,c,k),at(A,c,k),at(A,C,k),at(a,C,k)]);
     if(!left.length)return false
   }
   // From the north all surviving water lies at positive relative Z.
   // A ray towards it stays inside this horizontal wedge. Each side is
   // linear in (x,z), so rejecting both wall ends also rejects its middle.
   let leftSlope=Infinity,rightSlope=-Infinity;
   if(north)for(const polygon of left)for(const [X,Z] of polygon){
      const slope=(X-x)/(Z-z);
      leftSlope=min(leftSlope,slope);rightSlope=max(rightSlope,slope)
   }
   for(const [a,c,A,C,lo,hi]of north?park:harbour){
     if(lo>y-.01||hi< -3.98)continue;
     if(north&&(max(c,C)<=z||
        a-x<leftSlope*(c-z)-.002&&A-x<leftSlope*(C-z)-.002||
        a-x>rightSlope*(c-z)+.002&&A-x>rightSlope*(C-z)+.002))continue;
     const d=(a-x)*(C-c)-(A-a)*(c-z);
     if(d*d<.0625*hypot2(A-a,C-c))continue;
     const near=ratio(max(-3.98,lo)),far=ratio(min(y-.001,hi));
     if(near>=far)continue;
     left=remove(left,[at(a,c,near),at(A,C,near),at(A,C,far),at(a,c,far)]);
     if(!left.length)return false;
     if(left.length>84)return true
   }
   return true
 }
 return sees
}
// For the draw lists, test all the corners of a batch against a single
// solid panel. Project an eye-to-box ray through the plane of the panel.
// In local metre coordinates, d is its perpendicular depth and k is the
// distance to the panel. A ray reaches the wall at fraction k/d.
// Each of the tests below is linear, so the worst corner can be chosen
// by sign. No occlusion buffer, resolution threshold or previous camera.
export function streetScreens(scene){
 const walls=[];
 for(let [a,b,x,z,lo,hi]of scene.userData.northWalls||[]){
   const l=Math.hypot(x-a,z-b);
   if(l<.76||hi-lo<.49)continue;
   const box={min:{x:min(a,x),y:lo,z:min(b,z)},max:{x:max(a,x),y:hi,z:max(b,z)}};
   walls.push({a,b,l,u:(x-a)/l,v:(z-b)/l,lo,hi,box})
 }
 walls.sort((a,b)=>b.l*(b.hi-b.lo)-a.l*(a.hi-a.lo));
 const cuts=new Float64Array(walls.length*9);
 let n=0,ex,ey,ez;
 function focus(camera,f,kind){
    const p=camera.position;
    n=0;ex=p.x;ey=p.y;ez=p.z;
    const park=ez<= -548&&ez>=bounds.n-5&&ex>=bounds.l-5&&ex<=bounds.r+5;
    if(ey>69||ey< -35||camera.near>.15)return;
    if(!park&&(ex< -225||ex> -49||ez< -536||ez> -394))return;
    for(let j=0;j<walls.length;j++){
       const {a,b,u,v,l,lo,hi,box}=walls[j];
       if(!park&&box.max.z< -567)continue;
       if(park&&box.min.z> -567&&hi-lo<1.2)continue;
       const bottom=kind==='north'?max(lo,4.678):lo;
       if(hi<bottom+.46||!f.intersectsBox(box))continue;
       const x=a-ex,z=b-ez,r=u*x+v*z,s=u*z-v*x;
       const k=abs(s);
       if(k<.57||(l*(hi-bottom)<.00117*(x*x+z*z)))continue;
       const nx=s>0?-v:v,nz=s>0?u:-u;
       cuts[n++]=nx;cuts[n++]=nz;cuts[n++]=k;
       cuts[n++]=k*u-r*nx;cuts[n++]=k*v-r*nz;
       cuts[n++]=(r+l)*nx-k*u;cuts[n++]=(r+l)*nz-k*v;
       cuts[n++]=bottom-ey;cuts[n++]=hi-ey
    }
 }
 function behind(box){
    if(!n)return false;
    const a=box.min.x-ex,b=box.max.x-ex,c=box.min.z-ez,d=box.max.z-ez;
    const h=box.min.y-ey,H=box.max.y-ey;
    if(a<=0&&b>=0&&c<=0&&d>=0)return false;
    for(let j=0;j<n;j+=9){
       const x=cuts[j],z=cuts[j+1],k=cuts[j+2];
       const near=x*(x>0?a:b)+z*(z>0?c:d);
       if(near<k+.08)continue;
       const l=cuts[j+3],m=cuts[j+4];
       if(l*(l>0?a:b)+m*(m>0?c:d)<.018*k)continue;
       const u=cuts[j+5],v=cuts[j+6];
       if(u*(u>0?a:b)+v*(v>0?c:d)<.018*k)continue;
       const far=x*(x>0?b:a)+z*(z>0?d:c);
       const low=cuts[j+7],top=cuts[j+8];
       if(k*h-low*(low>0?far:near)<.018*k)continue;
       if(top*(top>0?near:far)-k*H<.018*k)continue;
       return true
    }
    return false
 }
 return {focus,behind}
}
