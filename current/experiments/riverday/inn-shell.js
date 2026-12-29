// A narrow switchback beside the old restaurant. Both landings have
// an outside window. The kitchen, tea room and guest room share a wall.
import {wood,bronze,cloth,lime,slate,gypsum} from './mesh.js';
import {brass,paper,ink} from './streetkit.js';
import {levels,flights,margin,lampBay,streetDoor} from './inn-plan.js';
const {PI,abs,round}=Math;
const shell=0xd4bd92,plaster=0xe7d8bd,woodwork=0x274942,oak=0x8d583a,dark=0x45352d,all=[0,24];

function stair(q,t){
 const up=q.sub(t.x,t.start,t.floor?0:PI,levels[t.floor]-levels[0]);
 const base=levels[t.floor],n=t.n,rise=levels[t.floor+1]-base;
 const run=abs(t.end-t.start),stride=run/n,r=rising=>rise*rising/n;
 const {box,trim:B,pt}=up;
 const pitch=(j,k)=>pt(j,r(k),k*stride);
 up.shell.truss(pt(0,-.15,0),pt(0,rise-.15,run),1.51,.283,dark,wood);
 for(let j=1;j<=n;j++){
    const h=r(j),z=(j-.5)*stride;
    box(0,h-.047,z,1.52,.094,stride+.022,oak,wood);
    box(0,h-r(.65),z-stride/2+.051,1.517,r(1.24),.089,dark,wood);
    B(0,h-.003,z-.011,1.047,.014,stride-.023,0x854537,cloth);
    B(0,h-.016,z-stride*.5,1.537,.031,.042,brass,bronze);
    for(let s of [-1,1])B(s*.457,h+.006,z,.034,.008,stride-.037,paper,cloth)
 }
 for(let s of [-1,1]){
    const x=s*.682;
    for(let j=0;j<=n;j++){
       const solid=j%6===0||j===n,h=r(j),z=j*stride;
       up.post(x,h-.131,z,1.128,solid?.041:.019,solid?oak:ink,solid?wood:49,6);
       if(solid)up.post(x,h+.966,z,.074,.062,brass,bronze,8,.053)
    }
    up.line([x,1,0],[x,rise+1,run],.047,oak,wood,9);
    up.line([x,.729,0],[x,rise+.729,run],.015,brass,bronze,6);
    up.detail.truss(pitch(s*.703,0),pitch(s*.703,n),.099,.242,woodwork,wood)
 }
 for(let j of [3,9,15,21]){
    if(j>n)continue;
    const y=r(j)+.314,z=j*stride;
    for(let s of [-1,1]){
       B(s*.678,y,z,.063,.249,.14,brass,bronze);
       up.bulb(s*.643,y,z,.026,.157,.103,all,0xffd993,up.detail,.594)
    }
    up.light(.32,y+.12,z,1.936,3.357,0xffce8a,all,true)
 }
}

function wall(q,u,v,w,h,c=plaster,rot=0){
 const f=q.sub(u,v,rot);
 f.box(0,h*.5,0,w,h,.133,c,gypsum);
 for(let s of [-1,1]){
    f.trim(0,.487,s*.073,w,.981,.045,woodwork,wood);
    f.trim(0,1.021,s*.085,w+.024,.084,.074,oak,wood);
    f.trim(0,.114,s*.092,w,.227,.068,dark,wood);
    f.trim(0,h-.131,s*.091,w,.177,.089,paper,lime);
    f.trim(0,1.076,s*.088,w,.031,.038,brass,bronze)
 }
}
function opening(q,start,end,h,label){
 const v=(start+end)/2,w=end-start,f=q.sub(margin,v,PI/2);
 f.box(0,(h+2.289)*.5,0,w,h-2.289,.16,plaster,gypsum);
 f.box(0,2.331,0,w+.143,.166,.27,woodwork,wood);
 for(let s of [-1,1]){
    f.box(s*(w*.5-.041),1.128,0,.093,2.258,.241,woodwork,wood);
    f.trim(s*(w*.5-.036),1.149,0,.106,2.221,.277,dark,wood);
    const a=f.sub(0,.152*s,s<0?PI:0);
    a.trim(0,2.578,.021,1.338,.318,.091,woodwork,wood);
    a.type(0,2.521,.088,label,.118,1.142,{metal:true,color:paper,space:11});
    a.trim(0,2.87,.136,.516,.112,.176,brass,bronze);
    a.bulb(0,2.799,.157,.426,.024,.083,all,0xffdb8e);
    a.light(0,2.627,.283,1.946,3.875,0xffd799,all,true)
 }
}

function floor(q,x,z,w,d,i){
 const oak=[0x996442,0xb17b53,0x915e3a,0xa16b49];
 q.box(x,-.126,z,w,.244,d,dark,wood);
 const n=round(w/.217);
 for(let j=0;j<n;j++){
    const u=x+((j+.5)/n-.5)*w;
    q.trim(u,-.018,z,w/n-.004,.036,d,oak[(j*7+i)%4],wood);
    for(let k=0;k<d/2.722;k++){
       const v=z-d*.5+(k+(.316*j)%1)*2.722;
       if(v<z+d*.5)q.bit(u,.0003,v,w/n,.003,.008,dark,wood)
    }
 }
}
function top(q,x,z,w,d,h){
 q.box(x,h+.081,z,w,.161,d,plaster,gypsum);
 for(let i=-1;i<=1;i++)q.trim(x+i*w*.324,h-.07,z,.113,.134,d,oak,wood)
}
export function interior(q){
 const a=q.sub(0,0,0,levels[1]-levels[0]),b=q.sub(0,0,0,levels[2]-levels[0]);
 floor(q,1.588,-5.287,9.907,10.517,0);
 floor(q,-4.934,-1.01,3.232,2.01,0);
 floor(a,1.588,-5.287,9.907,10.517,1);
 floor(a,-4.934,-9.722,3.232,1.691,1);
 floor(b,-1.695,-2.386,3.325,4.881,2);
 floor(b,-4.934,-1.228,3.23,2.523,2);
 const h0=3.532,h1=3.192,h2=3.099;
 top(q,1.602,-5.328,9.904,10.586,h0);
 top(a,1.602,-5.328,9.904,10.586,h1);
 top(b,-3.352,-5.328,6.519,10.586,h2);
 wall(q,6.438,-5.279,10.528,h0,shell,PI/2);
 wall(q,1.603,-10.552,9.942,h0);
 wall(q,margin,-6.244,8.598,4.132,shell,PI/2);
 opening(q,-1.93,-.252,h0,'AURORA   /   II');
 wall(a,6.438,-5.279,10.526,h1,shell,PI/2);
 wall(a,1.603,-10.533,9.947,h1);
 wall(a,-4.892,-10.539,3.235,h1);
 wall(a,margin,-4.447,8.635,3.647,shell,PI/2);
 opening(a,-10.427,-8.787,h1,'TEA   ROOM');
 wall(b,margin,-6.435,8.2,h2,shell,PI/2);
 opening(b,-2.334,-.386,h2,'ROOM   03');
 wall(b,-1.675,-4.798,3.284,h2,0xc4beb3);
 wall(b,-.073,-2.482,4.623,h2,plaster,PI/2);
 for(let t of flights)stair(q,t);
 const rail=b.sub(-5.767,-2.461);
 rail.trim(0,.99,0,1.588,.082,.074,oak,wood);
 for(let j=-5;j<=5;j++)rail.post(j*.141,.007,0,.968,.018,ink,49,6);
 // Open double doors keep the pavement axis unobstructed.
 const f=q.sub(streetDoor,-.052);
 for(let s of [-1,1]){
    const x=s*.999;
    f.box(x,1.413,0,.119,2.829,.286,woodwork,wood);
    f.box(s*1.177,.288,0,.309,.567,.215,woodwork,wood);
    f.pane(s*1.189,.561,-.021,.293,2.087);
    const w=f.sub(s*1.484,-.172,s*.19+PI);
    w.box(0,.389,0,1.011,.77,.086,woodwork,wood);
    w.pane(0,.757,0,.952,1.556);
    for(let sign of [-1,1])w.box(.471*sign,1.228,0,.069,2.422,.096,woodwork,wood);
    w.trim(0,2.362,0,.919,.132,.146,brass,bronze);
    w.trim(-.301,1.06,-.094*s,.042,.427,.076,brass,bronze)
 }
 f.box(0,2.728,0,2.656,.561,.186,woodwork,wood);
 f.type(0,2.631,.116,'INN    &    DINING',.137,2.168,{metal:true,color:paper,space:14});
 f.trim(0,.019,.181,1.855,.027,.517,0x5f4235,cloth);
 f.box(0,-.052,.176,1.99,.111,.706,0xcab693,slate);
 f.trim(0,.012,.428,1.941,.027,.048,brass,bronze);
 f.light(0,2.538,.437,1.778,3.739,0xffd897,all,true);
 a.light(-5.11,2.685,-9.744,1.981,4.227,0xffcd89);
 b.light(-4.693,2.392,-1.396,1.677,3.742,0xffd188)
}

// A shallow timber bay rises out of the old shopfront, below the cornice.
// Keep the two returns open so the lamp also shows from up the quay.
export function oriel(a){
 const q=a.sub(lampBay,0);
 const green=0x335149,ink=0x273439,stone=0xc8bda4;
 const {box,trim:B}=q;
 box(0,-.128,.621,2.782,.264,2.01,oak,wood);
 B(0,-.257,.621,2.825,.055,2.042,brass,bronze);
 B(0,-.218,.621,2.86,.082,2.078,green,wood);
 for(let s of [-1,1]){
    q.line([s*1.217,-.251,1.257],[s*1.217,-.614,.023],.069,green,49,8);
    q.line([s*1.217,-.261,.542],[s*1.217,-.527,.31],.045,brass,bronze,7);
 }
 for(let k of [0,1,-1]){
    const f=q.sub(k*1.267,k?.585:1.477,k*PI/2);
    const w=k?1.781:2.601,h=2.799;
    f.box(0,.249,0,w,.49,.101,green,wood);
    f.pane(0,.48,0,w,h-.472,0x9fb1ad);
    for(let y of [.088,.448,2.399,2.78]){
       const hi=y>2;
       f.box(0,y,0,w+.023,hi?.079:.073,hi?.109:.125,green,wood);
       f.trim(0,y+.031,0,w+.032,.018,.165,brass,bronze)
    }
    for(let s of [-1,1]){
       const u=s*(w*.5-.051);
       f.box(u,1.495,0,.091,3.001,.102,green,wood);
       f.trim(u,1.397,.051,.022,2.644,.026,brass,bronze);
       const c=s*w*.358;
       f.trim(c,1.479,0,.031,1.836,.061,oak,wood);
       f.trim(c,2.602,0,.048,.364,.059,ink,49)
    }
    for(let j=0;j<4;j++){
       const x=(j-1.5)*w/4;
       f.trim(x,.266,.056,w*.232,.245,.033,brass,bronze);
       f.trim(x,.266,.068,w*.218,.216,.039,green,wood)
    }
    for(let j=-3;j<=3;j++)f.trim(j*w*.125,2.571,.014,.023,.284,.083,brass,bronze);
    f.trim(0,.479,-.12,w+.033,.032,.202,oak,wood);
    f.trim(0,2.918,.061,w,.194,.186,green,wood)
 }
 box(0,2.837,.602,2.79,.135,2.023,stone,lime);
 box(0,3.028,.598,2.832,.086,2.057,green,slate);
 B(0,2.989,.598,2.899,.04,2.097,brass,bronze);
 B(0,3.066,.598,2.858,.062,2.077,ink,slate);
 B(0,.015,.485,2.36,.014,1.746,0x8a4435,cloth);
 for(let i of [-1,1])B(i*1.04,.023,.485,.043,.007,1.669,0xc8a570,cloth)
}
