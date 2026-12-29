import {angle,local,worldPoint} from './aurora-plan.js';
const {hypot,atan2}=Math;
export const patioZ=5.192,diningHeight=-.466,journalX=-19.693;
export const journal={x:journalX-.207,z:patioZ+.189,y:diningHeight+.022,leaf:.199,height:.284};
export const onPorch={...worldPoint(journalX,patioZ+2.232),a:.163-angle,b:-.386,fov:56};
// The two tables with residents share neither chairs nor place settings
// with the free tables. Keep the approach outside the arm of each chair.
export const settings=[-25.145,journalX,14.241,25.145];
export function chairAt(p){
 const q=local(p.x,p.z);
 if(p.y>1||q.z>8.36||q.z<2.42)return;
 let match,d=2.061;
 for(const x of settings)for(const s of [-1,1]){
    const a=q.x-x,b=q.z-patioZ-.943*s,l=hypot(a,b);
    if(l>=d||Math.abs(a)>1.95)continue;
    match={x,s,book:x===journalX&&s>0};d=l
 }
 return match
}
export function porchViews(p){
 const q=chairAt(p);if(!q)return [];
 const {x,s,book}=q,z=patioZ+.928*s;
 function aim(u,y,v,X,Y,Z,fov){
   return {...worldPoint(u,v),y,a:atan2(u-X,v-Z)-angle,b:atan2(Y-y,hypot(u-X,v-Z)),fov,upright:false}
 }
 const seat=aim(x-.068,-.012,z,x-(book?.326:.129),-.198,patioZ-.043*s,63);
 const byCup=aim(x+.022,.016,z-.106*s,x+(x===-25.145?-.304:.266),-.377,patioZ+(x===-25.145?-.11:.149),29);
 const near=aim(journal.x,.078,journal.z+.179,journal.x,journal.y,journal.z+.008,36.05);
 const row=aim(x+.061*s,.022,z,x+(x<0?5.6:-5.6),-.043,patioZ+1.757*s,58);
 const lamps=aim(x-.042,.019,z,x+(x<0?6.65:-6.65),1.442,11.481,63);
 return [
   ['innTea',book?'红伞下的留言簿':'露台茶座',seat],
   book?['innBook','岸边留言簿',near]:['innCup','茶还热着',byCup],
   ['innRow','街角',row],['innTree','香草和树荫',lamps]
 ]
}
