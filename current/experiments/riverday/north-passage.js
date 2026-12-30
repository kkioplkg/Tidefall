// Along the north wall the service windows overlook the walk to East Walk.
// All furnishings sit behind the existing stone sill. The pier lights hang
// above a pedestrian, even at the narrowest point of the return.
import {Draw,frame,bronze,wood,porcelain,gypsum,cloth,linear} from './mesh.js';
import {building,part,brass,paper} from './streetkit.js';
import {road} from './layout.js';
import {podium} from './meridian.js';

const {PI,cos,sin}=Math;
const enamel=0x20433f,lead=0x31373c,gilt=0xd2a26a,teak=0x874c2f,card=0xe8d8b6,oxide=0xb05838;
const dusk=[16.75,7.5],exhibit=[7,22.75],all=[0,24];
export const northWindows=Object.freeze([7,13]);

function lantern(b,blade){
 const y=blade?3.72:3.38,v=blade?1.252:1.13;
 b.trim(0,y,.535,.296,.566,.121,enamel,49);
 b.line([0,y-.17,.57],[0,y+.22,.87],.043,brass,bronze);
 b.trim(0,y+.247,(v+.545)*.5,.118,.091,v-.463,lead,49);
 b.post(0,y+.165,v,.195,.049,gilt,bronze);
 b.post(0,y+.138,v,.108,.253,enamel,49,8,.093);
 b.post(0,y+.115,v,.031,.266,gilt,bronze,8,.258);
 b.bulb(0,y-.076,v,.213,.389,.213,blade?all:dusk,0xffdfa2,b.detail,1.75);
 for(const s of [-1,1])for(const t of [-1,1])
    b.trim(.111*s,y-.062,v+.111*t,.023,.415,.023,brass,bronze);
 b.post(0,y-.293,v,.047,.168,brass,bronze,8,.188);
 b.post(0,y-.357,v,.064,.062,enamel,49,8,.159);
 b.light(0,y-.25,v+.089,5.36,4.886,0xffc482,blade?all:dusk,true)
}

// A double-sided enamel blade. Readable from the side streets as well as
// on the walk itself. The eastbound arrow turns at the last bend.
function waymark(q,turn){
 const f=q.sub(0,1.33,PI/2);
 q.trim(0,3.23,1.267,.084,.082,1.596,brass,bronze);
 q.trim(0,2.84,.58,.133,.178,.244,enamel,49);
 for(const u of [-.531,.531])f.trim(u,3.15,0,.038,.159,.041,gilt,bronze);
 f.trim(0,2.853,0,1.388,.454,.093,brass,bronze);
 for(let i=0;i<2;i++){
    const s=f.sub(0,0,i?PI:0);
    s.trim(0,2.853,.052,1.341,.412,.022,enamel,49);
    s.type(.124,2.773,.068,i?'GARDEN':'EAST WALK',.161,1.021,{color:linear(0xffe5af,.739),mat:60,depth:0,space:7});
    const right=!i&&turn,pen=(x,y)=>[x-(right ? .586 : .529),2.851+y,.076];
    const shaft=pen(0,right ? .021 : .084),tip=right?pen(.119,.021):shaft;
    s.line(pen(0,-.084),shaft,.012,0xffdf9f,60,5);
    if(right)s.line(shaft,tip,.012,0xffdf9f,60,5);
    for(const k of [-1,1])s.line(tip,right?pen(.063,.021+k*.061):pen(k*.067,.017),.012,0xffdf9f,60,5)
 }
}

function grating(q,n){
 for(const s of [-1,1]){
    q.trim(s*2.457,1.89,.36,.119,3.61,.095,enamel,49);
    q.trim(s*1.119,1.89,.384,.069,3.523,.046,lead,49);
    q.trim(s*1.117,1.155,.411,.042,.391,.036,brass,bronze)
 }
 q.trim(0,3.724,.281,5.081,.199,.331,enamel,49);
 q.trim(0,3.824,.396,5.124,.043,.276,brass,bronze);
 q.trim(0,.105,.379,5.023,.351,.065,lead,49);
 q.trim(-1.86,1.733,.404,.696,.342,.052,enamel,49);
 q.type(-1.86,1.662,.434,'N 0'+n,.149,.51,{metal:true,color:paper,depth:0,space:12});
 q.bulb(-1.86,1.923,.419,.394,.03,.105,all,0xffd79b,q.detail,.69)
}

// Light boxes below the transom illuminate real instruments. Three
// opaque returns seal the recess when the small brasswork drops out.
function recess(q,w,title){
 q.box(0,2.868,-2.748,w,4.814,.162,0x9a8a68,gypsum);
 q.box(0,4.961,-1.222,w,.671,2.941,enamel,wood);
 q.box(0,.841,-1.389,w,.305,2.689,teak,wood);
 for(const s of [-1,1]){
    q.box(s*(w*.5-.166),2.841,-1.396,.412,4.42,2.92,enamel,wood);
    q.trim(s*1.854,2.871,.093,.083,3.837,.16,brass,bronze);
    q.trim(s*1.876,2.845,.181,.023,3.784,.031,gilt,bronze);
    q.trim(s*2.537,2.762,-2.608,.143,3.579,.103,enamel,wood)
 }
 q.trim(0,3.963,.113,w-.781,.355,.144,enamel,49);
 for(const y of [1.038,3.775,4.152,4.605])q.trim(0,y,.061,w-.765,.059,.296,brass,bronze);
 q.type(0,3.872,.19,title,.177,3.151,{color:linear(0xffe6b5,.66),mat:60,depth:0,space:27});
 q.trim(0,.975,.061,w-.765,.084,.259,enamel,49);
 q.pane(0,1.024,-.025,w-.739,3.663,0x90adad);
 for(let i=-3;i<=3;i++)q.trim(i*.587,4.381,.089,.041,.414,.078,brass,bronze);
 q.trim(0,4.567,-.694,3.648,.132,.29,lead,49);
 q.bulb(0,4.483,-.694,3.526,.081,.238,exhibit,0xffdfb5,q.detail,.814);
 q.light(0,3.84,-.287,5.18,3.889,0xffd19a,exhibit,true);
 q.box(0,1.317,-1.426,5.417,.697,1.565,0x714131,wood);
 q.trim(0,1.671,-1.417,5.446,.124,1.634,teak,wood);
 q.trim(0,1.653,-.592,5.426,.032,.059,brass,bronze);
 for(let i=-2;i<=2;i++)for(const y of [1.177,1.461]){
    q.bit(1.055*i,y,-.624,1.004,.252,.083,teak,wood);
    q.bit(1.055*i,y,-.572,.194,.078,.022,gilt,bronze);
    q.bit(1.055*i,y,-.555,.145,.044,.018,card,porcelain)
 }
}

function dial(q,x,y,v,r,a){
 const arc=(z,R,c,k=bronze)=>q.line([x,y,z-.085],[x,y,z],r*R,c,k,r>.56?28:18);
 arc(v-.124,1.042,enamel,49);
 arc(v-.058,1,brass);
 arc(v,.91,card,porcelain);
 const point=(a,s,h)=>[x+r*sin(a)*s,y+r*cos(a)*s,v+h];
 for(let j=-12;j<=12;j++){
    const w=j*PI/15;
    q.line(point(w,j%3===0 ? .663 : .758,.006),point(w,.847,.006),r*.014,j>9?oxide:lead,49,4,r*.011,q.tiny)
 }
 q.line(point(a,-.239,.028),point(a,.776,.028),r*.027,oxide,49,6,r*.008);
 if(r>.56){
    for(const j of [-1,0,1]){
       const [u,h,z]=point(.96*j,.512,.007);
       q.type(u,h-.056,z,String(3+2*j),.114,.127,{g:q.tiny,color:lead,mat:49,depth:0})
    }
    for(let t=-1;t<=1;t++){
       const at=j=>[x+.073*j,y-.357+.046*t+.027*cos(j*1.36),v+.006];
       for(let j=-3;j<3;j++)q.line(at(j),at(j+1),.009,enamel,49,4,.009,q.tiny)
    }
 }
 arc(v+.077,.091,gilt);
 q.line([x,y,v+.026],[x,y,v+.105],r*.046,enamel,49,10)
}

// A restored strip chart. One mechanical demonstration per button press.
// The travelling carriage follows the ink polyline itself, including the
// small height changes across each facet of the paper drum.
function stylus(q,mark){
 const p=q.p,rail=p.group('RIVER GAUGE · carriage');
 const make=(label,build)=>{
    const g=new Draw('Gauge · '+label);build(g);
    return p.add(g,{parent:rail,cast:false,layer:false})
 };
 const foot=2.867,front=-.786;
 rail.rotation.y=q.F.a;
 make('brass slide',g=>{
    g.box(0,0,-.121,.192,.116,.317,enamel,49);
    g.box(0,.017,-.018,.208,.049,.103,gilt,bronze);
    g.pin([0,-.057,0],[0,-.19,0],.043,brass,bronze,8)
 });
 const shaft=make('lift',g=>g.pin([0,0,0],[0,-1,0],.023,lead,49,7));
 const nib=make('glass pen',g=>{
    g.pin([0,0,.072],[0,0,-.374],.037,oxide,49,8);
    g.pin([0,0,-.374],[0,0,-1],.028,gilt,bronze,8,.009)
 });
 const ease=t=>t*t*(3-2*t);
 const rest=.61;
 let play=false,start,here=rest,from=rest;
 const path=Array.from({length:45},(_,i)=>mark(i/44));
 const detent=(t)=>{
    const s=t*44,i=Math.min(43,Math.floor(s)),b=s-i;
    const [x,y,z]=path[i].map((v,k)=>v+(path[i+1][k]-v)*b);
    rail.position.set(...q.pt(x,foot,front));
    shaft.scale.y=foot-y;nib.position.y=y-foot;nib.scale.z=front-z-.009;
    here=t
 };
 detent(rest);
 const item=q.story(0,1.173,()=>play?'停下记录笔':'让记录笔走一遍旧潮线',(_,say)=>{
    play=!play;start=undefined;from=here;
    say(play?'记录笔沿着旧港的一条潮线往前走。退到第二个低谷时，第一艘船靠了岸。':'笔尖停在红线上。',play?5610:2180)
 },2.22);
 p.ticks.push((c,t)=>{
    const dx=p.camera.position.x-item.x,dz=p.camera.position.z-item.z;
    rail.visible=dx*dx+dz*dz<54*54;
    if((play||here!==rest)&&(dx*dx+dz*dz>13**2||Math.abs(p.camera.position.y-item.y)>5)){
       play=false;start=undefined;detent(rest)
    }
    if(!play)return;
    if(start===undefined||t<start)start=t;
    const u=t-start;
    if(u<.918)detent(from*(1-ease(u/.918)));
    else if(u<8.118)detent((u-.918)/7.2);
    else if(u<9.37)detent(1-(1-rest)*ease((u-8.118)/1.252));
    else{detent(rest);play=false}
 })
}

function hydrograph(q){
 // Ink drums and a brass writing arm on the recording bench.
 q.trim(0,1.79,-1.393,2.903,.114,.928,lead,49);
 for(const s of [-1,1]){
    q.trim(s*1.218,2.181,-1.373,.092,.774,.708,enamel,49);
    q.line([s*1.016,2.371,-1.322],[s*1.14,2.371,-1.322],.438,brass,bronze,20);
    q.line([s*1.116,2.371,-1.322],[s*1.328,2.371,-1.322],.075,brass,bronze,10);
    q.trim(s*1.218,2.592,-1.01,.074,.56,.08,gilt,bronze)
 }
 q.line([-1.076,2.371,-1.322],[1.076,2.371,-1.322],.403,card,porcelain,36);
 q.line([-1.257,2.867,-1.014],[1.257,2.867,-1.014],.029,brass,bronze);
 const mark=t=>{
    const a=.18+.38*sin(12*t)+.14*sin(26*t);
    return [2.066*t-1.033,2.371+.41*sin(a),-1.322+.41*cos(a)]
 };
 stylus(q,mark);
 for(let i=1;i<=44;i++)q.line(mark((i-1)/44),mark(i/44),.009,oxide,49,4,.009,q.tiny);
 for(const [x,y,r,a] of [[.854,3.317,.319,.21],[1.953,2.813,.537,-1.09]]){
    q.post(x,1.708,-2.487,y-1.708,.051,brass,bronze,7);
    q.line([x,y,-2.724],[x,y,-2.424],.104,enamel,49);
    dial(q,x,y,-2.269,r,a)
 }
 for(let j=0;j<5;j++){
    const x=-2.456+j*.189,h=2.68+.179*j;
    q.post(x,1.724,-1.957,h-1.73,.053,j%2?brass:oxide,bronze,8);
    q.line([x,h,-1.957],[x,h,-2.716],.052,brass,bronze,7);
    q.post(x,1.809,-1.957,.135,.094,enamel,49,8)
 }
}

// A shared study window for tide charts. Paper cylinders are stored
// with the open ends towards the glass, next to the tracing table.
function charts(q){
 q.story(.426,1.16,'看看纸筒上的借阅记录',(k,say)=>{
    if(k.heardQuay)say('“白榆长桥，清晨。原件已归档。” 你听过的那两声碗响，旁边有人画了两只小小的圆。',6250);
    else say('有一卷没放回去。借阅单上写着“白榆长桥，清晨”。旁边加了一行铅笔字。“去 PALE QUAY 的潮汐档案室，听听看。”',6630)
 },2.194);
 q.trim(-1.805,2.603,-2.402,1.257,1.741,.342,enamel,49);
 for(let i=0;i<4;i++)for(let k=0;k<4;k++){
    const x=-2.265+i*.302,y=1.932+k*.402;
    if((i+k*3)%6===1)continue;
    const z=-1.335+.103*sin(31*k+17*i);
    q.line([x,y,-2.264],[x,y,z],.122,(i+k)%3?card:0xa7b7af,cloth,9);
    q.line([x,y,z],[x,y,z+.013],.072,lead,49,8)
 }
 for(let i=0;i<5;i++){
    q.trim(-1.805,1.775+i*.402,-1.825,1.257,.069,.943,teak,wood);
    q.trim(-2.416+i*.303,2.581,-1.837,.032,1.698,.941,enamel,49)
 }
 const stand=q.sub(.42,-1.668);
 stand.trim(0,1.825,0,1.875,.154,.701,teak,wood);
 for(let s of [-1,1])stand.post(.764*s,1.865,0,.824,.057,enamel,49,8);
 dial(stand,0,2.814,.125,.862,.692);
 // A cupped drawing lamp aimed at the chart folders.
 const p=q.sub(2.274,-1.714);
 p.post(0,1.726,0,.066,.203,enamel,49,10,.163);
 p.post(0,1.799,0,1.123,.029,brass,bronze,7);
 p.line([0,2.885,0],[-.598,2.818,.184],.031,gilt,bronze);
 p.line([0,2.551,0],[-.357,2.838,.114],.022,enamel,49);
 p.post(-.594,2.677,.18,.2,.253,enamel,49,12,.074);
 p.post(-.594,2.668,.18,.031,.268,gilt,bronze,12,.251);
 p.bulb(-.594,2.651,.18,.24,.041,.171,exhibit,0xffd598,p.detail,.74);
 for(let k=0;k<4;k++)q.bit(1.816+.046*sin(k*2.6),1.761+k*.045,-1.151,1.074,.042,.587,k%2?0x9c4933:card,cloth,.088*k)
}

export function northPassage(g,shell){
 const [A,B]=podium,width=B[0]-A[0],pitch=width/Math.round(width/6.21);
 const set=building(g,frame(B[0],B[1],PI),'north-passage','city',road+.074);
 const q=part({...set,shell});
 for(let j=1;j<=17;j+=2){
    const pier=q.sub(pitch*j,0),blade=j===15||j===3;
    lantern(pier,blade);
    if(blade)waymark(pier,j===3)
 }
 for(let j=1;j<=16;j+=5)grating(q.sub((j+.5)*pitch,0),1+(j-1)/5);
 for(const j of northWindows){
    const bay=q.sub((j+.5)*pitch,0);
    recess(bay,pitch,j===13?'TIDE ARCHIVE':'RIVER GAUGE');
    if(j===13)charts(bay);else hydrograph(bay)
 }
 set.finish(1160)
}
