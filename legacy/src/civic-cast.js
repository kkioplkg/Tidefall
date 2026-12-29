// The night assembly's working model. Time comes from simulation, never from
// the optics. Only a signed vote can turn a counter. Visiting is read-only.
import atlas from '../assets/workshop/atlas.model.json';
import {foundry} from './workshop.js';
import {packetPose} from './river-life-route.js';
import {trainTime} from './vehicles-train.js';
import {CX,CZ} from './civic-room.js';
import {FORUM} from './observatory-layout.js';
import {centre,reduction} from './plate-plan.js';
export const surface=FORUM+.935;
const sx=x=>(x-centre[0])/reduction,sz=z=>(z-centre[1])/reduction;
export function castAtlas(scene,layer){
 const data=scene.userData;
 const {group,links}=foundry(atlas,{name:'Two banks · the assembly survey',
    origin:[CX,surface,CZ],key:[-.84,1.47,1.06],fill:[1.47,1.83,-.623],
    ambient:[.248,.286,.385],tungsten:[1.221,.934,.642],day:[.374,.775,1.259],lampSize:.781});
 layer.add(group);group.userData.animated=true;
 const {Shuttle,Packet,Local,Fare,Meal,Landing,Bowl}=links;
 // Five cars pass under brass hoods at each edge. Cut only this mesh
 // halfway inside the portals so a coach cannot glide out over open sea.
 Local.material=Local.material.clone();
 Local.material.uniforms=Shuttle.material.uniforms;
 Local.material.fragmentShader=Local.material.fragmentShader.replace('void main(){',
    'void main(){ if(abs(wp.x-('+ (CX+sx(0)) +'))>'+ (146/reduction) +')discard;');
 const ship={};let last=-1;
 const dress=(mesh,subsidy,dt)=>{
    const goal=subsidy?Math.PI:0;
    const diff=goal-mesh.rotation.x;
    if(diff)mesh.rotation.x+=Math.sign(diff)*Math.min(Math.abs(diff),dt*4.86)
 };
 data.assemblyPlate={group,links};
 return (t,p)=>{
    // There is no useful silhouette beyond the table craft's distant ring.
    group.visible=Math.hypot(p.x-CX,p.z-CZ,p.y-surface)<33;
    if(!group.visible){last=-1;return}
    const dt=last<0||t<last?1:t-last;last=t;
    const vote=data.ballot?.result||0;
    dress(Fare,vote===1,dt);dress(Meal,vote===2,dt);
    Landing.visible=vote===1;Bowl.visible=vote===2;
    const line=data.atlasCity.shift.peek(),old=trainTime(t);
    Shuttle.position.z=sz(line.z);
    Local.position.x=sx(old.x);
    Local.visible=Math.abs(old.x)<188;
    packetPose(t,ship);
    Packet.position.x=sx(ship.x);Packet.position.z=sz(ship.z);
    Packet.rotation.set(ship.pitch,ship.yaw,ship.roll,'YXZ')
 }
}
