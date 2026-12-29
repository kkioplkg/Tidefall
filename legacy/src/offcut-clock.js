// The public register keeps railway time. 04:53 is the first departure
// from North Seam. The ship's clock downstairs has a separate winding key.
import {homeLayout,datum} from './north-plan.js';
import {pendulum,shopTime} from './bank-yard-plan.js';
import {dwell} from './line-twelve.js';
import {foundry} from './workshop.js';
import file from '../assets/workshop/regulator.model.json';

export function shopClock(kit,house){
 const {u,v,y,yaw}=pendulum,{a,position}=homeLayout(house);
 const [x,z]=position(u,v);
 const origin=[x,y+datum,z];
 const craft=foundry(file,{name:'Offcut · railway register',origin,yaw:a+yaw,key:[-2.679,5.687,3.649],
    fill:[3.442,-1.377,2.519],ambient:[.381,.337,.359],tungsten:[1.39,.938,.573],
    day:[.236,.694,1.017],strength:1.366,lampSize:4.782});
 kit.group.add(craft.group);
 const {Frame,Hour,Minute,Balance,Escape}=craft.links;
 Frame.userData.solidRoof=true;
 kit.api.regulator={origin,craft};
 kit.changes.push(()=>{
   const {time}=kit.api.shift.peek();
   const q=shopTime(time,dwell);
   Hour.rotation.z=q.hour; Minute.rotation.z=q.minute;
   Balance.rotation.z=q.balance; Escape.rotation.z=q.escape
 })
}
