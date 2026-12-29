import assert from 'node:assert/strict';
import * as T from 'three';
import {receivers} from './water-visibility.js';

const p=receivers(),c=new T.PerspectiveCamera(68,1.6,.1,21000);
const view=(x,y,z,tx,ty,tz)=>{
 c.position.set(x,y,z);c.lookAt(tx,ty,tz);c.updateMatrixWorld(true);
 return p.strength(c,false)
};
p.add([[-200,0,-650],[-30,0,-650],[-24,0,-850],[-244,0,-850]]);
assert.equal(view(0,5,-750,50,4,-750),0);
assert.equal(p.strength(c,true),1);
assert.equal(view(0,5,-750,-50,4,-750),1);
assert.equal(view(0,280,-750,50,144,-750),1);
assert.equal(view(0,5,-3544,50,4,-3500),1);
p.add([[1260,0,-950],[1300,0,-950],[1300,0,-610],[1260,0,-610]]);
let last=0;
for(let x=0;x<=256;x++){
 const k=view(x,5,-750,x+50,4,-750);
 assert.ok(k>=last&&k-last<.007);
 last=k
}
assert.equal(last,1);
p.add([[115,0,-750],[235,0,-750],[235,0,-720],[115,0,-720]]);
// A single on-screen corner of near water is enough to keep reflections.
for(let zoom of [.75,1,1.33,2])for(let tilt of [-.4,0,.32])for(let ar of [.55,1.6,2.4]){
 c.zoom=zoom;c.aspect=ar;c.updateProjectionMatrix();
 c.projectionMatrix.elements[9]+=tilt;
 for(let a=-1.2;a<1.2;a+=.013){
    const k=view(0,5,-850,Math.cos(a),4.99,-850+Math.sin(a));
    for(let x of [115,169,235])for(let z of [-750,-731,-720]){
       const q=new T.Vector3(x,0,z).project(c);
       if(Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(q.z))<1)assert.equal(k,1)
    }
 }
}
console.log('Water bounds: OK · two banks, coast, panorama, tower, distance fade, shifted and narrow views.');
