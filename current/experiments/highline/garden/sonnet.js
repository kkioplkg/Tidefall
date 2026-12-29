// SONNET, a circulating library behind the former stationer's windows.
// One clear aisle either side of the reading table and a clear central sill.
import {Draw,cloth,wood,bronze,porcelain,glow,pane,linear,rng} from '../kit.js';
import {frame,ellipsoid,lathe,oval,radiusBox} from '../detail.js';
import {plaque,starMark} from '../letter.js';
import {colours as C} from './base.js';
import {ground} from './plan.js';
import {B,width as W,half as H,depth as L,alcoves,display,globeTable,chaise,coffee,lamp} from './book-plan.js';
import {shelf,pile,folio,openPage,brass,mahogany,walnut,paper,shade} from './folios.js';
import {bow,arc,disk,fill,petal,practical,irisMark} from './mould.js';
const {cos,sin,PI,max,min,floor,abs,sqrt}=Math;
const y=ground+.024,rug=0x9d473a,chart=0x193839,frameGreen=0x314e48,
 cream=0xf5e2c3,pad=0x315c5d,rope=0xc58753,light=linear(0xffd692,1.972);
const pose=([u,v,w,d,a])=>frame(...B.at(u,v),B.a+a);
function shell(g,d,win,q){
 const b=(u,Y,v,w,h,t,c,k=wood)=>B.box(g,u,y+Y,v,w,h,t,c,k);
 // Plank floor, plaster, panelling and the solid ceiling.
 b(0,-.074,-L*.5+.012,W*2,.148,L+.024,0x99623e);
 b(0,3.412,-L*.5,W*2,.112,L,0xdaac7f);
 b(0,1.724,-L-.056,W*2,3.448,.162,0xaa6842);
 for(let i of [-1,1]){
    b(i*(W+.053),1.71,-L*.5,.129,3.43,L,0xbf8d6a);
    b(i*(W-.274),3.204,-L*.5,.679,.304,L,mahogany);
    b(i*(W-.559),3.018,-L*.5,.164,.093,L,walnut);
    b(i*(W-.585),2.968,-L*.5,.074,.041,L,brass,bronze);
    for(let u of [1.09,2.042])b(i*u,3.307,-L*.5,.089,.118,L,walnut)
 }
 for(let j=0;j<6;j++){
    let v=alcoves[0]+1.016-j*2.032;
    b(0,3.231,v,2*W,.292,.138,mahogany);
    b(0,3.108,v,5.416,.084,.187,walnut);
    b(0,3.062,v,4.874,.017,.116,brass,bronze);
    for(let k of [-1,1])g.truss(B.p(k*2.187,y+3.104,v),B.p(k*2.736,y+2.657,v),.124,.134,walnut,wood)
 }
 for(let i of [-1,1]){
    const u=(W+H)*.5*i,w=W-H;
    b(u,1.741,-.951,w,3.404,.079,shade);
    b(u,1.812,-.899,w-.111,2.621,.022,0xaa774f);
    b(i*(W+.051),1.704,.311,.114,3.429,.725,q.ink);
    b(u,.298,-.386,w+.064,.586,1.018,q.ink);
    b(u,.082,.109,w+.068,.138,.117,shade);
    b(u,.583,-.334,w+.063,.029,1.041,brass,bronze);
    b(u,.616,-.377,w,.036,.883,walnut);
    b(u,2.292,-.414,w+.061,.081,1.037,brass,bronze);
    b(u,2.428,-.413,w+.062,.19,1.04,q.ink);
    for(let k of [0,1,2]){
       const a=u+(k-1)*w*.333;
       b(a,.333,.124,w*.298,.273,.052,shade);
       b(a,.333,.15,w*.257,.211,.035,0x8a3b2c);
       if(k===1)irisMark(d,B,a,y+.338,.176,.09,brass,bronze)
    }
    for(let j of [-1,0,1]){
       const t=u+j*(w*.5-.047);
       b(t,1.471,.025,j?.112:.062,1.763,.132,q.ink);
       b(t,1.476,.108,j?.032:.014,1.712,.025,brass,bronze)
    }
    win.face(B.at(u+w*.5,0),B.at(u-w*.5,0),y+.631,y+2.232,0xffdbb4,pane);
    b(i*(H+.041),1.177,-.391,.119,2.376,1.052,q.ink);
    for(let v of [.067,-.818]){
       let [x,z]=B.at(i*(H+.008),v);
       g.stick(x,y,z,.176,.099,brass,bronze,10,.082);
       g.stick(x,y+.173,z,1.927,.075,walnut,wood,10,.057);
       g.stick(x,y+2.084,z,.178,.053,brass,bronze,10,.114)
    }
 }
 b(0,2.905,-.315,6.543,.91,1.141,q.ink);
 b(0,3.299,.127,6.562,.117,.383,shade);
 for(let a of [2.507,3.171])b(0,a,.259,6.487,.041,.053,brass,bronze);
 b(0,2.609,-.771,2.219,.362,.389,walnut);
 b(0,2.367,-.319,2.228,.199,1.081,mahogany);
 b(0,2.23,.17,2.197,.077,.139,brass,bronze);
 for(let k of [-1,1]){
    let u=k*2.137;
    plaque(d,...B.p(u,y+2.744,.271),B.a,k===-1?'READING':'ROOM',.116,{space:3.64,color:cream,mat:porcelain});
    plaque(d,...B.p(u,y+2.608,.271),B.a,k===-1?'SECOND':'HAND',.061,{space:4.914,color:C.brass,mat:bronze})
 }
 // Raised letters have a fine dark keyline against the enamel fascia.
 plaque(d,...B.p(0,y+2.673,.29),B.a,q.title,.303,{space:4.54,weight:.067,color:light,mat:glow});
 for(let t of [-1,1]){
    b(t*1.282,2.834,.27,.014,.446,.027,C.brass,bronze);
    b(t*1.211,2.834,.27,.026,.103,.029,C.brass,bronze)
 }
 b(0,-.001,-.141,2.145,.012,.346,brass,bronze);
 // Carpet — wool runner with cut botanical motifs.
 const line=(u,v,w,d0,h,c)=>{
    let a=w*.5,b=d0*.5;
    d.cap([B.at(u-a,v-b),B.at(u+a,v-b),B.at(u+a,v+b),B.at(u-a,v+b)],y+h,c,cloth)
 };
 for(let [b,h,c]of [[0,.003,rug],[.078,.005,brass],[.103,.007,0x813630],[.311,.009,rope],[.346,.011,rug],[.395,.013,0x72332c]])
    line(0,-6.024,4.622-b*2,9.473-b*2,h,c);
 const diamond=(u,v,w,l,up,c)=>{
   d.cap([B.at(u-w,v),B.at(u,v-l),B.at(u+w,v),B.at(u,v+l)],y+up,c,cloth)
 };
 for(let i of [-1,1]){
   for(let j=-11;j<=11;j++){
      let z=-6.024+.381*j;
      diamond(i*2.097,z,.086,.129,.011,cream);
      diamond(i*2.097,z,.042,.047,.013,chart)
   }
   for(let j=-4;j<=4;j++)diamond(.384*j,-6.024+4.513*i,.13,.087,.011,brass)
 }
 for(let j=-2;j<=2;j++){
    let v=-6.024+j*1.571;
    diamond(0,v,1.38,.739,.016,0xb76b42);
    diamond(0,v,1.233,.668,.018,0x3c4843);
    diamond(0,v,1.063,.588,.02,0x8d4234);
    for(let u of [-.643,0,.643])diamond(u,v,.103,.126,.022,0xd0965d)
 }
}
function exhibition(g,d,rnd){
 for(let i of [-1,1]){
    let u=i*2.127;
    for(let j=-2;j<=2;j++){
       let a=u+j*.381,c=j%2===0?C.cast:C.wine;
       const top=pile(d,B,a,y+.638,-.394,2+floor(4*rnd()),rnd,.245,.326);
       const cover=[0xd4ad68,0x396463,0x973f32,0x384958,0xb9804f][i>0?2-j:j+2];
       B.box(d,a,top+.171,-.388,.24,.344,.073,cover,cloth);
       B.box(d,a,top+.178,-.342,.183,.282,.021,C.copper,bronze);
       B.box(d,a,top+.174,-.326,.169,.266,.017,cover,cloth);
       starMark(d,...B.p(a,top+.156,-.314),B.a,.054,C.limestone,porcelain);
       for(let k of [0,1])B.box(d,a,top+.262+.014*k,-.314,.114-.013*k,.006,.008,C.limestone);
    }
    B.box(g,u,y+1.406,-.601,1.979,.052,.423,walnut,wood);
    for(let j=-1;j<=1;j++){
       const a=u+j*.604;
       let n=2+floor(5*rnd());
       let top=pile(d,B,a,y+1.439,-.606,n,rnd,.232,.259);
       if(j===0)openPage(d,B,a,top,-.556,.826,.092,false)
    }
    const [x,z]=B.at(u,-.291);
    g.stick(x,y+2.161,z,.032,.073,light,glow,9);
    practical(g,[x,y+2.105,z],.944,.31)
 }
}

function table(g,f,w,d,h){
 const pack=(u,Y,v,a,b,c,k,m=wood)=>f.box(g,u,y+Y,v,a,b,c,k,m);
 for(let s of [-1,1]){
    for(let t of [-1,1]){
       let [x,z]=f.at((w*.5-.144)*s,(d*.5-.144)*t);
       lathe(g,[x,y+.009,z],[[.061,0],[.061,.066],[.038,.131],[.048,.229],[.029,.263],[.042,.459],[.059,.548],[.059,h-.056]],walnut,wood,7);
       g.stick(x,y+.053,z,.029,.064,brass,bronze,7);
    }
    pack(s*(w*.5-.141),h-.158,0,.099,.161,d-.184,mahogany);
    pack(s*(w*.5-.088),h-.114,0,.009,.022,d-.156,brass,bronze);
    pack(0,h-.158,s*(d*.5-.141),w-.217,.16,.098,mahogany)
 }
 pack(0,h-.046,0,w,.093,d,walnut);
 pack(0,h-.025,0,w+.007,.013,d+.008,brass,bronze);
 pack(0,h+.001,0,w-.154,.008,d-.146,frameGreen,cloth)
}
export function readingLamp(g,d,F,u,Y,v,r=.175,col=0xffcb83){
 const [x,z]=F.at(u,v),k=r/.175;
 lathe(g,[x,Y,z],[[0,0],[.135*k,.01],[.116*k,.027*k],[.05*k,.044*k],[.024*k,.081*k],[.019*k,.367*k],[.069*k,.412*k]],brass,bronze,12);
 lathe(g,[x,Y+.355*k,z],[[r,0],[r,.033*k],[.671*r,.17*k],[.521*r,.202*k],[.011,.212*k]],linear(col,1.526),glow,12);
 d.stick(x,Y+.354*k,z,.013*k,r+.002,brass,bronze,12);
 d.stick(x,Y+.567*k,z,.041*k,.026*k,brass,bronze,9,.011*k);
 practical(g,[x,Y+.314*k,z],.426*k,.186*k)
}
function tables(g,d,rnd){
 const main=pose(display),t=.851;
 table(g,main,display[2],display[3],t);
 for(let i of [-1,1])for(let j of [-1,1]){
    pile(d,main,.509*i,y+t+.006,j*.713,2+floor(rnd()*4),rnd,.282,.369)
 }
 openPage(d,main,0,y+t+.006,.517,1.006,-.084);
 pile(d,main,-.395,y+t+.006,.181,4,rnd);
 pile(d,main,.441,y+t+.006,-.143,3,rnd);
 readingLamp(g,d,main,-.081,y+t+.006,-.348,.221);
 const a=pose(globeTable);
 table(g,a,globeTable[2],globeTable[3],.753);
 const b=pose(coffee),[x,z]=b.at(0,0);
 radiusBox(g,x,y+.014,z,.214,.061,brass,bronze);
 lathe(g,[x,y+.047,z],[[.127,0],[.05,.068],[.028,.239],[.031,.338],[.112,.464]],walnut,wood,9);
 radiusBox(g,x,y+.49,z,.311,.054,mahogany,wood,16);
 d.stick(x,y+.542,z,.003,.276,paper,porcelain,16);
 folio(d,b,-.05,y+.548,.016,0x983931,.199,.241,.038,-.113);
 const [a0,b0]=b.at(.133,-.063);
 d.stick(a0,y+.548,b0,.017,.081,0x97afab,porcelain,12,.094);
 d.stick(a0,y+.564,b0,.093,.042,cream,porcelain,12,.064);
 d.stick(a0,y+.657,b0,.003,.055,0x53261e,porcelain,12);
 for(let j=0;j<7;j++){
    let q=i=>b.p(.186+.043*sin(i),y+.61+.034*cos(i),-.063);
    d.pin(q(j*.493),q((j+1)*.493),.007,cream,porcelain,5,.007,false)
 }
}
function readingChair(g,d){
 const f=pose(chaise);
 const pack=(u,Y,v,w,h,t,c,k=cloth)=>f.box(g,u,y+Y,v,w,h,t,c,k);
 for(let i of [-1,1]){
    for(let j of [-1,1]){
       const [x,z]=f.at(i*.773,j*.299);
       g.stick(x,y+.009,z,.216,.046,walnut,wood,8,.071);
       g.stick(x,y+.021,z,.034,.052,brass,bronze,8)
    }
 }
 pack(0,.212,0,1.892,.132,.808,walnut,wood);
 pack(0,.291,0,1.839,.077,.803,frameGreen);
 const cushion=(u,Y,v,w,h,t,r,c)=>{
    // Cross section through the seat and rounded piping, sewn along U.
    const P=h*.5,Q=t*.5;
    const profile=[];
    for(let i=0;i<4;i++){
       const a=i*PI/2,X=(i===0||i===3?1:-1)*(Q-r),D=(i<2?1:-1)*(P-r);
       for(let j=0;j<=3;j++){
          const b=a+PI*j/6;
          profile.push([v+X+r*cos(b),Y+D+r*sin(b)])
       }
    }
    let A=profile.map(([x,t])=>f.p(u-w*.5,y+t,x)),D=profile.map(([x,t])=>f.p(u+w*.5,y+t,x));
    for(let j=0;j<A.length;j++){
       let k=(j+1)%A.length;
       g.polygon([A[j],A[k],D[k],D[j]],c,cloth)
    }
    g.polygon(A,c,cloth);g.polygon(D.reverse(),c,cloth)
 };
 for(let i of [-1,1]){
    cushion(.401*i,.389,.057,.794,.154,.693,.035,pad);
    cushion(.401*i,.701,-.293,.792,.69,.224,.086,pad);
    cushion(.889*i,.479,.028,.164,.436,.772,.073,frameGreen);
    pack(.889*i,.428,.399,.174,.029,.033,brass,bronze);
    for(let u of [.184,.602]){
       for(let k of [.606,.816]){
          const [x,z]=f.at(i*u,-.179);ellipsoid(d,x,y+k,z,.019,.022,brass,bronze,7,4)
       }
    }
    pack(i*.406,.419,.404,.768,.007,.009,rope)
 }
 pack(0,.504,-.411,1.847,.68,.076,mahogany,wood);
 const [x,z]=B.at(lamp[0],lamp[1]);
 g.stick(x,y+.006,z,.047,.218,C.copper,bronze,12,.185);
 g.stick(x,y+.043,z,1.484,.033,brass,bronze,10,.023);
 lathe(g,[x,y+1.434,z],[[.148,0],[.227,.038],[.271,.182],[.216,.334],[.091,.436],[.019,.439]],linear(0xffd295,1.714),glow,16);
 g.stick(x,y+1.86,z,.105,.083,C.copper,bronze,10,.02);
 practical(g,[x,y+1.498,z],1.543,.327)
}
function lamps(g,d){
 for(let [j,v]of alcoves.entries()){
    const [x,z]=B.at(0,v);
    const r=j===1||j===3?.303:.206,t=j===1||j===3?2.436:2.704;
    const h=y+t;
    g.stick(x,h,z,3.33-t,.016,C.copper,bronze,8);
    lathe(g,[x,h,z],[[r,0],[r,.062],[r*.658,.183],[r*.21,.241]],0x224e4b,bronze,14);
    lathe(g,[x,h,z],[[0,-.062],[r*.622,-.049],[r*.946,0]],light,glow,14);
    d.stick(x,h,z,.014,r+.004,brass,bronze,14);
    d.stick(x,h+.219,z,.087,r*.301,brass,bronze,8,.021);
    practical(g,[x,h-.122,z],j===1||j===3?2.786:1.694,.344);
    for(let k of [-1,1]){
       const [u,w]=B.at(k*2.347,v);
       g.stick(u,y+2.891,w,.447,.023,C.copper,bronze,7);
       d.stick(u,y+2.862,w,.097,.093,mahogany,wood,9,.057);
       g.stick(u,y+2.846,w,.021,.072,light,glow,8);
       practical(g,[u,y+2.783,w],.652,.211)
    }
 }
}
function picture(g,d){
 // A shallow brass, lacquer and paper relief of Oros above an old waterline.
 B.box(g,0,y+1.731,-L+.114,6.33,3.417,.134,mahogany,wood);
 B.box(g,0,y+1.731,-L+.236,5.844,2.877,.163,frameGreen,wood);
 for(let i of [-1,1]){
    B.box(g,i*2.662,y+1.737,-L+.323,.048,2.499,.032,C.brass,bronze);
    B.box(g,0,y+1.737+i*1.224,-L+.323,5.366,.051,.032,C.brass,bronze)
 }
 const F=frame(...B.at(0,-L+.331),B.a),Y=y+1.356;
 F.box(g,0,y+1.733,0,4.917,2.262,.039,chart);
 disk(g,F,.537,Y+.354,.043,.996,.996,.01,0xd99d5b,bronze,52);
 disk(g,F,.442,Y+.349,.058,.938,.937,.01,0x417269,porcelain,52);
 for(let k=-28;k<=28;k++){
    let u=k*.081,a=.13+.325*(.5+.5*cos(k*.479+1.34))+.057*cos(k*1.518);
    const h=k===-10?.829:a;
    F.box(d,u,Y-.149+h*.5,.071,.072,h,.021,k%3===0?0x9a5c3d:0x2b4b4a,wood);
    if(k%4===0||k===-10)F.box(d,u,Y-.137+h*.5,.089,.011,h-.024,.014,C.brass,bronze)
 }
 for(let i=0;i<7;i++){
    for(let j=-4;j<=4;j++){
       const u=j*.491-.067*sin(i*3.417+j);
       F.box(d,u,Y-.219-i*.067,.077,.419+.134*cos(i*2.43+j),.023,.016,(i+j+17)%3?0x4d7972:brass,bronze)
    }
 }
 for(let j=0;j<23;j++){
    const a=-2.218+4.4*j/22,Y0=Y+.613+.688*(.5+.5*sin(j*2.717));
    if(abs(a-.447)<1.11)continue;
    starMark(d,...F.p(a,Y0,.043),F.a,j%6===0?.062:.027,cream,bronze)
 }
}
export function sonnet(g,d,glass,add,q){
 const rnd=rng(14251),body=new Draw('Iris · Sonnet'),fittings=new Draw('Iris · book room'),bindings=new Draw('Iris · bindings');
 shell(body,fittings,glass,q);exhibition(body,fittings,rnd);
 const titles=[['FICTION','VOYAGES','SEA','LOCAL','POETRY'],['MAPS','ARBOUR','SCIENCE','SONGS','HISTORY']];
 for(let s of [-1,1])for(let [j,t]of alcoves.entries()){
    const f=frame(...B.at(s*(W-.201),t),B.a-s*PI*.5);
    shelf(body,bindings,f,2.017,y,2.941,6,rnd,{step:.362,tag:titles[s===1?0:1][j],style:j%2?2:0})
 }
 lamps(body,fittings);readingChair(body,fittings);picture(body,fittings);tables(body,fittings,rnd);
 add(body);add(fittings,{cut:59});add(bindings,{cut:32})
}
