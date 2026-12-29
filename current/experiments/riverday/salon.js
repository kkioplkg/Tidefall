
import {metalHall} from './parvis.js';
import {Draw,linear,frame,oct,expand,sides,chord,solid,edgeLoop,ring,rng,plant,bronze,glass,glow,slate,wood,cloth,loft,rect,street,porcelain} from './mesh.js';
import {irisMark,arc,disk} from '../highline/garden/mould.js';
import {word} from '../highline/garden/sign.js';
import {arcBoard,ellipsoid,lathe,radiusBox} from '../highline/detail.js';
import {meridian as M,road} from './layout.js';
import {deck,rooftop,crownHouse} from './meridian.js';
import {place} from './row.js';
import {ease,clamp} from './weather.js';
const {PI,sin,cos,min,max,hypot,abs,atan2,round,floor}=Math,T=2*PI,X=M.x,Z=M.z,L=M.lounge,U=M.roof;
const champagne=0xc69863,pine=0x244642,coal=0x29313a,green=0x286757,rose=0x995d3d,flat=0x635453,cedar=0x79462b,ash=0xbea783,stone=0xdeccae,lead=0x5e5a53,tile=0x33343e,frost=0x9ecbe3;
const filament=linear(0xffca7d,1.079),milk=linear(0xffdfa1,1.636),moss=0x466b37;
const centre=frame(X,Z),core=frame(crownHouse[0],crownHouse[1]+crownHouse[3]*.5);
const P=(u,y,v)=>[X+u,y,Z+v];
export const stops={
 entrance:{label:'滨河门厅',short:'G',h:road,x:X,z:Z+70.819,a:0},
 glass:{label:'环景厅',short:'148',h:L,x:X,z:Z+27.233,a:0},
 summit:{label:'露天星台',short:'R',h:U,x:core.x,z:core.z+2.419,a:0},
 inner:{label:'环景厅',short:'148',h:L,x:core.x,z:core.z+2.419,a:0}
};
export const ridePath=h=>66.438-4.869*ease(51.,121.,h)-9.918*ease(213.,278.,h)-7.666*ease(373.,443.,h)-9.932*ease(524.,563.,h);
const lobbyF=frame(X,Z+66.44);
const elevation=(F,g,u,H,v,n,w=1)=>{
 F.box(g,u,H,v,.43*w,n,1.063*w,champagne,49);
 F.box(g,u,H,v+.564*w,.179*w,n,.193*w,stone,49)
};
function medallion(g,F,y,r,z=0){
 const [x,k]=F.at(0,z);
 for(let w of [.41,.469,.783,.904,.97,1.023])ring(g,x,k,y,r*w,r*.0097,w>.811?champagne:lead,bronze,84,.014);
 for(let i=0;i<32;i++){
    const a=i*T/32,len=i%8===0?.912:i%4===0?.726:.371;
    const A=(q,u)=>[x+sin(a)*r*q+cos(a)*r*u,y+.007,k+cos(a)*r*q-sin(a)*r*u];
    g.polygon([A(len,0),A(.288,.0731),A(.09,0)],i%2?ash:champagne,49);
    g.polygon([A(.09,0),A(.288,-.076),A(len,0)],i%2?flat:pine);
    g.truss(A(.916,0),A(.964,0),.038,.01,filament,2)
 }
}
function plants(g,x,y,z,r=1){
 radiusBox(g,x,y+.511*r,z,.66*r,1.014*r,0xb99e77,slate,10,.06);
 g.stick(x,y+.972*r,z,.089*r,.62*r,0x372d29,0,12);
 for(let i=0;i<18;i++){
    let t=i*2.399,dx=cos(t),dz=sin(t),h=.661+1.651*(i*.382%1),w=.51+.49*(i*.537%1);
    const pt=(A,H,u)=>[x+(A*dx+dz*u)*r,y+(.937+H)*r,z+(A*dz-dx*u)*r];
    const P=pt(0,0,0),Q=pt(w*.471,h*.8,0),R=pt(w,h*.723,0);
    for(let s of [-1,1]){
       let J=pt(w*.477,h*.762,.168*s);
       g.polygon([P,J,Q],i%3===1?0x608542:0x345337,plant);
       g.polygon([Q,J,R],i%3===1?0x759544:0x418343,plant)
    }
 }
}
function liftDoor(g,d,F,y,title,w=1.0){
 const u=0;
 F.box(g,u,y+2.203,.087,6.58,4.412,.317,pine);
 F.box(g,u,y+1.801,.237,3.992,3.62,.48,coal);
 for(let s of [-1,1]){
    F.box(g,.835*s,y+1.666,.52,1.656,3.323,.163,0xa78462,49);
    F.box(g,1.735*s,y+1.732,.624,.081,3.484,.081,filament,2);
    F.box(d,.055*s,y+1.666,.647,.044,3.228,.022,champagne,bronze);
    F.box(d,2.358*s,y+1.404,.284,.379,.852,.297,lead,49);
    F.box(d,2.358*s,y+1.479,.444,.121,.141,.028,milk,glow);
    F.box(d,2.358*s,y+1.276,.444,.121,.141,.028,filament,glow);
 }
 F.box(g,0,y+3.416,.586,3.716,.107,.183,filament,2);
 word(d,F,0,y+3.759,.303,title,.343,{font:'narrow',space:15,depth:.056,maxWidth:5.486,face:filament})
}
function groundHall(p,g,d,v){
 const A=road,F=centre,B=frame(X,Z+86.322),C=frame(X,Z+73.661);
 const f=(...args)=>F.box(g,...args);
 f(0,A+.024,76.13,53.636,.081,27.889,0xb7b0a4,slate);
 for(let i of [3.327,3.443,6.166,10.788,20.638]){
    for(let s of [-1,1])F.box(d,i*s,A+.074,75.589,.067,.033,26.435,champagne,bronze)
 }
 for(let s of [1,-1]){
    f(s*15.36,A+16.543,73.793,24.61,1.738,26.983,0x776955,49);
    f(s*15.36,A+15.612,73.793,24.49,.314,26.717,cedar,wood);
    f(s*27.473,A+8.032,73.343,.481,16.064,25.473,0x51515b,49);
    f(s*13.342,A+7.596,62.396,23.873,15.234,.641,0x51413b,wood);
    for(let i=0;i<12;i++){
       const x=s*(4.55+i*1.973);
       f(x,A+15.18,73.693,.336,.881,23.431,0x916b48,49);
       if(i%3===0)for(const v of [68,76])d.stick(X+x,A+14.717,Z+v,.05,.226,filament,glow,12);
       F.box(d,x,A+6.864,62.853,.121,13.646,.698,champagne,bronze)
    }
    // A double colonnade across the civic entrance.
    for(let i of [6.109,14.648,23.917]){
       const x=X+i*s;
       for(let z of [Z+84.159,Z+69.811]){
          const r=i===6.109?.681:.811;
          g.stick(x,A,z,15.747,r,lead,49,12,r*.744);
          g.stick(x,A,z,.746,r+.25,stone,slate,12,r+.087);
          for(let k=0;k<11;k++){
             const t=k*T/11;
             const a=sin(t)*r,b=cos(t)*r;
             d.pin([x+a,A+.477,z+b],[x+a*.74,A+15.419,z+b*.74],.068,k%3?champagne:creamTint(),49,6);
          }
          for(let h of [1.019,1.172,14.627,14.822])g.stick(x,A+h,z,.084,r*(h>5?.816:1.09),champagne,bronze,12);
          p.props.push({x,z,r:r+.218});
          p.streetLights.push([x,A+3.777,z+.622,0xffbe76,7.1,2.33,1,0])
       }
    }
    for(let i=0;i<6;i++){
       const x=s*(6.201+i*3.352);
       v.face([X+x-1.645,Z+83.673],[X+x+1.645,Z+83.673],A+.04,A+14.28,0x556576,35);
       f(x-1.666*s,A+7.297,83.667,.071,14.618,.198,champagne,49)
    }
    f(s*15.379,A+1.199,83.669,21.82,.163,.31,champagne,bronze);
    f(s*15.379,A+6.186,83.669,21.82,.182,.42,champagne,bronze);
    place(p,F,s*15.379-10.894,s*15.379+10.894,83.9,83.419,'Meridian · glass',A+14.41);
    place(p,F,s*27.461-.252,s*27.461+.252,61.375,86.291,'Meridian · hall',A+15.96);
    place(p,F,13.378*s-11.959,13.378*s+11.959,61.538,62.84,'Meridian · wall',A+16.);
    for(let u of [21.669,9.314]){
       plants(d,X+s*u,A+.06,Z+78.169,1.54);
       p.props.push({x:X+s*u,z:Z+78.169,r:1.266})
    }
    const side=frame(X+17.83*s,Z+74.18);
    side.box(g,0,A+.73,0,7.29,1.441,2.072,0x422f2d,wood);
    side.box(d,0,A+1.532,0,7.66,.193,2.278,0xd9c0a4,porcelain);
    side.box(d,0,A+.379,1.065,7.17,.053,.107,filament,glow);
    word(d,side,0,A+.752,1.066,s===1?'RIVER  HALL':'OBSERVATORY',.237,{maxWidth:5.23,space:21});
    p.props.push({x:side.x,z:side.z,w:7.614,d:2.26,a:0});
    p.streetLights.push([...side.p(0,A+4.902,.59),0xffd672,8.7,2.993,1,0])
 }
 f(0,A+16.703,78.236,7.74,1.011,18.758,stone,49);
 f(0,A+15.85,85.726,57.86,2.746,4.605,0x453833,49);
 f(0,A+17.486,85.726,58.236,.734,4.92,champagne,49);
 f(0,A+14.484,85.726,58.016,.242,4.924,cedar,wood);
 metalHall(p,g,d,v);
 for(let x of [-3.082,3.082]){
    f(x,A+7.368,65.722,1.077,14.634,7.947,0x392e26,49);
    f(x,A+4.141,69.735,.121,7.638,.133,filament,glow)
 }
 f(0,A+5.083,62.127,6.317,10.026,1.01,coal,49);
 place(p,F,-3.641,3.641,62.283,69.016,'Sky lift',A+17);
 medallion(d,centre,A+.079,3.562,76.428);
 for(let z of [68.794,75.347,81.298]){
    p.streetLights.push([X,A+5.514,Z+z,0xffcc83,8.14,2.973,1,0])
 }
 function creamTint(){return 0xcca575}
 function brassTint(){return 0xcba467}
}
function lampCrown(g,d,v){
 // The glazed gallery is recessed behind the running beams. Leave a
 // clear central bay to connect to the actual moving car.
 const H=U-L-1.692;
 for(let [a,b,i]of sides(deck)){
    const f=chord(a,b),south=i===4;
    const n=max(1,round(f.len/7.714));
    const at=(s,r=0)=>f.at(s,r);
    // Glazing belongs to a single inhabited storey. Tie the mullions to
    // the edge beams without putting a transom through the eye line.
    g.beam(at(.064,-.204),at(f.len-.064,-.204),L+H-.546,.943,.418,0x333238,50);
    g.beam(at(.064,-.442),at(f.len-.064,-.442),L+H-.946,.153,.222,champagne,48);
    g.beam(at(.064,1.728),at(f.len-.064,1.728),L+H-1.105,.114,.344,champagne,48);
    for(let j=0;j<n;j++){
       const start=f.len*j/n,end=f.len*(j+1)/n;
       const q=(start+end)/2-f.len*.5;
       if(south&&abs(q)<4.316)continue;
       v.face(at(start),at(end),L+.076,L+H-.032,0x434d57,35,.126);
       g.beam(at(start),at(end),L+.053,.144,.199,coal,49);
       d.beam(at(start,.38),at(end,.38),L+.154,.033,.066,champagne,bronze);
       d.beam(at(start,.38),at(end,.38),L+.122,.028,.054,lead,49);
       // Recessed brass sill and an engraved sighting scale.
       d.beam(at(start,.153),at(end,.153),L+.207,.072,.392,lead,49);
       d.beam(at(start,.125),at(end,.125),L+.246,.012,.317,champagne,48);
       d.beam(at(start,.361),at(end,.361),L+.086,.029,.034,filament,glow);
       for(let e=0;e<48;e++){
          const w=start+(e+.5)*(end-start)/48;
          const l=e%6===0?.144:e%3===0?.091:.053;
          d.beam(at(w,.221),at(w,.221-l),L+.254,.006,e%6===0?.024:.013,0x4b392d,49);
       }
       // The undercut exterior is dark in the day. After dusk the
       // recessed soffit catches the lamps on the inside, below the lip.
       g.beam(at(start,-.072),at(end,-.072),L+.079,.211,.162,0x2a303b,50);
       g.beam(at(start,-.157),at(end,-.157),L+.178,.037,.067,champagne,48);
       // Flush drainage covers and copper joints. Keep the sill low so
       // people at the glass can see both crossings at once.
       g.beam(at(start,-.077),at(end,-.077),L+.195,.023,.085,lead,49);
       for(let j=0;j<32;j++){
          const k=start+(end-start)*(j+.5)/32;
          for(let s of [-.048,0,.048])d.beam(at(k+s,-.061),at(k+s,-.096),L+.209,.004,.011,coal,50);
       }
       g.beam(at(start+.179,-.23),at(end-.179,-.23),L+H-1.658,.134,.339,0x867356,48);
       const mid=(start+end)*.5;
       for(let s of [-1,1]){
          const k=mid+s*(end-start)*.382;
          g.box(...f.p(k,L+H-.762,-.463),.27,1.446,.39,lead,49,f.a);
          g.box(...f.p(k,L+H-.786,-.689),.137,1.262,.083,champagne,48,f.a);
       }
       g.box(...f.p(mid,L+H-1.336,.89),end-start-1.166,.156,.478,0x46362d,49,f.a);
       g.box(...f.p(mid,L+H-1.448,.89),end-start-1.56,.093,.386,filament,glow,f.a);
       for(let j of [start+.061,end-.061]){
          g.box(...f.p(j,L+H*.5-.14,-.475),.171,H+.28,.789,0x4c453c,50,f.a);
          g.box(...f.p(j,L-.181,-.599),.194,.282,.686,0x534434,49,f.a);
          g.box(...f.p(j,L+H*.5-.103,-.836),.123,H+.206,.146,champagne,48,f.a);
          g.box(...f.p(j,L+H*.5),.103,H,.567,lead,49,f.a);
          d.box(...f.p(j,L+H*.5,.296),.062,H,.096,champagne,bronze,f.a)
       }
    }
    if(south){
       const cut=f.len*.5;
       for(let j of [-1,1]){
          const s=cut+f.len*j/n;
          // Continue both the sill and its inlaid light to the gate frame.
          const p0=at(s),p1=at(cut+2.609*j);
          g.beam(p0,p1,L+.053,.144,.199,coal,49);
          d.beam(at(s,.38),at(cut+2.609*j,.38),L+.154,.033,.066,champagne,bronze);
          d.beam(at(s,.153),at(cut+2.609*j,.153),L+.207,.072,.392,lead,49);
          d.beam(at(s,.361),at(cut+2.609*j,.361),L+.086,.029,.034,filament,glow);
          v.face(at(s),at(cut+2.609*j),L+.026,L+H-.074,0x59626c,35);
       }
    }
    for(let h of [H-.748,H-.88]){
       d.beam(at(0,1.527),at(f.len,1.527),L+h,.068,.391,champagne,49);
       d.beam(at(0,1.527),at(f.len,1.527),L+h-.05,.051,.247,filament,glow)
    }
    const b0=at(0);
    g.stick(b0[0],L,b0[1],H,.344,champagne,49,10);
    g.stick(b0[0],L,b0[1],.312,.524,stone,slate,10,.446)
 }
 const Q=expand(deck,.958);
 g.cap(Q,L+.044,0x867463,4);
 for(let r of [.777,.8,.814,.928,.937]){
    edgeLoop(d,expand(deck,r),L+.063,.031,.067,r===.8?lead:champagne,bronze)
 }
 const rim=expand(deck,.836);
 g.cap(expand(deck,.981),L+H-.081,0x433936,wood,0,true);
 for(let j=0;j<9;j++){
     const S=expand(deck,.93-.026*j);
     edgeLoop(d,S,L+H-.216,.279,.272,j%3?cedar:champagne,49)
 }
 for(let [a,b,i]of sides(rooftop)){
    const f=chord(a,b);
    g.beam(a,b,U+.083,.183,.261,lead,49);
    v.face(a,b,U+.102,U+1.412,0x344852,35);
    if(i!==4&&i!==0)d.beam(a,b,U+1.399,.037,.073,champagne,bronze);
    d.beam(a,b,U+.177,.024,.049,filament,glow);
    for(let j=0,n=round(f.len/4.174);j<n;j++){
       const [x,z]=f.at(j*f.len/n);
       d.box(x,U+.741,z,.048,1.294,.111,lead,49,f.a)
    }
 }
}

// The pair of rails bends back with the narrowing terraces. The glass
// cabin, rails, changing elevation and eye all use this single curve.
function car(p,track){
 const root=p.group('Meridian · funicular');
 const g=new Draw('Vista · interior'),v=new Draw('Vista · laminated glass');
 for(let k of [0,3.244]){
    g.box(0,k-.109,0,4.627,.221,3.915,0x2c2827,49);
    g.box(0,k+.021,0,4.511,.061,3.878,k?0x2d3639:0x826853,k?49:slate)
 }
 for(let s of [-1,1]){
    for(let j of [-1,1]){
       g.box(2.164*s,1.621,1.814*j,.163,3.24,.154,lead,49);
       g.box(2.083*s,1.616,1.756*j,.062,3.21,.063,filament,glow)
    }
    v.face([-2.112,s*1.818],[2.112,s*1.818],.053,3.121,0x313e4c,35);
    v.face([s*2.131,-1.817],[s*2.131,1.817],.053,3.126,0x313e4c,35);
    for(let y of [.143,.834,3.018]){
       g.box(s*2.132,y,0,.081,.082,3.711,champagne,bronze);
       g.box(0,y,1.822*s,4.231,.08,.077,champagne,bronze)
    }
    g.box(1.863*s,3.125,0,.076,.062,3.47,milk,glow);
    g.box(2.321*s,1.607,0,.33,3.62,.521,ironTint(),49);
 }
 const A=p.add(g,{parent:root,cast:false,layer:false,role:'cabin'});
 const B=p.add(v,{parent:root,cast:false,panel:true,layer:false,role:'cabin'});
 p.track={root,at(h){
    const z=ridePath(h);
    root.position.set(X,h,Z+z);
    return {x:X,y:h+1.604,z:Z+z}
 }};
 p.track.at(road);
 for(let s of [-1,1]){
    const x=X+2.673*s;
    const point=(Y,w)=>[x,Y,Z+ridePath(Y)+w];
    for(let i=1;i<=129;i++){
       let h=road+(L-road+5.26)*(i-1)/129,H=road+(L-road+5.26)*i/129;
       track.truss(point(h,-.328),point(H,-.328),.722,.521,0x403632,49);
       track.truss(point(h,.017),point(H,.017),.147,.112,champagne,48);
       // The lift is part of the facade. Two folded copper cheeks join the
       // running rails to the setbacks instead of exposed triangular braces.
       const wall=h>L-7.2?31.04:h<45?59.76:h<190?54.31:h<205?46.73:h<351?42.976:h<372?37.74:h<511?34.88:27.27;
       const toe=x+s*.411,heel=x+s*1.42;
       const rear=Y=>Z+ridePath(Y)-.818,base=Z+wall;
       const corner=Y=>[toe,Y,rear(Y)];
       const back=Y=>[heel,Y,base];
       track.polygon([back(h),back(H),corner(H),corner(h)],i%7<2?0x928271:0x83746a,48,.344);
       track.polygon([[x,h,base],[x,H,base],back(H),back(h)],0x82634c,49);
       track.polygon([[x,h,base],[x,H,base],point(H,-.39),point(h,-.39)],0x2a292d,50);
       track.truss(corner(h),corner(H),.317,.742,0xc69e78,48);
       const seam=(Y,u)=>[toe+s*(.089+1.009*u),Y,rear(Y)+(base-rear(Y))*u];
       for(let u of [.223,.79])track.truss(seam(h,u),seam(H,u),.16,.227,0xbea783,48);
       const rim=Y=>[toe+.138*s,Y,rear(Y)+.267];
       track.truss(rim(h),rim(H),.129,.177,linear(0xffbc69,.569),glow);
       if(i%4===0||i===1){
          track.truss(corner(h),back(h),.41,.267,lead,49);
          track.box(x,h,rear(h)+.172,.748,.362,.921,champagne,48);
       }
    }
 }
 // Recessed lift machine room is supported by both ramp rails and the
 // roof. This also leaves an unobstructed field beyond the arrival gate.
 const stopZ=ridePath(L);
 for(let s of [-1,1]){
    const x=X+2.673*s;
    track.box(x,L+6.461,Z+stopZ-.29,.72,3.91,.683,lead,49);
    track.box(x,L+9.237,Z+stopZ-2.019,1.048,2.804,4.53,0x494039,49);
    for(let j=0;j<4;j++)track.box(x,L+8.356+j*.521,Z+stopZ+.287,1.124,.095,.226,champagne,48);
    track.box(x,L+6.551,Z+stopZ-1.931,.68,2.731,3.31,lead,49)
 }
 track.box(X,L+7.38,Z+stopZ-1.404,6.036,1.61,4.451,0x3d3936,49);
 for(let i=0;i<5;i++)track.box(X,L+6.78+i*.279,Z+stopZ+.811,6.077,.073,.309,champagne,48);
 for(let [h,w]of [[L,3.178],[road,-2.166]]){
    const v=ridePath(h);
    track.box(X,h-.163,Z+v-2.617,5.174,.314,1.798,champagne,49)
 }
 const gateRoot=p.group('Sky lift · landing gates');
 const panels=[];
 for(let [v,h]of [[69.163,road],[30.815,L]]){
    for(let s of [-1,1]){
       const a=new Draw('Sliding door');
       a.box(0,1.747,0,2.408,3.487,.211,0x9e8056,49);
       a.box(-s*1.136,1.746,.123,.056,3.293,.042,filament,2);
       a.box(-s*1.136,1.746,-.123,.056,3.293,.042,filament,2);
       const panel=p.add(a,{parent:gateRoot,role:'gates',cut:Infinity,cast:false,layer:false});
       panels.push({o:panel,s,v,h})
    }
 }
 for(let [v,h,N]of [[69.167,road,13.782],[30.841,L,9.006]]){
    track.box(X,h+(N+3.479)/2,Z+v,5.246,N-3.478,.484,coal,49);
    for(let s of [-1,1]){
       track.box(X+2.519*s,h+N/2,Z+v,.288,N,.533,champagne,49)
    }
    track.box(X,h+3.57,Z+v,4.986,.111,.662,filament,glow)
 }
 p.track.gate=(open,h)=>{
    for(let p of panels)p.o.position.set(X+p.s*(1.206+2.441*open*(p.h===h?1:0)),p.h,Z+p.v)
 };
 p.track.gate(0,0);
 function ironTint(){return 0x292729}
}
function furniture(p,g,d,v){
 // Natural timber under a suspended local system model. All of it is
 // recessed behind the sightline at the glass.
 const F=frame(X,Z+9.663);
 const H=U-L-1.699;
 solid(g,oct(...crownHouse),L,U-1.622,0x433637,wood,0x373136);
 for(let [a,b]of sides(oct(...crownHouse))){
    const f=chord(a,b),N=round(f.len/.471);
    for(let j=1;j<N;j++){
       const [x,z]=f.at(f.len*j/N,-.065);
       d.box(x,L+H*.5,z,.132,H,.178,j%7===0?champagne:cedar,49,f.a)
    }
 }
 liftDoor(g,d,core,L,'ROOF   /   R');
 liftDoor(g,d,core,U,'GALLERY   /   148');
 // The eastern and western overhangs of the wind screen are borne on
 // full-height paired piers. Their bases belong to the walk solver too.
 const ports=[[-20.8,-16.87],[14.83,-7.107],[20.302,-10.773],[21.2,-16.7]];
 for(let [u,v]of ports){
    const a=X+u,b=Z+v;
    g.stick(a,U,b,8.208,.685,0x463e3b,49,12,.448);
    for(let j=0;j<9;j++){
       const h=j*T/9,A=[a+.606*sin(h),U,b+.606*cos(h)],B=[a+.4*sin(h),U+7.81,b+.4*cos(h)];
       d.pin(A,B,.115,champagne,48,6,.081)
    }
    for(let h of [.113,.442,7.562,7.822])g.stick(a,U+h,b,.195,.772,champagne,48,12);
    d.stick(a,U+7.321,b,.143,.568,filament,glow,12);
    p.upperProps.push({x:a,z:b,r:.802,level:U})
 }
 for(let D of [L,U]){
    const f=frame(X,Z);
    for(let [x,z] of [[-18,0],[19,0],[-14.2,15.3],[15.7,15.3]]){
       let A=frame(X+x,Z+z,atan2(x,z)),t=D===U;
       if(t&&z===0)continue;
       const low=t?0.004:.047;
       for(let u of [-1.857,1.857])A.box(d,u,D+.277+low,0,.286,.498,.782,lead,49);
       for(let j of [-1,0,1])A.box(d,0,D+.476+low,j*.17,4.943,.13,.142,cedar,wood);
       if(!t){
          A.box(d,0,D+.683,-.291,4.983,.516,.151,pine,cloth);
          A.box(d,0,D+.531,0,5.051,.157,.649,pine,cloth);
          A.box(d,0,D+.211,-.385,4.617,.055,.053,filament,glow)
       }
       const [i,k]=A.at(0,.028);
       p.sitting.push({id:'salon.'+D+'.'+x,label:t?'在星台休息':'坐在观景窗前',x:i,z:k,y:D+1.264,a:A.a+PI,b:-.14,fov:68});
       p.upperProps.push({x:i,z:k,w:5.06,d:.84,a:A.a,level:D});
       if(!t)for(let j of [-1,1]){
          const [a,b]=A.at(j*3.816,0);
          plants(d,a,D+.052,b,1.312);p.upperProps.push({x:a,z:b,r:.881,level:D})
       }
    }
 }
 for(let i of [-1,1])for(let j of [-1,1]){
    const x=X+16.827*i,z=Z+17.129*j;
    g.stick(x,L,z,H,.813,0x493c31,49,14,.713);
    for(let h of [.33,.466,H-.676,H-.549,H-1.29])g.stick(x,L+h,z,.079,.874,champagne,bronze,16);
    g.stick(x,L+.544,z,H-1.878,.771,0x8d684b,49,16,.718);
    p.upperProps.push({x,z,r:.881,level:L})
 }
 // Brass compass and inlaid cardinal roses.
 medallion(d,F,L+.062,5.86);
 medallion(d,frame(X,Z+7.266),U+.024,9.146);
 const r=1.962,H0=L+3.817;
 g.stick(F.x,L+H-.211,F.z,.133,.389,champagne,bronze,16);
 g.stick(F.x,H0,F.z,L+H-H0,.031,champagne,bronze,6);
 ellipsoid(d,F.x,H0,F.z,r,r,0x527786,49,38,21);
 for(let j=0;j<12;j++){
    const h=r*(j/6-.96);
    ring(d,F.x,F.z,H0+h,Math.sqrt(r*r-h*h)+.027,.021,j%4?champagne:filament,j%4?49:2,48,.022)
 }
 for(let j of [2.766,3.043,3.711]){
    ring(d,F.x,F.z,H0,j,.029,champagne,bronze,52,.047)
 }
 const moon=new Draw('The navigation moon');
 ellipsoid(moon,3.711,0,0,.339,.339,0xe1b06f,bronze,14,9);
 const rock=p.add(moon,{role:'orrery',cast:false,layer:false});
 rock.position.set(F.x,H0,F.z);
 p.ticks.push(q=>{rock.rotation.y=q.t*.003167});
 for(let i=0;i<4;i++){
    const a=i*PI*.5,F=frame(X,Z,a);
    const label=['03   /   LINN QUAY','04   /   SUNRISE','01   /   THE PLAIN','02   /   WEST BANK'][i];
    for(let k of (i===0?[-1,1]:[0])){
       const s=9.786*k,iB=k===-1?'03   /   THE OLD TOWN':label;
       const S=frame(...F.at(s,29.91),a+PI);
       S.box(d,0,L+8.296,0,11.23,.94,.144,pine);
       word(d,S,0,L+8.15,.096,iB,.308,{maxWidth:10.23,space:16,face:filament});
       S.box(d,0,L+7.766,.014,11.4,.045,.222,champagne,bronze)
    }
 }
}
import {flueBases} from './crest.js';
export function salon(p){
 p.upperProps=flueBases.map(([u,v,w,d])=>({x:X+u,z:Z+v+.216,w:w+.467,d:d+.521,level:U}));
 const g=new Draw('Meridian · lantern and observation rooms'),d=new Draw('Meridian · archive'),
 v=new Draw('Meridian · clear panes'),A=new Draw('Meridian · entry'),B=new Draw('Meridian · hanging lights'),
 C=new Draw('Meridian · hall glass'),r=new Draw('Meridian · inset lift track');
 groundHall(p,A,B,C);
 lampCrown(g,d,v);furniture(p,g,d,v);
 car(p,r);
 for(let [x,c,panel=false,layer=false]of [[g,Infinity,false,true],[d,181],[v,Infinity,true],[A,Infinity,false,true],[B,236],[C,246,true],[r,Infinity,false,true]]){
    p.add(x,{role:'meridian-life',cut:c,panel,layer})
 }
}
