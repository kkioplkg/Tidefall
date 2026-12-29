// Crocus, 79. Bulb production above the closed grading room. A diagonal
// span looks down the last bridge. The flying rafters are straight members,
// while the raised beds below step back far enough to see the whole crop.
import {lightwell,crocusRelay,batches,bulbLift} from './crocus-plan.js';
import {Press,metal,concrete,grate,foliage,clear,light,lit,ink,iron,slate,brass,copper,ivory,timber,irisLeaf,irisBloom} from './north-engine.js';
import {sign} from './north-type.js';
import {datum,stamp,stream} from './north-plan.js';
const {sin,cos,PI,hypot,abs,min,max}=Math, sides=[-1,1],tau=2*PI;
const sage=0x69a590,sea=0x26705d,ironwood=0x29393e,
   gum=0xb18262,bone=0xffdb95,saffron=0xff9652,celadon=0x94e6ba,champagne=0xffdfad;
const colors=[0xfcb66f,0xed8785,0xffcf8a,0xf2b4c2,0xd28cda,0xb699f2];
const at=(x,y,z,r,a,l=0)=>[x+r*cos(a),y+l,z+r*sin(a)];
const tip=(v,a,r,h=0)=>at(v[0],v[1],v[2],r,a,h);

const leaves=[[0,.07],[1,.573],[0,1],[0,.632]],lobes=[[.21,.0],[.75,.55],[1,1],[.75,.59]];
function tuft(p,x,y,z,r,rng,hue,show){
 const a=rng()*tau,h=r*(.93+.59*rng()),d=r*(.145+.155*rng());
 const w=at(x,y,z,d,a,h),base=[x,y,z];
 p.plane([x-.024*r,y,z],[x+.024*r,y,z],tip(w,0,.021*r),tip(w,PI,.022*r),0x9bc35d,irisLeaf,leaves);
 for(let i=0;i<(show?7:4);i++){
    const dir=a+2.4*i;
    const len=r*(.41+.461*rng());
    const broad=r*(.092+.109*rng()),rise=h*(.34+.44*rng());
    const k=tip(base,dir,len*.53,rise*.81);
    const v=tip(base,dir,len,rise);
    const l=tip(k,dir+PI/2,broad,-r*.087),m=tip(k,dir-PI/2,broad,-r*.087);
    p.plane(base,l,v,k,0x477858,irisLeaf,leaves);
    p.plane(base,m,v,k,i%2?0x91bf67:0x528d65,irisLeaf,leaves)
 }
 // Closed chalices face the wind. The last petal catches the growing lamp.
 const col=colors[hue%colors.length];
 const shade=colors[max(0,hue-1)];
 const N=show?6:4;
 for(let i=0;i<N;i++){
    const theta=a+i*tau/N;
    const c=r*(.24+.087*rng()),b=c*.815;
    const top=tip(w,theta,c,r*(.41+.19*rng()));
    const u=tip(w,theta+.793,b,r*.23),v=tip(w,theta-.793,b,r*.23);
    p.plane(w,u,top,v,i%2?shade:col,irisBloom,lobes);
    if(show){
       const k=tip(w,theta,c*.58,r*.334);
       p.plane(u,top,v,k,col,irisBloom,[[.667,.46],[1,1],[.782,.598],[.451,.677]])
    }
 }
 if(show){
   const c=tip(w,a,r*.051,r*.455);
   p.trim(w,c,.043*r,lit(saffron,.81),light)
 }
}
function crop(h,d,rng,u,y,v,w,hue,pots=false){
 const D=pots?.49:.834,H=pots?.233:.462;
 h.box(u,y+H/2,v,w,H,D,pots?0xb2694c:ironwood,pots?timber:grate);
 h.box(u,y+H,v,w+.05,.071,D+.071,pots?gum:sage);
 h.box(u,y+H+.057,v,w-.066,.047,D-.061,0x413336,concrete);
 const z=v+D*.5;
 h.box(u,y+H*.72,z+.019,w-.151,.073,.062,brass);
 if(!pots)h.lamp(u,y+.081,z+.024,w-.383,.049,.044,hue===4?0xa89bff:bone,.73);
 const n=Math.max(3,Math.floor(w/(pots?.347:.357)));
 for(let j=0;j<n;j++){
   const x=u+((j+.5)/n-.5)*(w-.11),s=pots?.231:.691;
   tuft(d,x,y+H+.066,v+(rng()-.5)*D*.71,s*(.711+.547*rng()),rng,min(5,hue+(j%5===0?1:0)),pots);
   if(!pots&&j%2===0){
      const L=.169+.083*rng();
      d.box(x,y+H+.15,z+.009,L,.104,.031,0xe8c39d,timber);
      d.box(x,y+H+.15,z+.028,L*.62,.024,.008,iron)
   }
 }
}


// In a window frame, a box of fresh cuttings passes over the three
// watching scales. Closed glazing stays behind the walking margin.
function showhouse(o,plan,kit){
 const {x,z,yaw,width,point}=plan,L=width*.5;
 const {b,h}=o;
 const rng=stream(stamp(b.key,87,6));
 const show=new Press(),fine=new Press(),film=new Press();
 const local=(p,draw)=>p.place(x,datum,z,yaw,draw);
 local(h,()=>{
    h.box(0,2.001,-3.229,width+.03,3.236,.206,0x1e2931,grate);
    h.box(0,.492,-1.553,width,.088,3.34,0x39303a,timber);
    h.box(0,3.521,-1.579,width,.085,3.26,0x466969);
    for(const s of sides){
      h.box(s*(L-.103),2.121,-1.599,.232,3.297,3.32,sea,concrete);
      h.box(s*(L-.193),2.139,.061,.362,3.382,.445,copper);
      h.box(s*(L-.198),2.083,.309,.089,2.73,.069,brass)
    }
    for(const sign of [-1,1]){
       const pos=sign*(L-2.591);
       h.box(pos,3.327,-.498,4.472,.135,.356,iron);
       h.lamp(pos,3.238,-.497,4.172,.059,.259,bone,1.486);
       h.lamp(pos,2.29,-3.078,4.518,.079,.121,saffron,.72)
    }
    h.box(0,.58,.056,width+.061,.21,.31,ironwood);
    h.box(0,.735,.049,width-.151,.092,.26,gum);
    h.box(0,3.346,.104,width+.017,.392,.479,0x274443);
    h.lamp(0,3.125,.158,width-.613,.069,.14,champagne,1.06);
    h.box(0,4.055,.139,width-.131,1.21,.517,0x1a313b,grate);
    for(const s of sides)for(let i=0;i<3;i++){
       h.lamp(s*5.511,3.682+i*.368,.408,5.04,.069,.066,i===1?saffron:bone,i===1?.79:.32)
    }
    sign(h,'crocus',0,4.162,.747,5.517,0,1.258,ironwood,brass)
 });
 const back=[point(-L,-3.122),point(L,-3.122)];
 o.screens(back,datum+.52,datum+3.54);
 local(show,()=>local(fine,()=>{
    for(let j=-4;j<=4;j++){
       const u=j*1.791;
       const w=1.733;
       show.lamp(u,2.678,-3.066,w-.283,.662,.062,j%2?0x965441:0x985d3e,.618);
       for(const y of [2.34,2.926])fine.box(u,y,-2.936,w,.055,.122,brass);
       for(const k of [-1,1])fine.box(u+k*.443,2.65,-2.943,.068,.661,.132,copper);
       show.lamp(u,3.398,-1.596,1.325,.043,.122,j%2?champagne:bone,1.52);
       show.box(u,1.187,-2.61,w,1.251,.859,0x5f3f35,timber);
       show.box(u,1.808,-2.559,w+.032,.169,.995,0x976642,timber);
       for(let k=0;k<4;k++){
          show.box(u,1.665-.297*k,-2.16,1.623,.218,.129,gum,timber);
          fine.box(u,1.666-.297*k,-2.071,.362,.109,.041,ink);
          fine.box(u,1.66-.297*k,-2.036,.302,.043,.04,brass)
       }
       show.box(u,2.716,-2.817,.08,1.675,.157,ironwood);
       for(let k=0;k<6;k++){
          const a=u-.711+k*.306;
          const z=-2.54+rng()*.126;
          show.cylinder(a,2.069,z,.128,.38,0xa96543,timber,7);
          show.cylinder(a,2.251,z,.136,.041,gum,metal,7);
          tuft(fine,a,2.277,z,.212+.14*rng(),rng,Math.floor(rng()*5),true)
       }
    }
    for(let j=0;j<8;j++){
       const u=(j-3.5)*2.095;
       for(const k of [0,1,2]){
          if((j===3||j===4)&&k!==2)continue;
          const y=.742+.386*k,z=-.496-.55*k;
          if(k)show.box(u,(.584+y)/2,z,1.986,y-.548,.471,0x385347,grate);
          crop(show,fine,rng,u,y,z,1.973,[3,1,4,0,0,4,2,3][j],true)
       }
    }
    for(let i=-4;i<=4;i++){
       const x=i*2.095+(i===0?.529:0);
       show.box(x,1.905,-.046,.096,2.397,.16,i%2===0?brass:ironwood);
       fine.box(x,2.066,.047,.021,2.028,.029,champagne)
    }
    // Three brass scales and their crown pans balance this evening’s bulbs.
    for(const y of [.84,2.517])show.box(0,y,-.092,width-.257,.043,.122,0x699288);
    show.box(0,.748,-.69,3.14,.407,.909,0x294449,timber);
    show.box(0,1.028,-.688,3.255,.158,1.027,copper);
    for(const j of [-1,0,1]){
       const u=j*1.084;
       show.box(u,1.192,-.635,.896,.133,.611,ironwood);
       show.disk(u,1.598,-.671,.364,.344,copper,metal,30);
       show.disk(u,1.598,-.462,.317,.101,brass,metal,30);
       show.disk(u,1.598,-.397,.272,.041,0x233545,metal,30);
       for(let a=-12;a<=12;a++){
          const t=a*.159;
          const p=r=>[u+r*sin(t),1.598+r*cos(t),-.371];
          fine.trim(p(a%4?.201:.18),p(.248),a%4?.008:.017,lit(bone,1),light)
       }
    }
 }));
 local(film,()=>film.panel(0,1.958,-.038,width-.49,2.369,1,0x655b47,clear));
 kit.add(show,'Crocus · seed library',92);
 kit.add(fine,'Crocus · sorting table',47);
 kit.add(film,'Crocus · glass counter',113,true);
 const pool=point(0,1.421);
 kit.pool(...pool,bone,10.681,9.617,.713);
 kit.shadow(x,z,12.886,3.693,-yaw,.693)
}

// The brass disk in the newly opened corner is flush with the paving.
function scaleSwitch(kit,o,plan){
 const relay=crocusRelay();
 const {yaw,x,z,point}=plan;
 const mark=point(0,6.736);
 const frame=new Press(),T=new Press();
 frame.place(mark[0],datum+.029,mark[1],yaw,()=>{
    frame.cylinder(0,.004,0,.841,.009,ironwood,metal,48);
    frame.ring(0,.013,0,.787,.036,brass,metal,48,5,'y');
    frame.ring(0,.018,0,.643,.013,lit(champagne,1.048),light,48,4,'y');
    for(let i=-1;i<=1;i++){
       const s=sin(i*.684),c=cos(i*.684);
       const p=(u,v)=>[u*c+v*s,.026,u*s-v*c];
       frame.q(p(0,.049),p(.119,.314),p(0,.558),p(-.119,.314),lit(batches[i+1].ink,.916),light)
    }
    for(let i=-10;i<=10;i++){
       const a=tau*i/32;
       frame.trim([sin(a)*.689,.023,cos(a)*.689],[sin(a)*.735,.023,cos(a)*.735],.012,brass)
    }
 });
 frame.place(x,datum+.014,z,yaw,()=>{
   for(const s of sides){
      for(let i=0;i<5;i++){
         const u=s*(1.07+i*.809),v=6.736-.168*i*i;
         frame.profile(u,.015,v,.588,.017,.056,brass,metal,s*.262*i);
         frame.profile(u,.016,v+.19,.146,.02,.044,lit(bone,.758),light,s*.262*i)
      }
   }
 });
 kit.add(frame,'Crocus · three colours',68);
 // These meshes have local geometry. Distance is measured from the shop,
 // never from a mesh's untransformed box at the origin.
 const make=(p,id,u,y,v)=>{
   const mesh=kit.add(p,'Crocus · '+id,Infinity,false,{moving:true});
   const a=point(u,v);
   mesh.rotation.order='YXZ';mesh.rotation.y=yaw;
   mesh.position.set(a[0],y+datum,a[1]);
   return mesh
 };
 const rigs=batches.map(({ink:tint,turn},i)=>{
    const u=(i-1)*1.084;
    const dial=new Press(),plate=new Press(),lamp=new Press();
    dial.trim([0,-.057,0],[0,.217,0],.021,lit(tint,1.42),light);
    dial.tri([0,.241,.016],[-.024,.17,.016],[.024,.17,.016],lit(tint,1.228),light);
    dial.disk(0,-.076,.015,.027,.019,brass,metal,12);
    dial.disk(0,0,.014,.039,.026,brass,metal,14);
    const hand=make(dial,'balance '+i,u,1.598,-.345);
    plate.cylinder(0,-.102,0,.064,.236,brass,metal,10);
    plate.cylinder(0,.017,0,.389,.063,brass,metal,24);
    plate.ring(0,.067,0,.376,.021,lit(tint,.644),light,24,5,'y');
    for(let j=0;j<5;j++){
       const x=.218*sin(j*1.78),z=.237*cos(j*1.78);
       const tint0=j%2?gum:0xd5985f;
       plate.turn(x,0,z,[[.003,.047],[.079,.056],[.104,.091],[.098,.161],[.065,.216],[.029,.238],[.017,.265],[.005,.269]],tint0,timber,9,'y');
       plate.trim([x,.244,z],[x+.03*sin(j),.312+(j%2)*.035,z+.016],.031,0x729247,foliage);
       plate.trim([x,.241,z],[x-.043,.275,z+.012],.016,0x99ac6b,foliage)
    }
    const pan=make(plate,'pan '+i,u,2.143,-.672);
    lamp.ring(0,0,0,.307,.014,lit(tint,1.715),light,32,5,'z');
    lamp.lamp(0,-.407,.087,.618,.047,.069,tint,1.107);
    // A pilot light can be seen from right up against the shop glass, even
    // when the upper galleries disappear above the player's field of view.
    const bay=plan.spans[i];
    lamp.lamp(bay.u-u,1.521,.55,4.413,.086,.078,tint,1.697);
    const A=bay.u-u,F=bay.eave-1.598;
    for(const s of sides){
       lamp.trim([A,F+1.207,1.589],[A+s*2.513,F-.074,1.589],.113,lit(tint,1.871),light);
       lamp.trim([A+s*2.536,F-.113,1.368],[A+s*2.536,4.189,1.041],.077,lit(tint,1.163),light)
    }
    lamp.sphere(A,F+.516,1.482,.167,lit(tint,1.781),light,11,1.829,1.007);
    const ring=make(lamp,'dial lamp '+i,u,1.598,-.372);
    return {hand,pan,ring,turn}
 });
 const sweep=new Press();
 // Each span carries a lamp on twin rails between the
 // plant tops and the inner face of the sloping roof.
 sweep.box(0,0,0,4.709,.128,.165,brass);
 for(const s of sides){
   sweep.box(s*2.099,.149,0,.11,.31,.148,sage);
   sweep.box(s*2.105,.28,.021,.319,.146,.32,iron);
 }
 const heads=plan.spans.map((s,i)=>make(sweep,'light bridge '+i,0,0,0));
 const glows=batches.map(({ink:c},i)=>{
    const bar=new Press();
    bar.lamp(0,-.119,.023,4.492,.133,.131,c,1.876);
    bar.lamp(0,-.188,.027,4.327,.033,.188,ivory,2.1);
    for(const s of sides)bar.sphere(s*2.313,0,.102,.089,lit(c,2.191),light,9);
    return make(bar,'cultivation light '+i,0,0,0)
 });
 for(const {u,eave,ridge}of plan.spans){
    for(const s of sides)T.place(x,datum,z,yaw,()=>{
       const X=u+s*2.092;
       const p=[X,eave-.517,1.028],b=[X,ridge-.517,-8.186];
       T.trim(p,b,.063,brass);
       T.trim([p[0],p[1]+.1,p[2]],[b[0],b[1]+.1,b[2]],.036,ironwood)
    })
 }
 kit.add(T,'Crocus · light carriage rails',94);
 kit.api.local.push({id:'bulbs',at:mark,
    near:p=>{
      const u=(p.x-x+p.z-z)*Math.SQRT1_2,v=(x-p.x+p.z-z)*Math.SQRT1_2;
      return p.y<datum+3.15&&abs(u)<2.753&&v>.118&&v<8.083
    },
    prompt(t){const q=relay.read(t);return q.busy?'看秤针和上方的花灯':'称一盘球茎　·　'+batches[q.next].name},
    state:relay.read,use(t,audio){
       const [story,i]=relay.weigh(t);
       if(i!=null){
          const tray=rigs[i].pan.position,head=heads[i].position;
          audio?.startMachine?.('pan',t,tray.toArray(),head.toArray(),bulbLift)
       }
       return [story]
    }});
 kit.api.crocus={mark,plan,read:relay.read,rigs,heads,glows};
 kit.changes.push((t,p,camera)=>{
    const dist=hypot(p.x-x,p.z-z,p.y-datum)*(camera.userData.lodScale||1);
    for(const {hand,pan,ring} of rigs){hand.visible=pan.visible=dist<72;ring.visible=false}
    if(dist>129){for(const h of heads)h.visible=false;for(const g of glows)g.visible=false;return}
    const q=relay.read(t);
    for(let i=0;i<3;i++){
       const rig=rigs[i],k=q.loads[i];
       rig.hand.rotation.z=1.677-rig.turn*k;
       rig.pan.position.y=datum+2.143-.094*k;
       rig.ring.visible=dist<92&&q.picked===i&&q.age>.098;
       glows[i].visible=i===q.picked&&q.age>.423
       const head=heads[i],bay=plan.spans[i];
       const run=q.picked===i?q.light:q.previous===i?max(0,1-q.age*.82):0;
       const t2=sin(run*PI*.5),travel=.047+.687*t2*t2;
       const v=1.028-travel*9.214;
       head.position.set(x+(bay.u-v)*Math.SQRT1_2,datum+bay.eave-.8+(bay.ridge-bay.eave)*travel,z+(bay.u+v)*Math.SQRT1_2);
       head.visible=true;
       glows[i].position.copy(head.position)
    }
 })
}


// A run of service steps and a bed share each rise. Shelves climb high
// enough for a walker on the bridge to see petals above the one in front.
function rafters(o,span,p){
 const {deck:h,membrane:g,wires:q,fore,botanic}=p;
 const {u,w,id,eave,ridge,top}=span;
 const k=w*.5,foot=5.57,back=-8.18,front=1.02;
 const seed=stream(stamp(o.b.key,id+16,294));
 const stepH=id===0?1.388:1.143;
 const floor=5.628;
 // Water drains towards the bridge into the two copper gutters.
 function roof(x,t){
    const y=(1-t)*(eave+(1-abs(x/k))*1.269)+t*(ridge+(top-ridge)*(1-abs(x/k)));
    return [x+u,y,front+(back-front)*t]
 }
 for(let i=0;i<7;i++){
    const z=-.134-i*1.125,H=floor+i*stepH;
    h.box(u,(5.38+H)*.5,z,w-.055,H-5.38,1.162,0x265552,grate);
    h.box(u,H,z,w+.041,.126,1.191,0x806947);
    // Parapet lip is kept behind the blossoms.
    const colors=id<0?[4,3,4,2,3,4,0]:id===0?[0,2,1,0,1,0,1]:[3,1,4,3,2,4,3];
    crop(h,botanic,seed,u,H+.084,z,w-.421,colors[i]);
    fore.box(u,H+.699,z,w-.594,.527,.696,i%4?0x537445:0x466a45,foliage);
    for(const s of sides){
       const x=u+s*(k-.196);
       h.box(x,H+.208,z,.172,.287,1.201,sea);
       q.box(x,H+.49,z,.123,.521,1.094,brass,grate);
       q.lamp(x,H+.81,z,.077,.176,.166,champagne,.947)
    }
 }
 for(const s of sides){
    const X=u+s*k;
    const leg=roof(s*k,0),end=roof(s*k,1);
    h.beam(leg,end,.168,.237,sea);
    h.beam([X+s*.119,leg[1]+.084,front],[X+s*.119,end[1]+.084,back],.077,.09,brass);
    h.beam([X-s*.101,leg[1]+.05,front],[X-s*.101,end[1]+.05,back],.068,.045,lit(bone,.714),light);
    h.box(X,foot+.5*(leg[1]-foot)-.048,.687,.14,leg[1]-foot+.117,.209,sage);
    h.trim([X,foot+.06,.264],leg,.156,sea);
    h.trim([X,foot+.15,-1.6],[X,leg[1]-.163,.413],.088,brass);
    // Shallow bar-stock trusses in a vertical plane along each glazing bar.
    h.trim([X,leg[1]-.59,front],[X,end[1]-.86,back],.132,ironwood);
    for(let j=0;j<6;j++){
       const l=roof(s*k,j/6),r=roof(s*k,(j+1)/6);
       const low=[X,(l[1]+r[1])/2-.812,(l[2]+r[2])/2];
       q.trim(l,low,.069,brass);
       q.trim(r,low,.069,brass);
       if(j%2===0){
         const y=5.418+stepH*(.118+1.361*j);
         h.trim([X,y,l[2]],l,.136,sea)
       }
    }
    if(id===s){
       g.q([X,foot,.698],[X,foot,back],end,leg,0x94bdbf,clear);
       h.trim([X,foot-.13,back],end,.293,sea);
       h.trim([X,foot,back],[X,foot,.742],.176,brass);
       h.trim([X,foot,.699],[X,end[1]-3.48,back],.182,0x739b85)
    }
    // The front gable is an open shade, no pane over the flowers.
    const crest=roof(0,0);
    h.beam(leg,crest,.179,.186,brass);
    h.trim(tip(leg,PI/2,.074,-.101),tip(crest,PI/2,.074,-.101),.084,lit(champagne,1.693),light);
    if(s===1)h.trim(crest,roof(0,1),.138,brass);
    g.q(leg,crest,roof(0,1),end,0x89bdc9,clear);
    const centre=s*k*.5;
    q.trim(roof(centre,0),roof(centre,1),.091,sage);
    for(let i=1;i<=6;i++){
       const p=roof(0,i/6),r=roof(s*k,i/6);
       h.trim(p,r,i%2?.072:.114,i%2?0x396761:0x879689);
       if(!(i%2))q.trim([p[0],p[1]-.098,p[2]],[r[0],r[1]-.098,r[2]],.051,lit(bone,.423),light);
    }
 }
 // Rain chains break up the reflected verticals.
 // The rail terminates at the rear air plenum. Seat the high end of
 // every beam on a tie even where the lantern clears the podium parapet.
 const v=roof(0,0),cap=roof(0,1);
 h.box(u,15.984,-9.402,w-.057,.28,3.063,ironwood,grate);
 for(const s of sides){
    const end=roof(k*s,1),a=[u+k*s,16.02,-8.234];
    const tip=[u+k*s,end[1],-10.973];
    h.trim(a,end,.183,sage);
    h.trim(end,tip,.234,brass);
    h.trim(tip,a,.216,sea);
    h.trim(cap,end,.159,brass);
    h.trim([u,cap[1],-10.995],tip,.18,sage);
    g.q(cap,end,tip,[u,cap[1],-10.995],0x61999a,clear)
 }
 h.trim(cap,[u,cap[1],-10.995],.206,brass);
 for(let i=0;i<4;i++){
    const yt=ridge-.547-.296*i;
    if(yt>16.15)h.box(u,yt,back-.139,w-.266,.131,.271,0x547977)
 }
 q.cylinder(u,v[1]-.287,front,.035,.585,brass,metal,6);
 q.sphere(u,v[1]-.716,front,.105,lit(bone,1.284),light,9,1.97,.789)
}


// In winter the centre sheets fold down to cover the chimney. The wings
// are triangulated standing-seam panels on ribs, not curved glazing.
function sails(h,g,q,peak){
 const low=peak-5.116,plinth=-12.396;
 const W=13.676;
 const P=(s,i,t)=>{
   const x=[.048,3.762,6.499,10.445,W][i]*s;
   const y=peak+[1.38,-2.28,-3.876,-2.63,-.716][i]-t*[2.783,1.45,.52,1.39,2.85][i];
   const z=[-9.921,-10.239,-10.623,-10.61,-9.716][i]-t*[9.171,8.696,7.727,7.091,5.987][i];
   return [x-t*s*[0,.631,1.216,1.282,1.662][i],y,z]
 };
 const top=[0,peak+1.364,-9.91],hinge=[0,low+.196,plinth];
 for(const s of sides){
   for(let i=0;i<4;i++){
      const a=P(s,i,0),b=P(s,i+1,0),c=P(s,i+1,1),d=P(s,i,1);
      g.tri(a,b,c,i%2?0x7895a5:0x869390,clear);
      g.tri(a,c,d,i%2?0x7a927a:0xa3917b,clear);
      h.beam(a,b,.238,.32,0xb8b293);h.beam(d,c,.221,.339,sea);
      h.trim(a,d,.19,sage);
      h.trim(tip(a,PI/2,.164,-.063),tip(b,PI/2,.164,-.063),.096,lit(champagne,1.172),light);
      for(let j=1;j<4;j++){
         const t=j*.25;
         h.trim(P(s,i,t),P(s,i+1,t),.116,i%2?brass:ironwood)
      }
      const y0=low+.073;
      const l=[a[0],y0,plinth],r=[b[0],y0,plinth];
      if(i===0||i===3){
        h.tri(a,b,r,0x224543,grate);
        h.tri(a,r,l,0x244444,grate);
        for(let u=0;u<5;u++){
           const t=(u+.86)/6;
           const point=p=>[p[0],y0+(p[1]-y0)*t,plinth+(p[2]-plinth)*t+.074];
           q.trim(point(a),point(b),.106,0x9e744b)
        }
      }else{
         h.trim(l,b,.172,sea);
         q.trim(r,a,.126,brass);
         g.q(a,b,r,l,0x86864c,clear)
      }
      h.trim(l,a,.249,sea);
      if(i===3){
        h.trim([s*11.1,low+.041,-14.93],b,.31,sea);
        h.trim(b,c,.23,sage);
        h.trim([s*10.2,low-.06,-16.334],c,.209,sea);
        h.trim([s*12.3,low-.056,plinth],b,.214,brass)
      }
   }
 }
 h.trim(hinge,top,.297,brass);
 h.lamp(0,low+1.136,-11.83,.139,2.269,.128,bone,1.274)
}
function cheeks(h,q,g,green,rng){
 for(const s of sides){
    // Two levels of blower decks flare out under the high roof.
    for(let i=0;i<3;i++){
       const x=s*(10.739+1.138*i),z=[-8.311,-9.38,-10.148][i];
       const h0=5.477+1.023*i,h1=21.44+2.35*i;
       h.box(x,.5*(h0+h1),z,.341,h1-h0,.521,sea);
       h.box(x,.5*(h0+h1),z+.255,.161,h1-h0,.153,gum);
       h.lamp(x,(h0+h1)*.5,z+.353,.071,h1-h0-.55,.068,i%2?celadon:bone,.86);
       h.trim([x,h1,z],[x+s*.79,h1+3.265,z-2.627],.262,sage);
       h.trim([x,h0,z],[x+.716*s,h0-1.031,z-1.101],.268,sage)
    }
    for(let i=0;i<4;i++){
       const Y=7.263+i*4.712,W=4.633+1.524*i,U=(8.347+W*.5)*s;
       const back=i<3?-8.75:-11.242,front=-4.391-.709*i;
       const depth=front-back;
       h.box(U,Y,back+depth*.5,W,.274,depth,ironwood,grate);
       h.box(U,Y+.113,front,W+.109,.332,.433,0xaa8860);
       h.lamp(U,Y+.05,front+.232,W-.179,.066,.056,champagne,.776);
       const M=front-.482;
       h.box(U,Y+.566,M,W-.342,.618,.971,0x496961,grate);
       green.box(U,Y+1.054,M,W-.485,.594,.802,i%2?0x5c9049:0x507654,foliage);
       for(const e of sides){
          const f=U+e*(W*.5-.229);
          h.trim([f,Y-.768,back],[f,Y-.151,front],.176,sea);
          h.box(f,Y+.647,M-.63,.131,.966,.14,brass)
       }
       for(let j=0;j<Math.floor(W*2.21);j++){
          const x=U-W*.5+.363+(W-.687)*(j+.5)/Math.floor(W*2.21);
          const b=Y+1.174+.162*rng(),r=.551+.551*rng();
          tuft(q,x,b,M+rng()*.258,r,rng,(i+j*3)%5,false);
          if(j%3===0){
            for(let t=0;t<7;t++){
              const a=x+.098*sin(t*.881),y=Y+1.061-t*.279,v=M+.821;
              const w=.093+rng()*.237;
              q.plane([a,y,v],[a-w,y+.202,v+.093],[a+.019,y-.457,v+.161],[a+w*.581,y-.124,v+.121],j%2?0x739e63:0x5a963e,irisLeaf,leaves)
            }
          }
       }
    }
 }
}

// Warm air from the three spans rises into the spine. Two vent fins on
// the roof turn the wide elevation into a narrow silhouette from the south.
function ridge(o,plan,kit){
 const {h,base,top}=o;
 const {x,z,yaw,low,mid,crown,spans}=plan;
 const A=datum+17.29,B=datum+25.18,H=top-5.114;
 o.tower(low,base,A,0x2b5048,{edge:0x477a75,plate:ironwood,step:.072});
 o.tower(mid,A,B,0x324949,{edge:0x9ebfb1,plate:0x3b5547});
 o.tower(crown,B,H,0x214844,{edge:sage,plate:slate,mark:.559,strip:bone});
 const plant=new Press(),ice=new Press(),detail=new Press(),green=new Press(),cropBed=new Press();
 const inside=(form,callback)=>form.place(x,datum,z,yaw,callback);
 // High yoke: two gable vents carry louvres rather than a flat service lid.
 inside(plant,()=>inside(ice,()=>inside(detail,()=>inside(green,()=>{
    sails(plant,ice,detail,top-datum);
    cheeks(plant,detail,ice,green,stream(stamp(o.b.key,169,328)))
 }))));
 // A fan-shaped copper drip tray under the three eaves.
 inside(plant,()=>{
    plant.box(0,5.431,.077,16.763,.332,1.879,sea);
    plant.box(0,5.66,.181,16.842,.146,1.977,brass);
    plant.lamp(0,5.393,1.042,16.656,.067,.047,bone,.628);
    for(let j=-5;j<=5;j++){
       const x=j*1.61;
       plant.trim([x,4.741,.052],[x,5.341,.887],.093,brass)
    }
    for(let k=0;k<10;k++){
       const u=(k-4.5)*1.636;
       plant.box(u,5.673,1.127,1.466,.091,.087,ironwood)
    }
 });
 // Each batch gets the same transform once. Mix opaque structure, fine
 // fittings and thin glazing without allocating a renderer per flower.
 const at=[plant,detail,ice,green,cropBed];
 function assembly(i){
   if(i===at.length){
      for(const bay of spans)rafters(o,bay,{deck:plant,membrane:ice,wires:detail,fore:green,botanic:cropBed});
      return
   }
   inside(at[i],()=>assembly(i+1))
 }
 assembly(0);
 kit.add(plant,'Crocus · folded roof',528);
 kit.add(detail,'Crocus · copperwork',113);
 kit.add(green,'Crocus · rising beds',308);
 kit.add(cropBed,'Crocus · harvest',113);
 kit.add(ice,'Crocus · greenhouse',526,true);
 for(let i=0;i<2;i++){
    const a=[low,mid][i],y=[A,B][i];
    for(const edge of [3,4,6,7]){
       const p=a[edge],t=a[(edge+1)%8];
       if(hypot(p[0]-t[0],p[1]-t[1])>1.125)h.strip(p,t,y+.348,.516,.657,sea,foliage)
    }
 }
}
export function crocusSlope(o,kit){
 const plan=lightwell(o.b);
 showhouse(o,plan,kit);
 ridge(o,plan,kit);
 scaleSwitch(kit,o,plan)
}
