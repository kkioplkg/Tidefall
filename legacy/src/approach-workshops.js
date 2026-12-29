import {Brass,S,tau,mix,blend,plus,glow,metal,lit,stone,wood,zinc,enamel,velvet,globe,paving,grate,
 gun,slate,steel,gold,bronze,oak,bark,brass,prune,ivory,cream,amber,coral,opal,aqua,peacock,lagoon,
 garnet,marine,umber,brick,limestone} from './approach-mill.js';
import {pendant,pot,seat,table,word} from './approach-life.js';
const {sin,cos,abs}=Math;
const F=4.538,ground=1.689;
function sailLoft(h,x,z){
 // The keel is lifted off individual kauri moulds. Both sails are taut
 // triangular cloth panels, stitched in strips between the mast and leech.
 const y=F+1.264;
 const keel=[[-1.674,.168,.138],[-1.102,-.203,.331],[.671,-.268,.385],[1.263,-.098,.306],[1.756,.261,.006]];
 const pt=(i,s,v)=>[x+keel[i][0],y+keel[i][1]+.292*v,z+s*keel[i][2]*(.614+.406*v)];
 for(let i=0;i<4;i++)for(const s of S){
    h.q(pt(i,s,0),pt(i+1,s,0),pt(i+1,s,1),pt(i,s,1),oak,wood);
    h.beam(pt(i,s,1),pt(i+1,s,1),.056,.054,gold,metal);
    if(s<0)h.q(pt(i,-1,0),pt(i+1,-1,0),pt(i+1,1,0),pt(i,1,0),bark,wood)
 }
 const boom=x-.208;
 h.rail([boom,y,z],[boom,y+3.007,z],.033,brass,metal,7);
 h.rail([boom-1.22,y+.501,z],[boom+.122,y+.542,z],.022,bronze,metal,5);
 const a=[boom-.047,y+2.883,z],b=[boom-1.214,y+.553,z],c=[boom-.041,y+.561,z];
 const d=[boom+.091,y+2.811,z],e=[boom+1.4,y+.542,z],f=[boom+.076,y+.373,z];
 h.tri(a,b,c,glow(cream,.729),globe);
 h.tri(d,e,f,glow(coral,.892),globe);
 h.tri([boom,y+2.956,z],[boom+.559,y+2.913,z],[boom,y+2.738,z],garnet,velvet);
 h.rail([boom,y+2.892,z],[x+1.769,y+.442,z],.012,gold,metal,4);
 for(let s of S){
   h.box(x+s*.948,y-.414,z,.193,.416,.734,bronze,metal);
   h.box(x+s*.948,y-.268,z,.389,.142,.806,gold,metal)
 }
 h.fine(()=>{
   for(let j=1;j<6;j++){
      const t=j/6;
      h.rail(blend(a,b,t),blend(a,c,t),.009,glow(cream,1.17),lit,4);
      h.rail(blend(d,e,t),blend(d,f,t),.009,glow(amber,.862),lit,4)
   }
   for(let i=0;i<7;i++){
      const u=x-.952+i*.319;
      h.disk(u,y+.021,z-.371,.072,.028,gun,metal,9);
      h.disk(u,y+.021,z-.394,.049,.026,glow(ivory,.819),lit,8)
   }
 });
 h.box(x,F+.501,z,3.566,.276,1.183,prune,wood);
 h.led(x,F+.61,z-.599,3.479,.042,.036,cream,.983)
}
function lensBar(h,x,z){
 // A long refractor stands on a fork over three splayed brass stays.
 const y=F+2.079;
 const A=[x+1.633,y-.435,z+.431],B=[x-1.597,y+.566,z-.562];
 const P=t=>blend(A,B,t);
 for(let j=0;j<3;j++){
   const a=j*tau/3-.56;
   const p=[x+.848*cos(a),F+.025,z+.848*sin(a)];
   const q=[x+.234*cos(a),y-.531,z+.234*sin(a)];
   h.beam(p,q,.126,.11,gold,metal);
   h.cylinder(p[0],p[1]+.03,p[2],.123,.091,gun,metal,7);
   h.fine(()=>h.beam(plus(p,.13*cos(a),0,.13*sin(a)),plus(q,.13*cos(a),0,.13*sin(a)),.044,.049,steel,metal));
 }
 h.cylinder(x,y-.552,z,.374,.23,peacock,metal,12);
 h.cylinder(x,y-.368,z,.263,.21,gold,metal,11);
 for(let s of S)h.beam([x,y-.471,z+s*.262],[x,y+.061,z+s*.379],.159,.124,steel,metal);
 h.rail(P(0),P(.244),.139,gun,metal,10);
 h.rail(P(.243),P(.717),.254,limestone,metal,12);
 h.rail(P(.716),P(.977),.348,peacock,metal,14);
 h.rail(P(.972),P(1),.399,gold,metal,14);
 for(let [u,v,r,c,k]of [[.036,.062,.168,brass,metal],[.202,.263,.21,bronze,metal],
    [.318,.357,.273,slate,metal],[.588,.621,.269,gold,metal],[.69,.734,.362,gold,metal],
    [.922,.964,.384,brass,metal],[.949,.957,.386,glow(aqua,1.311),lit]]){
   h.rail(P(u),P(v),r,c,k,14)
 }
 h.disk(x,y+.06,z-.41,.302,.118,bronze,metal,14);
 h.disk(x,y+.06,z-.479,.192,.063,peacock,enamel,14);
 h.disk(x,y+.06,z-.518,.087,.042,glow(opal,.761),lit,12);
 h.fine(()=>{
   const edge=t=>[B[0]+.1*cos(t)+.102*sin(t),B[1]+.328*cos(t),B[2]-.324*sin(t)];
   for(let i=0;i<16;i++)h.tri(edge(i*tau/16),edge((i+1)*tau/16),B,opal,enamel);
   const p=P(.41),q=P(.78);
   h.rail(plus(p,0,.369,0),plus(q,0,.369,0),.064,bronze,metal,8);
   for(let u of [.439,.661])h.box(P(u)[0],P(u)[1]+.301,P(u)[2],.111,.158,.124,slate,metal)
 });
 h.box(x,F+.022,z,3.577,.056,2.049,prune,wood);
}
function back(h,d,s){
 const wall=s<0?umber:brick;
 h.base(0,1.681,d-2.182,9.738,7.851,.261,wall,stone);
 h.base(0,F,d-.29,9.752,.464,.371,brick,stone);
 h.fine(()=>{
    h.box(0,F+2.539,d-1.411,9.658,.081,1.675,gun,metal);
    for(let i=-3;i<=3;i++){
       const x=i*1.347;
       h.box(x,F+3.167,d-1.656,.94,1.18,.601,i%3?prune:lagoon,wood);
       h.box(x,F+2.517,d-.796,.072,.144,.142,gold,metal);
       if(i%2===0)h.led(x,F+3.899,d-1.087,.746,.046,.059,cream,.86)
    }
 });
 for(let i=-2;i<=2;i++){
    const x=i*2.013;
    if(i!==0)h.base(x,F+.483,d-.248,.21,4.337,.206,bronze,metal);
    h.base(x,1.787,d-.743,.868,2.692,.256,gun,metal);
    h.led(x,4.037,d-.579,.711,.086,.072,i%2?opal:amber,.681);
    h.nearer(()=>{
       h.base(x,1.802,d-.558,.666,2.13,.129,peacock,metal);
       h.base(x,2.893,d-.41,.51,.733,.054,i%2?marine:glow(cream,.459),i%2?enamel:lit);
       h.box(x+.238,2.66,d-.352,.052,.166,.078,brass,metal);
       h.box(x,6.586,d-.247,2.015,.088,.173,gold,metal)
    })
 }
 h.pane([-4.753,F+.43,d-.338],[4.762,F+.43,d-.338],[4.761,9.217,d-.338],[-4.754,9.217,d-.338],s>0?peacock:bronze);
 h.box(0,8.717,d-.244,9.557,.126,.173,gold,metal);
 for(let j=-1;j<=1;j++){
   const x=j*3.114;
   h.nearer(()=>{
     pendant(h,x,9.477,d-1.354,8.019,.239,j===s?amber:opal);
     h.box(x,F+1.083,d-1.375,2.791,1.186,.982,oak,wood);
     h.box(x,F+1.693,d-1.369,2.899,.089,1.178,bronze,metal)
   })
 }
}
function loft(h,s,d){
 const cool=s>0,c=cool?opal:amber;
 // The two upper rooms have unequal frontages and separate thresholds.
 h.base(0,1.682,d/2,9.824,F-1.682,d-.457,umber,stone);
 h.base(0,1.718,(d+3.223)/2,9.871,7.777,d-7.224,prune,stone);
 h.box(0,F-.064,d/2,9.941,.144,d-.196,oak,wood);
 h.box(0,F-.19,.186,9.974,.228,.27,bronze,metal);
 h.base(0,F,4.532,9.367,4.886,.166,cool?lagoon:prune,wood);
 for(let j of S){
    h.base(j*4.907,F,d*.5,.221,4.953,d-.341,brick,stone);
    h.base(j*4.691,F,.586,.452,4.991,.538,umber,stone);
    h.box(j*4.692,6.587,.209,.236,3.426,.143,gold,metal);
    h.led(j*4.691,6.579,.126,.072,2.351,.049,c,.981);
 }
 h.base(1.192*s,F,2.364,.253,4.916,4.308,umber,stone);
 h.base(1.192*s,F,.557,.533,4.834,.481,brick,stone);
 h.box(0,9.382,d*.5,9.949,.256,d-.031,oak,wood);
 h.box(0,9.268,.264,9.936,.412,.362,slate,metal);
 h.led(0,9.103,.091,8.957,.06,.036,c,.719);
 h.pane([-4.558,F+.294,.693],[4.616,F+.294,.693],[4.616,9.033,.693],[-4.558,9.033,.693],cool?peacock:bronze);
 const x=-1.678*s,u=3.052*s;
 h.base(0,F,.619,9.61,.413,.174,bronze,metal);
 h.box(0,F+.422,.489,9.541,.105,.386,gun,metal);
 h.box(0,8.522,.566,9.581,.086,.192,gold,metal);
 h.nearer(()=>{
   for(let i=0;i<2;i++){
      const a=u+s*(i-.5)*1.469;
      pendant(h,a,9.251,1.82,7.819+i*.396,.197,i?amber:c);
      h.box(a,6.728,.602,.065,3.385,.132,brass,metal);
      pot(h,a,F,1.409,.263,1.12+i*.382,7-i,prune)
   }
   seat(h,u,F,3.861,2.715,cool?garnet:peacock,-1);
   table(h,u,F,2.577,.494,c);
   for(let i of S){
      h.box(x+i*2.063,6.997,.517,.083,4.241,.197,bronze,metal);
      h.beam([x+i*2.094,8.51,.533],[x+i*2.808,7.66,.533],.118,.187,gold,metal);
      h.box(x+i*2.101,7.04,4.361,.191,3.743,.158,bronze,metal);
      h.led(x+i*2.095,7.23,4.213,.069,2.746,.174,c,.826);
   }
   // A circular backlight and jointed armature outline the object in
   // the room behind. There is no flat advertising panel on either bay.
   const y=6.921;
   h.disk(x,y,4.372,1.739,.098,gun,metal,28);
   h.disk(x,y,4.281,1.629,.098,cool?peacock:prune,enamel,28);
   h.band(x,y,4.19,1.384,1.445,.058,glow(c,.896),lit,32);
   h.band(x,y,4.183,1.561,1.61,.048,gold,metal,32);
   if(cool)lensBar(h,x,2.143);
   else sailLoft(h,x,2.321);
   for(let j=-2;j<=2;j++){
      const a=x+j*.948;
      h.box(a,8.811,.44,.688,.21,.198,gun,metal);
      h.led(a,8.804,.323,.519,.037,.064,j===s?cream:c,j===s?1.17:.459)
   }
   h.lowrail(x-2.861,x+2.871,F+.384,.204,gun,gold)
 });
 h.fine(()=>{
    for(let i=0;i<34;i++){
       const a=i*tau/34;
       h.radial(x,6.921,4.079,a,1.146,i%3===0?1.32:1.232,.03,.047,gold,metal)
    }
    for(let i=0;i<8;i++){
       const a=x+(i-3.5)*.673;
       h.beam([a,8.459,1.735],[a,9.216,2.031],.064,.063,gun,metal);
       h.box(a,8.373,1.688,.184,.209,.246,bronze,metal);
       h.led(a,8.253,1.762,.104,.054,.094,ivory,1.252)
    }
 });
 back(h,d,s)
}
function west(h,d){
 // Full-height, asymmetrical sail loft over the former customs counter.
 const section=[[-4.955,10.279],[-2.616,12.094],[1.924,14.043],[4.999,10.027]];
 const P=(i,z)=>[section[i][0],section[i][1],z];
 for(let i=0;i<3;i++){
    const a=P(i,.143),b=P(i+1,.143),c=P(i+1,d-.131),u=P(i,d-.131);
    h.ridge(a,b,c,u,.213,i===0?prune:marine,zinc);
    h.beam(b,c,.196,.201,bronze,metal);
    for(let z of [.259,d-.263]){
       const p=P(i,z),q=P(i+1,z),r=[q[0],9.387,z],s=[p[0],9.387,z];
       h.pane(p,q,r,s,peacock);
       h.beam(p,q,.194,.257,gold,metal);
       h.beam(p,s,.141,.166,bronze,metal);
       h.nearer(()=>{
          for(let j=1;j<=5;j++){
             const x=blend(p,q,j/5);
             h.beam(x,[x[0],9.432,z],.064,.092,gun,metal);
          }
          if(i===1)h.strip(plus(p,0,0,-.143),plus(q,0,0,-.143),.056,amber,.931)
       })
    }
    h.nearer(()=>{
       for(let j=1;j<7;j++){
          const z=mix(.329,d-.317,j/7);
          h.beam(plus(P(i,z),0,.036,0),plus(P(i+1,z),0,.036,0),.083,.062,slate,metal)
       }
    })
 }
 h.base(-4.919,9.413,d/2,.144,.827,d-.65,brick,stone);
 h.base(4.944,9.393,d/2,.108,.643,d-.656,brick,stone);
 h.nearer(()=>{
   for(let j=0;j<3;j++){
     const a=P(j,d*.67),b=P(j+1,d*.67);
     h.q(a,b,[b[0],9.405,b[2]],[a[0],9.405,a[2]],prune,stone)
   }
   for(let j=-2;j<=2;j++){
     const x=j*1.61;
     h.box(x,9.949,3.499,1.353,.823,2.516,j%2?bronze:gun,grate);
     h.led(x,10.089,2.201,.661,.046,.064,amber,.709)
   }
   for(let j=0;j<3;j++){
     const x=j*1.57-1.396;
     pendant(h,x,12.279+j*.663,1.479,10.791+j*.456,.262,j===0?opal:amber)
   }
   h.box(.983,9.459,.152,5.722,.791,.479,gun,enamel);
   word(h,'LEEWAY',.983,9.459,-.109,3.416,.384,-1,cream,1.157,.482)
 })
}
function east(h,d){
 // Narrow raised stair at the far edge supports a cantilevered blue canopy.
 h.base(3.17,9.444,d*.546,3.29,3.361,d-.993,peacock,metal);
 h.box(3.149,12.842,d*.546,3.56,.196,d-.564,slate,metal);
 h.box(-1.128,9.56,d*.5,7.008,.141,d-.757,gun,paving);
 h.base(3.166,9.738,.918,2.73,2.67,.104,gun,grate);
 h.led(3.178,12.289,.801,2.512,.064,.098,opal,.921);
 for(let i=0;i<7;i++)h.box(3.165,10.043+i*.286,.828,2.439,.071,.132,steel,metal);
 const P=(x,z)=>[x,12.31+(x+4.434)*.36,z];
 h.ridge(P(-4.629,.406),P(2.739,.406),P(2.739,5.52),P(-4.629,5.52),.211,peacock,zinc,gold);
 h.strip(P(-4.653,.332),P(2.736,.332),.081,opal,1.161);
 for(let z of [.781,5.012]){
    h.beam(P(-4.223,z),[-2.684,9.596,z],.194,.194,bronze,metal);
    h.beam(P(1.876,z),[1.864,9.559,z],.217,.217,slate,metal);
    h.beam(P(1.885,z),P(-4.483,z),.192,.269,gold,metal)
 }
 h.nearer(()=>{
    h.lowrail(-4.69,1.657,9.574,.488,gold,opal);
    h.lowrail(-4.69,1.657,9.574,d-.488,bronze,gold);
    h.base(1.472,9.591,2.638,.197,2.748,1.694,bronze,metal);
    h.base(1.358,9.641,2.638,.119,2.491,1.534,gun,metal);
    h.base(1.279,10.107,2.638,.06,1.914,1.162,lagoon,enamel);
    h.base(1.23,10.428,2.287,.068,.317,.056,brass,metal);
    for(let s of S)h.box(1.243,10.956,2.645+.438*s,.053,2.141,.053,steel,metal);
    h.led(1.196,12.089,2.646,.056,.038,1.479,opal,.959);
    for(let i=0;i<5;i++){
       h.box(-4.68,10.072,1.347+1.933*i,.092,.932,.093,gold,metal)
    }
    h.box(-4.68,10.511,d*.5,.089,.089,d-.943,bronze,metal);
    h.box(-4.68,9.927,d*.5,.089,.041,d-.943,slate,metal);
    for(let j=0;j<6;j++){
      const u=P(-3.742+j*1.097,.457),v=P(-3.742+j*1.097,5.487);
      h.beam(plus(u,0,.041,0),plus(v,0,.041,0),.057,.076,gold,metal)
    }
    pot(h,-3.783,9.614,1.621,.479,1.96,4,brick);
    seat(h,-.793,9.643,4.781,3.479,peacock,-1);
    table(h,-.693,9.642,3.347,.688,cream);
    pendant(h,-.693,13.299,3.347,11.689,.369,amber);
    pot(h,.886,9.641,1.391,.324,1.477,3,prune);
    h.base(2.824,12.971,d*.674,1.389,.533,2.163,gun,grate);
    for(let j=0;j<5;j++)h.box(2.824,13.584,d*.674+.342*(j-2),1.193,.122,.148,steel,metal)
 })
}
export function workshops(batch,lots){
 for(const s of S){
    const x=-87.7+s*15.3;
    const p=lots.find(o=>abs(x-o.x)<.01),d=p.z+395.46;
    const h=new Brass();
    loft(h,s,d);
    if(s<0)west(h,d);else east(h,d);
    batch.add(s<0?'Leeway · the model loft':'Lenses · the shaded roof',x,-395.46,h,127,39)
 }
}
