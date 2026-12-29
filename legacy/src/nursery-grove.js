import {Mill,teal,dark,iron,glaze,copper,brass,patina,walnut,clay,burgundy,pale,ivory,pearl,ice,cyan,
 flat,metal,wood,ceramic,tile,glass,plant,petal,bark,blade,light,shade,water,porcelain,filament,bright,S,tau,PI,nudge,mix} from './nursery-base.js';
import {random} from './sky.js';

const {sin,cos,sqrt,abs,min,max,pow,atan2}=Math;
const forest=[0x155c4a,0x428862,0x228052,0x98b953,0x24514a,0x2c9163];
const azure=[0x295d65,0x317466,0x266a7b,0x36a67e,0x478e7b,0x283e62];
const longleaf=[0x619544,0x468e4b,0x3a7846,0x91bc4e,0x61a55e,0x297455];
const mulberry=[0x863d5e,0xc05c53,0xbb454a,0xd07962,0x7a445e,0xb66e63];
export const green=[forest,azure,longleaf,mulberry];
function patch(o,rows,cols,make,c,k){
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
    const u=j/cols,v=i/rows;
    const P=make(u,v);
    o.move=P[3]||[0,0,0];
    const a=o.point([P[0],P[1],P[2]],P[4]||c,k,u,v+(P[5]||0));
    if(i&&j)o.f.push(a-cols-2,a-cols-1,a,a-cols-2,a,a-1)
 }
 o.move=[0,0,0]
}
// Leaves bend about a raised central rib. The twinned strips are separate
// front and back light receivers rather than alpha-mapped foliage cards.
export function frond(o,x,y,z,a,R,H,w,sag,c,droop=0,m=4,motion=.005){
 const C=cos(a),S=sin(a);
 patch(o,m,2,(u,v)=>{
    const k=u*2-1;
    const t=v*R;
    const amp=.013+pow(max(0,sin(PI*pow(v,.89))),.74);
    const l=k*amp*w;
    const bend=sag*sin(PI*v)-v*v*v*droop;
    const crook=.14*w*amp*sin(a+v*3);
    const depth=l*sin(a*1.151)*.41;
    return [x+t*C-(l+crook)*S,y+H*v+bend+depth-abs(l)*.247,z+t*S+(l+crook)*C,[motion*v,0,0]]
 },c,plant)
}
export function clump(o,P,size,dice,kind=0,count=13,wide=1,habit=1){
 const [x,y,z]=P,colors=green[kind];
 for(let j=0;j<count;j++){
    const angle=j*2.399963+dice()*.424;
    const h=(j+.5)/count;
    const length=(.64+dice()*.39)*size;
    const R=(.15+.59*(1-h))*length*wide;
    const H=habit*(.259+h*.73)*length;
    const w=(.052+.075*dice())*length*(kind===1?1.38:.9);
    frond(o,x+.077*size*cos(angle),y,z+.077*size*sin(angle),angle,R,H,w,.192*length,
       colors[(dice()*colors.length)|0],.197*length*(1-h),size>.75?5:3,size*.013);
 }
}
export function pot(o,x,y,z,r,h,c,detail=false){
 const t=o;
 t.turn(x,y,z,[[r*.711,0],[r*.781,h*.085],[r*.861,h*.22],[r*.952,h*.844],
    [r*1.024,h*.89],[r,h],[r*.853,h],[r*.813,h*.871]],c,ceramic,detail?18:11,'y');
 t.cylinder(x,y+h*.905,z,r*.87,.021,0x302226,flat,detail?16:10);
 if(detail){
   t.ring(x,y+h*.806,z,r*.951,.0091,brass,metal,17,5,'y');
   t.ring(x,y+h*.058,z,r*.775,.0092,copper,metal,16,4,'y')
 }
}
export function tendril(o,p,length,r,dice,colors=forest){
 const [x,y,z]=p,segs=Math.ceil(length*6);
 const angle=dice()*tau;
 const pts=Array.from({length:segs+1},(_,j)=>{
    const t=j/segs;
    return [x+sin(t*6+angle)*r*.79,y-length*t,z+cos(t*5.49+angle)*r*.74]
 });
 o.pipe(pts,.011,colors[1],plant,segs,4,.004);
 for(let j=0;j<segs;j++){
    const [u,h,v]=pts[j];
    const a=angle+j*2.399,sc=.08+.161*dice();
    frond(o,u,h,v,a,sc,-sc*.77,sc*.4,.038,colors[j%colors.length],0,3)
 }
}
export const bloomPalettes=[
 [0x5a98ee,0x68e9f7,0xe1fbff,0xffe58c],
 [0xd33849,0xfe695f,0xffc9a5,0xffce54],
 [0xd8740b,0xfab52d,0xffe387,0xffeab0],
 [0xa552b7,0xf19ab6,0xffe0c2,0xffdb89]
];
// A bloom contains two concentric sets of tepals. Each strip carries its
// closed pose as a delta from the open shape. Light travels down the actual
// inflorescence and never changes the location at which a flower is attached.
export function blossom(o,P,scale,a,tilt,id,level=0,rich=true){
 const [x,y,z]=P;
 const C=cos(a),A=sin(a),s=sin(tilt),c=cos(tilt);
 const pal=bloomPalettes[id],rank=2*Math.min(178,Math.round(level*256));
 const v0=(u,h,v)=>[x+scale*(C*u+A*(h*s+v*c)),y+scale*(h*c-v*s),z+scale*(-A*u+C*(h*s+v*c))];
 const macro=rich==='macro';
 const bandCount=rich?2:1;
 const petals=rich?[6,5,macro?13:10,5][id]:5;
 for(let layer=0;layer<bandCount;layer++)for(let j=0;j<petals;j++){
   const rad=(j+layer*.5)*tau/petals+(macro?(id===1?-.26:.51):0),dx=cos(rad),dz=sin(rad);
   const size=(layer?.63:1)*(.96+.13*cos(j*7+a));
   const w=(id===2?.167:id===1?.374:.276)*size;
   const tint=(rich||j%2===0)?pal[layer]:pal[1];
   const col=[bright(pal[0],.325),bright(pal[0],.693),bright(tint,.731),bright(pal[1],.762),bright(pal[2],.724)];
   patch(o,macro?11:rich?4:2,macro?8:2,(u,v)=>{
     const k=u*2-1,amp=pow(max(0,sin(PI*pow(v,.961))),id===1?.59:.91);
     const edge=macro?pow(abs(k),1.8):0;
     const rib=macro?cos(v*6.2+j*2.647)*.117:0;
     const l=k*w*(.01+amp+(id===1?.281*pow(v,5):0))*(1+rib+edge*.049*sin(v*15.2+j));
     const cleft=macro&&id===1?.063*(cos(PI*k)+1.16)*.5*pow(v,3):0;
     const reach=size*(.056+v*(macro?.999:.93)-cleft);
     const roll=macro?(.038*cos(j*3.37+v*7.+k*2.82)+.062*edge*sin(v*8.4+j*1.04))*v:0;
     const h=(.29*sin(PI*v*.87)+.103*v+layer*.611*v+roll)*size+(.071*abs(k)+edge*.044)*amp;
     const arch=id===1?.096*v*edge*amp:0;
     const bud=(.04+.291*amp)*size;
     const Q=v0((reach+arch)*dx-l*dz,h,(reach+arch)*dz+l*dx);
     const B=v0(bud*dx-l*.47*dz,1.003*v*size,bud*dz+l*.47*dx);
     return [...Q,[B[0]-Q[0],B[1]-Q[1],B[2]-Q[2]],col[Math.round(v*4)],rank]
   },tint,petal)
 }
 // The centre is linked to the same bloom, even while opening.
 const tip=v0(0,.507,0);
 if(macro)for(let j=0;j<(id===2?26:16);j++){
   const q=j*2.399963,rr=id===2?.178+.075*cos(j*3.142):.229+.051*sin(q*3),hh=id===2?.334+.071*cos(j*2):.506+.067*sin(j*11);
   const p=v0(rr*cos(q),hh,rr*sin(q));
   o.pipe([v0(.066*cos(q),.109,.066*sin(q)),v0(.169*cos(q),hh*.62,.169*sin(q)),p],.0027,0xe8a340,porcelain,6,5,.0012);
   o.sphere(...p,id===2?.0091:.0087,j%3?pal[3]:0xdc7621,porcelain,8,1.23);
 }
 patch(o,macro?8:2,macro?18:rich?8:5,(u,v)=>{
    const radius=(macro?.136:.158)*max(.001,sin(PI*v));
    const p=v0(radius*cos(tau*u),.213+.277*v,radius*sin(tau*u));
    return [...p,[0,0,0],macro?bright(v<.7?0x933722:pal[3],.497):null,rank]
 },bright(pal[3],.81),filament);
 return tip
}
export function shadow(o,x,y,z,w,d){
  const i=o.point([x-w,y,z-d],0xffffff,shade,-1,-1);
  o.point([x+w,y,z-d],0xffffff,shade,1,-1);o.point([x+w,y,z+d],0xffffff,shade,1,1);o.point([x-w,y,z+d],0xffffff,shade,-1,1);
  o.f.push(i,i+1,i+2,i,i+2,i+3)
}
function glasshouse(tree,flora,blooms,fine,casts,dice,points){
 const x=-5.18,z=-2.919;
 // Shallow pool. The old cistern is reused as a planter with a concentric
 // overflow channel, copper scuppers and radial steel stays.
 for(const [r,h,t,c,k] of [[3.03,.113,.17,dark,ceramic],[2.91,.225,.105,copper,metal],[2.84,.301,.154,patina,metal],[2.721,.36,.12,0x153a40,water],[1.208,.488,.267,copper,metal],[1.128,.634,.147,0x382721,flat]]){
    tree.cylinder(x,h,z,r,t,c,k,54)
 }
 for(const [k,r]of [1.174,1.369,1.912,2.688,2.949].entries())
    tree.ring(x,k===0?.593:k===4?.267:.426,z,r,.022,k===2?bright(ice,.732):brass,k===2?light:metal,58,5,'y');
 for(let j=0;j<24;j++){
    const a=j*tau/24,at=(r,y)=>[x+r*cos(a),y,z+r*sin(a)];
    tree.rail(at(1.136,.507),at(2.738,.434),.031,brass,metal);
    if(j%3===0)tree.sphere(...at(2.41,.494),.071,bright(ice,1.72),light,8,.66);
    const p=at(.891,.669);
    clump(flora,p,.69+dice()*.746,dice,j%3,9,.728);
 }
 const trunk=0x684034;
 const stem=(pts,r,b,k=trunk,n=10)=>tree.pipe(pts,r,k,bark,n,r>.072?9:5,b);
 // Twist originates in the roots, while the glazing and steel stay plumb.
 for(let j=0;j<10;j++){
    const a=j*tau/10;
    stem([[x+.971*cos(a),.66,z+.955*sin(a)],[x+.431*cos(a+.3),.873,z+.43*sin(a+.3)],
      [x+.24*cos(a),1.214,z+.2*sin(a)],[x+.241,1.786,z]],.089,.11,j%3?trunk:0x4b3736,6)
 }
 const trunkPath=[[x,.594,z],[x-.073,1.206,z+.077],[x+.234,1.869,z-.081],[x-.037,2.514,z-.28],[x+.62,3.362,z-.21],[x+.172,4.386,z-.58],[x+.349,5.345,z-1.12]];
 stem(trunkPath,.291,.064,trunk,22);
 for(let j=0;j<6;j++){
    const p=trunkPath.map(([u,y,v],l)=>{
      const a=j*tau/6+l*.372;
      return [u+(.291-l*.041)*cos(a),y,v+(.291-l*.041)*sin(a)]
    });
    stem(p,.041,.019,j%2?0x996555:0x342332,17)
 }
 // Kept low before the crest of the roof. Separate spans carry cascades of
 // blossoms and hanging lianas that remain legible through the arch.
 for(let j=0;j<13;j++){
   const a=j*2.399+.63;
   const layer=j%3;
   const [u,h,v]=trunkPath[2+layer];
   const extent=(2.39+1.28*dice())*(1-layer*.075);
   const f=cos(a)*extent,b=sin(a)*extent*.583;
   const endY=2.62+layer*.79+dice()*.711;
   const point=(m,k,side)=>[u+f*m+b*side,k,v+b*m-f*side*.53];
   const p0=point(0,h,0),p1=point(.4,h+.56,.117),p2=point(.72,endY-.37,-.078),p3=point(1,endY,0);
   stem([p0,p1,p2,p3],.125-layer*.017,.017,j%3?0x875842:0x6f4634);
   for(let q=0;q<4;q++){
     const tip=point(.621+.453*dice(),endY+.021+.453*dice(),(q%2?1:-1)*(.142+dice()*.161));
     const mid=[(tip[0]+p2[0])*.5,p2[1]+.418,(tip[2]+p2[2])*.5];
     stem([p2,mid,tip],.034,.007,0x7c5237,5);
     clump(flora,tip,.727+ .502*dice(),dice,j%2?1:0,10,1,.48);
     if(q%2===0){
       const l=mix(.521,1.31,dice());
       tendril(fine,tip,l,.149,dice,q?azure:forest);
       const b=nudge(tip,.03,-l*.781,.048);
       const iii=(j+q)%4===1?3:0;
       const s=min(.68,.049+.497*(1-(tip[1]-2.4)/2.401)+.151*dice());
       const end=blossom(blooms,b,.151+.144*dice(),a*.42,1.63+dice()*.812,iii,max(.002,s));
       points.push([...end,iii,max(.002,s)])
     }else{
       const b=nudge(tip,0,.124,.049);
       const rank=.122+.489*dice(),iii=q===3?3:0;
       const end=blossom(blooms,b,.238+.11*dice(),a,1.2+dice()*.994,iii,rank,false);
       points.push([...end,iii,rank])
     }
   }
 }
 // A low branch sweeping across the foreground keeps some flowers at eye height.
 const spur=[[x+.086,1.246,z],[x-.661,1.862,z+.102],[x-1.349,1.943,z+.572],[x-1.66,2.259,z+1.413],[x-2.124,2.499,z+1.72]];
 stem(spur,.113,.021,0x995536);
 for(let j=0;j<5;j++){
   const p=nudge(spur[2+Math.floor(j/2)],(j%2-.5)*.42,.209,.083);
   stem([nudge(p,-(j%2-.5)*.42,-.21,-.083),nudge(p,.11,-.12,.07),p],.034,.011,trunk,4);
   clump(flora,p,.525,dice,0,9,1,.55);
   const rank=.041+j*.043;
   points.push([...blossom(blooms,p,.214+j*.019,.3,1.439-.213*j,j%3?0:3,rank),0,rank])
 }
 // Vines soften the roof and hide the old party walls.
 for(let j=0;j<17;j++){
   const side=(j%2?1:-1),v=-.408-(j%8)*.719;
   const u=x+side*(4.11-dice()*.27);
   clump(flora,[u,.126,v],1.69+dice()*1.468,dice,1,17,.791,1.42);
   tendril(fine,[u,5.902,v],1.25+2.674*dice(),.251,dice);
   tree.rail([u,.09,v],[u,5.968,v],.032,brass);
 }
 for(let i=0;i<7;i++){
    const u=x-3.804+i*1.267;
    tree.box(u,2.548,-6.013,1.172,4.409,.17,0x215976,ceramic);
    tree.box(u,2.73,-5.905,.042,4.295,.028,bright(ice,.794),light);
    clump(flora,[u,.107,-5.06],1.76+dice()*.96,dice,i%3,11,.7,1.31);
 }
 for(const j of [-1,0,1])tree.ring(x,5.282+j*.193,z,2.41+(.38-j)*.27,j===0?.019:.046,j===0?bright(pale,1.769):brass,j===0?light:metal,63,6,'y');
 for(let j=0;j<12;j++){
    const p=[x+2.521*cos(tau*j/12),5.23,z+2.521*sin(tau*j/12)];
    tree.rail(p,nudge(p,0,1.678,0),.009,brass,metal,5);
    const end=nudge(p,0,-.715-dice()*.511,0);
    tree.rail(p,end,.006,copper);tree.sphere(...end,.054,bright(ivory,2.2),light,10,1.66)
 }
 shadow(casts,x,.035,z,3.885,3.923)
}
export function canopy(stage){
 const tree=new Mill(),flora=new Mill(),blooms=new Mill(),fine=new Mill(),casts=new Mill(),points=[];
 glasshouse(tree,flora,blooms,fine,casts,random(17098),points);
 stage.add(tree,'cistern and trunk',179);
 stage.add(flora,'canopy',152);
 const crown=stage.add(blooms,'night blossom',146);
 crown.geometry.boundingSphere.radius+=.564;
 stage.add(fine,'trailing vines',76);
 stage.add(casts,'root shadows',69,true,2);
 return points
}
