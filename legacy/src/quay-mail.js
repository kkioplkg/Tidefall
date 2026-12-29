import {postCraft} from './quay-postcraft.js';
import {platform,postClock} from './quay-post-stop.js';
import {railway} from './quay-post-rail.js';
import {mailCar} from './quay-post-car.js';
import {postRun,mailPeriod} from './quay-mail-plan.js';
import {worldPoint} from './aurora-plan.js';

export function postOffice(shell,kit){
 const work=postCraft(shell,kit),halt=platform(work),clock=postClock(work,halt);
 railway(work);
 const vehicle=mailCar(work);
 return (t,p,y)=>{
    const v=worldPoint(p.x,p.z);
    const d=Math.hypot(Math.max(79-v.x,v.x-197,0),Math.max(0,v.z+218,-246-v.z),y-1.4);
    work.stage.visible=d<368;
    if(!work.stage.visible)return;
    const batch=postRun(t);
    work.update(batch.x,batch.direction,.287+1.24*batch.open);
    clock(kit.hours,batch.phase/mailPeriod);
    vehicle(batch)
 }
}
