// Formia is one of the three-step residential towers. The long west
// elevation faces the Linn. Measured bays turn the corner to the old town.
// Only selected flats open onto a deck. A few share a common cornice.
import {Draw,frame,chord,sides,expand,shop,wood,plant,slate,cloth,porcelain,gypsum,solid,rng} from './mesh.js';
import {part,skins,business} from './streetkit.js';
import {leaf} from './tender.js';
const {PI,sin,cos,round,ceil}=Math;
const graphite=0x3a4144,ash=0x8e6344,cedar=0xba8659,milk=0xe8decb,pale=0xcfcabc,green=0x405949;
const rooms=[0x46625d,0x8d5040,0x4e6175,0xb28659,0x457378,0x884941];
const leaves=[0x6c8639,0x71914e,0x496934,0x405f38,0x88a454];
const schedules=[[16,23.25],[17,21.25],[17.5,22.5],[7,16.25],[19,23],[20,23.5],[18.25,1],[19.25,22]];
// Each pair is a storey and a bay in the tier's own frame, starting at 0.
const homes=[
 {south:[[2,0],[2,1],[4,2],[5,2],[5,3],[7,0]],west:[[2,4],[4,1],[5,1],[5,3],[7,4]]},
 {south:[[2,1],[3,1],[3,2],[5,0],[6,0]],west:[[2,0],[3,2],[3,3],[5,1],[5,3],[6,1]]},
 {south:[[1,1],[3,0],[3,1]],west:[[1,2],[3,2],[3,1]]}
];


// Rectangular reveals are open on their buried back. Thin inlays are
// two-sided faces. This keeps the cost of the repeated bays modest.
function inlay(q,x,y,z,w,h,c,k=49,g=q.detail){
 const X=x+w/2,Y=y+h/2;
 g.polygon([q.pt(x-w/2,y-h/2,z),q.pt(X,y-h/2,z),q.pt(X,Y,z),q.pt(x-w/2,Y,z)],c,k)
}
function jamb(q,x,h,d,w=.078){
 const {detail:g,pt}=q;
 inlay(q,x,h/2,d,w,h,graphite);
 for(const s of [-1,1]){
    const u=x+s*w/2;
    g.polygon([pt(u,0,-.06),pt(u,0,d),pt(u,h,d),pt(u,h,-.06)],graphite,49)
 }
}
// An open-bottomed frustum. The underside of a vase or a saucer rests
// on its support. Only the final rim needs a cap.
function hollow(q,x,y,z,h,r,R,c,m,g=q.detail,n=7,top){
 const a=[],b=[];
 for(let i=0;i<n;i++){
    const u=cos(i*2*PI/n),v=sin(i*2*PI/n);
    a.push(q.pt(x+r*u,y,z+r*v));b.push(q.pt(x+R*u,y+h,z+R*v))
 }
 for(let i=0;i<n;i++){
    const next=(i+1)%n;
    g.polygon([a[i],b[i],b[next],a[next]],c,m)
 }
 if(top)g.polygon(b.reverse(),top,m)
}
// Reuse the local pendant falloff of the homes at Meridian. The light,
// curtains and table follow the same clock without adding a point light.
function warm(q,x,y,z,hours,build){
 const batches=[q.shell,q.detail,q.tiny],before=batches.map(g=>g.p.length);
 const [X,Y,Z]=q.pt(x,y,z),{u,w}=q.F,clock=business(hours);
 build();
 for(let [i,g]of batches.entries()){
    for(let k=before[i],j=k/3*2;k<g.p.length;k+=3,j+=2){
       if(g.t[j]===60||g.t[j]===plant)continue;
       const a=g.p[k]-X,b=g.p[k+2]-Z;
       g.b[j]=a*u-b*w;g.b[j+1]=g.p[k+1]-Y;
       g.t[j]=72+(a*w+b*u)/24;g.t[j+1]=clock
    }
 }
}
function fern(q,x,y,z,scale,seed,flower=false){
 const R=rng(seed+1819),{pt,tiny}=q;
 for(let i=0;i<7;i++){
    const a=i*2.4+R()*.6,s=scale*(.24+R()*.25);
    leaf({pt},x,y,z,a,s,.049*scale*(1+R()),scale*(.13+R()*.517),leaves[i%5],i%2?q.tiny:q.detail)
 }
 if(flower){
    for(let i=0;i<3;i++){
       const a=i*2.41+R(),s=.29*scale;
       const p=pt(x+cos(a)*s,y+(.43+R()*.27)*scale,z+sin(a)*s);
       tiny.polygon([pt(x-.013,y,z),pt(x+.013,y,z),p],green,plant);
       tiny.polygon([[p[0]-.066,p[1]+.067,p[2]],p,[p[0]+.047,p[1]+.087,p[2]]],i%2?0xffd89f:0xf2916a,cloth)
    }
 }
}
function vessel(q,x,z,r,id){
 const c=[0xb4754d,0x64847a,0xc6b99f][id%3];
 hollow(q,x,.009,z,1.34*r,r*.73,r,c,porcelain);
 hollow(q,x,1.34*r,z,.135*r,r*1.05,r*1.062,c,porcelain,q.detail,8,0x44362d);
 fern(q,x,r*1.461,z,3.16*r,id,id%3===1)
}
function hedge(q,x,z,w,seed,high){
 const h=high?.695:.461,d=high?.77:.471;
 q.trim(x,h*.5,z,w,h,d,high?0x817665:0xa5744e,high?slate:wood);
 q.trim(x,h-.009,z,w+.056,.062,d+.061,pale,slate);
 q.trim(x,h+.032,z,w-.06,.034,d-.063,0x433932,slate);
 const n=ceil(w/.388);
 for(let k=0;k<n;k++){
    const s=x+((k+.5)/n-.5)*w;
    fern(q,s,h+.046,z,high?1.18+.416*sin(k):.677+.156*cos(k),seed+k,(k+seed)%3===0)
 }
}
function tea(q,c,id){
 // Folded canvas sling, two bent frames, narrow teak arms.
 for(let s of [-1,1]){
    const x=.292*s;
    q.detail.truss(q.pt(x,0,.286),q.pt(x,.89,-.363),.039,.038,graphite,49);
    q.detail.truss(q.pt(x,0,-.313),q.pt(x,.573,.22),.038,.039,graphite,49);
    q.trim(x,.573,-.034,.061,.047,.523,ash,wood)
 }
 q.trim(0,.405,0,.552,.111,.509,c,cloth);
 q.detail.truss(q.pt(0,.383,-.203),q.pt(0,.993,-.372),.55,.084,c,cloth);
 q.trim(0,.947,-.309,.494,.127,.077,id%2?milk:0xd7a579,cloth)
}
function table(q,id){
 hollow(q,0,.004,0,.072,.249,.042,graphite,49,q.detail,6);
 hollow(q,0,.076,0,.59,.042,.042,graphite,49,q.detail,4);
 if(id%4===0||id%4===3){
    q.trim(0,.663,0,.634,.074,.61,id%4?0x897764:green,wood,.129);
    q.trim(0,.707,0,.579,.016,.572,milk,porcelain,.129)
 }else hollow(q,0,.626,0,.074,.384,.386,ash,wood,q.detail,10,milk);
 hollow(q,.089,.701,.118,.024,.102,.113,milk,porcelain,q.tiny,8,milk);
 hollow(q,.089,.725,.118,.119,.063,.076,id%2?0x48787a:0xc6734a,porcelain,q.tiny,7,0x462917);
 q.bit(-.114,.722,-.078,.205,.041,.26,green,cloth,.13);
 q.bit(-.114,.724,-.078,.199,.021,.27,milk,cloth,.13)
}

// Two sliding leaves share a recessed track. The rear wall, side jambs,
// woven curtains and a low cabinet all sit behind the actual glass plane.
function room(q,w,H,id){
 const {trim,box,pt,detail,bit,pane,bulb}=q;
 const c=rooms[id%6],sign=id%2?1:-1,t=schedules[id%8],lamp=-sign*.91;
 warm(q,lamp,2.019,-1.099,t,()=>{
    const r=w/2;
    inlay(q,0,H*.5,-2.279,w,H,id%3?0xc2b399:0xb0b397,gypsum,q.shell);
    for(let y of [0,H])q.shell.polygon([pt(-r,y,-2.279),pt(r,y,-2.279),pt(r,y,.027),pt(-r,y,.027)],y?pale:ash,gypsum);
    for(let x of [-r,r])q.shell.polygon([pt(x,0,-2.279),pt(x,H,-2.279),pt(x,H,.027),pt(x,0,.027)],0xcac3ac,gypsum);
    const end=w*.5-.135;
    for(let side of [-1,1]){
       const n=side===sign?6+(id%4)*2:4;
       for(let k=0;k<n;k++){
          const x=side*(end-k*.132);
          const p=(u,y)=>pt(x+u*side,y,-.226+(k%2?-.041:.041)*(u<0?1:-1));
          detail.polygon([p(-.066,.102),p(.066,.102),p(.066,H-.129),p(-.066,H-.129)],k%2?0xc0b09d:milk,cloth)
       }
    }
    const motif=id%5;
    // Alternate a reading nook, a wall of books and a low sitting room.
    // A curtain is drawn over a different part of the view in each flat.
    if(motif===0||motif===3){
       const x=sign*.41;
       box(x,1.428,-2.112,2.87,2.856,.292,0x624938,wood);
       for(let i=0;i<4;i++){
          trim(x,.611+i*.559,-1.901,2.85,.082,.326,cedar,wood);
          const start=x+(i%2?.148:-1.265);
          for(let k=0;k<7;k++){
             const h=.259+.115*(1+sin(k*1.647+i));
             inlay(q,start+k*.137,.652+h*.5+i*.559,-1.829,.128,h,rooms[(i+k+id)%6],cloth,q.tiny)
          }
       }
       for(let k of [-1,0,1])trim(x+k*1.401,1.427,-1.835,.071,2.854,.273,ash,wood);
       const t=-sign*1.805;
       trim(t,.371,-1.42,.776,.742,.696,rooms[(id+2)%6],cloth);
       trim(t,.907,-1.753,.798,.703,.119,milk,cloth)
    }else if(motif===1){
       const sofa=sign*.648;
       box(sofa,.252,-1.527,2.97,.504,.937,c,cloth);
       trim(sofa,.674,-1.935,2.97,.831,.231,c,cloth);
       for(let j of [-1,0,1]){
          trim(sofa+j*.871,.518,-1.465,.852,.144,.798,rooms[(id+3)%6],cloth);
          if(j)trim(sofa+j*1.389,.572,-1.444,.171,.386,.883,c,cloth)
       }
       bit(sofa+.529,.806,-1.649,.463,.499,.237,milk,cloth,.193);
       for(let j of [-1,1]){
          trim(sofa+j*.573,1.978,-2.233,.921,1.192,.129,graphite,wood);
          trim(sofa+j*.573,1.978,-2.156,.846,1.13,.065,milk,cloth);
          bit(sofa+j*.573,1.978,-2.115,.701,.931,.028,rooms[(id+j+2)%6],cloth)
       }
    }else{
       box(.184*sign,.437,-1.981,2.712,.874,.547,id%2?ash:green,wood);
       trim(.184*sign,.898,-1.981,2.788,.069,.604,cedar,wood);
       trim(0,1.926,-2.249,1.89,1.155,.072,graphite,wood);
       trim(0,1.926,-2.194,1.781,1.067,.048,milk,cloth);
       bit(0,1.926,-2.161,1.561,.85,.031,c,cloth);
       bit(.18,1.74,-2.139,1.202,.315,.015,id%2?0xe7aa73:0x628577,cloth);
       for(let k=0;k<5;k++)bit(.612+k*.087,1.076,-1.82,.079,.287+.036*cos(k),.176,rooms[(k+id)%6],cloth)
    }
    inlay(q,lamp,(H+2.21)*.5,-1.099,.029,H-2.21,graphite);
    hollow(q,lamp,2.057,-1.099,.216,.317,.121,c,cloth,detail,9,c);
    bulb(lamp,2.026,-1.099,.421,.128,.414,t,0xffe1ad,q.shell,1.12)
 });
 const span=w/4;
 for(let j=0;j<=4;j++){
    const x=span*(j-2);
    jamb(q,x,H,.08,.066);
    if(j<4)pane(x+span*.5,.093,.008,span-.052,H-.171,0x8fa6b6,80)
 }
 inlay(q,0,H-.37,.086,w,.052,graphite);
 // Stand the inner sliding track above the deck with a crisp metal drip.
 trim(0,.044,.052,w,.095,.162,graphite,49);
 trim(0,.095,.11,w-.028,.016,.023,0xb7a68a,79);
 trim(0,.095,-.005,w-.028,.014,.018,0x888786,79);
 for(let s of [-1,1]){
    for(let h of [.904,1.185])q.tiny.polygon([pt(s*.074,h-.012,0),pt(s*.074,h-.012,.152),pt(s*.074,h+.012,.152),pt(s*.074,h+.012,0)],graphite,49);
    bit(s*.074,1.046,.152,.033,.319,.031,ash,wood)
 }
}
function shelter(q,w,D,id){
 const {trim,pt,detail}=q;
 const x=(id%2?1:-1)*.125*(w+.345),L=(w+.345)*.375,z=D-.21;
 trim(x,3.147,.216,2*L+.23,.136,.259,graphite,49);
 for(let side of [-1,1]){
    const u=x+L*side;
    trim(u,2.704,.113,.068,.953,.148,graphite,49);
    detail.truss(pt(u,3.139,.16),pt(u,2.639,z),.044,.055,graphite,49);
    detail.truss(pt(u,2.278,.157),pt(u,2.891,z*.5+.08),.041,.044,graphite,49)
 }
 trim(x,2.63,z,L*2+.129,.069,.078,graphite,49);
 const colour=[0xb26140,0x567874,0x717d8a,0xb89968][id%4];
 const n=12,step=2*L/n;
 for(let j=0;j<n;j++){
    const u=x-L+j*step,top=(a,b)=>pt(a,3.175-.503*b,.18+b*(z-.18));
    const c=j%3===0?milk:colour;
    detail.polygon([top(u,0),top(u,1),top(u+step,1),top(u+step,0)],c,cloth);
    detail.polygon([top(u,1),top(u+step,1),pt(u+step,2.514,z),pt(u,2.514,z)],c,cloth);
 }
}
function throwRug(q,x,z,c){
 const {pt,tiny}=q;
 // The inner hem hangs shorter and both layers turn around the handrail.
 const strip=(i,v,h)=>pt(x+i*.112-.392,h-.032+.012*sin(i*2),z+v+.016*cos(i*3));
 const path=[[-.118,.826],[-.086,1.158],[-.048,1.193],[.063,1.193],[.095,1.16],[.149,.563]];
 for(let i=0;i<7;i++)for(let j=1;j<path.length;j++){
    const a=path[j-1],b=path[j];
    tiny.polygon([strip(i,...a),strip(i,...b),strip(i+1,...b),strip(i+1,...a)],i===1||i===5?milk:c,cloth)
 }
}
function rail(q,left,right){
 const {detail,pt,glass}=q;
 const front=chord(left,right),n=ceil(front.len/1.49);
 const at=(t,y)=>pt(...front.p(t*front.len,y));
 for(let j=0;j<n;j++){
    const a=j/n,b=(j+1)/n;
    glass.polygon([at(a,.126),at(b,.126),at(b,1.075),at(a,1.075)],0x496a69,13);
    const X=front.at(a*front.len);
    inlay(q,X[0],.58,X[1],.044,1.092,graphite);
    const t=(z,y)=>pt(X[0],y,X[1]+z);
    detail.polygon([t(-.021,.041),t(.021,.041),t(.021,1.126),t(-.021,1.126)],graphite,49)
 }
 const edge=(h,w)=>{
    const a=front.at(0,w),b=front.at(front.len,w);
    return [pt(a[0],h,a[1]),pt(b[0],h,b[1])]
 };
 const band=(u,t,v,T,c,k=49)=>detail.polygon([...edge(t,u),...edge(T,v).reverse()],c,k);
 for(let s of [-1,1]){
    band(.041*s,1.073,.041*s,1.132,graphite);
    band(.054*s,.001,.054*s,.133,graphite)
 }
 band(-.054,.133,.054,.133,graphite);
 band(-.042,1.135,.042,1.135,cedar,wood)
}
function terrace(q,w,id,cover,solids){
 const {trim,pt,detail,tiny,sub,F,Y}=q;
 const sign=id%2?1:-1,D=2.556+(id%3)*.172,u=w*.5,b=.307;
 const outline=[[-u,-.052],[u,-.052],[u,D-b],[u-b,D],[-u+b,D],[-u,D-b]];
 const rim=outline.map(([x,z])=>F.at(x,z));
 solid(q.shell,rim,Y-.269,Y-.059,pale,49,ash);
 const lip=outline.map(([x,z])=>F.at(x*.994,z-.014));
 solid(q.shell,lip,Y-.061,Y,0x5c574d,49,0xa97954);
 // Keep the flight footprint tight to each suspended platform. Street
 // collisions and road generation both ignore these upper-level solids.
 solids.push({id:'Formia · balcony '+id,P:rim,low:Y-.97,height:Y+(cover?3.27:2.25)});
 // Adjacent teak boards catch the living room lamp across the threshold.
 warm(q,-sign*.91,2.019,-1.099,schedules[id%8],()=>{
    const x=u-.037,step=(D-.343)/10;
    for(let i=0;i<10;i++){
       const z=step*i;
       tiny.polygon([pt(-x,.009,z),pt(-x,.009,z+step),pt(x,.009,z+step),pt(x,.009,z)],i%2?0xa47755:0x986947,wood)
    }
 })
 for(const s of [-1,1]){
    const x=s*(u-.332);
    trim(x,-.354,D*.416,.142,.189,D*.876,graphite,49);
    trim(x,-.548,.176,.169,.792,.108,graphite,49);
    detail.truss(pt(x,-.865,.23),pt(x,-.409,D*.638),.111,.121,graphite,49)
 }
 const path=[[-u+.088,.192],[-u+.088,D-b-.026],[-u+b+.026,D-.09],[u-b-.026,D-.09],[u-.088,D-b-.026],[u-.088,.192]];
 for(let i=1;i<path.length;i++)rail(q,path[i-1],path[i]);
 if(cover)shelter(q,w,D,id);
 const c=rooms[id%6],seat=sign*(u-1.011);
 if(id%5===3){
    hedge(q,seat,D-.487,1.26,id,false);
    vessel(q,-seat,.911,.337,id)
 }else{
    tea(sub(seat,1.009,-sign*.614),c,id);
    table(sub(seat-sign*.717,1.401+.159*cos(id*.733)),id);
    if(id%3===0)tea(sub(seat,.849+D*.424,-sign*2.351),milk,id+1);
    const x=-sign*(u-.508);
    if(id%3===1)hedge(sub(x,1.331,PI/2),0,0,1.619,id,false);
    else{
       vessel(q,x,.934,.354,id);
       vessel(q,x,1.854,.233,id+1)
    }
 }
 if(id%4===1)throwRug(q,-.303*sign,D-.089,c);
 if(id%4===2){
    const x=-sign*(u-.098);
    for(let j=0;j<8;j++)trim(x,1.074,.362+j*.179,.101,2.147,.089,ash,wood);
    for(let h of [.128,2.135])trim(x,h,.968,.133,.069,1.615,graphite,49)
 }
}

// A planted strip sits on the real south setbacks. The west setback is
// narrower than a mature tree's crown and is intentionally left open.
function grove(q,w,seed,solids){
 const {trim,sub,pt,F,Y}=q;
 const s=seed===1?-1:1,x=s*w*.249,z=3.31;
 hedge(q,x,z,5.126,seed,true);
 for(let j=0;j<2;j++){
    const R=rng(311+seed*313+j*357),u=x+(j-.5)*2.692;
    const stem=pt(u,.7,z),fork=pt(u+.095,1.781,z);
    q.detail.pin(stem,fork,.098,0x70533b,wood,7,.063);
    for(let k=0;k<6;k++){
       const a=k*2.41+R(),r=.683+R()*.313;
       const h=2.598+R()*.715,X=u+cos(a)*r,Z=z+sin(a)*r;
       q.detail.pin(fork,pt(X,h,Z),.048,0x655140,wood,5,.023);
       for(let l=0;l<4;l++){
          const b=l*2.381,v=R()*.644;
          const m=X+cos(b)*v,n=Z+sin(b)*v,t=h+(R()-.5)*.514;
          q.detail.stick(...pt(m,t,n),.486,.466,leaves[(k+l)%5],plant,5,.255);
          for(let j=0;j<3;j++)leaf(q,m,t+.102,n,j*2.129,.566,.179,.196+R()*.369,leaves[(k+l+j)%5],q.detail)
       }
    }
 }
 solids.push({id:'Formia · garden '+seed,low:Y,P:[[-w/2,z-2],[w/2,z-2],[w/2,z+2],[-w/2,z+2]].map(p=>F.at(...p)),height:Y+4.31});
 const bay=sub(-s*w*.24,z);
 hedge(bay,0,0,4.721,seed+5,true);
 bay.trim(0,.482,.849,3.018,.117,.569,ash,wood);
 for(const x of [-1.312,1.312])bay.trim(x,.226,.849,.157,.452,.467,graphite,49)
}

// Slab edges, transoms and opening heights share one storey datum. Face
// the local +Z axis out and divide the bay width only once per elevation.
// The two facades facing the pedestrian streets have the same 6 m bays up
// to the first setback. Only the three central panes of the southern facade
// turn into an entrance. This is a private lobby behind the building line.
function commonRoom(q,w,h,id,entrance){
 const {trim,box,pt,detail,pane,bulb,post,sub,type}=q;
 const dim=0x243d39,stone=0xafa392,cream=0xe2d9bd;
 const time=entrance?[0,24]:[[6,21.5],[10,22],[5.5,23],[6,20.5],[14,23.5]][id%5];
 const sign=id%2?1:-1,lamp=entrance?0:sign*1.083;
 const r=w*.5,d=3.336;
 warm(q,lamp,2.576,-1.609,time,()=>{
    box(0,.039,-d*.5,w,.088,d,0x805739,wood);
    box(0,h-.076,-d*.5,w,.154,d,ash,wood);
    box(0,h*.5,-d,w,h,.217,id%3===0?0x7d8771:0xcbbeaa,gypsum);
    for(const x of [-r,r])box(x,h*.5,-d*.5,.11,h,d,0x877b6c,gypsum);
    for(let i=-5;i<=5;i++)trim(i*.487,h-.141,-d*.51,.056,.223,d*.941,cedar,wood);
    // A pendant hangs over the desk, with a softer wash on the side wall.
    post(lamp,2.8,-1.609,h-2.826,.021,graphite,49,6);
    hollow(q,lamp,2.612,-1.609,.337,.472,.142,id%2?green:cedar,cloth,detail,12);
    bulb(lamp,2.563,-1.609,.539,.091,.526,time,0xffdfae,detail,.714);
    if(entrance){
       box(0,1.61,-d+.147,3.655,3.177,.203,dim,wood);
       for(let s of [-1,1]){
          trim(s*.703,1.401,-d+.293,1.394,2.796,.131,0x81715c,49);
          trim(s*.262,1.391,-d+.376,.048,2.697,.039,ash,wood);
          bulb(s*1.551,1.546,-d+.307,.047,2.213,.078,time,0xffe6b5,detail,.628);
          vessel(q,s*(r-.622),-1.603,.379,id+s)
       }
       trim(0,.092,-.751,2.326,.051,1.378,0x31554e,cloth)
    }else if(id%4===0){
       // A grid of letterboxes, set into the wood wall.
       trim(0,1.438,-d+.159,3.943,2.142,.257,0x564835,wood);
       for(let j=-3;j<=3;j++)for(let k=0;k<5;k++){
          const x=j*.543,y=.669+k*.39;
          trim(x,y,-d+.299,.522,.363,.064,k%2?0xb59c76:0xa18d69,wood);
          inlay(q,x,y+.061,-d+.338,.287,.023,graphite)
       }
       vessel(q,-1.873,-1.167,.532,id);
       box(.821,.64,-1.57,2.581,1.14,.661,0x425e5a,wood);
       trim(.827,1.246,-1.57,2.651,.111,.751,ash,wood);
       trim(1.342,1.384,-1.636,.478,.182,.433,0x907861,cloth);
       trim(1.342,1.482,-1.636,.098,.016,.438,cream,cloth)
    }else if(id%4===2){
       // Shared shelves and a table facing the street.
       for(let i=-1;i<=1;i++){
          const x=i*1.311;
          trim(x,1.49,-d+.259,1.286,2.819,.36,0x584139,wood);
          for(let j=0;j<5;j++){
             const y=.422+j*.436;
             trim(x,y,-d+.479,1.243,.079,.426,ash,wood);
             const books=5+(i+j+id)%5;
             for(let b=0;b<books;b++){
                const k=.259+.064*sin(2.315*j+b*4.137);
                inlay(q,x-.481+.126*b,y+.038+k/2,-d+.692,.115,k,rooms[(b+j+id)%6],cloth,q.tiny)
             }
          }
       }
       tea(sub(-1.024,-1.322,.829, .09),green,id);
       table(sub(-.157,-1.107,0,.09),id);
       vessel(q,1.91,-.712,.51,id)
    }else{
       const col=id%3===2?0xa26749:0x476a62;
       box(.133,.372,-2.517,3.847,.581,1.164,col,cloth);
       trim(.133,1.013,-2.874,3.855,.86,.471,col,cloth);
       for(let j=-1;j<=1;j++)trim(.135+j*1.239,.713,-2.361,1.21,.163,.88,0xb3a784,cloth);
       for(let j of [-1,1])trim(.133+j*1.523,.993,-2.574,.482,.537,.17,j===1?cream:rooms[id%6],cloth,j*.182);
       trim(.087,2.292,-d+.163,2.189,1.103,.081,ash,wood);
       trim(.087,2.291,-d+.222,2.116,1.04,.054,cream,wood);
       trim(.087,2.291,-d+.269,1.835,.819,.031,id%3===2?0x586f75:0x916453,cloth);
       trim(-.031,2.142,-d+.291,1.348,.173,.027,0xb9af8b,cloth);
       table(sub(sign*.811,-1.281,0,.09),id);
       vessel(q,-sign*2.145,-.977,.492,id)
    }
 });
 // Panel guides sit just behind the stone reveals. The glass is on the lot
 // line. Nothing below head height projects into the public walking path.
 for(let j=0;j<4;j++){
    const dx=(j-1.5)*w*.25;
    pane(dx,.106,.013,w*.25-.04,h-.244,0x95a6ae,80);
    if(j<3)jamb(q,(j-1)*w*.25,h,.098,.071)
 }
 trim(0,.113,.024,w,.204,.172,graphite,49);
 trim(0,h-.117,.018,w,.224,.199,ash,wood);
 inlay(q,0,2.947,.096,w,.111,graphite);
 if(entrance){
    for(let s of [-1,1]){
       trim(s*.124,1.331,.138,.047,.777,.046,ash,wood);
       trim(s*.229,.731,.105,.081,.078,.034,cream,49);
       for(let j=0;j<6;j++)trim(s*(r-.121-.137*j),1.571,.074,.078,2.807,.128,j%3?ash:cedar,wood);
       bulb(s*(r-.968),1.829,.078,.062,1.297,.07,time,0xffd59d,detail,.313)
    }
    trim(0,3.407,.062,w,.817,.219,dim,wood);
    type(0,3.245,.186,'FORMIA',.307,3.294,{space:32,color:cream,lit:true,hours:time});
    for(let side of [-1,1])q.light(side*1.695,2.814,.549,5.263,4.725,0xffd09b,time,true);
    trim(0,3.899,.055,w+.221,.152,.318,green,49);
    bulb(0,3.818,.158,3.527,.028,.068,time,0xffdfa3,detail,.544);
    trim(1.861,1.429,.142,.298,.559,.047,dim,49);
    bulb(1.861,1.491,.177,.162,.067,.011,time,0xa9dacd,detail,.46)
 }else q.light(lamp*.81,1.913,.136,2.437,3.657,0xffdbad,time)
}

export function formia(p,shell,detail,solids){
 p.streetLights??=[];
 const tiny=new Draw('Formia · textiles and books'),glass=new Draw('Formia · sliding doors and balustrades');
 let id=0;
 function ordinary(bay,inside,h,key){
    const rank=(key*83)%1024,draw=(a,b,t)=>{
       const at=(x,y)=>bay.pt(x,y,-.063);
       shell.polygon([at(a,-.013),at(b,-.013),at(b,h+.013),at(a,h+.013)],graphite,shop,1024*(1+t%6)+rank,[[.001,.001],[.999,.001],[.999,.999],[.001,.999]])
    };
    const side=(key%5-2)*.218;
    draw(-inside/2,side,key);draw(side,inside/2,key+2);
    jamb(bay,side,h,.144,.111);
    inlay(bay,0,h-.374,.069,inside,.061,graphite);
    inlay(bay,0,.167,.064,inside,.334,0x525957);
    if(key%5===1){
       for(let t=0;t<4;t++){
          const x=-inside/2+.187+t*.201;
          inlay(bay,x,h/2,.204,.069,h,ash,wood)
       }
    }
    if(key%11===1){
       const desk=bay.sub(side+.402,.061,0,.591);
       desk.trim(.284,-.021,0,1.376,.061,.336,ash,wood);
       for(let j=0;j<5;j++)inlay(desk,.22+.094*j,.117,.087,.081,.235+.012*j,rooms[(j+key)%6],cloth,desk.tiny);
       hollow(desk,-.14,0,0,.143,.071,.094,milk,porcelain,desk.tiny,6,green);
       for(let t=0;t<6;t++)leaf(desk,-.14,.136,0,t*2.369,.152,.056,.241*sin(t*.67)+.051,green,desk.detail)
    }
 }
 function plinth(P,low,H){
    const Y=low+.12,top=H-.55,front=4.27;
    const floors=3,rise=(top-Y-front)/floors;
    for(let [a,b,j]of sides(P)){
       const f=chord(b,a),w=f.len;
       const q=part({F:frame(...f.at(w/2),f.a),p,Y,shell,detail,tiny,glass,K:skins.city});
       if(j%2){
          shell.face(a,b,low,top+.1,pale,gypsum);
          for(let k=-2;k<=2;k++)inlay(q,k*.352,(top-Y)*.5,.035,.169,top-Y,cedar,wood);
          continue
       }
       const n=j===0||j===4?5:7,pitch=w/n;
       // Repeat the ash fins and graphite heads used above the step-back.
       for(let i=0;i<=n;i++){
          const x=i*pitch-w*.5;
          q.box(x,(top-low)*.5-.12,-.121,.373,top-low+.071,.451,i===0||i===n?pale:0xb7ab98,gypsum);
          q.trim(x,(top-low)*.5-.12,.104,.192,top-low,.068,i%2?ash:cedar,wood)
       }
       for(let k=0;k<n;k++){
          const x=(k+.5)*pitch-w*.5,inside=pitch-.269;
          const b=q.sub(x,0);
          if(j===4||j===6)commonRoom(b,inside,front-.188,j===4?[42,44,46,45,50][k]:48+k,j===4&&k===2);
          else ordinary(b,inside,front-.182,j*537+k);
          for(let storey=0;storey<floors;storey++){
             const y=front+rise*storey;
             const pane=b.sub(0,0,0,y);
             ordinary(pane,inside,rise-.348,711+storey*71+j*97+k*51)
          }
       }
       q.box(0,-.052,-.106,w,.216,.398,0x615c53,slate);
       q.box(0,front-.121,-.093,w,.257,.408,pale,gypsum);
       for(let l=1;l<=floors;l++){
          const y=front+rise*l;
          q.box(0,y-.181,-.059,w,.383,.418,pale,gypsum);
          inlay(q,0,y-.322,.154,w,.069,graphite)
       }
    }
 }
 function tier(P,low,Y,i){
    const n=[9,8,6][i],rise=(Y-.787-low)/n;
    shell.cap(P,low,graphite,49,0,true);
    solids.push({id:'Formia · parapet '+i,P,low:Y,height:Y+.576});
    if(i===2)solids.push({id:'Formia · plant room',P:expand(P,.563),low:Y,height:Y+1.447});
    for(const [a,b,j]of sides(P)){
       const f=chord(b,a),w=f.len;
       const F=frame(...f.at(w/2),f.a);
       const q=part({F,p,Y:low,shell,detail,tiny,glass,K:skins.city});
       const count=Math.max(1,round(w/6.811)),pitch=w/count;
       const flats=j===4?homes[i].south:j===6?homes[i].west:[];
       if(j===4&&i)grove(q,w,i,solids);
       if(j%2){
          shell.face(a,b,low,Y-.785,pale,gypsum);
          for(let k=0;k<4;k++)q.trim((k-1.5)*w*.167,(Y-.787-low)*.5,.072,.103,Y-.787-low,.154,k%2?ash:cedar,wood);
          continue
       }
       for(let k=0;k<=count;k++){
          const x=k*pitch-w/2;
          const edge=k===0||k===count;
          q.box(x,(Y-.787-low)*.5,-.103,.365,Y-.787-low,.668,edge?pale:0xa69e8c,gypsum);
          q.trim(x,(Y-.787-low)*.5,.254,.241,Y-.787-low,.072,edge?graphite:ash,edge?49:wood)
       }
       for(let l=0;l<n;l++){
          const y=l*rise,h=rise-.544;
          q.box(0,y+.036,-.039,w,.188,.512,graphite,49);
          q.box(0,y+rise-.207,-.146,w,.414,.707,pale,gypsum);
          inlay(q,0,y+rise-.381,.212,w,.081,graphite);
          for(let k=0;k<count;k++){
             const x=(k+.5)*pitch-w/2,inside=pitch-.288;
             const bay=q.sub(x,0,0,y+.13);
             if(flats.some(([r,c])=>r===l&&c===k)){
                const cover=!flats.some(([r,c])=>r===l+1&&c===k)&&id%3!==0;
                room(bay,inside,h,id);
                terrace(bay,inside-.345,id,cover,solids);id++;
                continue
             }
             ordinary(bay,inside,h,351+i*373+j*113+l*71+k*53);
          }
       }
    }
 }
 function finish(){
    p.add(tiny,{role:'formia-detail',cut:88,layer:false,cast:false});
    p.add(glass,{role:'formia-glass',cut:224,layer:false,panel:true,cast:false})
 }
 return {plinth,tier,finish}
}
