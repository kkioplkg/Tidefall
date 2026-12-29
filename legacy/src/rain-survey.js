// One read-only plan for the drawn map, the workshop and the public
// verification. The dashed violet twin stroke marks a covered cut.
import {fans,meanders,canals,bowl} from './mist-plan.js';
import {yardPlan} from './turnout-plan.js';
import {fallSurvey} from './upper-water-plan.js';
import {lots,bounds} from './north-plan.js';
import {stationSurvey} from './dispatch-plan.js';
const {cos,sin,PI}=Math;
const circle=(x,z,r,n=16)=>Array.from({length:n},(_,j)=>[x+r*sin(2*PI*j/n),z+r*cos(2*PI*j/n)]);
export const springPlan={
 falls:fallSurvey(bounds.n),
 fans:fans.map(([x,z,r,h],i)=>({x,z,r,h,R:bowl(i)})),meanders,
 channels:canals.map(q=>q.steps.filter((a,i)=>i%3===0||i+1===q.steps.length).map(([x,z])=>[x,z])),
 station:stationSurvey,yard:yardPlan(lots())
};
const basins=springPlan.fans.map(({x,z,r,R})=>({pool:circle(x,z,R),
 leaves:Array.from({length:12},(_,i)=>{
  const k=i*PI/6,l=i%2?.69:.89,p=a=>[x+r*l*sin(a),z+r*l*cos(a)];
  return [[x,z],p(k-.167),[x+1.09*r*l*sin(k),z+1.09*r*l*cos(k)],p(k+.167)]
 })}));
const tones=['#79e8be','#ffad84','#99c5ff'];
// A cool contour in the distance, a sharp copper landing on the near
// shore. Surveyed heights live in the same register as the relief model.
function upland({land,road,meter,dot,k,type}){
 const {levels,bridges,deck,coin,seats}=springPlan.falls;
 const tint=['#0f4251','#194957','#245663','#2c5b65','#32606c','#3b6a71','#44717b'];
 for(let i=0;i<levels.length;i++){
    const {edge,crest,back}=levels[i],rim=[edge[0][0],back],end=[edge.at(-1)[0],back];
    const nextEdge=levels[i+1]?.edge;
    const u=edge[0],v=edge.at(-1),l=nextEdge?.[0]||[rim[0]+9.76,back],r=nextEdge?.at(-1)||[end[0]-9.76,back];
    // The exposed bands narrow uphill. The dark buttresses and the
    // maintenance bridge have no connection to the public paths.
    const cut=(a,b)=>[a[0]+(b[0]-a[0])*.24,a[1]+(b[1]-a[1])*.64];
    land([l,cut(u,l),...edge,cut(v,r),r,...(nextEdge?nextEdge.slice(1,-1).reverse():[])],tint[i],'#497989b8',.631);
    if(k>.71)road(edge,'#6b9e9891',.629,.655);
    const next=levels[i+1]?.crest||crest.map(([x])=>[x,back]);
    land(crest.concat(next.slice().reverse()),'#5097ab90');
    if(i)road(crest,'#b1eee2',1.198,1.11)
 }
 if(k>.72)for(const path of bridges){
    const line=path.map(([x,,z])=>[x,z]);
    road(line,'#182f3f',2.456,1.641);
    road(line,'#c28267',.957,1.059)
 }
 if(k>1.925&&type){
    const [x,y]=meter([-210.8,-954]);
    type('上游蓄水区',x,y,'#cef5ee',11,'center','600',true);
    type('不通行',x,y+14,'#b3dcd6',10,'center','500',true)
 }
 land(deck,'#77503e','#f2c27a',1.19);
 road([deck[0],deck.at(-1)],'#143449',1.583,1.14);
 if(k>1.52){
    for(const seat of seats)road(seat,'#fee3b7',1.157,1.235);
    dot(...meter(coin),Math.max(1.23,k*.945),'#1d4247','#f4cb75',.839)
 }
}
export function springInset({land,road,meter,dot,k,yaw=0,type}){
 upland({land,road,meter,dot,k,type});
 const {hub:[tx,tz],radius,canopies,yoke,arms,crank}=springPlan.yard;
 const paint=['#cacaff','#ffd097','#ff9783'];
 for(const {side,s} of canopies)
   land(side,s>0?'#74473aca':'#317071d6',s>0?'#ff9a76':'#88eee6',.873);
 for(let j=0;j<6;j++)road(arms[j],paint[j>>1],.818,.789);
 road(yoke,'#172437',2.767,1.664);
 road(yoke,'#f4ce8e',1.25,.997);
 for(const p of yoke)dot(...meter(p),Math.max(1.434,1.163*k),'#efce97','#4d455f',.857);
 dot(...meter([tx,tz]),k*radius,'#51405a','#f6cf80',1.067);
 const ray=s=>[tx-s*radius*sin(yaw),tz-s*radius*cos(yaw)];
 road([ray(1),ray(-1)],'#81f6f1',.87,1.073);
 if(k>2.2){
    dot(...meter(crank),Math.max(2.331,.778*k),'#ff7962','#ffefb4',.972);
    dot(...meter(ray(.692)),Math.max(1.77,.617*k),'#ffe592')
 }
 const {station:{core,spines,jambs,track,gardenLink,clockFace},channels}=springPlan;
 land(core,'#393264cd','#c5b0ffa6',.89);
 for(const b of spines)land(b.face,'#876eb479','#d4d2f2aa',.816);
 road(jambs,'#f9bc75',1.161,1.01);
 for(const l of [gardenLink,track])road(l,'#131a2dd8',3.214,2.161);
 road(gardenLink,'#ffda99',1.18,1.056);
 road(track,'#c3afff',1.526,1.197);
 if(k>2.2){
    const [x,z]=meter([clockFace.x,clockFace.z]);
    dot(x,z,3.28,'#413564','#e3d1fd',1.263)
 }
 for(const [i,u] of channels.entries()){
    road(u,'#111f27ce',2.54,2.33);
    road(u,tones[i],1.316,1.178)
 }
 for(const [i,p] of meanders.entries())land(p,'#4e856cce',tones[i>>2]+'c9',.628);
 for(const [i,{leaves,pool}] of basins.entries()){
    const c=tones[i];
    for(const p of leaves)land(p,c+'59',k>2.3?c+'85':null,.584);
    land(pool,'#213849',c,1.063)
 }
}
