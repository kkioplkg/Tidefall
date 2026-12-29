// BLONDEWATER   /   The two fines bars on the Starmere east bank.
// Per-stem flex is shared at every joint including the tips. At the top
// of the tower, ochre shelves hold a silhouette between the stalks.
import {Press,concrete,reed,pollen,rushbank,tau} from './north-engine.js';
import {datum as Y,stamp,stream} from './north-plan.js';
import {shore} from './waterfront-plan.js';
import {reeds,width,stalk} from './reed-plan.js';
const {cos,sin,abs,min,max,sqrt,floor}=Math;
const straw=[0xffd690,0xf7bf69,0xffdfa8,0xe6924e,0xe1ad65,0xc77739,0xffeece];
const leaf=[0x88944e,0x357053,0x57975b,0xa2ac58,0x458774,0xb08040,0x9d8541,0x808639];
const soil=[
 [0x224d4b,0x775d37,0xa57c40,0xc18c53,0x886635,0x9e753c,0x60703c,0x294c42],
 [0x275f58,0x6a6b36,0x897533,0x906f39,0xc28648,0xbc7d47,0x9f733b,0x33543e]
];
const headroom=(s,v)=>s.crest*max(0,1-v*v)**.67;
const level=(s,v,land)=>(land?.037:-.031)+.021*(1-abs(v))+.114*headroom(s,v);
function terrace(h,row,land){
   const cells=land?39:62,n=8;
   const node=(j,k)=>{
       const t=j/cells,v=k*.25-1;
       const s=stalk(row,t,v);
       return [s.x,Y+level(s,v,land),s.z]
   };
   for(let i=0;i<cells;i++){
      for(let j=0;j<n;j++){
          const u=i*.321,v=j+.17*sin(i*.617);
          h.plane(node(i,j),node(i+1,j),node(i+1,j+1),node(i,j+1),soil[row[7]][j],rushbank,
                  [[u,v],[u+.321,v],[u+.321,v+1],[u,v+1]])
      }
      if(land)for(let j of [0,n]){
         const a=node(i,j),b=node(i+1,j);
         h.q(a,b,[b[0],Y-.02,b[2]],[a[0],Y-.02,a[2]],0x504332,concrete)
      }
   }
}
function spike(h,q,x,y,z,a,H,k,phase,finger,rng,lite){
   const c=cos(a),s=sin(a);
   const lean=H*(.122+rng()*.222),profile=(r,w=0,j=0)=>{
       const X=lean*r*r+j;
       return [x+X*c+w*s,y+r*H,z+X*s-w*c]
   };
   const band=(g,P,Q,R,S,f,t,col,type=reed)=>g.plane(P,Q,R,S,col,type,
     [[phase,f],[phase,f],[phase,t],[phase,t]]);
   const limb=(g,A,B,C,a,b,c,col,type)=>{
      const p=g.v.length/3;
      g.point(A,col,type,phase,a);g.point(B,col,type,phase,b);g.point(C,col,type,phase,c);g.f.push(p,p+1,p+2)
   };
   const stalkW=.018+.013*rng(),end=.664+.114*rng(),blade=leaf[k%8];
   band(h,profile(0,-stalkW),profile(0,stalkW),profile(.45,.018),profile(.45,-.018),0,.45,blade);
   band(h,profile(.45,-.018),profile(.45,.018),profile(end,.009),profile(end,-.009),.45,end,blade);
   const m=.5*(1+end),R=(.032+.031*rng())*min(1,H),top=profile(1),foot=profile(end-.022),p=profile(m,R),q0=profile(m,-R);
   const warm=finger&&k%4===1?0xfff0c7:straw[k%7];
   if(lite){
      limb(h,foot,p,top,end-.022,m,1,warm,pollen);limb(h,foot,top,q0,end-.022,1,m,warm,pollen)
   }else{
      const front=profile(m,.003,R*.811),back=profile(m,-.003,-R*.752);
      for(const [b,d] of [[p,front],[front,q0],[q0,back],[back,p]]){
         limb(h,foot,b,d,end-.022,m,m,warm,pollen);
         limb(h,b,top,d,m,1,m,warm,pollen)
      }
   }
   for(let i=0;i<(lite?2:4);i++){
      const f=(.097*i+.033*rng()),r=.247+rng()*.234;
      const m=f+r*.642,w=(i%2?.29:-.29)*H*(.782+rng()*.618);
      const size=.044+.029*rng(),l=leaf[(k+i*7)%8];
      const p=profile(f),b=profile(m,w*.41,size),d=profile(m+.027,w*.471,-size),t=profile(f+r,w,-.091);
      const g=i<1?h:q;
      limb(g,p,b,d,f,m,m+.027,l,reed);limb(g,b,t,d,m,f+r,m+.027,l,reed)
   }
   // Barbs break the close silhouette into a loose, one-sided ear.
   // The far model stops at the grain, without a line of floating points.
   if(!lite){
      for(let i=0;i<(finger?9:6);i++){
         const f=end-.032+(.996-end)*i*.103;
         const w=(i%2?1:-1)*(.123-.006*i)*min(1,H*1.296);
         const tip=f+.141+.047*cos(phase+i);
         const a=profile(f),b=profile(f+.047,w*.513,.022),c=profile(tip,w,.011);
         limb(q,a,b,c,f,f+.047,tip,straw[(i+k)%7],pollen)
      }
   }
}
function colony(kit,h,q,row,index){
    const rng=stream(stamp(kit.api.seed,118,index+11)),land=index>=2;
    const N=land?24:44;
    terrace(h,row,land);
    for(let j=0;j<N;j++){
       const t=(j+.55)/N;
       const scale=width(row,t);
       const n=1+floor(scale.w*(land?3.6:4.4));
       for(let k=0;k<n;k++){
           const v=((k+.062+.89*rng())/n)*1.916-.958;
           const st=stalk(row,(j+.059+rng()*.882)/N,v);
           const H0=headroom(st,v);
           if(H0<.044)continue;
           const H=.151+H0*(land?.824:.996);
           const h0=Y+level(st,v,land)-.04,r=rng();
           const a=rng()*tau,finger=v<-.216&&v>-.738;
           const count=1+floor(1.344*r+H0);
           for(let n=0;n<count;n++){
              const l=n===0?0:.214*sqrt(rng()),theta=a+n*2.399;
              const X=st.x+l*cos(theta),Z=st.z+l*sin(theta);
              const size=H*(n?(.476+.462*rng()):(.71+.346*rng()));
              spike(n?q:h,q,X,h0,Z,theta,size,(j+2*k+n+index)%131,6*rng(),finger,rng,n>0)
           }
       }
       if(!land&&j%5===0){
          const s=stalk(row,t,-.941),size=.212+.144*rng();
          q.sphere(s.x,Y-.032,s.z,size,0x4a5659,concrete,6,.615,1.431);
       }
       if(!land&&j%9===3){
          const [x,z]=shore(scale.i,1.697);
          kit.pool(x,z,0xffbb69,3.171,2.898,.536)
       }
    }
}
export function blondeWater(kit){
   const h=new Press(),q=new Press();
   reeds.forEach((bed,i)=>colony(kit,h,q,bed,i));
   kit.add(h,'Starmere · two bars of amber',575);
   kit.add(q,'Starmere · seed and sheath',102)
}
