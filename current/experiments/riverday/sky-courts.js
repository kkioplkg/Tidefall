import {conservatory} from './meridian-conservatory.js';
// Four planted terraces, a street gallery and thirty private rooms.
import {Draw,chord,frame,rng,wood,bronze,slate,cloth,gypsum,plant,porcelain} from './mesh.js';
import {meridian as M,road} from './layout.js';
import {part,skins,business,brass,ink,oak,paper} from './streetkit.js';
import {chair,table} from './furnish.js';
import {pot} from './belongings.js';
import {leaf} from './tender.js';
import {lite,storey,civicBays,galleryDatum,galleryStep} from './meridian-grid.js';
import {birch} from './street-canopy.js';
const {PI,sin,cos,round}=Math;
const cove=0x343a40,sill=0xbaa18a,copper=0xa0734f,honey=0xe3c286,shade=0x664731;
const hearths=[0xc47447,0x4b776e,0x42617b,0xb0553a,0x547369,0xcba05d];
const clay=[0xa74d32,0xefbb77,0x718d74,0xb85936,0xf9d79a];
const bark=[0x467244,0x759951,0x8eae64,0x497557,0x6c823f];

// Store the relative position of surfaces in the existing vertex channels.
// x and y use UV, z uses the fractional part of the material tag. The
// integral part is 72 and the other style value is the lamp's timetable.
// No additional lights, draw calls or per-frame scan of the thirty rooms.
function circuit(q,time,x,y,z){
 const parts=[q.shell,q.detail,q.tiny],start=parts.map(g=>g.p.length);
 const [X,Y,Z]=q.pt(x,y,z),{u,w}=q.F;
 return ()=>{
    for(let [k,g] of parts.entries())for(let i=start[k],j=i/3*2;i<g.p.length;i+=3,j+=2){
       if(g.t[j]===60||g.t[j]===6)continue;
       const dx=g.p[i]-X,dz=g.p[i+2]-Z;
       g.b[j]=dx*u-dz*w;g.b[j+1]=g.p[i+1]-Y;
       g.t[j]=72+Math.max(-.47,Math.min(.47,(dx*w+dz*u)/24));
       g.t[j+1]=business(time)
    }
 }
}

// A shallow fascia ties each projecting room back to the ribs beside it.
function base(q,w,reach,thick){
 const {box,trim}=q;
 box(0,-thick/2,(reach-.2)/2,w,thick,reach+.2,cove,49);
 box(0,-.078,reach/2,w+.048,.15,reach+.04,sill,slate);
 box(0,-thick+.049,reach/2,w-.28,.124,reach-.03,shade,wood);
 box(0,-thick*.51,reach,w+.064,thick*.41,.118,0x8b6744,48);
 trim(0,-thick*.345,reach+.074,w+.052,.042,.072,honey,bronze);
 trim(0,-thick+.122,reach-.116,w-.075,.083,.336,ink,49);
 for(const side of [-1,1]){
    const x=side*w*.5;
    box(x,-thick*.613,reach*.5,.198,thick*.715,reach+.077,0x856248,48);
    trim(x+.091*side,-.172,reach*.5,.045,.095,reach+.08,brass,bronze)
 }
}
function parapet(q,w,z,h=1.215){
 const {box,trim,pane}=q,n=Math.ceil(w/1.66),step=w/n;
 box(0,.121,z,w,.247,.18,ink,49);
 box(0,h,z,w,.076,.115,honey,48);
 trim(0,h-.133,z,w,.041,.048,ink,bronze);
 for(let i=0;i<=n;i++){
    const x=i*step-w/2;
    trim(x,h/2,z,.049,h,.063,ink,49);
    if(i<n)pane(x+step/2,.196,z-.032,step-.047,h-.324,0x809590)
 }
}
function grasses(q,w,seed,flowers=false){
 const {trim,pt,tiny}=q,r=rng(seed);
 trim(0,.377,0,w,.754,.929,0x896443,wood);
 trim(0,.753,0,w+.078,.112,.981,sill,slate);
 trim(0,.811,0,w-.091,.071,.853,0x3c3024,4);
 for(let j=0;j<w*3;j++){
    const x=(r()-.5)*(w-.274),z=r()*.745-.328,height=.264+.325*r();
    const c=bark[j%5];
    for(let k=0;k<11;k++){
       let a=r()*6.28,v=.196+.252*r();
       leaf(q,x,.84,z,a,v,.05+.044*r(),height*(.14+r()),k%4?c:bark[(j+k)%5],q.detail)
    }
    if(j%2===0&&flowers){
       const tip=pt(x+.06,.989+height,z);
       tiny.pin(pt(x,.837,z),tip,.011,0x708046,plant,4);
       tiny.stick(...tip,.078,.061,j%4?0xffdba9:0xeea078,cloth,5,.097)
    }
 }
}

function orchard(q,w,seed,cover){
 const {p,F,box,trim,bulb,sub,pt,detail}=q,R=rng(seed);
 const D=8.71,end=w*.5;
 base(q,w,D,1.058);
 parapet(sub(0,D-.154),w-.19,0,1.407);
 for(const s of [-1,1])parapet(sub((end-.12)*s,(D+1.922)/2,PI*.5),D-1.96,0,1.407);
 // Ribbed soffit, deep beams and two narrow copper shoes under each bay.
 const bays=round(w/5.8),step=w/bays;
 for(let i=0;i<=bays;i++){
    const x=i*step-end+(i===0?.27:i===bays?-.27:0);
    box(x,-1.269,D*.503,.43,.568,D-.083,0x483b32,49);
    detail.truss(pt(x,-3.148,1.98),pt(x,-1.191,6.91),.31,.374,copper,48);
    trim(x,-1.432,7.711,.469,.088,1.839,brass,48);
    // Keep the underside of each canopy visible from the plaza. Slim
    // downlights are staggered on the piers, not a continuous edge strip.
    const post=sub(x,7.554);
    post.box(0,.684,0,.126,1.368,.144,0x5a4835,48);
    post.trim(0,1.395,0,.237,.059,.198,copper,48);
    post.bulb(0,1.175,0,.109,.376,.171,[17.25,22.5],0xffdc98,q.shell,.87);
    post.bulb(0,1.384,0,.201,.035,.174,[17.25,22.5],0xffdd95,q.detail,.77);
    if(i===bays)continue;
    for(let j=0;j<7;j++)trim(i*step-end+step*(j+.5)/7,-1.052,D*.583,.632,.093,6.847,0x94613c,wood);
    bulb(i*step-end+step*.5,-1.107,7.91,.436,.035,.251,[17.25,22.5],0xffcf93,detail,.79)
 }
 // A reading shelter occupies one end only. Leave most of the trees open
 // to the sky and the lift slot clear in the middle of the river face.
 const shelter=sub((end-4.62)*cover,0);
 shelter.box(0,5.354,3.743,9.316,.296,7.775,cove,49);
 shelter.box(0,5.253,7.616,9.357,.211,.157,brass,48);
 for(let x of [-4.165,0,4.165]){
    shelter.box(x,2.596,6.986,.223,5.327,.245,copper,48);
    for(let s of [-1,1])shelter.trim(x+s*.094,2.61,7.111,.044,5.196,.111,honey,48)
 }
 for(let j=0;j<18;j++)shelter.trim(-4.3+j*.5,5.136,4.653,.35,.113,5.729,oak,wood);
 for(let j of [-1,1]){
    const b=shelter.sub(j*2.03,4.603);
    const light=circuit(b,[17,22.167],0,2.111,-.095);
    // Set a shallow bookshelf in front of the illuminated corner mullion.
    // It gives the back of the shelter a dark edge even after sunset.
    b.box(0,2.579,-1.414,4.114,5.226,.201,0x7d5841,wood);
    b.trim(0,2.483,-1.289,3.681,3.898,.139,0x674632,wood);
    for(let j=0;j<=4;j++)b.trim((j-2)*.912,2.434,-1.211,.069,3.927,.082,copper,48);
    if(j===cover){
       b.box(0,.381,-1.016,3.496,.731,.56,0x355149,wood);
       for(let n=0;n<=3;n++){
          b.trim(0,.746+n*.438,-1.05,3.523,.057,.461,oak,wood);
          if(n<3)for(let i=0;i<25;i++){
             const h=.214+((i*2+n*3)%7)*.019,x=-1.598+i*.128;
             if((i+5*n)%12<3)continue;
             b.bit(x,.774+n*.438+h*.5,-1.0,.105,h,.258,hearths[(i*i+n+i)%6],cloth)
          }
       }
       b.trim(0,2.131,-.991,3.381,.081,.249,ink,49);
       b.bulb(0,2.084,-.939,3.223,.032,.093,[17,22.167],0xffcd7a,detail,.714)
    }else{
       b.trim(0,2.441,-1.074,2.524,1.793,.158,cove,49);
       b.trim(0,2.441,-.985,2.412,1.697,.046,paper,cloth);
       const coast=(x,h,z,w,t,c)=>b.bit(x,h,z+.647,w,t,.015,c,cloth);
       coast(0,2.441,-1.597,2.174,1.465,0xb2c4bd);
       coast(0,2.153,-1.583,2.174,.898,0x47647a);
       coast(0,2.238,-1.573,2.174,.143,0x638284);
       coast(.63,1.923,-1.561,.914,.446,0x314445);
       for(let k=0;k<6;k++)coast(-.811+k*.093,2.152-k*.067,-1.552,.21-.012*k,.034,0xf1cb87)
    }
    b.box(0,.026,.34,3.983,.048,2.69,0xb39273,wood);
    table(b,1.331,.913,.741,oak,false);chair(b.sub(-1.11,0,1.43),0x8d4a33);chair(b.sub(.984,.139,-1.17),0x5a7469);
    pot(b,.439,.743,-.194,.145);
    b.bit(-.229,.778,-.027,.344,.066,.419,j>0?0x286166:0x923d32,cloth,.118);
    b.bit(-.213,.817,-.023,.285,.012,.367,paper,cloth,.118);
    b.post(.17,.742,.212,.151,.074,paper,porcelain,9);
    b.post(.17,.895,.212,.006,.066,0x6a4024,wood,9);
    b.post(0,3.047,0,2.109,.027,ink,49,5);
    b.post(0,2.934,0,.281,.374,brass,48,9,.131);
    light();
    b.bulb(0,2.903,0,.453,.091,.45,[17,22.167],0xffdf9a,detail,.862)
 }
 const start=-end+.812,width=w-10.86,count=round(width/4.36);
 for(let i=0;i<count;i++){
    const a=(i+.5)/count,dx=width/count;
    const u=(start+a*width)*cover,z=5.38+(i%2?.833:-.734);
    const bed=sub(u,z);
    // Alternate glazed doors and fixed panes at the back of the garden.
    if(i%3===0){
       const exit=sub(u,2.743);
       exit.box(0,1.701,0,2.722,3.402,.174,0x24313b,49);
       exit.box(0,3.22,.181,2.863,.241,.556,copper,48);
       exit.bulb(0,3.07,.299,1.888,.073,.136,[17,22.5],0xffdea5,detail,.759);
       for(let s of [-1,1]){
          exit.trim(s*1.254,1.543,.154,.127,3.086,.264,honey,48);
          exit.trim(s*.059,1.443,.167,.076,2.889,.178,brass,48);
          exit.box(s*.659,1.522,.081,.986,2.67,.077,0x263f4b,1);
          exit.trim(s*.212,1.082,.227,.049,.822,.11,brass,48)
       }
    }
    const light=circuit(bed,[17.25,22.5],0,1.877,1.16);
    bed.box(0,.032,D-1.106-z,dx-.167,.044,1.819,0xba906b,wood);
    bed.box(0,.464,0,dx-.274,.938,2.495,0xb29471,slate);
    bed.box(0,.96,0,dx-.173,.156,2.568,0xdfc696,slate);
    bed.trim(0,1.033,0,dx-.538,.121,2.268,0x405336,plant);
    bed.trim(0,.143,1.27,dx-.331,.177,.107,ink,49);
    const type=i%3===1?0:birch,m=type===0?.61+R()*.105:.54+R()*.201;
    const [x,t]=F.at(u,z);
    p.elm.terrace(x,t,m,type,q.Y+1,1.06,type===birch?1.29:1.01,PI*R());
    if(i%2===0){
       const seat=bed.sub(0,1.644);
       seat.box(0,.37,0,dx-.574,.169,.72,oak,wood);
       for(const v of [-1,1])seat.trim(v*(dx*.5-.605),.206,0,.101,.393,.566,ink,49)
    }
    grasses(sub(u,D-.884),dx-.237,seed+i,true);
    bed.trim(0,.981,1.136,.87,.217,.273,ink,49);
    bed.bulb(0,1.102,1.136,.779,.067,.201,[17.25,22.5],0xffc884,detail,.99);
    light();
    bed.bulb(0,.348,1.283,dx*.578,.052,.077,[17.33,22.5],0xffcc81,detail,.643)
 }
 for(let i=0;i<3;i++)pot(shelter,-2.937+i*.426,.02,6.335,.209+i*.091,clay[i+1],false)
}

// Five minutes is the precision used by every other business clock.
// Keep a few homes dark even at dinner, and only three past eleven.
export const homeHours=id=>[[17,22.5],[19.75,22],[18.75,23.75],[7,16.25],[20,22.75],
 [18,20.5],[20.5,22.25],[17.75,21.5],[15,18.5],[6.5,17.5]][id%10];

// Furniture stops behind the glass. The sill, head and steel verticals
// coincide with the rest of the shaft; no nose slab or exterior guardrails.
export function homeLamp(id){
 const sign=id%3===1?-1:1;
 return [-sign*(1.021+.64+.22*(id%5)),2.051,-2.224]
}
function apartment(q,id,width){
 const {box,trim,bit,post,sub,bulb}=q;
 const u=width/2,d=4.243;
 const row=Math.floor(id/3),plan=(id+row+Math.floor(id/12))%5;
 const hue=hearths[(id+Math.floor(id/4)+row)%hearths.length];
 const time=homeHours(id),[X,Y,D]=homeLamp(id),lamp=circuit(q,time,X,Y,D);
 const deep=0x3b403e,plaster=[0xcfc2ae,0xdbccbb,0xbdbcb1,0xd8c5a9,0xd1c5ad][plan];
 // The box leaves the head of the window clear and gives the reveals
 // enough depth to read in grazing light.
 box(0,.049,-d/2-.041,width,.185,d-.082,0x765843,wood);
 box(0,3.832,-d/2-.043,width,.356,d-.086,0xccbfa9,gypsum);
 box(0,1.963,-d,width,3.819,.116,plaster,gypsum);
 box(0,3.572,-d+.063,width,.137,.228,0x746657,wood);
 trim(0,.212,-d+.123,width,.153,.097,deep,wood);
 for(let s of [-1,1]){
    box(s*(u-.041),1.957,-d/2-.042,.078,3.916,d-.084,plaster,gypsum);
    trim(s*(u-.068),1.937,-.096,.144,3.896,.184,0x374049,49)
 }
 const woodTone=plan===2?0x735843:0x855e3e;
 const R=rng(5436+id*55009),flip=id%2?1:-1;
 // Five room layouts. Arrange the drapes differently per household.
 for(let side of [-1,1]){
    const folds=2+Math.floor(R()*4)+(side===flip&&id%6===2?5:0);
    for(let j=0;j<folds;j++){
       const x=side*(u-.168-j*.172);
       trim(x,1.929,-.244-(j%2)*.077,.207,3.484,.097,
         (j%2?[0x968a78,0x7a847c,0x9e8a74]:[0xd4c9b4,0xb6bfaf,0xd1b896])[id%3],cloth)
    }
 }
 if((row+id)%7===1){
    // Independently lowered linen shades terminate at glazing bars.
    const k=.61+R()*.78;
    for(let col of [-1,0,1]){
       const h=k*(.7+.267*cos(id*1.773+col));
       const x=col*width/3;
       trim(x,3.65-h*.5,-.45,width/3-.061,h,.047,id%2?0xaeaa94:0x8f968e,cloth);
       trim(x,3.65-h,-.451,width/3-.052,.037,.068,deep,49)
    }
 }
 function shelf(x,h,W){
    box(x,.17+h*.5,-3.956,W,h,.491,0x493930,wood);
    const colors=[...hearths,0xe7ca90,0xc19773,0x4f665c];
    const n=Math.round(h/.454),dh=h/n;
    for(let k=0;k<n;k++){
       const y=.229+k*dh;
       trim(x,y,-3.711,W,.062,.374,woodTone,wood);
       for(let j=0,t=.108;t<W-.221;j++){
          const thick=.071+.153*R(),H=.196+.147*R();
          if(R()>.16)bit(x-W*.5+t,.031+y+H/2,-3.614,thick,H,.214,colors[(j*7+k+id)%colors.length],cloth);
          t+=thick+.053
       }
    }
    for(let a of [-1,1])trim(x+a*(W/2-.029),.17+h/2,-3.711,.057,h,.377,woodTone,wood)
 }
 function print(x,y,W,H,k){
    trim(x,y,-4.122,W+.078,H+.077,.085,deep,wood);
    trim(x,y,-4.068,W,H,.03,0xf0ddbb,cloth);
    trim(x,y,-4.045,W-.159,H-.156,.023,[0x667d88,0x9d6048,0xb39669,0x385967][k],cloth);
    const night=hearths[(id+2)%6];
    const sign=(id+k)%2===0?1:-1;
    if((id+k)%3===0){
       // A triptych of small lino prints, the uninked margins left visible.
       for(let j of [-1,0,1]){
          bit(x+W*j*.261,y+.034*H*j,-4.028,.184*W,H*(.483+j*.117),.018,
              j===0?0xc88651:j===-1?night:0xe6cf99,cloth)
       }
    }else{
       bit(x,y-H*.179,-4.028,W-.164,H*.263,.019,night,cloth);
       bit(x+sign*W*.161,y+H*.145,-4.01,.148*W,.148*H,.021,0xe4be79,cloth);
       bit(x-sign*W*.108,y+H*.043,-4.017,W*.436,H*.049,.017,0xcbb691,cloth)
    }
 }
 if(plan===0||plan===4){
    shelf(-flip*1.947,2.984,2.68);
    if(plan===0){
       if(id%2)print(flip*1.23,2.17,2.018,.934,1);
       else for(let j of [-1,1])print(flip*1.23+j*.524,2.118,.784,1.271,j+1)
    }
    else{
       const x=flip*1.681;
       trim(x,.717,-3.705,2.36,1.102,.664,deep,wood);
       trim(x,1.379,-3.754,2.118,.897,.436,0x593e31,wood);
       trim(x,1.282,-3.39,2.113,.081,.289,paper,wood);
       for(let j=-13;j<=13;j++)bit(x+j*.071,1.331,-3.434,.029,.034,.143,deep,wood);
       bit(x+.213,1.691,-3.477,.621,.422,.047,0xe8e0cd,cloth,-.111);
       print(x,2.571,.98,.746,1)
    }
    table(sub(flip*.868,-1.875,0,.139),2.573,.871,.797,woodTone,false);
    chair(sub(flip*.487,-2.717,-.277*flip,.14),hue);
    bit(flip*1.257,.957,-1.874,.486,.049,.291,paper,cloth,.311);
    post(flip*1.832,.941,-1.795,.497,.018,deep,49,6);
    trim(flip*1.832,1.452,-1.795,.519,.182,.232,0x3c695a,49)
 }else if(plan===1||plan===3){
    const cx=flip*.673;
    if(plan===1)print(cx,2.135,id%2?2.719:2.114,id%2?1.212:1.478,id%4);
    else for(let k of [-1,0,1])print(cx+k*.891,2.098,.673,1.253,k+2);
    box(cx,.366,-3.323,3.461,.375,1.063,woodTone,wood);
    trim(cx,.931,-3.714,3.361,.921,.313,hue,cloth);
    for(let k of [-1,0,1]){
       trim(cx+k*1.085,.586,-3.237,1.044,.263,.954,hue,cloth);
       if(k!==0)bit(cx+k*1.147,.923,-3.348,.463,.473,.208,k===flip?0xdcb068:0xdbceae,cloth,k*.141)
    }
    table(sub(cx,-1.716,0,.136),1.833,.681,.416,0xa97950,false);
    bit(cx-.386,.593,-1.689,.397,.072,.284,0x6f8572,cloth,.162);
    trim(cx,.156,-2.337,4.354,.026,2.417,0x846945,cloth);
    post(cx-2.188*flip,.144,-3.173,1.636,.027,deep,49,7);
    post(cx-2.188*flip,1.521,-3.173,.406,.328,0xc99758,cloth,10,.221);
    bulb(cx-2.188*flip,1.514,-3.173,.454,.059,.454,time,0xffdb9d,q.detail,.66)
 }else{
    // Dinner close to the window, cupboards behind.
    box(0,.689,-3.826,5.079,1.063,.714,woodTone,wood);
    trim(0,1.216,-3.796,5.11,.097,.833,0xcbb99e,slate);
    for(let i=-3;i<=3;i++){
       trim(i*.71,2.611,-3.986,.681,.882,.371,0x9b886c,wood);
       bit(i*.71-.204,2.281,-3.781,.118,.032,.074,deep,49)
    }
    table(sub(0,-1.75,0,.139),2.735,1.064,.772,woodTone,false);
    for(let x of [-.812,.726])for(let s of [-1,1])
       chair(sub(x,-1.748+s*.889,s===1?PI:0,.14),hue);
    post(.378,.919,-1.714,.219,.103,0xc9a677,porcelain,8,.071)
 }
 if((id+row)%4!==2){
    const x=(2.59+R()*.328)*flip;
    post(x,.142,-1.111,.547,.252,clay[id%5],wood,8,.37);
    const h=1.067+R()*.96;
    post(x,.627,-1.117,h,.029,0x564732,wood,5);
    for(let j=0;j<13;j++)leaf(q,x,.669+h*(.32+R()*.638),-1.112,j*2.4,.227+.406*R(),.111+R()*.137,.198+.354*R(),bark[(id+j)%5],q.detail)
 }
 const drop=[.243,.411,.465,.392,.232][plan];
 post(X,2.12,D,1.597,.023,ink,49,5);
 if(plan===4)trim(X,2.172,D,1.117,.187,.319,0x485e63,49);
 else post(X,2.096,D,drop,plan===1?.273:.387,plan===2?0x3d615b:woodTone,wood,12,plan===3?.364:.118);
 bulb(X,Y,D,.54,.117,.481,time,0xffd999,q.shell,.751);
 lamp();
 // Sealed full-height panes, in the very same plane as the rest of the floor.
 const a=q.F.at(u,.017),b=q.F.at(-u,.017);
 lite(q.glass,chord(a,b),width,0,1,q.Y,q.Y+storey,77,business(time),q.Y,storey,id)
}

function bayRooms(p,outline){
 const shell=new Draw('Meridian · lending gallery'),detail=new Draw('Meridian · joinery');
 const tiny=new Draw('Meridian · reading tables'),glass=new Draw('Meridian · street panes');
 const pi=Math.PI,R=rng(97271),edge=0x4c3a30,paper=0xefe2c6;
 for(const [index,a,b,k,type] of civicBays){
    const [X,Z]=outline[index],[B,C]=outline[(index+1)%8],w=Math.hypot(B-X,C-Z),n=Math.max(1,round(w/6.21)),width=w/n;
    const u=width*(b+a)/2,d=index===3?3.52:4.764;
    const F=frame(X+(B-X)*u/w,Z+(C-Z)*u/w,Math.atan2(C-Z,X-B)),Y=galleryDatum+k*galleryStep+.292;
    const frame0=part({F,Y,K:skins.city,p,shell,detail,tiny,glass});
    const half=(b-a)*width*.5;
    for(let sign of [-1,1]){
       frame0.box(sign*(half-.137),2.361,-d*.5,.198,5.287,d+.38,0x867359,wood);
       frame0.trim(sign*(half-.26),2.43,-.117,.122,5.077,.441,brass,48)
    }
    for(let i=a;i<b;i++){
       const x=half-width*(i+.5-a),q=frame0.sub(x,0),{box,trim,bit,post,sub,bulb}=q;
       const h=4.947,open=[[7,22.25],[9,20.5],[7,index===3?20.25:19.25]][type];
       const lamp=circuit(q,open,0,2.701,-1.94);
       const oak=type===2?0x80604c:type===1?0xa17c54:0xad8353;
       box(0,-.104,-d*.5,width,.219,d+.33,oak,wood);
       trim(0,.09,-d+.115,width,.169,.122,0x402f26,wood);
       for(let j=-4;j<=4;j++)bit(j*.586,.008,-d*.5,.012,.005,d-.091,0x705a38,wood);
       trim(0,.047,-.054,width-.116,.122,.277,0x4c433e,bronze);
       box(0,h,-d*.5,width,.192,d+.34,0xdac6a5,wood);
       box(0,2.444,-d,width,5.212,.148,type===2?0x536967:type===1?0x8c8062:0xb8a385,slate);
       const f=chord(q.F.at(width/2,.033),q.F.at(-width/2,.033));
       lite(glass,f,width,0,1,Y-.292,Y-.292+galleryStep,78,business(open),Y-.292,galleryStep,i+17*k+85*index);
       trim(0,3.718,-.159,width-.093,.082,.134,edge,wood);
       for(let j=-4;j<=4;j++)trim(j*.596,4.766,-d*.5,.168,.315,d-.07,0x936744,wood);
       trim(0,4.337,-d+.31,width,.43,.364,edge,wood);
       bulb(0,4.114,-d+.339,width-.577,.041,.091,open,0xffd8a2,shell,.537);
       post(0,2.952,-1.948,1.981,.037,ink,49,5);
       if(type===1){
          post(0,2.736,-1.945,.426,i===a+1?.681:.819,i===a+1?0x80654a:0x3f6659,79,10,.431);
          bulb(0,2.734,-1.94,1.45,.113,1.033,open,0xffdeb0,shell,.651)
       }else{
          trim(0,2.948,-1.94,2.977,.213,.388,ink,49);
          bulb(0,2.816,-1.94,2.693,.071,.214,open,0xffd9a6,shell,.693)
       }
       if(type===0){
          // Oak stacks, a rolling ladder and a shared reading table.
          box(0,1.756,-d+.176,width-.128,3.568,.441,edge,wood);
          for(let j=0;j<5;j++){
             const Y=.448+j*.581;
             trim(0,Y,-d+.473,width-.212,.12,.638,oak,wood);
             let x=-width*.5+.214;
             const colors=[0x794433,0xb47740,0x8d7858,0x43565c,0xb9a376,0x607569,0x493836];
             for(let n=0;n<36;n++){
                const W=.073+.192*R(),H=.279+.19*R();
                if(x+W>width*.5-.19)break;
                if(R()>.132){
                   const bx=x+W*.5;
                   // Only the exposed spines need faces at this viewing distance.
                   const spine=(x,y,w,h,col,z)=>tiny.face(q.F.at(x+w/2,z),q.F.at(x-w/2,z),q.Y+y,q.Y+y+h,col,wood);
                   spine(bx,Y+.059,W-.012,H,colors[Math.floor(R()*7)],-d+.689);
                   if(n%4===1)spine(bx,Y+H*.69,W*.75,.043,0xe3c48f,-d+.699)
                }
                x+=W+.04
             }
          }
          for(let j of [-.45,0,.45])trim(j*width,1.773,-d+.58,.162,3.513,.487,oak,wood);
          if(i===a){
             for(let x of [-.296,.296])q.line([x,.126,-d+1.26],[x,3.73,-d+.736],.041,brass,48,5);
             for(let y=.26;y<3.54;y+=.365)trim(0,y,-d+1.29-y*.143,.628,.057,.122,0xd5b888,wood)
          }
          trim(0,.013,-1.712,4.592,.022,2.204,0x756048,cloth);
          trim(0,.026,-1.712,4.387,.012,2.057,0x795f47,cloth);
          table(sub(0,-1.291),3.922,1.046,.81,0xc49961,false);
          for(let j of [-1,0,1])chair(sub(j*1.479,-2.122,R()*.221-.107),j===0?0x9a5737:0x53645e);
          for(let j=-1;j<=1;j+=2){
             const x=j*1.184;
             trim(x,1.098,-1.107,.04,.621,.05,brass,48);
             bit(x,.837,-1.107,.31,.042,.179,edge,wood);
             post(x-.329,.81,-1.434,.14,.077,0xfbdfc0,porcelain,7);
             trim(x,1.407,-1.107,.563,.18,.228,0x386457,49);
             bulb(x,1.283,-1.107,.484,.048,.183,open,0xebc478,detail,.81);
             bit(x+.128,.839,-1.424,.399,.035,.26,paper,wood,.079*j)
          }
       }else if(type===2){
          // Flexible workroom with translucent blinds and pinned drawings.
          box(0,2.289,-d+.145,width-.395,2.413,.21,paper,slate);
          for(let j=-3;j<=3;j++)trim(.668*j,1.857+R()*.249,-d+.308,.429,.64+R()*.92,.04,[0xb69250,0xb96a57,0x497477][(j+3)%3],wood);
          table(sub(0,-1.897),3.847,1.266,.844,0xc6a279,false);
          for(let x of [-1,1])for(let s of [1,-1])chair(sub(x*1.061,-1.899+s*.986,s>0?pi:0),0x476967);
          for(let j=0;j<7;j++)trim(-width/2+.256+j*.274,2.48,-.353,.351,4.576,.071,0xbda77d,cloth,-.787)
       }else{
          // Plants below the inner glass, and a bench just behind them.
          box(0,.448,-d+.771,width-.271,.845,1.046,oak,wood);
          trim(0,.855,-d+.771,width-.326,.112,.964,0x514d34,wood);
          for(let j=-2;j<=2;j++){
             const x=j*.993,h=1.032+R()*1.571;
             post(x,.864,-d+.743,h+.096,.046,edge,wood,5);
             for(let l=0;l<8;l++)leaf(q,x,.881+h*(.4+.53*R()),-d+.787,pi*2*R(),.487+.51*R(),.152+R()*.21,.15+R()*.61,bark[(l+i)%bark.length],detail)
          }
          trim(.315,.445,-1.07,width-.916,.145,.829,0xc8985f,wood);
          for(let l=0;l<4;l++){
             const x=-1.57+1.284*l;
             trim(x,.594,-1.071,1.267,.148,.68,l===1?0xb57639:0x557469,cloth);
             if(l===2)bit(x+.137,.835,-1.298,.638,.498,.179,0xe7c694,cloth,.109)
          }
          trim(.315,.939,-1.39,width-.974,.824,.192,0x63765e,cloth);
          for(let x of [-.329,.389])box(x*width,.245,-1.05,.196,.451,.67,edge,wood)
       }
       if((i+k)%2===0&&type!==1){
          const x=.403*width;
          post(x,0,-.795,.824,.325,0x9e7249,wood,9,.441);
          for(let j=0;j<15;j++)leaf(q,x,.761,-.804,j*2.4,.423+R()*.263,.145,.54+R()*.813,bark[j%5],detail)
       }
       lamp()
    }
 }
 p.add(shell,{role:'gold'});
 p.add(detail,{role:'gold-openings',cut:206,cast:false,layer:false});
 p.add(tiny,{role:'terrace-detail',cut:104,layer:false,cast:false});
 p.add(glass,{role:'terrace-glass',panel:true,layer:false,cast:false})
}


export function skyCourts(p){
 const shell=new Draw('Meridian · sky loggias'),detail=new Draw('Meridian · terrace rails');
 const tiny=new Draw('Meridian · table settings'),glass=new Draw('Meridian · balustrades');
 function side(u,v,y,a=0){
    const F=frame(M.x+u,M.z+v,a);
    return part({F,Y:y,K:skins.city,p,shell,detail,tiny,glass})
 }
 // Street front, a shorter eastern bay, and a quieter north terrace.
 orchard(side(-27.823,55.25,road+117.354),37.04,25,-1);
 orchard(side(28.453,55.25,road+121.366),37.861,63,1);
 orchard(side(56.66,-1.771,road+117.354,PI*.5),28.54,48,1);
 orchard(side(21.663,-55.25,road+113.342,PI),27.168,79,-1);
 p.add(shell,{role:'gold'});
 p.add(detail,{role:'gold-openings',cut:236});
 p.add(tiny,{role:'terrace-detail',cut:108,layer:false,cast:false});
 p.add(glass,{role:'terrace-glass',cut:236,panel:true,layer:false,cast:false});
 if(p.civicEdges){bayRooms(p,p.civicEdges);conservatory(p)}
 if(p.meridianRooms?.length){
    const kit={p,K:skins.city,shell:new Draw('Meridian · apartment walls'),
       detail:new Draw('Meridian · living rooms'),tiny:new Draw('Meridian · personal objects'),
       glass:new Draw('Meridian · full height lights')};
    for(const {id,F,Y,width} of p.meridianRooms)apartment(part({...kit,F,Y}),id,width);
    p.add(kit.shell,{role:'gold',cut:648,layer:false,cast:false});
    p.add(kit.detail,{role:'gold-openings',cut:249,layer:false,cast:false});
    p.add(kit.tiny,{role:'terrace-detail',cut:103,layer:false,cast:false});
    p.add(kit.glass,{role:'terrace-glass',panel:true,layer:false,cast:false})
 }
}
