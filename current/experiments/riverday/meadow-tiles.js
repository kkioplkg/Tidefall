// Narrow survey strips are useful for planting and sampling height, but
// a single one can span both edges of the screen. Repack unchanged quads
// into compact render tiles after the slopes and lighting normals are set.
import * as T from 'three';

export function meadowTiles(strips){
 // The plain is wider across the river than along the walking route.
 // Each tile fits several cuts of both banks and has its own culling box.
 const width=576,length=704,tiles=new Map();
 for(const geo of strips){
    const index=geo.index.array,pos=geo.attributes.position;
    // Each pair of triangles belongs to one quad. Keep winding, UVs
    // and shared normals, including both edges of adjacent survey strips.
    const byTile=new Map();
    for(let i=0;i<index.length;i+=6){
       const a=index[i],x=Math.floor(pos.getX(a)/width),z=Math.floor(pos.getZ(a)/length);
       const key=x+' / '+z;
       let starts=byTile.get(key);
       if(!starts){
          if(!tiles.has(key))tiles.set(key,[]);
          starts=[];byTile.set(key,starts);tiles.get(key).push({geo,starts})
       }
       starts.push(i)
    }
 }
 const result=[];
 for(const parts of tiles.values()){
    const geom=new T.BufferGeometry(),ids=[];
    let count=0;
    for(const part of parts){
       const {geo,starts}=part,index=geo.index.array;
       const map=new Int32Array(geo.attributes.position.count).fill(-1);
       part.vertices=[];
       for(const start of starts)for(let j=0;j<6;j++){
          const old=index[start+j];
          if(map[old]===-1){map[old]=count++;part.vertices.push(old)}
          ids.push(map[old])
       }
    }
    for(const name of Object.keys(parts[0].geo.attributes)){
       const dim=parts[0].geo.attributes[name].itemSize;
       const dest=new Float32Array(count*dim);
       let i=0;
       for(const {geo,vertices} of parts){
          const src=geo.attributes[name].array;
          for(const old of vertices)for(let n=0;n<dim;n++)dest[i++]=src[old*dim+n]
       }
       geom.setAttribute(name,new T.BufferAttribute(dest,dim))
    }
    geom.setIndex(ids);geom.computeBoundingSphere();geom.name='The open country';
    result.push(geom)
 }
 return result
}
