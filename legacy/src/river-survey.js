import {left,right} from './bank-lines.js';
import {shoal} from './port-reedbed.js';
import {gate} from './landing-walk-plan.js';
import {worldPoint,bay,flights,tableView} from './aurora-plan.js';
import {mailRail,westStop,postalSpot} from './quay-mail-plan.js';

const pair=({x,z})=>[x,z];
const inn=(x,z)=>pair(worldPoint(x,z));
const bank=s=>Array.from({length:35},(_,i)=>{
  const [x,,z]=shoal(s===1?i/34:1-i/34,s);
  return [x,z]
});
const bar=[...bank(1),...bank(-1)];
const oldPort=[[0,2.6],[0,1.047],[gate,1.047]];
const ramp=[[90,-238.4],[92.5,-241.2],inn(-.28,19.593),inn(0,11.847),inn(0,3.821)];
const up=[inn(0,-16.51),inn(-13.07,-16.51),inn(-13.07,-5.28),inn(bay,-5.28),inn(bay,-2.17),pair(tableView)];
const branch=[[90,-238.4],[97,-238.4],pair(postalSpot)];

// These are the limits of the surveyed blocks. The reach between them
// stays water blue rather than taking on the colour of the roofs.
export const bankExtent=[
 [...left,[-200,-391],[-315,-391],[-315,-33],[-220,-33],[-190,-48]],
 [...right,[195,-391],[332,-391],[332,-28],[174,-28]]
];
export function inkBanks({land,road,k}){
 const [west,east]=bankExtent;
 land(west,'#1f3b42');land(east,'#293c4b');
 const foot=left.map(([x,z])=>[x-27,z]);
 const inner=left.map(([x,z])=>[x-82,z]);
 land([...foot,...inner.reverse()],'#234748');
 for(const lane of [left,right]){
    for(const [width,col] of [[9.6,'#4d9eac14'],[6.31,'#6ba9be28'],[1.37,'#92c8c9a1']]){
       road(lane,col,width,.83)
    }
 }
}
 
// Plan geometry is shared with the three-dimensional banks. The ochre line
// follows the continuous walk through the portico and over all three flights.
export function riverSurvey({land,road,facet,meter,dot,k,c,walk,page}){
 const detail=page==='river', ferry=page==='city'||detail;
 if(!walk)return;
 const lot=(x,z,w,h,col,border)=>land([inn(x,z),inn(x+w,z),inn(x+w,z+h),inn(x,z+h)],col,border,.79);
 const strip=(path,l,r,col,b)=>{
   land([...path,...[...path].reverse().map(([u,v])=>[u+r,v])],col);
   road(path,b,l,.79)
 };
 c.save();
 if(ferry){
    strip(left,2.45,-31,'#284c4e9e','#749f8c');
    strip(right,1.7,28,'#34445265','#96a7a4');
    if(detail){
       strip(left.map(([x,z])=>[x-14,z]),1.6,-8,'#355851','#456a62');
       strip(right.map(([x,z])=>[x+9,z]),1.4,11,'#3e5361','#506c77');
       for(let j=0;j<left.length-2;j++){
          const [a,b]=left[j],[u,v]=left[j+1];
          for(let i=0;i<6;i++){
             const f=i/6;
             dot(...meter([a+(u-a)*f-5.6-2.4*Math.cos(i+j*6),b+(v-b)*f]),k*(i%3*.47+1.74),'#42685b','#234947',.68)
          }
       }
    }
    lot(-28.54,-18,57.08,38.17,'#40505b','#667b7e');
    land([inn(-28.54,19.51),inn(28.54,19.51),[139,-236],[85.25,-236]],'#40505b');
    lot(-28.54,-18,57.08,19.72,'#674c42','#eab580');
    if(detail&&k>2.67){
       lot(-3.211,-4.89,6.422,5.635,'#ad7359','#c89a76');
       lot(-1.41,-17.556,2.82,13.261,'#996246','#c68158');
       lot(-14.247,-17.701,15.526,2.424,'#88533d','#db9761');
       lot(-14.233,-15.256,2.324,9.727,'#996246','#c68158');
       lot(-21.626,-6.45,9.681,2.112,'#98724d','#c99e77');
    }
    if(k<=2.67)lot(-3.32,-18,6.64,20.19,'#966247');
    for(const sign of [-1,1]){
       for(const z of [9.2,15.35])lot(4.22*sign-2.65,z-.948,5.3,1.896,'#71a6bd','#acd3d6');
       for(let j=2;j<=5;j++){
          lot(5.688*j*sign-2.34,9.12,4.68,4.73,'#327961','#548671');
          dot(...meter(inn(5.688*j*sign,11.481)),1.52*k,'#64a581')
       }
    }
    for(const x of [103.53,110,118.6])facet(x,-241.15,6.22,5.1,'#84633f');
    road([[99.7,mailRail],[186.6,mailRail]],'#c69972',1.77,.9);
    dot(...meter([westStop,mailRail]),Math.max(1.6,1.86*k),'#ffdea7');
 }
 land(bar,'#365e52','#649a80',.83);
 const deck=walk.path.map(pair);
 road(deck,'#0b1523',4.89,4.3);
 road(deck,'#7798a7',3.96,2.18);
 if(detail){
    for(const box of flights){
       const {x,z,dx,dz,length,n}=box;
       for(let i=0;i<n;i+=k>6?1:3){
          const u=x+dx*length*i/n,v=z+dz*length*i/n;
          road([inn(u-1.11*dz,v+1.11*dx),inn(u+1.11*dz,v-1.11*dx)],'#f5d0b8',.124,.56)
       }
    }
    lot(bay-3.419,-4.16,6.838,4.9,'#b47e51','#ffddad');
    const way=[...oldPort,...deck,...ramp,...up];
    road(way,'#131b29',1.66,5.41);
    road(way,'#ffd094',.793,2.38);
    c.setLineDash([3,3]);road(branch,'#ffd094',.83,2.03);
    if(k>=2.4)road([inn(0,7.55),inn(-19.693,7.424)],'#f79b7a',.54,1.81);
 }else if(page==='city')road(deck,'#ffc987',1.238,1.37);
 c.restore()
}
