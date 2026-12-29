// The park key uses the same shore, island lobes, terraces and survey as
// the public footpaths. The three roundels mark *buildings*. They are not
// extra teleport targets inside the 3D meshes.
import {lockWalks} from './lock-trail.js';
import {tableWalk,hinge,blades} from './east-fan-plan.js';
import {lake,shore} from './waterfront-plan.js';
import {sightWalk,arcades,branch} from './moon-garden-plan.js';
import {sites} from './landmark-sites.js';
import {banks,beds,path,gardenTrail,contour,reedBanks} from './park-survey.js';
import {deckFront} from './willow-walk.js';

const shelf=contour(lake.n*3,j=>shore(j/3,Math.min(5.821,deckFront(j/3))));
export function gardenBase({land}){
  land([hinge,...blades],'#a77555','#e2b68a',1.09);
  for(const points of banks)land(points,'#47796a','#94bea3',.918);
  for(const [i,bed]of beds.entries())land(bed,i>=6?bed[0][0]<lake.x?'#a55840':'#775980':['#8f5369','#b9637e','#755878','#497a72','#be8e4b','#558c77'][i],'#ffb8b9aa',.753);
  for(const [i,bed] of reedBanks.entries())land(bed,i<2?'#e8b361':'#b8834e','#fce4a689',.628);
  for(const row of arcades)land(row,'#957568','#ffdfb7bb',.846)
}
export function gardenKey({road}){
  road(tableWalk,'#191d32',2.74,2.6);
  road(tableWalk,'#cab4ff',1.17,1.398);
  road(shelf,'#d6ae7fab',.795,.77);
  for(const [i,q]of lockWalks.entries()){
    road(q,'#1a1a2a',2.13,2.245);
    road(q,i?'#9cf4e8':'#ffba76',1.11,1.16)
  }
  for(const r of [path,gardenTrail,sightWalk,branch,[[-181.35,-615.26],[-181.35,-649]]]){
    road(r,'#172b36cf',2.92,3.26);
    road(r,'#ffde96',1.058,1.46)
  }
}
const emblems={
  sail:['M-7.8 6 Q-7 -5 5.3 -9 Q-2 0 -3.2 7','M1.4 -3.5 Q9.2 -4 6.3 7 Q5.8 1.4 0 .2','M1 3.4 l1.23 2.34 q.41 1.85 -1.5 1.85 q-1.59 -.2 -1.11 -1.95 Z'],
  keel:['M-7 6.8L-4.1 -6.8L-1.9 -6.8L-.8 6.8M-7.9 6.8H.27M-8 -2.9H7.4L-1.9 -6.8','M5 -2.6V1 M1.5 2H8L6.4 4.4H3 Z'],
  orchard:['M0 8V.1 Q-5.7 .2 -6.5 -6.3 Q-.8 -5.7 0 -.66 Q.6 -6.7 6.7 -8 Q6.2 -2 .04 0','M-8 .6H-3L0 3H4L7 .85H8M-6.1 4.6H-3.1L-.5 6.6H3.3L5.66 5.2']
};
const strokes=Object.entries(sites).map(([id,q])=>[q,emblems[id].map(s=>new Path2D(s))]);
export function landmarkKey({c,W,H,meter,s,focus,hover,busy,block,rectHit,dot,line}){
 for(const [q,glyph]of strokes){
   const {id,view,mark,accent}=q,[x,y]=meter(mark);
   const active=focus===id,hot=active||hover===id;
   const scale=s*(hot?1.14:1);
   if(active){
      const [u,v]=meter(view),d=Math.hypot(x-u,y-v);
      if(d>27){
        const a=(x-u)/d,b=(y-v)/d,h=Math.min(d*.561,54);
        c.save();c.translate(u,v);c.rotate(Math.atan2(b,a));
        const f=c.createLinearGradient(0,0,h,0);
        f.addColorStop(0,accent+'7f');f.addColorStop(1,accent+'00');
        line([[0,0],[h,-.49*h],[h,.49*h]],null,0,f);
        c.setLineDash([4.8,3.8]);line([[0,0],[d-12,0]],'#101825ca',3.9);
        line([[0,0],[d-12,0]],accent,1.85);c.restore()
      }
   }
   if(x<0||y<0||x>W||y>H)continue;
   c.save();c.translate(x,y);c.scale(scale,scale);
   dot(0,0,15.15,'#061527eb');
   dot(0,0,12.77,hot?accent:'#0e2133',accent,1.407);
   c.strokeStyle=hot?'#122132':accent;c.lineWidth=1.493;
   for(const p of glyph)c.stroke(p);
   c.restore();
   const r=block(x,y,31*scale,31*scale);busy.push(r);rectHit(r,id)
 }
}
