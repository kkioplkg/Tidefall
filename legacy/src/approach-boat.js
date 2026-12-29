import {Brass,S,mix,blend,plus,glow,metal,lit,stone,wood,zinc,enamel,paving,ink,gun,slate,steel,
 gold,bronze,oak,bark,brass,chalk,cream,amber,coral,opal,peacock,lagoon,garnet,marine,prune,umber,
 brick,limestone} from './approach-mill.js';
import {pendant,seat,word} from './approach-life.js';
const F=1.911;

// An old clinker hull rests in two maintenance cradles. Each station
// controls half-beam, sheer and keel. All the planking is modelled.
function launch(h){
 const frames=[[-5.252,.381,.463,.51],[-4.719,1.041,.364,.208],[-3.113,1.287,.261,.046],
    [-.772,1.339,.223,.021],[1.48,1.247,.317,.036],[3.409,.917,.539,.162],
    [4.667,.439,.773,.411],[5.376,.032,1.071,.816]];
 const Y=F+1.067,Z=1.042;
 const edge=(i,j,s)=>{
    const [x,w,a,b]=frames[i];
    return [x+[.219,.119,.036,.01,0][j]*(i<1?1:i>6?-1:0),
      Y+mix(b,1.004+a,[0,.294,.733,.869,1][j]),Z+w*s*[.149,.774,.971,.984,1][j]];
 };
 for(let i=0;i<frames.length;i++){
   if(i<frames.length-1){
     h.q(edge(i,4,-1),edge(i,4,1),edge(i+1,4,1),edge(i+1,4,-1),oak,wood);
     h.q(edge(i,0,-1),edge(i,0,1),edge(i+1,0,1),edge(i+1,0,-1),prune,metal)
   }
   for(const s of S){
     if(i<frames.length-1){
       for(let j=0;j<4;j++){
         const a=edge(i,j,s),b=edge(i+1,j,s),c=edge(i+1,j+1,s),d=edge(i,j+1,s);
         h.tri(a,b,c,[garnet,peacock,chalk,lagoon][j],enamel);
         h.tri(a,d,c,[garnet,peacock,chalk,lagoon][j],enamel);
         if(j===3)h.beam(c,d,.091,.094,brass,metal);
         if(j===1)h.fine(()=>{
           for(let k=1;k<4;k++)h.beam(blend(a,d,k/4),blend(b,c,k/4),.026,.032,marine,metal)
         })
       }
     }
   }
 }
 for(const i of [0,7])for(let j=0;j<4;j++)h.q(edge(i,j,-1),edge(i,j,1),edge(i,j+1,1),edge(i,j+1,-1),umber,wood);
 h.box(-.876,Y+1.567,Z,3.366,.762,1.814,lagoon,enamel);
 h.box(-.781,Y+2.19,Z,3.234,.712,1.634,marine,enamel);
 h.box(-.857,Y+2.649,Z,3.981,.243,2.082,cream,enamel);
 h.nearer(()=>{
   for(const s of S){
     for(let j=-1;j<=1;j++){
       const x=-.767+j*1.027;
       h.box(x,Y+2.181,Z+s*.844,.878,.596,.041,glow(j?amber:cream,j===-1?.291:.546),lit);
       h.box(x,Y+2.181,Z+s*.887,.036,.591,.064,bronze,metal)
     }
     h.box(-.781,Y+1.697,Z+s*.951,3.483,.079,.09,brass,metal);
     h.led(-.834,Y+2.736,Z+s*1.069,3.827,.036,.026,s<0?opal:coral,.91);
     h.disk(2.66,Y+1.067,Z+s*1.071,.197,.089,brass,metal,10);
     h.disk(2.66,Y+1.067,Z+s*1.127,.157,.04,ink,enamel,10)
   }
   h.box(-1.783,Y+2.921,Z,.739,.387,.718,bronze,metal);
   h.cylinder(-1.783,Y+3.26,Z,.223,.41,ink,metal,8);
   h.cylinder(-1.783,Y+3.474,Z,.278,.127,garnet,metal,8);
   for(let i=1;i<frames.length-1;i++)if(i!==2&&i!==3){
      const [x,w,a]=frames[i];
      h.box(x,Y+1.063+a,Z,.274,.095,w*1.769,oak,wood)
   }
 });
 for(const x of [-3.18,2.54]){
   h.box(x,F+.177,Z,.948,.32,4.11,gun,metal);
   h.box(x,F+.531,Z,.602,.571,2.678,bronze,metal);
   h.box(x,F+.939,Z,.481,.396,.771,bark,wood);
   for(const s of S){
     const a=[x,F+.31,Z+s*1.61],b=[x,F+1.523,Z+s*.832];
     h.beam(a,b,.279,.366,steel,metal);
     h.nearer(()=>{
       h.beam(blend(a,b,.501),b,.348,.443,bronze,metal);
       h.box(x,F+.38,Z+s*1.861,.814,.061,.218,gold,metal)
     })
   }
 }
}

function sling(h){
 const w=8.863;
 // One folded wing drains into the narrow box gutter over the hoist
 // line. Skylights sit between the upper and lower chords of the truss.
 const p=[[-6.399,8.174],[-1.633,7.293],[.312,7.356],[3.294,8.561],[6.036,9.667]];
 const P=(i,x,dy=0)=>[x,p[i][1]+dy,p[i][0]];
 for(let i=0;i<4;i++){
    const a=P(i,-w),b=P(i,w),c=P(i+1,w),d=P(i+1,-w);
    if(i===2)h.pane(a,b,c,d,lagoon);
    else h.ridge(a,b,c,d,.131,i===1?bronze:marine,zinc,peacock);
    h.beam(a,b,.169,.179,bronze,metal);
    if(!i||i===3){
      const q=i?c:b,r=i?d:a;
      h.beam(q,r,.327,.316,gold,metal);
      h.strip(plus(q,0,-.139,i?.149:-.149),plus(r,0,-.139,i?.149:-.149),.052,i?opal:amber,1.031)
    }
    for(let j=0;j<5;j++){
      const x=mix(-8.11,8.11,j/4);
      h.beam(P(i,x),P(i+1,x),.226,.238,slate,metal);
      h.nearer(()=>{
        const u=P(i,x,-.503),v=P(i+1,x,-.503);
        h.beam(u,v,.117,.129,bronze,metal);
        h.beam(u,P(i,x),.079,.099,gold,metal);
        h.beam(v,blend(P(i,x),P(i+1,x),.491),.072,.085,steel,metal);
        h.beam(u,blend(P(i,x),P(i+1,x),.491),.072,.085,steel,metal);
        if(j<4)h.beam(P(i,x+2.024),P(i+1,x+2.024),.097,.122,gold,metal)
      })
    }
 }
 for(let s of S){
    const x=s*7.802;
    for(const [z,y] of [[-5.49,8.037],[4.185,8.911]]){
       h.column(x,z,F,y-F-.248,.536,gun,gold);
       h.beam([x,5.391,z],[x-s*2.034,y-.334,z],.219,.261,bronze,metal);
       h.beam([x,5.543,z],[x,y-.862,z-Math.sign(z)*2.21],.217,.254,bronze,metal);
       h.nearer(()=>h.led(x,4.117,z+.304,.071,2.757,.066,amber,.889))
    }
    h.box(x,6.392,1.048,.41,.524,7.184,brick,metal);
    h.box(x,6.687,1.048,.471,.094,7.196,gold,metal);
    h.nearer(()=>{
      for(let j=0;j<3;j++)pendant(h,x-s*.81,7.103,-1.508+j*2.34,5.947,.259,j===1?opal:amber);
    })
 }
 for(let x of [-3.18,2.54]){
   h.box(x,6.524,1.158,.352,.432,7.578,bronze,metal);
   h.box(x,6.353,1.158,.441,.106,7.598,gold,metal);
   for(const z of [-2.468,4.76])h.box(x,(6.706+(z<0?7.326:9.088))*.5,z,.236,z<0?.699:2.419,.255,slate,metal);
   h.nearer(()=>{
      h.box(x,6.072,1.041,.72,.51,1.091,gun,metal);
      h.box(x,5.759,1.041,.269,.127,.524,brass,metal);
      for(const s of S)h.rail([x,5.731,1.04+.169*s],[x,4.134,1.04+1.173*s],.033,brass,metal,4)
   })
 }
 // Suspended enamel fascia. The wordmark uses real, independently
 // bevelled letters so the lit strokes continue to read at glancing angles.
 for(const s of S)h.box(3.539+s*2.63,8.569,5.708,.069,1.707,.073,bronze,metal);
 h.box(3.539,7.876,5.708,6.364,1.074,.202,gold,metal);
 h.box(3.539,7.876,5.833,6.227,.948,.127,marine,enamel);
 h.nearer(()=>word(h,'TIDELINE',3.539,7.874,5.933,5.318,.559,1,opal,1.276,.279))
}
export function slip(batch){
 const h=new Brass();
 h.base(0,1.681,0,17.324,F-1.681,12.182,brick,paving);
 h.base(0,1.679,6.21,12.531,.118,.341,limestone,stone);
 h.base(0,F,-5.71,15.462,5.729,.329,brick,stone);
 h.box(0,5.38,-5.47,14.914,2.314,.386,bronze,metal);
 for(let j=-2;j<=2;j++){
   const x=2.899*j;
   h.box(x,5.43,-5.226,2.642,1.993,.177,j===-2||j===1?glow(amber,.403):peacock,j===-2||j===1?lit:enamel);
   h.nearer(()=>{
      h.box(x,5.438,-5.083,.098,1.977,.144,bronze,metal);
      h.box(x,5.719,-5.081,2.619,.092,.124,gold,metal)
   })
 }
 h.nearer(()=>{
    h.box(0,2.354,-4.832,13.773,.896,.968,prune,wood);
    h.box(0,2.84,-4.831,13.922,.129,1.099,oak,wood);
    for(let j=-3;j<=3;j++){
      h.box(j*2.063,3.117,-4.844,.728,.433,.501,j%3?marine:umber,metal);
      h.led(j*2.063,3.226,-4.581,.444,.053,.032,j%3?amber:aquaChip,.718)
    }
    seat(h,-5.128,F,5.37,2.299,peacock,-1);
    for(const x of [-5.627,4.601]){
      h.box(x,4.272,4.238,.115,4.838,.127,slate,metal);
      h.box(x,6.641,4.238,2.31,.248,.42,bronze,metal);
      h.led(x,6.478,4.236,2.131,.067,.238,cream,1.497)
    }
 });
 launch(h);sling(h);
 batch.add('Tideline · river launch in dry dock',-45.514,-371.629,h,153,52)
}
const aquaChip=0x5bceda;
