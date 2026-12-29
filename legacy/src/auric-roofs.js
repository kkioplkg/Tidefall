import {S,tau,footprint,lerp,lamp,nudge,alloy,iron,bronze,brass,copper,slate,teak,indigo,enamel,night,stone,
  mint,gold,peach,sky,pearl,rose,lavender,ice,grate,metal,concrete,tile,timber,glass,glazing,light,leaf} from './auric-kit.js';

const {sin,cos,hypot,ceil}=Math;
const iris=0x535898,dusk=0x313452,porcelain=0xdce6d7;
const fern=[0x356859,0x239170,0x78b972,0x488753,0x89a73c];

// Rails follow the actual cut corners and return at the open-air landings.
// They belong to the setback below the next floor, not the window texture.
export function setback(h,d,poly,cx,cz,y,deep=false){
  const map=([x,z])=>[cx+(x-cx)*.985,cz+(z-cz)*.985];
  for(let i=0;i<poly.length;i++){
     const p=map(poly[i]),q=map(poly[(i+1)%poly.length]);
     const n=ceil(hypot(p[0]-q[0],p[1]-q[1])/1.963);
     h.strip(p,q,y+.152,.229,.184,indigo,metal);
     h.strip(p,q,y+.992,.079,.096,deep?brass:alloy);
     d.strip(p,q,y+.53,.04,.053,slate);
     if(deep)d.strip(p,q,y+.895,.024,.048,lamp(peach,.648),light);
     for(let j=0;j<n;j++){
        const [x,z]=lerp(p,q,j/n);
        d.box(x,y+.583,z,.082,.855,.081,bronze);
        if(j===0){
           h.box(x,y+.606,z,.171,.951,.167,iron);
           d.box(x,y+1.086,z,.156,.073,.153,lamp(deep?peach:mint,1.41),light)
        }
     }
  }
}
function rosette(d,x,y,z,r,seed){
  for(let i=0;i<13;i++){
     const a=i*2.413+seed,k=r*(i%3===1?.531:.88);
     const p=(u,f,v)=>[x+u*k*cos(a)+v*r*sin(a),y+f*r,z+u*k*sin(a)-v*r*cos(a)];
     const c=fern[(i+seed)%5];
     const A=p(0,0,0),B=p(.52,.467,-.154),C=p(1,.357+.481*sin(i*seed+.73)**2,0),D=p(.54,.511,.149);
     const m=p(.463,.61,0);
     d.q(A,B,C,m,c,leaf);d.q(A,m,C,D,c,leaf)
  }
}
function planter(h,d,x,y,z,w,seed){
  h.podium(footprint(x,z,w,1.01,.188),y,.536,bronze,iron);
  d.led(x,y+.362,z+.517,w-.364,.079,.06,peach,.749);
  for(let i=0;i<w-.2;i+=.698)rosette(d,x-w*.5+.387+i,y+.532,z,.46+.132*cos(i*seed),seed+Math.floor(i))
}
function terrace(h,d,g){
  // Two little tables on the sheltered, south-facing setback of the arrays.
  // Accessible through the rear sliding door. Local roof level is 19.448 m.
  const Y=19.481,X=-110.36,Z=-534.13;
  h.podium(footprint(X,Z,15.858,5.19,.46),Y,.121,bronze,teak,timber);
  for(let s of S)h.strip([X+s*7.5,Z-2.305],[X+s*7.5,Z+2.305],Y+.128,.017,.138,brass);
  const y=Y+.122;
  for(let j=-1;j<=1;j++){
    const x=X+j*5.956,z=Z-.724;
    h.box(x,y+1.366,z-.825,.183,2.737,.189,bronze);
    h.box(x,y+2.726,z,.223,.272,4.11,bronze);
    for(const s of S){
       h.trim([x,y+1.917,z-.825],[x,y+2.687,z-.825+s*1.014],.112,brass);
       d.led(x,y+2.577,z+s*.846,.099,.046,1.213,pearl,1.93)
    }
  }
  for(const s of S){
    h.box(X,y+2.707,Z-.72+s*1.897,12.564,.184,.144,brass);
    planter(h,d,X+s*4.388,y,Z+1.527,3.911,s+6);
    const x=X+2.728*s,z=Z-.181;
    h.box(x,y+.185,z,2.002,.28,.739,indigo);
    d.box(x,y+.362,z,2.084,.132,.766,teak,timber);
    d.box(x,y+.634,z-.341,2.071,.547,.093,teak,timber);
    h.cylinder(x,y+.521,z+.993,.512,.079,bronze,metal,12);
    h.cylinder(x,y+.245,z+.993,.096,.494,alloy,metal,8);
    d.cylinder(x-.134,y+.634,z+.973,.079,.163,porcelain,metal,9);
    d.box(x+.149,y+.583,z+.951,.282,.043,.228,enamel);
    // A roof light, with glass panes set in copper rebates.
    const [a,b]=[X+s*.11,X+s*5.96];
    g.plane([a,y+2.739,Z-2.649],[b,y+2.739,Z-2.649],[b,y+2.739,Z+1.188],[a,y+2.739,Z+1.188],sky,glass)
  }
  for(let k=-10;k<=10;k++)d.box(X+k*.58,y+2.812,Z-.716,.165,.104,3.967,k%3?slate:brass);
  h.box(X,y+1.334,-537.798,2.734,2.675,.481,iron);
  h.box(X,y+1.229,-537.492,2.219,2.381,.141,enamel,glazing);
  d.led(X,y+2.454,-537.387,2.372,.119,.148,pearl,1.492);
  for(let k of S)d.box(X+k*.152,y+1.137,-537.381,.071,.73,.051,copper);
  planter(h,d,-135.27,12.847,-532.626,6.813,18)
}
function orchard(h,d,X,Y,Z){
  h.cylinder(X,Y+.201,Z,2.372,.367,bronze,grate,16);
  h.ring(X,Y+.403,Z,2.323,.068,lamp(peach,1.589),light,16,5,'y');
  h.cylinder(X,Y+.343,Z,2.243,.142,0x4a2b24,concrete,16);
  for(let i=0;i<18;i++){
    const a=i*tau/18;
    rosette(d,X+1.71*cos(a),Y+.398,Z+1.71*sin(a),.612,i+5);
    if(i%3===0){
       d.cylinder(X+2.96*cos(a),Y+.593,Z+2.96*sin(a),.089,1.13,brass,metal,8);
       d.cylinder(X+2.96*cos(a),Y+1.223,Z+2.96*sin(a),.148,.316,lamp(peach,2.384),light,8)
    }
  }
  for(let i=0;i<16;i++){
    const a=i*tau/16,b=(i+.962)*tau/16;
    const point=(a,r)=>[X+r*cos(a),Z+r*sin(a)];
    const p=point(a,2.58),q=point(b,2.58);
    h.strip(p,q,Y+.293,.212,.43,iron);
    h.strip(p,q,Y+.413,.092,.467,teak,timber);
    d.strip(point(a,3.516),point(b,3.516),Y+.031,.05,.068,brass);
    if(i%2)d.strip(point(a,3.388),point(b,3.388),Y+.029,.046,.061,lamp(peach,.551),light);
  }
}
// The canopy grows on the same branch system as the trees at street level.
// The guests are background residents, in the same frame as the furniture.
export function rooftopLife(plant,api){
   plant(-134.36,33.162,-543.46,.641,65978,2);
   const X=-110.36,Z=-534.311,Y=19.603;
   for(let [name,style,x,y,z,yaw,chair] of [
     ['The east table',5,X+2.401,Y,Z,.19,.427],
     ['The second cup',2,X+3.074,Y,Z,-.29,.427],
     ['Across the avenue',3,X-.33,Y,Z+2.167,.64,0],
     ['Autumn reader',6,-133.854,32.750,-540.977,.201,.459]
   ])api.people.push({name,style,x,y,z,yaw,chair,rooftop:true})
}
// The six unequal faces inherit the hexagonal floor below. Triangular
// panes close each kite independently so no four-point glass is twisted.
function solarium(h,d,g,poly,X,Z,Y){
  orchard(h,d,X,Y,Z);
  const ring=(s,y,dx=0,dz=0)=>poly.map(([x,z])=>[X+(x-X)*s+dx,Y+y,Z+(z-Z)*s+dz]);
  const base=ring(.94,.061),eave=ring(.94,3.613),head=ring(.505,6.863,.354,-.297);
  const crown=[X+.627,Y+9.417,Z-.718];
  for(let i=0;i<6;i++){
     const j=(i+1)%6,p=base[i],q=base[j],a=eave[i],b=eave[j],u=head[i],v=head[j];
     h.trim(p,a,.224,bronze);h.trim(a,b,.19,brass);h.trim(p,q,.217,slate);
     g.q(p,q,b,a,sky,glass);
     const m=lerp(p,q,.5),n=lerp(a,b,.5),mid=lerp(u,v,.5);
     h.trim(m,n,.102,alloy);d.trim(lerp(p,a,.215),lerp(q,b,.215),.064,brass);
     h.trim(lerp(p,a,.921),lerp(q,b,.921),.061,lamp(peach,1.342),light);
     const l=lerp(n,mid,.5);
     const peak=[X+(l[0]-X)*1.214,l[1]+.197,Z+(l[2]-Z)*1.214];
     const roof=[a,b,v,u];
     for(let t=0;t<4;t++){
       g.tri(peak,roof[t],roof[(t+1)%4],t===1?ice:mint,glass);
       h.trim(peak,roof[t],.117,t===0||t===2?brass:alloy);
     }
     h.trim(a,u,.197,bronze);h.trim(u,v,.138,brass);h.trim(u,crown,.142,bronze);
     g.tri(u,v,crown,ice,glass);
     d.trim(peak,n,.078,lamp(ice,.954),light);
     d.trim(mid,crown,.056,lamp(ice,.957),light);
     const [x,y,z]=lerp(mid,n,.489);
     d.cylinder(x,y-.581,z,.196,.309,lamp(pearl,2.014),light,7);
     d.trim([x,y-.431,z],peak,.044,brass);
  }
  h.cylinder(crown[0],crown[1]+.482,crown[2],.093,1.261,brass,metal,8);
  h.sphere(crown[0],crown[1]+1.111,crown[2],.173,lamp(peach,2.378),light,9);
  h.ring(X,Y+.108,Z,3.714,.148,stone,metal,16,5,'y')
}
// A three-vane optical receiver. The flanges, recessed ribbed insets,
// split pivots and access rails remain independent solids in silhouette.
function heliograph(h,d,g,X,Z,Y){
  const silverBlue=0x6486c9;
  h.cylinder(X,Y+.442,Z,4.58,.884,indigo,grate,20);
  h.cylinder(X,Y+.946,Z,4.67,.274,bronze,metal,20);
  h.ring(X,Y+.767,Z,4.612,.074,lamp(lavender,1.194),light,20,5,'y');
  for(let i=-1;i<=1;i++){
    const x=X+i*3.927,y=Y+(i?.63:1.03),z=Z+i*.688;
    const size=[10.653,17.196,14.155][i+1];
    const side=i<0?-1:1;
    h.podium(footprint(x,z,2.676,5.69,.567),Y+.038,1.724,iron,dusk,grate);
    h.cylinder(x,y+1.151,z,1.035,3.618,alloy,metal,12,'z');
    for(let s of S){
      h.disk(x,y+1.151,z+s*1.861,.731,.173,brass,metal,12);
      h.disk(x,y+1.151,z+s*1.965,.553,.093,iris,glazing,12);
      d.ring(x,y+1.151,z+s*2.021,.347,.064,lamp(ice,1.57),light,14,4)
    }
    const P=(u,t,v)=>[x+u+side*t*1.223,y+1.128+t*size,z+v+t*1.463];
    const root=P(0,0,0),spire=P(0,1,0),a=P(-1.647,.539,0),b=P(1.564,.405,0);
    const ridge=P(.024,.539,1.784),back=P(.024,.539,-1.572);
    const hoop=[a,ridge,b,back];
    for(let j=0;j<4;j++){
       const p=hoop[j],q=hoop[(j+1)%4];
       h.tri(root,p,q,j%2?dusk:iris,glazing);
       h.tri(p,spire,q,j%2?iris:silverBlue,glazing);
       h.trim(root,p,.139,slate);h.trim(p,q,.178,brass);
       h.trim(p,spire,.152,alloy);
       if(!(j%2)){
         const sign=j===0?-1:1;
         d.trim(nudge(p,sign*.056,0,.022),nudge(spire,sign*.056,0,.022),.096,lamp(ice,1.425),light);
         d.trim(nudge(p,sign*.068,0,.018),nudge(root,sign*.068,0,.018),.083,lamp(lavender,1.21),light);
       }
       for(let k=1;k<=6;k++){
         const f=k/7;
         d.trim(lerp(p,root,f),lerp(q,root,f),.063,bronze);
         d.trim(lerp(p,spire,f),lerp(q,spire,f),.049,k%3?alloy:brass)
       }
    }
    for(const [side,point] of [[1,ridge],[-1,back]]){
       const shift=a=>nudge(a,0,0,side*.091);
       d.trim(shift(point),shift(spire),.094,lamp(ice,1.491),light);
       d.trim(shift(point),shift(root),.087,lamp(lavender,1.114),light);
       const mid=shift(point);
       for(const p of [a,b])d.trim(mid,nudge(p,0,0,side*.088),.051,lamp(peach,1.198),light);
       d.disk(...mid,.276,.23,brass,metal,10);
       d.disk(...nudge(mid,0,0,side*.14),.143,.072,lamp(pearl,1.837),light,10)
    }
    for(const s of S){
       h.trim(P(0,.183,s*3.271),P(0,.61,s*1.291),.156,bronze);
       h.trim(P(0,.01,s*1.716),P(0,.183,s*3.271),.195,bronze);
       h.trim(P(0,.182,s*3.282),P(0,.52,s*1.679),.079,lamp(i===0?peach:sky,.99),light)
    }
    h.sphere(...spire,.132,lamp(rose,1.98),light,6);
    for(const s of S)for(let j=0;j<6;j++){
       d.box(x+.862*s,Y+.144,z+(j-2.5)*.783,.75,.136,.488,alloy,grate)
    }
  }
}
// Projected bays below the northern conservatory. Their sills use the
// same outward normal as each facet of the inherited hexagonal footprint.
// Keep the first and last metre of each face free for the vertical fins.
function lanternBay(h,d,g,p,q,base,N,reading){
 const [x,z]=lerp(p,q,.51);
 const angle=Math.atan2(p[1]-q[1],q[0]-p[0]);
 const w=Math.min(8.136,hypot(p[0]-q[0],p[1]-q[1])-1.825),r=w*.5;
 const H=3.317*N-.24,D=reading?2.226:1.873;
 const bloom=reading?peach:pearl;
 const walnut=0x7c4732,blue=0x284562,saffron=0xbd762f,merlot=0x853038;
 const corner=[[r,.1],[r,D-.406],[r-.418,D],[-r+.418,D],[-r,D-.406],[-r,.1]];
 const at=(part,run)=>part.place(x,base,z,angle,()=>run(part));
 at(h,b=>{
   b.podium(corner,-.209,.233,bronze,teak,timber);
   b.podium(corner,H,.171,slate,iron);
   b.box(0,H*.5,.284,w,H,.479,reading?walnut:indigo,reading?timber:metal);
   for(let j=0;j<5;j++){
      const a=corner[j],c=corner[j+1];
      b.box(a[0],H*.5,a[1],.118,H,.125,bronze);
      b.strip(a,c,H-.087,.177,.139,brass);
      b.strip(a,c,.161,.159,.122,brass)
   }
   b.led(0,H-.216,D-.196,w-.958,.051,.096,bloom,1.36);
   for(let s of S){
      const u=(r-.283)*s;
      b.trim([u,-.21,D-.338],[u,-1.302,-.183],.151,bronze);
      b.trim([u,-.213,D-.986],[u,-.718,.13],.086,brass);
      b.box(s*(r-.224),H*.5,.481,.216,H,.643,bronze);
      b.led(s*(r-.225),H*.52,.823,.055,H-.516,.051,bloom,1.176)
   }
 });
 at(g,b=>{
   for(let j=0;j<5;j++){
      const [a,c]=corner[j],[u,v]=corner[j+1];
      b.plane([a,.218,c],[u,.218,v],[u,H-.16,v],[a,H-.16,c],ice,glass)
   }
 });
 at(d,b=>{
   const n=reading?3:4;
   for(let j=1;j<n;j++)b.box((w-.81)*(j/n-.5),H*.5,D,.057,H,.079,alloy);
   for(let k=0;k<2;k++)b.box(0,H+.12,.519+.317*k,w-.847,.082,.182,alloy,grate);
   if(reading){
      // Open bookshelves, an empty window seat, two side lamps and
      // a small stack of differently bound books on the outer end.
      for(let s of S){
         const u=s*(r-.94);
         b.box(u,H*.5,.719,1.116,H-.052,.373,bronze,timber);
         for(let j=0;j<4;j++){
            const y=.496+j*.577;
            b.box(u,y,.957,1.198,.072,.423,teak,timber);
            for(let i=0;i<5;i++){
               const h=.291+.126*sin(i*3+j+u)**2;
               b.box(u+(i-2)*.19,y+.042+h*.5,.992,.164,h,.257,[merlot,saffron,blue,teak,enamel][(i+3*j)%5],metal)
            }
         }
         b.box(u,H-.383,1.086,.887,.043,.071,lamp(peach,1.349),light);
      }
      b.box(0,.279,1.486,w-2.882,.499,.746,walnut,timber);
      b.box(0,.574,1.479,w-2.884,.107,.821,blue);
      const cushion=(w-3.049)/3;
      for(let j=-1;j<=1;j++)b.box(j*(cushion+.052),.925,1.146,cushion,.54,.173,j===0?saffron:merlot);
      for(let i=0;i<3;i++)b.box((w-3.941)*.5,.68+i*.074,1.625,.47,.069,.313,[teak,enamel,merlot][i]);
      for(let s of S){
         const u=(r-1.639)*s;
         b.cylinder(u,H-.524,1.534,.034,.93,bronze,metal,7);
         b.cylinder(u,H-1.157,1.534,.203,.371,lamp(peach,1.799),light,9);
         b.cylinder(u,H-1.359,1.534,.218,.058,brass,metal,9)
      }
      b.box(0,H-.993,.566,w-4.147,1.162,.095,brass);
      b.box(0,H-.993,.639,w-4.246,1.057,.089,indigo);
      b.disk(0,H-1.16,.711,.324,.059,lamp(peach,1.38),light,19);
      for(let j=0;j<3;j++)b.box(.06,H-1.167-.108*j,.756+j*.013,w-4.46,.046+.027*j,.065,j===2?blue:indigo)
   }else{
      b.box(0,.257,1.076,w-1.133,.496,.717,bronze);
      b.box(0,.498,1.079,w-1.049,.078,.809,brass);
      for(let j=-2;j<=2;j++)rosette(b,j*(w-2.411)*.25,.571,1.101,.554+.206*sin(j+.4)**2,j+19);
      for(let j=-1;j<=1;j++){
         b.box(j*1.836,H*.617,.621,.16,H*.744,.166,bronze);
         b.led(j*1.836,H*.617,.735,.049,H*.614,.078,peach,.862)
      }
   }
 })
}

export function conservatoryWalls(h,d,g,loop,x,z,step,y,floors){
  for(const [a,b]of [[0,1],[5,0],[1,2],[4,5]]){
    const p=loop[a],q=loop[b];
    const place=(t,l)=>{const [u,v]=lerp(p,q,t);return [u+(u-x)*l,v+(v-z)*l]};
    h.strip(place(0,.036),place(1,.036),y+floors*3.317-.588,.206,.171,bronze);
    if(a===1||a===4){
       for(let j=0;j<2;j++){
          const [u,v]=place(.087+.776*j,.037);
          d.box(u,y+floors*1.658,v,.188,3.317*floors-.991,.198,brass);
       }
    }
  }
  if(step===1){
     lanternBay(h,d,g,loop[0],loop[1],y+3.317,1,true);
     lanternBay(h,d,g,loop[1],loop[2],y+6.634,1,false)
  }else{
     lanternBay(h,d,g,loop[5],loop[0],y+3.317,1,true);
     lanternBay(h,d,g,loop[0],loop[1],y+3.317,1,false)
  }
}

export function civicRoofs({h,d,g,poly,X,Z,Y,key}){
 if(key===3)solarium(h,d,g,poly,X,Z,Y);
 if(key===1){heliograph(h,d,g,X,Z,Y);terrace(h,d,g)}
}
