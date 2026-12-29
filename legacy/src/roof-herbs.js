// Edible greens for the little nursery at 46. The two outer beds are
// single-stem pepper plants. The longer bed is sown with cut-and-come-
// again mint. Leaves are folded in the middle, swept around the stem
// in pairs and grow smaller towards the tip.
import {stream,stamp} from './north-plan.js';
import {grate,metal,timber,brass,iron,copper,slate,light,lit} from './north-engine.js';
const {sin,cos,PI}=Math;
const tau=PI*2,botany=26;
const blues=[0x3a8d62,0x70b766,0x337d54,0x65ac71,0x4b9b72];
const warm=[0x507d42,0x67ad67,0x8ca84a,0x3c7c44,0x83aa55];
function leaf(h,x,y,z,a,r,rise,col,broad){
   const ca=cos(a),sa=sin(a),start=h.v.length/3;
   for(let i=0;i<=4;i++){
       const u=i/4,sw=sin(u*PI);
       const span=r*sw**.723*(broad?.358:.242);
       const arch=rise*u+r*sw*.269;
       for(let j=0;j<=2;j++){
          const side=j-1,v=span*side;
          h.point([x+u*r*ca-sa*v,y+arch-(side?span*.223:0)+v*.201*u,z+u*r*sa+ca*v],col,botany,side,u);
          if(i&&j){
             const k=start+3*i+j;
             h.f.push(k-1,k-4,k,k,k-4,k-3)
          }
       }
   }
}
function stem(h,x,y,z,tall,r){
   const base=tall?.658:.317,H=base*(.867+.519*r());
   const heading=tau*r(),lean=.088*r();
   const side=tau*r(),U=u=>x+lean*u*cos(side),V=u=>z+lean*u*sin(side);
   const n=tall?6:4;
   h.trim([x,y,z],[U(1),y+H,V(1)],.016,0x468054,timber);
   for(let j=0;j<n;j++){
       const u=.21+.781*(j/(n-1));
       const a=heading+(j%2)*PI*.5+.282*j;
       const ra=(tall?.253:.199)*(1.19-u*.544)*(.934+.329*r());
       for(let k of [0,1]){
         const palette=tall?warm:blues,c=palette[~~(palette.length*r())];
         leaf(h,U(u),y+H*u,V(u),a+PI*k,ra,ra*(.232-.493*r()+.441*u),c,!tall)
       }
       if(tall&&j>1&&j<5&&r()<.74){
          const X=U(u)+cos(a)*.107,Z=V(u)+sin(a)*.107,Y=y+H*u+.021;
          h.trim([U(u),Y,V(u)],[X,Y,Z],.011,0x7d9b5c);
          h.cylinder(X,Y-.015,Z,.033,.056,0x548945,metal,6);
          const c=r()<.42?0xf6aa36:0xe74f32;
          h.cylinder(X,Y-.077,Z,.049,.096,c,timber,8);
          h.cylinder(X,Y-.129,Z,.03,.029,c,timber,7);
          h.cylinder(X,Y-.149,Z,.014,.036,c,timber,6)
       }
   }
   if(!tall&&r()<.34){
      const X=U(1),Z=V(1),Y=y+H;
      h.trim([X,Y,Z],[X,Y+.189,Z],.009,0x7ca440);
      for(let i=0;i<4;i++){
         const u=i*.034,a=tau*r(),c=r()<.5?0xc095ce:0xf4c6ad;
         h.cylinder(X+.011*sin(a),Y+.068+u,Z+.011*cos(a),.028-i*.003,.028,c,timber,6)
      }
   }
}
export function growBeds(h,x,z,w,d,rack,tall){
   const n=tall?6:15,k=tall?2:3,r=stream(stamp(rack,k,638));
   // Four rails holding the liners and narrow copper feed lines.
   for(const s of [-1,1]){
      const v=z+s*(d/2-.053);
      h.box(x,.669,v,w+.04,.087,.162,slate,grate);
      h.box(x,.714,v,w,.021,.046,brass);
      for(let i=0;i<5;i++){
         const u=x+(i-2)*w*.205;
         h.box(u,.484,v,.109,.451,.136,copper);
         h.box(u,.607,v+s*.061,.066,.074,.049,brass)
      }
   }
   for(let j=0;j<k;j++){
     const v=z+(j+.5-k*.5)*(d-.131)/k;
     h.box(x,.716,v+.083,w-.157,.025,.022,brass);
     for(let i=0;i<n;i++){
        const X=x+(i+.5-n*.5)*(w-.269)/n,V=v+(r()-.5)*.127;
        h.cylinder(X,.719,V,.136,.056,0x6c4532,timber,9);
        h.cylinder(X,.746,V,.119,.019,0x38292d,timber,9);
        stem(h,X,.752,V,tall,r)
     }
   }
}
