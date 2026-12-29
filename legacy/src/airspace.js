import * as T from 'three';

// Conservative roof map. Measure the real triangles after every district
// has been built, not the random seeds, screen depth or building centroids.
// One two-metre cell per roof sample. The south loop is a separate aperture.
// Extend the same conservative lattice to the northern berths. The
// open air below the 62nd-floor walk is a volume, not a solid column.
export const ceiling=372;
export const outOfBounds=(x,z)=>x>150||z>182||z< -933||
 x<Math.max(-404,-147+Math.min(z,0)*.557);
export function airspace(scene){
 const x0=-424,z0=-952,S=2,W=300,D=577;
 const high=new Uint16Array(W*D),soffit=new Uint16Array(W*D),rail=new Uint16Array(W*D);
 let hanging=false;
 const p=new T.Vector3(),q=new T.Vector3(),r=new T.Vector3();
 const mat=new T.Matrix4(),box=new T.Box3();
 const ix=x=>Math.floor((x-x0)/S),iz=z=>Math.floor((z-z0)/S);
 function stamp(l,h,b,u,y,low=y){
   if(y<5||y>470)return;
   let x=Math.max(0,ix(l)),X=Math.min(W-1,ix(h));
   let z=Math.max(0,iz(b)),Z=Math.min(D-1,iz(u));
   if(x>X||z>Z)return;
   const n=Math.ceil(y*8);
   for(let j=z;j<=Z;j++)for(let i=x;i<=X;i++){
    let a=j*W+i;
    if(hanging){
       const min=Math.floor(low*8);
       if(!soffit[a]||min<soffit[a])soffit[a]=min;
       if(n>rail[a])rail[a]=n
    }else if(n>high[a])high[a]=n
   }
 }
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
   if(!o.isMesh||o.isSkinnedMesh)return;
   // Glass can support a roof. A stationary bridge can live in the same
   // draw group as a working lift. Neither a fade nor a parent's animation
   // flag should change which structures exist when we first board.
   if(!o.userData.solidRoof&&!o.parent?.userData.solidRoof){
     if(o.material.transparent||o.material.depthWrite===false)return;
     for(let g=o;g;g=g.parent)if(g.userData.animated||g.name?.startsWith('Transit ·')||g.name==='Air corridors')return
   }
   if(o.name==='NADIR · phase gate')return;
   hanging=o.userData.bridgeVolume===true;
   const geom=o.geometry;if(!geom.boundingBox)geom.computeBoundingBox();
   const pos=geom.attributes.position,indices=geom.index?.array;
   const n=indices?.length||pos.count;
   if(o.isInstancedMesh){
     for(let i=0;i<o.count;i++){
       o.getMatrixAt(i,mat);mat.premultiply(o.matrixWorld);box.copy(geom.boundingBox).applyMatrix4(mat);
       stamp(box.min.x,box.max.x,box.min.z,box.max.z,box.max.y)
     }
     return
   }
   box.copy(geom.boundingBox).applyMatrix4(o.matrixWorld);
   if(box.max.y<5||ix(box.min.x)>=W||ix(box.max.x)<0||iz(box.min.z)>=D||iz(box.max.z)<0)return;
   const get=(point,i)=>point.fromBufferAttribute(pos,indices?indices[i]:i).applyMatrix4(o.matrixWorld);
   for(let i=0;i<n;i+=3){
     get(p,i);get(q,i+1);get(r,i+2);
     const top=Math.max(p.y,q.y,r.y);
     if(top<5)continue;
     stamp(Math.min(p.x,q.x,r.x),Math.max(p.x,q.x,r.x),Math.min(p.z,q.z,r.z),Math.max(p.z,q.z,r.z),top,Math.min(p.y,q.y,r.y))
   }
 });
 // Instanced leaves are animated. Reserve the branches separately.
 for(const t of scene.userData.atlasCity?.groves||[]){
   const r=t.size*.525;
   stamp(t.x-r,t.x+r,t.z-r,t.z+r,t.H+t.size*1.081)
 }
 // The top of a wind vane can rise above its rest mesh at full stroke.
 for(const {x,y,z,s} of scene.userData.atlasCity?.windGarden||[]){
   const r=1.35*s;
   stamp(x-r,x+r,z-r,z+r,y+1.071*s)
 }
 const floor=(x,z,pad=3.14)=>{
   const a=Math.max(0,ix(x-pad)),b=Math.min(W-1,ix(x+pad));
   const j=Math.max(0,iz(z-pad)),J=Math.min(D-1,iz(z+pad));
   let h=0;
   for(let zz=j;zz<=J;zz++)for(let xx=a;xx<=b;xx++)h=Math.max(h,high[zz*W+xx]);
   return Math.max(10.5,h/8+1.94)
 };
 const overpass=(x,y,z,pad=3.14)=>{
   if(y<200||z> -494+pad||z< -640-pad||x< -278-pad||x> -99+pad)return false;
   const a=Math.max(0,ix(x-pad)),b=Math.min(W-1,ix(x+pad));
   const j=Math.max(0,iz(z-pad)),J=Math.min(D-1,iz(z+pad));
   for(let zz=j;zz<=J;zz++)for(let xx=a;xx<=b;xx++){
     const k=zz*W+xx;
     if(rail[k]&&y>soffit[k]/8-4.8&&y<rail[k]/8+3.41)return true
   }
   return false
 };
 const valid=(x,y,z,pad=3.14)=>{
   if(outOfBounds(x,z)||y>ceiling||overpass(x,y,z,pad))return false;
   if(z>129&&z<158&&Math.abs(x)<48){
     const rho=Math.hypot(x,y-60);
     if(rho<18.1)return true;
     if(rho<40||y<46)return false;
   }
   return y>=floor(x,z,pad)
 };
 return {valid,floor,overpass}
}
