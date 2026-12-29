import * as T from 'three';
import assert from 'node:assert/strict';
import {makeKiteDay} from '../../migration/People/KiteDay/KiteDay.mjs';
import {makeHalcyon} from '../../migration/Transit/Halcyon/Halcyon.mjs';
import {peopleBounds} from './parade.js';

for(const factory of [makeKiteDay,makeHalcyon]){
 const actor=factory(T),parts=[];
 actor.root.traverse(o=>{if(o.isSkinnedMesh&&!o.frustumCulled)parts.push(o)});
 assert(parts.length>0);
 peopleBounds(actor.root);
 const p=new T.Vector3();
 let distance=0,n=0;
 for(let i=0;i<20;i++){
    actor.tick(i*1.433);
    actor.root.updateWorldMatrix(true,true);
    for(const skin of parts){
       assert(skin.frustumCulled);
       const limit=skin.boundingSphere.radius;
       for(let j=0;j<skin.geometry.attributes.position.count;j++){
          skin.getVertexPosition(j,p);
          distance=Math.max(distance,p.distanceTo(skin.boundingSphere.center));n++
       }
       assert(distance<limit,skin.name+' left its local bounds')
    }
 }
 console.log('local bounds',parts.length,n,distance)
}
