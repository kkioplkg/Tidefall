// Two breaks in the long office elevation. Dimensions follow the lower
// and upper curtain walls. All local +Z directions face out of the tower.
import * as T from 'three';
import {ease} from './weather.js';
import {surface} from './surface.js';
import {Draw,frame,rng,wood,bronze,slate,cloth,gypsum,plant,porcelain} from './mesh.js';
import {meridian as M,road} from './layout.js';
import {part,skins,business,brass,ink,oak,paper} from './streetkit.js';
import {chair,table} from './furnish.js';
import {pot} from './belongings.js';
import {leaf} from './tender.js';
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
function apartment(q,id,width,d){
 const {box,trim,bit,pane,bulb,sub,post,pt,detail}=q;
 const h=4.016,u=width/2,sign=id%3===1?-1:1,c=hearths[id%hearths.length];
 const time=homeHours(id),wall=sign*(u-1.17),openX=-sign*1.021;
 const lamp=openX-(.64+.22*(id%5))*sign,span=width-2.338;
 const light=circuit(q,time,lamp,2.051,3.974);
 box(openX,.036,5.793,span,.052,2.087,0xa48264,wood);
 // Real jambs, a rear wall set behind the glazing and an individual blind.
 box(0,h*.46,2.941,width,h-.29,.237,0xb1977c,gypsum);
 box(0,.037,4.01,width,.092,2.26,oak,wood);
 box(0,h-.42,4.017,width,.149,2.106,0x8d7664,wood);
 box(wall,1.582,4.752,2.124,3.16,.281,id%4===2?0x715246:0x856443,wood);
 box(0,3.343,4.609,width,.474,.51,cove,49);
 // The rebated plaster back and the pendant share a single timed circuit.
 box(openX,1.686,3.073,span-.114,2.952,.118,id%2?0xeac998:0xeab898,gypsum);
 for(const x of [-u,u]){
    box(x,1.823,3.995,.198,3.674,2.611,0xa08970,slate);
    trim(x,1.681,5.338,.274,3.42,.127,copper,48)
 }
 for(let j=0;j<=3;j++){
    const x=openX+(j/3-.5)*span;
    trim(x,1.572,4.824,.062,3.021,.106,ink,49);
    if(j<3)pane(x+span/6,.114,4.841,span/3-.036,2.942,0xbfab92)
 }
 trim(openX,2.703,4.832,span,.077,.129,ink,49);
 const folds=id%7===1?16:id%5===0?9:2+(id*17)%4;
 for(let j=0;j<folds;j++){
    const x=openX+sign*(span*.482-j*.225);
    trim(x,1.458,4.541+.093*(j%2),.265,2.793,.106,j%2?0xc5ad8c:0x998770,cloth)
 }
 if((id*7+Math.floor(id/3))%5<2){
    trim(openX,1.524,3.214,2.11,.086,.368,shade,wood);
    for(let i=0;i<6;i++)bit(openX-.8+.157*i,1.759,3.281,.127,.336+.064*(i%3),.294,hearths[(id+i)%6],cloth);
    trim(openX,1.127,3.137,2.112,.698,.127,c,wood)
 }else{
    trim(openX,1.976,3.204,1.624,1.049,.118,shade,wood);
    trim(openX,1.98,3.269,1.46,.878,.042,paper,cloth);
    trim(openX,2.009,3.298,1.188,.648,.027,c,cloth);
    bit(openX,1.835,3.316,1.186,.301,.017,id%2?0x465568:0x556454,cloth);
    bit(openX-.23,1.805,3.328,.518,.03,.011,0xefbc78,cloth)
 }
 trim(openX,1.08,4.314,span-.405,.112,.344,oak,wood);
 if(id%3!==2){
    const n=id%3?2:1;
    for(let j=0;j<n;j++)pot(q,openX-sign*(1.878-j*.434),1.136,4.261,.133+.063*j,clay[(j+id)%5],id%4===2)
 }
 post(lamp,2.282,3.974,1.289,.019,ink,0,4);
 post(lamp,2.102,3.974,.245,.356,copper,48,11,.124);
 bulb(lamp,2.051,3.974,.425,.167,.422,time,0xffdfa5,q.shell,1.04);
 for(let i=0;i<9;i++)trim(wall-.862+i*.211,1.666,4.939,.051,3.114,.144,honey,wood,-.431);
 const curtain=id%5===1;
 if(curtain){
    const k=1.253+(id%3)*.376;
    box(openX,3.141-k*.5,5.031,span-.099,k,.098,id%2?0xc59371:0x63766b,cloth);
    trim(openX,3.061-k,5.047,span-.001,.084,.112,0x463c36,49)
 }
 parapet(sub(0,d-.086),width-.116,0,1.146);
 box(sign*(u-.082),.773,(d+5)*.5,.159,1.551,d-5,cove,49);
 trim(sign*(u-.082),1.589,(d+5)*.5,.188,.084,d-4.903,brass,48);
 const front=sub(0,5.923);
 // A folding chair, a different use of the same niche, a plant trailing
 // over a rim. Avoid a repeated row of identical outdoor dining sets.
 const use=(id+Math.floor(id/3))%3;
 if(use===0){
    table(front.sub(-.241,0),1.424,.691,.734,0x935a34,false);
    chair(front.sub(-1.326,.098,1.76),c);chair(front.sub(.843,.132,-1.97),0xe4c391);
    post(-.311,.736,5.947,.19,.094,paper,porcelain,7);
    bit(.029,.782,6.046,.312,.072,.202,c,cloth)
 }else if(use===1){
    const x=-sign*.96;
    trim(x,.356,5.401,2.119,.442,.76,shade,wood);
    trim(x,.629,5.406,2.014,.132,.741,c,cloth);
    trim(x,.866,5.121,2.087,.56,.129,c,cloth);
    bit(x-.642,.877,5.367,.394,.426,.264,0xf9d893,cloth,.16);
    bit(x+.562,.722,5.361,.226,.052,.314,0x516e89,cloth,-.22)
 }else{
    chair(front.sub(.08,-.069,.21),c);
    for(let j=0;j<2;j++)pot(front,-sign*(.979+.692*j),0,-.14,.239+.097*j,clay[(id+j)%5],false)
 }
 if(id%4!==0){
    const box=sub(sign*(u-1.492),d-.398);
    box.trim(0,.855,0,2.286,.379,.503,id%2?0x704c36:0x384749,wood);
    for(let j=0;j<4;j++)pot(box,(j-1.48)*.487,.93,0,.182+.036*(j%2),clay[(id+j)%5],j%2===1)
 }
 if(id%5===0){
    detail.truss(pt(-u+.313,3.331,5.139),pt(-u+.313,2.931,d-.173),.067,.062,ink,49);
    detail.truss(pt(u-.313,3.331,5.139),pt(u-.313,2.931,d-.173),.067,.062,ink,49);
    const top=(x,z)=>pt(x,z>6?2.921:3.338,z);
    detail.polygon([top(-u+.206,5.14),top(-u+.206,d-.125),top(u-.206,d-.125),top(u-.206,5.14)],c,cloth);
    trim(0,2.841,d-.148,width-.414,.214,.064,c,cloth)
 }
 light();
}
export const homeHours=id=>[[17,22.5],[19.75,22],[18.75,23.75],[7,16.25],[20,22.75],
 [18,20.5],[20.5,22.25],[17.75,21.5],[15,18.5],[6.5,17.5]][id%10];

function homes(q,seed,levels){
 const width=7.94,w=3*width;
 for(let j=0;j<levels;j++){
    const s=q.sub(0,0,0,j*4.016),d=j%2===0?7.084:7.394;
    base(s,w,d,.493);
    for(let i=0;i<3;i++)apartment(s.sub((i-1)*width,0),seed+j*3+i,width,d);
    for(let side of [-1,1]){
       const x=(w/2-.078)*side;
       s.box(x,1.93,d*.5,.247,4.011,d-.073,copper,48);
       for(let k=1;k<5;k++)s.trim(x+.139*side,1.957,d-k*.321,.126,3.48,.121,honey,48)
    }
 }
 base(q.sub(0,0,0,levels*4.016),w+.227,7.532,.491)
}
// The continuous glass and bronze ribs already exist behind the south
// loggias. Fade to that real facade in daylight once the rooms shrink to
// a few pixels. Distance alone is misleading at a corner or through a lens.
function riverGlazing(p,mesh,start){
 const full=mesh.geometry,homes=new T.BufferGeometry();
 homes.attributes=full.attributes;
 homes.index=full.index;
 homes.setDrawRange(start,full.index.count-start);
 const bounds=new T.Box3(),point=new T.Vector3();
 for(let i=full.index.getX(start);i<full.attributes.position.count;i++)
    bounds.expandByPoint(point.fromBufferAttribute(full.attributes.position,i));
 homes.boundingSphere=bounds.getBoundingSphere(new T.Sphere());

 // During the dissolve, resolve the front surface before blending so that
 // stacked walls, blinds and fittings contribute exactly once per pixel.
 function layer(order){
    const o=new T.Mesh(homes,surface(p.io));
    o.layers.mask=mesh.layers.mask;o.renderOrder=order;
    o.receiveShadow=true;o.visible=false;p.scene.add(o);return o
 }
 const depth=layer(80),tint=layer(81);
 depth.material.colorWrite=false;
 // Match the ordinary LEQUAL test, including its reversed-depth equivalent.
 Object.assign(tint.material,{depthWrite:false,
    blending:T.CustomBlending,blendSrc:T.ConstantAlphaFactor,blendDst:T.OneMinusConstantAlphaFactor});
 let glass=0;
 p.ticks.push(q=>{
    const {x,z}=p.camera.position;
    const distance=z-M.z-48-.64*Math.abs(x-M.x);
    const lens=Math.min(1,2/p.camera.projectionMatrix.elements[5]);
    glass=ease(406,820,distance*lens)*ease(.35,.89,q.day);
    tint.material.blendAlpha=1-glass;
    depth.visible=tint.visible=glass>0&&glass<1
 });
 // Only the main and reflected views see the shortened index range. Leave
 // the full mesh for flight clearance, the sun and the shared shadow atlas.
 mesh.onBeforeRender=()=>{if(glass>0)full.setDrawRange(0,start)};
 mesh.onAfterRender=()=>{if(glass>0)full.setDrawRange(0,Infinity)}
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
 // Keep the gardens and the six north homes ahead of the two south bays.
 homes(side(-11.839,-43.805,road+309.744,PI),24,2);
 const start=shell.i.length;
 homes(side(-21.865,43.805,road+309.744),0,4);
 homes(side(21.163,43.805,road+313.76),12,4);
 riverGlazing(p,p.add(shell,{role:'gold'}),start);
 // Cull book spines, leaf blades and thin rails before their reflections
 // cost more than the windows seen from the avenue.
 p.add(detail,{role:'gold-openings',cut:236});
 p.add(tiny,{role:'terrace-detail',cut:108,layer:false,cast:false});
 p.add(glass,{role:'terrace-glass',cut:236,panel:true,layer:false,cast:false})
}
