import grove from '../assets/workshop/orchard.model.json';
import crane from '../assets/workshop/keel.model.json';
import rain from '../assets/workshop/rainsail.model.json';
import {foundry} from './workshop.js';
import {datum} from './north-plan.js';
import {sites} from './landmark-sites.js';

export function landmarks(kit){
 const {sail,keel,orchard}=sites;
 const origin=[sail.x,datum,sail.z];
 const drop=foundry(rain,{name:'Starmere · Rainsail',origin,
   key:[-23,19,46],fill:[43,47,12],ambient:[.234,.294,.419],
   tungsten:[.344,.797,1.142],day:[.606,.439,.789],strength:1.112,lampSize:21.6});
 drop.group.userData.solidRoof=true;
 kit.group.add(drop.group);
 const frame=drop.links.Frame;
 const mount=[keel.x,datum,keel.z];
 const gate=foundry(crane,{name:'Rivet · Keel Gate',origin:mount,ambient:[.234,.216,.376],
   key:[24,104,53],fill:[88,51,-7],tungsten:[.819,.531,.386],day:[.436,.681,1.179],
   strength:.912,lampSize:18.441});
 gate.group.userData.solidRoof=true;kit.group.add(gate.group);
 const stem=[orchard.x,datum,orchard.z];
 const tiers=foundry(grove,{name:'Sunfold · Sky Orchard',origin:stem,ambient:[.199,.217,.284],
   key:[-39,93,44],fill:[62,61,-29],tungsten:[.972,.734,.51],day:[.423,.983,.928],
   strength:.952,lampSize:16.104});
 tiers.group.userData.solidRoof=true;kit.group.add(tiers.group);
 kit.api.landmarks={orchard:{origin:stem,frame:tiers.links.Frame},sail:{origin,frame},keel:{origin:mount,frame:gate.links.Frame}};
}
