import {Brass,S,pi,mix,blend,plus,glow,metal,lit,stone,wood,zinc,enamel,paving,grate,gun,slate,
 steel,gold,bronze,oak,prune,ivory,cream,amber,opal,peacock,lagoon,garnet,marine,umber,brick,
 limestone} from './approach-mill.js';
import {pendant,pot,seat,table} from './approach-life.js';
const F=1.934;
const ox=-87.7,oz=-372;
// The transept lines up with the skiff berth and the gap in the viaduct.
// Facets are flat, separately glazed panes between the steel roof beams.
function transept(h){
 const profile=[[-5.662,7.54],[-4.832,9.024],[-3.164,10.394],[-1.094,11.026],
                 [1.094,11.026],[3.164,10.394],[4.832,9.024],[5.662,7.54]];
 const P=(j,z,dy=0)=>[profile[j][0],profile[j][1]+dy,z];
 const w=7.214;
 for(let j=0;j<profile.length-1;j++){
   const a=P(j,-w),b=P(j+1,-w),c=P(j+1,w),d=P(j,w);
   if(j%2)h.pane(a,b,c,d,lagoon);
   else h.ridge(a,b,c,d,.147,j===3?peacock:marine,zinc,bronze);
   h.beam(a,d,.113,.191,slate,metal);
   h.nearer(()=>{
     for(let i=1;i<3;i++){
        const p=plus(blend(a,b,i/3),0,.044,0),q=plus(blend(d,c,i/3),0,.044,0);
        h.beam(p,q,.071,.091,i===1?bronze:slate,metal);
     }
   });
   for(let i=0;i<7;i++){
      const z=mix(-w,w,i/6),p=P(j,z),q=P(j+1,z);
      const U=P(j,z,-.577),V=P(j+1,z,-.577);
      if(i%2===0){
        h.beam(p,q,.216,.246,bronze,metal);
        h.beam(U,V,.143,.16,slate,metal);
        if(!i||i===6)h.strip(plus(p,0,.019,i===0?-.128:.128),
              plus(q,0,.019,i===0?-.128:.128),.078,amber,1.051)
      }
      h.nearer(()=>{
        if(i%2===1)h.beam(p,q,.087,.094,gold,metal);
        else{
          h.beam(p,U,.067,.077,gold,metal);
          h.beam(p,blend(U,V,.5),.058,.072,steel,metal);
          h.beam(blend(U,V,.5),q,.058,.071,steel,metal)
        }
      })
   }
 }
 for(let s of S){
   const x=s*5.369;
   h.box(x,7.522,0,.684,.646,14.928,prune,stone);
   h.box(x,7.229,0,.762,.164,14.918,gold,metal);
   h.led(x-s*.394,7.148,0,.071,.062,13.572,amber,.959);
   for(let j=0;j<4;j++){
      const z=-6.677+4.453*j;
      h.base(x,F,z,.764,5.337,.744,brick,stone);
      h.base(x,F,z,.924,.707,.949,limestone,stone);
      h.base(x,F+.718,z,.932,.147,.988,bronze,metal);
      h.base(x,6.48,z,.893,.606,.953,bronze,metal);
      h.beam([x,6.14,z],[x-s*2.049,9.577,z],.231,.227,gun,metal);
      h.nearer(()=>{
        h.box(x-s*.426,4.617,z,.123,3.376,.342,gold,metal);
        h.led(x-s*.503,4.583,z,.05,2.829,.14,opal,.947);
        h.strip([x-s*.149,6.184,z],[x-s*2.052,9.376,z],.051,amber,.912);
        for(let t of S)if(j+t>=0&&j+t<4)h.beam([x,5.516,z],[x,7.183,z+1.479*t],.149,.193,bronze,metal)
      })
   }
   for(let z of [-7.01,7.01]){
     h.nearer(()=>{
       const t=Math.sign(z);
       h.box(x,4.758,z,.463,3.684,.187,gold,metal);
       h.led(x,4.783,z+t*.102,.179,3.392,.069,cream,1.139);
       h.box(x,7.435,z+t*.463,.593,.79,.166,bronze,metal);
     });
     for(let j=3;j<=4;j++){
       const X=(j===3?1:-1)*1.123;
       h.beam([X,10.456,z],[X,9.712,z],.087,.073,bronze,metal)
     }
   }
   h.nearer(()=>{
     h.box(s*3.837,F+.019,0,.076,.029,12.845,gold,metal);
     for(let i=0;i<3;i++){
       const z=(i-1)*4.17;
       h.box(s*4.486,F+.024,z,.212,.034,3.526,bronze,metal);
       pendant(h,s*3.725,9.685,z,7.171,.369,ivory);
       pot(h,s*4.054,F,z,.483,1.886,i+5,gun)
     }
   })
 }
 // Fixed compass marks lie on the viewing axis beneath the ribbon vault.
 for(const s of S){
   const z=7.099*s;
   h.box(0,9.692,z,6.811,.142,.151,bronze,metal);
   h.nearer(()=>{
     h.led(0,9.621,z+.071*s,6.733,.036,.148,amber,.892);
     for(let i=-3;i<=3;i++)h.box(.493*i,9.853,z,.091,.376,.097,gold,metal)
   })
 }
}
function eastArcade(h){
 const L=5.764,R=21.748,w=(R-L),X=(R+L)*.5,front=6.459;
 const depth=front*2;
 h.box(X,7.381,0,w,.196,depth+.93,gun,metal);
 h.box(X,7.541,0,w+.143,.138,depth+1.057,bronze,metal);
 h.box(X,7.699,0,w+.22,.196,depth+1.126,gun,metal);
 // Sawtooth lanterns on a skylit hall, parallel to the course of the old
 // sheds. They leave a clear line of sight to the much taller gold shaft.
 for(let j=0;j<4;j++){
    const a=L+j*w/4,b=a+w/4;
    const A=[a,7.81,-6.231],B=[b-.866,9.767,-6.231],C=plus(B,0,0,12.462),D=plus(A,0,0,12.462);
    h.ridge(A,B,C,D,.169,peacock,zinc,bronze);
    h.base(b-.394,7.816,0,.755,1.823,12.459,slate,grate);
    h.box(b-.422,9.664,0,1.028,.213,12.506,gun,metal);
    h.led(b-.923,9.627,0,.067,.039,11.263,amber,.841);
    for(let s of S){
       h.tri(plus(A,0,0,s<0?0:12.462),plus(B,0,0,s<0?0:12.462),
         [b-.86,7.81,s*6.231],peacock,metal);
       h.nearer(()=>{
          h.box(b-.345,8.693,s*6.259,.332,1.166,.093,bronze,metal);
          h.led(b-.343,8.667,s*6.323,.062,.977,.059,amber,.953)
       })
    }
    h.nearer(()=>{
      for(let k=0;k<=5;k++){
         const z=mix(-6.232,6.232,k/5);
         h.beam([a,7.862,z],[b-.786,9.794,z],.108,.063,gold,metal);
         if(k===5||k%2)continue;
         const u=plus(blend(A,B,.329),0,.116,z+6.491),v=plus(blend(A,B,.817),0,.116,z+6.491);
         h.ridge(u,v,plus(v,0,0,1.702),plus(u,0,0,1.702),.143,marine,enamel);
         h.strip(u,v,.033,opal,.886)
      }
    })
 }
 for(let s of S){
    const z=s*front;
    h.box(X,6.931,z,w,.761,.681,brick,stone);
    h.box(X,6.529,z,w,.125,.743,bronze,metal);
    h.led(X,6.474,z,w-.251,.053,.479,amber,.828);
    h.base(X,F,z,w,.677,.336,umber,stone);
    h.box(X,2.624,z,w,.169,.482,bronze,metal);
    h.pane([L,2.681,z],[R,2.681,z],[R,6.451,z],[L,6.451,z],peacock);
    for(let i=0;i<=7;i++){
       const x=mix(L,R,i/7);
       h.base(x,F,z,.369,4.917,.548,brick,stone);
       h.base(x,2.551,z,.447,.222,.576,limestone,stone);
       h.base(x,6.073,z,.486,.399,.654,bronze,metal);
       if(i===7)continue;
       h.nearer(()=>{
          const u=x+w/14;
          h.box(u,4.453,z-.037*s,.108,3.638,.186,bronze,metal);
          h.box(u,5.329,z,w/7,.104,.163,gold,metal);
          h.box(u,3.53,z,w/7,.072,.178,gun,metal);
          h.fan(u,5.351,z+s*.044,.95,.761,.097,.142,gold,metal,0,pi,9);
          if(i%2)h.led(x,4.477,z+.306*s,.071,2.71,.053,amber,.876)
       })
    }
 }
 // Stalls and stacking cases are visible through the openings from the river.
 h.nearer(()=>{
    for(let i=0;i<4;i++){
       const x=7.711+i*3.85;
       for(let s of S){
         const z=4.117*s;
         pendant(h,x,7.231,z,5.677,.359,i%2?amber:opal);
         seat(h,x,F,2.871*s,2.956,i%2?peacock:garnet,s);
         table(h,x,F,z,.571,cream);
         pot(h,x+1.242,F,z+.289*s,.251,1.232,i+1,umber)
       }
    }
    h.box(X,2.67,0,w-3.11,1.473,1.833,prune,wood);
    h.box(X,3.49,0,w-2.839,.173,1.966,oak,wood);
    for(let j=0;j<4;j++){
       const x=L+2.77+j*3.41;
       h.base(x,3.491,0,.681,.482,.722,gun,metal);
       h.base(x,3.974,0,.333,1.613,.381,brick,stone);
       h.box(x,5.64,0,2.952,.17,.881,bronze,metal);
       h.led(x,5.551,0,2.806,.06,.737,amber,.723)
    }
 });
 const x=R+.101;
 h.base(x,F,0,.332,5.465,12.94,brick,stone);
 h.nearer(()=>{
   for(let j=-3;j<=3;j++){
      let z=j*1.841;
      h.base(x+.231,F+.651,z,.289,3.667,1.476,bronze,metal);
      h.base(x+.423,F+.794,z,.141,3.019,1.183,j%3?marine:glow(amber,.413),j%3?enamel:lit);
      h.base(x+.529,F+.794,z,.084,3.008,.104,bronze,metal);
      h.box(x+.534,F+2.801,z,.078,.09,1.227,gold,metal)
   }
 })
}
export function exchange(batch){
 const h=new Brass();
 h.base(8.108,1.683,0,27.892,F-1.683,14.152,limestone,paving);
 for(let z of [-6.97,6.97])h.box(8.108,F-.037,z,27.839,.161,.275,brick,stone);
 transept(h);eastArcade(h);
 batch.add('Long hall · vaulted crossing',ox,oz,h,151,57)
}
