// 39. Two tall north lights cover a weaving floor, above the knit shop.
// The long room is open to the canal behind a row of separate panes.
import {weaving} from './canal-plan.js';
import {datum as Y} from './north-plan.js';
import {Press,lit,either,metal,grate,light,clear,concrete,iron,slate,tin,brass,ivory,copper} from './north-engine.js';
const {sin,cos}=Math;
const violet=0x514a70,warplight=0xffc78e,edge=0x9b8990,frame=0x465167,glass=0x6d8eae;
const dyes=[0xae5640,0x487a82,0xd9a671,0x5a5387,0x975471,0x56798a];

// A selvedge is continuous around each of the two winding drums.
// The coloured edge and shadows come from geometry, with no alpha card.
function web(d,X,H,z,width,L,c,k){
 const x=X+.428,lower=H-L;
 const profile=[
    [x-.23,H+.11],[x-.19,H-.21],
    [x+.122,lower+.763],[x+.027,lower+.186],
    [x-.062,lower+.013],[x-.006,lower-.232],
    [x+.23,lower-.477],[x+.526,lower-.524]
 ];
 const offset=(i,w)=>[profile[i][0]+.029*cos(i*.84+w),profile[i][1],z+width*w];
 const stripes=[[-.5,-.472,ivory],[-.472,-.388,c],[-.388,-.35,k%2?ivory:violet],[-.35,.433,c],[.433,.48,ivory],[.48,.5,c]];
 for(let i=0;i<profile.length-1;i++){
   for(const [a,b,base]of stripes)d.q(offset(i,a),offset(i,b),offset(i+1,b),offset(i+1,a),base,concrete)
 }
 for(const [u,y,r]of [[x+.204,H,.437],[x+.465,lower,.504]]){
    d.cylinder(u,y,z,r,width+.032,c,metal,14,'z');
    d.cylinder(u,y,z,r*.42,width+.762,tin,metal,10,'z');
    for(let s of either)d.cylinder(u,y,z+s*(width*.5+.114),r+.034,.112,s===1?brass:copper,metal,12,'z');
    if(y<H)for(let s of either){
      d.box(u,y-1.061,z+s*(width*.5+.254),.141,2.284,.161,frame);
      d.trim([u,y,z+s*(width*.5+.25)],[u+1.6,y-1.66,z+s*(width*.5+.25)],.144,iron)
    }
 }
}

export function loomHouse(o,kit){
 const {b,h,g,q,base,oct}=o;
 const {north,south,west,east,core,span,folds,low}=weaving(b);
 const ledge=Y+low,cx=(west+east)/2,cz=(north+south)/2,W=east-west,D=south-north;
 const d=new Press(),fabric=new Press();
 // The services and stair are on the landward side. They cannot occlude
 // the west display or its reflections in the window.
 oct((core+east)*.5,cz,east-core-.452,D,base,ledge-.35,2.16,0x37515b,{edge:frame,mark:.28});
 h.box(cx,base+.227,cz,W+.889,.519,D+.695,frame);
 h.box(west+2.925,ledge-.789,cz+.021,5.556,.251,D-.268,0x352f41);
 h.box(west+4.886,base+2.752,cz,1.593,5.313,D-.254,0x372f48,grate);
 for(const s of either){
   const Z=cz+s*D*.5;
   h.box((west+core)/2,base+2.756,Z,core-west,.115+5.237,.207,violet,concrete);
   h.box(west+.316,ledge-.086,Z,.416,1.086,.523,brass);
   h.lamp(west+2.572,base+1.335,Z+s*.207,4.814,.084,.091,warplight,.938)
 }
 // The front apron carries the spools. A steel ribbon above the window
 // obscures the ceiling slab from the bridge below.
 const sill=base+.495,lintel=ledge-.274;
 h.box(west,lintel,cz,.929,.581,D+1.151,frame);
 h.lamp(west-.412,lintel-.311,cz,.16,.118,D+.053,warplight,1.307);
 h.box(west-.091,sill+.05,cz,.812,.224,D+.77,copper);
 for(let j=0;j<=8;j++){
    const Z=north+D*j/8;
    h.box(west,(lintel+sill)/2,Z,.31,lintel-sill,j%4?.11:.323,j%4?edge:frame);
    if(!j)continue;
    const z=Z-D/16,w=D/8;
    const X=west+1.011,c=dyes[(j-1)%6];
    web(fabric,X,base+4.35,z,w-.701,2.055+.65*sin(2.23*j),c,j);
    h.box(X+1.389,base+3.589,z,.176,2.607,w-.45,0x8b6b6a,concrete);
    g.q([west+.06,sill,Z-w],[west+.06,sill,Z],[west+.06,lintel,Z],[west+.06,lintel,Z-w],glass,clear);
    h.lamp(west+.89,lintel-.62,z,.392,.114,w*.797,ivory,1.529);
    d.box(X-.344,base+.827,z,1.92,.188,w-.848,iron,grate);
    for(const a of either)d.box(X+.593,base+2.496,z+a*(w*.5-.142),.167,4.18,.134,brass);
 }
 // Alternating short translucent north faces and long opaque pitched
 // roof planes. The two trusses are fully visible through the end glazing.
 for(let j=0;j<folds.length;j++){
   const {front,ridge,back,height}=folds[j];
   const high=Y+height;
   const L=west-.227,R=east+.315;
   const pt=(u,v=0)=>[[u,ledge+v,front],[u,high+v,ridge],[u,ledge+v,back]];
   const A=pt(L),B=pt(R);
   h.box(cx,ledge-.108,(front+back)*.5,W+.312,.395,span+.08,0x293e49);
   g.q(A[0],B[0],B[1],A[1],0x6baeb8,clear);
   h.q(A[1],B[1],B[2],A[2],0x305c61,metal);
   for(let k=0;k<=9;k++){
      const [p,m,t]=pt(L+(R-L)*k/9,.049);
      h.trim(p,m,k%3?.131:.342,edge);h.trim(m,t,.232,frame);
      if(k%3===0||k===1){
         const h1=[p[0],ledge+.027,ridge];
         h.trim(m,h1,.131,tin);
         h.trim([p[0],high-1.38,ridge],[p[0],ledge+.119,(back+ridge)/2],.116,brass);
         const e=[p[0],ledge+(high-ledge)*.48,ridge+(back-ridge)*.487];
         h.trim(h1,e,.137,tin);
         h.trim(p,t,.246,slate)
      }
      if(k<9)d.lamp(p[0]+1.631,ledge+.276,p[2]+.391,1.316,.213,.531,j?0xff9571:warplight,1.32)
   }
   for(const [i,M] of [A,B].entries()){
      const [a,c,b]=M,x=c[0],s=i?1:-1;
      const tint=j?0x917484:0x6da1ad;
      g.tri(a,c,b,tint,clear);
      for(let k=1;k<6;k++){
         const z=ridge+k*(back-ridge)/6,H=high-k*(high-ledge)/6;
         h.box(x,(H+ledge)*.5,z,.14,H-ledge,.17,edge);
      }
      const e=M.map(([u,y,z])=>[u+.215*s,y,z]);
      for(let l=0;l<2;l++){
        h.trim(M[l],M[l+1],.375,frame);
        h.trim(e[l],e[l+1],.119,lit(l?warplight:0xffefda,1.082),light);
      }
      h.trim(a,b,.173,brass);
      h.lamp(x-.148*s,ledge+.481,(front+back)/2,.32,.173,span-.948,warplight,1.28)
   }
   h.trim(A[1],B[1],.369,edge);
   h.trim(A[0],B[0],.447,frame);
   // Raised side seams catch the blue sky even at tower height.
   for(let k=0;k<5;k++){
      const a=(k+.332)/5,m=[L,high-(high-ledge)*a+.082,ridge+(back-ridge)*a];
      h.trim(m,[R,m[1],m[2]],.126,0x74878d)
   }
   h.lamp((L+R)*.5,high-.349,ridge-.132,W-.56,.122,.168,ivory,.834)
 }
 h.trim([west,ledge,south],[east,ledge,south],.421,frame);
 kit.add(fabric,'Canal 39 · dyed cloth',153);
 kit.add(d,'Canal 39 · spindles',95);
 kit.pool(west-1.769,cz,warplight,8.427,18.761,.64);
 kit.api.weave={west,east,north,south,folds};
}
