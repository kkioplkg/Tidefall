import * as T from 'three';

// At pedestrian height a flooded field more than a kilometre out is
// below the city's embankment or a few pixels at the horizon. Keep
// the sky probe there. For near water, elevated views, the coast and
// panoramas always keep the planar pass. The bounds include the
// submerged margins, and thus err on the side of drawing too much.
export function receivers(){
 const patches=[],pv=new T.Matrix4(),frustum=new T.Frustum(),p=new T.Vector3();
 function add(corners){
    const b=new T.Box3();
    for(const point of corners)b.expandByPoint(p.fromArray(point));
    patches.push(b.expandByScalar(.2))
 }
 function strength(camera,sphere){
    const c=camera.position;
    if(sphere||c.y>=9||Math.abs(c.x)>800||c.z<-1550||c.z>260)return 1;
    pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(pv,camera.coordinateSystem,camera.reversedDepth);
    let first=1250;
    for(let b of patches){
       if(!frustum.intersectsBox(b))continue;
       const d=b.distanceToPoint(c);
       if(d<1010)return 1;
       if(d<first)first=d
    }
    return Math.max(T.MathUtils.smoothstep(c.y,6,9),1-T.MathUtils.smoothstep(first,1010,1250))
 }
 return {add,strength}
}
