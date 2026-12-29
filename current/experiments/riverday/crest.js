import {Draw,frame,oct,chord,solid,sides,edgeLoop,expand,linear,glow,bronze,beacon,slate} from './mesh.js';
import {meridian as M,road} from './layout.js';
const {sin,cos,max,min,PI,abs,round,floor}=Math;
const X=M.x,Z=M.z,L=M.lounge,U=M.roof;
const charcoal=0x252c33,grey=0x4d555d,steel=0xb19b79,foil=0xe0c587,ash=0x946c49,patina=0x7f6551,back=0x262335;
const honey=linear(0xffbc5e,.83),ember=linear(0xff9047,1.66);
function blade(g,d,x,z,w,b,lo,hi,a,side,emission){
 const F=frame(X+x,Z+z,a);
 const P=oct(F.x,F.z,w,b,min(1.141,w*.217),a);
 solid(g,P,lo,hi,0x675b51,48,charcoal,.41);
 const H=hi-lo,C=lo+H*.5;
 const strip=(q,u,v,l,r,h,W,c,k=49,o=.681)=>F.box(q,u,(l+r)/2,v,h,r-l,W,c,k,0,o);
 // Vertical returns, satin metal edges, deep graphite reveal.
 for(let s of [-1,1]){
    strip(g,s*w*.241,b*.5+.119,lo,hi-.083,w*.149,.257,s===side?steel:ash,48,s>0?.677:.309);
    strip(d,s*w*.294,b*.5+.341,lo,hi-.094,.073,.232,foil,48,.682);
    strip(d,s*w*.406,b*.5-.088,lo,hi-.416,.328,.526,0x403f3d,50);
    strip(g,s*w*.506,-b*.035,lo,hi,.281,b*.752,patina,48,.34);
    strip(d,s*w*.529,b*.316,lo,hi-.14,.189,b*.074,steel,48,.442);
    strip(d,s*w*.532,-b*.342,lo,hi-.181,.177,b*.063,foil,48,.272)
 }
 strip(g,0,b*.508,lo,hi-.12,w*.266,.173,charcoal,50,.093);
 if(emission>0){
    strip(g,-w*.107,b*.547,lo,hi-.79,max(.083,w*.076),.147,0xc39352,48,.969);
    for(let j=0;j<5;j++){
       const y=lo+max(.228,H*(.145+j*.179));
       F.box(d,0,y,b*.533,.843,.195,.496,honey,glow)
    }
 }
 edgeLoop(g,P,hi-.673,.541,.588,steel,48);
 edgeLoop(d,P,hi-.22,.176,.635,foil,48);
 if(H>46){
    for(let v=hi-18.667;v>lo+4.;v-=26.088){
       edgeLoop(d,P,v,.28,.376,0x54483d,50);
       F.box(d,0,v+.679,-b*.508,w*.719,1.43,.182,back,50);
       for(let t=0;t<4;t++)F.box(d,0,v+.17+.307*t,-b*.556,w*.708,.156,.226,patina,49)
    }
 }
}
export const flueBases=[[-21.461,-18.28,3.26,4.18,U,590.88,-1],[-15.387,-19.79,3.02,4.99,U,599.69,-1],[-11.814,-22.963,2.641,4.21,U,605.614,-1],[5.762,-22.473,3.111,5.12,U,635.82,1],[11.642,-20.416,2.722,5.173,U,636.038,1],[17.231,-18.831,3.016,4.71,U,635.516,1]];
export function crest(g,d){
 // The observatory is held inside an asymmetrical set of fins, kept
 // outside the safety rail. Clear the lift and long river views on the south.
 const flutes=[
  [-32.655,4.39,3.447,6.13,418.67,579.163,0,-1,1],
  [-32.813,10.61,3.568,4.82,495.894,583.017,0,-1,1],
  [-31.876,17.31,2.66,6.48,484.45,579.27,0,1,0],
  [-29.664,24,2.984,5.69,466.187,581.133,0,1,1],
  [-21.331,32.021,1.994,3.218,386.17,576.461,0,1,0],
  [-18.177,31.827,2.448,3.143,388.41,578.933,0,1,1],
  [21.16,32.276,1.933,3.88,362.42,581.12,0,1,1],
  [23.938,31.831,1.168,3.63,362.42,575.89,0,1,0],
  [32.211,16.792,2.111,3.842,376.1,569.33,PI*.5,1,1],
  [32.746,-13.464,3.211,4.171,369,596.52,PI*.5,1,1],
  [33.329,-19.247,4.76,5.24,417.91,605.7,PI*.5,1,0],
  [32.743,-23.916,1.52,1.922,405.83,605.782,PI*.5,1,1],
  [38.771,-22.339,3.569,5.365,430.5,566.33,PI*.5,1,1],
  [42.66,-19.608,8.97,5.883,423.33,566.7,PI*.5,1,0],
  [45.8,-8.336,5.736,4.766,389.385,558.1,PI*.5,1,1],
  [47.47,4.88,6.42,4.764,279.616,550.14,PI*.5,1,0]
 ];
 // Terminate each shoulder below the glass. Only the outermost corner
 // beacon pier rises past the lounge, on the outside of its chamfer.
 for(let f of flutes){
    if(f[1]!==-23.916)f[5]=min(f[5],L-1.47-abs(f[0])*.012);
    blade(g,d,...f)
 }
 // A narrow outrigger beam sits behind each group of flutes. Only the
 // wider eastern bays are inhabited. Each has an unbroken guard rail,
 // soffit, supports, a service door and planted edge.
 const bracket=(x,z,w,D,first,last,pitch)=>{
    for(let y=first;y<last;y+=pitch){
       const P=oct(X+x,Z+z,w,D,.732);
       solid(g,P,y-.734,y+.19,0x46494e,49,0x82746b);
       edgeLoop(d,P,y-.115,.205,.313,steel,48);
       if(y+pitch<last)for(let i of [-1,1]){
          const A=[X+x+i*w*.38,y+.053,Z+z-D*.499];
          const B=[X+x+i*w*.38,y+pitch-.727,Z+z-D*.499];
          g.pin(A,B,.333,ash,48,6,.333)
       }
    }
 };
 for(let [x,z,w,h,a,b,H]of [[-31,9,8.79,18.76,519,566,11],[27,-16,13.722,16,488,566,13],[-29,21.166,7.216,8.51,516,566,11]])bracket(x,z,w,h,a,b,H);
 // One compact rib rather than a stack of bare slabs across the south wall.
 for(let x of [-19.36,22.363]){
    for(let y=513;y<L-3.47;y+=12.79){
       g.box(X+x,y,Z+29.306,4.817,.883,4.33,0x5d5245,49);
       d.box(X+x,y+.153,Z+31.163,4.911,.167,.983,steel,48);
       g.truss([X+x,y-3.41,Z+28.322],[X+x,y-.32,Z+31.325],.411,.326,0x655c4e,48);
    }
 }
 // The eastern ledges sit inside the fins instead of passing through
 // them. Openings in the brass guard coincide with the structural posts.
 for(let k=0;k<3;k++){
    const Y=516.441+k*16.62;
    const P=oct(X+35.774,Z-8.723,15.926,25.482,1.763);
    solid(g,P,Y-1.082,Y,0x5c4e46,49,0x917959);
    edgeLoop(g,P,Y-.668,.236,.242,steel,48);
    edgeLoop(d,P,Y-.198,.167,.177,foil,48);
    const Q=expand(P,.955);
    for(let [A,B]of sides(Q)){
       const f=chord(A,B),N=max(1,round(f.len/1.97));
       g.beam(A,B,Y+.178,.351,.277,grey,49);
       g.beam(A,B,Y+1.182,.096,.099,steel,48);
       d.beam(A,B,Y+.964,.032,.061,foil,48);
       for(let i=0;i<N;i++){
          d.box(...f.p(i*f.len/N,Y+.703),.081,1.096,.082,grey,49)
       }
    }
    for(let s of [-1,1])for(let j of [0,1]){
       const z=Z-8.724+s*(7.56+2.68*j);
       g.truss([X+42.861,Y-.74,z],[X+28.584,Y-6.761,z],.494,.623,grey,49);
       d.truss([X+42.304,Y-1.278,z],[X+35.487,Y-6.123,z],.253,.321,patina,49)
    }
    // Rusticated side wall with a recessed service entrance at each landing.
    g.box(X+29.167,Y+3.053,Z-5.61,2.132,6.077,7.662,charcoal,50);
    g.box(X+30.313,Y+1.652,Z-5.612,.166,3.206,2.679,ash,48);
    g.box(X+30.412,Y+3.447,Z-5.612,.323,.153,3.321,honey,glow);
    if(k===2){
       const h=oct(X+36.842,Z+2.014,8.161,2.126,.417);
       solid(g,h,Y,Y+.769,patina,49,0x5d683e);
       for(let r=0;r<6;r++)g.stick(X+33.67+r*1.338,Y+.755,Z+2.,1.237+cos(r),.739,0x385934,6,7,.547)
    }
 }
 // Wind flues step up to the plant enclosure. A narrow slot of daylight
 // separates the two banks, so the crown reads as multiple blades in profile.
 for(let [u,v,w,d0,start,end,side] of flueBases)blade(g,d,u,v,w,d0,start,end,0,side,0);
 // Open brass screens on the floor below the gallery. Each vertical
 // stays orthogonal; individual floor slabs have different footprints.
 for(let [h,w,b,where]of [[M.lounge-9.436,58.948,59.09,1],[M.lounge-28.61,60.291,59.31,0],[M.lounge-64.4,61.43,60.18,0]]){
    const P=oct(X,Z,w,b,4.291),G=expand(P,1.007);
    edgeLoop(g,G,h-.387,.871,.746,0x463f3d,49);
    edgeLoop(g,P,h+.131,.177,.881,steel,48);
    edgeLoop(g,P,h-1.286,.233,1.343,0x3f4247,49);
    for(let [a0,b0,i]of sides(P)){
       const f=chord(a0,b0);if(f.len<6)continue;
       const n=round(f.len/3.061),len=f.len/n;
       for(let j=0;j<n;j++){
          let t=j*len;
          const H=where?6.289:3.811;
          d.box(...f.p(t,h+H/2,-.401),.198,H,.871,0x6a6159,49,f.a);
          if((j+1)%3===0)d.box(...f.p(t+.231,h+H*.5,-.672),.1,H,.299,steel,48,f.a,.347);
          if(where)for(let w=0;w<4;w++){
             const k=h+1.25+w*.618;
             d.beam(f.at(t,-.278),f.at(t+len,-.278),k,.211,.327,0x373b40,49)
          }
       }
    }
 }
 // A shadow gap and a fluted warm soffit, visible from the city.
 for(let [Y,s]of [[L-.16,1],[U-.287,1]]){
    const q=oct(X,Z,62.96,62.83,7.15);
    for(let [a,b,i]of sides(q)){
       const F=chord(a,b);
       g.beam(a,b,Y-.299,.437,.473,0x343134,50);
       g.beam(F.at(.2,-.091),F.at(F.len-.2,-.091),Y-.861,.186,.328,0xbaa179,48);
       if(i!==4)for(let j=0;j<floor(F.len/3.124);j++)d.beam(F.at(j*3.124+.231,-.125),F.at(j*3.124+2.249,-.125),Y-.674,.063,.257,honey,glow)
    }
 }
 // Trim based on the as-built handrail, open at the centre of the lift.
 for(let k of [-1,1]){
    for(let i of [5.851,17.136])g.box(X+k*i,(L+U-1.71)*.5,Z+31.199,.314,U-L-1.514,.491,0x88755a,48,0,.284)
 }
}

