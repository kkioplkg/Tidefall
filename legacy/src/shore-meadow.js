// Iris, sedge and low turf. The original setbacks and untrodden shores
// stay on the survey. Each pocket has an independent stream, so a changed
// bloom cannot displace a bench, alter an island, or reseed another bank.
import {Press,irisLeaf,irisBloom,sedge,concrete} from './north-engine.js';
import {datum as Y,stamp,stream} from './north-plan.js';
import {shore,lake,lakePier,ternPier,onLakePier} from './waterfront-plan.js';
import {deckFront} from './willow-walk.js';
import {onPlanks} from './lofting-plan.js';
const {abs,PI,hypot,cos,sin,min,max,floor}=Math,tau=2*PI;
const blade=[0x285c50,0x34755d,0x628656,0x7b9554,0x488764,0x2d6964,0x91a35f,0x449d8b];
const fern=[0x386240,0x649551,0x558752,0x468f73,0x57845a,0x517638,0x365d56];
const beds=[
 [0xffba6f,0xffdd90,0xe89761,0xefa687,0xffdaaa], // late sun
 [0xb78be3,0xad93ff,0xe49ae6,0x9c9fed,0xf5b9ff], // under the choir
 [0xff8788,0xe56481,0xef847e,0xffaf9a,0xe8836e], // red willows
 [0x78dbc9,0x90c8ff,0x91dcdf,0xbfddff,0x8fb8ff]  // station side
];
const bed=i=>i<19?0:i<51?1:i<93?2:i<127?0:i<161?3:1;
function leaf(h,col,k,...pts){
 const n=h.v.length/3;
 for(const [x,y,z,u,v] of pts)h.point([x,y,z],col,k,u,v);
 h.f.push(n,n+1,n+2);
 if(pts.length===4)h.f.push(n,n+2,n+3)
}
// A shallow median fold, an upturned face and a falling tip. All points
// in the flower inherit the phase of the stem at the ovary.
function bloom(h,p,a,r,colors,seed){
 const [X,H,Z,T]=p;
 for(let i=0;i<6;i++){
    const outer=i%2===0,az=a+i*PI/3,c=cos(az),s=sin(az);
    const flower=colors[(seed+i%3)%5],size=r*(outer?1:.716);
    const pos=(u,v,w,edge)=>[X+(u*c+v*s)*size,H+w*size,Z+(u*s-v*c)*size,edge,T];
    const heart=pos(0,0,.016,0),base=pos(.334,0,.485,.573),L=pos(.616,-.39,.421,.839),R=pos(.68,.362,.456,.839);
    const tip=pos(outer?1.075:.767,0,outer?.01:1.135,1);
    leaf(h,flower,irisBloom,heart,L,base);
    leaf(h,flower,irisBloom,heart,base,R);
    leaf(h,flower,irisBloom,base,L,tip);
    leaf(h,flower,irisBloom,base,tip,R);
    if(outer)leaf(h,0xffe4a1,irisBloom,pos(.011,0,.063,.161),pos(.31,-.061,.524,.397),pos(.237,.087,.718,.453))
 }
}
function floret(h,x,z,r,a,colors,rnd){
   const w=.023*r+.005,H=r*(.72+.28*rnd()),lean=(.127+.226*rnd())*r;
   const pos=(t,u)=>[x+lean*t*t*cos(a)+w*u*sin(a),Y-.015+t*H,z+lean*t*t*sin(a)-w*u*cos(a),u,t*.83];
   for(let j=0;j<3;j++)leaf(h,0x71a357,irisLeaf,pos(j/3,-.61),pos(j/3,.61),pos((j+1)/3,.61),pos((j+1)/3,-.61));
   const p=pos(1,0);
   bloom(h,[...p.slice(0,3),p[4]],a,.089+.059*r,colors,floor(5*rnd()))
}
export function iris(h,x,z,r,key,open,i){
   const rng=stream(key),phase=rng()*tau;
   for(let j=0;j<8;j++){
      const a=phase+2.399*j+.193*rng(),c=cos(a),s=sin(a);
      const span=r*(j<3?.663:.316)*(.62+.553*rng());
      const height=r*(.371+.597*rng())*(j<3?.688:1.03);
      const H0=height*.831,w=(.034+.049*rng())*r;
      const top=t=>H0*(sin(t*2.221)+t*.117);
      const p=(t,u)=>[x+c*span*t**1.439+w*s*u,Y-.019+top(t)-w*.15*abs(u),z+s*span*t**1.439-w*c*u,u,t*.813];
      const col=blade[floor(rng()*8)];
      for(const v of [-1,1]){
         leaf(h,col,irisLeaf,p(0,0),p(.363,v),p(.363,0));
         leaf(h,col,irisLeaf,p(.363,0),p(.363,v),p(.79,v*.671),p(.79,0));
         leaf(h,col,irisLeaf,p(.79,0),p(.79,v*.671),p(1,0))
      }
   }
   if(open||rng()<.31){
      const count=open&&r>.506?3:1,colors=beds[bed(i)];
      for(let j=0;j<count;j++)floret(h,x,z,r*(1.04-j*.123),phase+j*2.399,colors,rng)
   }
}
export function pocket(h,x,z,scale,colors,rng,blossom,bedY=Y){
   const start=rng()*tau,k=floor(31*rng());
   for(let j=0;j<12;j++){
      const a=start+j*2.399,c=cos(a),s=sin(a),d=scale*(.117+.426*rng());
      const X=x+c*d*.306,Z=z+s*d*.306,H=scale*(.127+.263*rng());
      const pos=(t,u,q)=>[X+c*d*t+s*u*q,bedY+.001+H*t,Z+s*d*t-c*u*q,u,t];
      const u=.0237*scale;
      const col=fern[(j+k)%fern.length];
      leaf(h,col,sedge,pos(0,-1,u),pos(0,1,u),pos(.634,1,u*.614),pos(.634,-1,u*.614));
      leaf(h,col,sedge,pos(.634,-1,u*.614),pos(.634,1,u*.614),pos(1.017,0,u))
   }
   if(blossom){
      for(let j=0;j<3;j++){
          const az=start+j*2.399,dx=.19*scale*cos(az),dz=.19*scale*sin(az);
          const X=x+dx,Z=z+dz,H=bedY+(.191+.117*rng())*scale;
          leaf(h,fern[3],sedge,[x,bedY,z,-1,0],[x+.021,bedY,z,1,0],[X+.018,H,Z,1,.89],[X,H,Z,-1,.89]);
          const top=[X,H+.043,Z,0,.934];
          for(let n=0;n<5;n++){
              const a=az+n*tau/5,S=sin(a)*.061,C=cos(a)*.061;
              leaf(h,colors[k%5],sedge,[X,H,Z,0,.89],[X+C+S*.419,H+.039+S*.131,Z+S-C*.419,-1,1],
                 [X+C*1.181,H+.053-S*.111,Z+S*1.181,.17,1], [X+C-S*.419,H+.046,Z+S+C*.419,1,1]);
              leaf(h,0xffcd79,sedge,top,[X+C*.481,H+.018,Z+S*.481,-.5,.933],[X+C*.116+S*.491,H+.017,Z+S*.111-C*.491,.66,.937])
          }
      }
   }
}
function shoal(kit,h,i){
    const pt=(u,d)=>shore(i+u,d);
    if(i!==154&&(i<139||i>150)&&deckFront(i)>4.881){
       const rnd=stream(stamp(i,721,37));
       const N=2+floor(5*rnd());
       for(let t=0;t<N;t++){
          const [x,z]=pt((t+.31+rnd()*.541)/N,.18-rnd()*.416);
          const R=.149+rnd()*.238;
          h.sphere(x,Y-.053,z,R,t%2?0x536069:0x434954,concrete,4,.441+.383*rnd(),.91+.417*rnd());
          kit.shadow(x,z,R*1.141,R*1.717,0,.497)
       }
    }
}
// Cut the turf short beside the paths. The largest clumps stay tight
// to the water. Small groups in the wider verge leave the lawn open.
function understory(kit,h,i){
    if(i>=139&&i<=150)return;
    const rnd=stream(stamp(kit.api.seed,1634,i));
    const t=i+.274+rnd()*.497;
    const color=beds[bed(i)];
    const envelope=.537+.217*cos(i*.618)+.209*sin(i*1.207);
    // A much shorter, finer sward grows in the spaces between
    // clumps. Its density follows the length of the surveyed edge.
    const A=shore(i,4.6),B=shore(i+1,4.6),span=hypot(B[0]-A[0],B[1]-A[1]);
    const grass=stream(stamp(kit.api.seed,i,828));
    for(let j=0;j<27*span;j++){
       const t=i+grass(),lakeSide=j%3!==0;
       const d=lakeSide?.91+4.478*grass():10.724+3.127*grass();
       if(lakeSide&&d+.22>deckFront(t)||i<5||i>187)continue;
       const [x,z]=shore(t,d);
       if(onPlanks(x,z,.154)||onLakePier(x,z)||abs(x-lakePier.x)<5.872&&z> -719||abs(x-ternPier.x)<4.223&&z< -813)continue;
       if(!lakeSide&&(x> -110.83||x< -248.664||abs(z+702)<3.525||abs(z+834)<3.611))continue;
       if(!kit.allowed(x,z))continue;
       const clump=sin(t*2.653+d*.617)+.82*cos(d*2.136+t*1.64);
       const thick=.574+.19*clump+.273*grass(),phase=grass()*tau;
       const height=thick*(lakeSide?.214:.161)*(1-.357*abs((d-(lakeSide?2.987:12.367))*.41));
       const col=fern[floor(grass()*fern.length)];
       for(let k=0;k<7;k++){
          const a=phase+k*2.399,s=sin(a),c=cos(a),v=height*(.591+.652*grass());
          const w=.009+.009*grass(),step=.033+.115*grass(),r=step+v*(.191+.716*grass());
          const X=x+c*step,Z=z+s*step;
          leaf(h,col,sedge,[X-s*w,Y-.008,Z+c*w,-1,.046],[X+s*w,Y-.008,Z-c*w,1,.046],
                       [x+c*r,Y+v,z+s*r,.11,.693+.294*grass()])
       }
    }
    for(const upper of [false,true]){
       const centre=upper?11.267+1.783*rnd():1.879+2.574*rnd();
       const count=upper?floor(2+envelope*6):floor(6+envelope*11);
       for(let j=0;j<count;j++){
           const angle=2.399*j,a=(t+.466*cos(angle)+lake.n)%lake.n,o=centre+sin(angle)*(.669+.365*rnd());
           const [x,z]=shore(a,o);
           if(abs(x-lakePier.x)<6.371&&z> -719||abs(x-ternPier.x)<5.114&&z< -813||onLakePier(x,z))continue;
           if(onPlanks(x,z,.413)||!kit.allowed(x,z))continue;
           if(!upper&&(o+.434>min(5.751,deckFront(a))||a>139&&a<151))continue;
           if(upper&&(o<10.874||o>13.755||x> -110.831||x< -248.677||abs(z+702)<3.679||abs(z+834)<3.805))continue;
           if((i<6||i>187)&&o>1.876)continue;
           if(kit.api.benches.some(b=>(x-b.x)**2+(z-b.z)**2<3.103))continue;
           const scale=.361+.452*rnd()+.349*envelope;
           pocket(h,x,z,scale,color,rnd,j%4===1&&rnd()<.68);
           if(j%2===0)kit.shadow(x,z,.53*scale,.469*scale,angle,.426)
       }
    }
}
export function meadow(kit,roots){
   const count=12,group=Array.from({length:count},()=>[new Press(),new Press()]);
   const at=i=>group[floor(count*i/lake.n)];
   for(const [i,x,z,r,key,open]of roots){
      iris(at(i)[0],x,z,r,key,open,i);
      kit.shadow(x,z,.881*r,.711*r,i*.81,.706)
   }
   for(let i=0;i<lake.n;i++){
      shoal(kit,at(i)[0],i);
      understory(kit,at(i)[1],i)
   }
   let triangles=0;
   for(const [j,[h,q]] of group.entries()){
      triangles+=(h.f.length+q.f.length)/3;
      // Grass never occludes a house or becomes a roof for a landing.
      kit.add(h,'Starmere · irises '+j,108,false,{moving:true});
      kit.add(q,'Starmere · understory '+j,39,false,{moving:true})
   }
   kit.api.meadow={irises:roots.length,sectors:count,triangles}
}
