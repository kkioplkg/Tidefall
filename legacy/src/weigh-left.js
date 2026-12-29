// LAMPLIGHT, inside the old weigh hall. +Z faces the public passage;
// metres are measured from the blank northern wall. The porter does not
// enter the public contact list and nothing in this room is saved.
import * as T from 'three';
import {Press,lit,metal,timber,grate,concrete,light,ink,brass,copper,ivory,either,tau} from './north-engine.js';
const X=-179.25,Y=4.59,Z=-600.6;
const {sin,cos,PI,min,max,abs,hypot}=Math;
const oak=0x83402a,edge=0xb27549,bark=0x50292b,tobacco=0x965b3e,apricot=0xe69259,
 moss=0x1b514b,spruce=0x17363a,tide=0x2f7170,midnight=0x262c42,lapis=0x405678,
 plum=0x713343,red=0xc7523f,wine=0x893432,paper=0xd6b995,chalk=0xffe2b3,
 honey=0xffbf74,umber=0x46262b,thread=0xffdea1;
const point=(u,v)=>[X+u,Z+v];
const mix=(a,b,x)=>a+(b-a)*x;
const smooth=x=>(x=min(1,max(0,x)),x*x*(3-2*x));
const fade=(t,start,duration)=>smooth((t-start)/duration);
const top=1.068,deskZ=5.534,hinge=2.705,reach=.686,lampZ=4.651;
const flight=-.955,rest=.934;
const litAt=k=>[hinge+reach*sin(k),lampZ+reach*cos(k)];
const keeperX=1.182,keeperZ=4.134;
// The recessed letters are bent stock. Number plates and the hanging
// plaque share the strokes, but do not depend on the wayfinding atlas.
const letters={
 A:[.868,[0,0,.407,1,.458,1,.868,0],[.161,.397,.706,.397]],
 E:[.693,[.679,1,0,1,0,0,.693,0],[0,.509,.558,.509]],
 F:[.697,[.697,1,0,1,0,0],[0,.503,.559,.503]],
 G:[.84,[.802,.807,.638,1,.222,1,0,.806,0,.202,.186,0,.619,0,.84,.155,.84,.457,.457,.457]],
 H:[.786,[0,0,0,1],[.786,1,.786,0],[0,.501,.786,.501]],
 I:[.384,[.192,0,.192,1],[0,0,.384,0],[0,1,.384,1]],
 L:[.696,[0,1,0,0,.696,0]],
 M:[.947,[0,0,0,1,.474,.424,.947,1,.947,0]],
 P:[.749,[0,0,0,1,.538,1,.749,.844,.749,.602,.556,.452,0,.452]],
 T:[.892,[0,1,.892,1],[.446,0,.446,1]],
 U:[.788,[0,1,0,.209,.181,0,.571,0,.788,.201,.788,1]],
 ' ':[.253],
 0:[.667,[0,.149,0,.839,.12,1,.52,1,.667,.854,.667,.146,.528,0,.122,0,0,.149]],
 1:[.523,[0,.737,.282,1,.282,0],[0,0,.523,0]],
 2:[.708,[0,.788,.173,1,.549,1,.701,.84,.701,.616,.049,.066,.048,0,.708,0]],
 3:[.672,[0,.874,.144,1,.487,1,.672,.786,.672,.617,.51,.506,.672,.372,.672,.139,.526,0,.131,0,0,.16],[.195,.506,.51,.506]],
 4:[.766,[.594,0,.594,.999,.518,.999,0,.368,0,.31,.766,.31]],
 5:[.649,[.649,1,0,1,0,.531,.472,.531,.649,.408,.649,.163,.487,0,0,0]],
 6:[.671,[.553,1,.307,1,.029,.726,.029,.14,.172,0,.544,0,.671,.17,.671,.398,.532,.545,.039,.545]],
 7:[.708,[0,1,.708,1,.296,0]],
 8:[.678,[.169,.521,.021,.664,.021,.861,.167,1,.53,1,.653,.847,.653,.667,.518,.521,.169,.521,0,.391,0,.145,.15,0,.511,0,.678,.153,.678,.392,.518,.521]],
 9:[.679,[.113,0,.452,0,.659,.19,.659,.861,.511,1,.172,1,.021,.853,.021,.623,.165,.471,.659,.471]]
};
function word(h,text,x,y,z,H,c,space=.248,stroke=.082,depth=.011){
 const w=[...text].reduce((a,b)=>a+letters[b][0]+space,-space);
 let off=-w/2;
 for(const key of text){
    const [width,...paths]=letters[key];
    for(const path of paths)for(let i=2;i<path.length;i+=2){
       const at=k=>[x+H*(off+path[k]),y+H*(path[k+1]-.5)];
       const a=at(i-2),b=at(i);
       if(depth)h.segment(a,b,z,H*stroke,depth,c,light);
       else{
          const l=H*stroke*.5/hypot(b[0]-a[0],b[1]-a[1]);
          const p=(q,e)=>[q[0]+e*l*(b[1]-a[1]),q[1]-e*l*(b[0]-a[0]),z];
          h.q(p(a,-1),p(b,-1),p(b,1),p(a,1),c,light)
       }
    }
    off+=width+space
 }
}
function tag(d,n,x,y,z,scale=1){
 const W=.188*scale,H=.122*scale;
 d.box(x,y,z,W,H,.017,copper);
 d.panel(x,y,z+.012,W-.013,H-.013,1,lit(paper,.604),light);
 word(d,String(n).padStart(2,'0'),x,y,z+.0139,.064*scale,lit(ink,.52),.311,.135,0)
}
// A rounded rectangular extrusion. Corner leather, metal ferrules and
// the small handles remain visible at the oblique approach from the east.
function caseBody(h,x,y,z,w,H,D,R,c,k=timber){
 R=min(R,w*.49,H*.49);
 const p=[];
 for(let i=0;i<4;i++){
   const a=PI*.5*i;
   for(let j=0;j<3;j++){
      const t=a+PI*.25*j;
      p.push([x+(i===1||i===2?-1:1)*(w*.5-R)+R*cos(t),y+(i<2?1:-1)*(H*.5-R)+R*sin(t)])
   }
 }
 const at=(n,e)=>[...p[n],z+e*D*.5];
 for(let j=0;j<p.length;j++){
    const n=(j+1)%p.length;
    h.q(at(j,-1),at(n,-1),at(n,1),at(j,1),c,k);
    if(j>=2)for(let s of either)h.tri(at(0,s),at(j-1,s),at(j,s),c,k)
 }
}
function around(batches,x,y,z,a,draw){
 const run=i=>i<batches.length?batches[i].place(x,y,z,a,()=>run(i+1)):draw();
 run(0)
}
function travelCase(h,d,x,y,z,a,w,H,D,c,n,handle=true){
 around([h,d],x,y,z,a,()=>{
    const edge=min(H*.187,.102);
    caseBody(h,0,H*.5,0,w,H,D,edge,c);
    const front=D*.5,top=H,strap=n%2?bark:0x65372c;
    for(const e of either){
       const u=e*w*.34;
       h.box(u,H*.5,0,.054,H+.009,D+.016,strap);
       d.box(u,H*.573,front+.023,.077,.106,.037,brass);
       d.box(u,H*.59,front+.047,.043,.059,.024,ink);
       for(const f of either){
          const v=f*(w*.5-edge*.94);
          d.box(v,H*.5+e*(H*.5-.069),front,.113,.081,.018,copper);
          d.panel(v,H*.5+e*(H*.5-.068),front+.014,.026,.026,1,brass)
       }
       if(handle)h.box(e*.111,top+.037,.021,.03,.089,.044,brass)
    }
    d.panel(0,H*.319,front+.003,w*.431,.016,1,edgeColor);
    if(handle)h.box(0,top+.087,.021,.247,.036,.053,bark);
    if(n%4!==2)tag(d,n,w*.113,H*.729,front+.018,.806)
 })
}
const edgeColor=0xd4985d;

// Splayed barrel arches, sawn as true curved front and soffit strips.
function arch(h,d,x,r,height,rise,depth,body){
 const N=24;
 const at=(i,a,z)=>[x+(r+a)*cos(PI*i/N),height+(rise+a)*sin(PI*i/N),z];
 for(let i=0;i<N;i++){
    const next=i+1,v=depth;
    h.q(at(i,.009,v),at(next,.009,v),at(next,.197,v),at(i,.197,v),body,timber);
    h.q(at(i,0,v),at(next,0,v),at(next,0,.126),at(i,0,.126),i%6===0?copper:body,timber);
    h.q(at(i,.015,v+.009),at(next,.015,v+.009),at(next,.054,v+.009),at(i,.054,v+.009),brass);
    h.q(at(i,.193,v),at(next,.193,v),at(next,.193,.153),at(i,.193,.153),oak,timber);
    d.q(at(i,.117,v+.014),at(next,.117,v+.014),at(next,.143,v+.014),at(i,.143,v+.014),edge);
    if(i%4===0)d.trim(at(i,.06,v+.024),at(i,.179,v+.024),.028,copper)
 }
 for(const e of either){
    const u=x+e*(r+.093);
    h.box(u,height*.5,.744,.184,height,1.292,body,timber);
    h.box(u,height*.5,depth,.146,height,.118,copper);
    h.box(u,.268,depth-.025,.272,.532,.183,body,grate);
    h.box(u,height-.062,depth,.259,.133,.193,brass);
    d.box(u,(height+.484)*.5,depth+.071,.039,height-.797,.039,brass);
    for(let k=0;k<3;k++)d.box(u,.462+k*.049,depth+.085,.198,.032,.046,copper)
 }
 const top=height+rise;
 h.box(x,top+.104,depth+.034,.304,.232,.121,copper);
 d.disk(x,top+.108,depth+.115,.063,.068,brass,metal,10)
}
function alcoves(h,d){
 h.box(0,1.784,.09,23.676,3.568,.16,0x303040,timber);
 h.box(0,.148,.168,23.697,.292,.131,bark,timber);
 h.box(0,3.518,.164,23.711,.121,.273,copper);
 h.box(0,3.63,.211,23.67,.064,.359,brass);
 for(let i=-14;i<=14;i++)h.box(i*.819,1.935,.184,.058,3.056,.067,0x5b3133);
 for(const [x,r,spring,rise,z,c] of [[-8.169,3.19,2.366,.817,1.261,bark],[-.106,4.337,2.408,.914,1.18,moss],[8.03,3.288,2.323,.827,1.242,umber]]){
    arch(h,d,x,r,spring,rise,z,c);
    h.box(x,.168,.727,2*r,.332,1.114,c,grate);
    h.box(x,.374,.742,2*r+.049,.092,1.164,edge,timber);
    d.box(x,.319,1.279,2*r-.023,.041,.053,brass);
    h.box(x,2.423,.811,2*r-.082,.127,1.091,c,timber);
    h.box(x,2.527,1.181,2*r-.182,.092,.169,oak,timber);
    const n=x< -4?3:x>4?4:6;
    for(let i=0;i<n;i++){
       const u=x+r*(2*(i+.5)/n-1);
       h.lamp(u,2.35,1.094,r*1.46/n,.039,.194,x>4?0xffcf8c:honey,.966)
    }
    for(const sign of either){
       const U=x+sign*(r+.291);
       h.box(U,1.766,.411,.149,3.532,.466,c,timber);
       d.box(U,1.854,.663,.043,3.121,.039,copper)
    }
 }
}
// Two tiers of travel trunks and the tall tube rack at the end.
function baggage(h,d,f){
 const cx=-8.169;
 h.box(-7.537,1.358,.758,5.08,.098,1.172,oak,timber);
 d.box(-7.537,1.407,1.306,5.04,.017,.067,brass);
 for(let i=0;i<3;i++){
    const x=-10.043+i*1.806;
    h.box(x,1.39,.648,.094,1.955,.923,bark,timber);
    h.box(x,1.37,1.107,.036,1.917,.062,brass);
    h.box(x+.885,1.339,1.359,.271,.133,.059,brass);
    d.lamp(x+.885,1.338,1.392,.198,.039,.013,honey,.613)
 }
 const cases=[
   [-9.219,.428,.667,.047,1.29,.651,.577,wine,1],[-7.376,.427,.716,-.077,1.342,.576,.672,moss,4],
   [-5.698,.428,.647,.053,1.004,.694,.67,lapis,6],
   [-9.146,1.412,.713,-.092,1.116,.643,.563,tobacco,3],[-7.723,1.411,.683,.061,.699,.708,.527,lapis,5],
   [-6.969,1.413,.738,.051,.542,.644,.533,wine,9],[-5.668,1.412,.686,-.058,1.091,.471,.647,moss,10]
 ];
 for(let q of cases)travelCase(h,d,...q);
 for(let i=0;i<5;i++){
    const x=-11.151+.209*i,H=1.471+.224*sin(2.071*i),v=.897+.084*cos(3.741*i);
    h.cylinder(x,.421+H*.5,v,.099,H,i%2?red:edge,timber,10);
    for(const e of [0,H-.048])d.cylinder(x,.444+e,v,.107,.054,brass,metal,10);
    d.cylinder(x,1.209,v,.102,.192,paper,grate,10);
    f.panel(x,1.257,v+.106,.094,.036,1,bark)
 }
 h.box(-10.728,.844,1.173,1.198,.105,.096,copper);
 h.box(-10.728,.631,.813,1.192,.412,.713,bark,timber);
 // Extra bundles do not repeat the stripes of the fitted cases.
 for(const e of either){
    const U=cx+e*.738;
    h.box(U,2.672,.793,1.172,.19,.631,e===1?paper:plum,timber);
    for(const s of either)d.box(U+s*.383,2.673,.791,.036,.206,.653,edge)
 }
}
function keyBank(h,d,f){
 // The slanted ledgers on one side balance the kept keys on the other.
 h.box(-.112,1.452,.55,8.614,2.008,.558,spruce,timber);
 for(let k=0;k<=10;k++){
    const x=-4.232+k*.825;
    h.box(x,1.414,.929,.066,1.986,.24,edge,timber);
    if(k===10)break;
    for(let j=0;j<3;j++){
       const u=x+.408,y=.69+j*.584;
       h.box(u,y,.968,.739,.466,.223,j===0?bark:j===1?oak:0x48655d,timber);
       d.box(u,y+.063,1.098,.23,.111,.044,copper);
       d.box(u,y+.064,1.128,.169,.069,.027,paper);
       d.box(u,y-.068,1.149,.191,.029,.082,brass);
       if(j===2)word(f,String(11+k),u,y+.064,1.147,.043,lit(ink,.446),.25,.145,0)
    }
 }
 h.box(-.113,2.688,.452,5.923,.372,.266,bark,timber);
 for(let i=-5;i<=5;i++){
    const u=-.106+i*.497;
    d.box(u,2.743,.684,.034,.047,.198,brass);
    if(i===-3||i===2||i===3)continue;
    d.ring(u,2.687,.746,.057,.009,brass,metal,9,4);
    d.box(u,2.583,.745,.031,.123,.022,brass);
    d.box(u+.013,2.542,.745,.058,.029,.033,brass);
    d.box(u+.06,2.64,.731,.086,.123,.019,i%3?paper:red)
 }
 h.box(-.123,1.077,1.14,8.772,.171,.581,tobacco,timber);
 h.box(-.123,.679,1.023,8.764,.63,.526,moss,timber);
 for(const e of either){
    const U=e*3.134;
    for(let j=0;j<6;j++){
       const H=.247+.161*cos(2.17*j);
       h.box(U+(j-2.5)*.146,1.167+H*.5,1.187,.133,H,.247,j%3?lapis:plum,timber);
       d.panel(U+(j-2.5)*.146,1.162+H*.73,1.314,.098,.036,1,paper)
    }
 }
}
function lockers(h,d,f){
 // A door left just ajar, with a rolled scarf visible from the east.
 const x0=4.832;
 for(let i=0;i<7;i++){
    const x=x0+.443+i*.904,tall=i===0||i===3||i===6;
    const count=tall?1:2;
    for(let j=0;j<count;j++){
       const H=1.881/count,y=.456+(j+.5)*H;
       const opened=i===4&&j===1,n=[11,12,14,16,17,19,21][i]+j;
       const col=i%3===0?midnight:i%2?moss:0x346360;
       h.box(x,y,.284,.906,H,.161,bark,timber);
       h.box(x,y-H*.5,.742,.901,.047,.938,oak,timber);
       h.box(x-.444,y,.732,.048,H,.955,copper);
       if(opened){
          d.box(x,y-.341,.703,.687,.166,.511,red,timber);
          d.box(x+.137,y-.177,.781,.275,.147,.377,plum,timber);
          d.box(x+.155,y-.153,.791,.054,.151,.39,paper,timber);
          f.box(x,y+.127,.386,.427,.251,.021,paper,concrete);
          f.box(x,y+.127,.401,.385,.211,.016,lapis);
          f.disk(x+.103,y+.148,.417,.052,.011,honey,metal,10);
          for(let k=-4;k<=4;k++){
             const H=.085+.054*sin(k*2.673);
             f.box(x+k*.041,y+.022+H*.5,.423,.039,.002+H,.008,midnight)
          }
          d.box(x-.126,y-.211,.637,.303,.093,.366,creamKnit,grate);
          f.box(x+.217,y-.243,.722,.114,.067,.397,ivory)
       }
       around([h,d,f],x-.399,y,1.179,opened?-.761:0,()=>{
          h.box(.395,0,0,.804,H-.091,.072,col,grate);
          h.box(.396,0,.046,.713,H-.238,.031,col,timber);
          h.box(.74,-.042,.094,.033,.232,.063,brass);
          const yy=H*.5-.195;
          tag(d,n,.396,yy,.074,.984);
          d.disk(.667,-.041,.083,.049,.055,brass,metal,8);
          for(let k=0;k<3;k++)d.panel(.395,-H*.5+.173+k*.054,.069,.351,.027,1,ink);
          if(tall)for(const e of either)f.box(.396+e*.296,.048,.071,.021,1.011,.018,brass)
       })
    }
 }
 h.box(11.144,1.429,.734,.12,2,.941,copper);
 for(let i=0;i<8;i++){
    const u=6.146+i*.528;
    d.box(u,2.671,.786,.359,.216,.592,i%3===0?moss:bark,timber);
    d.panel(u,2.674,1.088,.233,.059,1,brass)
 }
}
const creamKnit=0xd8b58b;

// Side doors are staff-only, down to the lower kick plates. The
// chamfered public counter never projects into the through passage.
const desk=[[-4.719,4.398],[4.524,4.398],[4.524,4.52],[3.504,deskZ],[-3.601,deskZ],[-4.719,4.477]];
const enclosure=[[-4.719,1.039],[4.524,1.039],...desk.slice(2)];
// The oblique ends narrow the wooden worktop. Mesh its upper skin so
// the rack, ledger and parcels cast soft contacts without decal planes.
function worktop(h){
 h.podium(desk,1.023,top-1.023-.003,edge,edge,timber);
 const cols=86,rows=14;
 const stains=[[-2.609,4.907,.527,.354],[-1.32,4.867,.363,.259],[-.666,4.674,.084,.085],[.088,5.055,.419,.265],[2.561,4.927,.867,.444]];
 for(let j=0;j<=rows;j++){
    const v=mix(4.398,deskZ,j/rows);
    const l=mix(-4.719,-3.601,max(0,v-4.477)/(deskZ-4.477)),r=mix(4.524,3.504,max(0,v-4.52)/(deskZ-4.52));
    for(let i=0;i<=cols;i++){
       const u=mix(l,r,i/cols);
       let ao=1;
       for(const [x,z,w,d] of stains)ao=min(ao,.232+.768*fade(max(abs(u-x)-w,abs(v-z)-d),-.048,.112));
       const n=h.point([u,top,v],lit(edge,ao),timber);
       if(i&&j)h.f.push(n,n-1,n-cols-2,n,n-cols-2,n-cols-1)
    }
 }
 h.rim(desk,top-.003,.009,.014,edge,timber)
}
function deskFront(h,d,f){
 h.podium(desk,0,1.026,moss,oak,timber);
 worktop(h);
 h.rim(desk,.136,.253,.061,spruce,grate);
 h.rim(desk,.292,.058,.072,copper);
 h.rim(desk,.948,.094,.092,oak,timber);
 d.rim(desk,.992,.022,.107,brass);
 for(const s of either){
    const U=s<0?-4.306:4.109,W=.837;
    h.box(U,.491,2.807,W-.036,.982,3.286,moss,timber);
    h.box(U,1.014,2.859,W,.108,3.164,edge,timber);
    for(const y of [.141,.917])h.box(U,y,2.792,W+.076,.117,3.223,copper);
    for(let i=0;i<9;i++)d.box(U+s*.408,.536,1.591+i*.323,.077,.633,.049,oak);
    const x=U-s*.129;
    for(const v of [1.543,3.769]){
       h.cylinder(x,2.298,v,.057,2.462,brass,metal,9);
       h.cylinder(x,1.227,v,.106,.32,oak,metal,9);
       h.cylinder(x,3.517,v,.13,.157,copper,metal,9)
    }
    h.box(x,3.509,2.704,.147,.201,4.922,bark,timber);
    // A shallow lattice behind the wrapped parcels.
    h.box(x,1.324,2.66,.057,.087,2.234,copper);
    h.box(x,2.176,2.66,.075,.083,2.234,brass);
    for(let i=0;i<4;i++){
       const z=1.576+i*.541;
       d.trim([x,1.345,z],[x,2.163,z+.546],.029,brass);
       d.trim([x,2.163,z],[x,1.345,z+.546],.026,copper)
    }
    for(let j=0;j<4;j++){
       const x=s*(.569+j*.923);
       h.box(x,.634,deskZ+.028,.066,.64,.08,tobacco);
       d.panel(x,.634,deskZ+.071,.022,.489,1,brass);
       if(j===3)break;
       for(let k=0;k<2;k++){
          const y=.418+.399*k;
          d.box(x+.461*s,y,deskZ+.024,.817,.037,.029,edge)
       }
       for(let k=0;k<5;k++)f.panel(x+s*(.184+.137*k),.616,deskZ+.018,.026,.281,1,0x416961)
    }
    const j=s<0?4:2;
    for(let k=0;k<8;k++){
       const [x,v]=desk[j],[X,V]=desk[j+1],t=(k+.5)/8;
       h.box(mix(x,X,t),.601,mix(v,V,t),.064,.513,.064,tobacco)
    }
 }
 // A brass lamp is cast into the counter. It can be read from either entry.
 h.disk(0,.612,deskZ+.039,.393,.077,bark,metal,27);
 h.disk(0,.612,deskZ+.087,.339,.053,spruce,metal,25);
 d.band(0,.612,deskZ+.124,.302,.326,.024,brass,metal,26);
 for(const s of either){
    d.segment([s*.073,.78],[s*.2,.532],deskZ+.137,.028,.032,brass);
    d.segment([s*.122,.451],[s*.093,.413],deskZ+.135,.058,.039,edge);
    d.segment([s*.217,.708],[s*.055,.831],deskZ+.135,.027,.041,brass)
 }
 d.box(0,.528,deskZ+.128,.388,.042,.044,brass);
 d.disk(0,.609,deskZ+.143,.083,.026,lit(honey,.921),light,10);
 d.box(0,.412,deskZ+.115,.267,.038,.044,copper)
}
function marquee(h,d){
 const y=2.884,v=4.998;
 caseBody(h,0,y,v,6.99,.851,.222,.424,oak);
 caseBody(h,0,y,v+.109,6.897,.773,.073,.379,brass,metal);
 caseBody(h,0,y,v+.156,6.798,.689,.039,.33,spruce,metal);
 word(h,'LAMPLIGHT',-1.424,y+.011,v+.201,.348,lit(honey,1.45),.258,.088,.033);
 word(h,'LEFT LUGGAGE',1.856,y-.014,v+.203,.202,lit(chalk,1.231),.272,.101,.03);
 h.disk(.411,y,v+.204,.049,.037,lit(chalk,1.057),light,9);
 for(const s of either){
    const x=2.721*s;
    h.box(x,(y+3.679)/2,v,.093,3.679-y,.102,copper);
    h.box(x,3.632,v,.386,.093,.321,bark);
    h.box(x,3.401,v,.157,.148,.146,brass);
    d.box(x,3.439,v+.081,.078,.047,.037,ink);
    h.box(0,y+s*.268,v+.184,5.938,.016,.011,copper);
    d.disk(s*3.19,y,v+.201,.057,.057,brass,metal,10)
 }
 for(const side of either){
    const x=side*3.742;
    h.box(x,3.534,v,.284,.15,.277,copper);
    h.cylinder(x,2.981,v,.03,1.126,brass,metal,8);
    h.cylinder(x,2.486,v,.094,.19,copper,metal,10);
    h.turn(x,2.451,v,[[.066,.05],[.158,-.026],[.305,-.081],[.305,-.121],[.142,-.094],[.075,.016]],moss,metal,18,'y');
    h.sphere(x,2.322,v,.178,lit(chalk,1.381),light,10,.877,1);
    h.cylinder(x,2.346,v,.282,.038,brass,metal,15);
    for(let j=-2;j<=2;j++)d.trim([x+.13*sin(.81*j),2.357,v+.131*cos(.81*j)],[x+.19*sin(.81*j),2.246,v+.191*cos(.81*j)],.012,copper)
 }
 h.box(0,3.53,4.846,8.545,.183,.197,oak,timber);
 h.box(0,3.622,4.948,8.539,.127,.573,bark,timber)
}
// The luggage trolley is parked against its bay, with one wheel turned.
const cart=[-9.294,4.146,.387];
const seat=[8.411,4.282,-.214];
function trolley(h,d,f){
 const [x,z,a]=cart;
 around([h,d,f],x,0,z,a,()=>{
   const W=2.033,D=1.084;
   for(let i of either)for(let j of either){
      const x=i*.804,v=j*.379;
      h.cylinder(x,.132,v,.128,.075,ink,metal,12,'z');
      d.disk(x,.132,v+j*.038,.077,.035,brass,metal,9);
      h.box(x,.246,v,.104,.186,.057,copper)
   }
   h.box(0,.346,0,W,.168,D,bark,timber);
   h.box(0,.443,0,W+.021,.046,D+.018,brass);
   for(const j of either){
      const v=j*.397;
      for(let s of either){
         const x=s*.929;
         h.cylinder(x,1.164,v,.032,1.43,brass,metal,8);
         d.cylinder(x,.581,v,.058,.273,copper,metal,9);
         const X=s*.627;
         h.arc(X,1.875,v,.302,.032,s>0?0:PI*.5,s>0?PI*.5:PI,brass,metal,8)
      }
      h.box(0,2.177,v,1.264,.064,.06,brass);
      h.box(j*.929,1.707,0,.064,.06,.783,copper)
   }
   travelCase(h,d,-.258,.47,-.034,-.09,1.143,.664,.587,tobacco,2,false);
   travelCase(h,d,.619,.47,-.061,.171,.463,.896,.622,moss,7);
   const U=-.272,V=-.012;
   h.box(U,1.279,V,.912,.28,.498,plum,grate);
   for(const e of either)d.box(U+e*.263,1.283,V,.037,.298,.524,paper);
   d.box(U,1.314,.237,.961,.031,.019,brass);
   f.box(U+.131,1.339,.259,.181,.1,.021,paper,concrete)
 })
}
function bench(h,d,f){
 const x=0,z=0;
 around([h,d,f],seat[0],0,seat[1],seat[2],()=>{
 for(const e of either){
    const u=x+e*1.521;
    h.box(u,.212,z,.111,.419,.877,bark);
    d.box(u,.233,z+.446,.059,.274,.018,copper);
    h.box(u,.424,z,.16,.061,1.003,copper);
    d.box(u,.749,z+.452,.068,.047,.011,bark);
    h.box(u,.055,z,.148,.109,.951,copper);
    h.box(u,.553,z,.106,.57,.711,oak,timber);
    h.box(u,.747,z+.023,.129,.084,.845,brass);
    h.trim([u,.393,z-.523],[u,1.212,z-.63],.083,copper)
 }
 h.box(x,.382,z,3.244,.116,.973,edge,timber);
 for(let i=-1;i<=1;i++)caseBody(h,x+i*.971,.498,z,.916,.143,.817,.064,i?plum:wine);
 for(let i=0;i<4;i++){
    const H=.701+i*.128,V=z-.558-i*.019;
    h.box(x,H,V,3.024,.1,.113,i%2?edge:oak,timber);
    for(const s of either){
       d.disk(x+s*1.427,H,V+.058,.016,.014,brass,metal,7);
       d.disk(x+s*1.427,H,V-.061,.016,.014,copper,metal,7)
    }
 }
 for(let i=-1;i<=1;i++){
    const U=x+i*.971;
    d.box(U,.509,z+.408,.813,.013,.017,0xab5d51,timber);
    for(let s of either)d.box(U+s*.445,.502,z,.011,.008,.824,0xb96453,timber)
 }
 h.box(x,1.202,z-.635,3.193,.072,.146,copper);
 h.box(x,1.249,z-.635,3.245,.029,.165,brass);
 for(const s of either){
    h.box(x+s*.67,.836,z-.643,.085,.787,.054,oak,timber);
    d.box(x+s*.67,.913,z-.679,.021,.479,.025,copper)
 }
 h.box(x,.293,z,3.089,.067,.117,brass);
 // A newspaper has been folded into quarters on the cushion.
 f.place(x+.923,.571,z+.081,-.21,()=>{
    f.box(0,.013,0,.497,.023,.361,paper,concrete);
    f.box(.009,.027,.003,.49,.01,.353,0xe1c698,concrete);
    f.box(.009,.034,-.151,.451,.002,.014,bark);
    f.box(.111,.035,-.112,.211,.002,.034,0x694739);
    f.box(-.113,.034,-.045,.183,.002,.143,lapis);
    for(let k=0;k<7;k++){
       const H=.033+.059*(.5+.5*sin(k*2.376));
       f.box(-.188+.024*k,.036,.022-H*.5,.022,.002,H,midnight)
    }
    for(let j=0;j<3;j++)for(let i=0;i<11;i++){
       if(j===0&&i<7)continue;
       const U=-.132+j*.149;
       f.box(U,.035,-.084+.023*i,.085+.035*sin(i*2.133+j),.002,.005,ink)
    }
 });
 });
 h.cylinder(10.988,.34,1.814,.347,.676,moss,grate,17);
 h.cylinder(10.988,.681,1.814,.364,.057,brass,metal,15);
 h.cylinder(10.988,.716,1.814,.294,.019,ink,metal,17);
 for(let j=-1;j<=1;j++){
    const x=10.983+.187*j,v=1.833+.109*cos(2.977*j),H=1.227+.141*sin(4.011*j);
    h.turn(x,.695,v,[[.068,0],[.092,H-.814],[.061,H-.703],[.016,H-.658]],j===1?wine:j===0?tide:midnight,timber,9,'y');
    d.cylinder(x,H,v,.019,.267,brass,metal,7);
    d.arc(x+.056,H+.129,v,.056,.019,0,PI,copper,metal,9);
    d.cylinder(x+.112,H+.105,v,.02,.069,copper,metal,7)
 }
}

// The old desk has a looping cord stand, loose packets and an open
// ledger with rubbed corners, all at the height of a visitor's hands.
function wrapping(h,d,f){
 for(const side of either){
    const U=side<0?-4.266:4.13;
    for(let k=0;k<2;k++){
       const v=1.937+k*1.113,y=top+.142;
       h.box(U,y,v,.771,.282,.813,k?edge:paper,timber);
       d.box(U,y,v,.028,.299,.831,bark);
       d.box(U,y,v+.186,.786,.296,.023,bark);
       d.box(U+.124,top+.289,v-.119,.181,.018,.247,ivory,concrete)
    }
 }
 h.box(-2.609,top+.198,4.904,1.088,.394,.721,edge,timber);
 for(const s of either)d.box(-2.609+s*.362,top+.201,4.904,.027,.404,.738,creamKnit);
 d.box(-2.609,top+.196,4.904,1.105,.407,.024,creamKnit);
 h.box(-2.742,top+.463,4.886,.643,.124,.449,plum,timber);
 d.box(-2.742,top+.466,4.886,.033,.137,.471,brass);
 d.box(-2.742,top+.466,4.886,.656,.137,.028,brass);
 tag(f,17,-2.507,top+.242,5.277,1.04);
 const x=-1.32,v=4.867;
 h.box(x,top+.049,v,.733,.093,.514,bark,timber);
 for(const s of either){
    h.box(x+s*.319,top+.239,v,.052,.357,.147,copper);
    d.disk(x+s*.32,top+.227,v+.071,.047,.043,brass,metal,9)
 }
 h.cylinder(x,top+.35,v,.049,.839,brass,metal,10,'x');
 h.cylinder(x,top+.35,v,.163,.437,paper,grate,15,'x');
 for(let j=-3;j<=3;j++)f.cylinder(x+.056*j,top+.35,v,.165,.023,j%3?creamKnit:edge,metal,13,'x');
 for(const s of either)d.cylinder(x+s*.227,top+.35,v,.201,.037,oak,metal,14,'x');
 d.trim([x+.146,top+.359,v+.164],[x+.293,top+.017,v+.428],.009,paper);
 h.cylinder(-.666,top+.103,4.674,.109,.205,moss,grate,15);
 for(let i=0;i<5;i++){
   const x=-.666+.049*cos(i*2.19),v=4.675+.043*sin(i*2.19);
   d.trim([x,top+.171,v],[x+.046*cos(i*2.19),top+.394+.059*sin(i*2.64),v+.049*sin(i*2.19)],.021,i%3?apricot:ink)
 }
 around([h,d,f],.088,top,5.055,-.087,()=>{
    h.box(0,.019,0,.919,.037,.597,wine,timber);
    for(const s of either){
       const X=s*.217;
       d.box(X,.051,0,.403,.038,.544,paper,concrete);
       for(let i=0;i<13;i++)f.box(X,.072,-.228+.038*i,.363,.002,.005,0x695745);
       f.box(X+.084,.073,0,.005,.003,.489,red);
       for(let j=0;j<7;j++)f.box(X-.081+.022*cos(1.332*j),.074,-.203+.038*j,.127+.054*cos(j*2.81),.002,.012,ink)
    }
    d.box(0,.048,.132,.023,.012,.397,red)
 })
}
function lampPost(h,d){
 h.cylinder(hinge,top+.037,lampZ,.177,.072,spruce,metal,22);
 h.cylinder(hinge,top+.089,lampZ,.116,.037,brass,metal,17);
 h.cylinder(hinge,top+.476,lampZ,.028,.777,brass,metal,9);
 d.cylinder(hinge,top+.246,lampZ,.044,.241,copper,metal,11);
 d.disk(hinge,top+.181,lampZ+.049,.042,.051,tide,metal,8)
}
function lampshade(h){
 h.cylinder(0,.813,0,.059,.128,copper,metal,9);
 h.trim([0,.821,0],[0,.821,reach],.045,brass);
 h.trim([0,.633,0],[0,.819,.31],.029,copper);
 h.cylinder(0,.766,reach,.058,.167,brass,metal,8);
 h.turn(0,.701,reach,[[.046,.048],[.118,.018],[.171,-.048],[.203,-.154],[.188,-.159],[.087,-.012]],moss,metal,16,'y');
 h.ring(0,.556,reach,.195,.016,brass,metal,17,5,'y');
 h.cylinder(0,.562,reach,.174,.032,lit(0xffde97,2.14),light,18);
 h.sphere(0,.558,reach,.076,lit(0xffdfa6,1.916),light,8,.855,1);
 h.box(0,.63,reach+.197,.036,.038,.118,copper);
 h.box(0,.63,reach+.246,.228,.058,.052,oak,timber)
}
// The child's mitten bulges across the palm. The little whale on its back
// is stitched along that curvature, above the wool rather than in the mat.
function mitten(q){
 const form=[[-.155,.076,.023],[-.096,.072,.026],[-.039,.095,.039],
    [.048,.092,.042],[.105,.081,.037],[.142,.056,.026],[.159,.024,.016],[.162,.0003,.0003]];
 const body=0x9b3434,band=0x97322d;
 const rings=form.map(([v,r,h])=>Array.from({length:17},(_,i)=>{
    const a=i*tau/16;
    return [r*cos(a),.044+h*sin(a),v]
 }));
 // Loft along the palm so both sides retain the outline in profile.
 for(let i=1;i<rings.length;i++)for(let k=0;k<16;k++){
    q.q(rings[i-1][k],rings[i][k],rings[i][k+1],rings[i-1][k+1],k===5||k===2?0xab3534:body,grate)
 }
 // The thumb is another continuous tapered knit shell.
 const thumb=[[-.059,.017,.041],[-.09,.027,.037],[-.121,.068,.032],[-.131,.087,.023],[-.134,.1,.007],[-.134,.102,.0007]];
 q.skin(thumb.map(([u,v,r])=>Array.from({length:11},(_,j)=>{
    const a=j*tau/10;
    return [u+.912*r*cos(a),.042+.825*r*sin(a),v+.41*r*cos(a)]
 })),body,grate);
 caseBody(q,0,.045,-.137,.157,.07,.072,.024,band,grate);
 for(let j=-6;j<=6;j++)q.box(j*.0114,.081,-.139,.005,.004,.061,j%3?red:paper,timber);
 for(const v of [-.109,-.169])q.box(0,.082,v,.154,.006,.006,paper);
 // Stitches follow the loft. Slightly overlap each colour along the seam.
 const pt=(u,v,lift=0)=>[u,.089-.026*(u/.089)**2-.006*((v-.036)/.099)**2+lift,v];
 const back=[[-.068,.036,.056],[-.057,.017,.068],[-.045,.011,.072],[-.028,.011,.072],[-.011,.015,.066],[.006,.026,.059],[.026,.038,.048],[.045,.033,.041],[.053,.026,.035]];
 const sky=0x4689aa;
 for(let k=0;k<back.length-1;k++){
    const [a,l,h]=back[k],[b,m,g]=back[k+1];
    const A=mix(l,h,.723),B=mix(m,g,.723);
    q.q(pt(a,l),pt(b,m),pt(b,B),pt(a,A),k%2?0x477c9f:sky,concrete);
    q.q(pt(a,A),pt(b,B),pt(b,g),pt(a,h),paper,concrete)
 }
 q.tri(pt(-.024,.046,.003),pt(-.011,.044,.003),pt(-.003,.064,.003),tide,concrete);
 q.tri(pt(.047,.032),pt(.041,.006),pt(.059,.019),sky,concrete);
 q.tri(pt(.045,.032),pt(.059,.019),pt(.074,.027),sky,concrete);
 q.cylinder(...pt(-.051,.039,.002),.005,.005,ink,metal,8);
 for(const s of either){
    const x=-.034+.012*s;
    q.trim(pt(-.034,.007),pt(x,-.014),.004,paper,concrete);
    q.trim(pt(x,-.014),pt(x+.009*s,-.009),.004,paper,concrete)
 }
 // One long basting stitch is still on the back, with its loose end.
 for(let i=0;i<10;i++){
    const x=-.059+i*.013;
    q.trim(pt(x,.092),pt(x+.006,.092),.0036,creamKnit,timber)
 }
 q.trim(pt(.068,.024,.004),pt(.057,-.008,.004),.0034,honey,timber);
 q.trim(pt(.057,-.008,.004),pt(.032,-.052,.002),.0033,honey,timber);
 q.trim(pt(.032,-.052,.002),pt(.009,-.061,.002),.0033,honey,timber)
}
// Soft contact on the woven pad, baked only once. Coordinates are
// oriented with the actual mitten, yarn, card, letters and lamp foot.
function clothShadow(x,v){
 const [u,w]=litAt(flight),[a,b]=litAt(rest);
 const U=(x-u)*.978-(v-w)*.208,V=(x-u)*.208+(v-w)*.978;
 const mitten=1-fade((U/.121)**2+(V/.192)**2,.317,1.353);
 const thumb=1-fade(((U+.111)/.07)**2+((V-.069)/.085)**2,.08,1.12);
 const wool=1-fade(((x-u+.224)/.13)**2+((v-w+.252)/.126)**2,.09,.961);
 const post=1-fade((x-hinge)**2+(v-lampZ)**2,.028,.059);
 const card=1-fade(max(abs(x-u-.31)-.099,abs(v-w-.038)-.051),-.016,.053);
 const mail=1-fade(max(abs(x-a)-.133,abs(v-b)-.158),-.007,.116);
 return 1-.792*max(mitten,thumb,wool,post,card,mail)
}
function evidence(q){
 const cols=54,rows=26,u0=1.654,u1=3.49,v0=4.432,v1=5.418;
 // The inspection light is evaluated directly on the cloth and on all
 // the exhibits. It can cross a crease without drawing a halo through it.
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
    const x=mix(u0,u1,i/cols),v=mix(v0,v1,j/rows);
    const c=i===1||i===cols-1||j===1||j===rows-1?0x956649:0x235151;
    const n=q.point([x,top+.008,v],lit(c,clothShadow(x,v)),timber);
    if(i&&j)q.f.push(n,n-1,n-cols-2,n,n-cols-2,n-cols-1)
 }
 const [x,v]=litAt(flight);
 q.place(x,top+.012,v,.209,()=>mitten(q));
 q.place(x+.306,top+.011,v+.037,.286,()=>{
    q.box(0,.013,0,.21,.024,.126,paper,concrete);
    q.box(-.046,.027,0,.046,.006,.044,bark);
    for(let i=0;i<3;i++)q.box(.023,.027,-.039+.036*i,.059+.031*sin(3.216*i),.007,.011,umber);
    q.cylinder(-.082,.027,0,.012,.004,brass,metal,8)
 });
 // The unfinished ball and the two wooden needles were left together.
 const X=x-.224,V=v-.252;
 q.sphere(X,top+.101,V,.094,red,grate,12,.953,1);
 // A cross-wound ball, two overlapping families of strands.
 for(let k=-3;k<=3;k++){
    const c=k*.137,b=k%2?-.615:.87;
    const at=i=>{
       const a=i*tau/20,r=.0955*(1-.48*c*c),u=r*cos(a),w=.094*c;
       return [X+u*cos(b)+w*sin(b),top+.102+r*.953*sin(a),V-u*sin(b)+w*cos(b)]
    };
    for(let i=0;i<20;i++)q.trim(at(i),at(i+1),.0038,k%3?0xbb4138:0xd97346,timber)
 }
 for(const e of either){
    const tip=[X+.087*e,top+.278,V-.113];
    q.trim([X+.019*e,top+.083,V],tip,.012,paper);
    q.sphere(...tip,.015,copper,metal,6)
 }
 q.trim([X+.079,top+.057,V+.013],[X+.149,top+.017,V+.039],.009,red);
 q.trim([X+.149,top+.017,V+.039],[x-.062,top+.047,v-.135],.009,red);
 const [u,w]=litAt(rest);
 q.place(u,top+.012,w,-.091,()=>{
    for(let j=0;j<3;j++){
       const dx=.013*j,z=-.019*j;
       q.box(dx,.022+j*.033,z,.314,.034,.382,j===1?plum:paper,timber);
       q.box(dx,.025+j*.033,z-.113,.316,.034,.018,oak)
    }
    for(let j=0;j<5;j++)q.box(-.023,.108,.059-j*.029,.163-.073*(j%2),.004,.007,ink);
    q.cylinder(.135,.107,-.024,.027,.009,wine,timber,12);
    q.cylinder(.135,.112,-.024,.018,.008,red,timber,10);
    q.box(.137,.107,-.079,.011,.003,.068,oak)
 })
}

// The head eases out over the glove. Read the running angle on a second
// tap so a reversal never teleports either the lamp or its light.
function inspection(kit){
 let start=-100,initial=0,reverse=false,look=-100;
 function read(t){
    const dt=t-start,end=reverse?.687:7.83,age=dt<0||dt>=end?-1:dt;
    const open=age<0?0:reverse?initial*(1-fade(age,0,.687)):mix(initial,1,fade(age,0,.813))*(1-fade(age,6.647,1.183));
    const watch=fade(t-look,.311,.777)*(1-fade(t-look,2.287,1.049));
    return {age,open,angle:mix(rest,flight,open),watch,lit:!reverse&&age>=0&&age<6.647}
 }
 const [u,v]=litAt(flight);
 kit.api.local.push({id:'lamplight',at:point(u,v),state:read,
    near:p=>abs(p.x-X-u)<1.206&&p.z>Z+5.744&&p.z<Z+7.365&&abs(p.y-Y-1.8)<1.4,
    prompt:t=>read(t).lit?'转回检物灯':'轻拨寄存处的检物灯',
    use(t){
       const k=read(t);initial=k.open;start=t;reverse=k.lit;
       if(!reverse&&t-look>3.336)look=t;
       return [reverse?'灯光回到了那叠旧信上。':'一只小手套。手背上绣着一头鲸，尾巴还连着线。']
    }});
 return read
}
function moving(kit,label,draw){
 const h=new Press();
 draw(h);
 return kit.add(h,'Lamplight · '+label,Infinity,false,{moving:true})
}
function deskLight(kit){
 const head=moving(kit,'inspection light',lampshade);
 head.position.set(X+hinge,Y+top,Z+lampZ);
 const pad=moving(kit,'lost and found',evidence);
 pad.position.set(X,Y,Z);
 const p=pad.geometry.getAttribute('position').array;
 const attr=pad.geometry.getAttribute('tintSlot'),base=attr.array.slice();
 attr.setUsage(T.DynamicDrawUsage);
 let angle;
 return (visible,a)=>{
    head.visible=pad.visible=visible;
    if(!visible||angle===a)return;
    angle=head.rotation.y=a;
    const [u,v]=litAt(a),c=attr.array;
    for(let j=0,i=0;j<p.length;j+=3,i+=4){
       const dist=(p[j]-u)**2+(p[j+2]-v)**2;
       const gain=1/(1+8.579*dist)**2;
       c[i]=base[i]*(.59+1.94*gain)+.028*gain;
       c[i+1]=base[i+1]*(.514+1.539*gain)+.018*gain;
       c[i+2]=base[i+2]*(.505+1.159*gain)+.007*gain
    }
    attr.needsUpdate=true
 }
}
// The same hand anchors drive the wrist IK and the two held objects.
// A loop of cord runs from the brass eyelet to a small wooden bobbin.
function porter(kit,read){
 function grip(t,s){
    const watch=read(t).watch;
    const f=t*1.841,turn=f+.289*sin(f),hold=1-.82*watch;
    const pull=(.5-.5*cos(turn))*hold;
    return s===-1?[keeperX-.137-.035*pull,1.299+.024*hold*sin(turn),4.586+.018*pull]:
      [keeperX+.104+.131*pull,1.302+.091*pull+.033*sin(turn)*hold,4.575+.044*cos(turn)*hold]
 }
 kit.api.seated.push({name:'Nessa',role:'寄存员',style:6,x:X+keeperX,y:Y+.009,z:Z+keeperZ,
    yaw:0,private:true,fixed:true,noBlock:true,lamplight:true,
    work(t,s){
       const [u,h,v]=grip(t,s);
       return [X+u,Y+h+.012,Z+v-.082,.79,[s*.48,-1,-.41]]
    },
    sample(t){
       const {watch}=read(t);
       this.lookYaw=.026+.067*sin(t*.718)+.429*watch;
       this.lookPitch=.344+.042*cos(t*.877)-.302*watch;
       this.speed=this.stride=0;this.act='idle'
    }});
 const slip=moving(kit,'ticket',q=>{
    q.box(.039,-.116,.053,.114,.133,.007,creamKnit,concrete);
    q.disk(.044,-.073,.057,.015,.006,brass,metal,8);
    q.disk(.044,-.073,.061,.008,.005,bark,metal,8);
    word(q,'17',.041,-.122,.059,.047,lit(ink,.58),.211,.146,0);
    q.box(.041,-.163,.059,.077,.006,.006,red,concrete);
    q.trim([.044,-.073,.066],[.029,.002,.039],.005,thread,concrete);
    q.trim([.044,-.073,.048],[.03,.002,.02],.005,thread,concrete)
 });
 const spool=moving(kit,'bobbin',q=>{
    q.cylinder(-.019,-.011,.036,.014,.182,oak,timber,9,'x');
    q.cylinder(.066,-.011,.036,.021,.012,brass,metal,9,'x');
    q.cylinder(-.079,-.011,.036,.033,.06,creamKnit,grate,10,'x');
    for(const e of either)q.cylinder(-.079+.034*e,-.011,.036,.039,.011,brass,metal,10,'x')
 });
 const cord=moving(kit,'fine string',q=>{
    const at=i=>[i/4,-.012*sin(i*PI/4),0];
    for(let i=0;i<4;i++)q.trim(at(i),at(i+1),.006,thread,concrete)
 });
 const axis=new T.Vector3(1,0,0),dir=new T.Vector3();
 return (visible,t)=>{
    slip.visible=spool.visible=cord.visible=visible;
    if(!visible)return;
    const [u,h,v]=grip(t,-1),[i,j,k]=grip(t,1);
    slip.position.set(X+u,Y+h,Z+v);
    spool.position.set(X+i,Y+j,Z+k);
    cord.position.set(X+u+.029,Y+h+.002,Z+v+.039);
    dir.set(i-.097-u-.029,j-h+.016,k-v+.036-.039);
    cord.scale.x=dir.length();
    cord.quaternion.setFromUnitVectors(axis,dir.normalize())
 }
}
// Warm under the fitted lamps, cool away from their cones. The input
// here is still in shop coordinates and the result uses the common
// hall material, so metal reflections follow the real roof fixtures.
function cabinetLight(h){
 const p=h.v,c=h.attr;
 for(let i=0,j=0;i<p.length;i+=3,j+=4){
    if(c[j+3]===light)continue;
    const u=p[i],y=p[i+1],v=p[i+2],a=abs(u);
    const nook=max(0,1-((v-1.11)/.928)**2);
    const task=1/(1.03+1.491*((a-3.742)**2+(y-2.307)**2+(v-4.998)**2));
    const gold=1.267*task+nook*max(0,1-(y-2.23)**2*.588);
    const g=.728+.196*fade(y,.13,1.008)-.37*max(0,1-v)-.11*nook;
    c[j]*=g+gold*1.27;c[j+1]*=g+.755*gold;c[j+2]*=g+.291*gold
 }
}
function clearance(kit){
 kit.solid(...point(0,.891),23.214,1.072,.337,'Lamplight · storage');
 kit.polygon(enclosure.map(([u,v])=>point(u,v)),.337,'Lamplight · desk');
 for(const [[x,v,a],w,d,name] of [[cart,1.035,.566,'trolley'],[seat,1.643,.718,'bench']]){
    const shape=[[-w,-d],[w,-d],[w,d],[-w,d]];
    kit.polygon(shape.map(([i,j])=>point(x+i*cos(a)+j*sin(a),v+j*cos(a)-i*sin(a))),.335,'Lamplight · '+name)
 }
 // The half-open door sweeps forward at shoulder height behind the bench.
 const u=4.832+.443+4*.904-.399;
 kit.polygon([[u,1.119],[u+.619,1.676],[u+.584,1.788],[u,1.237]].map(([x,v])=>point(x,v)),.34,'Lamplight · locker');
 kit.solid(...point(10.988,1.825),.741,.733,.337,'Lamplight · umbrellas')
}
export function leftLuggage(kit){
 const h=new Press(),d=new Press(),f=new Press();
 around([h,d,f],X,Y,Z,0,()=>{
    alcoves(h,d);baggage(h,d,f);keyBank(h,d,f);lockers(h,d,f);
    deskFront(h,d,f);marquee(h,d);trolley(h,d,f);bench(h,d,f);
    wrapping(h,d,f);lampPost(h,d);
    for(const q of [h,d,f])cabinetLight(q)
 });
 kit.add(h,'Lamplight · arches',115);
 kit.add(d,'Lamplight · brass',42);
 kit.add(f,'Lamplight · stitching',19);
 clearance(kit);
 for(const s of either){
    kit.pool(...point(s*3.742,5.184),honey,2.39,2.717,.443);
    kit.pool(...point(s*8.24,1.759),honey,3.761,1.711,.34)
 }
 kit.shadow(...point(0,5.322),4.41,.797,0,.646);
 kit.shadow(...point(cart[0],cart[1]),1.587,.863,-cart[2],.802);
 kit.shadow(...point(seat[0],seat[1]),2.157,.825,-seat[2],.756);
 const read=inspection(kit),updateLight=deskLight(kit),updateHands=porter(kit,read);
 kit.changes.push((t,p,camera)=>{
    const dist=hypot(p.x-X-1.66,p.y-Y-1.22,p.z-Z-4.824)*(camera.userData.lodScale||1);
    updateLight(dist<39,dist<39?read(t).angle:rest);
    updateHands(dist<23,t)
 })
}
