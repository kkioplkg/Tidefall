import {Brass,S,pi,tau,water,jet,planet,mix,blend,plus,glow,metal,lit,stone,wood,enamel,paving,
 foliage,gun,slate,steel,gold,bronze,brass,prune,cream,amber,opal,aqua,peacock,lagoon,marine,umber,
 brick,limestone} from './approach-mill.js';
import {tree,flax,leaves} from './approach-grove.js';
import {seat} from './approach-life.js';
const {cos,sin}=Math;
const lawn=-1.709,stoneFloor=-1.572,level=1.684;
const granite=0x514853, basalt=0x383544, tile=0x655358;

// The original Vesper plot overhangs the older quay wall. Close the exposed
// section with a pier and a sheltered plant nursery on its west face.
function pier(h){
 const x=14.029,z=-13.242;
 h.base(17.263,lawn,z,6.468,level-lawn,15.109,umber,stone);
 h.box(14.034,1.473,z,.263,.283,15.12,limestone,stone);
 h.box(14.041,-1.204,z,.371,.389,15.132,brick,stone);
 for(let j=0;j<=4;j++){
   const u=-20.317+j*3.541;
   h.base(x,lawn,u,.622,3.391,.547,brick,stone);
   h.nearer(()=>{
      h.base(x-.18,-.867,u,.318,1.466,.139,bronze,metal);
      h.led(x-.373,.164,u,.053,.668,.071,amber,.632)
   })
 }
 // Two pitch lines over three shuttered bays; vertical water pipes run
 // down the unbroken gable outside the rooms and their existing windows.
 for(let j=0;j<4;j++){
    const u=-20.104+3.314*j;
    h.base(16.752,level,u,.379,8.273,.451,brick,stone);
    h.base(16.611,1.698,u,.312,.447,.596,limestone,stone);
    h.column(14.576,u,level,4.076,.157,gun,gold);
    h.beam([14.31,5.747,u],[16.917,6.529,u],.171,.166,bronze,metal);
    h.nearer(()=>{
      h.beam([14.576,4.651,u],[15.771,6.163,u],.107,.117,gold,metal);
      h.rail([16.486,1.698,u],[16.486,9.872,u],.086,gold,metal,8);
      for(const y of [3.161,4.566,6.77,9.612])h.box(16.551,y,u,.447,.101,.354,bronze,metal)
    });
    if(j===3)continue;
    const v=u+1.657;
    h.pane([14.349,5.779,u],[16.854,6.525,u],[16.854,6.525,u+3.314],[14.349,5.779,u+3.314],lagoon);
    h.box(16.825,7.866,v,.23,2.438,2.682,bronze,metal);
    h.box(16.657,7.907,v,.181,2.167,2.372,marine,enamel);
    h.box(16.479,7.872,v,.166,2.156,.112,bronze,metal);
    h.box(16.258,6.746,v,.984,.199,2.952,limestone,stone);
    h.box(16.193,7.019,v,.832,.462,2.719,prune,wood);
    h.box(16.393,2.168,v,1.07,.991,2.827,lagoon,enamel);
    h.box(16.384,2.727,v,1.154,.126,2.902,brass,metal);
    h.nearer(()=>{
       for(let s of S){
         h.box(16.526,7.872,v+s*.586,.113,2.012,1.036,j===1&&s<0?glow(amber,.45):peacock,
            j===1&&s<0?lit:enamel);
         h.box(16.425,8.317,v+s*.586,.091,.093,1.046,bronze,metal);
         h.beam([14.369,5.783,v+s*.587],[16.857,6.537,v+s*.587],.066,.084,gold,metal)
       }
       h.led(15.845,4.942,v,.146,.077,2.406,opal,.823);
       for(let i=-1;i<=1;i++){
         flax(h,16.161,7.237,v+i*.813,.711+.13*sin(i+j),9+3*j+i,j===0);
         flax(h,16.359,2.77,v+i*.839,1.397+.312*cos(i*2+j),2+3*j+i,true)
       }
       for(const y of [3.267,4.143,5.106])h.box(16.735,y,v,.112,.089,3.032,gold,metal)
    })
 }
 h.box(16.819,9.821,-15.146,.598,.417,10.588,gun,metal);
 h.box(16.594,9.747,-15.146,.143,.113,10.622,gold,metal);
 h.box(14.339,5.758,-15.146,.298,.266,10.546,bronze,metal);
 h.led(14.213,5.651,-15.146,.052,.059,10.408,cream,.82);
 h.box(15.843,5.127,-15.146,.236,.316,10.116,gun,metal);
 for(let i=0;i<4;i++)h.beam([15.845,5.162,-20.104+i*3.314],[16.596,5.857,-20.104+i*3.314],
                              .11,.127,bronze,metal);
 // Balustrade and landing at the outer edge of the service walk.
 for(let i=0;i<9;i++){
   const z=-20.427+i*1.801;
   h.box(14.265,2.173,z,.098,.986,.095,bronze,metal)
 }
 h.box(14.265,2.666,-13.226,.132,.085,14.541,gold,metal);
 h.box(14.265,2.047,-13.226,.074,.066,14.539,gun,metal);
 h.lowrail(14.266,19.884,level,-6.061,gun,brass)
}

// Follow only the existing river windows. The two Vesper interiors, glass
// partitions, roof line and street entrances are owned by the nursery.
function growersWalk(h,plots){
 for(const [j,house]of plots.entries()){
   const {y,t,w,wall,apex}=house,x=house.x+176,z=house.z+375;
   const step=(wall-.61)/3,span=(w-.86)/4;
   const row=i=>y+.38+i*step;
   const level=row(j?1:2)-.166;
   for(const s of S){
     const a=x+s*(w*.5-.29);
     h.base(a,y,z+.113,.36,wall,.274,brick,stone);
     h.base(a,y,z+.176,.477,.69,.427,limestone,stone);
     h.beam([x,apex+.053,z+.372],[x+s*(w*.5+.089),t-.04,z+.372],.199,.193,bronze,metal);
     h.nearer(()=>{
       h.rail([a,y+.311,z+.32],[a,t+.061,z+.32],.07,gold,metal,7);
       const u=x+s*w*.12;
       for(let i=-1;i<=1;i++)h.box(u,t+.834+i*.214,z+.167,.938,.087,.144,steel,metal);
       h.box(u,t+.366,z+.149,1.221,.124,.264,bronze,metal)
     })
   }
   h.box(x,t-.057,z+.126,w-.083,.228,.394,gun,metal);
   h.box(x,t-.179,z+.198,w-.088,.097,.316,gold,metal);
   h.nearer(()=>{
     for(let i=0;i<3;i++){
        const v=row(i);
        h.box(x,v-.176,z+.149,w-.424,.121,.319,bronze,metal);
        for(let a=0;a<4;a++){
           const u=x+(a-1.5)*span;
           h.box(u,v+.389*step,z+.138,.062,.617*step,.132,gold,metal);
           h.box(u,v+.518*step,z+.129,.558*span,.087,.124,bronze,metal);
           h.box(u,v-.044,z+.173,.712*span,.134,.396,brick,stone)
        }
     }
     for(let i=-1;i<=1;i++){
       const u=x+span*i;
       h.base(u,y,z+.142,.167,wall,.215,umber,stone);
       h.beam([u,level-.857,z+.311],[u,level-.071,z+1.127],.086,.109,bronze,metal);
       h.beam([u,level+1.864,z+.288],[u,level+2.597,z+1.242],.079,.087,bronze,metal)
     }
     h.box(x,level-.047,z+.73,w-1.154,.192,1.347,prune,wood);
     h.lowrail(x-4.329,x+4.329,level,z+1.341,gun,bronze,1.079);
     h.led(x,level-.143,z+1.314,w-1.417,.043,.047,j?opal:amber,.601);
     const a=[x-4.454,level+2.587,z+1.461],b=plus(a,8.908,0,0);
     const d=plus(a,0,.353,-1.372),c=plus(d,8.908,0,0);
     h.pane(a,b,c,d,peacock);
     for(let i=0;i<=4;i++)h.beam(blend(a,b,i/4),blend(d,c,i/4),.092,.122,slate,metal);
     h.beam(a,b,.191,.193,gold,metal);
     for(const s of S){
       const u=x+4.31*s;
       h.box(u,level+1.296,z+1.2,.101,2.602,.131,bronze,metal);
       h.box(u-s*1.244,level+.318,z+.971,2.173,.597,.632,lagoon,enamel);
       for(let k=0;k<3;k++){
          const X=u-s*(.639+k*.69);
          flax(h,X,level+.564,z+.966,.864+.251*sin(k*2.41+j),4+j+k,k===1)
       }
     }
   })
 }
}
function stairs(h){
 const N=19,w=5.843,z=8.319;
 const x=i=>19.991-i*.359,y=i=>mix(level,stoneFloor,i/N);
 h.base(19.689,lawn,.037,.611,3.361,9.861,prune,stone);
 h.base(19.689,lawn,15.131,.611,3.361,7.402,prune,stone);
 for(let j=0;j<N;j++){
    const u=x(j)-.179;
    h.base(u,lawn,z,.367,y(j)-lawn,w,j%2?tile:granite,paving);
    h.nearer(()=>{
       h.box(u-.161,y(j)-.039,z,.054,.062,w-.236,bronze,metal);
       if(j%4===1)for(let s of S)h.led(u-.188,y(j)-.083,z+2.378*s,.026,.037,.463,cream,.769)
    })
 }
 for(let s of S){
    const v=z+(w*.5-.106)*s;
    for(let j=0;j<=N;j+=3)h.base(x(j)-.089,y(j),v,.082,.989,.109,gun,metal);
    h.beam([x(0),y(0)+1.06,v],[x(N),y(N)+1.06,v],.139,.114,gold,metal);
    h.beam([x(0),y(0)+.319,v],[x(N),y(N)+.319,v],.079,.086,bronze,metal);
    h.box(x(0)-.017,2.293,v,.372,1.212,.418,prune,stone);
    h.led(x(0)-.017,2.776,v,.381,.109,.429,amber,.86);
    h.base(x(N)-.134,stoneFloor,v,.332,1.121,.417,prune,stone)
 }
 for(const [u,v] of [[-5.38,5.301],[11.462,18.746]]){
   const mid=.5*(u+v),len=v-u;
   h.box(19.514,2.683,mid,.102,.115,len,bronze,metal);
   h.box(19.514,1.972,mid,.086,.092,len,gun,metal);
   for(let i=0;i<=5;i++)h.box(19.514,2.158,mix(u,v,i/5),.096,1.074,.113,gun,metal);
   h.box(19.341,.899,mid,.313,.408,len,limestone,stone);
   h.led(19.213,.648,mid,.099,.078,len*.883,amber,.742)
 }
 h.base(8.693,lawn,z,9.124,stoneFloor-lawn,6.01,tile,paving)
}

// A small astronomical fountain collects rainwater from the conservatory.
// Its tilted epicycle is driven independently of the clock hands.
const cx=3.82,cz=-9.328;
function orrery(h){
 const y=2.322;
 const ring=(Y,r,t,c,k=metal,n=24)=>h.cylinder(cx,Y,cz,r,t,c,k,n);
 ring(-1.548,7.811,.287,granite,paving);
 ring(-1.366,6.739,.148,limestone,paving);
 ring(-1.226,6.438,.183,gun,metal);
 ring(-.897,6.202,.539,brick,stone);
 ring(-.588,6.307,.14,bronze,metal);
 ring(-.487,6.401,.076,limestone,stone);
 ring(-.431,5.941,.073,peacock,water,36);
 ring(-.418,1.839,.268,bronze);
 ring(-.218,1.394,.241,marine);
 ring(-.092,1.407,.089,gold);
 ring(.196,.842,.511,gun);
 ring(.47,.731,.093,brass);
 ring(.531,.544,.191,glow(opal,1.181),lit,12);
 ring(.932,.091,1.167,bronze,metal,8);
 const pt=(a,r,tilt,turn)=>{
   const x=cos(a)*r,v=sin(a)*r,d=v*sin(tilt);
   return [cx+x*cos(turn)-d*sin(turn),y+v*cos(tilt),cz+x*sin(turn)+d*cos(turn)]
 };
 h.sphere(cx,y,cz,.846,peacock,planet,24);
 h.ring(cx,y,cz,.861,.037,gold,metal,19,4,'y');
 h.ring(cx,y,cz,.864,.032,brass,metal,19,4,'x');
 const band=(r,tilt,turn,c,w)=>{
    for(let i=0;i<30;i++){
       const a=pt(i*tau/30,r,tilt,turn),b=pt((i+1)*tau/30,r,tilt,turn);
       h.beam(a,b,w,w,c,metal);
    }
 };
 band(2.297,.275,.173,bronze,.104);
 h.moving(11,cx,cz,()=>{
    band(1.846,1.206,-.577,gold,.061);
    band(1.642,-.747,.365,brass,.047);
    for(let s of S)h.beam(pt(s*pi*.5,1.839,1.206,-.577),pt(s*pi*.5,.719,1.206,-.577),.044,.043,gold,metal);
    const p=pt(2.914,1.846,1.206,-.577);
    h.sphere(...p,.222,glow(cream,1.168),lit,10);
    h.sphere(...pt(.511,1.642,-.747,.365),.143,glow(opal,.985),lit,8);
    h.nearer(()=>{
       for(let i=0;i<36;i++){
          h.beam(pt(i*tau/36,1.831,1.206,-.577),pt(i*tau/36,i%3?1.901:2.031,1.206,-.577),
                 .028,.029,i%3?gold:glow(cream,.922),i%3?metal:lit)
       }
    })
 });
 h.nearer(()=>{
   h.ring(cx,-.375,cz,5.936,.051,glow(aqua,.692),lit,36,4,'y');
   h.ring(cx,-.296,cz,1.991,.042,glow(cream,.73),lit,24,4,'y');
   for(let i=0;i<12;i++){
     const a=i*tau/12,d=cos(a),f=sin(a),R=5.673;
     const p=(r,Y)=>[cx+r*d,Y,cz+r*f];
     h.cylinder(...p(R,-.281),.162,.292,bronze,metal,8);
     h.cylinder(...p(R,-.153),.107,.14,glow(opal,.979),lit,8);
     h.beam(p(6.002,-.411),p(6.39,-.411),.077,.047,gold,metal);
     if(i%2===0){
       const v=u=>p(R-u*2.733,-.102-.273*u+1.219*4*u*(1-u));
       h.crystal(()=>{
          const n=17;
          for(let j=0;j<n;j++)h.moving(14,j/n,a,()=>{
             h.rail(v(j/n),v((j+1)/n),.021+.009*sin(pi*j/n),glow(opal,.714),jet,4)
          });
          const end=p(R-2.733,-.374);
          h.moving(15,end[0],end[2],()=>h.ring(...end,.184,.017,glow(opal,.685),jet,13,3,'y'))
       })
     }
   }
 })
}
function grounds(h,leaf){
 // Gravel paths link both sides of the stairs to the orbital fountain,
 // pump house and the previously established west park.
 h.base(3.938,lawn,6.863,5.927,.143,22.696,granite,paving);
 h.base(-10.763,lawn,14.329,23.527,.149,3.679,granite,paving);
 h.base(-22.679,lawn,-.218,3.537,.156,32.672,granite,paving);
 h.base(-10.943,lawn,-10.752,21.985,.134,3.912,tile,paving);
 for(const [x,z,dx,dz] of [[-10.749,12.557,22.995,.102],[6.784,6.336,.093,21.609],
                  [-20.964,-2.611,.071,30.123],[-10.939,-8.887,21.656,.079]]){
    h.box(x,stoneFloor+.019,z,dx,.027,dz,gold,metal)
 }
 for(const [x,z,w,d,k]of [[-12.38,-16.769,15.739,4.337,0],[-11.162,-5.38,14.884,3.918,1],
    [13.607,1.283,9.162,4.373,2],[13.567,15.331,9.352,4.033,3]]){
   h.base(x,lawn,z,w,.667,d,umber,stone);
   h.box(x,-1.037,z,w+.174,.169,d+.133,limestone,stone);
   h.box(x,-.923,z,w-.286,.172,d-.293,0x29453e,foliage);
   tree(h,leaf,x-(k?.176:.084)*w,-.879,z,[5.497,5.928,6.657,5.916][k],k+3,k!==1&&k!==2);
   h.nearer(()=>{
      tree(h,leaf,x+.291*w,-.879,z+.347,[5.114,4.738,4.842,3.691][k],k+8,k===2);
      for(let j=0;j<9;j++){
        const a=x-.407*w+j*w*.102,b=z+.362*d*(j%2?1:-1);
        flax(h,a,-.883,b,1.103+.254*cos(j*2.441),k*12+j,j%3===0)
      }
   })
 }
 for(const [x,z,s]of [[-14.289,-8.138,-1],[-8.137,-13.68,1],[10.447,4.225,1],[12.018,12.262,-1]]){
   h.nearer(()=>seat(h,x,-1.693,z,2.699,peacock,s))
 }
 for(const [x,z]of [[-.315,1.621],[-.319,10.176],[-20.402,11.748],[-20.342,-7.741],
            [7.924,4.387],[7.944,12.317],[-4.754,-7.719],[-4.859,-13.93]]){
   h.base(x,lawn,z,.383,.799,.379,prune,metal);
   h.base(x,-1.012,z,.283,.387,.301,glow(cream,1.178),lit);
   h.base(x,-.676,z,.421,.13,.436,bronze,metal)
 }
}
export function waterGarden(batch,plots){
 const h=new Brass(),leaf=new Brass();
 pier(h);growersWalk(h,plots);grounds(h,leaf);
 h.nearer(()=>{stairs(h);orrery(h)});
 batch.add('Vesper · rain garden and planetary fountain',-176,-375,h,193,49);
 batch.add('Vesper · orchard',-176,-375,leaf,139,48,leaves)
}
