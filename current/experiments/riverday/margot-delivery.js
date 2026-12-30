// The delivery yard is one short service run between a bicycle
// trailer and the pass. Keep the return leg empty-handed.
import {frame,wood,bronze,cloth,slate} from './mesh.js';
import {building,part,ink,oak,paper,brass} from './streetkit.js';
import {road} from './layout.js';
import {parked,wheel} from './town-bike.js';
import {crate} from './tender.js';
import {crossing,carry} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {thread} from './boulevard.js';
import {putAway} from './life-clock.js';
import {ease} from './weather.js';
const {PI,sin}=Math;
const green=0x215344, orange=0xe8841f,paint=0x265762;
const hours=[6.25,22.75];
const points=[[109.485,-72.222],[109.485,-72.644],[108.822,-72.948],
 [107.593,-72.827],[106.327,-72.497],[105.759,-71.908],[105.759,-71.308]];
const pace=.897,wait=6.683,offset=-7.342,leg=thread(points,false).len/pace+1.5;
function yard(q){
 // Recessed delivery pass, chalk date and a brass pull, just round
 // the corner from the main dining room.
 const f=q.sub(0,0);
 f.trim(0,1.364,.046,1.069,2.593,.089,ink,wood);
 for(let s of [-1,1]){
    f.trim(.552*s,1.367,.131,.112,2.68,.214,green,wood);
    f.trim(.433*s,.472,.116,.049,.696,.137,brass,bronze)
 }
 for(let i=0;i<9;i++)f.trim(0,1.839+.081*i,.138,.969,.068,.074,i%2?0x95704b:0x836248,wood);
 f.trim(0,.911,.242,1.129,.096,.601,oak,wood);
 f.trim(0,.96,.282,1.172,.027,.522,0xc39765,bronze);
 f.stop(0,.229,1.143,.571,'收货窗');
 f.trim(0,1.765,.146,1.008,.188,.133,green,wood);

 f.bulb(0,1.602,.313,.84,.014,.049,hours,0xffd594,f.detail,.426);
 f.light(0,1.54,.491,5.35,2.673,0xffdb92,hours,true);
 const door=q.sub(-1.308,0);
 door.box(0,1.334,.055,1.307,2.628,.091,green,wood);
 for(let i=-1;i<=1;i++){
    door.trim(.334*i,.784,.124,.273,1.238,.064,0x183d36,wood);
    door.trim(.334*i,1.968,.127,.267,.774,.062,0x213e44,49);
    door.trim(.334*i,1.628,.168,.27,.028,.022,brass,bronze)
 }
 for(let s of [-1,1])door.trim(.652*s,1.33,.154,.123,2.609,.198,ink,wood);
 door.trim(0,1.487,.153,1.208,.128,.106,oak,wood);
 door.trim(0,.063,.232,1.439,.124,.372,stone,slate);
 door.trim(.501,1.033,.225,.226,.028,.035,brass,bronze);
 door.trim(.463,1.016,.193,.071,.172,.038,brass,bronze);
 door.stop(0,.13,1.449,.324,'后厨侧门');
 q.trim(-.68,2.698,.184,2.914,.148,.558,green,wood);
 for(let j=0;j<9;j++)q.trim(-1.947+j*.314,2.641,.463,.311,.11,.021,j%2?paper:green,cloth);
 const v=q.sub(-2.374,.004);
 v.trim(0,1.56,.067,.486,.612,.107,ink,wood);
 v.type(0,1.668,.123,'DELIVERY',.053,.419,{color:paper});
 v.type(0,1.532,.123,'10   25',.081,.311,{color:brass});
 v.type(0,1.386,.123,'16   27',.081,.311,{color:brass});
 v.story(0,.34,'读后厨的收货牌',(k,say)=>{
    say('“橙子每天送两回，赶上阵雨就晚一点。厨房留一筐皮，明早熬酱。” 下面画了一辆带拖斗的旧车。',5560)
 },1.851)
}
const stone=0xab8f75;

// Roll down the delivery hatch around the returned crate. The shelf
// stays still and the side cheeks hide the transfer to the kitchen.
function shutter(q){
 const {p}=q;
 for(let s of [-1,1])q.trim(s*.509,1.341,.373,.075,.798,.417,green,wood);
 q.trim(0,1.713,.393,1.097,.163,.448,ink,wood);
 q.trim(0,1.708,.627,1.046,.115,.019,green,wood);
 q.type(0,1.671,.643,'MARGOT',.067,.551,{color:paper,metal:true});
 const fall=carry(p,p.scene,'Service shutter',v=>{
    for(let n=0;n<8;n++){
       v.trim(0,-.041-.082*n,.0,.968,.083,.031,n%2?0x435d53:0x406358,wood);
       v.trim(0,-.081-.082*n,.019,.962,.006,.019,ink,wood)
    }
    v.trim(0,-.652,.013,.967,.029,.051,brass,bronze);
    v.trim(0,-.601,.043,.207,.022,.067,oak,wood)
 });
 fall.position.set(...q.pt(0,1.637,.563));fall.rotation.y=q.F.a;
 p.ticks.push((c,t)=>{
    const {slide}=freight(t+offset);
    fall.scale.y=visible(c)?Math.max(.006,slide??0):1;
    fall.visible=fall.scale.y>.009&&p.camera.position.distanceToSquared(fall.position)<54**2
 });
 p.deliveryShutter=fall
}

function rig(p){
 const set=building(p,frame(105.759,-70.389,PI),'delivery pass','old',road);
 const q=part(set);yard(q);shutter(q);
 const bike=part({...set,F:frame(108.027,-71.423,PI)});
 parked(bike,paint,false);
 const tow=bike.sub(-1.458,0);
 for(let s of [-1,1]){
    wheel(tow.sub(0,.411*s,0,.359));
    tow.line([0,.353,.427*s],[0,.524,.279*s],.019,ink);
    tow.trim(0,.561,.318*s,.911,.136,.045,paint,49);
    tow.line([.451,.475,.268*s],[.756,.322,.042*s],.018,paint,49);
    tow.trim(-.458,.58,.284*s,.021,.069,.056,0xa63628,49)
 }
 tow.line([0,.357,-.385],[0,.357,.385],.025,ink);
 tow.line([.732,.319,0],[.919,.38,0],.026,ink);
 tow.trim(0,.511,0,.943,.072,.674,oak,wood);
 tow.trim(0,.446,0,.873,.067,.557,paint);
 tow.trim(0,.571,.364,.517,.164,.018,paper,cloth);
 tow.type(0,.538,.376,'PORTSIDE',.071,.472,{color:ink});
 tow.stop(0,0,1.017,.881,'橙子车斗');
 crate(tow.sub(.0,.09,0,.546),'MARGOT',orange,.849);
 set.finish(187)
}
// Seconds are relative to the shared walk. Leaving a crate on the sill
// never requires a second copy to be held in the same place.
export function freight(t){
 const period=leg+wait;
 const phase=((t%(period*2))+period*2)%(period*2);
 const back=phase>=period,s=phase%period-leg;
 if(phase<leg)return {step:'walk',low:0};
 const pickup=back;
 const low=ease(-.04,.784,s)*(1-ease(2.113,3.448,s));
 const held=pickup?s>1.294:s<=1.294;
 const ready=pickup?(s>-.631&&s<=1.294):s>1.294&&s<4.656;
 return {step:held?'walk':ready?(pickup?'trailer':'pass'):'empty',low,back,
    slide:pickup?0:ease(3.695,4.449,s)*(1-ease(5.541,6.318,s))}
}
const visible=c=>!putAway(c)&&(c.m>625&&c.m<761||c.m>987&&c.m<1093);
export function margotDelivery(p){
 rig(p);
 const role={name:'Enzo',area:'pier',act:'给玛戈送一箱橙子'};
 // One shallow crate moves from the top of the trailer into the hatch.
 // The two locations are snapped only while both hands are down.
 const service=crossing(p,role,points,{
    h:road+.069,pace,offset,turn:0,wait,visible,jacket:0x3e5973,range:20,limit:52,
    carryItem:(p,root)=>{
       const box=carry(p,root,'Twelve oranges',q=>crate(q,'MARGOT',orange,.849));
       const arms=[-1,1].map(s=>[s,reachArm(root,root,s,root.name)]);
       const ribs=root.getObjectByName(root.name+'_Ribs');
       const head=root.getObjectByName(root.name+'_Head');
       const shelf=carry(p,p.scene,'Behind the hatch',q=>crate(q,'MARGOT',orange,.849));
       shelf.visible=false;
       p.ticks.push((c,t)=>{
          const {step,back,slide}=freight(t+offset);
          shelf.visible=visible(c)&&(step==='trailer'||step==='pass');
          if(shelf.visible){
             shelf.position.set(back?109.485:105.759,road+.069+(back?.771:.906),back?-71.523:-70.705-.019*slide);
             shelf.visible=p.camera.position.distanceToSquared(shelf.position)<52**2
          }
       });
       return (t,c,o)=>{
          const {step,low,back}=freight(t);
          const high=1.013+.013*sin(o.distance*10);
          const h=high+((back?.771:.906)-high)*low,z=.374+((back?.699:.603)-.374)*low;
          const grip=step==='walk';
          box.visible=grip;
          if(grip)box.position.set(0,h,z);
          root.userData.freight=step;
          if(!grip&&low<.011)return;
          ribs.rotation.x+=low*(back?.93:.675);
          head.rotation.x-=low*.471;
          ribs.updateWorldMatrix(true,true);
          for(let [s,f]of arms){
             if(grip)f(s*.269,h+.052,z,-1.061);
             else f(s*(.319+.09*(1-low)),.811+low*(h-.763),.113+(z-.113)*low,-.374-low*.683)
          }
       }
    }
 });
 p.margotDelivery=service
}
