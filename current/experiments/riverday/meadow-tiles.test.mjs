// Run with node. A strip can cross a cell boundary in either direction.
// Compare every corner in triangle order, not just the number of indices.
import * as T from 'three';
import assert from 'node:assert/strict';
import {meadowTiles} from './meadow-tiles.js';

function strip(z0,side){
 const mesh=new T.BufferGeometry(),pos=[],tint=[],uv=[],style=[],ids=[];
 for(let v=0;v<=3;v++){
    const z=z0+v*15;
    for(let i=0;i<=6;i++){
       const x=side*(541+i*17+v*4);
       pos.push(x,Math.sin(x*.2)+v,z);
       tint.push(.32,i/12,v/6);style.push(28,i+v/10);uv.push(x,z);
       if(i<6&&v<3){
          const u=i+v*7;
          if(side>0)ids.push(u,u+7,u+1,u+1,u+7,u+8);
          else ids.push(u,u+1,u+7,u+1,u+8,u+7)
       }
    }
 }
 for(const [k,data,size] of [['position',pos,3],['tint',tint,3],['style',style,2],['uv',uv,2]])
    mesh.setAttribute(k,new T.Float32BufferAttribute(data,size));
 mesh.setIndex(ids);mesh.computeVertexNormals();
 return mesh
}
function triangles(meshes){
 const out=[];
 for(const g of meshes){
    const index=g.index.array;
    assert.equal(index.length%6,0);
    for(let i=0;i<index.length;i+=6){
       const row=[];
       for(let j=i;j<i+6;j++){
          const at=index[j];
          for(const key of ['position','normal','uv','style','tint']){
             const {array,itemSize:n,count}=g.attributes[key];
             assert.ok(at<count);
             row.push(...array.subarray(at*n,at*n+n))
          }
       }
       out.push(row.join('/'))
    }
 }
 return out.sort()
}
const input=[strip(-2142,1),strip(-2097,1),strip(-2142,-1),strip(-2097,-1)];
const before=triangles(input),tiles=meadowTiles(input);
assert.deepEqual(meadowTiles([]),[]);
assert.ok(tiles.length>1);
assert.deepEqual(triangles(tiles),before);
assert.deepEqual(triangles(input),before);
for(const g of tiles){
 const pt=new T.Vector3(),s=g.boundingSphere;
 assert.ok(s&&s.radius>0);
 for(let i=0;i<g.attributes.position.count;i++)
    assert.ok(s.center.distanceTo(pt.fromBufferAttribute(g.attributes.position,i))<=s.radius+1e-7)
}
console.log({strips:input.length,tiles:tiles.length,triangles:before.length*2})
