// Cabinets and counters cut in real relief behind the leaded shopfronts.
// Glass reflects the arcade; none of the objects below are window cards.
import {Draw,wood,cloth,bronze,porcelain,plant,glow,linear,rng} from '../kit.js';
import {frame,ellipsoid,lathe,oval} from '../detail.js';
import {ground as y} from './plan.js';
import {colours as C} from './base.js';
import {disk,arc,practical,irisMark,petal,bow,fill} from './mould.js';
import {shelf,pile,openPage,mahogany,walnut,brass,shade} from './folios.js';
import {plaque,starMark} from '../letter.js';
const {sin,cos,PI,floor,abs,max,min,hypot}=Math;
const gold=0xd8ad65,paper=0xf0d9ae,petrol=0x174241,pine=0x32504c,iron=0x233033,ruby=0x9c352a;
const light=linear(0xffce7b,1.487);
const paints=[ruby,0xc0884b,0x47707d,pine,0x95b2ad,0x896549,0xd4cb9a,0xb55f36,0x66504c,0xcc9660];
const pick=(r,o=paints)=>o[floor(r()*o.length)];
export function counter(g,d,F,u,v,w,h,t,col=mahogany){
 const box=(a,H,b,width,height,depth,c,k=wood)=>F.box(g,u+a,y+H,v+b,width,height,depth,c,k);
 box(0,.5*(h+.044),0,w-.045,h-.074,t-.07,col);
 box(0,.114,0,w-.014,.173,t-.025,shade);
 box(0,h-.036,0,w,.072,t,walnut);
 box(0,h-.04,t*.5,.967*w,.016,.013,brass,bronze);
 const n=max(1,Math.round(w/1.05)),a=w/n;
 for(let i=0;i<n;i++){
    const b=(i+.5)*a-w*.5;
    F.box(d,u+b,y+h*.5+.036,v+t*.5-.033,a-.113,h-.424,.015,shade,wood);
    F.box(d,u+b,y+h*.5+.039,v+t*.5-.018,a-.162,h-.482,.024,col,wood);
    F.box(d,u+b,y+h-.232,v+t*.5,.194,.041,.052,brass,bronze)
 }
}
function backdrop(g,d,f,q){
 const {ink,plaster,type}=q;
 for(let i of [-1,1]){
    f.box(g,i*3.04,y+1.661,-1.86,.306,3.173,2.098,walnut,wood);
    for(let v of [-.994,-2.117,-2.921])f.box(d,i*2.859,y+1.651,v,.127,3.247,.141,ink,wood);
    for(let u of [.351,1.691,3.023]){
       f.box(g,u*i,y+1.704,-3.139,.148,3.389,.271,ink,wood);
       f.box(d,u*i,y+2.733,-2.973,.213,.072,.141,brass,bronze)
    }
 }
 f.box(g,0,y+2.784,-3.067,6.182,.182,.279,ink,wood);
 f.box(g,0,y+2.671,-3.067,6.184,.053,.297,brass,bronze);
 f.box(g,0,y+.523,-3.119,6.16,.938,.376,ink,wood);
 if(type==='atlas'||type==='books'||type==='time'||type==='toys')return;
 for(let i=0;i<5;i++){
    const u=(i-2)*1.18,t=y+1.68;
    f.box(g,u,t,-2.978,1.104,1.781,.091,shade,wood);
    f.box(g,u,t,-2.912,.973,1.603,.049,ink,wood);
    for(let j of [-1,1]){
       const a=t+.172*j;
       f.box(d,u,a,-2.834,1.101,.046,.321,walnut,wood);
       f.box(d,u,a-.027,-2.762,1.102,.024,.181,brass,bronze)
    }
 }
}
// Physical porcelain, paper cylinders and apothecary jars.
function jar(g,f,u,h,v,w,r,c,tall=false){
 let [x,z]=f.at(u,v),k=tall?bronze:porcelain;
 const base=tall?.82:.68;
 g.stick(x,h,z,.093*w,r*base,c,k,8,r);
 g.stick(x,h+.093*w,z,w*.738,r,c,k,8);
 g.stick(x,h+.831*w,z,.092*w,r,c,k,8,r*.661);
 g.stick(x,h+.923*w,z,w*.077,r*.739,tall?paper:brass,bronze,8);
 f.box(g,u,h+w*.488,v+r*.986,1.131*r,.337*w,.011,paper);
 f.box(g,u,h+w*.495,v+r*1.046,.813*r,.043*w,.003,0x986142)
}
function tea(g,d,f,q,rnd){
 const k=q.id===4;
 counter(g,d,f,.017,-1.868,5.831,1.016,.638,k?pine:mahogany);
 counter(g,d,f,0,-.444,6.167,.633,.723,q.ink);
 const palette=k?[0x318575,0x8ea988,0x6c9958,0xc18547,0x6b9287]:[0x955336,0xca9159,0xe5ad58,0x69342e,0xac6170];
 for(let i=-2;i<=2;i++)for(let t=0;t<2;t++)for(let s of [-1,0,1]){
    const u=i*1.18+.312*s;
    jar(d,f,u,y+1.536+t*.344,-2.775,.217+.071*rnd(),.099+.039*rnd(),pick(rnd,palette),true)
 }
 for(let i=0;i<13;i++){
    const u=i*.397-2.37;
    const [x,z]=f.at(u,-1.834);
    const h=y+1.029;
    if(i%3===2){
       g.stick(x,h,z,.282,.114,0x6c4635,wood,7);
       g.stick(x,h+.281,z,.043,.143,paper,porcelain,7);
       g.stick(x,h+.327,z,.069,.062,brass,bronze,7,.036)
    }else jar(d,f,u,h,-1.834,.173+.122*rnd(),.107+.026*rnd(),pick(rnd,palette))
 }
 for(let i of [-2,-1,0,1,2]){
    const u=i*1.236,v=-.441;
    const H=y+.633,t=(i%2===0?.146:.052);
    const [x,z]=f.at(u,v);
    g.stick(x,H,z,t,.26,q.ink,wood,14);
    g.stick(x,H+t,z,.013,.274,gold,bronze,14);
    const Y=H+t+.016;
    if(i%2===0){
       // A small hand-made tea service, with an open iron loop.
       const c=pick(rnd,[0x4b775d,0xe5dabd,0x42868b,k?0xbc6e37:0x8d4841]);
       lathe(g,[x,Y,z],[[0,0],[.127,.009],[.17,.058],[.212,.177],[.191,.261],[.138,.293],[.111,.287]],c,porcelain,12);
       g.stick(x,Y+.287,z,.03,.143,brass,bronze,12,.113);
       g.stick(x,Y+.311,z,.024,.115,c,porcelain,12,.049);
       ellipsoid(d,x,Y+.364,z,.03,.041,walnut,wood,8,4);
       for(let j=0;j<11;j++){
          const P=a=>f.p(u+.197*cos(a*PI/11),Y+.206+.377*sin(a*PI/11),v);
          d.pin(P(j),P(j+1),.016,iron,bronze,5,.016,false)
       }
       g.pin(f.p(u-.147,Y+.124,v),f.p(u-.301,Y+.226,v),.092,c,porcelain,7,.036);
       g.pin(f.p(u-.301,Y+.226,v),f.p(u-.346,Y+.341,v),.036,c,porcelain,7,.041);
       for(let s of [-1,1]){
          const [a,b]=f.at(u+s*.386,v+.169);
          d.stick(a,H,b,.023,.111,gold,bronze,9,.113);
          d.stick(a,H+.021,b,.128,.053,c,porcelain,9,.086);
          d.stick(a,H+.143,b,.006,.072,0x6c3423,porcelain,9)
       }
    }else{
       for(let s of [-1,0,1])jar(g,f,u+s*.243,Y,v+s*.046,s===0?.459:.342,.112,pick(rnd,palette),true)
    }
 }
 for(let u of [-1.246,1.246,0]){
    const Y=y+(u===0?1.778:1.619),[x,z]=f.at(u,-.591);
    g.stick(x,Y,z,y+2.881-Y,.01,brass,bronze,7);
    g.stick(x,Y+.132,z,.11,.118,gold,bronze,10,.028);
    lathe(d,[x,Y,z],[[.084,-.138],[.171,-.017],[.124,.143],[.053,.172]],linear(u===0?0xffb370:0xffdfa0,1.387),glow,10);
    g.stick(x,Y-.142,z,.03,.096,q.ink,bronze,8);
    practical(g,[x,Y-.128,z],.688,.21)
 }
}

// Small compound flowers, leaf stems and labelled seed drawers.
const bloom=[0xeea486,0xf8d1a0,0xd84845,0xffb247,0xf0e8c4,0xc7a9d9,0x984f87];
export function posy(g,F,u,h,v,rnd,size=.291,col=C.ochre,type=0){
 const [x,z]=F.at(u,v),s=size/.291;
 const vase=type===0;
 lathe(g,[x,h,z],vase?[[.092*s,0],[.133*s,size*.389],[.089*s,size*.631],[.059*s,size*.787],[.071*s,size]]:[[.119*s,0],[.158*s,size*.895],[.161*s,size]],col,porcelain,9);
 g.stick(x,h+size*.938,z,size*.065,(vase?.071:.165)*s,brass,bronze,9);
 const foot=h+.914*size;
 for(let i=0;i<(type===2?14:8);i++){
    const a=i*2.399;
    let l=(vase?.239:.414)*s*(.632+.639*rnd()),r=(.076+.16*rnd())*s,X=x+r*cos(a),Z=z+r*sin(a),Y=foot+l;
    let k=pick(rnd,[0x386448,0x57804e,0x98a650,0x71934d,0x366958]);
    const q=[X,Y,Z];
    g.truss([x,foot,z],q,.006*s,.006*s,k,plant);
    const b=(vase?.042:.097)*s;
    const A=[x+.071*s*cos(a),foot+.034*s,z+.071*s*sin(a)];
    const p=(u,v)=>[x+(X-x)*.703+u*sin(a),foot+l*.59+v,z+(Z-z)*.703-u*cos(a)];
    g.polygon([A,p(b,-.006),q,p(-b,.019)],k,plant);
    if(type!==2){
       let col=pick(rnd,bloom);
       const a0=Math.max(.03,s*(type===1?.068:.046));
       for(let i=0;i<5;i++){
          const pt=(t,m,n)=>[X+m*a0*cos(t),Y+n*a0,Z+m*a0*sin(t)];
          const t=i*1.2566;
          g.polygon([q,pt(t+.672,.966,.847),pt(t,1.523,1.087),pt(t-.662,.965,.921)],linear(col,1.375),15)
       }
       g.polygon([[X-a0*.38,Y+a0*.415,Z-.011],[X,Y+a0*.421,Z+.013],[X+a0*.38,Y+a0*.421,Z-.013]],0xffcd4a,plant)
    }
 }
}
function flowers(g,d,F,q,rnd){
 counter(g,d,F,0,-.548,6.089,.646,.856,q.ink);
 const tall=q.id===6;
 for(let u of [-2.016,0,2.016])practical(g,F.p(u,y+2.136,-.286),tall?1.103:.762,.359);
 for(let k of [-1,1]){
    F.box(g,k*2.259,y+.965,-1.683,1.531,1.851,1.748,shade,wood);
    let a=k*2.256;
    for(let j=0;j<6;j++){
       for(let i=0;i<4;i++){
          let u=a+i*.351-.526,Y=y+.276+j*.235;
          F.box(d,u,Y,-.732,.332,.21,.184,j%2===0?0x855431:walnut,wood);
          F.box(d,u,Y+.014,-.629,.144,.071,.026,brass,bronze);
          F.box(d,u,Y+.021,-.612,.114,.042,.013,paper,porcelain)
       }
    }
    F.box(g,a,y+1.747,-1.434,1.557,.746,.839,C.green,wood)
 }
 for(let j=-2;j<=2;j++)for(let i of [-1,0,1]){
    const u=j*1.18+i*.337;
    let r=pick(rnd);
    if(i===0)posy(d,F,u,y+1.877,-2.744,rnd,.238,r,2);
    else jar(d,F,u,y+1.876,-2.783,.243,.12,r)
 }
 for(let j=0;j<11;j++){
    const u=(j-5)*.481+.044*rnd(),h=y+.648;
    if(tall){
       const side=j%2===1,h1=side?.407+.207*cos(j*1.22):.123;
       F.box(g,u,h+.5*h1,side?-.986:-.543,.423,h1,.429,q.ink,wood);
       posy(d,F,u,h+h1,side?-.986:-.543,rnd,(side?.396:.334)+.082*rnd(),pick(rnd,[0xe1b2a0,0x558790,0xd8c797,0x75a382]),1);
       continue
    }
    if(j%2===0)posy(g,F,u,h,-.407,rnd,.291+.089*rnd(),pick(rnd,[0x909d63,0xab5a3b,0xd07f55,0xc8b08e]),0);
    else{
       F.box(d,u,h+.186,-.849,.411,.373,.39,walnut,wood);
       posy(d,F,u,h+.376,-.798,rnd,.322,pick(rnd),2)
    }
 }
 for(let i of [-1,1]){
    let u=.638*i,[x,z]=F.at(u,-1.134);
    g.stick(x,y+1.977,z,1.192,.019,brass,bronze,5);
    g.stick(x,y+1.786,z,.116,.248,0x8e5943,wood,9,.323);
    g.stick(x,y+1.896,z,.026,.327,C.tile,wood,9);
    posy(d,F,u,y+1.914,-1.131,rnd,.196,gold,2);
    for(let j=0;j<13;j++){
       let v=-1.135+.273*sin(j*2.399);
       let s=u+.281*cos(j*2.399),a=y+1.914,h=.137+.361*rnd();
       d.truss(F.p(s,a,v),F.p(s+.074,a-h,v+.106),.016,.014,pine,plant);
       for(let k=-1;k<=1;k++)petal(d,F,s+.064,a-.955*h+h*.162*(k+1),v+.126,.051,.164,PI+.6*k,k?C.green:0x8f9f59,plant,8)
    }
 }
}
// Mechanical clocks share their pivot convention with the exterior clock.
function watch(g,d,F,u,Y,v,r,q,staticHands=true){
 disk(g,F,u,Y,v,r,r,.084,brass,bronze,26);
 disk(g,F,u,Y,v+.047,r*.932,r*.932,.03,q.id===1?inkClock:paper,porcelain,26);
 const C0=q.id===1?gold:iron;
 for(let j=0;j<12;j++){
    let a=PI*j/6,p=t=>F.p(u+r*t*sin(a),Y+r*t*cos(a),v+.073);
    d.truss(p(j%3===0?.646:.723),p(.853),.048*r,.041*r,C0,bronze);
 }
 disk(d,F,u,Y,v+.079,r*.063,r*.063,.021,brass,bronze,8);
 if(!staticHands)return;
 const hand=(a,l)=>d.truss(F.p(u,Y,v+.08),F.p(u+r*l*sin(a),Y+r*l*cos(a),v+.08),.038*r,.032*r,C0,bronze);
 hand(1.45+u,.63);hand(5.205+Y,.444)
}
const inkClock=0x1e3438;
function clocks(g,d,F,q,rnd,parts){
 const plank=(u,Y,v,w,h,t,c,k=wood)=>F.box(g,u,Y,v,w,h,t,c,k);
 const dark=q.id===1;
 counter(g,d,F,0,-.516,6.217,.74,.67,q.ink);
 for(let s of [-1,1]){
    let u=2.138*s,Y=y+1.304;
    // A row of fret-sawn mantel cases, in different states of repair.
    for(let k of [-1,1]){
       let a=u+.331*k;
       plank(a,y+1.234,-.629,.479,.893,.261,walnut);
       plank(a,y+.814,-.628,.581,.145,.291,mahogany);
       arc(g,F,a,y+1.679,-.629,.199,.174,.038,.271,brass,bronze,13);
       fill(g,F,bow(.21,.189,y+1.667,a,13),y+1.654,-.629,.237,walnut,wood);
       watch(g,d,F,a,y+1.554,-.461,.209,q);
       plank(a,y+1.128,-.474,.291,.427,.067,iron);
       disk(d,F,a,y+1.087,-.426,.083,.083,.047,gold,bronze,10);
       plank(a,y+1.213,-.421,.013,.274,.033,gold,bronze)
    }
    for(let k=0;k<3;k++)watch(g,d,F,s*(1.431+k*.539),y+2.086-(k%2)*.592,-2.913,.246,q)
 }
 let u=dark?0:-.171,Y=y+1.668,v=-1.144;
 plank(u,y+1.586,-1.374,1.535,1.831,.266,q.ink);
 arc(g,F,u,y+2.474,-1.374,.66,.338,.091,.266,brass,bronze,18);
 fill(g,F,bow(.663,.34,y+2.474,u,18),y+2.456,-1.374,.243,mahogany,wood);
 for(let t of [-1,1]){
    const a=u+t*.609;
    plank(a,Y,-1.206,.121,1.66,.123,walnut);
    plank(a,Y,-1.144,.036,1.657,.031,brass,bronze);
 }
 plank(u,y+.984,-1.178,.749,.604,.094,dark?pine:0x60352a);
 watch(g,d,F,u,Y,v,.539,q,false);
 for(let i of [-1,0,1]){
    const Y0=i===0?Y-.295:Y,V=v+(i===0?.126:i<0?.078:.112);
    let moving=new Draw('Iris · '+q.title+(i===0?' pendulum':i>0?' short hand':' minute hand'));
    const c=dark?0xf5d398:iron;
    if(i===0){
       moving.box(0,-.271,0,.026,.542,.025,gold,bronze);
       disk(moving,frame(0,0),0,-.522,0,.127,.127,.042,brass,bronze,20);
       disk(moving,frame(0,0),0,-.522,.029,.09,.091,.017,paper,porcelain,16)
    }else{
       const t=i>0?.26:.411;
       moving.box(0,t*.366,0,i>0?.027:.017,t*1.265,.011,c,bronze);
       disk(moving,frame(0,0),0,t,.001,.025,.025,.018,c,bronze,8)
    }
    parts.push({g:moving,at:F.p(u,Y0,V),a:F.a,i,j:q.id})
 }
 practical(g,F.p(u,y+1.911,-.474),.786,.28)
}

export function orbital(g,d,F,u,h,v,r,tilt=0,planet=0x608684){
 const [x,z]=F.at(u,v);
 const foot=h+r*.37,Y=h+r*1.58;
 g.stick(x,h,z,.109*r,r*.617,walnut,wood,16,r*.52);
 g.stick(x,h+r*.087,z,.345*r,r*.167,brass,bronze,8,r*.062);
 arc(g,F,u,Y,v,r*1.101,r*1.101,.061*r,.127*r,gold,bronze,31,0,PI*2);
 g.pin(F.p(u-1.131*r*sin(tilt),Y-1.131*r*cos(tilt),v),F.p(u+1.124*r*sin(tilt),Y+1.124*r*cos(tilt),v),.034*r,brass,bronze,6);
 const n=18,m=15;
 const P=(i,t,l=1)=>{
    let a=i*2*PI/n,b=(t/m-.5)*PI,z=cos(b)*sin(a),x=cos(b)*cos(a),y=sin(b);
    return F.p(u+r*l*(x*cos(tilt)+y*sin(tilt)),Y+r*l*(y*cos(tilt)-x*sin(tilt)),v+r*l*z)
 };
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const coast=sin(i*1.041+sin(j*.921))*.476+cos(j*1.779+i*.671)*.26+sin(j*.872-i*1.188)*.32;
    const c=j===0||j===m-1?0xdce0cb:coast<.222?planet:coast<.519?0xbda16d:0x9d8352;
    const q=[P(i,j),P(i,j+1),P(i+1,j+1),P(i+1,j)];
    if(j===0)q.pop();if(j===m-1)q.splice(1,1);g.polygon(q,c,porcelain);
    if(j===7)d.truss(P(i,7.5,1.018),P(i+1,7.5,1.018),.017*r,.021*r,gold,bronze)
 }
}
function charts(g,d,F,q,rnd){
 counter(g,d,F,0,-.731,6.147,.638,1.151,q.ink);
 for(let j=-3;j<=3;j++){
    const u=j*.79;
    F.box(g,u,y+1.69,-2.996,.738,2.116,.172,walnut,wood);
    for(let k=0;k<9;k++){
       const h=y+.735+.219*k;
       F.box(d,u,h,-2.892,.721,.203,.157,j%2?0x63403b:shade,wood);
       F.box(d,u,h,-2.812,.641,.153,.027,walnut,wood);
       F.box(d,u,h,-2.783,.221,.064,.039,C.brass,bronze)
    }
 }
 const big=q.id===2,pine=q.ink;
 for(let j=-2;j<=2;j++){
    const u=j*1.244;
    if(big&&j%2===0||!big&&abs(j)===2){
       const r=j===0?.549:big?.349:.267;
       orbital(g,d,F,u,y+.64,-.827,r,.341+.057*j,q.id===2?0x316174:0x8c5243)
    }else if(big||j!==0){
       // Tubes for survey drawings in a tall leather case.
       const [x,z]=F.at(u,-.593);
       g.stick(x,y+.639,z,.444,.208,ruby,wood,12,.182);
       g.stick(x,y+1.049,z,.056,.196,brass,bronze,12);
       for(let i=0;i<8;i++){
          let a=2*PI*i/8,T=F.p(u+.199*cos(a),y+1.199+.427*rnd(),-.593+.201*sin(a)),D=F.p(u+.097*cos(a),y+.987,-.593+.095*sin(a));
          d.pin(D,T,.036,paper,porcelain,7);
          d.pin(T,[T[0],T[1]+.023,T[2]],.038,pick(rnd),bronze,7)
       }
    }
 }
 if(!big){
    // A model of the old twin-boom air mail. The cradle sweeps around both
    // stabilisers and carries the weight at the two lower hinges.
    let Y=y+1.416,v=-.814;
    const p=(u,a,b)=>F.p(u,Y+a+.119*u,v+b);
    g.pin(p(-.591,0,0),p(.354,0,0),.089,paper,porcelain,12,.213);
    g.pin(p(.354,0,0),p(.588,0,0),.213,0x90b09f,porcelain,12,.081);
    g.pin(p(.587,0,0),p(.667,0,0),.081,gold,bronze,11,.012);
    for(let i=0;i<6;i++){
       const u=-.337+.132*i;
       disk(d,F,u,Y+.063+.119*u,v+.115+.132*(u+.228),.041,.039,.039,iron,bronze,11)
    }
    for(let s of [-1,1]){
       g.polygon([p(-.429,.126,.071*s),p(.134,.153,.051*s),p(-.116,.217,.46*s),p(-.369,.193,.457*s)],0xb8593d,wood);
       g.pin(p(-.451,.199,.438*s),p(.073,.194,.438*s),.039,pine,bronze,8,.067);
       g.truss(p(.007,.042,.052*s),p(-.14,.684,.251*s),.08,.104,pine,bronze);
       g.truss(p(-.087,.599,.229*s),p(.037,.201,.054*s),.026,.037,gold,bronze);
       g.truss(p(.257,-.124,.139*s),F.p(s*.383,y+.678,v+s*.281),.048,.061,gold,bronze)
    }
    g.truss(p(-.436,-.073,0),F.p(-.246,y+.671,v),.028,.058,gold,bronze);
    F.box(g,0,y+.672,v,1.129,.064,.814,mahogany,wood);
    plaque(d,...F.p(0,y+.685,-.392),F.a,'AIR MAIL',.057,{color:C.honey,mat:glow})
 }
}
function folios(g,d,F,q,rnd){
 counter(g,d,F,0,-.528,6.145,.616,.798,q.ink);
 for(let j=-1;j<=1;j++){
    shelf(g,d,frame(...F.at(j*1.966,-3.072),F.a),1.954,y+.056,2.794,5,rnd,{step:.403,detail:false,style:1})
 }
 for(let j=-6;j<=6;j++){
    const u=j*.446;
    if(j===0)openPage(d,F,u,y+.62,-.383,1.21,-.226);
    else{
       let t=pile(d,F,u,y+.621,-.362,2+floor(5*rnd()),rnd);
       if(j%2===0||j===1){
          let c=pick(rnd);
          F.box(g,u,t+.251,-.457,.352,.498,.049,c,cloth);
          F.box(d,u,t+.251,-.426,.303,.449,.012,brass,bronze);
          F.box(d,u,t+.251,-.416,.269,.413,.011,c,cloth);
          starMark(d,...F.p(u,t+.234,-.403),F.a,.096,paper,porcelain)
       }
    }
 }
 for(let j of [-2,0,2]){
    const u=j*.872,f=frame(...F.at(u,-1.017),F.a);
    f.box(g,0,y+.93,0,.849,.643,.404,walnut,wood);
    const [x,z]=f.at(0,0);
    g.stick(x,y+1.212,z,.67,.025,brass,bronze,8);
    g.stick(x,y+1.652,z,.171,.242,0xc37847,wood,12,.212);
    g.stick(x,y+1.641,z,.029,.222,light,glow,12);
    practical(g,[x,y+1.56,z],.721,.249)
 }
}
export function dress(add,context,fronts){
 const g=new Draw('Iris · cabinets'),d=new Draw('Iris · porcelain'),parts=[];
 for(let {f,q} of fronts){
    const rnd=rng(q.id*37815+86673);
    backdrop(g,d,f,q);
    const build={books:folios,time:clocks,seeds:flowers,atlas:charts,tea,sweets,toys:theatreBox};
    build[q.type](g,d,f,q,rnd,parts)
 }
 add(g,{cut:134});add(d,{cut:51});
 const moving=[];
 for(const part of parts){
    const obj=add(part.g,{role:'arcade clocks',kinetic:true});
    if(obj?.isObject3D){
       obj.position.fromArray(part.at);obj.userData.meridianShadow=false;
       moving.push({...part,obj})
    }
 }
 context.steps?.push((t,camera)=>{
    const hours=context.scene.userData.solar.hours;
    for(let {obj,a,i,j,at}of moving){
       const dx=obj.position.x-camera.position.x,dz=obj.position.z-camera.position.z;
       obj.visible=(dx*dx+dz*dz)<52**2;
       if(!obj.visible)continue;
       const p=clockPose(i,j,hours,t);
       obj.rotation.set(0,a,p.roll,'YXZ');
       obj.position.set(at[0]+cos(a)*p.u,at[1]+p.h,at[2]-sin(a)*p.u)
    }
 });
 return moving
}
export const clockAngle=(i,j,hours,t)=>i===0?.206*sin(t*PI*1.062+j):
  -2*PI*(i<0?hours%1:(hours+(j===1?0:5))/12);

// Viennoiserie under AMBRE's small, copper-finished glass pendants.
function sweets(g,d,F,q,rnd){
 counter(g,d,F,0,-.669,6.1,.674,.983,pine);
 counter(g,d,F,.055,-2.177,5.971,1.164,.654,q.ink);
 const Y=y+.673;
 const chocolate=0x633929,marzipan=0xe9b974,strawberry=0xbf4943,biscuit=0xcf8546;
 for(let j=-2;j<=2;j++){
    const u=j*1.18;
    for(let r of [-1,0,1]){
       for(let k=0;k<2;k++){
          const a=u+r*.329;
          d.stick(...F.p(a,y+1.53+k*.344,-2.726),.211,.118,pick(rnd,[chocolate,strawberry,biscuit,pine,C.copper]),bronze,8);
          d.stick(...F.p(a,y+1.741+k*.344,-2.726),.024,.128,brass,bronze,8);
          d.stick(...F.p(a,y+1.627+k*.344,-2.726),.05,.119,paper,0,8)
       }
    }
    F.box(g,u,y+1.203,-2.171,1.055,.062,.551,marzipan,wood);
    for(let i=0;i<7;i++){
       const [x,z]=F.at(u-.426+.143*i,-2.177+.079*sin(i));
       g.stick(x,y+1.241,z,.097,.074,i%2?chocolate:biscuit,porcelain,8,.067);
       ellipsoid(d,x,y+1.368,z,.066,.059,i%2?foamWhite:strawberry,porcelain,7,4)
    }
 }
 // Cream cakes of three sizes share a rimmed, stamped serving stand.
 for(let i=-2;i<=2;i++){
    const u=i*1.236,v=-.646;
    const [x,z]=F.at(u,v);
    if(i%2===0){
       const t=i===0?.221:.112;
       g.stick(x,Y,z,.033,.214,brass,bronze,12,.159);
       g.stick(x,Y+.023,z,t-.027,.104,inkClock,bronze,9,.061);
       g.stick(x,Y+t-.009,z,.042,.241,brass,bronze,14,.451);
       g.stick(x,Y+t+.027,z,.026,.439,paper,porcelain,14);
       let a=Y+t+.056;
       let n=i===0?3:2;
       for(let j=0;j<n;j++){
          const r=.339-j*.084;
          const paint=paints[(i+2+j)%paints.length];
          g.stick(x,a,z,.157,r,i===-2?chocolate:i===0?0xe9b9a0:marzipan,cloth,18);
          g.stick(x,a+.065,z,.013,r+.003,i===-2?paper:strawberry,porcelain,18);
          g.stick(x,a+.154,z,.032,r+.005,i===2?0x995435:paper,cloth,18);
          for(let k=0;k<12;k++){
             let f=k*PI/6;
             let X=x+(r-.033)*cos(f),Z=z+(r-.033)*sin(f);
             ellipsoid(d,X,a+.202,Z,.026,.026,k%2===0?strawberry:i===-2?biscuit:chocolate,porcelain,6,3)
          }
          a+=.187
       }
       if(i===0)for(let k=-1;k<=1;k++){
          g.stick(x+k*.079,a,z,.201,.014,k===0?gold:ruby,bronze,7);
          ellipsoid(d,x+k*.079,a+.217,z,.019,.037,light,glow,6,3)
       }
    }else{
       for(let j=0;j<3;j++){
          const v=-.39-j*.242;
          const h=Y+.069+j*.134;
          F.box(g,u,h-.066,v,.871,.128,.247,walnut,wood);
          F.box(d,u,h,v,.826,.01,.216,paper);
          for(let k=-2;k<=2;k++){
             const [x,z]=F.at(u+.149*k,v),c=pick(rnd,[0x81a159,0xde8383,marzipan,0xe8b450,0x985f50]);
             d.stick(x,h+.009,z,.026,.057,c,cloth,8);
             d.stick(x,h+.034,z,.017,.053,paper,porcelain,8);
             d.stick(x,h+.05,z,.026,.057,c,cloth,8,.048)
          }
       }
    }
    for(let k of [-1,1]){
       F.box(d,u+.326*k,Y+.062,-.221,.011,.122,.014,gold,bronze)
    }
    F.box(d,u,Y+.138,-.21,.275,.154,.029,iron,wood);
    F.box(d,u,Y+.151,-.191,.214,.018,.011,brass,bronze);
    F.box(d,u,Y+.112,-.191,.139,.013,.011,paper);
    practical(g,F.p(u,y+2.057,-.35),.697,.237)
 }
}
const foamWhite=0xffe3be;
// A little tide theatre by the toy-maker. A gull follows a painted ray past
// the lanterns, with brass rods pointing down to the crank in the cabinet.
function theatreBox(g,d,F,q,rnd,parts){
 const Y=y+.576;
 counter(g,d,F,0,-.553,6.274,.573,.901,q.ink);
 F.box(g,0,y+1.767,-1.84,6.011,2.387,.25,inkClock,wood);
 for(let i of [-1,1]){
    F.box(g,i*2.936,y+1.615,-1.24,.269,2.217,1.293,q.ink,wood);
    // Folds of the velveteen stage drape.
    for(let j=0;j<6;j++){
       g.stick(...F.p(i*(2.897-j*.071),Y,-.344-j*.097),1.839,.059,0x793330,cloth,7,.097);
    }
 }
 const satellite=1.531;
 disk(g,F,satellite,y+1.768,-1.697,.779,.774,.047,0xc76e44,bronze,37);
 disk(g,F,satellite+.066,y+1.813,-1.662,.701,.712,.032,0xe1b674,bronze,36);
 for(let k=0;k<34;k++){
    const u=-2.616+5.281*rnd(),Y=y+.87+1.471*rnd();
    if(hypot(u-satellite,Y-y-1.768)<.81)continue;
    starMark(d,...F.p(u,Y,-1.586),F.a,rnd()*.04+.019,rnd()<.56?C.honey:light,glow)
 }
 for(let j=0;j<3;j++){
    let v=-.253-j*.378;
    const P=Array.from({length:82},(_,i)=>{
        const u=-2.876+i*.071;
        return [u,Y+.191+.108*j+.064*sin(7.311*u+j*4.7)+.043*cos(u*3.47)]
    });
    fill(g,F,P,Y-.013,v,.033,[0x32645e,0x427788,0x597f8b][j],wood);
    for(let i=1;i<P.length;i++)
       d.truss(F.p(...P[i-1],v+.016),F.p(...P[i],v+.016),.014,.011,j===0?gold:C.limestone,bronze)
 }
 const isle=(u,w,h,k)=>{
    let v=-1.013;
    F.box(g,u,Y+h*.5,v,w,h,w*.78,k,wood);
    const p=(x,t,b)=>F.p(u+x*w,Y+h+t*w,v+b*w);
    for(let s of [-1,1]){
      g.polygon([p(s*.557,0,.467),p(0,.462,.467),p(0,.462,-.467),p(s*.557,0,-.467)],C.copper,bronze);
      g.polygon([p(-.55,0,s*.469),p(.55,0,s*.469),p(0,.461,s*.469)],k,wood);
      for(let j=.433;j<h-.076;j+=.136)
         F.box(g,u+.207*w*s,Y+j,v+w*.39,.051,.071,.029,light,glow)
    }
 };
 for(let i=0;i<5;i++)isle(-2.324+i*.394,.357,.585+.283*rnd(),i%2?C.warm:C.limestone);
 const x=-1.782;
 g.stick(...F.p(x,Y+.15,-.972),1.083,.186,foamWhite,porcelain,9,.13);
 g.stick(...F.p(x,Y+1.228,-.972),.073,.199,redStage,wood,9);
 g.stick(...F.p(x,Y+1.304,-.972),.216,.096,light,glow,9);
 g.stick(...F.p(x,Y+1.521,-.972),.136,.188,redStage,wood,9,.028);
 const f=frame(0,0);
 const size=[.616,.463,.277];
 for(let [i,r]of size.entries()){
    const o=new Draw('Iris · tide toy '+i);
    const p=(u,y,z=0)=>[r*u,r*y,r*z];
    const c=[0xf1c380,0x92c4b7,0xfaead2][i],b=[0xc4674d,0x3b796e,0x67828a][i];
    const path=[[-1,.007],[-.599,.247],[-.189,.481],[.348,.213],[.836,.179],[.982,.091],[.721,-.063],[.216,-.163],[-.267,-.16],[-.63,-.088]];
    const v=p(.026,.061,.116);
    for(let k=0;k<path.length;k++)o.polygon([p(...path[k]),p(...path[(k+1)%path.length]),v],linear(k===3?gold:k>6?b:c,.973),glow);
    o.polygon([p(.112,.064),p(-.573,.133),p(-.489,-.284),p(.175,-.158)],linear(b,1.092),glow);
    o.polygon([p(.81,.171),p(1.182,.291),p(1.11,-.103),p(.78,.041)],linear(c,.943),glow);
    o.truss(p(.36,.102,-.043),p(.139,.646,-.09),.021,.028,brass,bronze);
    disk(o,f,-.63*r,.087*r,.036*r,.057*r,.057*r,.011,inkClock,porcelain,9);
    disk(o,f,-.626*r,.101*r,.036*r+.012,.022*r,.022*r,.002,light,glow,7);
    o.truss(p(0,-.073,-.032),[0,-1.517,-.057],.013,.013,gold,bronze);
    parts.push({g:o,at:F.p([.312,1.645,-.217][i],Y+[1.181,.823,.774][i],[-.842,-.55,-.426][i]),a:F.a,i:3+i,j:q.id})
 }
 for(let u of [-1.701,.417,1.732])practical(g,F.p(u,y+2.126,-.271),.991,.317)
}
const redStage=0xa74738;
export function clockPose(i,j,hours,t){
 if(i<3)return {yaw:0,roll:clockAngle(i,j,hours,t),u:0,h:0};
 const a=(i-3)*2.41+t*.714;
 return {yaw:0,roll:-.084*sin(a*.617),u:.217*sin(a*.5),h:.106*sin(a)}
}
