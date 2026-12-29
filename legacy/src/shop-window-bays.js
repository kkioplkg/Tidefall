// Only the narrow upper and corner cases belong to this layer. A dash
// leaves the original lobby or shutter in service. Strings run from
// left to right as seen by a pedestrian facing the wall. No new signs.
import {lit,light,metal,timber,grate,ink,iron,either} from './north-engine.js';
import {tableau,wash,pleats} from './shop-window-relief.js';
import {flyingFish,flight,starMap,harbourWhale} from './shop-window-mobiles.js';
const {min,max,floor}=Math;
const displays={A:flyingFish,W:harbourWhale,K:flight,D:starMap};
// F flower shelf, P botanical press, L lanterns, S silk spools, T hanging
// cloth, B crate shelf, M moon, R orrery, D star chart, A fish, W whale, K kites.
// Activity gathers at delivery doors and crossings, leaving the smaller
// side streets asleep. Routes and sight blockers still use the old wall.
const windows={
 0:{1:'-T-'},1:{1:'-L-'},6:{0:'-B-'},
 7:{3:'-S--'},8:{1:'L--'},10:{2:'B-'},11:{1:'T--'},
 12:{2:'-S--',3:'-B-'},16:{1:'-SB'},17:{2:'F---',3:'-BL'},
 18:{3:'-T-'},19:{3:'---F'},22:{2:'-T-'},26:{2:'-L'},
 27:{3:'-F'},29:{0:'B--'},30:{2:'--B-'},32:{0:'-L-'},37:{3:'-L-'},
 39:{2:'-B-'},40:{2:'-S-'},49:{2:'--F-'},57:{0:'--L'},
 60:{0:'--T-'},61:{1:'--B'},67:{3:'BT-'},
 68:{3:'-S--'},75:{1:'-T-'},76:{3:'--T'},77:{2:'L--'},
 78:{2:'B--'}
};
const corners={
 0:{1:'L'},1:{1:'R'},6:{1:'L'},10:{3:'S'},12:{5:'K'},
 16:{3:'L',1:'R'},17:{5:'P'},19:{7:'P'},20:{1:'W'},
 22:{5:'L'},26:{3:'M'},27:{5:'K'},29:{7:'L'},30:{3:'L'},
 37:{5:'F'},47:{5:'L'},50:{3:'S'},57:{7:'F'},59:{5:'P'},
 61:{3:'M'},67:{7:'D'},75:{3:'D'},76:{5:'A'},
 77:{5:'F'}
};
export function frontage(b,side){
 return windows[b.id]?.[side]
}
const colors={
 W:[0x392339,0xb47b53,0xffdc95,0x795987,0x39354c],
 A:[0x1c2d4f,0x577484,0xcacaff,0x346776,0x24566d],
 K:[0x453048,0xb8774f,0xffd885,0x9b666e,0x462a3c],
 D:[0x152442,0x526678,0x98c2f1,0x4a6383,0x334063],
 R:[0x5f3e36,0xc0835d,0xffdbc2,0x6277b8,0x80373d],
 P:[0x2a443e,0xc88f6f,0xf2d18d,0xb0c89f,0x663545],
 T:[0x472935,0x9a5845,0xffbf8d,0x70c6ad,0x85363f],
 F:[0x183c3d,0x629785,0xefd49b,0xfb9d91,0x374442],
 S:[0x562a32,0xa85d38,0xffac73,0xce705d,0x583136],
 L:[0x373252,0x987058,0xf9bd75,0xe8c295,0x41344d],
 B:[0x37323b,0x97503a,0xffb482,0x78dcc1,0x46333a],
 M:[0x242d4c,0x596c88,0x99bddd,0xeb968d,0x373049]
};
function frame(q,W,r,colors,corner){
 const [body,rail,bulb]=colors;
 const X=W*.5;
 // A dressed, splayed opening. Looking sideways, the brass strip on the
 // leading edge separates from the painted rear wall and shelf supports.
 for(const t of either){
    q.box(t*(X+.11),2.042,.093,.271,2.888,.144,body);
    q.box(t*(X+.184),2.048,.166,.027,2.846,.035,r.rail);
    q.face([t*X,.053],[t*(X-.14),.236],.889,2.982,rail,metal);
    q.box(t*(X-.143),1.962,.24,.055,2.191,.076,body);
    q.panel(t*(X-.142),2.038,.282,.027,1.872,1,rail)
 }
 q.box(0,.68,.127,W+.26,.446,.248,body,grate);
 q.box(0,.898,.143,W+.226,.087,.288,rail);
 q.panel(0,.931,.291,W-.181,.018,1,lit(bulb,.476),light);
 const runs=max(3,floor(W/1.118));
 for(let j=0;j<runs;j++){
    const x=(j+.5-runs*.5)*W/runs;
    q.panel(x,.687,.253,W/runs-.062,.241,1,j%2?body:r.body,timber)
 }
 const Z=corner?.378:.316;
 q.box(0,3.228,Z*.5,W+.466,.418,Z,body,grate);
 q.box(0,3.016,.157,W+.212,.109,.31,rail);
 q.panel(0,3.372,Z+.008,W+.227,.029,1,r.rail);
 const count=floor(W/2.246)+1,spacing=W/count;
 for(let j=0;j<count;j++){
    q.lamp((j+.5-count*.5)*spacing,2.966,.219,spacing*.716,.041,.127,bulb,.912)
 }
 if(corner){
    for(const s of either){
       q.tri([s*(X+.074),2.762,.084],[s*(X+.074),3.016,.084],[s*(X+.074),3.016,.389],rail,metal)
    }
 }
}
function roller(q,w,bottom,rail,paint){
 const half=w*.5;
 q.box(0,(3.011+bottom)*.5,.244,w,3.011-bottom,.074,paint,grate);
 const n=floor((3.021-bottom)/.093);
 for(let i=0;i<n;i++)q.panel(0,bottom+.067+i*.093,.284,w-.025,.013,1,ink);
 q.box(0,bottom,.238,w+.047,.079,.117,rail);
 for(const s of either){
    q.box(s*(half-.041),1.946,.23,.064,2.113,.116,rail);
    q.panel(s*(half-.04),1.924,.291,.017,1.877,1,ink)
 }
}
function relief(q,type,W,r,corner,key,zone){
 const t=colors[type],cold=zone==='shift',green=zone==='bloom';
 const [dark,rail,bulb,edge,cloth]=t;
 const warmer=type==='B'||type==='S',drapes=type==='M'||type==='L'||type==='T';
 const c='ADW'.includes(type)?edge:cold?0xa8aff4:type==='F'?0x76cca6:green?0x86c8b6:edge;
 const w=W-.36;
 wash(q,0,1.955,W,2.139,.051,c,.068,warmer?.141:.297);
 // Thin hanging rods are set behind the silhouettes of the fittings.
 const n='ADKMW'.includes(type)?1:max(2,floor(w/1.947));
 for(let j=1;j<n;j++){
    const x=(j/n-.5)*w;
    q.box(x,1.93,.071,.058,2.099,.032,dark)
 }
 frame(q,W,r,t,corner);
 if(warmer){
    const height=type==='S'?2.227:2.113;
    roller(q,w+.038,height,rail,dark);
    wash(q,0,(height+.923)*.5,w,height-.923,.089,bulb,.031,.375);
    q.panel(0,height-.076,.153,w-.173,.043,1,lit(bulb,.928),light)
 }
 const edgeInset=drapes&&type!=='M'?min(.445,w*.144):0;
 const feature=displays[type];
 if(feature)feature(q,w,key);else tableau(q,type,w-2*edgeInset,corner,key,zone);
 if(drapes)for(const e of either)pleats(q,w,e,cold?0x41477c:green?0x397763:cloth);
 if(!corner&&w>3.43){
    const part=type==='M'?.376:.326;
    for(const s of either)q.box(s*w*part,1.932,.279,.037,2.051,.032,iron)
 }
}
// Preserve the original ground-level geometry at long distance. The
// relief and cornice travel in the existing short-range block batch.
export function sideBay(h,q,L,R,r,letter,variant,zone){
 const w=R-L,u=(L+R)*.5;
 if(!colors[letter]||w<3.537)return false;
 const width=min(w-.905,letter==='L'?5.04:6.073);
 h.panel(u,2.018,.021,w-.159,3.066,1,r.shade,grate);
 q.place(u,0,0,0,()=>{
    relief(q,letter,width,r,false,variant,zone);
    const gap=(w-width-.597)*.5;
    if(gap>.591)for(const s of either){
       const x=s*(width*.5+.218+gap*.5);
       q.box(x,2.033,.086,gap-.123,2.836,.103,r.body,timber);
       for(let i=0;i<3;i++)q.panel(x,1.845+i*.247,.144,gap*.627,.043,1,r.rail)
    }
 });
 return true
}
export function cornerBay(q,b,i,w,r){
 const type=corners[b.id]?.[i];
 if(!type||w<2.653)return false;
 const width=min(5.796,w-.796);
 q.panel(0,2.019,.021,w-.094,3.067,1,r.shade,grate);
 relief(q,type,width,r,true,b.id+i,b.zone);
 for(const e of either){
    const x=(w*.5-.122)*e;
    q.box(x,2.36,.088,.15,3.806,.162,r.paint);
    q.lamp(x,2.521,.174,.027,2.251,.031,r.bulb,.549)
 }
 return true
}
