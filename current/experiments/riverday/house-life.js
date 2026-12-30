import {bronze,porcelain,wood,glow} from './mesh.js';
import {houseKit,pine,honey,milk,umber,cedar} from './house-kit.js';
import {patio27} from './house-patio.js';
import {kitchen27} from './house-kitchen.js';
import {apartmentPaper} from './house-paper.js';
import {entrance27} from './house-entrance.js';
import {domesticLights} from './house-light.js';
const {sin,cos,hypot,abs,PI}=Math;

// Let looking at an object distinguish neighbouring actions. The original
// standing points remain accessible even with every keepsake at home.
export function number27(p){
 const home=p.willow,kit=houseKit(p),things=[];
 const state={kit,things};
 function offer(id,x,y,z,label,use,r=1.56,ok=null){
    things.push({id,x,y,z,label,use,r,ok})
 }
 function pick(x,z,a,b,q,kept,say){
    if(q?.reach&&hypot(x-q.reach[0],z-q.reach[1])<.212)return;
    let choice,score=-1;
    const ux=-sin(a)*cos(b),uy=sin(b),uz=-cos(a)*cos(b);
    for(const t of things){
       const dx=t.x-x,dz=t.z-z,dy=t.y-1.67;
       const far=dx*dx+dz*dz;
       if(far>t.r*t.r||t.ok&&!t.ok(kept,x,z))continue;
       const facing=(ux*dx+uy*dy+uz*dz)/hypot(dx,dy,dz);
       const mark=facing-.067*far;
       const focus=t.id==='light-2'&&kept.keptQuay ? .977 : q ? .905 : .735;
       if(facing<focus||mark<score)continue;
       score=mark;choice=t
    }
    if(!choice)return;
    return {code:choice.id,label:typeof choice.label==='function'?choice.label(kept):choice.label,
       fn:()=>choice.use(kept,say)}
 }
 const flat={...state,p,home,offer};
 // The left end of the sofa has a reading light of its own.
 const lamp=[-2.142,4.534];
 const [x,z]=lamp;
 kit.model('Reeded standard',q=>{
    q.post(0,0,0,.043,.204,pine,porcelain,20,.197);
    q.post(0,.043,0,.019,.132,honey,bronze,20,.123);
    q.post(0,.056,0,.737,.035,umber,wood,12,.027);
    q.post(0,.768,0,.678,.016,honey,bronze,10);
    q.post(0,1.317,0,.225,.052,pine,porcelain,12,.035);
    q.post(0,1.454,0,.136,.071,0xffdda3,glow,10,.055);
    q.line([0,1.555,-.031],[.132,1.555,-.065],.005,honey,bronze);
    q.line([.132,1.555,-.065],[.132,1.157,-.065],.003,honey,bronze);
    q.post(.132,1.113,-.065,.044,.016,cedar,wood,7,.007)
 },{x,z,exact:1,near:108});
 kit.model('Linen shade',q=>{
    for(let j=0;j<28;j++){
       const angle=j*PI/14,a=q.sub(0,0,angle);
       a.line([0,1.348,.269],[0,1.717,.18],.009,j%2?0xebbc77:milk,wood,5);
       a.line([0,1.361,.276],[.061,1.361,.269],.006,honey,bronze,6);
       a.line([0,1.706,.187],[.041,1.706,.182],.004,honey,bronze,6)
    }
    q.post(0,1.348,0,.369,.266,0xffe4ad,glow,28,.179)
 },{x,z,exact:1,near:108});
 home.colliders.circles.push([x,z,.209]);home.colliders.names.circles.push('Reading lamp');
 // The main switch stays on the side table. These small enamel toggles
 // give the rest of the house independent control without a settings menu.
 const switches=[
    [-2.94,1.38,3.062,PI/2],
    [x,1.247,z],
    [3.746,1.204,.636],
    [6.135,1.294,4.069,-PI/2],
    [3.136,1.283,7.976,-PI/2],
    [5.757,1.313,10.479,PI],
    [-3.14,1.321,3.149,-PI/2],
    [3.099,1.271,-.126,PI]
 ];
 const room=(i,x,z)=>i===6?x< -3.191:i===7?z<.015:i===4?x<2.8&&z>7.195:i===5?x>3.4&&z>7.7:x> -2.86&&z>0;
 for(let [i,[sx,sy,sz,a]] of switches.entries()){
    if(a!==undefined)kit.model('Light switch '+i,q=>{
       q.trim(0,0,0,.104,.138,.018,umber,wood);
       q.trim(0,0,.012,.094,.127,.021,0xffe5b8,porcelain);
       q.line([0,0,.015],[0,-.011,.041],.018,honey,bronze,8,.013);
       for(let s of [-1,1])q.line([0,s*.049,.016],[0,s*.049,.026],.005,honey,bronze)
    },{x:sx,y:sy,z:sz,angle:a,near:10});
    offer('light-'+i,sx,sy,sz,()=>flat.lights.prompt(i),
       (k,say)=>flat.lights.toggle(i,k,say),i===3?1.972:1.541,(k,x,z)=>room(i,x,z))
 }
 entrance27(flat);apartmentPaper(flat);kitchen27(flat);patio27(flat);
 p.totals.willowDetail=kit.cost;
 flat.lights=domesticLights(p);
 p.flat={...flat,pick};
}
