import {Brass,S,blend,plus,glow,metal,lit,stone,wood,zinc,enamel,velvet,paving,grate,gun,slate,
 steel,gold,bronze,oak,bark,brass,prune,ivory,cream,amber,opal,aqua,peacock,lagoon,garnet,marine,
 umber,brick,limestone} from './approach-mill.js';
import {display} from './approach-windows.js';
import {pot,table,seat} from './approach-life.js';
const {sin,abs}=Math;
const F=4.552;
const hues=[0x83503f,0x623d3e,0x866052,0x805647,0x715151,0x53434b];
const faces=[peacock,prune,marine,gun,peacock,prune];
const accents=[amber,opal,cream,amber,aqua,amber];
// Individual concessions in the old trading houses. Narrow hot rooms and
// quiet sealed bays alternate down the service lane. The two elevations of
// a given building use the same floor slab and the same height of joinery.
function rooms(h,x,d,y,id){
 const t=hues[id],tone=accents[id],roof=faces[id];
 const lo=1.687,cut=1.937+.18*(id%3),level=F+.329;
 h.base(x,lo,d/2,9.864,F-lo,d-.653,t,stone);
 h.base(x,F,d/2,9.838,y-F,d-2*cut,prune,stone);
 h.box(x,F-.08,d/2,10.047,.174,d-.218,slate,metal);
 h.box(x,y-.086,d/2,10.041,.181,d-.089,slate,metal);
 for(let s of S){
    h.base(x+s*4.846,F,d/2,.241,y-F,d-.315,t,stone);
    const z=s<0?.628:d-.628;
    const q=(u,h,w=0)=>[x+u,h,z+s*w];
    h.base(x,F,z,9.754,.368,.528,t,stone);
    h.base(x,y-.532,z,9.747,.421,.663,t,stone);
    h.led(x,y-.606,z+s*.192,9.003,.044,.084,tone,.457);
    const bays=id===3||id===1?4:3;
    const w=9.277/bays;
    for(let i=0;i<=bays;i++){
      const u=(i-bays*.5)*w;
      h.base(x+u,F,z,.294,y-F,.441,t,stone);
      h.nearer(()=>{
        h.base(x+u,lo,z+s*.374,.36,F-lo,.222,t,stone);
        h.base(x+u,level,z+s*.222,.157,y-level-.316,.092,bronze,metal);
        h.box(x+u,F+.047,z+s*.281,.51,.239,.237,limestone,stone)
      });
      if(i===bays)continue;
      const a=u+w*.5,b=x+a;
      const warm=(i+id+(s>0?2:1))%3,litRoom=warm===2;
      h.base(b,lo+.113,z+s*.349,w-.441,2.505,.219,gun,metal);
      h.base(b,F+.356,z-s*(cut-.735),w-.227,y-F-.712,.146,
         litRoom?s>0?glow(id%2?amber:ivory,.266):id%2?prune:bark:warm===1?peacock:marine,
         litRoom&&s>0?lit:enamel);
      h.pane(q(u+.137,level),q(u+w-.137,level),q(u+w-.137,y-.509),q(u+.137,y-.509),warm?peacock:bronze);
      h.nearer(()=>{
        const door=(i===1||i===3)&&s>0;
        if(door){
           h.base(b,lo+.091,z+s*.498,1.346,2.435,.133,oak,wood);
           h.base(b,lo+.784,z+s*.587,.911,1.219,.071,warm?marine:glow(tone,.636),warm?enamel:lit);
           h.box(b,lo+1.338,z+s*.623,.112,1.184,.099,bronze,metal)
        }else{
           h.base(b,lo+.224,z+s*.493,w-.715,1.639,.127,warm?marine:glow(cream,.319),warm?enamel:lit);
           h.box(b,lo+1.076,z+s*.624,.078,1.677,.168,gold,metal);
           h.led(b,lo+2.137,z+s*.529,w-.867,.038,.097,tone,.519)
        }
        h.box(b,y-.872,z+s*.03,w-.287,.069,.193,gold,metal);
        h.box(b,(y+level)*.5-.213,z+s*.069,.063,y-level-.399,.158,bronze,metal);
        if(s<0)display(h,b,z,w,y,id,i,warm);
        if(warm===1){
           if(s>0)h.base(b,F+.399,z-s*.418,w-.336,y-F-1.179,.089,steel,grate)
        }
        else{
           h.box(b,F+.799,z-s*.892,w-.427,.538,.674,litRoom?bark:gun,wood);
           h.box(b,F+1.087,z-s*.889,w-.357,.071,.739,litRoom?gold:bronze,metal);
           if(litRoom&&s>0){
              h.base(b+.428,F+1.146,z-s*.85,.049,.381,.056,bronze,metal);
              h.base(b+.427,F+1.501,z-s*.847,.384,.241,.276,glow(cream,1.772),lit);
           }
        }
      });
      if(s>0)h.fine(()=>{
        for(let j of S){
          const K=b+j*w*.329;
          if(litRoom)h.base(K,F+.444,z-s*.198,w*.188,y-F-1.007,.139,id%2?prune:garnet,velvet);
          else h.base(K,F+.428,z-s*.298,.043,y-F-.826,.079,slate,metal)
        }
        if(warm===0){
          pot(h,b,F+.471,z-s*.279,.167,1.381,2+i+id,brick);
          h.box(b,F+.419,z-s*.283,.754,.124,.562,bronze,metal)
        }
        if(litRoom)for(let j=0;j<4;j++){
           h.base(b-.523+j*.119,F+1.133,z-s*.73,.099,.163+.145*sin(i+j)*sin(i+j),.152,
             j%2?lagoon:oak,wood)
        }
      })
    }
    h.nearer(()=>{
      h.box(x,F+.128,z+s*.288,9.87,.099,.355,bronze,metal);
      h.box(x,level+.077,z+s*.352,9.708,.048,.188,gold,metal);
      if(id===1||id===4)h.lowrail(x-4.764,x+4.764,F+.131,z+s*.448,gun,bronze,1.738);
      if(s>0&&id!==3){
        h.ridge(q(-4.828,F-.017,.384),q(4.828,F-.017,.384),
          q(4.828,F-.374,1.189),q(-4.828,F-.374,1.189),.127,roof,zinc,bronze);
        h.led(x,F-.499,z+1.172,8.991,.041,.055,tone,.787)
      }
    })
 }
}
function folded(h,x,d,y,id,ribs){
 const roof=faces[id],tone=accents[id];
 const p=(j,z)=>[x+ribs[j][0],y+ribs[j][1],z];
 for(let j=0;j<ribs.length-1;j++){
   const a=p(j,.093),b=p(j+1,.093),c=p(j+1,d-.069),u=p(j,d-.069);
   h.ridge(a,b,c,u,.155,j%2?roof:slate,zinc,gun);
   h.beam(b,c,.118,.147,bronze,metal);
   for(let s of S){
      const z=s<0?.42:d-.391;
      const l=p(j,z),r=p(j+1,z),v=[r[0],y-.047,z],w=[l[0],y-.047,z];
      const visible=(j===1||id===2&&j===0)&&Math.abs(l[0]-r[0])>1.83;
      if(!visible)h.q(l,r,v,w,hues[id],stone);
      else{
        h.pane(l,r,v,w,peacock);
        h.q(plus(l,0,-.282,-s*1.626),plus(r,0,-.282,-s*1.626),plus(v,0,.018,-s*1.626),
            plus(w,0,.018,-s*1.626),prune,metal)
      }
      h.nearer(()=>{
        h.beam(l,r,.101,.111,gold,metal);
        if(visible){
           for(let m=0;m<5;m++){
             const k=blend(l,r,m/5);
             h.beam(k,[k[0],y-.048,z],.063,.097,bronze,metal)
           }
           h.led((l[0]+r[0])*.5,y+.317,z-s*.548,abs(l[0]-r[0])*.82,.103,.078,tone,.59)
        }
      })
   }
   h.nearer(()=>{
     for(let m=1;m<4;m++){
       const u=m/4,z=d*u;
       h.beam(plus(p(j,z),0,.014,0),plus(p(j+1,z),0,.014,0),.072,.071,steel,metal);
     }
     if(j===1&&id%2===0)h.strip(plus(a,0,.036,0),plus(b,0,.036,0),.041,tone,.819)
   })
 }
 h.nearer(()=>{
    for(let j=0;j<2;j++){
       const a=x+(id%2?-1:1)*(2.834+j*.625);
       h.base(a,y+.042,d*.692,.472,2.964,.538,brick,stone);
       h.base(a,y+2.988,d*.692,.636,.21,.738,slate,metal)
    }
 })
}
function terrace(h,x,d,y,id){
 const cold=id===1,tone=accents[id],roof=faces[id],s=cold?-1:1;
 h.base(x,y-.021,d*.5,9.764,.153,d-.636,gun,paving);
 const u=x+s*1.918,H=cold?2.781:3.464;
 h.base(u,y+.133,d*.589,5.548,H,d*.575,hues[id],stone);
 h.box(u,y+H+.196,d*.589,5.868,.243,d*.624,roof,zinc);
 h.led(u,y+H+.214,d*.905,5.681,.053,.052,tone,.837);
 for(let t of S){
    const z=d*(.589+.304*t);
    h.base(u,y+.69,z,4.899,H-1.082,d*.048,gun,enamel);
    h.nearer(()=>{
       h.base(u,y+.806,z+t*.263,4.573,H-1.542,.089,cold?marine:glow(cream,.154),cold?enamel:lit);
       for(let i=-2;i<=2;i++)h.box(u+i*.978,y+H*.484,z+.398*t,.084,H-1.39,.157,bronze,metal);
       h.lowrail(x-4.717,x+4.717,y+.147,d*.5+t*(d*.5-.444),slate,brass,1.91)
    })
 }
 const rv=y+H+.443;
 if(!cold){
    h.box(u+s*.8,rv+.614,d*.536,2.183,1.241,2.203,peacock,grate);
    h.box(u+s*.8,rv+1.314,d*.536,2.373,.189,2.48,slate,metal);
    h.led(u+s*.8,rv+1.417,d*.536,1.242,.021,.142,tone,.976)
 }
 h.nearer(()=>{
    const a=x-3*s;
    h.base(a,y+.186,d*.633,.617,2.463,.752,bronze,metal);
    h.box(a,y+2.731,d*.633,2.127,.138,1.592,slate,metal);
    for(let i=-2;i<=2;i++)h.box(a,y+2.837,d*.633+i*.249,1.873,.079,.099,steel,metal);
    pot(h,x-2.714*s,y+.166,1.693,.393,1.84,2+id,umber);
    pot(h,x+1.86*s,y+.166,1.273,.354,1.467,6+id,prune);
 });
 h.fine(()=>{
   seat(h,x-s*2.742,y+.175,4.839,2.852,cold?garnet:peacock,-1);
   table(h,x-s*2.742,y+.16,3.51,.452,tone)
 })
}
const slopes={
 0:[[-4.979,.262],[-3.112,2.183],[-.928,3.137],[1.417,3.137],[3.134,2.111],[4.982,.283]],
 2:[[-4.972,.197],[-1.811,1.886],[3.136,1.89],[4.972,.239]],
 3:[[-4.968,.286],[-1.742,3.124],[-1.084,.789],[2.557,3.178],[4.934,.338]],
 5:[[-4.966,.417],[-1.552,2.813],[1.766,2.813],[4.915,.22]]
};
export function houses(batch,lots){
 for(const west of [true,false]){
   const h=new Brass(),C=west?-123.4:-52;
   for(let i=0;i<3;i++){
     const x=(i-1)*10.2,id=i+(west?0:3);
     const p=lots.find(o=>abs(o.x-C-x)<.01);
     const d=395.46+p.z,y=p.t+(id===1?.082:id===4?.543:0);
     rooms(h,x,d,y,id);
     if(id===1||id===4)terrace(h,x,d,y,id);else folded(h,x,d,y,id,slopes[id])
   }
   batch.add(west?'Lantern street · lofts':'Lantern street · copper roofs',C,-395.46,h,142,58)
 }
}
