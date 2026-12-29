import * as T from 'three';
import assert from 'node:assert/strict';
import {reduce} from './distant-fields.js';

let trials=0,triangles=0;
for(let s of [-1,1])for(let cols of [1,2,11,79,252])for(let rows of [1,2,7,28,66])for(let step of [.62,6.7,21]){
 const t={indices:[],data:{position:[],normal:[],tint:[],style:[],uv:[]}};
 const g=new T.BufferGeometry(),pos=[],a=[];
 const r=cols+1;
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    pos.push(i*step*s,Math.sin(i*2.8+j),j*step);
    a.push(i,j)
 }
 for(let key of ['position','normal','tint'])g.setAttribute(key,new T.Float32BufferAttribute(pos,3));
 for(let key of ['uv','style'])g.setAttribute(key,new T.Float32BufferAttribute(a,2));
 reduce(g,r,rows,s,t);
 let area=0,outer=0;
 const counts=new Map(),u=t.data.uv;
 for(let i=0;i<t.indices.length;i+=3){
    const [a,b,c]=t.indices.slice(i,i+3).map(v=>v*2);
    const size=(u[b]-u[a])*(u[c+1]-u[a+1])-(u[b+1]-u[a+1])*(u[c]-u[a]);
    assert(-s*size>0,'reversed or degenerate');
    area+=Math.abs(size);triangles++;
    for(let [i,j] of [[a,b],[b,c],[c,a]]){
       const k=Math.min(i,j)+','+Math.max(i,j);
       counts.set(k,(counts.get(k)||0)+1)
    }
 }
 assert.equal(area,2*rows*cols);
 for(let [key,n] of counts){
    if(n===2)continue;
    assert.equal(n,1);
    const [i,j]=key.split(',').map(Number);
    assert(Math.abs(u[i]-u[j])+Math.abs(u[i+1]-u[j+1])===1);
    assert(u[i]===u[j]&&(u[j]===0||u[j]===cols)||u[i+1]===u[j+1]&&(u[j+1]===0||u[j+1]===rows));
    outer++
 }
 assert.equal(outer,2*(cols+rows));trials++
}
console.log({trials,triangles})
