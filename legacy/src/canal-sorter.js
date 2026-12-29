// A pair of trussed brackets on the existing glasshouse hold a four-cradle
// sorting line. Each vegetable basket uses the same pattern as Line 12.
// It runs on scene time and never advances or rewinds a player's manifest.
import {bin} from './seam-car.js';
import {datum} from './north-plan.js';
import {sorter,trolley,belt} from './canal-plan.js';
import {Press,either,lit,metal,light,brass,iron,tin,ivory,ink} from './north-engine.js';
const {abs,hypot}=Math;
const jade=0x286259,mint=0x98efd4,cream=0xd0c6a6,enamel=0x2061af;
const {l,r,z,radius:R,level,drop}=sorter;
const H=level+datum;

function rig(h,j){
  // Frame is local to the moving carriage. A narrow warm strip above
  // the rim brings out the contents without lighting up the whole shed.
  const Y=-drop;
  bin(h,0,0,Y,j+119,false);
  h.box(0,Y-.026,0,1.126,.075,.962,iron);
  h.box(0,-.231,0,.618,.237,.428,ink);
  h.cylinder(0,-.362,0,.151,.132,tin,metal,8);
  h.box(0,-.422,0,.936,.087,.146,enamel);
  h.lamp(0,-.467,0,.779,.048,.105,ivory,.913);
  for(const s of either){
     h.box(0,Y+.063,.474*s,1.108,.149,.068,enamel);
     h.lamp(0,Y+.076,.511*s,.872,.056,.012,0x75c5fe,1.402);
     h.box(.515*s,Y+.146,0,.074,.252,1.036,0x3679df);
     h.box(s*.492,-.417,0,.083,.081,.403,brass);
     h.box(0,-.148,s*.182,.535,.129,.118,brass);
     for(const a of either){
       h.trim([s*.531,Y+.124,.427*a],[s*.496,-.401,.168*a],.043,cream);
       h.box(s*.413,Y+.118,.52*a,.129,.147,.024,cream)
     }
  }
}
export function cropRail(kit){
 const h=new Press(),d=new Press();
 // Equal-length, straight track segments around a pair of half circles.
 const cut=60;
 let [u,v]=trolley(0);
 for(let i=1;i<=cut;i++){
    const [x,w]=trolley(i/cut);
    h.beam([u,H,v],[x,H,w],.211,.269,jade);
    h.beam([u,H-.094,v],[x,H-.094,w],.062,.337,cream);
    d.beam([u,H+.094,v],[x,H+.094,w],.043,.293,lit(mint,1.169),light);
    u=x;v=w
 }
 for(const [i,x] of [l,r].entries()){
    h.cylinder(x,H+.027,z,R-.196,.186,enamel,metal,16);
    h.cylinder(x,H-.043,z,.417,.271,ink,metal,12);
    h.cylinder(x,H-.178,z,.196,.072,lit(ivory,1.32),light,12);
    for(const s of either){
       h.trim([x,H+.286,z],[x+s*.762,H+.09,z],.115,brass);
       h.trim([x,H+.286,z],[x,H+.063,z+s*.848],.096,brass)
    }
    const top=datum+6.33,u=i?34.778:30.441;
    h.box(x,H+.25,z+.369,.219,.253,3.184,cream);
    h.trim([x,H+.32,z-R-.236],[u,top,-695.731],.141,tin);
    h.trim([x,H+.231,z+.148],[u,top,-695.731],.172,jade);
    h.box(u,top,-695.773,.399,.375,.54,jade);
    h.box(x,H+.235,z-R-.311,.293,.317,.297,jade);
    h.lamp(x,H+.235,z-R-.467,.181,.145,.038,mint,1.673)
 }
 h.box((l+r)/2,H+.277,z,r-l+.348,.146,.216,jade);
 for(let j=1;j<=3;j++){
   const u=l+(r-l)*j/4;
   h.box(u,H+.192,z,.133,.175,2*R+.284,tin);
   for(const s of either)d.box(u,H+.306,z+s*R,.069,.096,.181,brass)
 }
 kit.add(h,'Sunfold · suspended crop sorter',149);
 kit.add(d,'Sunfold · belt edge',68);
 const cars=Array.from({length:4},(_,j)=>{
    const box=new Press();
    rig(box,j);
    return kit.add(box,'Sunfold · sling '+(j+1),Infinity,false,{moving:true})
 });
 kit.changes.push((t,p)=>{
    const active=abs(p.z-z)<95&&hypot(p.x-32,p.y-H)<91;
    for(const [j,car] of cars.entries()){
       car.visible=active;
       if(!active)continue;
       const [x,w,a]=belt(t,j);
       car.position.set(x,H,w);
       car.rotation.y=a
    }
 });
}
