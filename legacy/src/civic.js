import * as T from 'three';
import {workshop} from './observatory-material.js';
import {kitchens,ticketKiosk} from './last-bowl.js';
import {civicType} from './civic-type.js';
import {hotelReturn} from './civic-facade.js';
import {archive} from './wire-room.js';
import {room17} from './civic-home.js';
import {councilSeats} from './civic-seats.js';
import {brassMap} from './civic-model.js';
import {chamber} from './civic-room.js';
import {listeningCorner} from './listening-corner.js';
import {riverGallery} from './river-gallery.js';
import {gilt} from './register-type.js';
import {oldRegister} from './repair-gallery.js';
import {FORUM,DECK} from './observatory-layout.js';

export function tideAssembly(parent,clock,plan,scene){
 const floor=new T.Group();floor.name='MERIDIAN · Night Assembly / 60';floor.userData.animated=true;
 parent.add(floor);
 const art=civicType();
 const work=workshop(floor,clock,art);
 const cast=gilt(),etched=workshop(floor,clock,cast);
 const shipping=workshop(parent,clock,cast);
 const pointer=riverGallery(shipping,scene,plan);
 const seaCut=shipping.finish();
 const workClock=oldRegister(etched,plan,scene);
 const music=listeningCorner(floor,etched,plan,clock,scene);
 const cutEtched=etched.finish();
 const gallery=new T.Group();gallery.name='Night shift · Sapphire and Starling';gallery.userData.animated=true;
 scene.add(gallery);const trades=workshop(gallery,clock,art);
 const facade=workshop(parent,clock,art);hotelReturn(facade,plan);const hotel=facade.finish();
 const serve=kitchens(trades,plan,clock),bill=ticketKiosk(trades);
 const traders=trades.finish();
 chamber(work,plan);
 const spin=brassMap(work,plan,clock,scene);
 const drawer=room17(work,plan,scene);
 const listen=archive(work,plan,clock);
 const votes=councilSeats(work,plan);
 const cull=work.finish();
 return (t,p)=>{
    hotel(p);pointer(t);seaCut(p);
    gallery.visible=p.y<109&&(Math.hypot(p.x+159,p.z+466)<97||Math.hypot(p.x-45,p.z+10)<77);
    if(gallery.visible){const s=scene.userData.ballot.state();traders(p);serve(s,scene.userData.atlasCity?.shift?.read());bill(s)}
    const d=Math.hypot(p.x+180.18,p.z+541.64);
    floor.visible=d<248&&Math.abs(p.y-FORUM)<157&&!(p.y>=DECK+.21&&d<12.27);
    if(floor.visible){drawer(t,p);cutEtched(p);workClock(t);music(p);spin(t,scene.userData.orbit.phase,p);listen(t,scene.userData.tape);cull(p);votes(scene.userData.ballot?.result||0)}
 }
}
