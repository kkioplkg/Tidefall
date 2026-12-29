// Shallow pressed-copper vaults above the public passage. The central
// pendants have an amber ring, the two shelves of lights a cooler glass.
import {Press,lit,metal,timber,light,tin,slate,iron,copper,brass,ivory,ink,grate,either as S} from './north-engine.js';
import {scales as A,ceiling} from './weigh-plan.js';
const {PI,sin,cos,abs}=Math;
const {pitch:P,mid,rack,roofLamp,wallLamp}=ceiling;
const {floor:f,x:X,west:L,east:R}=A;
const oak=0x683b30,shield=0x224555,outer=0x63372b,bar=0xd09b60,opal=0xffdfa2,green=0x90e8d2;
function pendant(h,q,x,y,z,j,central){
   const color=central?opal:0xade4e3,wire=central?brass:tin;
   const v=central?1:.679;
   h.place(x,y,z,0,()=>{
     // Octagonal shades with a separate keel and inset glass underside.
     const panel=(a,b,y)=>{
        const w=a*v,d=b*v,r=.224*v;
        return [[-w+r,-d],[w-r,-d],[w,-d+r],[w,d-r],[w-r,d],[r-w,d],[-w,d-r],[-w,-d+r]]
     }
     h.podium(panel(1.053,.681),.086,.19,outer,iron,metal,tin);
     h.podium(panel(.947,.539),-.016,.09,lit(color,1.197),lit(color,1.223),light,lit(color,central?2.18:1.848));
     h.rim(panel(.973,.581),.018,.15,.058,wire);
     h.rim(panel(1.047,.68),.209,.069,.027,wire);
     for(let k of S){
        const u=.701*k*v;
        h.box(u,.519,0,.071,.67,.091,wire);
        h.box(u,.311,0,.147,.211,.151,ink);
        if(central)h.box(u,-.028,0,.031,.049,1.11,outer)
     }
     if(central){
        h.cylinder(0,-.026,0,.295,.06,shield,metal,12);
        h.cylinder(0,-.076,0,.213,.059,bar,metal,12);
        h.cylinder(0,-.133,0,.139,.092,lit(green,1.188),light,12)
     }
   });
   q.place(x,y,z,0,()=>{
      for(let e of S){
         for(let i=-3;i<=3;i++)q.box(v*.199*i,.058,v*.597*e,.036,.158,.077,wire);
         q.box(v*e,.366,0,.051,.234,.091,bar);
         q.trim([v*e,.316,0],[v*.718*e,.591,0],.05,slate)
      }
      if(central){
         for(let n=0;n<10;n++){
            let a=n*PI/5;
            q.cylinder(.248*sin(a),-.065,.248*cos(a),.022,.049,lit(0xffcf76,1.36),light,6)
         }
      }
   })
}
export function weighVaults(kit){
   const h=new Press(),q=new Press();
   const crest=[[0,4.972],[2.149,4.972],[2.59,4.844],[3.259,4.593],[4.138,4.537],[4.774,4.667],[5.359,4.859],[6.672,4.859],[7.763,4.735],[8.497,4.486],[9.113,4.065],[9.829,3.957]];
   // The small return between arches contains a black slotted duct.
   for(let s of S)for(let i=0;i<crest.length-1;i++){
      const [u,v]=crest[i],[a,b]=crest[i+1];
      const row=(x,z,y)=>[x,y+f,mid+s*z];
      h.q(row(L,u,v),row(L,a,b),row(R,a,b),row(R,u,v),i===3?ink:i===6?0x343444:i<3?0x653b30:i===4||i===9?shield:0x483438,i===3?grate:timber);
      if(i===3||i===7){
         h.box(X,v+f-.053,mid+s*(u+.088),A.w,.106,.121,brass);
         h.lamp(X,v+f-.113,mid+s*(u+.089),A.w,.034,.046,i===3?opal:green,.736)
      }else if(i>0&&i!==6)q.box(X,v+f-.017,mid+s*u,A.w,.044,.076,0x271d29,grate)
   }
   for(let n=-6;n<=6;n++){
      const x=X+n*P;
      for(let s of [-1,0,1]){
         const z=mid+s*rack,main=s===0;
         if((n===6&&s===1)||(n===-6&&main)){
            // Flush cap lights keep the inside wayfinding plates visible.
            const alt=f+(main?4.86:4.747);
            for(let side of S){
               h.box(x+side*1.38,alt,z,1.16,.124,.893,slate);
               h.box(x+side*1.38,alt-.061,z,1.039,.091,.816,brass);
               h.lamp(x+side*1.38,alt-.121,z,.866,.046,.628,main?opal:0xade4e3,.995)
            }
         }else pendant(h,q,x,f+(main?roofLamp:wallLamp),z,n,main);
         kit.pool(x,z,main?opal:0xbbdbe4,4.35,3.76,main?.72:.445)
      }
      if(n===6)continue;
      const t=x+.5*P;
      for(let s of S){
        for(let i=0;i<crest.length-1;i++){
           const point=(U,k,b)=>[U,f+crest[k][1]-b,mid+s*crest[k][0]];
           h.beam(point(t,i,.093),point(t,i+1,.093),.196,.218,i===3?ink:outer);
           h.trim(point(t,i,.184),point(t,i+1,.184),.05,bar);
           for(let d of S)q.trim(point(t+d*.173,i,.047),point(t+d*.173,i+1,.047),.037,brass)
        }
        // Recesses are level with the sill of the matching wall.
        h.box(t,f+4.062,mid+s*8.996,.455,.282,.542,iron);
        h.box(t,f+3.873,mid+s*8.996,.387,.138,.446,bar);
        h.lamp(t,f+3.793,mid+s*8.996,.301,.052,.351,opal,.936);
        for(let j=-3;j<=3;j++){
           const m=x+j*.822;
           q.box(m,f+4.518,mid+s*3.699,.043,.091,.771,slate)
        }
      }
   }
   for(let s of S){
      h.box(X,f+4.881,mid+s*1.78,A.w,.151,.106,iron);
      h.lamp(X,f+4.779,mid+s*1.78,A.w,.028,.052,opal,.659);
      for(let j=0;j<5;j++)q.box(X,f+4.953,mid+s*(.19+.31*j),A.w,.059,.071,oak)
   }
   kit.add(h,'Weigh House · vault and lamp shades',214);
   kit.add(q,'Weigh House · fretwork and spacers',86)
}
