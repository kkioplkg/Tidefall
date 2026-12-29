// The setting-out floor is a shortcut. The east-bound rails point at the
// first upside-down hull on the lake. The ribs are also drawn on the board.
import {foundry} from './workshop.js';
import launch from '../assets/workshop/lofting.model.json';
import {datum as y,bevel} from './north-plan.js';
import {boat,walkway,crossing} from './lofting-plan.js';
import {opaque} from './north-visibility.js';
import {Press,lit,metal,light,oakFloor,concrete,grate,timber,ink,iron,tin,brass,copper,ivory,either} from './north-engine.js';
import {sign} from './north-type.js';
const {cos,sin,hypot,PI}=Math;
const deck=0x574241,ash=0xe5b476,cedar=0xb96238,oak=0x8c4d31,beam=0x3c3336,sea=0x1b4a55,
 chalk=0x9fece2,mustard=0xe59036,silver=0xb4ced8,ember=0xffba64;
const honey=lit(ember,1.409),white=lit(ivory,1.064),mist=lit(chalk,1.186);
const U=PI*.5;

function bay(h,q,{x,z,w,a},kit,site){
 const half=w*.5;
 h.place(x,0,z,a,()=>q.place(x,0,z,a,()=>{
   for(const d of either){
      const X=d*half;
      h.box(X,2.433,0,.415,4.965,.481,sea);
      h.box(X,.296,0,.722,.623,.682,iron,grate);
      h.box(X,.649,0,.754,.114,.694,brass);
      h.box(X,1.557,.241,.229,1.824,.106,oak,timber);
      h.lamp(X,1.589,.295,.054,1.481,.061,ember,1.366);
      h.box(X,2.638,0,.594,.378,.624,sea);
      q.box(X,2.447,.311,.609,.094,.069,brass);
      for(const side of either){
          q.box(X+side*.214,2.519,.287,.053,4.341,.073,copper);
          q.box(X+side*.249,.335,.347,.078,.353,.057,tin);
          for(let j=0;j<3;j++)q.box(X+side*.166,2.551+j*.092,.338,.056,.053,.053,brass)
      }
      const [px,pz]=site.at([x+cos(a)*X,z-sin(a)*X]);
      kit.solid(px,pz,.707,.708,.381,'Loft 32 · pier');
      kit.shadow(px,pz,1.714,1.531,0,.939);
      kit.pool(px,pz,ember,2.344,2.731,.724)
   }
   h.box(0,4.901,0,w+.532,.245,.52,sea);
   h.box(0,5.011,.292,w+.532,.063,.068,brass);
   // Nested ash ribs. Only the outer stave carries a light.
   const P=(t,r=0,depth=0)=>[(half+r)*cos(t),2.425+(1.981+r)*sin(t),depth];
   for(let i=0;i<26;i++){
      const lo=i*PI/26,hi=(i+1)*PI/26;
      h.beam(P(lo),P(hi),.233,.293,i%2?ash:cedar,timber);
      h.beam(P(lo,.217,.024),P(hi,.217,.024),.196,.18,oak,timber);
      h.trim(P(lo,.118,.135),P(hi,.118,.135),.067,honey,light);
      q.trim(P(lo,.186,-.166),P(hi,.186,-.166),.03,white,light);
      if(i%2||i===0){
         const [X,Y]=P(lo,.306);
         h.box(X,.5*(Y+4.819),0,.112,4.819-Y,.139,beam);
         q.trim(P(lo,-.136,.171),P(lo,.313,.171),.067,brass);
         q.trim(P(lo,.083,.171),P(lo,.083,.233),.083,silver)
      }
   }
   for(const k of either){
      const c=half*k;
      q.beam([c,3.946,.063],[c*.811,4.822,.063],.117,.126,copper)
   }
 }))
}
function marque(h,q,cut){
 const p=-cut*.5;
 h.place(p,0,p,PI*.25,()=>q.place(p,0,p,PI*.25,()=>{
     const W=cut*1.29;
     h.box(0,4.701,-.067,W+.235,.393,.455,sea);
     for(const d of either){
        h.box(d*1.339,4.921,.365,.182,.212,.991,sea);
        q.trim([d*1.255,4.214,.064],[d*1.339,4.834,.673],.093,brass)
     }
     sign(h,'loft32',0,4.881,.872,W,0,1.477,sea,brass);
     // A folded metal gull projects from the cut corner, visible down both streets.
     h.box(0,4.031,.246,3.432,.102,.51,sea);
     h.lamp(0,3.97,.481,3.057,.054,.056,ember,.984);
     for(const d of either){
        const a=[0,3.204,1.418],b=[d*.813,3.814,1.21],c=[d*1.656,3.559,.735],n=[0,3.286,.888],
              f=[d*.731,3.661,.59],u=[0,3.298,1.615];
        h.q(a,b,f,n,ash,metal);
        h.tri(b,c,f,cedar,metal);
        h.tri(a,b,u,brass,metal);
        h.trim(u,b,.055,white,light);h.trim(b,c,.048,honey,light);
        h.trim(f,n,.067,copper);
        h.trim([d*.963,4.063,.179],b,.067,brass);
        q.trim([d*1.231,4.023,.219],c,.028,tin)
     }
     h.trim([0,3.306,.797],[0,3.324,1.716],.144,brass);
     h.trim([0,3.324,1.716],[0,3.323,1.938],.075,honey,light)
 }))
}
// Store the unbent stock against the back mitre. The rack follows the
// five sides of the pocket, clear of the hull and the sliding measuring arm.
const offcuts=[[-15.624,-9.881],[-15.624,-10.942],[-13.932,-12.634],[-13.678,-12.634],[-13.678,-9.881]];
function ribStore(h,q){
 h.podium(offcuts,.044,.204,iron,oak,timber);
 h.rim(offcuts,.226,.112,.091,brass);
 for(const [x,z] of [offcuts[0],offcuts[3],offcuts[4]]){
    h.box(x,1.101,z,.131,2.061,.126,sea);
    h.box(x,2.125,z,.158,.079,.151,brass)
 }
 for(const y of [.61,1.437,1.947]){
    h.strip(offcuts[0],offcuts[4],y,.146,.125,sea);
    h.strip(offcuts[4],offcuts[3],y,.146,.12,sea);
    q.strip(offcuts[4],offcuts[3],y+.076,.028,.127,brass)
 }
 for(let i=0;i<7;i++){
    const x=-15.333+.22*i;
    for(let j=0;j<3;j++){
       const z=-10.188-j*(.238+.079*i);
       const t=2.19+.237*j+.127*i+.308*sin(i*1.753+j*1.433);
       const tone=[ash,cedar,oak,ash,deck][(i+j*3)%5];
       h.beam([x,.179,z],[x-.044,t,z-.091],.173,.156,tone,timber);
       if(!j)q.box(x-.04,t-.191,z+.002,.144,.082,.029,i%2?chalk:mustard)
    }
 }
 q.lamp(-13.618,1.481,-11.243,.015,.045,1.564,ember,.766)
}
function scrieve(h,q){
   // West wall. A full-size body plan of frames 1 to 9 is chalked on a grid.
   h.place(-15.619,0,-5.754,U,()=>q.place(-15.619,0,-5.754,U,()=>{
      h.box(0,2.496,.068,7.652,3.277,.158,sea);
      h.box(0,2.461,.114,7.132,2.929,.108,0x172d39);
      for(const s of either){
         h.box(s*3.677,2.498,.18,.181,3.319,.232,cedar,timber);
         h.box(0,2.517+s*1.557,.181,7.428,.169,.229,oak,timber);
         q.box(0,2.388+s*1.078,.175,6.84,.014,.021,ash)
      }
      for(let i=-11;i<=11;i++)q.box(i*.301,2.386,.177,.017,2.438,.015,i===0?brass:0x406069);
      for(let j=-3;j<=3;j++)q.box(0,2.386+j*.27,.181,6.915,.013,.014,j===0?brass:0x406069);
      const x0=-.844;
      for(let i=0;i<=8;i++){
         const s=.111*i;
         const bottom=.83+.324*s*s+.508*s**8+.087*s,top=2.251+.449*s*s+.369*s**6+.165*s;
         const span=1.596*(1-s*s)*(.998-.109*s+.091*s*s);
         const pos=t=>[x0+span*sin(t)*(1+.065*cos(t)),1.428+(bottom-.83)+(top-bottom)*(1-cos(t)),.224];
         for(let j=-9;j<9;j++)q.trim(pos(j*U/9),pos((j+1)*U/9),i===0?.031:.017,i===0?white:lit(chalk,.629),light)
      }
      // Pinned sample boards, one fresh green batten and an offcut.
      for(let i=0;i<3;i++){
         const u=1.937+i*.532;
         q.box(u,2.414,.251,.324,1.947-i*.216,.091,[oak,cedar,ash][i],timber);
         q.box(u,2.873,.31,.276,.301,.023,ivory);
         q.box(u,2.891,.337,.187,.025,.026,deck);
         q.box(u,2.812,.337,.114,.024,.026,beam)
      }
      h.box(0,4.392,.385,7.731,.177,.892,iron);h.lamp(0,4.301,.736,6.933,.056,.107,ivory,1.166);
      h.box(0,.817,.623,8.138,.208,1.42,cedar,timber);
      h.box(0,.336,.577,7.934,.711,1.101,iron,grate);
      for(let j=0;j<7;j++){
         const x=-3.346+j*1.11;
         q.box(x,.419,1.116,1.028,.478,.183,j%2?sea:0x45515b);
         q.box(x,.475,1.224,.352,.062,.08,brass)
      }
      q.box(-2.178,.947,.964,1.886,.025,.787,0xefdfb3,concrete);
      for(let i=0;i<3;i++)q.box(-2.577,.972,.772+i*.111,.878-i*.137,.015,.034,copper);
      // A half-sprung batten left in a jig and two partly unwound clamps.
      // The tipped-up end clears the paint jar and the edge of the sheet.
      const rib=t=>[-3.139+t*2.496,.998+.473*t**4,.996+.182*sin(4.631*t)];
      for(let j=0;j<17;j++){
         q.beam(rib(j/17),rib((j+1)/17),.033,.069,j%3?ash:cedar,timber)
      }
      for(let j=0;j<3;j++){
         const [u,v,n]=rib(.063+j*.204);
         q.cylinder(u,.995,n+(j%2?.083:-.076),.045,.18,brass,metal,8);
         q.box(u,v+.076,n,.092,.063,.302,sea);
         q.cylinder(u,v+.092,n-.1,.026,.127,tin,metal,7);
         q.box(u,v+.163,n-.1,.147,.019,.024,iron)
      }
      q.trim([-1.852,.989,1.273],[-1.229,.986,.947],.037,mustard);
      for(let i=0;i<5;i++){
         const x=[-.067,.215,.719,1.271,1.671][i];
         const m=[[tin,sea],[copper,cedar],[iron,mustard],[sea,ash],[tin,ivory]][i];
         const v=i===1?.937:i===2?.725:.587;
         q.cylinder(x,1.107,v,.14,.381,m[0],metal,12);
         q.cylinder(x,1.107,v,.151,.174,m[1],metal,12);
         q.cylinder(x,1.312,v,.154,.047,brass,metal,12)
      }
      for(const s of either){
         q.box(2.994,1.016,.941+s*.217,.883,.181,.117,oak,timber);
         q.box(2.572,1.029,.937+s*.215,.179,.222,.193,silver);
         q.box(2.574,1.143,.936+s*.214,.082,.031,.072,iron)
      }
   }))
}
function dryFloor(h,q,site){
 const loop=site.room.map(([x,z])=>[x-site.R,z-site.S]);
 h.shell(loop,-.028,.031,beam,timber);
 // Local UVs anchor raking light and the boat's contact shadow to the stock.
 for(const quad of [[0,3,2,1],[0,5,4,3]]){
    const corner=k=>[loop[k][0],.031,loop[k][1]];
    h.plane(...quad.map(corner),deck,oakFloor,
       quad.map(k=>[loop[k][0]-boat[0],loop[k][1]-boat[1]]))
 }
 h.rim(loop,.034,.024,.087,brass);
 const fair=site.path.map(([x,z])=>[x-site.R,z-site.S]);
 for(let j=1;j<fair.length;j++){
    const [ax,az]=fair[j-1],[bx,bz]=fair[j],dx=bx-ax,dz=bz-az,n=hypot(dx,dz);
    const pt=(d=0,u=0)=>[ax+(dx*d-dz*u)/n,az+(dz*d+dx*u)/n];
    const out=j>walkway.length;
    const top=out?.095:.053;
    for(const side of either){
       const k=.317*side;
       h.strip(pt(-.029,k),pt(n+.029,k),top,.029,.066,brass);
       if(n<.68){
          if(j%3===0)q.strip(pt(.144,k),pt(n-.104,k),top+.021,.018,.04,white,light);
       }else for(let i=.393;i<n-.071;i+=1.071)q.strip(pt(i-.171,k),pt(i+.059,k),top+.021,.018,.043,white,light)
    }
    // Small brass station ticks echo the scrieve board.
    if(j>=3&&j<=21&&j%2===1){
       const d=j===11?.411:.163;
       for(let side of either)q.strip(pt(.031,.373*side),pt(.031,(.373+d)*side),.049,.021,.043,j===11?white:ash,j===11?light:metal);
    }
 }
 const [cx,cz]=boat;
 const platform=bevel(cx,cz,11.847,4.834,.716,1);
 h.podium(platform,.036,.124,ink,0x47312a,grate);
 h.rim(platform,.162,.047,.091,brass);
 for(let j=-8;j<=8;j++){
    const x=cx+5.14*j*.111;
    q.box(x,.169,cz,.024,.024,4.677,copper);
    q.box(x,.177,cz+2.36,.056,.027,.114,j%4===0?honey:ash,j%4===0?light:metal)
 }
}
function steps(h,q,kit){
   for(let i=0;i<crossing.length-1;i++){
      const [ax,az]=crossing[i],[bx,bz]=crossing[i+1],dx=bx-ax,dz=bz-az,d=hypot(dx,dz);
      const a=Math.atan2(-dz,dx),x=(ax+bx)*.5,z=(az+bz)*.5;
      h.place(x,y,z,a,()=>q.place(x,y,z,a,()=>{
         const width=2.631+i*.133;
         h.box(0,.022,0,d-.07,.075,width,iron);
         for(let j=-2;j<=2;j++){
            const u=j*(d-.123)/5;
            h.box(u,.053,0,(d-.123)/5-.016,.053,width-.052,j%2?oak:0xa96540,timber);
            for(const s of either){
               q.cylinder(u,.082,s*(width*.5-.221),.034,.021,brass,metal,7)
            }
         }
         for(const s of either){
            h.box(0,.054,s*(width*.5-.031),d-.036,.061,.093,copper);
            q.lamp(-.018,.087,s*(width*.5-.036),d*.581,.02,.047,ember,.988)
         }
      }));
      kit.pool(x,z,ember,2.319,2.708,.583)
   }
}
function roof(h,q,cut){
   for(let j=0;j<11;j++){
      const v=-1.298-j*1.154;
      const right=Math.min(-.475,-cut-v-.218),left=Math.max(-15.367,-26.531-v);
      h.box((left+right)/2,4.899,v,right-left,.243,.157,oak,timber);
      q.box((left+right)/2,4.774,v,right-left+.012,.021,.193,brass)
   }
   for(let i=0;i<4;i++){
      const x=-2.209-i*3.637;
      h.box(x,4.763,-6.959,.191,.269,11.868,iron);
      if(i===0||i===3)continue;
      for(let s of [-12.595,-8.162,-3.65]){
          h.box(x,4.571,s,3.106,.131,.449,sea);
          h.lamp(x,4.49,s,2.809,.046,.18,ivory,1.383);
          q.box(x,4.53,s+.21,3.138,.089,.074,copper)
      }
   }
   for(let i=0;i<18;i++){
     const x=-.588-i*.714;
     h.box(x,2.972,-13.361,.653,3.879,.121,i%2?0x1d3039:0x21363e,grate);
     if(i%3===1){
         h.box(x,2.834,-13.263,.119,3.894,.087,brass);
         h.lamp(x,2.831,-13.185,.048,3.623,.051,ember,.898)
     }
   }
   for(let k=0;k<4;k++){
      const v=k*.29;
      const strip=s=>[s*4.97-7.235,3.568+.301*s*s+.236*s**4+v,-13.216-v*.105];
      for(let i=-8;i<8;i++)q.beam(strip(i/8),strip((i+1)/8),.174,.076,[ash,oak,cedar,ash][k],timber)
   }
}
export function loftingHall(kit,site){
 const {R,S,room,hull,doors,L,T,U,V}=site;
 const h=new Press(),q=new Press(),blind=opaque(kit.scene);
 const cut=R-room[2][0];
 for(const [a,b] of [[L,T],[T,U],[U,V]]){
    h.face(a,b,y-.094,y+5.048,0x282433,concrete);
    h.strip(a,b,y+.996,.215,.136,copper);
    blind(a,b,y+.052,y+4.992)
 }
 h.place(R,y,S,0,()=>q.place(R,y,S,0,()=>{
    dryFloor(h,q,site);
    roof(h,q,cut);
    scrieve(h,q);
    ribStore(h,q);
    for(const door of doors)bay(h,q,door,kit,site);
    marque(h,q,cut)
 }));
 steps(h,q,kit);
 const [x,z]=hull;
 kit.polygon(bevel(x,z,11.904,4.819,.619,1),.413,'Loft 32 · stocks');
 kit.solid(x,z-2.457,12.282,.799,.425,'Loft 32 · tool gap');
 kit.solid(R-15.071,S-5.751,1.624,8.219,.416,'Loft 32 · workbench');
 kit.polygon(offcuts.map(site.at),.403,'Loft 32 · stock rack');
 kit.shadow(x,z,7.632,3.663,0,.917);
 kit.shadow(R-15.099,S-5.681,1.893,5.477,0,.742);
 for(let j of [-2.873,-7.918,-11.773])kit.pool(R-8.06,S+j,ember,10.356,5.347,.88);
 kit.pool(R+.412,S-7.159,ivory,5.24,7.592,.58);
 kit.pool(R-9.284,S+.107,ember,8.612,4.481,.624);
 kit.add(h,'Loft 32 · wet dock');
 kit.add(q,'Loft 32 · scrieve board',95);
 const vessel=foundry(launch,{origin:[x,y+.152,z],name:'Gull · on the stocks',
    key:[-1.144,4.836,3.543],fill:[2.245,3.484,2.873],ambient:[.341,.353,.423],
    tungsten:[1.138,.733,.448],day:[.233,.656,.751],lampSize:3.74,strength:.975});
 kit.group.add(vessel.group);
 kit.api.lofting={site,vessel};
 kit.changes.push((t,p)=>{
    vessel.group.visible=Math.abs(p.x-x)<164&&Math.abs(p.z-z)<164;
    if(!vessel.group.visible)return;
    const phase=t*PI/6;
    const u=.71*(1-cos(phase))+3.01*sin(phase);
    vessel.links.Traverse.position.x=u;
    vessel.uniforms.fillPos.value.x=x+u;
 })
}
