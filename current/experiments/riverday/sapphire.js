// The Linn institute shares its lower two floors with the avenue.
// +u points toward the public approach, +v is out into the pavement.
import {bronze,wood,slate,cloth,porcelain,street,frame,edgeLoop,expand,linear} from './mesh.js';
import {building,part,ink,paper,brass,oak,neighbour,passer} from './streetkit.js';
import {frontage,doorway,blade,canopy,vitrine} from './frontage.js';
import {cafeInterior,upperRoom,cafeTable,counter,chair,sofa,table} from './furnish.js';
import {fitting,bench,treeGrate,streetLamp,desk,pot,lamp,books,trough,bicycle} from './belongings.js';
import {session} from './parade.js';
import {makeGuest} from '../../migration/People/CafeGuest.mjs';
const {PI,sin,cos}=Math;
const indigo=0x27445a,sand=0xd5bfa0,pale=0xe1d0b5,teak=0x835634,sea=0x2c5954,bronzeDark=0x70543a;
const office=[7,21.5],late=[6.5,23],florist=[8,20.5];

function lobby(q){
 const {trim:B,box,stop,type,pane,post,bulb,light}=q;
 box(0,.008,-1.893,8.24,.094,8.526,0xc9baa1,street);
 box(0,2.276,-6.274,8.346,4.607,.213,0x836449,wood);
 for(let s of [-1,1]){
    box(s*4.073,2.277,-3.123,.126,4.555,6.27,sand,slate);
    stop(s*4.073,-3.117,.154,6.272,'门厅侧墙');
    // Separate lift leaves recessed in a deep frame, with a call lamp.
    const x=s*1.571;
    B(x,1.423,-6.126,2.327,2.836,.173,0x2d3533,49);
    for(let j of [-1,1]){
       B(x+j*.453,1.249,-6.004,.889,2.472,.081,0xb4a186,49);
       B(x+j*1.039,1.389,-5.996,.167,2.772,.22,brass,bronze)
    }
    bulb(x,2.655,-6.026,.226,.067,.094,late);
    B(x-1.27*s,1.128,-5.961,.119,.34,.078,brass,bronze);
    for(let i=0;i<4;i++)post(3.59*s,0,-3.963-i*.425,4.53,.066,bronzeDark,49,10);
    B(s*3.269,1.547,-.61,1.329,3.069,.128,indigo,49);
    for(let i=0;i<7;i++)B(s*3.269+(i-3)*.157,1.573,-.532,.035,2.936,.044,brass,bronze);
    stop(s*3.349,-.614,1.497,.27,'青铜屏');
    pane(s*1.794,.154,-.873,1.686,2.91);
    for(let k of [.107,1.218,2.956])B(s*1.794,k,-.88,1.69,.048,.079,brass,bronze);
    stop(s*1.824,-.877,1.777,.141,'侧窗');
    for(let i=0;i<6;i++)B(s*(3.879+.051*i),2.272,.226,.053,4.531,.457-.023*i,bronzeDark,49);
    stop(s*4.031,.118,.385,.662,'门廊立柱')
 }
 // Sliding leaves are held to the sides during visiting hours.
 doorway(q.sub(0,-.879),{open:true,double:true,w:1.789,h:2.39,c:0x715b42,hours:late});
 pane(0,2.475,-.887,1.81,.617);
 B(0,3.25,-.812,5.59,.482,.245,indigo,49);
 type(0,3.136,-.679,'LINN   RESEARCH',.223,4.157,{space:18,hours:office});
 B(0,3.901,-.825,5.53,.825,.281,0xb59266,bronze);
 for(let j=-15;j<=15;j++)B(j*.175,3.901,-.659,.036,.786,.091,0x79532e,49);
 counter(q.sub(-2.701,-3.37),2.311);
 B(-2.68,1.379,-3.581,.545,.354,.069,ink,49);
 B(-2.68,1.207,-3.583,.076,.243,.071,ink,49);
 lamp(q,-3.343,1.082,-3.317,office);
 sofa(q.sub(3.374,-3.307,-PI/2),2.419,sea);
 table(q.sub(2.373,-3.424,PI/2),1.234,.511,.486,teak);
 desk(q.sub(2.382,-3.668,.147,.492),'news');
 desk(q.sub(2.327,-3.128,.2,.49),'flowers');
 const panel=q.sub(2.419,-1.457,-.329);
 panel.trim(0,1.119,0,.991,2.189,.13,indigo,49);
 for(const [j,t] of ['LINN','02  LIBRARY','12  CLIMATE','18  ATLAS','31  GARDEN'].entries())
    panel.type(0,1.814-j*.261,.081,t,j?.071:.131,.816,{hours:late,depth:.001});
 panel.stop(0,0,1,.192,'楼层牌');
 box(0,4.586,-1.908,8.648,.184,8.98,teak,wood);
 box(0,4.924,1.021,8.788,.558,3.066,indigo,49);
 box(0,5.234,1.041,8.946,.086,3.228,brass,bronze);
 box(0,4.612,1.018,8.842,.081,3.169,brass,bronze);
 type(0,4.757,2.579,'SAPPHIRE',.325,4.718,{space:35,hours:late});
 // Slats stop at real openings for the recessed lights.
 for(let i=-22;i<=22;i++)B(i*.187,4.491,.243,.079,.086,4.336,0xb18150,wood);
 for(let u of [-2.831,0,2.831])for(let v of [1.686,-1.891,-4.863]){
    post(u,4.417,v,.062,.134,ink,49,12);
    bulb(u,4.411,v,.179,.031,.175,late)
 }
 light(.19,3.527,1.639,3.668,6.283,0xffd692,late);
 light(-1.189,2.684,-4.299,3.981,5.187,0xffdcaa,office);
 light(2.391,2.584,-2.931,2.169,4.038,0xffd984,late);
 q.story(-1.861,-2.485,'看看研究所今晚的开放安排',(k,say)=>
    say('二楼阅览室开到十点。今晚可以借一支小望远镜，去西岸看行星边上的那颗小卫星。',5700),1.424)
}
function weatherLab(q,bay,w){
 const {box,trim:B,post,line,bulb,type,light}=q;
 box(0,1.789,-2.728,w,3.617,.162,0x275061,49);
 for(let k of [-1,1])box(k*(w/2-.048),1.711,-1.344,.095,3.413,2.691,0x886d51,wood);
 box(0,.521,-1.171,w-.314,1.049,1.483,0xa69272,slate);
 B(0,1.062,-1.171,w-.278,.096,1.524,pale,porcelain);
 // A cutaway tide gauge and an anemometer under test.
 for(let i=0;i<11;i++){
    const x=(i-5)*.207-.433,y=.41+.26*cos(i*.542);
    post(x,1.097,-.857,y,.064,i%2?0x4d858b:brass,bronze,12);
    bulb(x,1.099+y,-.858,.109,.041,.109,bay.hours)
 }
 post(1.064,1.092,-1.21,1.011,.041,brass,bronze);
 for(let i=0;i<3;i++){
    const a=i*PI*2/3,x=1.064+.421*cos(a),v=-1.21+.421*sin(a);
    line([1.064,2.091,-1.21],[x,2.091,v],.022,paper,49);
    post(x,2.03,v,.13,.094,0xb46336,49,9,.149)
 }
 type(0,2.129,-2.618,'ESTUARY  07',.235,2.681,{hours:bay.hours});
 light(0,2.482,-.845,4.16,4.66,0xffe2b7,bay.hours)
}
function wing(q,side){
 const w=5.96,x=side*15.796,A=q.sub(x,0),{box,trim:B}=A;
 box(0,.334,-.043,w,.733,.426,sand,slate);
 box(0,3.938,-.067,w,1.736,.516,sand,slate);
 box(0,1.961,-2.626,w,3.921,.152,sea,49);
 for(let s of [-1,1]){
    box(s*2.713,2.224,-1.148,.604,4.486,2.744,pale,slate);
    B(s*2.719,2.228,.229,.164,4.596,.182,brass,bronze)
 }
 for(let i=-1;i<=1;i++){
    A.pane(i*1.588,.682,.048,1.563,2.451);
    B(i*1.588-.784,1.924,.084,.053,2.473,.098,ink,49)
 }
 A.stop(0,0,5.842,.321,'街角橱窗');
 B(0,.699,.226,5.258,.103,.383,brass,bronze);
 if(side>0){
    for(let i=0;i<3;i++){
       const x=i*1.294-1.257;
       chair(A.sub(x,-1.58,.262),i%2?sea:0xaf603a);
       desk(A.sub(x,-.666,-.2,.954),i===1?'pot':'cup');
    }
    B(0,.897,-.717,4.885,.108,.769,oak,wood);
    for(let j of [-1,1])lamp(A,1.804*j,.954,-.667,late);
    A.type(0,3.492,.229,'MORROW',.303,3.626,{space:35,hours:late,color:0xffe6cd});
    A.type(0,2.298,-2.513,'OPEN  EARLY',.168,3.611,{hours:late});
    for(let j of [-1,1]){
       const x=j*1.613;
       A.trim(x,1.981,-2.482,1.138,1.781,.061,0xbe9164,wood);
       A.trim(x,1.981,-2.431,1.004,1.621,.043,0xead2a8,cloth);
       A.trim(x,1.918,-2.397,.882,1.322,.04,j>0?0xbb6b44:0x587174,cloth);
       for(let i=0;i<6;i++)A.trim(x-.316+.12*i,1.752,-2.364,.043,.47+i*.124,.052,paper,cloth);
    }
    A.trim(0,1.119,-2.168,4.872,.084,.471,oak,wood);
    for(let i=-3;i<=3;i++)A.post(i*.311,1.171,-2.203,.318,.083,i%2?0xcd9f5f:0xce714e,porcelain,10,.058);
    canopy(A,5.937,'fabric',0x93462b,late,1.873);
    for(const u of [-1.932,0,1.932]){
       A.post(u,2.339,1.446,.237,.144,0x69482b,49,10,.076);
       A.bulb(u,2.319,1.446,.178,.046,.184,late,0xffd68b);
       A.light(u,2.241,1.473,2.472,4.187,0xffb45e,late);
    }
    blade(A.sub(2.718,.307),'M',sea,late,3.046);
 }else{
    books(A,0,.749,-1.991,4.467,5,5);
    for(let s of [-1,1])pot(A,s*1.39,.743,-.847,.336,0xa65a3f);
    A.type(0,3.488,.227,'FIELD  NOTES',.246,3.648,{hours:office})
 }
 A.light(0,2.245,-.927,3.362,4.238,0xffc67d,side===1?late:office);
 for(let i of [-1,1])A.light(1.569*i,2.391,.344,1.914,3.362,0xffbf78,side===1?late:office)
}

// Copper fins and stone returns carry the frontage around the bevel. The
// far side keeps its service access and a row of high mechanical louvers.
function base(q,o,P){
 const {shell:g,detail:d,Y,box,trim:B}=q;
 const H=o.h-.043;
 for(let i=0;i<6;i++){
    const a=P[i],b=P[i+1],w=Math.hypot(a[0]-b[0],a[1]-b[1]);
    g.face(a,b,Y-.173,Y+H,sand,i%4===2?4:45,i*.293+14);
    for(let h of [.32,4.644,H-.319])
       g.beam(a,b,Y+h,h===.32?.733:.451,.53,h===.32?0xa79c85:pale,slate);
    const n=Math.max(1,Math.round(w/4.17));
    for(let j=0;j<n;j++){
       let r=j/n;
       const x=a[0]*(1-r)+b[0]*r,z=a[1]*(1-r)+b[1]*r;
       g.stick(x,Y,z,H,.167,bronzeDark,49,8,.148);
       d.stick(x,Y,z,.771,.214,brass,bronze,8)
    }
 }
 edgeLoop(g,expand(P,1.019),Y+H-.152,.465,.942,0xa18157,49);
 edgeLoop(g,expand(P,1.028),Y+H-.487,.104,.711,0x5a503c,49);
 box(0,9.009,-.209,o.span*2,.891,.892,sand,slate);
 box(0,4.923,-.108,o.span*2,.862,.574,pale,slate);
 box(0,5.459,-.09,o.span*2,.34,.647,0xaf956e,49);
 box(0,7.141,-.121,8.858,3.628,.238,indigo,49);
 for(let j=-14;j<=14;j++){
    const u=j*.286;
    B(u,7.139,.064,.056,3.509,.274,brass,bronze);
 }
 for(let side of [-1,1]){
    for(let edge of [4.16,12.799,18.783]){
       const u=side*edge;
       box(u,4.638,.049,.519,9.296,.576,pale,slate);
       B(u,4.701,.346,.069,9.387,.124,brass,bronze)
    }
    upperRoom(q.sub(8.476*side,-.15,0,5.412),8.191,side<0,side<0?[7,19]:[9,22],3.371);
    const A=q.sub(15.845*side,-.132,0,5.397);
    A.box(0,1.728,-.19,5.948,3.628,.227,0x615954,1);
    for(let i=-10;i<=10;i++)A.trim(i*.269,1.742,.104,.069,3.553,.476,0xa78155,49,.378*side);
    A.trim(0,1.717,-.064,5.651,.085,.141,0x93724b,49);
    // At the end of the avenue the facade is seen at a grazing angle.
    const corner=q.sub((o.span+1.079)*side,-1.084,side*PI*.25);
    corner.box(0,2.38,.098,3.089,4.757,.289,pale,slate);
    for(let i=-5;i<=5;i++)corner.trim(i*.257,2.577,.211,.09,4.016,.17,bronzeDark,49);
    if(side===1){
       corner.trim(0,2.283,.343,2.367,2.629,.114,sea,49);
       for(let s of [-1,1]){
          corner.trim(0,2.283+s*1.241,.411,2.217,.019,.024,brass,bronze);
          corner.trim(s*1.117,2.283,.411,.019,2.501,.024,brass,bronze)
       }
       corner.trim(0,3.819,.412,2.628,.114,.821,0x75452b,49);
       corner.bulb(0,3.732,.629,1.976,.067,.064,late);
       corner.type(0,2.278,.425,'M',.78,1.721,{font:'brush',hours:late});
       corner.type(0,1.817,.425,'MORROW',.215,1.966,{hours:late});
       corner.type(0,1.522,.425,'COFFEE',.126,1.212,{hours:late});
       for(let i of [-1,1])corner.light(.777*i,3.659,.714,2.411,3.088,0xffca7a,late)
    }
 }
 const back=q.sub(0,-o.w*1.121,PI);
 back.box(0,1.559,.124,4.643,3.188,.362,0x46433a,49);
 for(let i=0;i<22;i++)back.trim(0,i*.134+.124,.344,4.257,.077,.109,0x7d7566,49);
 back.type(0,3.438,.334,'DELIVERIES',.227,3.27,{metal:true});
 for(let j of [-1,1]){
    const a=back.sub(7.762*j,.206);
    for(let i=0;i<12;i++)a.trim(0,2.031+.106*i,.014,5.484,.062,.149,0x544739,49)
 }
}
function avenue(q){
 const {p,F}=q;
 for(const [u,v,m] of [[-12.9,5.742,.844],[14.17,5.434,.711]]){
    const a=q.sub(u,v);
    treeGrate(a);
    p.elm.add(a.F.x,a.F.z,m,1,q.Y+.049,1.064,.868);
    p.gardens.take(a.F.x,a.F.z,2.494);
 }
 const benchSite=q.sub(-10.914,5.62,PI);
 bench(benchSite,{occupied:true,sit:'在花店对面的树荫下坐一会儿'});
 session(p,makeGuest,benchSite.sub(-.424,0).F,{y:q.Y-.014,cut:41,light:.134,offset:1.643,present:t=>t.m>536&&t.m<1103&&t.rain<.11});
 fitting(q.sub(-7.56,5.714),'rack');
 bicycle(q.sub(-7.873,5.582,PI/2),0x506f61);
 streetLamp(q.sub(8.74,5.671,PI),4.433);
 fitting(q.sub(12.945,1.192,.3),'stand','PIES');
 cafeTable(q.sub(15.98,1.918,PI/2),{guest:false,c:0xa15636,sit:true});
 cafeTable(q.sub(18.263,1.953,PI/2),{guest:true,n:2,c:sea,sit:true,hours:[7,21]});
 trough(q.sub(19.786,.595,PI*.243),1.568,0x725548);
 pot(q,-3.713,.016,.765,.325,0x856139,false);
 q.stop(-3.713,.765,.598,.574,'花盆');
 const locals=[
    [-6.83,.986,2.853,'reader',office],[-7.671,1.319,2.346,'elder',office],
    [-2.727,-4.211,.092,'reader',office,true],[1.683,-2.312,-.977,'neighbour',office,true],
    [5.353,1.198,2.388,'neighbour',florist],[6.44,1.033,-1.193,'reader',florist],
    [10.667,1.714,.842,'elder',late],[11.432,2.303,-2.163,'neighbour',late],
    [16.056,4.793,-1.731,'reader',[11,17]]
 ];
 for(let [i,[x,z,a,person,hours,shelter]] of locals.entries())
    neighbour(q,x,z,a,person,{hours,shelter,focus:.264,offset:i*1.571,range:13});
 passer(q,-17.188,17.61,3.481,'neighbour',11.583);
 passer(q,-23.127,21.591,7.114,'reader',17.142,.913);
 for(let [x,z,r] of [[17.5,1.79,3.37],[-7.67,5.762,2.3],[8.71,5.618,1.2]])p.gardens.take(...F.at(x,z),r)
}
export function sapphire(p,o,P){
 const set=building(p,o.F,'sapphire','city');
 const q=part(set);
 base(q,o,P);
 const closed={name:'FIELD  08',w:4.267,display:'closed',hours:[7,11],door:'right',color:0x474940};
 const research={name:'TIDE  LAB',w:4.267,room:weatherLab,color:indigo,cover:'glass',hours:office};
 const shop={name:'ORRIS',w:4.267,color:sea,display:'flowers',door:'left',hours:florist,blade:'O',
    items:[['planter',.568,.632]],cover:'glass',sillItems:a=>pot(a,.16,.531,.331,.13)};
 const cafe={name:'MORROW',w:4.267,color:0x753e2b,door:'right',room:cafeInterior,hours:late,
    cover:'fabric',shade:0x95452f,number:12};
 frontage(set,[-12.694,0],[-4.16,0],[closed,research]);
 frontage(set,[4.16,0],[12.694,0],[shop,cafe]);
 lobby(q);
 for(let s of [-1,1])wing(q,s);
 avenue(q);set.finish(1290)
}
