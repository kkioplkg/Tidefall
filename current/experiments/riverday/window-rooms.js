// A three-metre strip of real rooms over the quay. This kit is visual:
// the rooms have walls, a floor, a sill and an opaque back. The footprint
// stays solid for pedestrians until that address is opened for play.
import {wood,bronze,cloth,gypsum,porcelain,slate,plant} from './mesh.js';
import {part,skins,ink,oak,paper,brass} from './streetkit.js';
import {desk,windowThings} from './belongings.js';
import {chair,sofa,table} from './furnish.js';
const {PI,sin,min,max}=Math;
const fabric=[0x52736a,0xb66543,0x39647b,0x975c51,0xd5ad6d,0x4a684c];
const biscuit=[0xc9beb2,0xb2afa0,0x9caeaa,0xbbac9f,0xb7abae];
const trim=0x533e2d,ceramic=0xd1ba8b;

// A small surface with a relief of the horizon and a window's reflection.
function landscape(a,c){
 a.trim(0,0,0,1.491,.984,.083,trim,wood);
 a.trim(0,0,.046,1.414,.903,.029,paper,cloth);
 a.trim(0,.009,.078,1.226,.762,.043,c,cloth);
 for(let j=-4;j<=4;j++){
    const h=.181+.177*sin(j*.813+.42);
    a.trim(j*.136,-.366+h*.5,.112,.139,h,.039,0x4c5653,cloth)
 }
 a.trim(0,-.23,.142,1.207,.043,.024,0xd19b58,bronze);
 a.trim(.32,.161,.121,.225,.162,.029,0xf4c694,cloth)
}
function plantStand(a,c,n){
 a.post(0,.006,0,.29,.171,c,porcelain,9,.244);
 a.post(0,.256,0,.072,.258,c,porcelain,9);
 for(let j=0;j<n;j++){
    const i=j-(n-1)*.5,t=.61+.46*Math.cos(i*.544),x=i*.092;
    a.line([0,.249,0],[x,t-.14,.076*sin(j*5)],.013,0x2a4e39,plant,4);
    a.line([x*.57,t-.45,.027],[x*1.29,t,.11*sin(j*5)],.102,j%2?0x476d43:0x748342,plant,5,.013)
 }
}
function reading(a,span,n,c=oak){
 const {trim:B}=a;
 for(const s of [-1,1])B(span*s*.5,.193*n,0,.052,.392*n,.251,c,wood);
 for(let j=0;j<=n;j++){
    const y=j*.382;
    B(0,y,0,span,.038,.278,c,wood);
    if(j===n)break;
    const pitch=span/9;
    for(let i=-4;i<5;i++){
       const h=.154+.141*(.5+.5*sin((i+6.4)*8.73+j*3.717));
       B(i*pitch,y+.029+.5*h,0,pitch-.016,h,.198,fabric[(i+10+3*j)%6],cloth)
    }
 }
}
function shadeLamp(a,hours,c){
 a.post(0,0,0,.039,.101,brass,bronze,8);
 a.post(0,.039,0,.463,.022,brass,bronze,6);
 a.post(0,.374,0,.262,.234,c,cloth,10,.149);
 a.bulb(0,.371,0,.297,.024,.298,hours,0xffedac,a.detail,1.161);
 a.light(.002,.334,.035,2.784,2.952,0xffc678,hours)
}

function furnish(q,w,plan){
 const {rank:r,mirror:s,hours,kind}=plan,c=fabric[r%6],W=w*.5;
 const {sub,trim:B}=q;
 const anchor=min(.81,W-.514);
 const shelf=(x,y,z,l,h)=>reading(sub(x*s,z,0,y),l,h);
 const picture=(x=0)=>landscape(sub(x*s,-3.078,0,1.948),c);
 const vase=(x,y,z,col=c,n=5)=>plantStand(sub(x*s,z,0,y),col,n);
 const lamp=(x,y,z,col=paper)=>shadeLamp(sub(x*s,z,0,y),hours,col);
 if(kind===0){
    sofa(sub(.016,-2.393),min(w-.308,2.374),c,false);
    table(sub(-.084,-1.339),1.24,.583,.47,oak,false);
    desk(sub(.097,-1.247,.111,.484),'news');
    vase(anchor,.012,-.797);
    picture();B(-.89*s,.968,-2.892,.577,.086,.47,oak,wood);lamp(-.89,1.014,-2.836)
 }else if(kind===1){
    // Kitchen, including the sink, extractor and crockery.
    B(0,.43,-2.773,w-.16,.853,.717,c,wood);
    B(0,.873,-2.761,w-.14,.08,.766,paper,slate);
    for(let i=-2;i<=2;i++){
       const x=i*(w-.237)/5;
       B(x,.437,-2.401,(w-.267)/5,.719,.035,trim,wood);
       B(x,.741,-2.361,.127,.033,.034,brass,bronze);
       if(i===0)continue;
       B(x,2.065,-2.93,(w-.267)/5,.829,.403,c,wood);
       B(x,1.748,-2.711,.097,.021,.033,brass,bronze)
    }
    B(0,2.411,-2.969,.412,1.363,.324,0x8f8e80,49);
    B(0,1.856,-2.788,.752,.218,.671,ink,49);
    B(.494,1.099,-2.762,.047,.426,.064,brass,bronze);
    B(.447,1.298,-2.658,.143,.041,.214,brass,bronze);
    table(sub(.182,-1.204),1.547,.679,.753,oak,false);
    desk(sub(.031,-1.16,0,.754),'pot',c);
    desk(sub(.431,-1.182,.49,.765),'cup');
    chair(sub(-.64,-1.582,.73),c)
 }else if(kind===2){
    shelf(.188,.221,-2.933,min(2.232,w-.378),5);
    table(sub(0,-1.095),1.853,.761,.777,oak,false);
    chair(sub(-.083,-1.734,.221),c);
    desk(sub(.003,-1.018,-.172,.778),'book',c);
    lamp(-.61,.782,-1.147,0x38815d);
    desk(sub(.524*s,-1.062,.052,.777),'cup')
 }else if(kind===3){
    // An upright with a bench and a score propped above the keys.
    B(0,.692,-2.868,1.786,1.263,.503,ink,wood);
    B(0,1.339,-2.851,1.839,.076,.567,trim,wood);
    B(0,.761,-2.482,1.782,.121,.487,trim,wood);
    B(0,.828,-2.393,1.608,.041,.171,paper,porcelain);
    for(let i=0;i<19;i++)if(i%7!==2&&i%7!==6)B((i-9)*.081,.861,-2.448,.038,.056,.141,ink,wood);
    B(.118,1.078,-2.591,.433,.322,.042,paper,cloth);
    table(sub(.084,-1.647),.936,.421,.454,c,false);
    vase(anchor,.017,-.987);lamp(-.494,1.381,-2.841)
 }else if(kind===4){
    const a=sub(.114,-1.75,s*.269);
    a.line([-.368,0,0],[0,2.436,0],.039,oak,wood,5);
    a.line([.368,0,0],[0,2.436,0],.039,oak,wood,5);
    a.line([0,0,-.61],[0,2.031,0],.039,oak,wood,5);
    a.trim(0,.912,0,1.608,.077,.281,oak,wood);
    landscape(a.sub(0,.032,0,1.47),c);
    picture(-.256);vase(-anchor,.016,-.814,ceramic)
 }else if(kind===5){
    table(sub(0,-1.559),1.49,.88,.746,oak,false);
    for(let j of [-1,1]){
       chair(sub(.956*j,-1.589,-j*1.632),c);
       desk(sub(.419*j,-1.499,1.52*j,.761),'cup',paper)
    }
    desk(sub(0,-1.641,0,.747),'flowers');
    picture(.211)
 }else if(kind===6){
    // A room for wintering plants on two levels.
    B(0,.448,-2.589,2.337,.857,.673,trim,wood);
    for(let j=-1;j<=1;j++)vase(j*.707,.874,-2.549,fabric[j+1],7);
    vase(-anchor,.049,-1.303,ceramic,7);
    chair(sub(.408,-1.51,.591),0x884539);
    lamp(.982,.872,-2.383)
 }else{
    // Tailor. A single garment on a stand, bolts waiting against the wall.
    for(let j=-3;j<=3;j++)q.post(j*.314,.062,-2.857,1.711+.162*sin(j*3.661),.141,fabric[(j+4)%6],cloth,9);
    table(sub(-.145,-1.48),1.037,.684,.766,oak,false);
    B(-.128,.937,-1.482,.392,.264,.217,ink,49);
    q.post(.781,0,-1.646,1.672,.034,brass,bronze);
    q.post(.781,.631,-1.646,.491,.367,c,cloth,8,.147);
    q.post(.781,1.051,-1.646,.409,.151,c,cloth,8,.257);
    q.post(.781,1.478,-1.646,.114,.209,paper,cloth,8,.067);
    lamp(-.584,.773,-1.662)
 }
}

// The distant room is a single surface. At the front of the reveal,
// pleats, small pots and book spines catch real light and cast shadows.
// No new draw calls: use the small-object batch of this row of houses.
export function sillLife({F,d,screen},plan,u,lo,w,h,rail){
 const r=plan.rank,s=r&1?1:-1;
 const tint=[0xbcb49b,0x7b9085,0xb48671,0xd3c6b0,0x97775d][(r>>2)%5];
 if(plan.kind!==5)for(const dir of [-1,1]){
    const n=dir===s?4:2;
    const edge=u+dir*(w*.5-.012);
    for(let i=0;i<n;i++){
       const a=edge-dir*.056*i,b=a-dir*.056;
       const front=-.116+(i%2)*.048,rear=-.068-(i%2)*.048;
       const low=lo+.056+.023*sin(i*.8+dir);
       const hem=lo+.107+.023*sin(i*.8+dir);
       const p=(x,y,z)=>F.p(x,y,z);
       const ribbon=(y,Y,c)=>d.polygon([p(a,y,front),p(b,y,rear),p(b,Y,rear),p(a,Y,front)],c,cloth);
       ribbon(low,hem,0x7f705a);ribbon(hem,lo+h,tint)
    }
 }
 // A very thin outer sash protects window plants and books.
 if(!rail&&r%6<=2){
    const at=(x,y)=>F.p(u+x,lo+y,.203);
    screen.polygon([at(-w/2,.063),at(w/2,.063),at(w/2,.536),at(-w/2,.536)],0x6b8886,35);
    F.box(d,u,lo+.545,.206,w,.021,.028,trim,wood);
    for(let s of [-1,1])F.box(d,u+s*(w*.5-.026),lo+.284,.207,.031,.537,.032,trim,wood)
 }
 if(rail||r%6>2)return;
 const x=u-s*w*.238;
 if(r%6===2){
    for(let j=0;j<3;j++)F.box(d,x+j*.038,lo+.036+j*.055,.041,.247-j*.024,.054,.164,[0x503d33,0x997653,0x335756][j],wood);
    return
 }
 const z=.093;
 d.stick(...F.p(x,lo+.018,z),.159,.096,r%3?0xa66042:0x96825b,porcelain,7,.119);
 d.stick(...F.p(x,lo+.156,z),.037,.128,0x97583c,porcelain,7);
 for(let j=-2;j<=2;j++){
    const base=F.p(x,lo+.18,z);
    const tip=F.p(x+j*.067,lo+.294+.127*Math.cos(j*1.947+r),z+.083*sin(j+r));
    const end=F.p(x+j*.038,lo+.441+.036*sin(j+r),z-.02);
    d.polygon([base,tip,end],j%2?0x536a3b:0x355940,plant)
 }
}

export function fitHome(h,plan,u,lo,width,height,balcony){
 const {p,F,first,H,bw,upper,screen,d}=h,r=plan.rank,window=lo-first;
 const q=part({p,F,Y:first,K:skins.old,tag:'upstairs',shell:upper,detail:upper,tiny:d,glass:screen},u);
 // The return stone stops 5 mm inside the plot at either end. Keep
 // the room lining behind it, including the edges of the slabs and trim.
 const D=3.213,edge=s=>s*u>(h.w-bw)*.5-.001;
 const a=edge(-1)?.026:0,b=edge(1)?.026:0;
 const offset=(a-b)*.5,lining=bw-a-b;
 const plaster=biscuit[(r>>3)%biscuit.length];
 q.box(offset,.034,-D*.5,lining,.076,D,0x885937,wood);
 q.box(offset,H-.062,-D*.5,lining,.152,D,0xe5dcd1,gypsum);
 q.box(offset,H*.5,-D,lining,H,.059,plaster,gypsum);
 const line=H-.667;
 q.trim(offset,line,-D+.057,lining,.057,.073,0xbba990,wood);
 q.trim(offset,.181,-D+.112,lining,.213,.084,trim,wood);
 q.trim(offset,.483,-D+.047,lining,.936,.094,0x62412e,wood);
 q.trim(offset,.965,-D+.11,lining,.044,.088,oak,wood);
 for(let side of [-1,1]){
    // Keep the inside face and the furniture clearance exactly as built.
    if(!(h.returnWindow&&side===1&&edge(side))){
       const thickness=edge(side)?.0375:.071;
       q.box(side*((bw+thickness)*.5-.0635),H*.5,-1.697,thickness,H,3.12,plaster,gypsum)
    }
    q.trim(side*(bw*.5-.081),line,-1.764,.061,.057,2.851,0xbba990,wood);
    q.trim(side*(bw*.5-.071),.116,-1.748,.057,.193,2.781,trim,wood);
 }
 q.pane(0,window,-.152,width,height);
 q.trim(0,window-.033,-.341,width+.16,.093,.639,paper,slate);
 const profile=plan.kind;
 const curtain=q.sub(0,-.319,0,window);
 if(profile===3||profile===6){
    const length=height*(.173+.36*(r%13)/12);
    for(let y=.028;y<length;y+=.076)
       curtain.trim(0,height-y,-.104,width-.014,.046,.067,0xbfa477,wood);
    curtain.trim(0,height-length,-.104,width-.014,.061,.082,trim,wood)
 }else{
    const c=[0xe3c297,0xceb287,0x748778,0xab694f][(r>>2)&3];
    windowThings(curtain,profile===1&&r%3===1?'half':'open',width,height,c)
 }
 if(!balcony&&r%4===0)windowThings(curtain.sub(width*.231,-.018,0,.031),'plant');
 const pt=q.sub(0,0,0,.074);
 furnish(pt,bw-.142,plan);
 const x=(r%11-5)*.056,z=-1.547-(r%3)*.172,y=2.653+(r%5)*.079;
 q.post(x,y,z,H-y,.011,brass,bronze,5);
 q.post(x,y-.201,z,.232,.273,profile%2?ceramic:0x96543e,cloth,10,.089);
 q.bulb(x,y-.213,z,.349,.042,.348,plan.hours,0xffe6ad,upper,1.091);
 q.light(x,y-.239,z,3.252,4.106,0xffd591,plan.hours);
}

// The same positions always get the same objects. These fills use no
// further samples from the builder's roof or planting random streams.
export function counterCase(h,x,width,kind,hours){
 const {p,F,screen,joint,d}=h;
 const q=part({p,F,Y:h.first-4.189+.174,K:skins.old,tag:'behind shop',shell:joint,detail:d,tiny:d,glass:screen},x);
 const plank=(x,y,z,w,c=oak)=>q.trim(x,y,z,w,.076,.543,c,wood);
 const hue=fabric[(kind+3)%6],W=width-.163;
 if(kind===0){
    reading(q.sub(0,-2.711,0,.46),W,4,trim);
    table(q.sub(.026,-1.308),W*.755,.591,.947,oak,false);
    desk(q.sub(.12,-1.167,.23,.95),'news');
    shadeLamp(q.sub(-.567,-1.288,0,.954),hours,hue)
 }else if(kind===1){
    // A bakery's two trays and the wicker baskets on the top shelf.
    for(let i=0;i<2;i++){
       const y=.792+.452*i,z=-.883-i*.243;
       plank(0,y,z,W*.84,trim);
       for(let j=-2;j<=2;j++){
          const x=j*W*.146;
          q.trim(x,y+.086,z,.283,.092,.422,i?paper:0xb2804b,wood);
          q.post(x,y+.143,z,.133,.107,j%2?0xbf793d:0xf3bc71,cloth,7,.066)
       }
    }
    landscape(q.sub(0,-2.839,0,1.997),hue)
 }else if(kind===2){
    plank(0,.628,-.896,W);
    for(let j=-1;j<=1;j++)plantStand(q.sub(j*W*.283,-.878,0,.685),fabric[(j+4)%6],6);
    plank(0,1.649,-2.429,W);
    for(let j=-1;j<=1;j++)q.post(j*W*.314,1.699,-2.371,.424,.137,hue,porcelain,9,.081)
 }else if(kind===3){
    // Dining for two.
    table(q.sub(.01,-1.541),1.187,.926,.801,oak,false);
    for(let j of [-1,1]){
       const x=j*min(.846,W*.36);
       chair(q.sub(x,-1.574,-j*1.276),hue);
       desk(q.sub(.411*j,-1.452,.4,.804),'cup')
    }
    desk(q.sub(.016,-1.518,.14,.806),'flowers');
    landscape(q.sub(0,-2.855,0,1.831),hue)
 }else{
    for(let j=-1;j<2;j++){
       const h=.802+.169*(j+1);
       q.trim(j*W*.287,h*.5,-1.364,W*.253,h,.568,trim,wood);
       plank(j*W*.287,h,-1.362,W*.26,paper);
       const a=q.sub(j*W*.287,-1.376,0,h+.042);
       if(j===0)shadeLamp(a,hours,0xbf7845);
       else desk(a,j<0?'flowers':'pot',hue)
    }
    reading(q.sub(.182,-2.723,0,.946),W*.738,3)
 }
}
