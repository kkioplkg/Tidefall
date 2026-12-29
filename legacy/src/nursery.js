import * as T from 'three';
import {opaque} from './north-visibility.js';
import {X,Z,Y} from './nursery-base.js';
import {nurseryStage} from './nursery-base.js';
import {nurseryAtlas} from './nursery-type.js';
import {shop} from './nursery-shop.js';
import {canopy} from './nursery-grove.js';
import {buildHouses} from './nursery-shell.js';
import {windowsill} from './nursery-flowers.js';
import {glasswing} from './nursery-moth.js';
import {seedLedger} from './nursery-life.js';

const vacant={order:[],selection:0,previous:0,held:-1,target:-1,issued:-120,changed:-120,planted:-120,returned:false};
export function nursery(scene,map){
 const houses=scene.userData.tideHouses;
 if(!houses?.length)return ()=>{};
 const stage=nurseryStage(scene,map,nurseryAtlas()),state=new T.Vector4();
 buildHouses(stage,houses);
 const barrier=opaque(scene);
 for(const [i,h] of houses.entries()){
   const u=X+(i?5.1:-5.1);
   barrier([u-4.973,Z+6.241],[u+4.973,Z+6.241],Y,h.t);
   for(const s of [-1,1]){
      const x=u+s*4.888;barrier([x,Z+.01],[x,Z+6.31],Y,h.t);
   }
   barrier([u-5.049,Z-.452],[u+5.049,Z-.452],Y+.006,Y+.514)
 }
 const stars=canopy(stage);
 const press=shop(stage);
 const rows=windowsill(stage);
 const ledger=seedLedger();
 const moth=glasswing(stage,rows.tips,stars);
 scene.userData.bloom={...ledger,stars,tips:rows.tips,state,moth:moth.body};
 return (t,camera)=>{
   const f=ledger.frame(t,scene.userData.film?scene.userData.montage?.bloom??vacant:null);
   state.set(f.canopy,f.swell,f.order.length,f.gift);
   stage.tick(t,camera,state);
   if(!stage.root.visible)return;
   press(f,t);rows.update(f);moth.tick(f,t);
 }
}
