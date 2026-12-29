import * as T from 'three';
import {course,gate} from './landing-walk-plan.js';
import {metal,coating} from './landing-walk-metal.js';
import {floorboards,radiance} from './landing-walk-light.js';
import {wayfinding} from './landing-walk-signs.js';
import {fittings} from './landing-walk-fittings.js';
import {superstructure} from './landing-walk-frame.js';

export function landingWalk(scene){
  const plan=course();
  const root=new T.Group();root.name='Aurora walk · the channel and the long gallery';scene.add(root);
  const street={value:scene.userData.solar?.street??1},steel=coating(street);
  const body=metal(steel),light=radiance(street),badges=metal(steel),cast=[];
  const detail=s=>cast[Math.floor(s/46)]??=metal(steel);
  superstructure(body,detail,plan,light.lamp);
  fittings(detail,plan);
  floorboards(root,plan,street);
  const enamel=wayfinding(root,plan,badges,light.lamp);
  body.seal(root,'Bridge · bronze, teak and blue steel');
  badges.seal(root,'Hotel fingers · cast iron arms');
  light.seal(root);
  const fine=cast.map((g,i)=>g.seal(root,'Lamp casings & handrail joints '+i));
  function tick(t,camera){
    const power=street.value=scene.userData.solar?.street??1;
    enamel.setRGB(.97+.34*power,1+.36*power,1.06+.50*power);
    const c=camera.position,k=camera.userData?.lodScale||1;
    const d=Math.hypot(Math.max(0,c.x-98,8-c.x),Math.max(0,c.y-8,-5-c.y),Math.max(0,c.z-5,-237-c.z));
    root.visible=d*k<536;
    if(!root.visible)return;
    for(const batch of fine){
      const b=batch.geometry.boundingSphere;
      batch.visible=(c.distanceTo(b.center)-b.radius)*k<58
    }
  }
  return {...plan,gate,tick}
}
