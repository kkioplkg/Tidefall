// The last departures desk still belongs to the old railway. Meridian
// added its receiving office to the back of the night market. The counter,
// optical reader and switch box share the same footprints in both stops.
import {Press,lit,metal,timber,concrete,foliage,light,grate,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,either,tau} from './north-engine.js';
import {bevel} from './north-plan.js';
import {sign} from './north-type.js';
import {seconds} from './line-twelve.js';
const {sin,cos,PI,abs}=Math;
const navy=0x132846,steel=0x365579,cyan=0x6fe6f5,pale=0xabbacf,oxblood=0x692635;
const walnut=0x67362b,bark=0x311c2a,tea=0xffbb69,porcelain=0xe9d6b3,gilt=0xbf763d;
const rib=(h,a,b,w,c,k=metal)=>h.trim(a,b,w,c,k);
const bolt=(d,x,y,z,m=silver,r=.017)=>d.disk(x,y,z,r,.017,m,metal,8);
function turns(d,x,y,z,r,w,col,n=8){
 for(let j=0;j<n;j++){
    const a=tau*j/n;
    bolt(d,x+r*sin(a),y+r*cos(a),z,col,w)
 }
}
// One sweep is one round trip of line 12. There are no local wall-clock
// reads. After a time jump the second hand finds the same car as the board.
const clock=[-2.187,2.674,1.357,.67];
function dial(h,d){
 const [x,y,z,a]=clock;
 h.box(x,3.178,z,.096,.463,.102,navy);
 for(let j of either)rib(h,[x+j*.264,3.394,1.07],[x,3.122,z],.052,silver);
 h.place(x,y,z,a,()=>{
   h.disk(0,0,0,.456,.178,navy,metal,40);
   for(const j of either){
      h.disk(0,0,.093*j,.452,.036,silver,metal,36);
      h.band(0,0,.129*j,.378,.434,.069,iron,metal,36);
      h.band(0,0,.148*j,.414,.43,.014,brass,metal,36);
      h.disk(0,0,.147*j,.372,.017,lit(0x95d4eb,.713),light,40);
      h.disk(0,0,.164*j,.346,.018,ink,metal,40)
   }
 });
 d.place(x,y,z,a,()=>{
   turns(d,0,0,.17,.403,.012,copper,12);
   for(let j of either){
     for(let i=0;i<60;i++){
        const a=i*PI/30,k=i%5===0;
        const at=r=>[r*sin(a),r*cos(a),.185*j];
        rib(d,at(k?.267:.31),at(.331),k?.023:.009,lit(k?ivory:pale,k?1.624:.934),light);
     }
     d.fan(0,0,.182*j,.241,.241,.011,.011,lit(cyan,1.22),light,-1.541,1.541,32);
     d.fan(0,0,.182*j,.241,.241,.011,.011,lit(tea,1.512),light,1.601,4.681,32);
     d.disk(0,.224,.183*j,.04,.021,lit(cyan,1.72),light,16);
     d.disk(0,-.224,.183*j,.04,.021,lit(orange,1.472),light,16)
   }
 })
}
function sweep(kit,X,Y,Z){
 const [x,y,z,a]=clock,m=new Press();
 for(const j of either){
   m.disk(0,0,.212*j,.047,.048,copper,metal,16);
   m.disk(0,0,.238*j,.021,.013,ivory,metal,12);
   m.box(0,.101,.217*j,.016,.431,.017,lit(0xff6e44,1.52),light);
   m.disk(0,-.13,.216*j,.022,.021,orange,metal,12)
 }
 const hand=kit.add(m,'Seam · train sweep',Infinity,false,{moving:true});
 hand.position.set(X-z,Y+y,Z+x);
 hand.rotation.order='YXZ';hand.rotation.y=a-PI/2;
 return s=>{hand.rotation.z=-(s.time%seconds)*tau/seconds}
}
function throat(h,d){
 // Slender enamel chassis. The front end of each feather is cut back.
 const foot=(s,x,q,v)=>[s*(x+.167*q),2.799+.518*q+.041*v,-.448+2.207*q];
 for(const s of either){
   const lip=(u,v)=>foot(s,s<0?2.588:1.902,u,v);
   const heel=lip(0,0),top=lip(1,0);
   h.beam(heel,top,.143,.108,navy);
   rib(h,lip(0,.7),lip(1,.7),.057,silver);
   const brace=[s*1.613,2.052,-.344];
   rib(h,brace,lip(.803,-1),.094,steel);rib(d,brace,lip(.84,-2.92),.024,brass);
   h.box(1.63*s,2.081,-.324,.158,2.414,.221,navy);
   for(const y of [1.253,1.832,2.785,3.096])h.box(1.63*s,y,-.308,.211,.036,.276,silver);
   h.lamp(1.641*s,1.607,-.201,.047,.592,.053,cyan,.978);
   h.box(1.695*s,2.385,-.145,.117,1.183,.274,steel);
   for(let j=0;j<3;j++)h.lamp(s*(1.666+j*.092),2.239+.046*j,.008,.041,.419+j*.123,.046,cyan,1.3);
   for(let j=0;j<12;j++)bolt(d,s*1.627,1.208+j*.165,-.17)
 }
 const p=(x,q,v=0)=>[x-.343*q,2.901+.522*q+v,-.512+q*2.206];
 for(let i=0;i<9;i++){
    const x=(i-4.5)*.488;
    const z=i===8||!i?.719:i===7||i===1?.838:1;
    const X=x+.482;
    const front=p(x,z),end=p(X,z);
    h.q(p(x,0),p(X,0),end,front,i%2?steel:navy);
    h.q(front,end,p(X,z,-.103),p(x,z,-.103),silver);
    h.q(p(x,0,-.083),p(x,z,-.103),p(X,z,-.103),p(X,0,-.083),i%2?navy:steel);
    for(const t of [x,X]){
       h.q(p(t,0),p(t,z),p(t,z,-.103),p(t,0,-.083),navy);
       rib(d,p(t,.019,-.087),p(t,z,-.115),.031,silver)
    }
    const a=x+.249;
    h.beam(p(a,.086,-.105),p(a,z-.024,-.121),.081,.068,ink);
    rib(h,p(a,.248,-.142),p(a,z-.061,-.159),.043,lit(i%2?cyan:pearl,i%2?1.076:1.491),light);
    rib(h,p(x+.04,z,-.064),p(X-.04,z,-.064),.028,lit(cyan,1.53),light)
 }
 h.box(-.334,2.889,-.398,4.984,.163,.227,steel);
 h.box(-.367,2.963,-.469,5.038,.041,.307,silver);
 h.box(0,2.347,-.332,3.422,.981,.178,navy,grate);
 for(let j=0;j<5;j++){
    const span=3.727+.103*j;
    h.box(-.09,2.734+j*.047,-.136,span,.032,.143,j===1?brass:steel)
 }
 h.lamp(0,1.878,-.126,3.236,.04,.176,cyan,1.313);
 sign(h,'switch',0,2.339,-.069,2.887,0,1.401,navy,silver);
 sign(h,'terminal',0,2.348,-.568,2.899,PI,1.432,navy,tin);
 dial(h,d)
}
function pendant(h,d,u,y,v,cap,drop){
 h.cylinder(u,y+drop*.5,v,.014,drop,ink,metal,6);
 h.cylinder(u,y+.082,v,.045,.153,brass,metal,10);
 h.turn(u,y,v,[[.033,.041],[.068,.018],[.123,-.014],[.157,-.102],[.149,-.119],[.01,-.076]],cap,metal,16,'y');
 d.cylinder(u,y-.111,v,.161,.016,brass,metal,16);
 h.sphere(u,y-.163,v,.101,lit(0xffce84,1.897),light,12,1.353);
 d.cylinder(u,y-.295,v,.041,.061,gilt,metal,10);
 for(let i=0;i<6;i++){
    const a=tau*i/6,p=(r,H)=>[u+r*cos(a),y+H,v+r*sin(a)];
    d.pipe([p(.137,-.117),p(.107,-.22),p(.035,-.297)],.0053,copper,metal,5,5)
 }
}
// Pressed copper, waxed canvas and three fluted glass shades. The valance
// and its rolled hem follow the same circular sectors as the rafters.
function market(h,d){
 const leg=1.602;
 for(const a of either){
    const x=leg*a;
    h.cylinder(x,2.194,-.34,.107,2.509,oxblood,metal,10);
    h.cylinder(x,2.123,-.231,.043,2.231,brass,metal,10);
    for(const y of [1.07,1.182,1.778,1.904,2.336,2.831,2.949,3.17])h.cylinder(x,y,-.339,.136,.065,y===2.336?gilt:brass,metal,12);
    const u=a<0?-2.337:1.895;
    rib(h,[x,1.839,-.327],[u,3.11,1.212],.071,walnut);
    rib(h,[x,2.286,-.327],[u,3.121,1.446],.052,gilt);
    h.box(x,2.41,-.034,.12,.927,.094,walnut);
    for(const s of either){
       const y=2.414+s*.442;
       h.disk(x,y,.047,.127,.129,bark,metal,12);
       h.disk(x,y,.131,.111,.043,gilt,metal,12);
       d.disk(x,y,.159,.075,.043,oxblood,metal,16);
       turns(d,x,y,.183,.065,.013,brass,7);bolt(d,x,y,.196,ivory,.02)
    }
 }
 h.box(-.269,3.144,-.311,4.772,.165,.327,bark);
 h.box(-.269,3.243,-.311,4.803,.052,.365,gilt);
 const left=-2.668,w=.337,count=14,end=left+w*count;
 const p=(x,t,v=0)=>[x,3.196+.421*sin(PI*t)-.216*t+v,-.636+2.262*t];
 for(let j=0;j<=count;j++){
    const q=left+j*w;
    for(let k=0;k<8;k++){
       const a=k/8,b=a+.125;
       if(j<count){
         const ton=j%2===0?0x8f3f36:0x713042;
         h.q(p(q,a),p(q+w,a),p(q+w,b),p(q,b),ton,timber);
         if(k===3||k===6)rib(d,p(q,a,-.126),p(q+w,a,-.126),.034,bark)
       }
       h.beam(p(q,a),p(q,b),.047,.082,gilt);
       rib(d,p(q,a,-.057),p(q,b,-.057),.043,brass)
    }
    if(j===count)continue;
    const x=q+w*.5,v=1.632,y=2.856;
    for(let k=0;k<7;k++){
       const r=(i,dy)=>[x+w*(i/7-.5),y-.131*sin(PI*i/7)+dy,v];
       h.q([q+w*k/7,2.997,v],[q+w*(k+1)/7,2.997,v],r(k+1,0),r(k,0),j%2?oxblood:walnut);
       rib(d,r(k,0),r(k+1,0),.017,brass);
    }
    d.disk(x,2.816,v+.019,.021,.028,lit(tea,1.71),light,8)
 }
 for(const q of [left,end]){
   h.beam(p(q,0),p(q,1),.111,.12,walnut);
   for(let j=0;j<8;j++){
     const peak=t=>[q,3.196-.216*t,-.636+2.262*t];
     if(j)rib(h,peak(j/8),p(q,j/8),.031,brass);
     if(j<7)rib(d,p(q,j/8),peak((j+1)/8),.025,gilt)
   }
 }
 h.box(-.309,2.991,1.617,4.838,.075,.104,brass);
 h.box(-.306,3.091,1.012,4.756,.116,.092,walnut);
 for(let j of either)h.box(-.31+j*2.199,3.31,1.005,.077,.477,.089,gilt);
 h.box(0,2.369,-.317,3.295,1.09,.19,bark,grate);
 h.box(0,2.931,-.317,3.57,.213,.434,walnut,timber);
 for(let j of either)h.box(0,2.361+j*.467,-.108,3.49,.057,.203,gilt);
 h.lamp(0,1.82,-.106,3.112,.051,.172,tea,1.523);
 sign(h,'quay',0,2.358,-.018,2.819,0,1.714,bark,brass);
 sign(h,'south',0,2.377,-.569,2.812,PI,1.48,walnut,brass);
 for(const [x,y,cap] of [[-2.147,2.605,0x307466],[-1.331,2.794,oxblood],[1.43,2.809,0x3b6451]])pendant(h,d,x,y,1.013,cap,3.118-y)
}

function furniture(h,d,n){
 const body=n?navy:oxblood,lip=n?silver:gilt,cornice=n?steel:porcelain;
 const foot=bevel(0,0,3.461,1.122,.174);
 h.podium(bevel(0,0,3.282,.972,.209),.072,.812,body,ink,n?metal:timber);
 h.podium(bevel(0,0,3.244,.886,.12),.021,.154,iron,ink);
 h.podium(foot,.852,.103,lip,body);
 h.podium(foot,.952,.054,n?steel:walnut,n?slate:walnut,timber);
 h.rim(bevel(0,0,3.476,1.149,.174),.927,.026,.021,lit(n?cyan:tea,1.124),light);
 for(const a of either){
    h.box(a*1.581,.506,0,.112,.664,.763,n?steel:walnut);
    for(const b of either){
       const x=a*1.47,v=b*.464;
       rib(d,[x,.21,v],[x,.849,v],.047,lip);
       for(const y of [.212,.804])bolt(d,x,y,v+.029,copper,.026)
    }
    for(let j=0;j<3;j++){
       const u=a*(.362+j*.371);
       if(n){
          h.box(u,.506,.478,.344,.588,.069,steel,metal);
          d.box(u,.334,.516,.268,.156,.032,ink,grate);
          d.box(u,.625,.53,.114,.066,.05,navy);
          d.box(u,.636,.562,.095,.048,.017,j===1?orange:silver);
          for(let b of either)bolt(d,u+b*.124,.769,.52,brass)
       }else{
          for(let i=0;i<2;i++){
             const y=.374+i*.298;
             h.box(u,y,.491,.337,.272,.064,walnut,timber);
             d.box(u,y,.526,.268,.207,.027,bark);
             d.box(u,y+.045,.546,.178,.074,.021,brass);
             d.box(u,y+.043,.562,.149,.048,.015,porcelain);
             d.box(u,y+.045,.573,.106,.006,.011,walnut);
             bolt(d,u,y-.041,.583,brass,.039)
          }
       }
    }
    for(let j=0;j<7;j++)d.box(a*(1.238+j*.029),.525,.503,.011,.611,.041,lip);
    if(!n){
       h.cylinder(a*1.413,.231,.519,.044,.124,gilt,metal,10,'z');
       h.cylinder(a*1.415,.224,.59,.062,.088,brass,metal,10,'x');
    }
 }
 h.box(0,.511,.498,.287,.584,.084,iron,grate);
 for(let i=-2;i<3;i++)h.box(i*.051,.523,.551,.021,.511,.02,lip);
 if(!n)h.cylinder(0,.223,.592,.033,2.786,gilt,metal,12,'x');
 for(let a of either){
   const x=a*.947;
   h.box(x,1.344,-.127,.958,.672,.564,body,n?metal:timber);
   h.box(x,1.358,.171,.937,.621,.073,n?navy:bark);
   h.box(x,1.098,.329,.901,.168,.228,n?steel:walnut);
   h.box(x,1.178,.329,.891,.043,.263,lip);
   h.box(x,1.194,.345,.651,.061,.19,a<0?0x935131:0x266857);
   for(let k=0;k<6;k++)d.disk(x+.123*(k-2.5),1.293,.222,.044,.048,iron,metal,12);
   sign(h,a===-1?'seats':'crates',x,1.509,.245,.857,0,n?1.719:1.63,n?iron:walnut,n?tin:gilt);
   for(const b of either){
      for(const y of [1.293,1.649])bolt(d,x+b*.431,y,.225,brass)
   }
   h.box(x,1.735,-.053,.963,.064,.461,lip);
 }
}
// A short delivery ledger, a pencil that has rolled up against the binding,
// two used tickets, and the slotted brass bin for the next six.
function slips(d,n){
 d.box(0,1.369,-.249,.824,.719,.324,n?navy:walnut);
 for(let j=0;j<3;j++){
    const y=1.146+.216*j;
    d.box(0,y,-.037,.744,.113,.164,ink,grate);
    d.box(0,y-.051,.074,.757,.041,.304,n?steel:gilt);
    for(let i=0;i<=j;i++){
       const X=(i-j*.5)*.189;
       d.box(X,y-.017,.143,.161,.014,.19,i%2?0xd8aa6c:porcelain);
       d.box(X,y-.006,.211,.131,.012,.026,n?blue:oxblood)
    }
    d.box(0,y-.016,.239,.784,.053,.026,n?pale:gilt)
 }
 d.place(-.043,1.013,.361,.069,()=>{
   d.box(0,.016,0,.388,.025,.257,n?steel:0x5f2f31);
   d.box(0,.039,.003,.364,.021,.242,porcelain,concrete);
   d.box(0,.055,.005,.026,.032,.238,walnut);
   for(let i=0;i<7;i++){
      d.box(-.09,.054,-.074+i*.026,.112,.003,.005,slate);
      d.box(.069,.054,-.074+i*.026,.066,.003,.005,slate)
   }
   d.cylinder(.132,.063,.046,.009,.167,n?orange:walnut,metal,7,'z')
 });
 if(n){
    // A small thermal flask, its pale lid used as the cup.
    d.turn(1.506,1.006,.178,[[.079,.002],[.083,.023],[.083,.299],[.06,.328],[.054,.346]],0x396559,metal,18,'y');
    d.cylinder(1.506,1.353,.178,.058,.038,silver,metal,12);
    d.cylinder(1.506,1.379,.178,.047,.021,brass,metal,12);
    d.cylinder(1.506,1.149,.178,.084,.048,0xc2c79f,metal,14);
    d.turn(1.389,1.009,.384,[[.057,.006],[.063,.093],[.068,.107],[.062,.11],[.054,.027]],porcelain,metal,14,'y');
    d.cylinder(1.389,1.081,.384,.057,.008,0x552d25,metal,12)
 }else{
    d.turn(1.498,1.005,.186,[[.087,0],[.104,.161],[.112,.174],[.113,.201],[.092,.211]],0x427063,concrete,15,'y');
    d.cylinder(1.498,1.201,.186,.092,.011,bark,metal,12);
    for(let j=0;j<19;j++){
       const a=j*2.399,c=cos(a),s=sin(a),p=(r,y,w=0)=>[1.498+r*c+w*s,1.209+y,.186+r*s-w*c];
       const R=.037+.127*(j/18),y=.291-j*.009;
       const top=p(R,y+.061*cos(13*j)),m=p(R*.584,y),base=p(.025,-.018);
       for(const k of either)d.q(base,p(R*.519,y*.679,k*.031),top,m,j%3?0x65936a:0x27827a,foliage);
       d.trim(base,m,.005,0x96ba63)
    }
    for(let j=0;j<2;j++){
       const x=1.222+.118*j;
       d.cylinder(x,1.039,.398,.054,.068,walnut,metal,12);
       d.cylinder(x,1.076,.398,.031,.021,gilt,metal,12);
       d.sphere(x,1.123,.398,.042,j?oxblood:bark,timber,10,1.28)
    }
 }
}
export function platformFront(kit,h,d,n,X,Y,Z){
 const H=new Press(),D=new Press();
 furniture(H,D,n);slips(D,n);
 (n?throat:market)(H,D);
 kit.pool(X-1.113,Z-1.64,n?0x9fbdec:tea,3.426,3.711,n?.624:.899);
 kit.pool(X-.838,Z+1.782,n?blue:orange,3.114,2.767,.42);
 for(const [from,to]of [[H,h],[D,d]]){
    to.place(X,Y,Z,-PI/2,()=>{
       const base=to.v.length/3;
       for(const v of from.v)to.v.push(v);
       for(const v of from.attr)to.attr.push(v);
       for(const v of from.uv)to.uv.push(v);
       for(const v of from.f)to.f.push(v+base)
    })
 }
 return n?sweep(kit,X,Y,Z):()=>{}
}
