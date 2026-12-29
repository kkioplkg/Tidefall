import {Press} from './north-engine.js';
import {signalBow} from './signal-bow.js';
import {twinSheds} from './weave-sheds.js';
import {turntable} from './rail-table.js';
export function nightWeave(kit){
 const h=new Press(),d=new Press(),g=new Press();
 const api=turntable(kit,h,d);
 twinSheds(kit,h,d,g,api);
 signalBow(kit,h,d,api);
 kit.add(h,'North Seam · night yard');
 kit.add(d,'North Seam · old points',128);
 kit.add(g,'North Seam · platform canopy',349,true)
}
