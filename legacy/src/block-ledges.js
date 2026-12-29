// Storeys and window bays are measured from the same corners as the wall
// mesh. A strip never crosses a chamfer, and a setback gets its own count.
import {stamp,stream} from './north-plan.js';
import {grate,timber,foliage,lit,light,slate,iron,silver} from './north-engine.js';
const {min,max,floor,round,hypot,atan2}=Math;
export const measured=23;
const milk=0xffd28c;
export function infill({h,q,b,trim,accent},loop,low,high,skin,edge){
 const H=high-low,n=max(1,round(H/3.524)),storey=H/n;
 const band=H<2.148,lowRise=high<42,rivet=b.zone==='rivet',garden=b.zone==='bloom';
 const strong=rivet?0x985141:garden?0x396958:0x6d5773;
 const key=stamp(b.key,floor(low*10),floor(high*10));
 for(let i=0;i<loop.length;i++){
   const [x,z]=loop[i],[X,Z]=loop[(i+1)%loop.length];
   const w=hypot(X-x,Z-z),ux=(X-x)/w,uz=(Z-z)/w;
   const rng=stream(stamp(key,i));
   const count=max(1,round(w/(rivet?2.59:garden?2.192:2.348)));
   const o=floor(416*rng()),r=floor(58*rng());
   const uv=(x,y)=>[(x+o)*2.07,(y+r)*3.52];
   if(band){
      h.face(loop[i],loop[(i+1)%loop.length],low,high,skin,grate);
      continue
   }
   h.plane([x,low,z],[X,low,Z],[X,high,Z],[x,high,z],skin,measured,
       [uv(0,0),uv(count,0),uv(count,n),uv(0,n)]);
   if(w<2.07)continue;
   // Paired reveals, fire breaks and sills. Heavier wind braces face
   // out of the bay, separate from the panes. Use common depth batches.
   const yaw=atan2(uz,-ux),unit=w/count;
   const mid=k=>[x+ux*k,z+uz*k];
   const sill=(y,deep,thick,col)=>{
      const a=mid(.081),u=mid(w-.081);
      h.strip(a,u,y,thick,deep,col);
   };
   if(w>7&&n>1){
      for(let j=1;j<n;j++){
         const full=(j+b.form)%3===0||n<5;
         if(full)sill(low+j*storey,.526,.227,edge);
         else if(w>13.7)sill(low+j*storey,.372,.161,iron);
      }
   }
   if(count<2)continue;
   q.place(X,low,Z,yaw,()=>{
     for(let j=1;j<count;j++){
        const k=j*unit,wide=(j+b.form+i)%3===1;
        q.box(k,H*.5,.06,wide?.186:.107,H-.239,wide?.253:.171,wide?edge:iron);
        if(wide&&n>2)q.box(k+.005,H*.5,.196,.058,H-.914,.045,trim);
     }
     if(w<5.36)return;
     for(let j=0;j<n;j++){
        const y=j*storey;
        q.box(w*.5,y+.122*storey,.124,w-.042,.132,.352,slate);
        if(j<n-1)q.box(w*.5,y+.88*storey,.095,w-.139,.093,.213,iron)
     }
   });
   if(w<7.625||n<1||(!lowRise&&low>37&&rng()>.436))continue;
   if(w<15&&rng()>.613)continue;
   // A small balcony shared by two windows. The vertical fins take the
   // load, leaving a recessed seat or a narrow nursery along one side.
   if((i%2&&rng()<.781)||rng()>(garden?.73:.591))continue;
   const groups=count>=8&&rng()>.349?2:1;
   for(let k=0;k<groups;k++){
      const start=groups===2?(k===1?count-4:1):floor((count-2)*.5);
      const bays=count>6&&rng()>.364?3:2;
      const m=(start+bays*.5)*unit;
      if(start<.0||m+unit*bays*.5>w+.013)continue;
      const W=bays*unit-.228;
      const j=min(n-1,floor(n*rng())),y=low+j*storey+.099*storey;
      const [u,v]=mid(m),cover=(rivet||j===n-1)&&rng()>.43;
      const side=rng()>.5?1:-1;
      const color=rng()>.4?milk:accent;
      h.place(u,y,v,yaw,()=>{
         h.box(0,-.102,.846,W,.278,1.84,iron,grate);
         h.box(0,.041,1.72,W,.157,.19,trim);
         if(garden)h.box(side*W*.227,.493,1.414,W*.417,.488,.522,green(rng()),foliage);
         if(cover)h.box(0,storey*.792,.86,W+.183,.173,1.847,strong,grate);
      });
      q.place(u,y,v,yaw,()=>{
         const F=W*.5-.038,top=cover?storey*.789:1.093;
         for(const a of [-1,1]){
            const U=F*a;
            q.box(U,top*.5,1.623,.104,top,.122,edge);
            q.box(U,1.04,.853,.087,.096,1.586,silver);
            q.trim([a*W*.409,-.782,-.028],[a*W*.409,-.184,1.397],.149,edge);
         }
         const K=round(W/.583);
         for(let i=1;i<K;i++)q.box(W*i/K-F,.544,1.624,.054,.93,.053,iron);
         q.box(0,1.044,1.622,W,.092,.122,silver);
         q.box(0,.428,1.622,W,.061,.074,edge);
         if(garden){
            q.box(side*W*.227,.332,1.434,W*.462,.341,.607,0x773421,timber);
            for(let l=0;l<7;l++){
              const X=side*W*.227+W*.4*(l/7-.43);
              const a=[X,.681,1.429],b=[X-.169,.851+rng()*.367,1.539+rng()*.236];
              q.tri(a,b,[X+.146,.763,1.497],green(rng()),foliage)
            }
         }else{
            const A=side*W*.314;
            q.box(A,.544,.767,W*.225,.924,.862,strong,grate);
            q.box(A,1.044,.767,W*.251,.097,.883,slate);
            if(rivet)for(let j=0;j<4;j++)q.box(A,.28+j*.166,1.206,W*.19,.048,.096,iron)
         }
         if(cover){
            q.box(0,top-.163,.828,W*.883,.121,.118,lit(color,.96),light)
         }else if(rng()<.38){
            q.box(-side*W*.388,.867,.849,.076,1.616,.061,edge);
            q.box(-side*W*.388,1.69,.852,.521,.28,.373,lit(color,.783),light)
         }
      })
   }
 }
}
function green(u){return u>.53?0x397361:u>.21?0x559349:0x417858}
