// Miette • the river end of the first morning shop on Bank.
// The display lives behind the existing mullion, with a small two-sided
// wheat emblem on the pier above the footway.
import {Draw,linear,rng,wood,bronze,cloth,porcelain} from './mesh.js';
import {within} from './streetkit.js';
import {word} from '../highline/garden/sign.js';
import {lathe,ellipsoid} from '../highline/detail.js';

export const mietteHours=[6,15];
const {PI,sin,cos,max,min,hypot,abs}=Math;
const teal=0x244644,ink=0x283433,oak=0x8d512c,tile=0xe5ceb1,clothWhite=0xfaf0da,
      brass=0xc89b56,wax=0xffe9af,clay=0xb04d32;
const shelves=[.924,1.289,1.658],left=-.812,right=.794;
const baked=[0xe38126,0xe99538,0xf4ab4c,0xe19a57,0xf3a555];

// A tiled wall and two-deck oven behind the three cooling trays.
function furniture(q,w){
 const {trim:B,post,line,type}=q;
 B(0,.496,-.974,w-.014,.636,1.362,teal,wood);
 B(0,.805,-.977,w,.065,1.423,oak,wood);
 B(0,.819,-.253,w,.019,.013,brass,bronze);
 B(0,.771,-.275,w-.053,.014,.018,oak,wood);
 B(0,1.814,-2.996,w,2.25,.069,0xbda78b,49);
 for(let i=-5;i<=5;i++)for(let j=0;j<8;j++){
    const x=i*w/11,y=.739+j*.271;
    q.detail.face(q.F.at(x-w/22+.002,-2.952),q.F.at(x+w/22-.002,-2.952),
       q.Y+y,q.Y+y+.266,(i*i+2*j)%7?tile:0xdfc4a2,61)
 }
 B(left,1.34,-2.76,1.438,1.17,.386,ink,49);
 for(let i=0;i<2;i++){
    const y=1.064+.53*i;
    B(left,y,-2.553,1.312,.472,.064,0x485356,49);
    B(left,y,-2.504,1.092,.316,.047,0x222625,49);
    B(left,y-.139,-2.446,.813,.036,.044,brass,bronze);
    for(let s of [-1,1])B(left+s*.384,y-.139,-2.495,.024,.024,.11,brass,bronze)
 }
 B(0,.682,-2.527,w,.131,.833,oak,wood);
 B(0,.432,-2.54,w-.032,.532,.754,teal,wood);
 B(0,1.977,-2.598,w,.053,.706,oak,wood);
 for(let s of [-1,1])line([s*1.39,1.673,-2.896],[s*1.39,1.957,-2.332],.017,ink,49,6);
 for(let i=0;i<3;i++){
    const x=right+(i-1)*.31,r=.127-.012*i;
    post(x,2.004,-2.648,.223+i*.04,r,i===2?clay:clothWhite,porcelain,12);
    post(x,2.228+i*.04,-2.648,.043,r+.011,teal,porcelain,12);
    post(x,2.271+i*.04,-2.648,.029,.043,brass,bronze,9)
 }
 for(let s of [-1,1]){
    const x=left+s*.681;
    for(let z of [-.387,-1.061]){
       post(x,.836,z,1.046,.019,ink,49,8);
       post(x,1.865,z,.039,.034,brass,bronze,9,.018)
    }
    line([x,1.87,-.387],[x,1.87,-1.061],.014,ink,49,6)
 }
 for(let [i,y]of shelves.entries()){
    // Rebated trays. Lip, paper and crumbs stay in the window after service.
    B(left,y-.029,-.739,1.404,.046,.752,ink,49);
    B(left,y-.008,-.739,1.302,.013,.714,clothWhite,cloth);
    B(left,y-.017,-.357,1.401,.043,.029,brass,bronze);
    for(let s of [-1,1])B(left+.672*s,y+.004,-.739,.022,.048,.707,teal,49);
    B(left,y-.022,-.327,.481,.096,.026,teal,wood);
    for(let s of [-1,1])B(left+s*.221,y-.021,-.312,.009,.009,.006,brass,bronze);
    type(left,y-.046,-.311,['RAISIN','BEURRE','SEIGLE'][i],.05,.409,{space:16,depth:0,color:wax});
    const R=rng(764+i);
    for(let j=0;j<22;j++)B(left+R()*1.195-.6,y+.002,-.379-R()*.581,.007+R()*.014,.005,.009,j%2?oak:0xc18b47,wood)
 }
 // Striped cloth under the counter stand, folded over the front edge.
 B(.798,.844,-.828,1.476,.014,1.153,clothWhite,cloth);
 B(.798,.771,-.246,1.476,.16,.011,clothWhite,cloth);
 for(let x of [.118,.149,1.446,1.477]){
    B(x,.852,-.828,.014,.003,1.153,clay,cloth);
    B(x,.771,-.238,.014,.16,.005,clay,cloth)
 }
 post(.462,.852,-.69,.023,.188,teal,porcelain,20,.172);
 post(.462,.874,-.69,.113,.091,teal,porcelain,16,.058);
 post(.462,.985,-.69,.054,.132,teal,porcelain,20,.297);
 post(.462,1.037,-.69,.019,.301,brass,bronze,24);
 post(.462,1.055,-.69,.011,.29,clothWhite,porcelain,24);
 hamper(q);
 sign(q)
}

function hamper({pt,line,detail:d}){
 const x=1.185,z=-.738,y=.853;
 // The rim is hollow even after the last baguette has been sold.
 const p=pt(x,y,z);
 lathe(d,p,[[0,0],[.209,0],[.269,.241],[.246,.241],[.195,.019],[0,.019]],0x77401c,wood,24);
 for(let i=0;i<24;i++){
    const u=sin(i*PI/12),v=cos(i*PI/12);
    line([x+.216*u,y,z+.216*v],[x+.271*u,y+.246,z+.271*v],.01,0xd5a463,wood,5)
 }
 for(let j=0;j<10;j++){
    const a=y+j*.024,b=.214+j*.00553;
    lathe(d,pt(x,a,z),[[b,0],[b+.008,.009],[b+.006,.018]],j%2?0xb8793c:0xca8c4a,wood,24)
 }
 lathe(d,p,[[.263,.227],[.282,.233],[.283,.248],[.271,.258],[.252,.258],[.242,.247],[.242,.227]],0xd9a561,wood,32);
 // A narrow linen lining tucked into the front rim.
 for(let j=0;j<14;j++){
    const ribbon=(i,side)=>{
       const a=(i-7)*.1-.444,h=.178+.015*cos(i*.98);
       const [r,t]=[[.217,.131],[.241,.261],[.288,.267],[.278,h+.017*cos(2*i)]][side];
       return pt(x+r*sin(a),y+t,z+r*cos(a))
    };
    for(let k=0;k<3;k++)d.polygon([ribbon(j,k),ribbon(j+1,k),ribbon(j+1,k+1),ribbon(j,k+1)],j===1||j===12?clay:clothWhite,cloth)
 }
 for(let s of [-1,1]){
    const at=t=>[x+s*(.248+.092*sin(t)),1.074+.083*sin(t),z+.139*cos(t)];
    for(let i=0;i<9;i++)line(at(i*PI/9),at((i+1)*PI/9),.013,0xc58a47,wood,6)
 }
}
function wheat(q,x){
 const a=q.sub(x,0),z=.688,y=2.854;
 a.trim(0,3.155,.367,.079,.331,.077,ink,49);
 a.line([0,3.281,.346],[0,3.281,1.004],.022,ink,49);
 a.line([0,3.025,.349],[0,3.281,.655],.017,ink,49);
 for(let i of [-1,1])a.line([0,3.281,z+.126*i],[0,3.094,z+.126*i],.008,brass,bronze);
 a.line([-.045,y,z],[.045,y,z],.285,brass,bronze,32);
 a.line([-.048,y,z],[.048,y,z],.261,teal,wood,32);
 for(let s of [-1,1]){
    const x=.051*s;
    a.line([x,y-.181,z],[x,y+.179,z],.011,wax,wood,5);
    for(let k of [-1,1])for(let j=0;j<3;j++){
       const u=y-.124+j*.079;
       a.line([x,u,z],[x,u+.067,z+k*.088],.015,wax,wood,6,.03);
       a.line([x,u+.067,z+k*.088],[x,u+.116,z+k*.12],.03,wax,wood,6,.002)
    }
 }
}
function sign({trim:B,type,line}){
 // Light-painted letters on suspended enamel. The sign has no light source.
 const x=.801,y=1.989,z=-.584;
 for(let s of [-1,1]){
    line([x+s*.496,y+.313,z],[x+s*.496,3.481,z],.007,ink,49,5);
    line([x+s*.496,y+.308,z],[x+s*.496,y+.364,z],.017,brass,bronze,7)
 }
 B(x,y,z,1.324,.692,.043,brass,bronze);
 B(x,y,z+.022,1.287,.653,.015,teal,wood);
 for(let s of [-1,1]){
    B(x,y+s*.294,z+.033,1.196,.007,.006,brass,bronze);
    B(x+s*.596,y,z+.033,.007,.593,.006,brass,bronze)
 }
 type(x,y-.011,z+.048,'Miette',.242,1.06,{font:'brush',space:1,color:wax,depth:.011});
 type(x,y-.216,z+.041,'06:00 - 15:00',.079,1.002,{font:'mono',space:9,color:clothWhite,depth:0});
 for(let s of [-1,1])B(x+s*.487,y-.083,z+.038,.167,.009,.009,brass,bronze);
 B(x,y-.083,z+.037,.753,.006,.008,brass,bronze)
}

// Smooth across the rings, leaving some of the normal of each facet for
// the split crust. Keep the window's world-space metric UVs for the grain.
function bands(d,rows,shade){
 const n=rows[0].length;
 const normals=rows.map((row,i)=>row.map((p,j)=>{
    const a=rows[max(0,i-1)][j],b=rows[min(rows.length-1,i+1)][j];
    const c=row[(j+n-1)%n],e=row[(j+1)%n];
    const u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],x=e[0]-c[0],y=e[1]-c[1],z=e[2]-c[2];
    const N=[v*z-w*y,w*x-u*z,u*y-v*x],L=hypot(...N)||1;
    return N.map(q=>q/L)
 }));
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){
    const k=(j+1)%n,b=d.n.length,ids=[[i,j],[i+1,j],[i+1,k],[i,k]];
    d.polygon(ids.map(([a,c])=>rows[a][c]),shade(i,j),wood);
    if(b===d.n.length)continue;
    for(const [h,[a,c]]of ids.entries())for(let s=0;s<3;s++){
       const m=b+h*3+s;d.n[m]=normals[a][c][s]*.84+d.n[m]*.16
    }
 }
}

// Cross-sections share one profile for a cut rye bâtard lying flat and
// for the little loaves standing on end. The cuts recede into the crust.
function bread(D,P,x,y,z,R,upright=false,lean=0){
 const l=upright?.296+R()*.064:.122+R()*.018,r=upright?.055:.081;
 const ang=(R()-.5)*.35,c=cos(ang),s=sin(ang);
 const rows=[[-1,.016],[-.941,.596],[-.816,.904],[-.571,.998],[-.536,.813,1],[-.442,1],[-.074,1.026],[-.039,.817,1],[.069,1.025],[.434,1],[.489,.811,1],[.571,.981],[.829,.89],[.959,.526],[1,.016]];
 const h=r*.731,spin=.123+R()*.414;
 const loaf=rows.map(([f,v])=>Array.from({length:16},(_,j)=>{
    const a=PI*(j+1)/8+spin,face=upright?cos(a):sin(a);
    const k=max(0,face)**4,radius=r*(v+max(0,1-v)*(abs(f)>.8?0:1-k));
    const t=l*f+(upright?.922:.46)*r*(1-f*f)*(upright?sin(a):cos(a));
    if(upright)return P(x+lean*(1+f)*.5+radius*sin(a),y+l+t,z+radius*cos(a)+f*.023);
    const dz=radius*cos(a);
    return P(x+t*c+dz*s,y+max(.001,h+.79*radius*sin(a)),z-t*s+dz*c)
 }));
 bands(D,loaf,(i,j)=>{
    const a=(j+1.5)*PI/8+spin,side=upright?cos(a):sin(a);
    const score=rows[i][2]||rows[i+1][2];
    const caramel=side<-.31?0xbf6324:upright?0xf2ad51:0xce7429;
    const colour=score&&side>.701?(rows[i+1][2]?0xb75620:0xffe4a5):caramel;
    return linear(colour,1.067+.188*R())
 });
 // Pick points on the baked faces themselves for scattered flakes.
 for(let j=0;j<14;j++){
    const a=1+Math.floor(R()*12),b=(upright?12:0)+Math.floor(R()*5);
    const u=loaf[a][b%16],v=loaf[a+1][b%16],w=loaf[a+1][(b+1)%16];
    const r0=.0019+.0021*R(),p=u.map((n,i)=>(n+v[i]+w[i])/3);
    D.stick(...p,.004,r0,j%3?0xffdc98:0x9d471d,cloth,4)
 }
}
function croissant(D,P,x,y,z,R){
 // A rolled crescent, broader at its folded centre. Toasted seams run
 // around the cross-section so the rolls also read from the river path.
 const n=30,scale=.924+R()*.088,offset=R()*.23-.115;
 const shell=Array.from({length:n+1},(_,i)=>{
    const f=(2*i/n-1),a=f*1.593+offset;
    const l=.112*scale,r=(.009+.065*(1-f*f))*(i%3===0&&i!==n/2?.866:1);
    return Array.from({length:12},(_,j)=>{
       const angle=j*PI/6,k=l+r*cos(angle);
       return P(x+k*sin(a),y+max(.001,(.753+sin(angle)*.826)*r),z+.061-k*cos(a))
    })
 });
 bands(D,shell,(i,j)=>{
    const hue=i%3===0?0xffcb79:i%3===2?0xc46c26:baked[i%5];
    return linear(hue,(j<6?1.123:.842)+.228*R())
 });
 D.polygon(shell[0],baked[1],wood);
 D.polygon(shell.at(-1),baked[2],wood)
}
function swirl(D,P,x,y,z,R,berry){
 const r=.092+.014*R(),rot=R()*PI;
 const row=(h,u)=>Array.from({length:20},(_,i)=>{
    const a=i*PI/10+rot,d=u*r*(1+.041*cos(i*PI));
    return P(x+d*sin(a),y+h,z+d*cos(a))
 });
 const rings=[row(.001,.782),row(.019,.913),row(.041,1),row(.068,.961),row(.084,.796),row(.078,.51)];
 bands(D,rings,(i,j)=>linear([0xa44a20,0xd36e24,0xec9941,0xffbb5f,berry?0xb82021:oak][i],1+.19*sin(j)));
 D.polygon(rings.at(-1),berry?0x97293d:0xd28b46,wood);
 if(berry){
    ellipsoid(D,...P(x,y+.106,z),.023,.026,0xb71f29,porcelain,8,4);
    for(let j=0;j<5;j++){
       const a=rot+j*PI*.4;
       ellipsoid(D,...P(x+cos(a)*r*.331,y+.094,z+sin(a)*r*.331),.019,.021,j%2?0xc42629:0xf24043,porcelain,7,4)
    }
 }else{
    const at=t=>P(x+r*.801*t*cos(t*13+rot),y+.083+t*.007,z+r*.801*t*sin(t*13+rot));
    for(let i=0;i<19;i++)D.pin(at(i/19),at((i+1)/19),.007,0xffdda4,cloth,4,.007,false)
 }
}
function batch(q,D,group){
 const P=q.pt,R=rng(217+group*711);
 const shade=(x,y,z,a,b)=>D.polygon(Array.from({length:12},(_,i)=>P(x+a*cos(PI*i/6),y,z+b*sin(PI*i/6))),0xa97950,wood);
 for(let [k,y] of shelves.entries())for(let j=0;j<2;j++)for(let i=0;i<4;i++){
    if((k+3*i+2*j)%4!==group)continue;
    const x=left+(i-1.5)*.318+R()*.016-.008,z=-.551-.314*j+R()*.036-.018;
    shade(x,y+.0002,z,k===0?.107:.128,.086);
    [swirl,croissant,bread][k](D,P,x,y+.001,z,R)
 }
 if(group<3){
    const a=group*2*PI/3+.371,x=.462+.146*sin(a),z=-.69+.146*cos(a);
    shade(x,1.067,z,.1,.094);
    swirl(D,P,x,1.067,z,R,true)
 }
 for(let j=0;j<5;j++)if((j*3+2)%4===group){
    bread(D,P,1.184+(j-2)*.062,.872,-.757+(j%2?.074:-.069),R,true,(j-2)*.074)
 }
}
function closed(q,d){
 const P=(x,y,z,w,h,l,c,m)=>q.F.box(d,x,q.Y+y,z,w,h,l,c,m);
 P(.462,1.078,-.681,.394,.023,.144,oak,wood);
 P(.462,1.186,-.678,.456,.224,.026,brass,bronze);
 P(.462,1.186,-.661,.43,.197,.016,teal,wood);
 for(let [msg,h,size]of [['RETOUR',1.202,.057],['06:00',1.111,.065]])
    word(d,q.F,.462,q.Y+h,-.644,msg,size,{maxWidth:.38,face:wax,depth:0,space:8,mat:wood})
}
export function miette(q,width){
 furniture(q,width);
 wheat(q,-(width+.448)/2);
 // One index buffer. The sign occupies the first range, followed by the
 // goods in reverse order of sale. Clock skips never consume a second batch.
 const D=new Draw('Miette · morning trays');
 closed(q,D);
 const start=D.i.length,baskets=[];
 for(let group=3;group>=0;group--){
    batch(q,D,group);baskets[group]=D.i.length-start
 }
 const stock=q.p.add(D,{role:'miette',layer:false,cut:33,cast:false});
 let last=-1;
 q.p.ticks.push(t=>{
    const m=t.m%1440;
    const i=!within(m,mietteHours)?4:m<526?0:m<749?1:m<854?2:3;
    if(last===i)return;
    stock.geometry.setDrawRange(i===4?0:start,i===4?start:baskets[i]);last=i
 })
}
