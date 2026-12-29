// The windward shore has half-metre samples around the beach. In town
// they are much smaller than a pixel. Join distant strips into a few
// ribbons, retaining all four boundary polylines and the original normals.
// Only the renderer uses these patches, never height tests or navigation.
import * as T from 'three';
const {min,abs,round,floor,max}=Math;
const parts={position:3,normal:3,style:2,uv:2,tint:3};
function patch(){
 const data=Object.fromEntries(Object.keys(parts).map(k=>[k,[]]));
 return {data,indices:[],original:[],north:-Infinity}
}

export function reduce(g,r,rows,s,target){
 const cols=r-1,a=g.attributes,index=new Int32Array(a.position.count).fill(-1);
 const {data,indices}=target;
 const keep=i=>{
    if(index[i]!==-1)return index[i];
    index[i]=data.position.length/3;
    for(const k in parts){
       const w=parts[k],v=a[k].array;
       for(let j=0;j<w;j++)data[k].push(v[w*i+j])
    }
    return index[i]
 };
 // Aim for 8–20 m across the bank. Very unequal rectangles are
 // subdivided along the denser axis only.
 const xyz=a.position.array;
 const width=abs(xyz[cols*3]-xyz[0]),depth=abs(xyz[rows*r*3+2]-xyz[2]);
 const step=(n,length)=>min(10,max(1,round(n*16/max(1,length))));
 const sx=step(cols,width),sy=step(rows,depth);
 const tri=(i,j,k)=>{
    if(s===1)indices.push(keep(i),keep(k),keep(j));
    else indices.push(keep(i),keep(j),keep(k))
 };
 for(let y=0;y<rows;y+=sy){
    const Y=min(y+sy,rows);
    for(let x=0;x<cols;x+=sx){
       const X=min(x+sx,cols);
       const p=y*r+x,q=y*r+X,u=Y*r+x,v=Y*r+X;
       // Split only a boundary edge, using its opposite corner as a
       // fan centre. At corners two edges of a triangle may need splits.
       const fill=(i,j,k,a,b)=>{
          if(!a&&!b){tri(i,j,k);return}
          if(a){
             const n=X-x,d=(j-i)/n;
             for(let h=1;h<n;h++)tri(i+h*d,i+(h+1)*d,k);
             j=i+d
          }
          const n=b?Y-y:1,d=(k-i)/n;
          for(let h=0;h<n;h++)tri(i+h*d,j,i+(h+1)*d)
       };
       fill(p,q,u,y===0,x===0);
       fill(v,u,q,Y===rows,X===cols)
    }
 }
}
export function distantFields(p){
 const strips=new Map();
 function add(o,r,n,s,end){
    const key=floor((end+9)/878);
    if(!strips.has(key))strips.set(key,patch());
    const t=strips.get(key);
    reduce(o.geometry,r,n,s,t);
    t.original.push(o);t.north=max(t.north,end)
 }
 function finish(){
    for(let {data,indices,original,north} of strips.values()){
       const g=new T.BufferGeometry();
       for(let k in parts)g.setAttribute(k,new T.Float32BufferAttribute(data[k],parts[k]));
       g.setIndex(indices);g.computeBoundingSphere();g.name='Across the plain';
       const proxy=p.add(g,{role:'distant shore',material:p.soil,cast:false});
       // Keep high oblique aerial views, the headland and all of the
       // estuary walk on full resolution. A small deadband avoids thrashing.
       let old;
       p.ticks.push(()=>{
          const c=p.camera.position,far=c.z-north;
          const reduced=far>(old?1470:1500)&&c.y<300;
          if(reduced===old)return;
          proxy.visible=reduced;
          for(let o of original)o.visible=!reduced;
          old=reduced
       })
    }
    strips.clear()
 }
 return {add,finish}
}
