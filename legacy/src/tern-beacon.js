// Both weather vanes are sighting marks for the same park launch.
// The beak follows its real bearing across the reeds. A porch light
// under each wing warms as the boat approaches that slip.
import {foundry} from './workshop.js';
import asset from '../assets/workshop/weathercock.model.json';
import {datum as y} from './north-plan.js';
import {brass,metal,grate,copper,lit,ink,light,ivory,tau} from './north-engine.js';
import {berths} from './tern-plan.js';
const {hypot,sin,cos,atan2,min,max}=Math;
const sea=0x82ffde,sun=0xffbc6f,rust=0x9f5236,green=0x135253,patina=0x437677;
const lift=3.634;
function collar(h,d,x,z,color){
 const K=(b,r,l,c,k=metal,n=12)=>h.cylinder(x,y+b,z,r,l,c,k,n);
 K(.156,.324,.292,green,grate);
 K(.31,.308,.088,brass);
 K(.842,.236,1.057,rust);
 K(1.43,.278,.219,green);
 K(1.571,.246,.129,lit(color,1.398),light);
 K(1.696,.27,.131,brass);
 K(2.366,.149,1.243,ink,metal,12);
 K(3.187,.223,.535,green);
 for(const H of [1.834,2.941,3.207,3.453,3.597])K(H,.264,.069,H===3.207?rust:brass);
 K(3.521,.248,.137,patina);
 for(let k=0;k<8;k++){
   const a=k*tau/8,X=sin(a),Z=cos(a);
   const p=(r,b)=>[x+X*r,y+b,z+r*Z];
   h.trim(p(.17,1.844),p(.17,2.945),.046,k%2?copper:brass);
   d.trim(p(.235,.457),p(.235,1.32),.041,green);
   if(k%2)continue;
   h.trim(p(.174,2.677),p(.443,3.377),.069,brass);
   h.trim(p(.443,3.377),p(.182,3.453),.056,patina);
   d.trim(p(.433,3.358),p(.217,3.263),.047,lit(ivory,1.626),light)
 }
}
export function ternBeacon(kit,h,d,x,z,i){
 const origin=[x,y+lift,z],home=berths[i];
 const craft=foundry(asset,{name:'Shear · '+home.label,origin,
    key:[-2.531,3.619,2.418],fill:[1.374,-.744,-1.658],lampSize:2.437,
    ambient:[.141,.176,.241],day:[.323,.526,.786],tungsten:[1.644,1.043,.622],strength:1.007});
 kit.group.add(craft.group);
 const {Frame,Vane}=craft.links;
 Frame.userData.solidRoof=true;
 (kit.api.ternMarks??=[])[i]={craft,origin};
 collar(h,d,x,z,i?sea:sun);
 kit.solid(x,z,.561,.561,.341,'Tern sight · '+home.label);
 kit.pool(x,z,i?sea:sun,5.123,5.883,.896);
 kit.changes.push((t,p,camera)=>{
    const q=kit.api.lake.launch.pose();
    craft.group.visible=hypot(p.x-x,p.y-origin[1],p.z-z)*(camera.userData.lodScale||1)<213;
    Vane.rotation.y=atan2(q.x-x,q.z-z);
    const proximity=max(0,min(1,1-hypot(home.x-q.x,home.z-q.z)/34.1));
    craft.uniforms.tungsten.value.set(.561+.763*proximity,.796,.697-.352*proximity);
    craft.uniforms.strength.value=.716+.091*proximity
 })
}
