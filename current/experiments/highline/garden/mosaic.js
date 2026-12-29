import {Draw,bronze,porcelain,linear,rng} from '../kit.js';
import {oval} from '../detail.js';
import {X,Z,N,S,door,main,posts} from './floor.js';
import {ground} from './plan.js';
import {rect,colours as C} from './base.js';
const {cos,sin,PI,hypot,abs}=Math;
const ink=0x223739,peacock=0x315856,sepia=0x844634,terracotta=0xb97a53,ivory=0xe8d4af,milk=0xf4e4ca;
const y=ground+.008;
// The points of the flower radiate out of a shared seed pod, on a single
// inlaid surface. No overlapping coplanar disks or projected decals.
export function rosette(g,x,Y,z,r,spin=0,n=12,outer=peacock){
 const tau=PI*2/n;
 const p=(t,k)=>[x+r*k*cos(t*tau+spin),Y,z+r*k*sin(t*tau+spin)];
 const band=(a,b,c,k=porcelain,m=5)=>{
   for(let l=0;l<n*m;l++){
      const i=l/m,j=(l+1)/m;
      g.polygon([p(i,a),p(j,a),p(j,b),p(i,b)],c,k)
   }
 };
 for(let i=0;i<n;i++){
   const j=i+1,q=i+.5;
   const K=p(i,.114),T=p(i,.336),L=p(i+.213,.54),R=p(i-.213,.54),P=p(i,.784),U=p(q,.34),B=p(q,.673);
   const M=p(q,.114),A=p(q,.795),D=p(i,.795),J=p(j,.795),O=p(j-.213,.54);
   const col=i%2===0?0x548481:0xad6040;
   g.polygon([K,R,P],col,porcelain);g.polygon([K,T,L],col,porcelain);
   g.polygon([T,P,L],i%2===0?peacock:sepia,porcelain);
   g.polygon([K,L,U,M],ivory,porcelain);g.polygon([p(j,.114),M,U,O],ivory,porcelain);
   g.polygon([U,L,B,O],outer,porcelain);
   g.polygon([L,P,A,B],ivory,porcelain);g.polygon([B,A,p(j,.784),O],ivory,porcelain);
   g.polygon([P,D,A],outer,porcelain);g.polygon([p(j,.784),A,J],outer,porcelain);
   for(let f of [i,q])g.polygon([p(f,.795),p(f+.5,.795),p(f+.25,.807)],outer,porcelain)
 }
 band(.797,.827,0x744538);band(.827,.862,C.brass,bronze);
 band(.862,.965,outer);band(.965,1,0x593328);
 g.cap(oval(x,z,r*.114,r*.114,n*2,spin),Y,C.brass,bronze)
}
export function floorTiles(add){
 const g=new Draw('Iris · terrazzo');
 const h=main+.656;
 g.cap(rect(X-h,N+.608,X+h,S-.608),y,0xd7c1a2,porcelain);
 for(let z of [N+.294,S-.294])g.cap(rect(X-door,z-.325,X+door,z+.325),y,0xa5724d,porcelain);
 const strip=(x0,d,z0,z1,c,l=1,mat=porcelain)=>g.cap(rect(X+x0-d*.5,z0,X+x0+d*.5,z1),y+l*.002,c,mat);
 // Paired coves in the floor follow the old line of the shopfronts.
 for(let s of [-1,1]){
    for(let [a,d,c]of [[4.161,2.106,0x6c5547],[3.068,.08,ink],[2.97,.116,ivory],[2.826,.171,peacock],[2.649,.041,sepia],[2.496,.071,0xd8a762],[2.418,.056,ink],[2.37,.04,terracotta]]){
       const edge=a>3? .626: .097;
       strip(s*a,d,N+edge,S-edge,c,1)
    }
    strip(s*2.831,.034,N+.131,S-.131,C.brass,2,bronze);
    for(let j=0;j<5;j++){
       const z=posts[j]+3.82,A=z-3.243,B=z+3.243;
       strip(s*4.201,1.934,A,B,ink,2);
       strip(s*4.175,1.56,A+.173,B-.173,0xb6a183,3);
       strip(s*4.18,1.374,A+.267,B-.267,0x4b5c54,4);
       for(let k=-3;k<=3;k++){
          const a=z+k*.797;
          g.cap([[X+s*4.18-.385,a],[X+s*4.18,a-.352],[X+s*4.18+.385,a],[X+s*4.18,a+.352]],y+.01,k%2===0?ivory:0xc5895e,porcelain)
       }
       for(let k=0;k<16;k++){
          const a=posts[j]+(k+.5)*7.64/16,b=s*2.833;
          g.cap([[X+b-.113,a],[X+b,a-.161],[X+b+.113,a],[X+b,a+.161]],y+.006,k%4===1?C.brass:ink,bronze)
       }
    }
 }
 for(let j=0;j<5;j++){
    const z=posts[j]+3.82;
    rosette(g,X,y+.006,z,j===2?1.851:1.062,PI/4,j===2?16:12,j%2?sepia:peacock);
    for(let sign of [-1,1]){
       for(let d of [-1,1]){
          let a=[X+2.317*d,z+3.786*sign],b=[X+2.317*d,z+2.322*sign],c=[X+.88*d,z+3.786*sign];
          g.cap([a,b,c],y+.002,peacock,porcelain);
          g.cap([a,[b[0],b[1]+.304*sign],[c[0]+.326*d,c[1]]],y+.004,terracotta,porcelain);
          g.cap([a,[b[0],b[1]+.418*sign],[c[0]+.439*d,c[1]]],y+.006,ink,porcelain)
       }
    }
    if(j===0)continue;
    strip(0,4.683,posts[j]-.026,posts[j]+.026,C.copper,1,bronze);
    strip(0,3.604,posts[j]-.095,posts[j]+.095,ink,2);
    for(let k=-2;k<=2;k++){
       const x=X+.688*k,a=posts[j];
       g.cap([[x-.214,a],[x,a-.158],[x+.214,a],[x,a+.158]],y+.006,milk,porcelain)
    }
 }
 add(g,{role:'arcade mosaic'})
}
