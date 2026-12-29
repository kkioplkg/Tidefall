// Petal gardens, laid out on the north apron of the lock. The broad
// centreline is the unobstructed route from the island to the Tern pier.
import {Press,lit,metal,timber,concrete,light,foliage,slate,brass,iron,copper,ivory,tau} from './north-engine.js';
import {datum as y,stream,stamp} from './north-plan.js';
import {petalBeds,outline,petal,surface,shoreBeds,strains,lockOrchard,lockFoliage} from './terrace-plan.js';
import {compassHub,lockInlays} from './lock-trail.js';
import {windGarden} from './wind-garden.js';
import {tree} from './lake-grove.js';
const {cos,sin,tan,abs,sqrt,PI,min,max,hypot,atan2,floor}=Math;
const mint=0xa4ecd3,cream=0xffd096,fern=0x416448,walnut=0x683f36,lawn=19;
const colours=[
 [0x162936,0x1f4341,0x345939,0x274139,0x1d4344],
 [0x222e36,0x334035,0x61513e,0x45313a,0x203438],
 [0x55463e,0x87703f,0x937f51,0xa7855a,0x695246]
];
const tint=[0xffaf89,0xf69ea9,0xffd989,0x76e6db,0x9dcddd,0xb7ebb8];
const petals=[0xa5ead0,0xffabb8,0xffd594,0xa8f3e7,0xffebe3,0xffc7df];
function bank(kit,h,d,b,k){
 const style=b.world?strains[b.species]:null;
 const N=style?32:48,s=b.side,id=style?style.base:k%3;
 const salt=style?[...b.id].reduce((u,v)=>stamp(u,v.charCodeAt(0),31),1191):k;
 const rng=stream(stamp(kit.api.seed,salt,42104));
 const flower=style?.petal??petals[k],accent=style?.tint??tint[k];
 const phase=style?salt%71:k;
 const density=style?min(.74,max(.186,(.074*b.width+.023)*hypot(b.points[0][0]-b.points[3][0],b.points[0][1]-b.points[3][1])*.116)):1;
 const p=(t,j,H=surface(b,t,j))=>{const [x,z]=petal(b,t,j);return [x,y+H,z]};
 const cross=(t,a,s)=>p(t,s,surface(b,t,s)+a);
 const tintIndex=style?.base??[0,1,2,0,0,1][k];
 const gale=!style&&k>=3;
 const tintRow=gale?[0x275346,0x2e604e,0x657847,0x677643,0x3c6655]:colours[tintIndex];
 const patina=s>0?0x50918a:0xa06346;
 const rim=outline(b,N);
 kit.polygon(rim,.323,style?'lakeside garden '+b.id:'petal garden');
 
 for(let i=0;i<N;i++){
    const t=i/N,r=(i+1)/N;
    for(let j=0;j<8;j++){
       const a=j*.25-1,q=a+.25;
       const tint=tintRow[[0,1,1,2,2,3,4,0][j]];
       if(gale)h.plane(p(t,a),p(t,q),p(r,q),p(r,a),tint,lawn,[[t,1+a],[t,1+q],[r,1+q],[r,1+a]]);
       else h.q(p(t,a),p(t,q),p(r,q),p(r,a),tint,lawn)
    }
    for(const v of [-1,1]){
       const a=p(t,v),c=p(r,v),B=p(t,v,-.036),C=p(r,v,-.036);
       h.q(B,a,c,C,0x493841,concrete);
       h.trim(a,c,.11,patina);
       if(i>0&&i<N-1&&i%12!==0){
          const P=p(t,v,surface(b,t,v)-.096),Q=p(r,v,surface(b,r,v)-.096);
          h.trim(P,Q,.064,lit(v===1?mint:cream,.92),light);
       }
       if(i%5===1){
          kit.pool(a[0],a[2],v<0?cream:mint,3.292,3.43,.564);
          d.cylinder(a[0],a[1]+.056,a[2],.086,.058,brass,metal,8)
       }
    }
    // Thin stream of bright sedges winding across each hill.
    const w=t=>.11+.293*sin(t*6.393+phase);
    const U=t=>cross(t,.027,w(t)),D=t=>cross(t,.027,w(t)-.107);
    h.q(U(t),D(t),D(r),U(r),lit(flower,.087),light);
    // A retainer on the high lip and a weathered cap, inset into the slope.
    if(!gale&&i>2&&i<N-3){
      const v=id===2?.513:-.621;
      const X=cross(t,.033,v),Y=cross(r,.033,v);
      h.q(X,Y,cross(r,-.221,v-.043),cross(t,-.221,v-.043),0x654547,timber);
      h.trim(X,Y,.087,0xbb8056,timber)
    }
 }
 // A bed is a small canopy group, with lower sheltered species on the
 // inner edge. The surface sampler places flowers and trunks on the hill.
 for(let j=0;j<b.trees;j++){
    const [t,v,size,species]=style?
       [.087+.826*(j+.363+.249*rng())/b.trees,(.087+.386*rng())*(j%2?-1:1)]:
       lockOrchard[k][j];
    const [x,h0,z]=p(t,v);
    const key=stamp(kit.api.seed,salt*37+j,85);
    if(style){
       const treeSize=4.415+2.477*b.height*.88+3.85*rng();
       tree(kit,x,h0-.328,z,treeSize,key,style.autumn,style.willow&&j%2===0,style.foliage[j%3]);
       kit.pool(x,z,accent,5.23,5.28,.527);
       continue
    }
    const blossom=species==='flame'||species==='plum'||species==='rose';
    tree(kit,x,h0-.371,z,size,key,blossom,species==='willow',lockFoliage[species])
 }
 // Keep the low bank open to the wind and the view across the lake.
 if(gale){windGarden(kit,h,d,k,p);return}
 // Bursts and open bellflowers follow the slope. Stems are resolved
 // only within the walking view. A dark skirt sits below each clump.
 function burst(x,H,z,R,key){
   for(let i=0;i<9;i++){
     const a=key+i*2.399963,s=sin(a),c=cos(a);
     const U=.052+R*.037,L=R*(.393+rng()*.635);
     const tip=[x+c*.933*L,H+L*(i<5?.18:.38),z+s*.933*L];
     const X=x+L*c*.482,Y=H+(.43+.273*rng())*L,Z=z+L*s*.482;
     const A=[X+s*U,Y,Z-c*U],B=[X-s*U,Y-.014,Z+c*U];
     const C=[x,H-.154,z],mid=[X,Y+.089*L,Z];
     const work=i<4?h:d;
     work.q(C,A,tip,mid,i%3?0x46724b:0x71a95b,foliage);
     work.q(C,B,tip,mid,i%3?0x243d31:0x335c48,foliage)
   }
 }
 for(let j=0;j<density*(id===2?66:123);j++){
    const t=.046+.893*rng(),v=(rng()-.5)*1.822;
    const [x,H,z]=p(t,v);
    burst(x,H,z,.352+.77*rng(),j*2.394);
 }
 for(let i=0;i<density*246;i++){
    const t=.076+.857*rng(),s=.05+.38*sin(6.393*t+phase)+(.96*rng()-.495);
    const [x,H,z]=p(t,s);
    const a=1.914*i,R=.059+.076*rng(),b=H+.236+rng()*.371;
    const head=[x+.141*cos(a),b,z+.141*sin(a)];
    const bright=lit(i%5?flower:accent,.159+.617*rng());
    const Q=(u,r,e)=>[head[0]+cos(u)*r,b+e,head[2]+sin(u)*r];
    d.q([x-.019,H-.123,z],[x+.019,H-.122,z+.012],Q(a,.02,0),Q(a+3.142,.02,0),fern,foliage);
    d.tri([x,H,z-.016],[x,H,z+.016],head,fern,foliage);
    for(let j=0;j<5;j++){
       const w=a+j*1.2566,K=R*(.56+.35*cos(w)),U=Q(w,R,K);
       (j<2?h:d).q(head,Q(w-.57,R*.671,K*.54),U,Q(w+.551,R*.727,K*.663),bright,light)
    }
    d.tri(Q(a,.042,.031),Q(a+2.1,.041,.023),Q(a+4.19,.04,.04),lit(0xffbb6f,.927),light)
 }
 // The dry spaces between the borders are lower than the flowering row.
 // These tufts use the same wind-animated botanical atlas as the lake edge.
 for(let j=0;j<density*(id===2?82:167);j++){
    const t=.039+.926*rng(),s=(rng()-.5)*1.83,[x,H,z]=p(t,s);
    (kit.api.flowers??=[]).push([x,H-.072,z,.414+.677*rng(),j%4===0?13:11])
 }

}

// A pilot can still see the strip from a low approach. Brass edges and
// the interval markings are only needed on foot, so use the two existing
// lock batches. The flight of wings points away from the old compass.
function inlay(kit,h,d,track,east){
 const colour=east?0x9cf4e8:0xffba76,base=east?0x294850:0x853f34;
 const pulse=lit(colour,.917),dot=lit(ivory,1.24);
 let total=0,next=7.57;
 for(let i=1;i<track.length;i++){
    const [x,z]=track[i-1],[u,v]=track[i];
    const len=hypot(u-x,v-z),X=(u-x)/len,Z=(v-z)/len;
    const p=(s,w=0,H=.067)=>[x+s*X-w*Z,y+H,z+s*Z+w*X];
    const start=i===1?5.173:0;
    const band=(start,end,r,hue,type,q,shift=0,level=.057)=>{
       if(end>start)q.q(p(start,shift-r,level),p(end,shift-r,level),p(end,shift+r,level),p(start,shift+r,level),hue,type)
    };
    band(start,len+.021,.132,base,metal,h);
    for(const side of [-1,1])band(start,len,.018,brass,metal,d,side*.112,.064);
    // Leave a visible gap at the line breaks along the promenade.
    const parts=Math.ceil((len-start)/1.237);
    for(let j=0;j<parts;j++){
       const a=start+(len-start)*j/parts,b=start+(len-start)*(j+1)/parts;
       band(a+.024,b-.061,.053,pulse,light,h,0,.073);
       band(a+.043,a+.156,.021,dot,light,d,0,.078)
    }
    while(next<total+len){
       const at=next-total;
       if(at>start+.29&&at<len-.18){
         for(let s of [-1,1]){
            const a=p(at-.08,.118*s,.081),b=p(at-.315,.466*s,.081);
            d.trim(a,b,.043,dot,light);
            d.trim(p(at-.17,.141*s,.069),p(at-.426,.42*s,.069),.037,brass,metal);
         }
         kit.pool(x+at*X,z+at*Z,colour,2.281,2.231,.383)
       }
       next+=5.29
    }
    total+=len;
    if(i<track.length-1){
       d.cylinder(u,y+.056,v,.147,.023,brass,metal,12);
       d.cylinder(u,y+.079,v,.081,.018,pulse,light,12)
    }
 }
 const [x,z]=track.at(-1);
 for(const [r,H,c,k] of [[.573,.034,brass,metal],[.515,.048,base,metal],[.386,.063,pulse,light],[.32,.079,0x203244,metal],[.116,.097,dot,light]]){
    h.cylinder(x,y+H,z,r,.021,c,k,28)
 }
 kit.pool(x,z,colour,3.04,3.08,.753)
}
function compass(kit,h,d){
 const [x,z]=compassHub,m=.063,n=96;
 const p=(r,a,e=m)=>[x+sin(a)*r,y+e,z+cos(a)*r];
 for(let i=0;i<n;i++){
    const a=tau*i/n,b=tau*(i+1)/n;
    h.q(p(.77,a),p(5.233,a),p(5.233,b),p(.77,b),i%8<4?0x3a3944:0x544148,concrete);
    h.q(p(4.833,a,m+.013),p(5.223,a,m+.013),p(5.223,b,m+.013),p(4.833,b,m+.013),0x614745,metal);
    d.trim(p(5.144,a,.096),p(5.144,b,.096),.061,brass);
    d.trim(p(4.87,a,.096),p(4.87,b,.096),.049,copper);
    d.trim(p(i%8===0?4.33:4.832,a,.089),p(5.045,a,.089),i%8===0?.048:.025,i%8===0?lit(cream,.837):brass,i%8===0?light:metal);
    for(const r of [1.426,3.248,4.759])d.trim(p(r,a,.094),p(r,b,.094),.023,tinOrBronze(r));
    if(i%24===0){
      h.tri(p(.62,a-.651,.093),p(4.36,a,.093),p(.68,a,.093),0x995b33,metal);
      h.tri(p(.65,a,.093),p(4.36,a,.093),p(.628,a+.651,.093),0xd5a161,metal)
    }
 }
 function tinOrBronze(r){return r<3?0x9a6246:0xc69661}
 h.cylinder(x,y+.039,z,.861,.1,0xb5784c,metal,32);
 h.cylinder(x,y+.104,z,.663,.032,0x323345,metal,32);
 h.cylinder(x,y+.138,z,.382,.051,lit(cream,1.33),light,28);
 for(let side of [-1,1]){
    for(let i=0;i<2;i++){
       const end=i?11.98:9.991,a=i?-1:1;
       const start=4.839;
       d.box(x+side*2.228,y+.037,z+a*(start+end)*.5,.152,.06,end-start,brass);
       h.lamp(x+side*2.17,y+.083,z+a*(start+end)*.5,.061,.031,end-start,cream,1.13)
    }
 }
 for(const [i,q] of lockInlays.entries())inlay(kit,h,d,q,i===1);
 kit.pool(x,z,cream,8.68,8.31,.719)
}
export function tideGardens(kit){
 const h=new Press(),d=new Press();
 petalBeds.forEach((b,k)=>bank(kit,h,d,b,k));
 compass(kit,h,d);
 kit.add(h,'Starmere · gardens of the lock');
 kit.add(d,'Starmere · inlaid sounding marks',96);
 for(const bankName of ['west','east']){
    const h=new Press(),d=new Press();
    for(const b of shoreBeds)if(b.bank===bankName)bank(kit,h,d,b,0);
    kit.add(h,'Starmere · '+bankName+' borders');
    kit.add(d,'Starmere · '+bankName+' flower beds',80)
 }
}
