import * as T from 'three';
import {clamp} from './weather.js';
export const rail={x:0,y:4.91,z:1.291,a:0,b:.153,fov:52.7,shift:1};
export function lens(camera,q){
 const f=q.fov||64;
 const tilt=(q.shift??.8)*q.b*Math.exp(-Math.pow(q.b/.85,6));
 const v=Math.tan(tilt)/Math.tan(f*Math.PI/360);
 camera.position.set(q.x,q.y,q.z);
 camera.rotation.set(q.b-tilt,q.a,q.roll||0,'YXZ');
 camera.fov=f;camera.near=q.near||.097;camera.far=q.far||40000;
 camera.updateProjectionMatrix();
 camera.projectionMatrix.elements[9]=v;
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
 camera.updateMatrixWorld(true)
}
export function aim(x,y,z,X,Y,Z,fov=64,shift=.76){
 return {x,y,z,a:Math.atan2(x-X,z-Z),b:Math.atan2(Y-y,Math.hypot(X-x,Z-z)),fov,shift}
}

