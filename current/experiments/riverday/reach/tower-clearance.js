// Meridian has a deep podium, two much wider winter gardens and a fluted
// crown. A footprint of its office cores leaves gaps more than 150 m high.
// Project the static, world-space architecture once, while building the city.
// Each half-metre square stores the top of its highest face, in decimetres.
import {meridian as M,road} from '../layout.js';
import {ridePath} from '../salon.js';
const {min,max,floor,ceil}=Math;
const scale=2,size=336,X=M.x-size/2/scale,Z=M.z-size/2/scale;
export function towerClearance(meshes,canopies=[]){
 const field=new Uint16Array(size*size);
 // Walk along horizontal strips through the triangle. Include thin edges
 // crossing a cell as well as its centre, so vertical fins cannot disappear.
 let left,right;
 function span(a,b,c,d,j){
    if(b>d){span(c,d,a,b,j);return}
    if(b>j+1||d<j)return;
    const slope=d>b?(c-a)/(d-b):0;
    const x0=a+max(0,j-b)*slope,x1=c-max(0,d-j-1)*slope;
    left=min(left,x0,x1);right=max(right,x0,x1)
 }
 function line(j,a,b,h){
    const start=max(0,floor(a)),end=min(size-1,floor(b));
    for(let k=j*size+start,last=j*size+end;k<=last;k++)if(field[k]<h)field[k]=h
 }
 for(const mesh of meshes){
    const id=mesh.userData.role;
    if(id!=='gold'&&id!=='gold-openings'&&id!=='meridian-life')continue;
    const geo=mesh.geometry,P=geo.getAttribute('position'),index=geo.index.array;
    for(let t=0;t<index.length;t+=3){
       const a=index[t],b=index[t+1],c=index[t+2];
       const h=ceil(10*(max(P.getY(a),P.getY(b),P.getY(c))+1.75));
       if(h<10*(road+42))continue;
       const u=(P.getX(a)-X)*scale,v=(P.getZ(a)-Z)*scale;
       const w=(P.getX(b)-X)*scale,y=(P.getZ(b)-Z)*scale;
       const s=(P.getX(c)-X)*scale,z=(P.getZ(c)-Z)*scale;
       const j0=max(0,floor(min(v,y,z))),j1=min(size-1,floor(max(v,y,z)));
       if(j0===j1){line(j0,min(u,w,s),max(u,w,s),h);continue}
       for(let j=j0;j<=j1;j++){
          left=size;right=-1;
          span(u,v,w,y,j);span(w,y,s,z,j);span(s,z,u,v,j);
          line(j,left,right,h)
       }
    }
 }
 // Leaf instances are animated. Allow for the full spread of their crowns.
 for(const tree of canopies){
    const x=(tree.x-X)*scale,j=(tree.z-Z)*scale,r=Math.ceil(5*tree.m*scale);
    const h=ceil(10*(tree.y+15*tree.m+1.75));
    for(let b=floor(j-r);b<=ceil(j+r);b++)line(b,x-r,x+r,h)
 }
 // Reserve the swept cabin, not just the two static side rails. The route
 // bends inwards with each setback and ends below the open roof.
 for(let h=road;h<M.lounge+1;h++){
    const c=(M.z+ridePath(min(h,M.lounge))-Z)*scale;
    for(let j=floor(c-5);j<=floor(c+5);j++)line(j,size/2-5,size/2+5,ceil((h+5.9)*10))
 }
 // A metre of lateral clearance also covers fast diagonal moves (the
 // controller substeps at most 1.43 m). Keep this out of the update loop.
 const row=new Uint16Array(size*size);
 for(let j=2;j<size-2;j++)for(let k=j*size+2;k<(j+1)*size-2;k++)
    row[k]=max(field[k-2],field[k-1],field[k],field[k+1],field[k+2]);
 for(let k=2*size;k<field.length-2*size;k++)
    field[k]=max(row[k-2*size],row[k-size],row[k],row[k+size],row[k+2*size]);
 return (x,z)=>{
    const i=floor((x-X)*scale),j=floor((z-Z)*scale);
    return i<0||j<0||i>=size||j>=size?0:field[i+j*size]*.1
 }
}
