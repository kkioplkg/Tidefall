// A hand-sized moving subject. The listener stays by the rug on the forum
// floor, outside the swept envelope. This operation owns no clock or save.
import {homeX as x,homeY as y,homeZ as z,slide,tilt,quietHands} from './drawer-plan.js';
const {sin,cos,min,max,atan,atan2,tan,PI,hypot,exp}=Math,rad=PI/180;
const clamp=(q,a=0,b=1)=>min(b,max(a,q));
function smooth(t){const r=clamp(t);return r*r*(3-2*r)}
const step=(t,a,b)=>smooth((t-a)/(b-a));
const blend=(from,to,t)=>from.map((n,i)=>n+(to[i]-n)*t);
// anchor / eye offset / vertical fov / preferred aspect
const holding=[.009,.503,.464, -.142,.128,.117,35,1.26];
const stations=[
   [0,.439,.638,0,.684,.152,48,1.39],
   [-.101,.43,.678,-.014,.365,.074,31.6,1.06],
   [.067,.425,.677,0,.352,.081,31,1.11],
   [-.078,1.083,-.045,.385,.125,.987,54,1.12],
   [1.126,1.205,.044,-.012,.069,.353,35,1.09],
   [.228,.42,.65,.024,.401,.054,38,1.01],
   [-.247,.442,.645,-.029,.357,.113,45,1.01]
];
const caption=['上层抽屉','旧港 · 17 号','缝补纸夹','床头的灯','白衬衣','一把线剪','十三卷线'];
const detail=['线轴搁在左手边。剪子和顶针归右边，中间留给还没缝完的活儿。',
  '纸签上印着 COPY。合作社照旧钥匙打了一把，连边上的缺口都一样。原来那把还在我口袋里。',
  '「白衬衣，右袖两颗。窗边一比才知道，灯底下看着都一样。」',
  '房间是照着旧港做的。这盏灯，倒真是 Leda 从家里带来的。',
  '还留着线头。衣架上别的衣服，两粒扣子都在。',
  '剪子和顶针都收进了软木托。那三根针，针尖朝里。',
  '这种海绿色的线，纸夹上还剩两小截。'];
export function drawerLens(model,p,touch=()=>{}){
 const {state,restore,notice}=model.scene.userData.bedside;
 const lens={x:p.x,y:p.y,z:p.z,a:p.a,b:p.b,fov:p.fov,civic:true,scope:true,drawer:true,
     listener:{x:p.x,y:p.y,z:p.z,a:p.a,b:p.b}};
 let stage='ready',index=0,time=0,heat=true,since=3,turn=0,pitch=0,mag=1,frame=holding,moveFrom=null;
 let elapsed=0,queued=0,prior=null;
 const lamp=()=>{
   const v=since;
   state.chain=step(v,0,.11)*(1-step(v,.11,.256));
   state.pendulum=.263*sin(18.1*v)*exp(-v*3.083);
   const k=step(v,.082,.229);
   state.lamp=heat?k:1-k
 };
 const reset=()=>{turn=0;pitch=0;mag=1;moveFrom=null};
 function base(view){
    const [u,v,w,i,j,k,f,a]=view;
    const cx=cos(turn)*i+sin(turn)*k,cz=cos(turn)*k-sin(turn)*i;
    const rise=clamp(j+pitch*max(.09,hypot(i,j,k)),stage==='ready'?.048:index===3?-.264:index===4?-.11:.279,1.22);
    return [u,v,w,cx,rise,cz,f*mag,a]
 }
 function aim(v){
    frame=v;
    const [u,h,w,dx,dy,dz,f,a]=v;
    lens.x=x+u+dx;lens.y=y+h+dy;lens.z=z+w+dz;
    lens.a=atan2(dx,dz);lens.b=atan2(-dy,hypot(dx,dz));
    const narrow=clamp(a/max(.15,model.camera.aspect),1,3.27);
    lens.fov=clamp(2*atan(narrow*tan(f*rad/2))/rad,6.75,115);
    lens.listener.a=lens.a;lens.listener.b=lens.b
 }
 // Keep the old key in the fingertips until it is clear of the aperture.
 // Withdraw to camera-right before the slide travels towards the player.
 function fit(t){
    state.visible=t<1.131;
    if(!state.visible)return;
    const q=step(t,.641,1.166),k=step(t,.17,.348)*(1-step(t,.457,.651));
    state.dx=.372*q;
    state.dy=-.024*sin(q*PI)+.017*q;
    state.dz=.0107*(1-step(t,0,.138))+.024*step(t,.56,.779)+q*.285;
    state.press=tilt*k+.035*q;
 }
 function ready(){
    Object.assign(state,quietHands());
    stage='ready';time=0;index=0;queued=0;
    heat=true;since=3;reset();fit(0);aim(holding)
 }
 function open(){
    if(stage!=='ready')return;
    stage='pull';time=0;prior=frame;reset()
 }
 function close(){
    if(stage!=='open')return;
    stage='shut';time=0;index=0;prior=frame;reset();
    if(!heat){heat=true;since=0}
 }
 function preset(i){
    if(i===7){close();return}
    if(!stations[i])return;
    if(stage==='ready'){
       if(!i){reset();aim(holding);return}
       open();queued=i;return
    }
    if(stage==='pull'){queued=i;return}
    if(stage!=='open')return;
    index=i;elapsed=0;reset();moveFrom=frame
 }
 function moving(){
    if(stage==='ready'){open();return}
    if(stage!=='open'||since<.283)return;
    heat=!heat;since=0;touch('chain')
 }
 function move(u,v){
    if((!u&&!v)||stage==='shut'||stage==='pull')return;
    const limit=stage==='ready'?.348:index===4?.738:index===3?.571:.867;
    turn=clamp(turn+u*min(mag,1.2),-limit,limit);
    pitch=clamp(pitch-v*min(mag,1.2),-.377,.37)
 }
 function wheel(d){
    if(stage!=='open'&&stage!=='ready')return;
    mag=clamp(mag*exp(clamp(d,-225,225)*.00186),.246,1.311)
 }
 function tick(dt){
    const previous=time;time+=dt;since+=dt;lamp();
    const crossed=(t,what)=>{if(previous<t&&time>=t)touch(what)};
    if(stage==='pull'){
       fit(time);
       const t=time,r=step(t,1.163,1.963);
       crossed(.127,'brass');crossed(.346,'release');
       crossed(1.17,'rail');crossed(1.926,'stop');
       state.extension=slide*r;
       const follow=blend(prior,holding,step(t,.021,.487));
       const clear=[.011,.514,.454+.344*r, -.107,.273,.48,50,1.23];
       aim(blend(blend(follow,clear,step(t,.71,1.331)),stations[0],step(t,1.447,2.446)));
       if(t>=2.446){notice?.(0,heat);stage='open';time=0;if(queued)preset(queued)}
       return
    }
    if(stage==='shut'){
       const t=time,r=1-step(t,.716,1.47);
       state.extension=slide*r;
       crossed(.749,'rail');crossed(1.439,'stop');
       const over=blend(prior,stations[0],step(t,0,.566));
       const clear=[.011,.514,.454+.344*r,-.107,.273,.48,50,1.23];
       aim(blend(blend(over,clear,step(t,.422,1.028)),holding,step(t,1.51,2.18)));
       if(t>=1.59){fit(1.165-.516*step(t,1.59,2.187));state.dz=max(.0107,state.dz);state.press=0}
       if(t>=2.189)ready();
       return
    }
    let pose=base(stage==='ready'?holding:stations[index]);
    if(moveFrom){
       elapsed+=dt;
       const t=step(elapsed,0,.873);
       pose=blend(moveFrom,pose,t);
       pose[4]+=.071*sin(t*PI);pose[6]+=9*sin(t*PI);
       if(t>=1)moveFrom=null
    }
    aim(pose);
    if(stage==='open'&&!moveFrom&&since>=.277)notice?.(index,heat)
 }
 function text(){
    if(stage==='ready')return '「先别扔，钥匙柄能撬开那个老抽屉。」';
    if(stage==='pull')return time<.34?'钥匙柄刚好能伸进去。':time<1.135?'向下一压，簧片松了。':'旧钥匙收回口袋。';
    if(stage==='shut')return '轻一点，别把线轴碰倒。';
    if(index===2&&!heat)return '右边这颗偏蓝。白衬衣上，这么一点蓝就很显眼了。';
    return detail[index]
 }
 ready();
 return {lens,civic:true,drawer:true,floor:60,labels:['副本','扣子','床灯','右袖','剪子','线轴','合上'],
    get index(){return index},get spin(){return false},get open(){return stage==='open'},
    get title(){return stage==='ready'?'洛温的旧钥匙':caption[index]},
    get action(){return stage==='ready'?'撬开上屉':stage==='pull'?'拉开中':stage==='shut'?'合上中':heat?'熄灯比色':'拉亮床灯'},
    get note(){return text()},get motion(){return !!moveFrom||stage==='pull'||stage==='shut'||since<.27},
    get info(){return {stage,index,heat,elapsed:time,...state}},
    preset,move,wheel,tick,moving,exit:restore}
}
