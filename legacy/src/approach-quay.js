import {footlights} from './approach-light.js';
import {pump} from './approach-pump.js';
import {waterGarden} from './approach-water.js';
import {boxes} from './approach-grove.js';
import {market} from './approach-market.js';
import {slip} from './approach-boat.js';
import {beacon} from './approach-beacon.js';
import {houses} from './approach-houses.js';
import {workshops} from './approach-workshops.js';
import {bell} from './approach-bell.js';
import {exchange} from './approach-hall.js';
import {blocks} from './approach-mill.js';
import {portico} from './approach-loggia.js';

// Keep the exact window draw order for downstream houses and the river
// lanterns. Keep the two Vesper plots and the eastern edge intact.
export const isPorticoLot=x=>x> -138.7&&x< -36.7;
export function northQuay(group,lots,plots){
 const batch=blocks(group);
 if(lots.length!==10)throw Error('Unexpected river warehouse count');
 portico(batch);workshops(batch,lots);houses(batch,lots);
 bell(batch);exchange(batch);beacon(batch);slip(batch);
 market(batch);boxes(batch);waterGarden(batch,plots);pump(batch);
 const spill=footlights(group);
 return (t,camera)=>{batch.update(t,camera);spill(camera)}
}
