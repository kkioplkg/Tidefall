import * as T from 'three';

// The eye, wall apertures and the sea are in the same world coordinates.
// Inside either public storey of Meridian, any unobstructed ray to the
// outside must first cross a window or the entire elevator opening.
// At floor height, even the four extreme corners of the sea can project
// onto the opaque floor just a few metres from the eye. In that case
// there is no water pixel that could sample the reflected city.
function openings(hall,north){
 const lo=hall.y,hi=lo+7.66,{loop}=hall;
 const holes=[],extent=new T.Box3();
 for(let i=0;i<loop.length;i++){
    const a=loop[i],b=loop[(i+1)%loop.length];
    extent.expandByPoint(new T.Vector3(a[0],lo,a[1]));extent.expandByPoint(new T.Vector3(a[0],hi,a[1]));
    if((i<2||i>11)&&i!==14&&!(north&&i>=19&&i<=21)&&!(!north&&i===18))continue;
    const bounds=new T.Box3(new T.Vector3(Math.min(a[0],b[0]),lo,Math.min(a[1],b[1])),new T.Vector3(Math.max(a[0],b[0]),hi,Math.max(a[1],b[1]))).expandByScalar(.155);
    const corners=[[a,lo],[b,lo],[b,hi],[a,hi]].map(([[x,z],y])=>new T.Vector3(x,y,z));
    const centre=bounds.getCenter(new T.Vector3());
    const planes=corners.map(()=>new T.Plane());
    holes.push({bounds,corners,centre,planes})
 }
 return {lo,hi,loop,holes,extent:extent.expandByScalar(1.1)}
}
function interior(loop,x,z){
 let inside=false;
 for(let i=0,j=loop.length-1;i<loop.length;j=i++){
   const [a,b]=loop[j],[c,d]=loop[i],u=c-a,v=d-b;
   if((b>z)!==(d>z)&&x<(z-b)*u/v+a)inside=!inside;
   const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)));
   if((x-a-u*t)**2+(z-b-v*t)**2<.083)return false
 }
 return inside
}
export function hallSight(scene){
 const halls=scene.userData.observatory?.halls;
 if(!halls?.forum||!halls?.deck)return null;
 const list=[openings(halls.forum,true),openings(halls.deck,false)];
 const view=new T.Frustum(),present=[],v=new T.Vector3();
 let room=null;
 function enter(camera,projection){
    room=null;present.length=0;
    const {position:eye}=camera,{x,y,z}=eye;
    if(y<233.9||y>250.5||camera.near>.12||scene.userData.fullExterior)return;
    for(const f of list){
      if(y<f.lo+.29||y>f.hi-.78||!interior(f.loop,x,z))continue;
      room=f;
      view.setFromProjectionMatrix(projection);
      for(const h of room.holes){
        if(!view.intersectsBox(h.bounds))continue;
        for(let j=0;j<4;j++){
          const q=h.planes[j].setFromCoplanarPoints(eye,h.corners[j],h.corners[(j+1)%4]);
          if(q.distanceToPoint(h.centre)<0)q.negate();
          // Dilate each plane to include edges and near-grazing rays.
          q.constant+=.37
        }
        present.push(h)
      }
      break
    }
 }
 function water(eye,sea){
    if(!room)return true;
    const t=(eye.y-room.lo+.027)/(eye.y-sea.max.y);
    const l=eye.x+(sea.min.x-eye.x)*t,r=eye.x+(sea.max.x-eye.x)*t;
    const n=eye.z+(sea.min.z-eye.z)*t,s=eye.z+(sea.max.z-eye.z)*t;
    for(const {bounds:b} of present){
       if(eye.x>b.max.x&&l>b.max.x||eye.x<b.min.x&&r<b.min.x||
          eye.z>b.max.z&&n>b.max.z||eye.z<b.min.z&&s<b.min.z)continue;
       return true
    }
    return false
 }
 function behind(box){
    if(!room||room.extent.intersectsBox(box))return false;
    test: for(const h of present){
       for(const plane of h.planes){
         const {x,y,z}=plane.normal;
         v.set(x<0?box.min.x:box.max.x,y<0?box.min.y:box.max.y,z<0?box.min.z:box.max.z);
         if(plane.distanceToPoint(v)<0)continue test
       }
       return false
    }
    return true
 }
 return {enter,water,behind}
}
