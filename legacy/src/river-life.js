import * as T from 'three';
import {grainTex} from './sky.js';
import {cycle,nextCrossing} from './river-life-route.js';
import {animals} from './river-life-rays.js';
import {waterMotion} from './river-life-tide.js';
import {launch} from './river-life-launch.js';
import {landing} from './river-life-pier.js';
import {ferryRide} from './river-life-ride.js';

export function riverLife(scene,randMap=grainTex()){
  const river=new T.Group();river.name='Ferry passage · Migration';
  river.userData.animated=true;scene.add(river);
  const shoal=animals(river,randMap);
  const tide=waterMotion(river,randMap);
  scene.userData.ferry=ferryRide();
  const packet=launch(river,randMap,scene.userData.ferry);
  const jetty=landing(river,randMap);
  return (t,camera)=>{
    const time=cycle(t),crossing=nextCrossing(time);
    shoal(crossing,time,camera);
    tide.shoal(crossing,time,t);
    packet(time,camera,tide);
    jetty(time);
  };
}
