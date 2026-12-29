import {stationPrint} from './nadir-print.js';
import {lounge} from './nadir-lounge.js';
import {carousel} from './nadir-case.js';
import {blueHour} from './nadir-blue.js';
import {flightBoard} from './nadir-board.js';
import {orbital} from './nadir-airside.js';
import {counter} from './nadir-ticket.js';
import {carryCamera} from './nadir-snap.js';
import {stage} from './nadir-room.js';
import {hall} from './nadir-shell.js';
import {galleries} from './nadir-gallery.js';
import {armillary} from './nadir-orrery.js';
import {entry} from './nadir-route.js';
import {lift} from './nadir-lift.js';
export function departures(scene,map,block){
 const room=stage(scene,map,stationPrint());
 hall(room);galleries(room);carousel(room);lounge(room);blueHour(room);
 const board=flightBoard(room),ship=orbital(scene,map);
 const passes=counter(room);
 const terminal=entry(passes);terminal.camera=carryCamera(scene,room);scene.userData.terminal=terminal;
 block(9.826,13.094,127.56,130.1);
 const spin=armillary(room),elevator=lift(room);
 return (t,cam)=>{
   terminal.now=t;
   const state=scene.userData.film?scene.userData.montage?.lift||{h:0,street:0,concourse:0}:terminal.state();
   elevator(state);spin(t);board(t,cam);ship(t,cam);room.tick(t,cam);passes.render(t,scene.userData.film)
 }
}
