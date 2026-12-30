// A short job between the two rows of sunflowers and the seed shed.
// All route coordinates are local to the kitchen garden.
import {wood,cloth,bronze,slate,rng} from './mesh.js';
import {part,building,move,brass} from './streetkit.js';
import {seamY} from './seam-plan.js';
import {thread} from './boulevard.js';
import {dawn,dusk,ease} from './weather.js';
import {putAway} from './life-clock.js';
import {crossing,carry} from './street-acts.js';
import {reachArm} from './reach-arm.js';
import {crate,rosette} from './tender.js';
import {eveningFields} from './field-lanterns.js';

const {cos,sin,abs,PI,max,min,atan2,asin}=Math;
const start=[7.647,-10.283],working=-2.237;
const strip=seamY+.0425;
const leather=0x874829,dark=0x49483e,straw=0xdeae67;
const rakeTime=4.821;

function plot(q){
 const seed=rng(27110);
 // A few dark tracks in the loose soil, aligned with the rake teeth.
 for(let i=-5;i<=5;i++){
    const a=i*.042;
    const z=.685+.136*seed();
    let at=[a+.132,.003,z];
    for(let j=0;j<5;j++){
       const next=[a+.136+j*.014+seed()*.008,.005,z+.079*(j+1)+.051*seed()];
       q.line(at,next,j===0?.003:.011,i%2?0x875b3c:0x795437,62,5,j===4?.002:.01,q.tiny);
       at=next
    }
 }
 for(let j=0;j<46;j++){
    const z=.484+seed()*.829,x=.116+(seed()-.5)*1.28;
    const r=.007+seed()*.018;
    q.post(x,.001,z,r,r*1.174,seed()<.27?0xb28963:0x7c573b,62,5,.005,q.tiny)
 }
 for(let i=0;i<5;i++)rosette(q,-.371,.009,.703+i*.129,.072,i*2.31,6);
 const tray=q.sub(1.027,.692,.679);
 crate(tray,'',0,.944);
 tray.stop(0,0,.59,.405,'菜苗箱');
 tray.trim(0,.158,0,.528,.082,.339,0x785238,62);
 for(let j of [-1,1]){
    for(let i=-1;i<=1;i++){
       tray.post(.168*i,.166,j*.079,.094,.061,0xb65e36,slate,10,.073);
       tray.post(.168*i,.249,j*.079,.012,.069,0x65472c,62);
       rosette(tray,.168*i,.261,j*.079,.095+seed()*.038,i*1.51+j*.3,9)
    }
 }
 for(let s of [-1,1]){
    tray.line([s*.217,.137,.159],[s*.217,.401,.159],.009,leather,wood,6);
    tray.bit(s*.217,.383,.159,.081,.073,.011,0xffe4b3,wood,.11)
 }
 tray.trim(0,.04,-.302,.20,.057,.252,0xa25239,cloth);
 for(let j=0;j<3;j++)tray.bit(-.063+j*.047,.071,-.302,.009,.004,.236,0xffdcac,cloth);
 tray.story(0,.207,'看看菜苗箱上的手写标签',(_,say)=>{
    say('「带两棵回去吧。窗台朝东的话，最靠里的一盆留给你。」标签背面还画了浇水的刻度。',5260)
 },1.38)
}

function sunhat(p,head){
 const hat=carry(p,head,'Market garden hat',q=>{
    q.post(0,.009,0,.019,.234,straw,cloth,24,.228);
    q.post(0,.004,0,.011,.237,0xad7437,cloth,24);
    q.post(0,.015,0,.099,.124,straw,cloth,20,.112);
    q.post(0,.108,0,.016,.113,straw,cloth,20,.096);
    for(let j=0;j<4;j++)q.post(0,.069+j*.014,0,.004,.121-j*.003,0xbe8644,cloth,20);
    q.post(0,.026,0,.032,.126,0x75402a,cloth,22,.124);
    for(let s of [-1,1])q.line([-.108,.04,-.014],[-.147,.032+s*.018,-.089],.012,leather,cloth,6)
 });
 hat.position.set(0,.104,-.011);
 hat.rotation.x=-.247
}
function handle(q){
    q.post(0,.094,0,1.393,.017,0xb98752,wood,9,.02);
    q.post(0,1.246,0,.211,.022,0x8c5232,wood,9,.021);
    q.post(0,1.455,0,.026,.023,brass,bronze,9);
    q.post(0,.083,0,.181,.023,dark,slate,9,.021);
    q.post(0,.236,0,.014,.023,brass,bronze,8);
}
function teeth(q){
    q.trim(0,.068,.023,.449,.033,.037,dark,slate);
    for(let s of [-1,1])q.line([0,.224,0],[s*.143,.068,.027],.009,dark,slate,6);
    for(let i=-5;i<=5;i++){
       q.line([i*.042,.071,.024],[i*.042,.012,.018],.008,dark,slate,6,.006);
       q.line([i*.042,.012,.018],[i*.042,-.011,-.007],.006,dark,slate,5,.002)
    }
}
function implement(p,root){
 const tool=carry(p,root,'Ash rake',handle);
 const shoe=carry(p,root,'Iron teeth',teeth);
 const name=root.name,head=root.getObjectByName(name+'_Head'),chest=root.getObjectByName(name+'_Ribs');
 sunhat(p,head);
 const right=reachArm(root,root,-1,name),left=reachArm(root,root,1,name);
 return (t,c,o)=>{
    const f=(t%rakeTime+rakeTime)%rakeTime;
    const stow=o.stow,reach=ease(.344,1.442,f)*(1-ease(1.853,3.426,f));
    const lift=ease(.071,.806,f)*(1-ease(.824,1.728,f));
    const rest=ease(3.428,4.079,f)*(1-ease(4.107,4.79,f));
    const work=1-stow;
    const x=(.138+.057*reach)*work-.263*stow;
    const y=(.014+.139*lift+.058*rest)*work+.152*stow;
    const z=(.701+.402*reach+.034*rest)*work+.256*stow;
    const a=-asin((z-.217)/1.323)*work-.122*stow,b=(.231+.036*reach)*work-.082*stow;
    tool.position.set(x,y,z);tool.rotation.set(a,0,b);
    shoe.position.set(x-.014,y,z);shoe.rotation.set(a,0,0);
    chest.rotation.x+=(.133+.271*reach-.088*rest)*work;
    head.rotation.x=(.397-.081*reach-.156*rest)*work+.039*stow;
    head.rotation.y=.156*sin(.962*t)*work;
    root.updateWorldMatrix(true,true);
    const grip=(solve,h,pitch)=>solve(x-h*sin(b),y+h*cos(a)*cos(b),z+h*sin(a)*cos(b),pitch);
    grip(right,1.312-.457*stow,-.798);
    if(stow<.821)grip(left,1.014+.116*reach,-.981)
 }
}

export function harvestPlan(F){
 const points=[start,[7.531,-8.297],[6.241,-7.984],[2.173,-7.947],[.924,-7.282],
    [.658,-5.981],[.671,24.793],[1.548,25.788],[5.083,26.382],[9.978,26.364]];
 const path=thread(points.map(v=>F.at(...v)),false);
 const length=path.len;
 // A minute here is five seconds of walking. Bring the rake in before
 // rain rather than making the person disappear on the first wet frame.
 const travel=length/1.28/5+1.18;
 function phase(c){
    if(putAway(c)||c.m<dawn+79||c.m>=dusk-89||c.m>=757&&c.m<858)return null;
    const since=c.m<757?c.m-dawn-79:c.m-858;
    const until=c.m<757?757-c.m:dusk-89-c.m;
    const dry=c.event&&c.t>=c.event.end?c.t-c.event.end-42:Infinity;
    const rain=c.event&&c.event.start>c.t?c.event.start-10-c.t:Infinity;
    const age=min(since,dry),remaining=min(until,rain);
    if(age<0||age+remaining<2*travel)return null;
    return age<travel?age-travel:max(0,travel-remaining)
 }
 function pose(phase){
    const ms=abs(phase),inbound=phase<0;
    const stow=ease(0,.82,ms);
    const span=travel-.821;
    const f=max(0,min(span,ms-.821));
    const edge=.354;
    const rem=min(f,span-f),k=min(1,rem/edge);
    const step=edge*(k**3-.5*k**4)+max(0,rem-edge);
    const distance=length*((f>.5*span?span-edge-step:step)/(span-edge));
    const mark=path.at(distance),dir=mark.a+PI/2+(inbound?PI:0);
    const turn=atan2(sin(dir-working),cos(dir-working));
    const ground=strip-.0425*ease(.92,1.268,distance)+.014*ease(5.02,7.232,distance)*(1-ease(length-7,length-6,distance));
    return {x:mark.x,z:mark.z,y:ground,yaw:working+turn*stow,
       distance:inbound?length-distance:distance,speed:1.28*ease(0,1,k),look:0,watch:0,stow}
 }
 return {path,travel,phase,pose,points}
}
export function makeFieldLife(p){
 eveningFields(p);
 const F=p.seam?.seedFrame;
 if(!F)return;
 const shift=harvestPlan(F);
 const set=building(p,move(F,...start,working),'Sundial seedlings','old',strip);
 plot(part(set));set.finish(142);
 let at=0;
 p.seam.gardener=crossing(p,{name:'Ro',area:'seed common',act:'日晷花旁松一松表土'},
    shift.path.pts,{
       person:'neighbour',jacket:0x59725a,offset:3.66,lit:.138,range:28,limit:93,
       pose:()=>shift.pose(at),visible:c=>{at=shift.phase(c);return at!==null},
       carryItem:implement
    });
 const parked=carry(p,p.scene,'Rake beside the spade',q=>{handle(q);teeth(q)});
 parked.position.set(...F.p(10.064,seamY+.024,27.278));
 parked.rotation.set(.181,PI/2,0,'YXZ');
 p.ticks.push(c=>{
    parked.visible=shift.phase(c)===null&&p.camera.position.distanceToSquared(parked.position)<46**2
 })
}
