// One forest, not a separate mesh per tree. The lake, inhabited balconies
// and courtyard planters share the atlas with the original south gardens.
import * as T from 'three';
import {treeRecord,buildTree} from './banks-grove.js';
import {deckFront} from './willow-walk.js';
import {bankPoint} from './shore-rock.js';
import {forestBatch} from './banks-leaves.js';
import {shore,lake,lakePier,isles,ternPier} from './waterfront-plan.js';
import {datum as y,stamp,stream} from './north-plan.js';

const {sin,cos,PI,abs,min,max,hypot}=Math;
const tau=2*PI,turn=2.399963229728653;
const colors=[
 [0x284a43,0x224747,0x234f55,0x375844],
 [0x374c33,0x23544a,0x3e5e42,0x235248],
 [0x1b3b43,0x1e363e,0x2b4246,0x173238],
 [0x7c392c,0x623143,0x744029,0x643645],
 [0x22413a,0x294751,0x29413a,0x1d393b]
].map(r=>r.map(c=>new T.Color(c).toArray()));

export function tree(kit,x,H,z,size,key,autumn=false,willowTree=false,tint=null){
  const species=autumn?3:willowTree?1:(key%9<5?0:key%9<7?2:4);
  (kit.api.groves??=[]).push({x,H,z,size,key,species,tint})
}
function lightList(){
 const lamps=[];
 for(let i=0;i<lake.n;i+=7){
   const [x,z]=shore(i,5.131);
   if(i>89&&i<117||i===154||abs(shore(i)[0]-lakePier.x)<6)continue;
   lamps.push({x,y:y+1.324,z,tone:[.188,.089,.04],power:.77,reach:8.6,spread:1/73.96})
 }
 return lamps
}
function gardenBed(records,kit){
  const rng=stream(stamp(kit.api.seed,7791,91)),span=(a,b)=>a+(b-a)*rng();
  function tuft(x,h,z,size,type,shift=0){
     const o=treeRecord(x,h,z,size,'grass',1,0);
     o.mid=71+size*12;o.near=26+size*6;
     o.cut=[0,1/(o.mid-5),1/(o.near-3)];
     const theta=span(0,tau),reed=type>=14,wild=type===13;
     const light=span(.64,1.35);
     const tone=reed?(shift>.53?[.129,.082,.044]:[.058,.075,.034]):
       wild?[.027,.033,.042]:[.019,.052,.049];
     for(let j=0;j<(reed?9:7);j++){
        const band=j<2?0:j<5?1:2,a=theta+j*turn,s=sin(a),c=cos(a);
        const spread=size*(j<2?.094:span(.136,reed?.434:.64));
        const r=size*(j<2?(reed?.511:.762):span(.22,.493)),up=size*span(.405,.589);
        const bend=span(.11,reed?.397:.71)*up;
        const strength=light*span(.67,1.19);
        o.canopy[band].push(x+c*spread,h+up*.79,z+s*spread,j%4||reed?type:12,r*s,0,-r*c,o.cut[band],
          c*bend,up,s*bend,size*(reed?.083:.049),...tone.map(k=>k*strength),wild?1.27:reed?.407:.06)
     }
     if(z< -824&&z> -849&&abs(x-ternPier.x)<2.51)return;
     if(h>y)kit.shadow(x,z,size*1.266,size*.95,theta,.62);
     records.push(o)
  }
  // Windward shallows. Larger fingers of amber reed only grow on the
  // western shelf. Open gaps at the jetty and the north seat frame the
  // two reflected silhouettes, even at a child's eye height.
  for(let i=0;i<lake.n;i++){
     const [a,b]=shore(i);
     if(abs(a-lakePier.x)<7.65&&b> -720||abs(a+177)<12.6&&b< -806)continue;
     const west=i>67&&i<119;
     const swell=sin(i*.324+1.43)+.64*cos(i*.747)+.47*sin(i*.571);
     const size=west?1.05:.75;
     const count=west?3+max(0,Math.floor(5.74*swell)):swell>.44?4:1;
     for(let j=0;j<count;j++){
       const dist=span(.26,west?max(.82,3.44*swell):1.69);
       const [u,v]=shore(i+rng(),-dist);
       tuft(u,y-.083,v,span(.7,1.62)*size,14+(j%2),sin(i*.47+j*.21))
     }
     const group=swell>0?3:1;
     for(let j=0;j<group;j++){
       const n=i+rng(),off=span(.64,3.419);
       if(off+.467>deckFront(n))continue;
       const [u,v]=shore(n,off);
       tuft(u,y+.012,v,span(.36,.876),j%2&&swell>.381?13:11)
     }
  }
  for(const id of isles.keys())for(let i=0;i<97;i++){
      const [a,h,b]=bankPoint(id,i*turn,span(.66,1.024));
      tuft(a,h-.088,b,span(.422,1.128),id===0?14:(i%4?11:13))
  }
  for(const bed of kit.api.flowers||[])tuft(...bed);
  for(const t of kit.api.groves){
    if(abs(t.H-y)>.2)continue;
    const rng=stream(stamp(t.key,398,271));
    for(let j=0;j<9;j++){
       const theta=rng()*tau,r=.56+1.048*rng();
       tuft(t.x+cos(theta)*r,t.H,t.z+sin(theta)*r,.44+.441*rng(),j%3?11:13)
    }
  }
}
export function lakeWoods(kit){
  const records=[],lights=lightList(),bounds=new T.Box3();
  for(const {x,H,z,size,key,species,tint} of kit.api.groves){
    const o=treeRecord(x,H,z,size,'pool',1.094,key);
    o.species=species;o.top=34;o.tint=tint?new T.Color(tint).toArray():colors[species][(key>>>10)%4];
    buildTree(o,null,lights);records.push(o);
    if(H<y+.92){
       const scale=size*.47;
       kit.shadow(x,z,scale,scale*.9,.317,.75);
       kit.shadow(x,z,1.07,1.19,0,.851);
       kit.shadow(x+.25*size,z-.193*size,scale*.882,scale*.58,-.738,.45);
    }
  }
  gardenBed(records,kit);
  for(const o of records){
    const r=o.h+1.32;
    bounds.expandByPoint(new T.Vector3(o.x-r,o.y-1.7,o.z-r));
    bounds.expandByPoint(new T.Vector3(o.x+r,o.y+r,o.z+r))
  }
  const forest=new T.Group();forest.name='Starmere · shore, islands & courtyards';kit.group.add(forest);
  const update=forestBatch(forest,records,bounds,{top:34,mirror:y});
  for(const mesh of forest.children)mesh.name=mesh.name.replace('West gardens','Starmere');
  kit.api.wood={trees:kit.api.groves.length,clumps:records.length-kit.api.groves.length};
  kit.changes.push((t,p,camera)=>update(t,camera))
}
