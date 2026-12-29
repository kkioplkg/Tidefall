import {Frame,rails} from './south-veranda-skin.js';
import {blossom,frond,clump,tendril,green} from './nursery-grove.js';
import {bright,brass,patina,teal,ice,pale,ivory,copper,metal,ceramic,plant,wood,light,glass,grill,nudge,tau,S,PI} from './nursery-base.js';
import {random} from './sky.js';
const {sin,cos,abs,floor,ceil,max,min}=Math;
const bronze=0xab6c45,iron=0x232735,marine=0x182d3f,zinc=0x64747d,dark=0x141923,oak=0x926242,claret=0x863a3b,lagoon=0x33696a;
const scheme={
  flora:[2.446,0x7efcca,patina,1],lens:[1.83,0xffc792,brass,2],leaf:[1.953,0xff9974,copper,1],
  water:[1.592,0x74f5ff,zinc,2],rack:[.936,0xffb769,zinc,0],bike:[1.307,0xee8a61,claret,0],
  cloth:[1.965,0xffaf74,copper,3],kiln:[1.749,0xff8a63,copper,3],brick:[1.619,0xffc65d,oak,1],
  workshop:[1.26,0x9fe7ff,zinc,2]
};
// Convex perimeter, public side only. Even the corners are single planar
// cuts. No beams or panes follow the bending needed by the foliage.
function perimeter(w,d,k){
 const r=w*.5;
 if(k===1)return [[-r,.0],[-r,d*.368],[-r*.802,d*.832],[-r*.36,d],[r*.371,d],[r*.812,d*.832],[r,d*.38],[r,0]];
 if(k===2)return [[-r,0],[-r,d*.42],[-r*.627,d],[r*.627,d],[r,d*.42],[r,0]];
 if(k===3)return [[-r,0],[-r,d*.65],[-r+.703,d],[r-.703,d],[r,d*.65],[r,0]];
 return [[-r,0],[-r,d],[r,d],[r,0]]
}
function build({shell:a,precise:b,glass:g,pots:m,flowers:f},bay,dice){
 const {width:w,height:h,style:k}=bay;
 const [base,col,trim,kind]=scheme[k];
 const d=bay.podium?Math.min(base,1.263):base;
 const hot=bright(col,1.071),dim=bright(col,.532),r=w/2;
 const garden=['flora','leaf','brick','cloth'].includes(k),narrow=k==='rack',hollow=k==='lens'||k==='water';
 const bed=k==='flora',top=k==='lens'||k==='workshop';
 const contour=perimeter(w+.48,d,kind);
 const pt=(a,b,t,y,offset=0)=>[a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t+offset];
 // Front plate, two timber walking courses, edge guard and leaf gutter.
 a.shape(contour,-.226,.194,marine);
 a.shape(contour.map(([x,z])=>[x*.989,z*.974]),-.031,.056,garden?oak:zinc,garden?wood:metal);
 const guardHeight=bed?1.136:narrow?.798:.972;
 for(let j=0;j<contour.length-1;j++){
   const left=contour[j],right=contour[j+1];
   const len=Math.hypot(left[0]-right[0],left[1]-right[1]);
   const u=(t,y,offset)=>pt(left,right,t,y,offset);
   a.beam(u(0,-.072),u(1,-.072),.151,.098,trim);
   a.rail(u(0,-.176),u(1,-.176),.033,hot,light,6);
   a.rail(u(0,guardHeight),u(1,guardHeight),.044,zinc,metal,6);
   if(j===0)a.rail(u(0,.012),u(0,guardHeight),.059,trim,metal,6);
   const count=ceil(len/(narrow?1.417:1.764));
   for(let q=0;q<count;q++){
     const v=q/count,t=(q+1)/count;
     a.rail(u(t,0),u(t,guardHeight),.041,zinc,metal,6);
     g.q(u(v+.014/count,.098),u(t-.014/count,.098),u(t-.014/count,guardHeight-.116),u(v+.014/count,guardHeight-.116),k==='kiln'?0xfe8954:0x64c4d4,glass);
     b.rail(u(v,.156),u(t,.156),.018,trim,metal,5);
     if(q%2===0)b.rail(u(v,.028),u(v,.327),.047,trim,metal,5);
   }
 }
 // Box girders below the soffit are anchored to the original facade.
 const trusses=max(2,floor(w/2.496));
 for(let i=0;i<=trusses;i++){
   const k=(i/trusses-.5)*1.83,x=k*r,L=d*(1-.41*abs(k)**3);
   a.box(x,-.249,L*.5,.162,.227,L,iron);
   if(i%2===0||i===trusses){
     a.beam([x,-.179,L*.89],[x,-.875,.027],.137,.157,trim);
     b.box(x,-.531,.297,.219,.684,.177,marine);
     for(let j=0;j<3;j++)b.disk(x,-.351-j*.214,.408,.032,.059,zinc,metal,7)
   }
   if(i<trusses&&(!narrow||i%2===0))b.box(x+.218,-.338,L*.56,.109,.032,L*.394,dim,light)
 }
 // Framing is deliberately asymmetric: the end houses have deep louvers,
 // the trees have an open truss and thin curved irrigation on the inside.
 const hood=bay.podium?1.024:bed?1.591:narrow?.856:hollow?1.762:1.139;
 const brow=perimeter(w+.53,hood,kind);
 a.shape(brow,h+.026,.146,trim);
 a.shape(brow.map(([x,z])=>[x*1.012,z*1.062]),h+.169,.105,iron);
 for(let s of S){
    const x=s*(r+.08);
    a.box(x,h*.493,.201,.287,h+.251,.458,iron);
    a.box(x+.026*s,h*.493,.441,.189,h+.156,.074,trim);
    b.box(x+.044*s,h*.485,.489,.042,h*.8,.033,dim,light);
    if(bed||hollow||k==='cloth'){
       const A=[x,.019,.419],B=[x-s*(top?w*.179:w*.096),h*.417,d*.89],C=[x,h+.118,.57];
       const D=[B[0],h+.03,d*.773];
       for(const [p,q]of [[A,B],[B,C]])a.beam(p,q,.191,.174,trim);
       a.beam(C,D,.187,.186,iron);
       if(bed){
           a.beam(B,D,.12,.134,iron);
           b.beam(nudge(B,0,0,.082),nudge(C,0,0,.087),.039,.052,dim,light)
       }else b.beam(nudge(A,0,0,.081),nudge(B,0,0,.097),.041,.047,dim,light)
    }else if(k==='leaf'||k==='workshop'){
      a.beam([x,.035,d*.626],[x,h+.021,hood*.535],.146,.211,trim)
    }
    for(let j=0;j<(narrow?2:4);j++){
       const xx=x-s*(.234+.179*j);
       const reach=narrow?.213:.473;
       b.profile(xx,h*.52,.358, .07,h*.919,reach,trim,metal,s*.633);
       if(!narrow)b.box(xx-s*.121,h-.314,.489,.059,.362,.039,dim,light)
    }
    if(!garden&&!narrow){
       a.box(x-s*.451,1.882,.554,.513,.643,.488,marine,ceramic);
       for(let i=0;i<5;i++)b.box(x-s*.448,1.648+i*.107,.806,.409,.053,.081,trim);
    }
 }
 const bays=max(3,Math.round(w/2.66));
 for(let j=0;j<bays;j++){
    const x=(j-(bays-1)*.5)*(w-.974)/bays;
    const ext=hood*(1-.31*Math.pow(abs(x/r),3));
    b.box(x,h-.051,ext*.51,.164,.091,ext*.981,iron);
    b.box(x,h-.11,ext*.617,.091,.041,.374*ext,dim,light);
    if(bed||top){
      const y=h-.248;
      b.beam([x,y,-.031],[x,y+.169,ext*.693],.093,.111,zinc);
      b.box(x,y+.144,ext*.588,.25,.229,.163,trim);
      b.cylinder(x,y+.042,ext*.587,.07,.03,hot,light,8)
    }
 }
 const v=(u,l=1)=>l*d*(1-.149*abs(u/r)**2);
 if(garden||k==='lens'||k==='water'){
    for(let s of S){
       const wide=bed?Math.min(3.874,w*.262):k==='leaf'?1.623:2.286;
       const x=s*(bed?r*.395:r*.46);
       const z=v(x,.795),n=bed?9:5;
       const p=bed?.629:.516;
       a.box(x,p*.54,z,wide,p,.453,teal,ceramic);
       b.box(x,p+.03,z,wide+.09,.091,.507,trim);
       b.box(x,p+.097,z,wide-.049,.067,.412,0x2c2428,wood);
       for(let i=0;i<n;i++){
         const u=x+wide*.946*((i+.5)/n-.5),a=[u,p+.104,z];
         clump(m,a,.499+.487*dice(),dice,(i+2)%3,9,.879);
         if(i%2===0)tendril(m,[u,p+.13,z+.264],.784+dice()*.478,.11,dice,green[1]);
         if((i%3!==2)&&(garden||i%2===0)){
           // A delivery from the north adds three species of night flowers.
           const q=[u+.046,p+.694+.387*dice(),z+.163];
           f.rail(a,q,.019,0x387044,wood,5);
           blossom(f,q,.231+.148*dice(),dice()-.5,1.011+.496*dice(),(i+1+s*2+3)%3,.03,false)
         }
       }
       if(bed){
          const x=s*r*.716,y=h-.939,z=bay.podium?.754:1.167;
          a.cylinder(x,y,z,.329,.312,bronze,metal,12);
          a.rail([x,y,z],[x,h,z],.023,brass);
          clump(m,[x,y+.162,z],.764,dice,2,13);
          for(let j=-1;j<=1;j++)tendril(m,[x+j*.228,y+.104,z+.252],1.538+dice(),.17,dice)
       }
    }
 }else{
    // Coloured blind rails over the narrow balcony modules.
    for(let v=0;v<3;v++){
      const z=.338+v*.19;
      b.box(0,h+.04-v*.077,z,w-.721,.095,.252,trim)
    }
 }
 if(!bay.podium&&(k==='brick'||k==='cloth'||k==='leaf')){
   const X=.0,z=d*.517;
   a.cylinder(X,.433,z,.088,.833,iron);
   a.cylinder(X,.872,z,.417,.068,brass,metal,16);
   for(let s of S){
     const x=.739*s;
     a.box(x,.46,z,.411,.097,.411,k==='cloth'?claret:teal,ceramic);
     a.box(x,.239,z,.128,.398,.182,iron);
     a.box(x+.212*s,.71,z,.063,.587,.416,oak,wood);
     b.cylinder(s*.214,.999,z,.071,.177,ivory,ceramic,11)
   }
 }
}

export function balconies(scene,root,verandas,elapsed){
 const kit=rails(scene,root,elapsed);
 const clusters=new Map();
 for(const bay of verandas){
    const [x,,z]=bay.center;
    const anchor=(x<0?'W':'E')+(z>71?'2':'1');
    if(!clusters.has(anchor))clusters.set(anchor,{shell:new Frame(),precise:new Frame(),glass:new Frame(),pots:new Frame(),flowers:new Frame()});
    const frames=clusters.get(anchor);
    for(let item of Object.values(frames))item.set(bay);
    build(frames,bay,random(41383+bay.wall*3+Math.round(bay.center[1]*33)))
 }
 for(const [sector,h]of clusters){
    const name='South loop · '+sector+' · ';
    kit.put(h.shell,name+'terraces',294);
    kit.put(h.precise,name+'sills',105);
    kit.put(h.glass,name+'guard glass',160,true);
    kit.put(h.pots,name+'wintergreen',129);
    kit.put(h.flowers,name+'seeds from GRAFT',157,false,true)
 }
 return kit.update
}
