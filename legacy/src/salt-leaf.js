// Rear bakehouse and cooling benches of Salt Leaf.
// The street edge is the player's stopping line. All the food, carts,
// rotating shelves and working clearance fit behind real shop glass.
import {Press,light,lit,metal,concrete,grate,clear,timber,iron,ink,slate,brass,copper,ivory,either} from './north-engine.js';
import {datum} from './north-plan.js';
import {sign} from './north-type.js';
import {bakeryPlan,ovenPhase,spindle,centerY,radius,arms} from './salt-leaf-plan.js';

const {PI,min,max,cos,sin,hypot}=Math;
const shell=0x4a302e,indigo=0x202537,cocoa=0x6d4030,cinder=0x321f29,amber=0xffab58,oil=0x153942,
      verdigris=0x246460,sun=0xffdf9c,cane=0xd89558,cream=0xf7ddac,red=0xb74737;
const toe=.464,soffit=3.594;
const bread=[0xca6b34,0xe19d55,0xf3b463,0xb46536,0xdf8644];

// A scored crust with a rounded dome, a darker sole and a split lip.
// The bottom is flat. Every loaf rests on a tray.
function loaf(d,x,y,z,rx,rz,h,i){
 const n=10,c=bread[i%bread.length];
 const pos=(j,r,H)=>{
    const a=j*2*PI/n;
    return [x+rx*r*cos(a),y+h*H,z+rz*r*sin(a)]
 };
 const rings=[[.84,0],[1,.38],[.86,.78],[.48,.964]];
 for(let j=0;j<n;j++){
    for(let k=1;k<rings.length;k++){
       const v=rings[k-1],u=rings[k];
       d.q(pos(j,...v),pos(j+1,...v),pos(j+1,...u),pos(j,...u),k===1?0x9d542d:c,timber)
    }
    d.tri(pos(j,...rings[3]),pos(j+1,...rings[3]),[x,y+h,z],c,timber)
 }
 for(let j=-1;j<=1;j++){
    const u=x+j*.445*rx,yy=y+(j?.932:1.004)*h;
    d.trim([u-.12*rx,yy-.104*h,z+.36*rz],[u+.131*rx,yy+.014*h,z-.217*rz],.012,cream,timber)
 }
}
function loading(d,x,y,z,w,kind,j){
 const rack=kind==='bin';
 d.box(x,y,z,w,.047,.626,rack?cane:slate,rack?timber:metal);
 d.box(x,y+.044,z+.297,w,.072,.029,rack?0xaf6f41:copper,metal);
 d.box(x,y+.085,z+.288,w,.012,.043,brass);
 for(const k of either)d.box(x+k*(w*.5-.016),y+.074,z,.028,.133,.59,rack?cane:copper);
 if(kind==='vacant')return;
 if(rack){
    d.box(x,y+.106,z-.295,w,.181,.032,cane,timber);
    d.box(x,y+.14,z+.287,w,.054,.03,cane,timber);
    for(let i=-1;i<=1;i++){
       const xx=x+i*w*.291;
       loaf(d,xx,y+.025,z,w*.133,.216,.237,i+j+6)
    }
 }else{
    const count=w<.71?1:3;
    for(let i=0;i<count;i++){
       const zz=z+.096*(1-count+i*2);
       loaf(d,x,y+.025,zz,min(w*.387,.484),count===1?.16:.083,.143,j+i+5)
    }
 }
}
function rack(s,d,x,w,kind,empty){
 const W=min(w*.431,1.492);
 for(let k of either){
    const u=x+k*W;
    for(const t of either){
       s.box(u,1.649,-.875+t*.372,.072,2.083,.078,shell);
       d.box(u,1.65,-.865+t*.372,.027,1.987,.089,cane)
    }
    d.disk(u,.663,-.56,.118,.073,ink,metal,12);
    d.disk(u,.663,-.516,.049,.021,brass,metal,8)
 }
 s.box(x,1.597,-1.641,W*1.977,2.019,.235,cocoa,timber);
 s.panel(x,1.56,-1.498,W*1.854,1.842,1,lit(amber,.203),light);
 for(let j=0;j<5;j++){
    const y=.817+.411*j;
    s.box(x,y-.052,-.834,W*2.053,.048,.923,indigo);
    d.lamp(x,y-.048,-.391,W*1.941,.022,.097,j%2?amber:sun,.419);
    for(let k of either){
       const skip=(j===empty&&k<0)||(empty===1&&j===3);
       const u=x+k*W*.507;
       loading(d,u,y,-.831,W*.911,skip?'vacant':kind,j+(k>0?1:0))
    }
 }
 for(let k=-1;k<=1;k++){
    d.box(x+k*W*.581,2.851,-.756,.436,.284,.314,k===0?cane:cream,concrete);
    d.box(x+k*W*.581,2.826,-.591,.443,.062,.018,k===0?red:oil)
 }
}
function ovens(s,d,x,w){
 const W=min(w-.475,3.73),width=W-1.027;
 s.box(x,1.877,-1.572,W,2.82,1.123,oil);
 for(let i=0;i<3;i++){
    const y=1.038+i*.738,t=x-.188;
    s.box(x,y,-.953,W-.107,.707,.212,copper);
    s.box(t,y,-.826,W-.65,.571,.142,indigo);
    s.panel(t,y,-.746,width,.392,1,lit(i===2?red:amber,i===2?.084:.351),light);
    // Return the inside of the hot box up to its lip; keep the loaves
    // behind it. One pan is on its runners, the top one is still empty.
    for(const k of either){
       s.box(t+k*(width*.5+.047),y,-.622,.087,.535,.288,oil);
       s.box(t,y+k*.233,-.617,width+.164,.069,.287,k<0?cocoa:copper);
       d.trim([t+k*width*.442,y+.253,-.489],[t+k*width*.442,y+.264,-.337],.042,brass)
    }
    d.box(t,y+.259,-.33,width-.133,.043,.061,brass);
    const z=i===1?-.436:-.554;
    s.box(t,y-.174,z,width-.03,.05,.361,iron);
    s.box(t,y-.157,z+.178,width-.039,.084,.036,copper);
    d.lamp(t,y+.181,-.614,width-.13,.022,.048,i===2?red:amber,.491);
    if(i!==2){
       for(let j=-1;j<=1;j++){
          const u=t+j*width*.298;
          d.box(u,y-.144,z,width*.266,.011,.274,0x522e2a,timber);
          loaf(d,u,y-.137,z,width*(i?.112:.091),.138,.163+(1-i)*.045,1+((j+1)%2))
       }
    }
    d.disk(x+W*.5-.252,y+.068,-.694,.133,.328,ink,metal,14);
    d.disk(x+W*.5-.252,y+.068,-.513,.115,.038,cream,concrete,14);
    d.trim([x+W*.5-.253,y+.055,-.491],[x+W*.5-.196-i*.061,y+.121,-.491],.013,cinder);
    d.lamp(x+W*.5-.252,y-.171,-.714,.096,.027,.283,i?amber:0x7befce,1.13)
 }
 for(let i=-4;i<=4;i++)d.box(x+i*.246,2.99,-.841,.149,.313,.401,indigo,grate)
}
// Bake small pools of lamplight onto the wood and the loaves, with a
// darker line where a shelf or pan touches its support.
function coals(form,start=0,kind=0){
 for(let i=start,j=start*4/3;i<form.v.length;i+=3,j+=4){
    if(form.attr[j+3]===light)continue;
    const x=form.v[i],y=form.v[i+1],z=form.v[i+2];
    const lamp=kind?1:.37+1.72/(1.23+1.637*(3.13-y)**2+.413*(z+.74)**2);
    const warm=kind?1.87:1.33/(1+max(0,-z-1.4)**2*3);
    const k=lamp+warm*(.862+.143*cos(x*1.46));
    form.attr[j]*=1.373*k;form.attr[j+1]*=1.079*k;form.attr[j+2]*=.804*k
 }
}
// The carpenter has left an open formula book, one pressed grain stem,
// a scale and a pair of floured paddles. No printed faces.
function book(d,u,y,z,k){
 d.place(u,y,z,k,()=>{
   d.box(0,.015,0,.643,.036,.426,red,timber);
   for(const side of either){
      const a=side*.291;
      d.box(.151*side,.036,0,.274,.046,.384,cane,concrete);
      const lift=(x,z,offset=0)=>[x,.055+Math.abs(x)*.175+offset,z];
      d.plane(lift(0,.187),lift(a,.187),lift(a,-.187),lift(0,-.187),cream,concrete);
      for(let j=0;j<9;j++){
        if(j===4)continue;
        const len=.61+.205*Math.sin(2.3*j);
        const Z=-.146+j*.037;
        d.trim(lift(a*.117,Z,.002),lift(a*(.13+len),Z,.002),.004,j===0?red:cocoa,concrete)
      }
   }
   d.trim([.005,.06,-.124],[.061,.073,.263],.013,red)
 })
}
function workbench(s,d,x,w){
 const width=min(3.81,w-.316);
 s.box(x,.89,-.978,width,.827,1.101,oil,timber);
 s.box(x,1.324,-.933,width+.11,.108,1.278,cane,timber);
 d.box(x,1.274,-.293,width-.061,.029,.033,copper);
 d.box(x-.271,1.388,-.751,1.128,.02,.674,cream,concrete);
 // The pin lies across the back of the floured board.
 d.cylinder(x-.228,1.468,-.978,.072,.586,0xb86639,timber,14,'x');
 for(const k of either)d.cylinder(x-.228+k*.346,1.465,-.979,.029,.143,cocoa,timber,10,'x');
 for(let i=0;i<3;i++)d.sphere(x-.623+i*.259,1.438,-.619,.113,0xedc692,concrete,9,.64,.775);
 for(let j=0;j<23;j++){
    const u=x-.23+.503*sin(j*2.413);
    d.cylinder(u,1.398,-.758+.254*cos(j*1.751),.007+.018*(1+sin(j)),.0026,ivory,concrete,6)
 }
 book(d,x+.858,1.381,-.591,.254);
 // Shelves over the bench. A row of worn recipe volumes and a gap.
 s.box(x,2.423,-1.918,width*.892,.079,.598,cane,timber);
 d.lamp(x,2.367,-1.692,width*.774,.021,.046,amber,1.051);
 const colors=[0x35656a,cream,0x922b34,0x417977,cane,0x295153];
 for(let i=0;i<16;i++){
    if(i===9||i===10)continue;
    const H=.297+.104*(1+cos(i*2.3)),u=x+(i-5)*.118;
    d.box(u,2.466+H*.5,-1.87,.106,H,.35,colors[i%6],timber);
    d.box(u,2.412+H,-1.692,.095,.014,.013,cane);
    d.box(u,2.539,-1.689,.057,.052,.012,cream,concrete)
 }
 for(const i of [0,1]){
    const u=x-1.417+i*.434;
    const H=2.867-i*.171;
    d.box(u,H-.406,-1.693,.048,.912,.069,cane,timber);
    d.box(u,H-.721,-1.633,.277,.343,.056,i?cane:cocoa,timber);
    d.disk(u,H,-1.688,.057,.051,brass,metal,9);
    d.trim([u-.134,H-.556,-1.637],[u,H-.456,-1.637],.039,cane);
    d.trim([u+.134,H-.556,-1.637],[u,H-.456,-1.637],.039,cane)
 }
 const k=x-1.279;
 s.box(k,1.446,-.761,.46,.128,.412,copper);
 d.cylinder(k,1.548,-.761,.072,.155,iron);
 d.cylinder(k,1.637,-.761,.298,.032,cane,metal,16);
 d.disk(k,1.554,-.538,.145,.086,oil,metal,18);
 d.disk(k,1.554,-.489,.113,.024,ivory,concrete,16);
 d.trim([k,1.54,-.461],[k-.05,1.621,-.46],.01,red);
 loaf(d,k,1.657,-.761,.17,.158,.147,1);
 for(let i=0;i<3;i++){
   const u=x+1.417-.317*i,z=i===0?-.667:-1.221,y=1.544+.044*(i===0);
   d.cylinder(u,y,z,.13,(y-1.375)*2,i===2?cream:i===1?red:verdigris,concrete,12);
   d.cylinder(u,2*y-1.367,z,.137,.026,copper,metal,12);
   d.box(u,y,z+.124,.115,.062,.021,cream)
 }
 for(const i of either){
   const u=x+i*1.027;
   d.cylinder(u,2.974,-.671,.011,.497,brass,metal,7);
   d.turn(u,2.716,-.671,[[.057,.133],[.117,.127],[.146,.034],[.304,-.079],[.312,-.119],[.287,-.137]],i<0?oil:red,metal,16,'y');
   d.cylinder(u,2.581,-.671,.28,.02,lit(sun,.847),light,16);
   d.sphere(u,2.549,-.671,.082,lit(ivory,1.73),light,9)
 }
}
function carrierRig(kit,discs,baskets,X,Z){
 // Treat the rotor and suspended trays as one draw. Each frame is
 // derived from rest, even after a pause or a distant camera cut.
 const slices=[],end=discs.v.length;
 for(const tray of baskets){
   const off=discs.v.length/3;
   slices.push([discs.v.length,discs.v.length+tray.v.length]);
   for(const field of ['v','uv','attr'])discs[field].push(...tray[field]);
   for(const v of tray.f)discs.f.push(off+v)
 }
 coals(discs,0,1);
 const mesh=kit.add(discs,'Salt Leaf · rack oven',Infinity,false,{moving:true});
 mesh.rotation.y=PI;
 mesh.position.set(X,datum+centerY,Z);
 mesh.geometry.boundingSphere.center.set(0,0,0);mesh.geometry.boundingSphere.radius=1.484;
 const pos=mesh.geometry.getAttribute('position'),v=pos.array,rest=new Float32Array(v);
 let old=Infinity;
 return a=>{
    if(a===null){mesh.visible=false;return}
    mesh.visible=true;
    if(old===a)return;
    old=a;
    const c=cos(a),s=sin(a);
    for(let i=0;i<end;i+=3){
       v[i]=rest[i]*c-rest[i+1]*s;
       v[i+1]=rest[i+1]*c+rest[i]*s
    }
    for(let j=0;j<arms;j++){
      const [u,w]=spindle(a,j),[low,high]=slices[j];
      for(let i=low;i<high;i+=3){v[i]=rest[i]+u;v[i+1]=rest[i+1]+w}
    }
    pos.needsUpdate=true
 }
}
// The rotor turns on a horizontal shaft. The baskets are hung from
// its pegs and stay level while the carrier is indexed.
function carousel({kit,b},plan,s,q,d,x){
 const C=centerY;
 const hot=0xff9745;
 const trayZ=-.991;
 const ironwheel=new Press();
 const rotors=[-.352,.356];
 s.box(x,C,-1.856,2.974,2.957,.402,shell);
 s.disk(x,C,-1.576,1.343,.139,cocoa,metal,32);
 s.disk(x,C,-1.482,1.251,.072,lit(amber,.481),light,36);
 s.band(x,C,-1.446,1.123,1.167,.161,copper,metal,32);
 for(let j=0;j<9;j++)s.box(x,C+(j-4)*.223,-1.443,2.082-Math.abs(4-j)*.125,.025,.062,cinder);
 q.disk(x,C,-.905,.129,1.14,brass,metal,14);
 for(const z of rotors){
   ironwheel.band(0,0,z,radius-.032,radius+.045,.057,brass,metal,36);
   ironwheel.band(0,0,z,.112,.205,.062,copper,metal,18);
   ironwheel.band(0,0,z,.307,.354,.049,brass,metal,30)
 }
 const trays=[];
 for(let j=0;j<arms;j++){
   const [u,v]=spindle(0,j);
   for(const z of rotors)ironwheel.segment([u*.151,v*.151],[u,v],z,.112,.064,cocoa,metal,.056);
   ironwheel.disk(u,v,0,.043,.783,brass,metal,10);
   const tray=new Press();
   for(const k of either){
      const u=k*.323;
      for(const e of either)tray.trim([0,0,u],[e*.282,-.267,u],.023,copper);
      tray.disk(0,0,u,.062,.029,brass,metal,10)
   }
   loading(tray,0,-.247,0,.644,j===4?'vacant':'tray',j);
   trays.push(tray)
 }
 const [X,Z]=plan.pt(x,trayZ),rotate=carrierRig(kit,ironwheel,trays,X,Z);
 // Glass side uprights and a lamp clipped to the housing. The lights
 // above the back plate stay put; only the axle is in motion.
 for(const k of either){
   q.box(x+k*1.361,1.967,-.875,.118,2.887,1.379,verdigris);
   d.lamp(x+k*1.361,1.966,-.176,.022,2.557,.028,amber,.865);
   d.trim([x+k*1.317,1.11,-.314],[x,C,-.313],.075,copper)
 }
 d.disk(x,C,-.296,.181,.147,brass,metal,20);
 d.disk(x,C,-.209,.114,.064,ink,metal,16);
 return (t,p,camera)=>{
   const near=p.z<b.t+.3&&hypot(p.x-X,p.z-Z,p.y-(datum+C))*(camera.userData.lodScale||1)<48;
   rotate(near?ovenPhase(t):null)

 }
}
// The folded cooling roof is made from three separate sheets. Deep
// ends, triangular cantilevers and the exposed drain pick up grazing light.
function brise(h,q,d,plan){
 const {w,blades}=plan;
 for(const [i,{left:l,right:r,top:y,span:v}] of blades.entries()){
    const t=.44+.031*i,L=r-l,x=(l+r)*.5;
    const outline=[[l,-.108],[r,-.108],[r,v-t],[r-t,v],[l+t,v],[l,v-t]];
    h.podium(outline,y-.182,.385,oil,copper,metal,indigo);
    h.rim(outline,y+.197,.074,.069,cane);
    h.rim(outline,y-.182,.045,.063,brass);
    h.box(x,y+.186,v*.49,L-1.16,.128,v*.63,shell,grate);
    const teeth=Math.ceil((L-.9)/.45);
    for(let k=0;k<teeth;k++){
       const U=l+.495+(k+.5)*(L-.99)/teeth;
       q.box(U,y+.268,v*.51,.041,.044,v*.678,copper);
       q.box(U,y-.011,v-.013,.029,.245,.066,brass);
       q.box(U,y-.226,v*.54,.21,.146,v*.788,(k+i)%4===0?copper:cocoa,timber)
    }
    for(const side of either){
       const sx=x+side*(L/2-.82);
       h.box(sx,y+.342,.214,.244,.882,.367,oil);
       h.trim([sx,y+.713,.252],[sx,y+.121,v-.221],.086,copper);
       q.trim([sx+.077,y+.722,.25],[sx+.077,y+.123,v-.211],.036,cane);
       q.disk(sx,y+.732,.424,.074,.085,brass,metal,8);
       q.box(sx,y-.117,v*.507,.171,.338,v*.964,indigo);
       d.box(sx,y-.267,v*.467,.202,.047,v*.804,brass)
    }
    h.lamp(x,y+.041,v+.031,L-2*t-.127,.065,.049,sun,.83);
    h.lamp(x,y-.247,v-.016,L-2*t-.175,.064,.147,amber,.834);
    for(const k of either){
      const end=k<0?l:r;
      h.lamp(end+k*.02,y+.027,v*.385,.048,.088,v*.554,amber,.989);
      const px=end-k*.051;
      q.box(px,y+.241,v*.481,.133,.102,v-.687,copper)
    }
    for(let j=1;j<=3;j++)q.lamp(x+(j-2)*L*.263,y-.329,v*.493,.296,.069,.57,cream,.815)
 }
 // A tapered copper chimney. The high return is the silhouette facing the
 // greenhouse; its low amber openings are visible at the opposite corner.
 const outer=-w+.271,inner=outer+3.741;
 const hood=[[outer,.066],[inner,.066],[inner,1.096],[inner-.474,1.561],[outer-.134,1.561],[outer-.587,1.044]];
 h.podium(hood,4.68,4.04,cinder,brass);
 h.box(outer+1.598,6.688,1.583,3.217,3.781,.087,cocoa,grate);
 for(let j=0;j<10;j++){
    const y=5.001+.358*j;
    const depth=1.71+.029*j;
    const lip=[[outer-.04,.261],[inner+.033,.261],[inner+.033,depth-.442],[inner-.374,depth],[outer-.18,depth],[outer-.694,depth-.507],[outer-.694,.521]];
    h.podium(lip,y,.101,0x9b4f30,0x5f3025,metal,shell);
    h.lamp(outer+1.586,y-.052,1.654,3.098,.079,.055,j%3?amber:ivory,.526);
    h.lamp(outer-.593,y-.071,.794,.08,.116,.759,amber,.609)
 }
 h.rim(hood,8.709,.16,.093,brass);
 for(const k of either)q.box(outer+1.581+k*1.325,6.74,2.019,.087,3.864,.101,0x9f653d);
 // The bakery's own stamp seen edge-on further down the street.
 const badge=(u,y,z,angle,r,active=true)=>{
    h.place(u,y,z,angle,()=>{
      h.disk(0,0,-.06,r,.188,oil,metal,20);
      h.band(0,0,.034,.931*r,r,.145,cane,metal,20);
      h.band(0,0,.056,.823*r,.851*r,.045,lit(sun,.666),light,24);
      h.trim([0,-.57*r,.06],[0,.461*r,.06],.047*r,active?lit(sun,1.26):brass,active?light:metal);
      for(let i=0;i<3;i++)for(let k of either){
         const X=(.375-i*.037)*r*k,Y=(-.174+.249*i)*r;
         const shade=lit(i%2?amber:sun,1.06);
         h.q([.023*r*k,Y-.218*r,.063],[X*.747,Y-.112*r,.063],[X,Y+.163*r,.063],[.161*r*k,Y+.065*r,.063],shade,light)
      }
    })
 };
 // A forward-facing locket and its projecting edge share one rail.
 const u=outer-.861;
 h.box(u,6.616,1.334,.176,3.216,2.975,shell);
 h.trim([u,7.976,.434],[u+.928,7.986,.977],.106,cane);
 h.box(u,7.977,1.567,.23,.177,3.238,brass);
 for(const side of either)badge(u+side*.118,6.74,1.931,side*PI/2,1.111);
 for(let i=0;i<3;i++)h.box(inner+.567+i*.306,5.673,.37,.138,2.113-.323*i,.681,copper);
 for(let i=0;i<4;i++){
    const x=w-1.219-.283*i;
    h.box(x,4.146,.411,.102,1.69-.147*i,.751,oil);
    q.lamp(x,4.59,.824,.046,.618-.166*i,.055,amber,.77)
 }
 sign(q,'herb',.473,4.185,2.056,3.231,0,1.385,cinder,cane)
}
// Air enters above the constellation window and is drawn through a folded
// copper exchanger at the far end. The two street faces remain distinct.
function highReturn(h,q,plan,b){
 const {w}=plan;
 const edge=(side,fn)=>{
    const k=side>0?7:1;
    const [a,z]=b.footprint[k],[c,d]=b.footprint[(k+1)%8];
    const length=hypot(a-c,z-d);
    const u=plan.x-(a+c)*.5,v=plan.z-(z+d)*.5;
    h.place(u,0,v,side*PI*.25,()=>q.place(u,0,v,side*PI*.25,()=>fn(length)))
 };
 edge(1,L=>{
    const W=L+.085;
    h.box(0,4.024,.345,W,.568,.862,shell,grate);
    h.box(0,3.755,.388,W+.096,.063,.877,cane);
    h.lamp(0,3.809,.787,W-.113,.055,.073,amber,.991);
    h.box(0,4.333,.37,W+.238,.121,.89,oil);
    // The grille follows the chamfer. Sunken reed slots are wider in the middle.
    for(let k=-5;k<=5;k++){
       const x=W*.085*k,H=.216+.125*cos(.44*k);
       q.lamp(x,4.11,.793,W*.039,H,.054,ivory,.527);
       q.box(x+W*.037,4.087,.834,.034,.397,.134,copper)
    }
    for(const k of either){
       const U=W*.416*k;
       h.trim([U,4.726,.182],[U,4.341,.771],.077,cane);
       q.box(U,4.712,.134,.13,.328,.237,oil)
    }
 });
 edge(-1,L=>{
    const W=min(L*.9,4.596),gap=W*.287;
    const H=min(12.218,b.h-.88);
    h.box(0,4.583,.279,L+.11,1.473,.683,oil);
    h.box(0,4.184,.342,L+.277,.206,.838,brass);
    h.lamp(0,4.061,.681,L-.114,.059,.197,sun,.853);
    for(let i=0;i<3;i++){
       const X=(i-1)*gap,R=min(.467,gap*.386);
       const Y=H-i*1.417,fluid=i===1?oil:copper;
       const p=[[X-R,.11],[X+R,.11],[X+R,.963-R*.459],[X+R*.542,.963],[X-R*.539,.963],[X-R,.963-R*.461]];
       h.podium(p,4.478,Y-4.478,fluid,cinder,metal);
       h.box(X,(Y+4.69)/2,.991,.929*R,Y-4.69,.123,cinder,grate);
       h.lamp(X-R*.372,(Y+5.31)/2,1.061,.089,Y-5.31,.042,i===1?sun:amber,.873);
       for(const v of [4.692,5.398,7.262,Y-.264,Y+.018])h.rim(p,v,.106,.081,v<Y-1?oil:brass,metal);
       for(const k of either)q.box(X+k*R*.637,(Y+4.68)*.5,.919,.076,Y-4.472,.086,cane);
       q.box(X,Y+.079,.57,R*1.744,.127,.6,indigo,grate);
       for(let j=-1;j<=1;j++)q.box(X+j*R*.534,Y+.164,.547,.071,.083,.642,copper)
    }
    const U=W*.414;
    for(const k of either){
       h.box(k*U,6.081,.387,.166,2.911,.181,oil);
       h.trim([k*U,6.308,.554],[k*(U+.174),5.37,.111],.074,cane)
    }
    q.lamp(0,7.188,1.081,W*.827,.036,.03,amber,.53);
    h.box(0,7.273,1.061,W*.947,.113,.153,copper)
 })
}
export function coolingHouse(kit,b,o,q,g,wall){
 const data=bakeryPlan(b);
 const {x,z,half,step,bays,w,inset,pt}=data;
 const {h}=o,s=new Press(),d=new Press();
 const forms=[h,s,q,g,d];
 let tick;
 const bulkhead=(l,a,r,v)=>wall(pt(l,a),pt(r,v),datum-.064,datum+5.414);
 bulkhead(-w+.043,0,-half-.02,0);
 bulkhead(half+.02,0,w-.043,0);
 bulkhead(-half,-inset,half,-inset);
 for(const k of either)bulkhead(k*half,-inset,k*half,-.021);
 const enter=i=>{
    if(i<forms.length)return forms[i].place(x,datum,z,PI,()=>enter(i+1));
    h.panel(0,(toe+soffit)/2,-inset,2*half,soffit-toe,1,cinder,timber);
    h.box(0,.486,-inset*.5,half*2,.107,inset,oil,timber);
    h.box(0,.537,.045,2*w,.134,.189,brass);
    h.box(0,3.447,.026,2*w,.298,.171,verdigris);
    q.box(0,.698,.044,2*w-.14,.121,.153,shell);
    for(const k of either){
       const u=k*half;
       h.panel(k*(w+half)*.5,(toe+soffit)/2,0,w-half,soffit-toe,1,oil,grate);
       h.end(u,(toe+soffit)/2,-inset*.5,inset,soffit-toe,k,cocoa,timber);
       h.box(u,2.033,.04,.274,3.374,.206,verdigris);
       q.lamp(u,2.158,.152,.052,2.64,.036,amber,.826);
       q.box(k*(w-.256),2.128,.098,.217,3.573,.215,copper);
       for(let i=0;i<16;i++){
          const a=k*(w+half)/2;
          q.box(a,1.152+i*.123,.084,w-half-.444,.052,.068,brass)
       }
    }
    for(const {x:u,w:width,i}of bays){
       const L=width-.14;
       h.panel(u,1.94,-inset+.039,L,2.771,1,lit(i<2?amber:sun,i===2?.112:.053),light);
       h.box(u,3.259,-inset*.47,L,.103,inset*.95,shell,timber);
       h.box(u,3.291,-.113,L,.209,.218,copper);
       q.lamp(u,3.155,-.714,L*.794,.061,.216,ivory,.917);
       q.lamp(u,3.174,-1.818,L*.931,.039,.24,amber,.805);
       h.box(u,3.032,-.041,L,.061,.089,brass);
       for(const side of either){
          const edge=u+side*(width*.5-.041);
          h.box(edge,2.033,-1.044,.076,2.975,inset-.07,oil);
          s.box(edge,1.959,.072,.073,2.763,.14,copper);
          d.box(edge,2.128,.141,.024,1.099,.025,cream);
          d.disk(edge,.878,.151,.028,.042,cane,metal,7);
          d.disk(edge,2.879,.151,.028,.042,cane,metal,7)
       }
       g.panel(u,1.942,-.056,width-.173,2.729,1,0x263334,clear);
       if(i===0)ovens(s,d,u,L);
       if(i===1)tick=carousel({kit,b},data,s,q,d,u);
       if(i===2)workbench(s,d,u,L);
       if(i>=3)rack(s,d,u,L,i===3?'tray':'bin',i-2)
    }
    coals(s);coals(d);
    brise(h,q,d,data);
    highReturn(h,q,data,b)
 };
 enter(0);
 // Short range fittings share a static batch. No additional sidewalk solids.
 const store=kit.add(s,'Salt Leaf · benchwork',82),fine=kit.add(d,'Salt Leaf · scored crust',33);
 kit.changes.push((t,p,camera)=>{if(p.z>z+.394)store.visible=fine.visible=false;tick(t,p,camera)});
 kit.pool(x,z-1.228,amber,w+3,4.235,.224);
 for(const {i,x:u}of bays)kit.pool(...pt(u,.738),i>1?sun:amber,step*.79,3.638,i===1?.428:.299);
 kit.shadow(x,z-.138,w+.27,.773,0,.464)
}
