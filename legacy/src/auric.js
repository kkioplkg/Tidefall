import {book} from './sixth-board.js';
import {loop} from './auric-union.js';
import {avenue} from './auric-road.js';
import {halls,ushers} from './auric-halls.js';
import {lounge} from './auric-landing.js';
import {runway} from './auric-beacon.js';
import {locals} from './auric-locals.js';
import {streetworks} from './auric-street.js';
import {crescent} from './auric-market.js';
import {arbor} from './auric-willow.js';
import {rooftopLife} from './auric-roofs.js';
import {courtyard} from './auric-pool.js';
import {eclipse} from './auric-eclipse.js';
import {motorcar} from './cross-motor.js';
import {platforms} from './cross-platform.js';
import {headhouses} from './cross-headhouse.js';
import {viaduct} from './cross-viaduct.js';
import * as T from 'three';
import {ringPlan} from './auric-plan.js';
import {production} from './auric-kit.js';
import {crossedStreets} from './auric-ward.js';
import {firstFloor} from './auric-shops.js';
import {arcade} from './auric-passage.js';
import {flagstone} from './auric-ground.js';

export function auric(scene,map,block){
 const root=new T.Group();root.name='Auric · the golden mile';scene.add(root);
 const plan=ringPlan(),work=production(root,map);
 const api=scene.userData.auric={clear:plan.clear,people:[],solids:plan.solids};
 const kit={...work,api,plan,block,scene,map};
 crossedStreets(kit);halls(kit);loop(kit);
 flagstone(scene,work,map);
 arcade(kit);
 firstFloor(kit);
 viaduct(kit);headhouses(kit);platforms(kit);
 const plant=arbor(kit);courtyard(kit,plant);crescent(kit);streetworks(kit,plant);
 const ticks=[motorcar(kit),eclipse(kit),avenue(kit)];
 locals(api);lounge(kit);ushers(kit);ticks.push(runway(kit),book(kit));
 rooftopLife(plant,api);
 return (t,camera)=>{
    const p=camera.position;
    root.visible=p.z< -127||camera.userData.lodScale<.65;
    if(!root.visible)return;
    work.render(t,camera);
    for(const run of ticks)run?.(t,camera)
 }
}
