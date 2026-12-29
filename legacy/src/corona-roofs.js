import {sides,turn,unit,cross,add,sub,mix,off,distance,lit,black,coal,slate,iron,chrome,brass,
  copper,dark,warm,milk,red,ice,aqua,cool,panel,veil,opal,vents,clock,atelier} from './corona-frame.js';
import {wireStation} from './corona-wire.js';
import {wingSkin} from './corona-wings.js';
const {sin,cos}=Math;
const Y=[0,1,0],Z=[0,0,1];

// The roof is a fan of precise ruled facets, not one flat rectangle. Sample
// the same two triangles as the outer skin, even on the 14 m western drop.
function pitch(tower,j){
   const a=tower.hull[j].hi,b=tower.hull[j+1].hi;
   const d=tower.hull[tower.hull.length-j-1].hi;
   const c=tower.hull[tower.hull.length-j-2].hi;
   const p=(u,v,h=0)=>{
     const q=u>=v?add(add(a,sub(b,a),u),sub(c,b),v):add(add(a,sub(c,d),u),sub(d,a),v);
     return off(q,0,h)
   };
   return {p,w:.5*(distance(a,b)+distance(c,d)),length:distance(a,d)}
}

function coping(A,tower,start=0,stop=tower.face.length-1){
  const blue=tower.name==='sapphire',trim=blue?iron:dark,rim=blue?cool:copper;
  const {quad,post,mid,fine}=A;
  for(let j=start;j<stop;j++){
     const {p,w,length}=pitch(tower,j);
     const parts=Math.max(1,Math.round(w/2.79)),rows=Math.ceil(length/4.06);
     const U=1/parts,V=1/rows;
     for(let k=0;k<parts;k++){
       const u=k*U;
       mid(()=>{
         for(let i=0;i<rows;i++){
           const v=i*V;
           const dx=.038/w,dz=.038/length;
           const a=p(u+dx,v+dz,.058),b=p(u+U-dx,v+dz,.058);
           const c=p(u+U-dx,v+V-dz,.058),d=p(u+dx,v+V-dz,.058);
           quad(a,b,c,d,(k+i+j)%3===0?slate:coal);
           if(i%3===1&&k%2===0)fine(()=>{
              const at=t=>p(u+U*t,v+.834*V,.083);
              post(at(.167),at(.828),.067,iron,0,.104)
           });
         }
       });
       if(k)mid(()=>post(p(u,.007,.112),p(u,.992,.112),.098,iron));
     }
     post(p(0,0,.152),p(0,1,.152),.229,trim);
     if(j===stop-1)post(p(1,0,.152),p(1,1,.152),.219,trim);
     for(const end of [0,1]){
       const Z=end?1:-1;
       post(p(0,end,.094),p(1,end,.094),.28,rim);
       if(j%2===1)post(p(.039,end-Z*.013,.263),p(.941,end-Z*.013,.263),.062,lit(blue?ice:warm,.96),panel);
     }
  }
}

// A circular section perpendicular to the optical axis. Unlike a world-Y
// lathe this keeps both lamp apertures aligned with the existing light cones.
function ringFrame(A,center,axis){
 const N=unit(axis),X=unit(cross(Math.abs(N[2])<.93?Z:Y,N)),V=cross(N,X);
 const at=(a,r,h=0)=>add(add(add(center,X,r*cos(a)),V,r*sin(a)),N,h);
 function band(radius,r2,h,k,c,mode=0,n=30,begin=0,end=turn){
    for(let j=0;j<n;j++){
      const a=begin+(end-begin)*j/n,b=begin+(end-begin)*(j+1)/n;
      const p=at(a,radius,h),q=at(b,radius,h),s=at(a,r2,k),r=at(b,r2,k);
      if(!radius)A.quad(s,r,q,p,c,mode);else A.quad(p,q,r,s,c,mode)
    }
 }
 return {at,band,X,V,N}
}
function barrel(A,x,y,z,target){
 const C=[x,y+2.198,z],axis=sub(target,C);
 const {at,band,X,N}=ringFrame(A,C,axis);
 const {post,box,light,hollow,mid,fine}=A;
 light(off(C,0,.21),milk,3.31,2.196);
 band(1.642,1.396,-1.476,-1.194,iron,vents);
 band(1.392,1.204,-1.19,-1.152,brass);
 band(1.203,1.136,-1.15,.055,slate,vents);
 band(1.14,1.137,-.094,.147,copper);
 band(1.15,.937,.146,.146,brass);
 band(.937,.871,.146,-.118,black);
 band(.946,.905,.148,.148,lit(milk,1.704),panel);
 band(.837,0,.025,.025,lit(milk,3.84),panel);
 for(const s of sides){
    const p=add(add(C,N,-.59),X,s*1.309);
    box(p,.412,.703,.612,chrome);
    const foot=[x+s*1.765,y+.636,z];
    post(foot,p,.21,iron);
    post(off(foot,0,-.242,.704),p,.165,copper);
    post(off(foot,0,-.291,-.74),p,.163,slate);
 }
 mid(()=>{
    for(let j=0;j<20;j++){
       const a=turn*j/20;
       post(at(a,1.199,-.978),at(a,1.148,-.175),.089,j%2?iron:chrome)
    }
    for(const h of [-.913,-.371])band(1.248,1.248,h,h+.059,brass);
    for(const s of sides)for(let j=-2;j<3;j++){
       const p=[x+j*.771,y+.749,z+s*2.476];
       post(p,off(p,0,-.52,s*.361),.11,iron)
    }
    for(const s of sides){
       post([x-1.714,y+.637,z+s*2.438],[x+1.743,y+.637,z+s*2.438],.207,copper);
       post([x-1.363,y+.75,z+s*2.398],[x+1.363,y+.75,z+s*2.398],.066,lit(warm,.778),panel);
    }
 });
 fine(()=>{
    for(let j=0;j<12;j++){
       const a=turn*j/12;
       post(at(a,1.031,.135),at(a,1.03,.207),.061,chrome)
    }
 });
 hollow();
}
function cradle(A,x,y,z,west){
 const {box,post,mid,fine}=A;
 // Plate a vertical equipment shaft, then carry the projecting corners
 // onto it with bronze outriggers. The lamp no longer hangs over air.
 const low=west?42.32:88.27,Y=y-2.176;
 const inner=west?-1.467:.763;
 if(!west){
   // Vertical tiebacks on the steep east fall remain visible outside
   // the machine housing when approaching from above the folded roof.
   for(let s of sides){
      const p=[x+4.293,y-4.648,z+s*3.051];
      post(off(p,-2.311,-3.813),p,.242,copper);
      post(p,off(p,0,2.526),.266,iron);
      post(off(p,0,.182),off(p,0,2.643,-1.167*s),.179,copper);
      post(p,off(p,-1.913),.207,iron)
   }
   for(let h of [-4.431,-3.981]){
      post([x+4.243,y+h,z-3.276],[x+4.243,y+h,z+3.276],.116,h< -4?iron:brass)
   }
   mid(()=>{for(let k=-3;k<=3;k++){
      const p=[x+4.303,y-4.463,z+.876*k];
      post(p,off(p,0,2.832),.119,iron)
   }})
 }
 box([x+inner,(Y+low)/2,z-.91],5.177,Y-low,5.733,slate,vents);
 box([x,y-1.732,z],9.461,.351,8.137,iron);
 box([x,y-1.418,z],9.827,.29,8.291,dark);
 for(const s of sides){
   const t=s*3.279;
   post([x-4.636,y-1.93,z+t],[x+4.636,y-1.93,z+t],.371,copper);
   for(const u of sides){
      const foot=[x+inner+u*1.776,low,z-.671+1.76*s];
      const elbow=[foot[0],Y-4.613,foot[2]];
      const cap=[x+u*4.391,Y+.51,z+t];
      post(foot,elbow,.411,dark);
      post(elbow,cap,.391,copper);
      post(off(elbow,0,.76),off(cap,-u*.641,0,-s*.331),.189,iron);
      const lamp=[x+4.601*u,y-.838,z+s*3.81];
      box(lamp,.226,1.117,.23,slate);
      box(off(lamp,0,.247,.006),.234,.123,.238,lit(warm,.982),panel)
   }
   const A0=[x+s*4.714,y-.81,z-3.67],A1=[x+s*4.714,y-.81,z+3.67];
   post(A0,A1,.102,lit(warm,.697),panel);
   mid(()=>{
      const p=[x+s*4.41,y+1.132,z+3.59];
      box(p,.084,.354,.083,iron);
      box(off(p,0,.182),.126,.149,.126,lit(red,1.18),clock);
      fine(()=>{
        for(let i=0;i<6;i++)box([x-3.482+i*1.4,y+.27,z+s*3.471],.042,.073,.309,brass)
      })
   })
 }
}

function splayedFin(A,tower){
 // GABLES. Three staggered, serrated skylights crest the lower east roof.
 // Every side blade has a distinct rise while the glazed shafts below
 // retain their constant section. Cross-bars tie the free blades together.
 const {post,quad,light,hollow,mid,fine}=A;
 const frame=pitch(tower,4);
 const U=[.024,.466,.946];
 const webs=U.map((u,j)=>{
    const max=15.867-3.749*j;
    const corners=[[.031,.091],[.155,.441*max],[.464,max],[.562,max],[.962,.391]];
    return corners.map(([v,h])=>frame.p(u,v,h))
 });
 const color=[chrome,brass,iron];
 for(const [j,pts]of webs.entries()){
   const [,b,c,d]=pts;
   light(off(b,0,-1.49),warm,5.58,.893);
   const t=(u,v)=>frame.p(U[j],u,v);
   for(const k of [1,2,3]){
      const p=t([0,.155,.464,.562][k],.065);
      post(p,pts[k],k===1?.228:.29,dark);
      if(k!==1)post(off(p,.122,0,.143),off(pts[k],.122,-.246,.143),.079,lit(warm,k===2?.83:.39),panel)
   }
   for(let i=0;i<4;i++){
      const p=pts[i],q=pts[i+1];
      post(p,q,.311,color[j]);
      post(off(p,0,-.461),off(q,0,-.461),.243,copper);
      if(i===1||i===3){
        post(off(p,0,.183),off(q,0,.183),.073,lit(warm,1.134),panel);
        mid(()=>{
          for(let n=0;n<9;n++){
             const at=mix(p,q,n/9),next=mix(p,q,(n+1)/9);
             post(at,off(next,0,-.467),.063,iron)
          }
        })
      }
      if(j>0){
         const u=webs[j-1][i],v=webs[j-1][i+1];
         post(u,p,.174,iron);
         if(i===3)post(v,q,.15,slate);
         if(i===2)quad(u,p,q,v,0x80503e,vents);
         if(i===1||i===3){
           const bars=i===1?12:8;
           for(let r=0;r<bars;r++){
              const k=r/bars,l=(r+.67)/bars;
              const l0=mix(u,v,k),r0=mix(p,q,k),r1=mix(p,q,l),l1=mix(u,v,l);
              const glass=(r+j)%3===1;
              quad(l0,r0,r1,l1,glass?0xe59559:slate,glass?veil:opal);
              if(r%2===0)post(l0,r0,.078,brass)
           }
         }
      }
   }
   if(j===0||j===2){
     // A standing glass cheek, split into vertical crystalline fields.
     for(let i=0;i<2;i++){
       const p=i?c:b,q=i?d:c;
       const left=t(i?.464:.155,.119),right=t(i?.562:.464,.119);
       quad(left,right,q,p,0x784b3f,veil);
       post(left,right,.154,copper);
       if(!i)post(left,q,.115,brass)
     }
   }
   if(!j)mid(()=>{
      const star=off(c,0,.413);
      post(c,star,.13,chrome);
      A.box(star,.168,.192,.17,lit(red,2.119),clock);
      fine(()=>{
         for(let k=0;k<8;k++){
           const p=mix(c,d,(k+.5)/8);
           A.box(off(p,0,.159),.183,.122,.077,iron)
         }
      })
   });
 }
 hollow();
}
function sapphire(A,tower){
 const {post,box,quad,light,hollow,mid,fine,around}=A;
 const x=-154.82,y=98.63,z=-469.18,C=[x,y+6.628,z];
 const plane=(u,h,v)=>[x+u,y+h,z+v];
 // A sapphire transit instrument on the ridge. Its inner armature rotates
 // in the outer bearings, with an uninterrupted sight line to the planet.
 light(off(C,0,-.911),0x70bcff,7.37,1.944);
 for(const s of sides){
    const P=(u,h,v=2.632)=>plane(u,h,v*s);
    const [a,b,c,d,e,f]=[P(-4.329,.31),P(-4.221,4.594),P(-.181,10.533),P(1.223,10.533),P(4.3,6.69),P(4.327,.307)];
    const inner=[P(-3.471,.309),P(-3.573,4.359),P(.179,9.802),P(.953,9.802),P(3.56,6.317),P(3.579,.307)];
    const outer=[a,b,c,d,e,f];
    for(let j=0;j<5;j++){
       const a=outer[j],b=outer[j+1],p=inner[j],q=inner[j+1];
       post(a,b,.29,chrome);
       post(p,q,.181,cool);
       if(j!==0&&j!==4)quad(a,b,q,p,0x2c556e,vents);
       if(j!==2)post(off(a,0,0,s*.154),off(b,0,0,s*.154),.071,lit(aqua,1.683),panel);
       if(j===0||j===4)post(a,q,.103,iron);
       if(j===1||j===3){
          const n=j===1?6:4;
          for(let i=0;i<n;i++){
            post(mix(a,b,i/n),mix(p,q,(i+1)/n),.083,slate);
          }
       }
    }
    for(const i of [0,5]){
       const p=outer[i];
       box(off(p,0,.163),.617,.644,1.037,iron);
       box(off(p,0,.269,.554*s),.313,.082,.114,lit(ice,1.357),panel)
    }
    post(P(-3.738,.459),P(-.034,2.944),.24,cool);
    post(P(3.761,.418),P(.034,2.944),.24,cool);
    post(P(-3.795,1.157),P(-.279,3.448),.19,chrome);
    post(P(3.681,1.169),P(.217,3.448),.19,chrome);
    for(let j=0;j<6;j++){
       const p=mix(P(-3.82,1.132),P(-.291,3.37),j/6);
       const q=mix(P(-3.671,.509),P(-.093,2.944),j/6);
       post(p,q,.11,slate)
    }
    post(P(-.532,2.888),P(-.532,3.517),.187,iron);
    post(P(.532,2.888),P(.532,3.517),.187,iron)
 }
 for(const [u,h]of [[-.184,10.533],[1.223,10.533],[-4.221,4.594],[4.3,6.69],[0,3.127]]){
    post(plane(u,h,-2.632),plane(u,h,2.632),h<4?.379:.243,iron)
 }
 for(const [u,h]of [[-.181,10.533],[1.223,10.533]]){
    for(let i=0;i<5;i++)box(plane(u,h+.151,-2.191+1.112*i),.371,.113,.461,slate)
 }
 for(const s of sides){
   post(plane(s*3.637,6.62,0),plane(s*4.319,6.62,0),.391,slate);
   post(plane(s*4.1,6.62,0),plane(s*3.616,4.43,2.59),.188,cool);
   post(plane(s*4.1,6.62,0),plane(s*3.666,4.43,-2.59),.188,cool)
 }
 const {at,band}=ringFrame(A,C,Z);
 band(2.77,2.77,-.271,.271,chrome,0,36);
 for(const s of sides){
    band(2.77,2.442,.27*s,.27*s,slate,0,36);
    band(2.66,2.57,.279*s,.279*s,lit(ice,1.216),panel,36);
    const p=off(C,2.816*s),q=off(C,s*4.124);
    post(p,q,.411,iron);
    post(off(p,0,0,.222),off(q,0,0,.222),.101,lit(ice,.848),panel);
    for(let i=0;i<4;i++){
       const u=mix(p,q,.157+.193*i);
       box(u,.103,.567,.549,i%2?cool:chrome)
    }
 }
 band(2.434,2.434,-.271,.271,cool,0,36);
 mid(()=>{
   for(let j=0;j<36;j++){
      const p=at(j*turn/36,2.834,.0);
      box(p,.137,.172,.341,j%3?slate:chrome);
      if(j%3===0)post(at(j*turn/36,2.491,.291),at(j*turn/36,2.734,.291),.048,lit(milk,.92),panel)
   }
 });
 around(C,Y,t=>.392+.383*sin(t*.184),()=>{
    band(2.262,2.262,-.396,.396,brass,0,34);
    for(const s of sides){
       band(2.267,2.11,.396*s,.396*s,copper,0,34);
       band(2.088,2.088,0,s*.396,chrome,0,34);
       band(2.239,2.134,.405*s,.405*s,lit(warm,.923),panel,34)
    }
    const a=off(C,0,-2.449),b=off(C,0,2.449);
    post(a,off(a,0,.42),.281,iron);post(b,off(b,0,-.42),.281,iron)
 });
 // A rotating optical cell with six vanes. The pupil is recessed behind
 // a glass lens, not a camera-facing disc.
 around(C,Z,t=>t*.139,()=>{
   for(let j=0;j<6;j++){
      const u=j*turn/6;
      const p=at(u,1.933,-.033),q=at(u+.201,1.933,-.033);
      const a=at(u+.763,.532,.306),b=at(u+.236,.532,.306);
      quad(p,q,a,b,0x4892ae,opal);
      post(q,a,.067,chrome);
      post(p,b,.041,lit(ice,.864),panel)
   }
   band(1.978,1.922,.016,.065,lit(aqua,1.264),panel,30)
 });
 band(.533,.559,-.362,.367,slate,0,24);
 band(.573,.43,.379,.397,brass,0,24);
 band(.475,0,.401,.584,lit(ice,1.723),panel,24);
 band(.521,0,-.399,-.501,lit(ice,1.187),panel,24);
 // Finned thermal array on the steep blind west roof.
 for(let j=0;j<2;j++){
    const {p}=pitch(tower,j),r=j===0?7:8;
    for(let k=0;k<r;k++){
       const u=k/r,v=u+.696/r;
       const a=p(u,.046,.399),b=p(v,.046,1.29-.286*j);
       const c=p(v,.966,1.29-.286*j),d=p(u,.966,.399);
       quad(a,b,c,d,0x2e4b6e,opal);
       post(b,c,.138,iron);
       if(k%3===1)post(off(b,0,.079),off(c,0,.079),.041,lit(ice,.823),panel);
       mid(()=>{
          for(let l of [.047,.366,.706,.947]){
             post(p(v,l,.098),p(v,l,1.29-.286*j),.092,slate);
             post(p(v,l,1.29-.286*j),p(u,l,.412),.069,chrome)
          }
       })
    }
 }
 hollow()
}

export function roofs(stock,get){
 const blue=atelier(stock,'Sapphire · transit eye',[-157,94,-469],9);
 coping(blue,get('sapphire'));
 sapphire(blue,get('sapphire'));
 blue.finish();
 const east=atelier(stock,'Gables · sun fins',[-124,96,-473],9);
 coping(east,get('gables'));
 cradle(east,-126.11,100.51,-473.93,false);
 barrel(east,-126.11,100.51,-473.93,[-145.21,169.56,-499.4]);
 splayedFin(east,get('gables'));
 east.finish();
 const west=atelier(stock,'West · lamp bridge',[-201,31,-495],21);
 coping(west,get('junction'));
 wireStation(west,get('junction'),pitch);
 cradle(west,-199.464,54.716,-494.84,true);
 barrel(west,-199.464,54.716,-494.84,[-191.95,193.34,-501.4]);
 west.finish();
 wingSkin(stock,get,pitch);
}
