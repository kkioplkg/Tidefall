// Boat-shed boards are cut from the same hull stock as the four dry
// boats. The other two float on the water side of the sloping jetty.
import {frame,wood,bronze,slate,cloth,porcelain} from './mesh.js';
import {building,part,neighbour,brass,ink,paper} from './streetkit.js';
import {bench,pot} from './belongings.js';
import {session} from './parade.js';
import {visitor} from './visiting.js';
import {timber as K,launch as J,deckLevel} from './slipway.js';
import {floatBoats,names,racks} from './lake-boats.js';
const {abs,PI,hypot,sin,cos}=Math;
const reed=0x445545,slat=0xa9794e,hull=0x33554e,ivory=0xdfcfab,burnt=0x904835;
const iron=0x4a443e,aged=0x765135,dark=0x523a2c,roof=0x495752;
const tar=0x51372b;
const day=[0,24];
const rise=z=>3.368-.194*z;
function lineRail(q,x1,v1,h1,x2,v2,h2,solid=true){
 const len=hypot(x1-x2,v1-v2);
 const n=Math.ceil(len/2.173);
 const at=(u,h)=>[x1+(x2-x1)*u,h1+(h2-h1)*u+h,v1+(v2-v1)*u];
 for(let j=0;j<=n;j++){
    const [x,y,z]=at(j/n,-.083);
    q.post(x,y,z,1.141,.061,aged,wood,7,.056);
    q.post(x,y+.948,z,.123,.067,brass,bronze,8)
 }
 for(let h of [.219,.519,.811])q.line(at(0,h),at(1,h),.011,iron,49,4);
 q.line(at(0,1.059),at(1,1.059),.049,slat,wood,7);
 if(solid)q.stop((x1+x2)*.5,(v1+v2)*.5,len+.127,.128,'栈台扶手',Math.atan2(v1-v2,x2-x1))
}
function ramp(q){
 const center=J.u,half=J.half;
 const {trim:B,box,pt,shell,detail,stop}=q;
 const at=v=>deckLevel(v)-K.h;
 const plank=(a,b)=>shell.truss(pt(center,at(a)-.083,a),pt(center,at(b)-.083,b),2*half,.167,0x9b734d,wood);
 plank(2.582,17.009);plank(17,22.704);
 for(let j=0;j<105;j++){
    const v=2.683+j*.191;
    const h=at(v);
    B(center,h+.006,v,2*half+.024,.024,.029,0x684831,wood);
    if(j%5===1)for(let s of [-1,1])B(center+s*1.079,h+.012,v+.074,.027,.014,.041,iron,49)
 }
 for(let side of [-1,1]){
    const u=center+side*(half-.052);
    for(let v of [3,6,9,12,15.5,17.5,21.578]){
       const h=at(v);
       q.post(u,-4.197,v,4.517+h,.109,dark,wood,9,.103);
       q.post(u,h+.239,v,.104,.137,brass,bronze,8);
       if(v===17.5||v===21.578){
          q.bulb(u,h+.373,v,.134,.073,.134,day);
          q.light(u,h+.476,v,1.027,2.701,0xffc478,day,true)
       }
    }
    for(const [a,b] of [[2.512,17],[17,17.568],[21.69,22.649]]){
       lineRail(q,u,a,at(a),u,b,at(b));
       shell.truss(pt(u,at(a)-.251,a),pt(u,at(b)-.251,b),.239,.326,aged,wood)
    }
    stop(u,19.624,.143,4.474,'登艇边缘');
    B(u,at(19)+.047,19.611,.084,.107,4.034,brass,bronze);
    for(let v of [18.33,20.846]){
       B(u,at(v)+.115,v,.104,.184,.118,iron,49);
       B(u,at(v)+.216,v,.167,.063,.39,iron,49)
    }
 }
 lineRail(q,center-half,22.611,at(22),center+half,22.611,at(22));
 const head=q.sub(center,22.517,PI,at(22));
 head.trim(0,.816,0,2.176,.407,.128,hull,49);
 head.type(0,.744,.081,'MINNOW    /    01',.144,1.856,{color:ivory,metal:true});
 // Two short access spurs meet the existing bank at grade.
 for(let s of [-1,1]){
    const u=s*22.5;
    box(u,-.071,-6.042,2.807,.142,7.077,aged,wood);
    // The gravel spurs touch the existing circuit on the dry side.
    const end=s<0?-26.291:-23.567,length=-9.448-end;
    const y=.052-(K.h-3.24);
    box(u,y-.042,end+length/2,2.719,.084,length,0xc2ad88,24);
    for(let k of [-1,1])B(u+k*1.285,y,end+length/2,.091,.029,length,0xe4c994,slate);
    for(let i=0;i<37;i++)B(u,.009,-9.438+i*.189,2.803,.021,.176,i%3?slat:0xaf825c,wood);
    for(let k of [-1,1])lineRail(q,u+k*1.381,-9.311,0,u+k*1.381,-2.661,0);
    const sign=q.sub(u-1.123,-9.263,PI);
    sign.post(0,0,0,1.83,.061,hull,49,7);
    sign.trim(0,1.642,0,.953,.522,.071,hull,49);
    sign.type(0,1.602,.041,'BOATS',.116,.749,{color:ivory});
    sign.bulb(0,1.919,0,.764,.022,.108,day);
    sign.light(0,1.922,.091,1.539,3.761,0xffd39c,day,true)
 }
}
function roofLine(q){
 const {box,trim:B,bit,pt,shell}=q;
 const L=63;
 box(-1.5,-.149,.021,L+.112,.277,5.198,aged,wood);
 for(let i=0;i<28;i++)B(-1.5,-.019,-2.461+i*.1857,L+.063,.045,.177,[0xa47850,0x976642,0xbb9264,0xaa835a][i%4],wood);
 for(let j=0;j<21;j++){
    const x=j*3-31.5;
    const entry=abs(x)===22.5;
    if(!entry){
       q.box(x,.502,-2.28,3.013,.993,.174,aged,wood);
       for(let k=0;k<6;k++)B(x,k*.165+.077,-2.183,3.024,.139,.046,k%3?slat:aged,wood);
       B(x,1.013,-2.272,3.018,.076,.237,hull,wood);
       q.stop(x,-2.28,3.009,.201,'船木背墙')
    }
    const edge=j===0||j===20;
    const span=edge?3.738:3.072;
    const u=x+(j===0?-.311:j===20?.311:0);
    shell.truss(pt(u,rise(-2.801)+.081,-2.801),pt(u,rise(2.83)+.081,2.83),span,.166,roof,49);
    for(let k=-2;k<=2;k++){
       const X=x+k*.605;
       q.detail.truss(pt(X,rise(-2.792)+.167,-2.792),pt(X,rise(2.832)+.167,2.832),.046,.046,0x6c7361,49)
    }
    for(let z of [-2.715,-1.546,-.373,.687,1.616,2.776]){
       B(u,rise(z)-.061,z,span,.136,.106,aged,wood);
       if(z>2.7)box(u,rise(z)+.056,z,span,.229,.168,hull,49)
    }
    if(x!==J.u)lineRail(q,x-1.494,2.538,0,x+1.495,2.538,0);
    if(j%3===0||entry){
       const t=q.sub(x,-.123);
       t.post(0,2.501,0,.897,.019,brass,bronze,6);
       t.post(0,2.288,0,.24,.234,hull,49,10,.077);
       t.post(0,2.306,0,.024,.249,brass,bronze,10);
       t.bulb(0,2.274,0,.226,.04,.232,day,0xffc079,t.detail,.679);
       t.light(0,2.229,0,2.282,5.841,0xffc077,day,true)
    }
    // Brass builder's stamps keep the rhythm of the old shipyard.
    if(entry){
       const a=q.sub(x,-2.203,PI);
       a.trim(0,2.538,0,2.734,.476,.113,hull,49);
       a.type(0,2.431,.076,x<0?'BOAT   HOUSE':'LAKE   WALK',.209,2.341,{color:paper})
    }
 }
 for(let j=0;j<=21;j++){
    const x=-33+j*3;
    for(let z of [-2.187,2.16]){
       const top=rise(z)-.044;
       box(x,(top-3.07)/2,z,.159,top+3.07,.157,j%4===0?0x66412e:aged,wood);
       B(x,.131,z,.231,.262,.227,hull,49);
       for(let h of [.305,1.634,top-.347]){
          B(x,h,z,.187,.082,.193,brass,bronze);
          for(let side of [-1,1])bit(x+.013,h,z+side*.098,.036,.036,.031,iron,49)
       }
       for(let s of [-1,1])if(j||s===1)if(j<21||s===-1)
          q.detail.truss(pt(x,top-.634,z),pt(x+.684*s,top-.067,z),.105,.127,aged,wood);
       q.stop(x,z,.194,.187,'船木柱')
    }
    shell.truss(pt(x,rise(-2.8)-.138,-2.8),pt(x,rise(2.831)-.138,2.831),.147,.201,slat,wood)
 }
 for(let x of [-33.07,30.053])lineRail(q,x,-2.432,0,x,2.523,0)
}

// Four life jackets rest on real hooks. Each one has two lapels,
// webbing, a collar and a paper laundry mark.
function coat(b,j){
 const c=[0xc15935,0xcd7c32,0xe1a63b,0xa64329][j];
 b.trim(0,1.593,0,.056,.049,.162,brass,bronze);
 b.line([-.167,1.439,.066],[0,1.57,.013],.017,slat,wood,5);
 b.line([.167,1.439,.066],[0,1.57,.013],.017,slat,wood,5);
 b.trim(0,1.207,.091,.393,.497,.089,c,cloth);
 for(let s of [-1,1]){
    b.trim(.114*s,1.219,.157,.182,.534,.087,c,cloth);
    b.trim(.117*s,1.449,.128,.105,.168,.119,c,cloth);
    b.bit(.111*s,1.403,.203,.097,.059,.022,paper,cloth);
    b.trim(0,s*.072+1.098,.208,.412,.04,.041,iron,cloth);
    b.bit(0,s*.072+1.098,.236,.081,.043,.023,brass,bronze)
 }
 b.trim(0,1.494,.097,.239,.038,.107,c,cloth)
}
function ledger(b){
 const {bit:B,tiny}=b;
 // A linen ledger is open across the seam, with six crossed-out loans.
 B(0,0,0,.559,.048,.341,0x334f49,cloth);
 for(let s of [-1,1]){
    B(s*.137,.036,0,.253,.046,.319,paper,porcelain);
    for(let k=0;k<9;k++){
       const z=-.121+k*.031;
       B(s*.137,.061,z,.22,.002,.003,0xab946f,wood);
       if(k<6&&s<0||k<4&&s>0){
          const w=.094+.044*sin(k*1.233+s);
          B(s*.137+.055-w*.5,.064,z-.008,w,.004,.004,ink,wood,.052*sin(k));
          B(s*.137+.083,.065,z-.012,.037,.003,.005,ink,wood,-.286)
       }
    }
 }
 B(-.026,.063,.077,.009,.005,.207,burnt,cloth);
 b.line([.324,.017,.121],[.4,.02,-.098],.009,ink,49,6,.009,tiny);
 B(.392,.021,-.066,.024,.02,.022,brass,bronze);
 // Some warm brass checks are on the counter, others in a glazed pot.
 b.post(-.639,-.027,0,.173,.116,hull,porcelain,15,.107);
 b.post(-.639,.131,0,.027,.121,brass,bronze,15);
 b.post(-.639,.161,0,.006,.094,tar,wood,14);
 for(let j=0;j<21;j++){
    const k=j<14,x=k?-.639+.059*sin(j*2.67):-.424+.073*cos(j*4.826);
    const z=k?.062*cos(j*2.67):-.071+.092*sin(j*.681);
    const h=k?.159+j*.002:-.023+(j-14)*.002;
    b.post(x,h,z,.011,.028,j%3?brass:0xf0c678,bronze,9,.028,tiny);
    b.post(x,h+.011,z,.002,.009,iron,49,6,.009,tiny)
 }
}
function hut(q){
 const h=q.sub(-31.5,0),x=-31.5;
 const {box,trim:B}=h;
 // Front and side light, half wall to the lake, full return to land.
 for(let s of [-1,1]){
    box(0,.577,s*1.992,3.013,1.152,.134,slat,wood);
    B(0,1.175,s*1.992,3.067,.09,.237,hull,wood);
    box(0,2.717,s*1.992,3.013,.271,.139,aged,wood);
    if(s>0)h.pane(0,1.211,1.979,2.919,1.491);
    else box(0,1.937,-1.984,3.011,1.479,.164,aged,wood);
    for(let j=-3;j<=3;j++){
       B(j*.483,1.906,s*1.996,.059,1.577,.148,hull,wood);
       for(let k=0;k<7;k++)B(j*.483,.094+k*.152,s*1.907,.475,.138,.058,k%2?slat:aged,wood)
    }
    h.stop(0,s*1.992,3,.154,'借艇屋窗台')
 }
 box(-1.429,1.431,0,.151,2.872,3.976,hull,wood);
 h.stop(-1.413,0,.163,3.976,'桨架');
 for(let j=0;j<5;j++){
    const f=h.sub(-1.317,-1.424+j*.522,PI/2);
    f.post(0,.441,.048,1.747,.028,slat,wood,7);
    f.trim(0,.427,.054,.153,.648,.061,ivory,wood);
    f.trim(0,.267,.057,.159,.082,.077,j%2?hull:burnt,wood);
    f.trim(0,2.224,.04,.147,.059,.062,slat,wood);
    f.trim(0,1.436,.074,.127,.036,.035,brass,bronze)
 }
 B(-1.265,1.406,0,.122,.094,3.678,slat,wood);
 for(let j=0;j<4;j++)coat(h.sub(-.752+j*.525,-1.899),j);
 h.box(.137,.438,-1.135,2.249,.876,.754,aged,wood);
 h.trim(.137,.903,-1.132,2.347,.076,.844,slat,wood);
 for(let j=-6;j<=6;j++)B(.137+j*.164,.462,-.742,.126,.699,.061,hull,wood);
 h.stop(.137,-1.113,2.292,.814,'借艇登记桌');
 ledger(h.sub(.276,-1.032,-.157,.965));
 pot(h,.951,.946,-1.337,.097,ivory,true);
 const plaque=h.sub(.365,-1.873);
 plaque.trim(0,2.093,0,1.879,.636,.117,hull,wood);
 plaque.type(0,2.144,.076,'HELP  YOURSELF',.157,1.725,{color:paper});
 plaque.type(0,1.924,.076,'06.00  /  19.45',.122,1.524,{color:0xf9ce83});
 h.trim(.414,2.476,-1.672,1.282,.112,.227,brass,bronze);
 for(let k of [-.49,.49])h.trim(.414+k,2.486,-1.813,.029,.041,.272,iron,49);
 h.bulb(.414,2.398,-1.68,1.06,.024,.059,day,0xffdda3);
 h.light(.414,2.331,-1.433,2.483,3.137,0xffdda4,day,true);
 const front=h.sub(1.572,-.018,PI/2);
 front.box(0,2.567,0,3.963,.237,.352,hull,wood);
 front.trim(0,2.55,.183,3.812,.647,.079,aged,wood);
 front.trim(0,2.55,.235,3.742,.558,.042,hull,49);
 front.type(0,2.421,.282,'MIRROR   /   BOATS',.239,3.367,{metal:true,color:ivory,space:16});
 for(let k of [-1,1]){
    h.box(1.423,1.256,k*1.889,.174,2.541,.165,hull,wood);
    h.stop(1.42,k*1.889,.184,.181,'借艇屋门框')
 }
 q.story(x+.45,-.667,'翻开船屋的登记簿',(kept,say)=>{
    kept.ledger=true;
    say(kept.rowed?'01　MINNOW　　已归还。有人在上一行留了句话，“近岸会听见桨声，到湖心就只剩风了。”':
       '06:00 起自取，19:45 收桨，雷雨停航。出门沿长廊走四十来米，右转下栈台。右手边的绿艇是 01 号 MINNOW。',6890)
 },1.995).zone='boatshed'
}

// Small traces of the people who built these boats remain in the shed.
function longBench(q){
 for(const x of [-26.827,-10.226,-6.37,2.37,6.71,19.661,25.94]){
    const full=x===2.37;
    const a=q.sub(x,-1.621);
    bench(a,{length:2.576,c:x>4?slat:aged,sit:full?'':'坐到船木长廊下'});
    if(!full)q.p.sitting.at(-1).zone='boatshed';
    if(x===-6.37){
       // A straw hat left on the slats.
       a.post(.779,.446,.013,.029,.211,0xd7af69,cloth,16);
       a.post(.779,.474,.013,.116,.127,0xcc9b5a,cloth,16,.097);
       a.post(.779,.484,.013,.043,.128,burnt,cloth,16,.122);
       for(let k=0;k<4;k++)a.post(.779,.548+k*.009,.013,.004,.117-.004*k,ivory,cloth,16);
       const b=a.sub(-.758,.036,.275,.472);
       for(let s of [-1,1]){
          b.detail.truss(b.pt(0,.103,0),b.pt(s*.152,.013,0),.238,.029,paper,porcelain);
          b.detail.truss(b.pt(0,.123,0),b.pt(s*.163,.028,0),.247,.013,burnt,cloth)
       }
       b.line([0,.119,-.119],[0,.119,.119],.014,brass,bronze,6);
       a.story(-.786,.073,'看看扣在长凳上的书',(kept,say)=>{
          say('《两桨之间》。一张晒褪了色的船票夹在书里，露出一行铅笔字，“等风小一点就去接你。”',5700)
       },1.733).zone='boatshed'
    }else if(x!==2.37&&x!==19.661){
       const b=a.sub(-1.562,.004);
       b.post(0,0,0,.437,.146,hull,wood,9,.176);
       b.post(0,.446,0,.054,.249,slat,wood,9);
       if(x>5)pot(b,0,.477,0,.103,hull,x<24);
       else{
          b.post(0,.491,0,.102,.061,ivory,porcelain,10,.071);
          b.post(0,.594,0,.009,.059,dark,wood,9)
       }
       b.stop(0,0,.393,.39,'木墩')
    }
 }
 for(const [i,name] of names.entries()){
    const a=q.sub([-25.412,-9.666,-4.87,4.061,8.411,25.871][i],-2.159);
    a.trim(0,.769,0,1.136,.284,.064,brass,bronze);
    a.trim(0,.769,.034,1.086,.227,.049,hull,wood);
    a.type(0,.704,.076,'0'+(i+1)+'   /   '+name,.114,.988,{color:ivory,metal:true})
 }
 const b=q.sub(-2.308,-1.76);
 b.trim(0,.33,0,1.677,.659,.749,aged,wood);
 b.trim(0,.691,0,1.71,.074,.795,hull,wood);
 b.stop(0,0,1.741,.821,'船工的工具箱');
 for(let s of [-1,1])b.trim(s*.547,.344,.393,.061,.631,.054,brass,bronze);
 b.trim(0,.544,.42,.152,.17,.064,iron,49);
 b.story(0,.482,'看看船工留下的铜牌',(kept,say)=>{
    say('艇名由第一位借它出湖的人起。木板换了好几回，铜牌还一直钉在老地方。',4920)
 },1.841).zone='boatshed'
}
function shelter(q){
 const g=q.p;
 const daily=t=>t.m>=407&&t.m<1183;
 const wet=t=>daily(t)&&t.rain>.063;
 const group=[];
 const member=(x,z,a,who,present)=>{
    const person=neighbour(q,x,z,a,who,{present,offset:8.12+x*.69,range:18,shelter:true,focus:.15,fill:.966});
    person.horizon=237;
    group.push(present)
 };
 // Two neighbours came for the lake, bringing cups for the hinged shelf.
 const shelf=q.sub(2.374,-1.004);
 shelf.trim(0,.741,0,2.165,.041,.322,slat,wood);
 for(let s of [-1,1]){
    shelf.trim(s*.927,.372,0,.049,.748,.068,hull,49);
    shelf.line([s*.923,.419,0],[s*.586,.74,0],.018,brass,bronze,5);
    const a=q.sub(2.366+.406*s,-1.611,-.239*s);
    session(g,visitor(g,s<0?8:9),a.F,{y:K.h+.014,present:daily,offset:s<0?.71:12.382,light:.179})
 }
 shelf.stop(0,0,2.171,.328,'长凳茶架');
 member(-25.631,1.564,-.347,'reader',daily);
 member(-5.812,1.719,.371,'elder',wet);
 member(-4.835,1.467,-1.253,'neighbour',wet);
 member(9.77,-1.058,2.368,'reader',wet);
 g.shedVisitors=t=>2*Number(daily(t))+group.filter(fn=>fn(t)).length
}
export function lakeHouse(p){
 const set=building(p,frame(K.x,K.z,K.a),'skiff','old',K.h),q=part(set);
 roofLine(q);ramp(q);hut(q);racks(q);longBench(q);shelter(q);
 set.finish(447);
 floatBoats(p)
}
