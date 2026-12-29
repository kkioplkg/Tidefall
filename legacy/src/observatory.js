import * as T from 'three';
import {tideAssembly} from './civic.js';
import {wayfinding} from './observatory-art.js';
import {workshop} from './observatory-material.js';
import {buildPassage} from './observatory-bridge.js';
import {publicLifts} from './observatory-lifts.js';
import {buildGallery} from './observatory-deck.js';
import {upperView} from './observatory-horizon.js';
import {turntable} from './turntable.js';
import {ticket} from './souvenir-ticket.js';
import {souvenir} from './keepsake.js';
import {returnFlight} from './observatory-small.js';

// Only exchange the two original long-range cars when their guide rails
// have reached full relief. The city's opening view retains the painting.
export function installObservatory(city,plan,cars,clock){
  const scene=city.parent;
  const root=new T.Group();
  root.name='MERIDIAN · 02 / 08 / 60 / 62';
  root.userData.animated=true;city.add(root);
  const work=workshop(root,clock,wayfinding());
  const services=publicLifts(work,plan,cars);
  buildPassage(work,plan);buildGallery(work,plan);
  const small=plan.api.mobile=returnFlight(scene,work);
  const plate=plan.api.plate=souvenir(scene,work);
  plan.api.ticket=ticket(work);
  const spin=plan.api.disc=turntable(work);
  const roofs=upperView(root,scene,plan,clock);
  const assembly=tideAssembly(root,clock,plan,scene);
  const cull=work.finish();
  scene.userData.observatory=plan.api;
  return (t,camera,active)=>{
    root.visible=active;
    assembly(t,camera.position);
    if(active){
      services(scene.userData.film?scene.userData.montage?.lift??null:scene.userData.liftCall,t,camera.position);
      roofs(camera);
      cull(camera.position);
      small.tick(t);plate.tick();spin(t);
    }
  };
}
