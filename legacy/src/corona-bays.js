import {atelier,basis,bay,dot,mix,off,scale,lit,metal,opal,veil,panel,oak,vents,coal,slate,
  iron,copper,dark,brass,chrome,ice,cool,warm,milk,sides} from './corona-frame.js';
import {wingroom} from './corona-wingroom.js';
import {lightTable} from './corona-wire.js';
import {arboretum,studio,supper,daylight,weavehouse,radio} from './corona-salons.js';

const {sin}=Math;
const Y=[0,1,0];
const floor=3.91;
const walnut=0x7e4531,mahogany=0x582f2d;
const patio=0x405867;
const axis=(tower,i,j)=>basis(tower.hull[i].lo,tower.hull[j].lo);

// A room projects out of the tower at the floor grid. Its aperture is
// bounded by two cheek walls, the outer mullions and solid floor lips.
// Everything in the bay, including seats, shares one local coordinate frame.
function room(A,people,T,B,L,width,height,depth,finish,mode=0,rear=.0){
 const cold=T.name==='sapphire';
 const {n,u:U}=B;
 const y=L*floor+.043,r=width*.5,h=height,d=depth;
 const C=(x,Y,z)=>B.center(x,y+Y,.983+z);
 const {mid,fine}=A;
 const rail=(a,b,w,c,k=0,v=w,N=null)=>A.post(C(...a),C(...b),w,c,k,v,N);
 const panel4=(a,b,c,d,tint,k=0)=>A.quad(C(...a),C(...b),C(...c),C(...d),tint,k);
 const box=(x,t,z,w,H,a,c,k=0,angle=0)=>A.box(C(x,t,z),w,H,a,c,k,angle+Math.atan2(n[0],n[2]));
 const drum=(x,t,z,R,H,c,k=0,N=12,s=1,a=0)=>A.disk(C(x,t,z),R,H,c,k,N,s,a);
 const light=(x,t,z,c,r,p)=>A.light(C(x,t,z),c,r,p);
 const occupant=(name,style,x,z,theta=0,chair=0,end=null,annex=false)=>{
   const [X,Y,Z]=C(x,0,z),q={name,style,annex,x:X,y:Y,z:Z,yaw:Math.atan2(n[0],n[2])+theta,chair};
   if(end){
     const [x,,z]=C(end[0],0,end[1]);
     q.end=[x,z]
   }
   people.push(q)
 };
 const swing=(x,j,z,phase,draw)=>A.around(C(x,j,z),Y,phase,draw);
 const blue=cold?0x78cdfd:0xffb96e;
 const outer=cold?iron:dark,edge=cold?chrome:brass,trim=cold?cool:copper;
 const cove=mode===1?milk:cold?ice:warm;
 const flank=mode===0?.653:mode===1?.914:.387,cut=mode===2?.226:.696;
 const outline=[[-r,-.238],[-r,d-cut],[-r+flank,d],[r-flank,d],[r,d-cut],[r,-.238]];
 const floorPoint=(i,Y,ridge=0)=>[outline[i][0]*(1+ridge/r),Y,outline[i][1]*(1+ridge/d)];
 // Bent supporting cleats leave the façade untouched between floors.
 for(let s of sides){
   const x=(r-.473)*s,a=[x,-.376,d-.324],b=[x,-3.342,-.711];
   rail(a,b,.252,trim);
   rail([x,-.413,d-1.088],[x,-2.362,-.465],.126,iron);
   rail([x,-.511,d-.167],[x,-.581,-.913-rear],.275,outer);
   rail([x,-3.36,-.895],[x,-3.36,.111],.338,iron);
   rail([x,-.39,d-.164],[x,-3.357,-.284],.062,lit(blue,.776),panel);
   if(mode!==2){
      const v=(r+.062)*s;
      rail([v,.189,d-.668],[v,1.576,d-.441],.226,trim);
      rail([v,1.576,d-.441],[v,h-.187,.256],.163,outer);
      rail([v+.061*s,1.581,d-.41],[v+.061*s,h-.297,.431],.052,lit(blue,.612),panel);
      rail([v,h-.297,.421],[v,h-.16,d-.294],.134,trim)
   }
   mid(()=>{
      for(let k=0;k<3;k++){
         const y=k*(h-.564)/2+.273;
         box(s*r,y,.338,.276,.24,1.227,outer);
         box(s*(r+.148),y,.253,.046,.117,.881,edge)
      }
      const splits=[[-.484,.47],[-.721,1.21],[-1.07,1.975]];
      for(const [Y,Z]of splits){
         const p=mix(C(...a),C(...b),Math.max(0,Math.min(1,(Y+.376)/-2.966)));
         A.post(p,C(x,-.672,Z-.47),.082,iron)
      }
   })
 }
 function slab(base,H,extend,c,k){
   const h0=i=>floorPoint(i,base,extend),h1=i=>floorPoint(i,base+H,extend);
   for(let j=0;j<5;j++)panel4(h0(j),h0(j+1),h1(j+1),h1(j),c,k);
   panel4(h0(0),h0(1),h0(4),h0(5),c,k);panel4(h1(0),h1(1),h1(4),h1(5),c,k);
   panel4(h0(1),h0(2),h0(3),h0(4),c,k);panel4(h1(1),h1(2),h1(3),h1(4),c,k);
 }
 slab(-.43,.379,.066,outer,vents);slab(-.051,.042,.024,mode===1?walnut:patio,mode===1?oak:metal);
 slab(h,.211,.112,outer,0);slab(h+.212,.169,.239,trim,0);
 if(rear>0){
   for(const t of [-.227,h+.139])box(0,t,-rear*.5-.192,width,.321,rear+.362,outer,vents);
   for(const s of sides)box(s*(r-.111),h*.5,-rear*.5-.127,.167,h,rear+.26,outer,vents)
 }
 box(0,h*.5,-.114,width,h+.251,.244,mode===1?mahogany:slate,oak);
 for(let j=0;j<5;j++){
   const p=(f,y,exp=0)=>mix(floorPoint(j,y,exp),floorPoint(j+1,y,exp),f);
   // The front lights are recessed behind the metal nosing of the floor.
   rail(p(0,-.116,.081),p(1,-.116,.081),.065,lit(blue,.922),panel);
   rail(p(0,h+.041,.154),p(1,h+.041,.154),.089,lit(cove,.814),panel);
   rail(p(0,h+.395,.223),p(1,h+.395,.223),.079,edge);
   rail(p(0,0,.059),p(0,h,.059),.118,outer);
   rail(p(0,1.024,.026),p(1,1.024,.026),.073,trim);
   // A wider centre pane keeps the suspended model in one line of sight.
   const bars=j===2?(finish===wingroom?3:Math.max(2,Math.round((width-2*flank)/2.624))):(j===0||j===4?2:1);
   for(let k=0;k<bars;k++){
      const u=k/bars,v=(k+1)/bars;
      const a=p(u,.088),b=p(v,.088),q=p(v,h-.049),w=p(u,h-.049);
      panel4(a,b,q,w,cold?cool:0xc29675,veil);
      if(k)rail(a,w,.052,iron);
      if(mode===2){
         const Y=h*.791;
         rail(p(u,Y),p(v,Y),.092,edge);
         panel4(p(u,Y+.064),p(v,Y+.064),p(v,h-.053),p(u,h-.053),trim,opal)
      }
   }
   mid(()=>{
      rail(p(0,h-.106,-.073),p(1,h-.106,-.073),.186,coal);
      rail(p(.106,h-.179,-.121),p(.878,h-.179,-.121),.041,lit(cove,.882),panel)
   });
   if(j===0||j===4)for(let k=0;k<3;k++){
      const t=j===0?.131+.081*k:.869-.081*k;
      rail(p(t,0,.011),p(t,h,.011),.144,outer);
      if(k===0)rail(p(t,.143,.11),p(t,h-.139,.11),.053,lit(blue,.761),panel)
   }
 }
 // Dark top surface, cooling slots and two maintenance rails read in the
 // downward view from the public elevator and the Meridian lookouts.
 box(0,h+.432,d*.421,width-.49,.092,d*.731,coal,vents);
 for(const s of sides){
    box(0,h+.479,d*(s<0?.107:.74),width-.915,.063,.071,iron);
    box((r-.374)*s,h+.431,d*.474,.104,.064,d*.781,edge)
 }
 mid(()=>{
    const count=Math.round(width/.833);
    for(let i=0;i<count;i++){
       const x=(width-.866)*((i+.5)/count-.5);
       box(x,h+.498,d*.437,.076,.088,d*.551,i%4===3?edge:slate)
    }
 });
 // The underside stays legible when viewed steeply from the square.
 for(let s of sides){
   box(0,-.471,d*(s<0?.13:.76),width-.538,.087,.118,iron);
   box(0,-.528,d*(s<0?.13:.76),width-.914,.041,.059,lit(blue,.731),panel)
 }
 for(let i=1;i<6;i++)box(width*(i/6-.5),-.482,d*.424,.174,.172,d*.816,outer);
 // Bake broad architectural occlusion and tighter contact shadows only
 // after set dressing, so all the light sources contribute to the floor.
 const shadows=[];
 const shade=(x,z,dx,dz,gain=.76)=>shadows.push([x,z,1/dx,1/dz,gain]);
 finish({w:width,r,h,d,C,Y,U,n,rail,face:panel4,box,drum,light,swing,occupant,mid,fine,cold,L,shade});
 const rows=Math.ceil(d/.211),count=Math.ceil(width/.199);
 A.deck(count,rows,(u,v)=>{
   const z=-.115+v*(d+.122),x=(2*u-1)*(r-flank*Math.max(0,1-(d-z)/cut));
   let ao=1-.416*Math.exp(-Math.max(0,z-.212)*2.231)
           -.134*Math.exp(-Math.max(0,r-Math.abs(x))*2.491);
   for(const [X,Z,p,q,g] of shadows){
      const h=(x-X)*p,t=(z-Z)*q;
      const f=Math.max(0,1-h*h-t*t);
      ao*=1-g*f*f
   }
   return [C(x,0,z),x,z,Math.max(.057,ao)]
 },mode===1?0x965344:0x476077);
 for(let s of sides){
    box(s*(r-.054),.084,(d-cut)/2,.089,.168,d-cut,outer);
    box(s*(r-.054),.189,(d-cut)/2,.078,.046,d-cut,edge)
 }
 box(0,.086,.258,width-.166,.172,.094,outer);
 box(0,.183,.263,width-.174,.041,.087,edge);
 A.hollow();
}

// A non-public gallery between the gold wing and the central lift core.
// Its clear tube is carried by two underslung trusses. It never crosses
// the vertical gauge of either public elevator or the telescope window.
function crossing(A,M,E,L){
 const aa=bay(M,8),bb=bay(E,2);
 const y=L*floor;
 const a=aa.center(0,y,0),b=bb.center(0,y,0);
 const B=basis(a,b,y),u=B.w,at=B.place;
 const {post,quad,mid,fine}=A;
 const tint=L>40?warm:ice;
 // The two towers meet this bridge at different angles. Clip the deck,
 // ceiling and glazing to the actual two wall planes, including the rear.
 const edge=(side,z,inset=0)=>{
   const T=side?bb:aa;
   return (side?u:0)+(inset-z*dot(B.n,T.n))/dot(B.u,T.n)
 };
 const lane=(s,Y,z,h=-.118)=>at(edge(s,z,h),Y,z);
 const atWall=(t,Y,z,h=-.118)=>mix(lane(0,Y,z,h),lane(1,Y,z,h),t);
 for(let s of sides){
    const near=(t,h,z=1.483)=>atWall(t,h,s*z);
    post(near(0,.0),near(1,.0),.377,slate);
    post(near(0,-.183,1.614),near(1,-.183,1.614),.081,lit(tint,1.159),panel);
    post(near(0,3.594),near(1,3.594),.253,copper);
    post(near(0,1.123),near(1,1.123),.084,brass);
    post(near(0,3.277,1.31),near(1,3.277,1.31),.071,lit(milk,.913),panel);
    const k0=s<0?3:6;
    for(let k=0;k<k0;k++){
       const x=k/k0,r=(k+1)/k0;
       post(near(x,.0),near(x,3.592),.131,iron);
       post(near(x,.0),near((x+r)*.5,-.876),.168,iron);
       post(near(r,.0),near((x+r)*.5,-.876),.168,iron);
       quad(near(x,.166),near(r,.166),near(r,3.53),near(x,3.53),0xaa9d8a,veil);
       mid(()=>{
          post(near(x,3.511),near(r,3.511),.136,chrome);
          if(k>0&&k<k0-1)post(near(x,3.093,1.524),near(r,3.093,1.524),.047,lit(tint,.633),panel);
          const p=near((x+r)*.5,-.876);
          post(p,off(p,0,.337),.133,copper)
       })
    }
    post(near(0,-.902),near(1,-.902),.216,dark);
    for(let e of [0,1]){
       const P=(Y,z=1.523)=>lane(e,Y,s*z,.493);
       post(P(-.862),P(3.892),.482,dark);
       post(P(.006,1.728),P(3.624,1.728),.119,lit(warm,.911),panel);
       post(P(-.216),lane(e,-2.633,s*1.12),.238,copper);
       post(P(-.44),lane(e,-2.333,s*1.13),.114,iron)
    }
 }
 for(const [h,t] of [[0,.161],[3.546,.19]]){
    for(const s of sides){
       const p=(e,z)=>lane(e,h+s*t,z);
       quad(p(0,-1.499),p(0,1.499),p(1,1.499),p(1,-1.499),coal);
       post(lane(0,h+t,1.496*s),lane(1,h+t,1.496*s),.092,iron)
    }
 }
 for(let i=0;i<=6;i++){
    const p=(s,h)=>atWall(i/6,h,s*1.459);
    post(p(-1,3.747),p(1,3.747),.143,chrome);
    post(p(-1,-.36),p(1,-.36),.141,iron)
 }
 // Recessed endpoint cages support both glass returns and the track head.
 for(let e of [0,1]){
    const p=(h,z,d)=>lane(e,h,z,d);
    quad(p(.031,-1.521,.421),p(.031,1.521,.421),p(3.668,1.521,.421),p(3.668,-1.521,.421),iron,vents);
    quad(p(.206,-.683,.441),p(.206,.683,.441),p(2.756,.683,.441),p(2.756,-.683,.441),slate,opal);
    post(p(.166,0,.477),p(2.767,0,.477),.085,brass);
    for(let s of sides){
       post(p(.143,s*.715,.481),p(2.84,s*.715,.481),.091,copper);
       mid(()=>post(p(.397,s*.824,.476),p(2.592,s*.824,.476),.053,lit(tint,.767),panel))
    }
    post(p(2.773,-.754,.511),p(2.773,.754,.511),.093,chrome)
 }
 for(let s of sides){
   post(lane(0,2.972,s*.247),lane(1,2.972,s*.247),.156,iron);
   post(lane(0,3.291,s*.563),lane(1,3.291,s*.563),.087,copper)
 }
 // Each upper storey has a small reversible overhead delivery carrier.
 // Travel is limited by the shorter rear return and the end stops.
 const travel=t=>Math.max(-1,Math.min(1,1.31*sin(.317*t+L*1.443)))*2.297;
 const center=u*.5;
 A.glide(B.u,travel,()=>{
    const box=(x,h,z,w,H,d,c,k=0)=>A.brick(at(center+x,h,z),scale(B.u,w*.5),scale(Y,H*.5),scale(B.n,d*.5),c,k);
    box(0,2.819,0,.987,.313,.71,iron,vents);
    box(0,2.227,0,1.493,.163,1.018,brass);
    box(0,2.523,0,.51,.412,.466,slate);
    box(0,.998,0,1.478,.182,1.024,copper);
    box(0,1.211,0,1.322,.366,.815,dark);
    for(let s of sides){
       box(0,2.428,s*.257,.431,.065,.057,lit(tint,1.276),panel);
       box(0,.966,s*.517,1.247,.071,.068,lit(tint,1.023),panel);
       box(s*.336,1.681,0,.614,.912,.713,s<0?iron:slate,vents);
       box(s*.332,1.917,.36,.221,.114,.018,s>0?milk:cool);
       for(let q of sides)box(.638*q,1.639,.424*s,.082,1.13,.078,chrome);
       mid(()=>{
          box(.331*s,1.649,.371,.037,.867,.062,brass);
          box(.329*s,1.331,.431,.486,.049,.051,lit(tint,1.153),panel)
       })
    }
    fine(()=>{for(let j=0;j<6;j++)box((j-2.5)*.186,.832,0,.059,.146,.679,iron)})
 })
}

export function gallery(stock,get,people){
 const M=get('meridian'),S=get('sapphire'),G=get('gables'),W=get('junction'),E=get('spire');
 const low=atelier(stock,'Blue · courts',[-166,61,-479],33);
 room(low,people,S,bay(S,1),14,5.652,6.936,3.857,daylight,2);
 room(low,people,S,bay(S,5),18,10.558,7.122,4.036,arboretum,0);
 room(low,people,S,axis(S,7,10),15,9.397,7.139,4.033,radio,1,2.347);
 const east=atelier(stock,'Gables · living terrace',[-122,67,-475],17);
 room(east,people,G,axis(G,1,3),19,9.843,7.129,4.388,supper,1,.286);
 room(east,people,G,bay(G,5),12,11.612,7.17,3.914,weavehouse,1);
 east.finish();
 const wings=atelier(stock,'Meridian · hanging gardens',[-181,122,-532],45);
 room(wings,people,M,axis(M,4,6),21,11.424,7.146,4.192,arboretum,0,2.352);
 room(wings,people,M,axis(M,4,6),42,11.382,7.146,4.011,studio,1,2.349);
 crossing(wings,M,E,23);crossing(wings,M,E,54);
 wings.finish();
 room(low,people,W,bay(W,4),11.25,10.613,4.291,3.879,lightTable,1);
 // The workshop sits below the west eave at level 17. The nearest
 // bracket is clear of the radio bay on the opposite return.
 room(low,people,S,bay(S,11),17,11.714,7.053,4.188,wingroom,1);
 low.finish()
}
