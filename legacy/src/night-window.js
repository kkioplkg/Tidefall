// An occupied dispatch bay sits INSIDE the north rail. Only its signal
// box projects past the walk, below the soffit. The louvers and the lever
// are driven by the same signed edge as the return message and the sound.
import * as T from 'three';
import {Press,lit,metal,timber,grate,light,optic,ink,slate,iron,tin,ivory,brass,copper,either} from './north-engine.js';
import {galleryRing as rim,orbitZ,orbitPoint} from './waterfront-plan.js';
import {sign} from './north-type.js';
import {DECK as Y,smooth} from './observatory-layout.js';
const {sin,cos,hypot,PI,min,max,atan2}=Math;
const X=-168,Z=orbitZ(X,-rim.w)+.384,A=PI-.24,c=cos(A),s=sin(A);
const pt=(u,v)=>[X+c*u+s*v,Z-s*u+c*v];
const carpentry=0x975431,beech=0xb9855a,ceramic=0xdac7a0,coffee=0x4f2717;
const paper=0xe2c89e,blue=0x1b706d,honey=0xffbe6c,amber=0xff9539,rose=0xcd5047;
const floor=0x633934,cloth=0x36304b;
const blend=(x,l,d)=>smooth((x-l)/d);
const lamps=[.911,1.587,2.381],start=[.038,.706,1.428];
const handleX=-.129,clerkX=-.442,clerkZ=-1.394;
// A worn latch. One hand pushes it through three short detents.
function lever(angle){
 return [handleX,1.179+.203*Math.cos(angle),-1.071+.203*Math.sin(angle)]
}
function keeper(kit,state){
 const [x,z]=pt(clerkX,clerkZ);
 function hand(t,side){
   const f=state.pull;
   const [u,h,v]=side>0?lever(-.466+.976*f):[-.674+.041*sin(t*1.863),1.137+.012*cos(t*2.19),-1.073+.027*cos(t*1.81)];
   const [x,z]=pt(u,v);
   return [x,Y+h+.029,z,.65,[side*.31,-1,-.296]]
 }
 kit.api.seated.push({name:'Solan',role:'值夜员',style:3,y:Y+.032,x,z,yaw:A,private:true,work:hand,
   fixed:true,noBlock:true,nightClerk:true,sample(t){
     const f=sin(t*.462),watch=blend(state.age,1.341,1.242)*(1-blend(state.age,5.29,2.274));
     this.lookYaw=.061*sin(t*.725)+.111+.327*watch;
     this.lookPitch=.31+.058*f-.383*watch;
     this.speed=this.stride=0;
     this.act='idle';
   }});
}
function cup(h,x,y,z,col,dir){
 h.cylinder(x,y+.008,z,.124,.016,ceramic,metal,20);
 h.cylinder(x,y+.019,z,.082,.013,brass,metal,18);
 h.turn(x,y+.026,z,[[.047,0],[.081,.094],[.074,.099],[.061,.075],[.022,.021]],col,metal,24,'y');
 h.cylinder(x,y+.096,z,.063,.006,coffee,metal,18);
 h.ring(x,y+.124,z,.077,.004,lit(honey,.777),light,22,4,'y');
 h.ring(x+dir*.086,y+.083,z,.034,.009,col,metal,13,5)
}
function desk(h){
 // Six little cubbies, one for each chair or crate on the first train.
 h.box(0,1.707,-3.17,8.14,3.414,.141,0x984d37,timber);
 h.box(0,.647,-2.762,7.993,1.312,.787,floor,timber);
 h.box(0,1.311,-2.676,8.064,.124,1.043,beech,timber);
 for(let i=-3;i<=3;i++){
    h.box(i*1.107,1.948,-2.762,.066,1.313,.672,brass);
    if(i===3)break;
    const u=(i+.5)*1.107;
    h.box(u,.66,-2.347,1.043,.966,.064,carpentry,timber);
    h.box(u,1.029,-2.281,.277,.049,.051,brass);
    h.box(u,1.929,-2.709,1.097,.064,.784,carpentry,timber);
    h.lamp(u,2.583,-2.639,.943,.062,.322,honey,.816);
    for(let k=0;k<2;k++){
       const y=k?1.991:1.393;
       const order=(i+3)*2+k;
       if(order===6||order===4){
          // The transfer bell and a pair of drilled tape spools.
          const xx=u-.028,yy=y+.213;
          h.box(xx,yy,-2.681,.968,.412,.47,0x183635,grate);
          for(const a of either){
             const x=xx+a*.217;
             h.disk(x,yy,-2.434,.175,.039,brass,metal,23);
             h.disk(x,yy,-2.411,.142,.023,ink,metal,21);
             h.disk(x,yy,-2.396,.048,.014,beech,metal,13);
             for(let l=0;l<5;l++){
               const r=l*2*PI/5+a*.63;
               h.trim([x,yy,-2.389],[x+.149*sin(r),yy+.149*cos(r),-2.389],.024,brass)
             }
          }
       }else if(order===3||order===10){
          for(let j=0;j<4;j++){
             const q=u+(j%2?.062:-.115);
             h.box(q,y+.047+.096*j,-2.741,.632,.083,.461,0x7a3d2e,timber);
             h.box(q+.009,y+.051+.096*j,-2.506,.591,.053,.049,paper);
          }
       }else if(order===5){
          for(const a of either){
             const x=u+a*.236;
             h.cylinder(x,y+.222,-2.725,.158,.438,blue,metal,12);
             h.cylinder(x,y+.473,-2.725,.175,.053,brass,metal,12);
             h.disk(x,y+.248,-2.563,.079,.015,ceramic,metal,12)
          }
       }else{
          for(let j=0;j<5+(order%2);j++){
             const l=u-.402+j*.143,H=.306+.127*(.51+.49*cos(i*2.113+j*.631+k));
             h.box(l,y+H*.5,-2.717,.128,H,.366,[0x32545c,0xc57e4c,0x8a3736,0x354357,0xd1975b][(j+i+5*k+6)%5],timber);
             h.box(l,y+H*.684,-2.524,.087,.05,.027,ceramic);
             h.box(l,y+.077,-2.524,.084,.014,.023,brass)
          }
       }
    }
 }
 h.box(0,2.73,-2.673,7.393,.168,.937,beech,timber);
 h.box(0,1.049,-.763,7.893,.129,.987,carpentry,timber);
 h.box(0,1.116,-.763,7.807,.021,.905,beech,timber);
 h.box(0,1.043,-.26,7.88,.051,.041,brass);
 h.box(0,.473,-.519,7.764,.974,.442,floor,timber);
 for(let j=0;j<7;j++){
    const u=(j-3)*1.096;
    h.box(u,.49,-.286,1.012,.814,.054,0x336361,timber);
    h.box(u,.49,-.248,.839,.686,.057,0x244442,grate);
    h.box(u,.11,-.236,1.072,.064,.056,brass)
 }
 // A binding mat and the two signed dockets. A small phone is wired
 // to the existing speaking tube at the end of the approach.
 h.box(-.633,1.136,-.886,1.284,.019,.608,0x4c4532);
 for(const k of either){
    h.place(k*1.48,1.128,-.691,k*.174,()=>{
       h.box(0,.034,0,.571,.066,.426,cloth,timber);
       h.box(0,.077,-.016,.524,.031,.376,paper);
       for(let i=0;i<6;i++)h.box(-.061,.094,i*.043-.139,.342,.002,.012,ink);
       h.box(.161,.097,.049,.126,.004,.071,rose);
       h.box(-.199,.108,-.077,.019,.022,.318,ink);
    });
 }
 h.box(-.671,1.149,-.909,.369,.009,.296,paper);
 for(let i=0;i<6;i++)h.box(-.706,1.156,-.867+.024*i,.231,.004,.008,ink);
 cup(h,.489,1.128,-.787,ceramic,1);
 cup(h,-1.878,1.128,-.588,0x3a6564,-1);
 h.box(.877,1.193,-.625,.374,.134,.349,ink);
 h.box(.878,1.267,-.579,.358,.039,.178,0x386875);
 for(let i=0;i<5;i++)h.box(.778+i*.052,1.296,-.555,.031,.027,.068,ceramic);
 for(const a of either)h.box(.876+a*.169,1.323,-.744,.091,.151,.114,ink,grate);
 h.box(.876,1.376,-.744,.382,.051,.094,0x232034);
 for(let i=0;i<14;i++)h.ring(.56+.016*i,1.207,-.721,.032,.007,ink,metal,9,4,'x');
 h.box(handleX,1.154,-1.042,.21,.087,.342,slate,grate);
 h.cylinder(handleX,1.179,-1.071,.076,.254,brass,metal,16,'x');
 // Twin jointed reading lights.
 for(const k of either){
    const u=2.313*k;
    h.cylinder(u,1.156,-.714,.191,.072,iron);
    h.trim([u,1.191,-.714],[u+.236*k,1.533,-.729],.042,brass);
    h.trim([u+.236*k,1.533,-.729],[u-.12*k,1.836,-.692],.046,brass);
    h.disk(u+.236*k,1.533,-.729,.08,.065,ink);
    h.turn(u-.12*k,1.837,-.692,[[.082,.018],[.213,-.089],[.213,-.191]],blue,metal,18,'y');
    h.cylinder(u-.12*k,1.641,-.692,.196,.021,lit(ivory,2.65),light,19);
    for(let i=0;i<3;i++){
       const x=k*(3.156+i*.179);
       h.cylinder(x,1.264,-.773,.077,.273,[ceramic,rose,ink][i],metal,10);
       h.cylinder(x,1.404,-.773,.081,.047,brass,metal,10)
    }
 }
}
function cabin(kit,root){
 const h=new Press(),q=new Press(),g=new Press();
 h.box(0,-.218,-1.67,8.724,.462,3.953,slate);
 h.box(0,-.518,-1.67,8.56,.217,3.777,iron,grate);
 h.lamp(0,-.468,-1.67,8.798,.054,4.034,honey,1.164);
 h.box(0,.021,-1.662,8.154,.017,3.179,floor,timber);
 h.box(0,3.423,-1.566,8.883,.347,4.394,iron,grate);
 h.box(0,3.686,-1.596,8.562,.188,3.742,0x41635c);
 h.box(0,3.811,-1.694,7.49,.087,3.191,slate);
 for(let j=-3;j<=3;j++)h.box(j*1.041,3.916,-1.713,.089,.179,2.934,brass);
 h.box(0,3.033,-1.562,8.176,.517,3.481,floor,timber);
 h.lamp(0,3.303,-1.471,8.924,.072,4.227,honey,1.323);
 for(const a of either){
    h.box(4.014*a,1.567,-1.588,.213,3.224,3.579,blue);
    h.box(4.192*a,1.548,-1.625,.108,2.691,3.27,slate,grate);
    h.box(4.26*a,1.544,-1.625,.09,2.671,.222,brass);
    h.box(4.02*a,1.659,.107,.341,3.175,.321,brass);
    h.lamp(4.077*a,1.691,.291,.166,2.188,.068,ivory,1.965);
    h.box(1.537*a,1.843,.075,.135,2.254,.214,brass);
    h.trim([4.026*a,3.056,.436],[4.02*a,2.49,.114],.116,copper);
    h.trim([3.04*a,-.523,-3.354],[3.04*a,-1.911,-.687],.327,iron);
    h.trim([3.04*a,-1.898,-.693],[3.04*a,-.453,.423],.326,brass);
    for(let j=1;j<=6;j++)h.box(4.357*a,.386+.319*j,-1.685,.171,.126,2.17,tin);
    for(let j=-2;j<=2;j++)q.trim([3.919*a,2.747,-1.26+j*.348],[3.919*a,.216,-1.26+j*.348],.063,copper)
 }
 h.box(0,2.777,-1.362,7.64,.072,2.157,0x613b24);
 for(let i=-1;i<=1;i++){
    h.lamp(i*2.575,2.723,-1.157,2.194,.043,.203,ivory,1.431);
    h.box(i*2.575,2.68,-1.157,2.21,.036,.126,lit(honey,.913),light)
 }
 // Meter cabinet on the back, seen when stepping out of the north
 // lift. The frames grip a pair of telegraph drums and six copper runs.
 for(const side of either){
    const u=2.77*side;
    h.box(u,1.59,-3.305,2.21,2.773,.258,blue,grate);
    h.box(u,1.577,-3.433,1.919,2.192,.136,iron);
    h.disk(u,1.81,-3.555,.761,.211,carpentry,metal,22);
    h.disk(u,1.81,-3.677,.687,.052,ink,metal,23);
    h.band(u,1.81,-3.739,.622,.663,.131,lit(honey,.853),light,24);
    h.disk(u,1.81,-3.765,.146,.182,copper,metal,13);
    for(let k=0;k<12;k++){
       const l=k*PI/6;
       q.trim([u+.48*cos(l),1.81+.48*sin(l),-3.721],[u+.61*cos(l),1.81+.61*sin(l),-3.721],.037,k%3?brass:ivory)
    }
    q.trim([u,1.81,-3.83],[u+.36*side,2.191,-3.83],.051,lit(honey,1.017),light);
    for(let m=0;m<5;m++)q.box(u+.27*(m-2),.734,-3.547,.114,.343,.104,m%3?brass:rose);
    h.box(4.126*side,1.403,-3.251,.181,3.594,.289,brass);
    h.lamp(4.126*side,1.414,-3.411,.093,2.871,.073,honey,1.256);
    // Faceted vents and the short power feeds from each end of the cabin.
    const U=3.156*side;
    h.box(U,3.914,-1.717,.914,.639,2.017,iron,grate);
    for(const k of either)h.cylinder(U,4.321,-1.717+k*.457,.397,.229,slate,grate,12);
 }
 for(let j=0;j<6;j++){
    const v=.464+j*.122;
    h.box(0,v,-3.365,3.491,.062,.063,copper)
 }
 h.box(0,2.062,-3.324,3.23,1.272,.212,iron,grate);
 sign(h,'window',0,2.051,-3.48,2.876,PI,1.343,ink,brass);
 h.lamp(0,1.231,-3.481,2.881,.057,.089,honey,1.494);
 sign(h,'line12',0,3.044,.244,2.681,0,1.721,ink,brass);
 g.box(0,1.979,-.149,7.907,1.691,.011,0x214540,optic);
 desk(q);
 // Keep the exterior silhouette in the long view. Only the interior,
 // glazing and moving parts use the close-up distance.
 const skin=kit.add(h,'North window · cabin',Infinity,false,{moving:true});
 skin.position.copy(root.position);skin.rotation.y=A;
 kit.add(q,'North window · mugs',Infinity,false,{parent:root,moving:true});
 kit.add(g,'North window · glass',Infinity,true,{parent:root,moving:true});
}

// Three shutter banks share one shaft. The central bottom edge
// starts above the desk so the hand on the lever is already visible.
function slats(kit,root){
 const lever=new Press();
 lever.cylinder(0,.106,0,.014,.211,brass,metal,9);
 lever.cylinder(0,.203,0,.038,.114,ink,metal,12,'x');
 for(let k of either)lever.cylinder(.06*k,.203,0,.031,.017,brass,metal,12,'x');
 const arm=kit.add(lever,'North window · lever',Infinity,false,{parent:root,moving:true});
 arm.position.set(handleX,1.179,-1.071);
 const rows=[];
 for(let j=0;j<3;j++){
    const u=(j-1)*2.773,n=j===1?6:11,w=j===1?2.918:2.289;
    const p1=new Press();
    for(const k of either){
       p1.box(k*w*.33,1.956,-.057,.018,1.611,.02,brass);
       p1.disk(k*w*.33,2.812,-.057,.073,.069,brass,metal,12);
    }
    const strap=kit.add(p1,'North window · cord '+j,Infinity,false,{parent:root,moving:true});
    strap.position.x=u;
    const row=[];
    for(let i=0;i<n;i++){
       const h=new Press();
       h.box(0,0,0,w,.146,.038,i%2?0xad774d:0x8f5935,timber);
       h.box(0,-.07,.013,w+.007,.019,.021,brass);
       for(let k of either)h.box(k*w*.33,.012,.02,.024,.148,.014,iron);
       const leaf=kit.add(h,'North window · shutter '+j+' / '+i,Infinity,false,{parent:root,moving:true});
       leaf.position.x=u;row.push(leaf)
    }
    rows.push(row)
 }
 return phase=>{
   arm.rotation.x=-.466+phase.pull*.976;
   for(let j=0;j<3;j++){
      const a=phase.gap[j],row=rows[j];
      for(let i=0;i<row.length;i++){
         const b=row[i];
         const f=smooth((a-.078)*1.1);
         b.rotation.x=-(.382+(j===1?.354:0))-(j===1?.342:.683)*blend(a,0,.66);
         b.position.y=2.688-i*(.141-.082*f);
         b.position.z=.028-.008*i*f
      }
   }
 }
}
// Low-iron slit in the soffit. From the shore it is well below the rail
// and reads as one light crossing the bay, even without a zoom lens.
function replies(kit){
 const base=new Press();
 const a=Math.asin((X-rim.x)/rim.a),unit=.0716;
 for(let i=-1;i<=1;i++){
    const t=a+unit*i;
    const A=orbitPoint(t-unit*.484,rim.w-.52),B=orbitPoint(t+unit*.484,rim.w-.52);
    const L=hypot(B[0]-A[0],B[1]-A[1]);
    const x=.5*(A[0]+B[0]),z=.5*(A[1]+B[1]),angle=atan2(A[1]-B[1],B[0]-A[0]);
    const ft=(u,y,v)=>[x+u*cos(angle)+v*sin(angle),Y+y,z-u*sin(angle)+v*cos(angle)];
    // Top back to lower front. Its normal points downward toward the lake.
    base.place(x,Y,z,angle,()=>{
       for(const k of either){
          const u=k*L*.49;
          base.trim([u,-.419,-.427],[u,-3.521,2.112],.329,iron);
          base.trim([u,-3.521,2.112],[u,-.658,3.667],.204,brass);
          base.trim([u,-.456,.413],[u,-1.673,3.473],.191,slate)
       }
       base.box(0,-3.43,2.105,L,.316,.352,brass);
       base.box(0,-.628,-.378,L,.363,.339,copper);
       base.lamp(0,-.612,-.424,L*.97,.104,.397,honey,1.423)
    });
    // The contact between shutter and illuminated glass is one surface.
    // At 330 m the two lenses otherwise compete for the same depth value.
    const height=-2.721,depth=2.288;
    for(let k=0;k<4;k++){
       const l=L*((k+.011)/4-.5)*.939,r=l+.23*L;
       const p=(x,u)=>ft(x,-.644+height*u,-.315+depth*u);
       base.plane(p(l,0),p(r,0),p(r,1),p(l,1),k%2?0xffd990:0xffa64b,24,
          [[i+1,0],[i+1.5,0],[i+1.5,1],[i+1,1]]);
       base.trim(p(l,0),p(l,1),.122,brass);
    }
 }
 kit.add(base,'North window · weather hood');
 const u=kit.uniforms.bayLight;
 return phase=>u.value.fromArray(phase.gap)
}

export function watchDesk(kit){
 const root=new T.Group();
 root.position.set(X,Y,Z);root.rotation.y=A;
 root.name='North window · watch';
 kit.group.add(root);
 const phase={pull:0,gap:[0,0,0],age:-10,on:false,showing:false};
 cabin(kit,root);
 const move=slats(kit,root),signal=replies(kit);
 keeper(kit,phase);
 let prior=null,edge=-100;
 kit.changes.push((t,p,camera)=>{
   const yes=kit.api.shift.names;
   if(yes!==prior){edge=prior!==null?t:-100;prior=yes}
   const elapsed=t-edge;
   phase.on=yes;
   phase.age=yes?elapsed:-10;
   phase.pull=yes?blend(elapsed,.029,.672)*(1-blend(elapsed,2.39,.302)):0;
   for(let j=0;j<3;j++){
      const q=blend(elapsed,start[j],lamps[j]-start[j]);
      phase.gap[j]=yes?q:1-q
   }
   root.visible=phase.showing=hypot(p.x-X,p.y-Y,p.z-Z)*(camera.userData.lodScale||1)<93;
   if(root.visible)move(phase);
   signal(phase)
 });
 kit.api.watch=phase
}

// A cutaway on opening the public speaking tube. The body and listener
// stay at the interaction point, and the player's exact heading returns
// when the panel closes. Allow for the panel at the right of the screen.
export function watchView(p,width,height,blocked){
 const [x,z]=pt(-.976,3.891),[u,v]=pt(-.333,-1.138);
 const fov=36,dx=-blocked/width;
 const a=atan2(x-u,z-v)+Math.atan(dx*width/height*Math.tan(fov*PI/360));
 return {x,y:Y+1.748,z,a,b:-.072,fov,scope:true,upright:true,
    listener:{x:p.x,z:p.z,y:p.y,a:p.a,b:p.b}}
}
