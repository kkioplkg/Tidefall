// The three service faces use a 92 cm reveal inside the original footprint.
// The pavement, crossing and the path to both sets of stairs are unchanged.
// Each facade is described facing outwards in the local XY plane.
import {metal,concrete,grate,clear,timber,shelf,ink,iron,tin,brass,ivory,silver,copper,either} from './north-engine.js';
import {stamp,stream,datum} from './north-plan.js';
import {houseNumeral} from './house-shelves.js';
import {bush} from './north-sunfold.js';
const {PI,cos,sin}=Math;
const oxide=0xac503c,celadon=0x448275,bark=0x674130,steel=0x345469,chrome=0x95afb3;
const rooms={
  // colour, lamp, items, rear door offset, side facing south along local u
  36:[0x296658,0x93efbf,'seed',-.19,1],
  46:[0x337069,0x9ae7cb,'cut',.14,-1],
  56:[0x904936,0xffae62,'stew',-.191,1],
  42:[0x4b6d7b,0xc7ebfe,'cloth',-.206,1],
  52:[0x865435,0xffca7a,'clock',.168,1],
  62:[0x814541,0xffc87b,'loaf',-.125,-1],
  72:[0x525686,0xa4c5ff,'reel',.154,-1]
};
function frame(h,d,u,w,color,accent,shutter=false){
 const low=shutter?.166:.481,top=3.468;
 // A shallow splay catches the street light. There is a solid edge to the
 // reveal behind every column so no daylight comes through the corner joints.
 h.box(u,low*.5,-.466,w,low,.915,iron);
 h.box(u,low-.029,-.283,w,.112,.568,color);
 h.box(u,3.852,-.461,w,.856,.932,color);
 h.box(u,3.608,-.194,w-.137,.241,.496,ink);
 h.lamp(u,3.532,-.032,w*.741,.059,.117,accent,.938);
 h.box(u,3.924,-.041,w-.228,.234,.123,iron,grate);
 for(let s of either){
    const x=u+s*(w*.5-.105);
    h.box(x,2.133,-.475,.243,4.254,.911,steel);
    h.box(x,1.932,-.072,.171,3.808,.164,color);
    h.box(x,.277,-.035,.29,.587,.151,iron);
    h.beam([x-s*.071,top-.39,-.293],[x-s*.527,top-.046,-.293],.118,.43,color);
    d.box(x,1.642,.019,.058,2.046,.039,brass);
    d.box(x,2.966,.026,.185,.182,.08,tin);
    d.lamp(x,2.966,.079,.098,.102,.042,accent,.913)
 }
}
// Unmanned deliveries are collected behind perforated shutters. Their
// high windows and card latches distinguish them from public entrances.
function hatch(h,d,u,w,color,accent,flip){
 frame(h,d,u,w,color,accent,true);
 h.box(u,1.88,-.702,w-.336,3.411,.281,iron,grate);
 const door=w-.811;
 h.box(u,1.469,-.508,door,2.475,.162,color,grate);
 h.box(u,2.94,-.522,door,.722,.185,ink);
 h.lamp(u,2.914,-.423,door-.124,.527,.05,accent,.247);
 for(let j=-3;j<=3;j++)h.box(u+door*j*.145,2.918,-.342,.063,.602,.163,iron);
 for(let i=0;i<=5;i++)d.box(u,2.437-i*.368,-.416,door,.056,.064,steel);
 for(let s of either){
   const x=u+(door*.5+.036)*s;
   h.box(x,1.807,-.467,.124,3.351,.387,tin);
   h.box(x,.899,-.33,.216,1.106,.172,color);
   for(let i=0;i<3;i++)d.box(x,.658+i*.195,-.207,.211,.067,.081,brass)
 }
 h.box(u,.336,-.372,door,.194,.168,iron);
 h.box(u,.186,-.209,door+.281,.116,.477,tin);
 const x=u+flip*(w*.5-.317);
 d.box(x,1.492,-.268,.282,.553,.217,ink);
 d.lamp(x,1.553,-.142,.188,.171,.046,accent,.748);
 d.box(x,1.421,-.128,.121,.021,.064,copper);
 d.box(x,1.327,-.133,.162,.074,.047,tin)
}
// Air grilles, horizontal headers and recovery wheels belong to the
// service end. Their placement mirrors the tanks and the laundry above.
function vent(h,d,u,w,color,accent,pair,rng,a){
 frame(h,d,u,w,color,accent);
 h.box(u,1.967,-.731,w-.349,2.948,.308,0x253248,grate);
 const N=pair?2:1;
 const r=Math.min(.965,(w-.687)/N*.405);
 const v=1.641;
 for(let m=0;m<N;m++){
    const x=u+(m-(N-1)*.5)*(2*r+.325);
    h.disk(x,v,-.54,r,.11,ink,metal,10);
    h.band(x,v,-.441,r*.855,r,.194,color,metal,12);
    h.disk(x,v,-.303,r*.219,.25,brass,metal,8);
    const phase=rng()*PI;
    for(let i=0;i<7;i++){
       const a=phase+2*PI*i/7;
       const p=(off,g,z)=>[x+r*g*cos(a+off),v+r*g*sin(a+off),z];
       const points=[p(-.18,.182,-.348),p(.181,.173,-.316),p(.512,.816,-.311),p(-.011,.732,-.362)];
       const axis=((Math.round(a*2/PI)%4)+4)%4;
       d.plane(...points,i%2?tint:tin,57+axis,points.map(([u,h])=>[u-x,h-v]))
    }
    for(let i=-2;i<=2;i++){
       d.box(x,v+i*r*.291,-.188,1.82*r,.049,.057,iron);
    }
 }
 const Y=v+r+.174;
 h.box(u,Y,-.367,w-.467,.172,.246,steel);
 for(let i=0;i<3;i++){
    d.box(u,2.941+i*.158,-.378,w-.591,.078,.374,tin);
 }
}
const tint=0x517485;
function goods(d,x,Y,z,W,kind,rng,id,t,j){
 const col=[oxide,0x548dac,0xd59857,0xecaa54,celadon,0x5f4857,0xdccaa4,0x64896e];
 const c=col[(t+j*4+id)%8];
 const m=W*.31;
 if(kind==='seed'||kind==='cut'){
    const h=.25+.189*rng();
    d.box(x,Y+h*.5,z,Math.min(W*.823,.819),h,.483,c,shelf);
    d.box(x,Y+h-.044,z,Math.min(W*.87,.895),.061,.533,brass);
    if(kind==='seed'&&t%3===0){
       for(let k=-1;k<=1;k++){
          d.box(x+.157*k,Y+h+.104,z,.116,.236,.239,ivory,shelf);
          d.box(x+.157*k,Y+h+.136,z+.126,.094,.065,.016,celadon,shelf)
       }
    }else bush(d,x,Y+h,z,.324+.252*rng(),id+j*13+t,6,kind==='cut');
 }else if(kind==='stew'){
    const r=Math.min(.319,m),h=.339+.344*rng();
    d.cylinder(x,Y+h*.5,z,r,h,c,shelf,8);
    d.cylinder(x,Y+h,z,r+.021,.077,brass,metal,8);
    d.cylinder(x,Y+h+.056,z,r*.521,.073,bark,timber,8);
    d.lamp(x,Y+h*.517,z+r,.221,.107,.04,ivory,.363)
 }else if(kind==='cloth'){
    for(let k=0;k<=1+(t+j)%3;k++){
       d.box(x,Y+.083+.151*k,z,W*.821+.103*rng(),.132,.443,col[(k+t)%8],shelf);
       d.box(x+.119,Y+.083+.151*k,z+.231,.037,.128,.041,ivory)
    }
 }else if(kind==='clock'||kind==='reel'){
    const r=Math.min(.361,m+.042);
    d.box(x,Y+.037,z,W*.752,.073,.379,iron);
    d.disk(x,Y+r+.081,z,r,.197,kind==='reel'?c:brass,shelf,10);
    d.disk(x,Y+r+.081,z+.112,r*.795,.044,iron,metal,10);
    if(kind==='clock'){
       const p=[x,Y+r+.081,z+.153],a=rng()*2*PI;
       d.trim(p,[x+r*.576*sin(a),p[1]+r*.576*cos(a),z+.153],.039,ivory);
       d.trim(p,[x+r*.381,p[1]-.043,z+.153],.047,brass)
    }else{
       for(let i=0;i<3;i++){
          const a=i*PI*2/3;
          d.disk(x+r*.475*sin(a),Y+r+.081+r*.475*cos(a),z+.151,.069,.052,silver,shelf,6)
       }
    }
 }else{
    d.box(x,Y+.174,z,W*.87,.33,.493,bark,timber);
    d.box(x,Y+.272,z+.264,W*.786,.073,.034,brass);
    for(let i=0;i<3;i++)d.sphere(x+(i-1)*.192,Y+.409,z,.108,i%2?ivory:0xcf924a,shelf,6,2.1+rng(),1.53)
 }
}
function shelfWindow(h,d,g,u,w,color,accent,kind,rng,id){
 frame(h,d,u,w,color,accent);
 h.box(u,1.941,-.847,w-.291,2.991,.142,kind==='stew'?0x512e28:0x203844,shelf);
 const field=w-.611;
 for(let j=0;j<2;j++){
    const y=.776+j*1.21,amount=Math.max(2,Math.round(field/1.198));
    h.box(u,y-.051,-.417,field+.21,.136,.711,color);
    h.lamp(u,y-.113,-.097,field-.187,.044,.057,ivory,.798);
    for(let i=0;i<amount;i++){
       if(i===1&&j===0&&rng()<.42)continue;
       const x=u+field*((i+.5)/amount-.5);
       goods(d,x,y+.017,-.423,field/amount,kind,rng,id,i,j)
    }
 }
 h.box(u,3.121,-.114,field+.182,.119,.213,steel);
 h.box(u,1.954,-.041,.104,2.996,.117,color);
 for(let i=0;i<2;i++){
    const x=u+field*(i-.5)*.99;
    h.box(x,1.944,-.083,.097,2.978,.084,bronze)
 }
 g.face([u-field*.495,-.079],[u+field*.495,-.079],.483,3.463,0x83ada8,clear)
}
// A narrower drain chase returns from the canopy down to the rain garden.
const bronze=0xbb7b46;
function returnLine(h,d,x,z,w,accent,color,west){
 const X=x+(west?-.174:.174);
 h.box(x,2.087,z,w,4.376,1.113,iron);
 h.box(x,2.079,z-.521,w-.111,3.924,.169,color);
 h.box(X,2.254,z-.526,.234,4.449,.253,bronze);
 for(let j=0;j<4;j++)d.box(X,.624+1.047*j,z-.534,.316,.137,.304,tin);
 h.box(x,3.442,z,.983,.593,1.253,ink);
 h.lamp(x,3.414,z-.023,1.034,.183,1.297,accent,1.159);
 h.box(x,.281,z,1.049,.586,1.215,steel)
}
// Raised address, repeated on the side return, uses the same strokes as
// the lintel over the public entrance. The fins and cassettes fit within
// the old wing and never reach over the pavement.
function sideNumber(h,d,u,w,id,color,accent,s){
 h.box(u,1.928,-.394,w,4.211,.637,steel);
 h.box(u,2.029,-.151,w-.162,3.647,.156,color);
 h.box(u,2.037,-.123,w-.366,3.276,.142,iron,grate);
 for(let i=-4;i<=4;i++){
    const x=u+.483*i;
    h.box(x,1.989,-.113,.088,3.242,.192,color);
    d.box(x,1.914,-.012,.047,2.752,.048,bronze)
 }
 h.box(u,.326,-.204,w,.682,.563,steel);
 h.box(u,.793,-.182,w,.288,.519,color);
 h.box(u,3.951,-.287,w,.374,.741,tin);
 h.lamp(u,3.711,-.009,w*.933,.088,.099,accent,.872);
 for(let t of either){
    const x=u+(w*.5-.172)*t;
    h.box(x,2.086,-.143,.243,4.172,.384,steel);
    h.box(x,2.11,.005,.083,3.616,.104,bronze);
    h.box(x,.432,-.064,.351,.914,.313,iron);
    for(let y of [.651,3.597])d.box(x,y,.024,.199,.234,.111,tin)
 }
 h.box(u,2.167,-.061,3.942,1.376,.118,iron);
 h.box(u,2.167,.012,1.905,1.816,.079,color);
 h.box(u,2.167,.031,1.674,1.584,.098,ink);
 for(const e of either)for(let i=0;i<4;i++){
    const l=1.182-i*.163;
    h.box(u+e*(l*.5+.855),2.522-.221*i,.018,l,.079,.076,i===3?accent:bronze,i===3?shelf:metal)
 }
 houseNumeral(h,id,u,2.163,.114,1.951,accent);
}
export function serviceRow(kit,b,layout,h,d,g){
 const {L,R,x,z,a,west,position}=layout;
 const [body,accent,name,offset,flip]=rooms[b.id],rng=stream(stamp(b.key,63,78));
 const inAll=(x,y,z,a,fn)=>h.place(x,y,z,a,()=>d.place(x,y,z,a,()=>g.place(x,y,z,a,fn)));
 function bay(u,v,turn,w,code,s){
    const p=Math.cos(turn),q=Math.sin(turn);
    const count=code.length;
    // An off-centre shutter splits each run at a slightly different width.
    const splits=[-w/2];
    for(let i=1;i<count;i++){
       const bias=offset*w/count*sin(i*1.92)+s*(i%2?.067:-.067);
       splits.push(-w/2+w*i/count+bias)
    }
    splits.push(w/2);
    inAll(u,0,v,turn,()=>{
       for(let i=0;i<count;i++){
          const W=splits[i+1]-splits[i]+.009,U=(splits[i+1]+splits[i])*.5;
          const style=code[i],color=i%2===0?body:west?0x655350:0x345363;
          if(style==='S')shelfWindow(h,d,g,U,W,color,accent,name,rng,b.id);
          if(style==='D')hatch(h,d,U,W,color,accent,s);
          if(style==='V')vent(h,d,U,W,color,accent,W>5.053,rng,a+turn);
          if(style!=='V'){
             const [X,Z]=position(u+U*p+.37*q,v-U*q+.37*p);
             const w=2.785+.273*W;
             kit.pool(X,Z,accent,q?5.101:w,q?w:5.101,style==='S'?.59:.327)
          }
       }
       // The lintel continues around the building past the corner lights.
       h.box(0,4.134,-.211,w+.017,.17,.709,tin);
       h.box(0,4.279,-.267,w+.063,.121,.836,body)
    })
 }
 inAll(x,datum,z,a,()=>{
    for(const s of either){
       const X=s*(L-.497);
       returnLine(h,d,X,-R+.547,.984,accent,body,west);
       const [U,V]=position(X,-R+.333);
       kit.pool(U,V,accent,4.395,4.683,.423);
       const sequence=west?(flip===s?'VSDV':'DSSV'):(flip===s?'DSV':'SSD');
       bay(s*L,-3.281,s*PI/2,2*R-6.744-.003,sequence,s);
       inAll(s*L,0,R-3.852,s*PI/2,()=>sideNumber(h,d,0,5.604,b.id,body,accent,s));
       const [rx,rz]=position(s*L,R-3.852);
       kit.pool(rx,rz,accent,3.871,4.391,.328);
    }
    const stairs=b.id===42||b.id===46;
    bay(0,-R,PI,2*L-1.934,stairs?'VSDSV':flip>0?'DSVSS':'SDVSD',flip)
 })
}
