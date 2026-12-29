import {trainTime} from './vehicles-train.js';
import {portraitRows} from './profiles.js';
import {planShift} from './shift.js';

// Residents facing the southern air lane occupy the last slots so changing
// apartment interiors keeps the identities of the original cast intact.
export function residentialWindows(scene,actors){
 for(const [i,q]of (scene.userData.southWindows||[]).entries()){
    const {style,x,y,z,yaw=0,chair=0,end}=q;
    const id=actors.length,name='Lantern '+i;
    if(id>=portraitRows)throw Error('Resident atlas capacity');
    const a=end?planShift([name,'local','','','','',[x,z],end],id):{
      name,id,x,z,yaw,speed:0,stride:0,offset:0,until:0,period:31,job:'local',
      sample(t){
        const phase=.448*t+i*4.306,turn=.5+.5*Math.cos(.27*t+i);
        this.yaw=yaw+(chair?.039:.28)*Math.sin(phase*.64);
        this.act=turn<.087?'wrist':turn>.69?'talk':turn<.22&&!chair?'watch':'idle';
        this.lookYaw=.296*Math.sin(phase);this.lookPitch=.17*turn-.091*Math.cos(phase);
        return this
      }
    };
    Object.assign(a,{style,y:y+.017,chair,private:true,fixed:true,skyhome:true,veranda:true});
    actors.push(a)
 }
}

// The glazing, furniture and guests share one set of dimensions. Append
// them after all named residents to keep existing identity rows stable.
export function crownResidents(scene,actors,annex=false){
 const bank=scene.getObjectByName('The Meridian • glass and sodium');
 const residents=bank?.userData?.coronaPeople||[];
 for(const q of residents){
   if(Boolean(q.annex)!==annex)continue;
   const {style,x,y,z,yaw=0,chair=0,end,name}=q;
   const id=actors.length;
   const actor=end?planShift([name,'local','','','','',[x,z],end],id):{
     id,x,z,yaw,name,speed:0,stride:0,offset:0,until:0,period:37,job:'local',
     sample(t){
       const v=t*.57+id*1.461;
       this.yaw=yaw+(chair?.026:.113)*Math.sin(.443*v);
       this.act=Math.cos(.576*v)>.74?'wrist':'idle';
       this.lookYaw=.213*Math.sin(v);this.lookPitch=.092*Math.cos(v*1.586);
       if(q.annex&&this.act==='idle')this.lookPitch+=.318+.17*Math.sin(.433*v);
       return this
     }
   };
   Object.assign(actor,{style,y,chair,private:true,fixed:true,skyhome:true,corona:true});
   actors.push(actor)
 }
 if(actors.length>portraitRows)throw Error('Resident atlas capacity');
}

// Seats are in the middle car's frame of reference. Keep the central
// south-facing bench clear of the four positions used by the player.
const riders=[
 ['Nell',4,-2.566,-1,'我刚才在车窗里看到两个月亮。','一个是天上那个，另一个是她耳朵上的。'],
 ['Oren',1,-1.425,-1,'他们说过桥的时候会有半秒钟，能把两座塔一起框进窗子。','我试过好几次。每次光顾着看，手都忘了按快门。'],
 ['Iris',2,1.996,-1,'有时候我闭着眼睛坐车，拐过第三个弯就能闻到河水。','快到了。我妈妈给我留了一盏小灯，窗台上最小的那盏。'],
 ['Micah',3,5.211,1,'她在跟我打赌，下一站会有人带一捧花上来。','上次她赢了。后来才知道，带花上车的人就是她弟弟。'],
 ['Alma',0,6.548,1,'我猜是白的，白色的花。今天是他们的纪念日。','我们赌了两张唱片。我想要封面上有那条街的。'],
 ['Drew',7,-5.88,1,'我在给这条环线录声音。你听，窗子在跟着铁轨唱歌。','下车去 MOTH 听听吧，开头那一下就是这里录的。']
];
const {PI,sin,cos}=Math;
export function passingLives(scene,actors){
 for(const [name,style,u,bank,line,reply] of riders){
   const id=actors.length,paired=u>5;
   const a={id,style,name,line,reply,role:'环线 · 03 号车厢',job:'local',signal:'',
    train:true,fixed:true,chair:.469,period:47.5,offset:0,until:0,
    x:0,y:12.98,z:64+1.283*bank,seat:u,yaw:0,speed:0,stride:0,act:'idle'};
   a.sample=t=>{
    const rail=trainTime(t),d=(t*1.05+u*3+6*PI)%(PI*2);
    a.x=rail.x+u;a.z=64+1.283*bank;
    a.yaw=bank<0?0:PI;
    a.lookYaw=.11*sin(d);a.lookPitch=.068+.088*cos(t*1.7+id);
    a.act='idle';
    if(paired){
      const side=u<6?-1:1;
      a.yaw+=.137*side;a.lookYaw=side*(.86+.16*sin(.63*t));
      const voice=sin(.495*t);
      a.act=voice*side>.27?'talk':'idle';
      a.lookPitch+=.059*voice;
    }else if(rail.doors>.01){
      a.lookYaw=.89*Math.sign(u)*(bank<0?-1:1);a.lookPitch=-.16;
    }else if(cos(.356*t+id)>.48){
      a.act=name==='Oren'?'watch':'wrist';
    }else{
      a.lookYaw=.443*sin(t*.352+id);
      a.lookPitch=-.134+.08*sin(.744*t+id);
    }
    return a;
   };
   actors.push(a);
 }
 for(const [i,q] of (scene.userData.remoteRiders||[]).entries()){
   const {style,x,y,z,yaw=0,chair=0,car}=q,id=actors.length;
   const a={id,style,job:'local',x:0,z:64+z,y:12+y,chair,yaw,seat:x,car,
     name:'Loop '+i,act:'idle',signal:'',stride:0,speed:0,offset:0,until:0,period:47.5,
     train:true,fixed:true,private:true,remote:true,
     sample(t){
       this.x=trainTime(t).x+x;this.yaw=yaw;
       this.lookYaw=.462*sin(.413*t+i*3);this.lookPitch=.109*cos(t*.989+id);
       const beat=cos(.79*t+i*1.261);
       this.act=beat>.69?(i%2?'talk':'wrist'):beat<-.75?'watch':'idle';
       return this
     }
   };
   actors.push(a);
 }
 for(const [i,q] of (scene.userData.skyhomes||[]).entries()){
   const {style,x,y,z,yaw=0,chair=0,end}=q;
   const id=actors.length,name='Sky '+i;
   const a=end?planShift([name,'local','','','','',[x,z],end],id):{
     name,id,x,z,yaw,speed:0,stride:0,offset:0,until:0,period:18,job:'local',
     sample(t){this.yaw=yaw;this.act=sin(.35*t+i)>.65?'wrist':'idle';this.lookYaw=.38*cos(.97*t+id);return this}
   };
   Object.assign(a,{y:y+.017,style,chair,private:true,fixed:true,skyhome:true});
   actors.push(a)
 }
 for(const [i,q] of (scene.userData.epoch?.people||[]).entries()){
   const {style,x,y,z,yaw,chair}=q;
   const [name,role,line,reply]=i===0?
     ['Jules','EPOCH · 制表人','天上那颗小卫星，我女儿管它叫小豆子。钟里的这颗，真是照着一粒豆子磨的。','她现在住得远，每次回来，还是习惯先看看那粒豆子有没有在转。']:
     ['Sia','EPOCH · 访客','我爸说这钟的声音是从天上捡来的。他没跟你说，最后一声是我挑的吧？','上次有个姑娘在这里听了一个下午。她跟我说，这几声可以写成歌。'];
   const a={id:actors.length,name,style,x,y,z,yaw,chair,role,line,reply,epoch:true,signal:'',
     job:'local',speed:0,stride:0,fixed:true,offset:0,until:0,period:24,act:'idle',
     sample(t){
       const on=scene.userData.epoch.running(t);
       this.act=on?'watch':sin(t*.63+i*4)>.65?'wrist':'idle';
       this.yaw=yaw;
       const dir=Math.atan2(-208-x,-404.8-z);
       if(on&&!chair)this.yaw=dir;
       this.lookYaw=on?Math.atan2(sin(dir-this.yaw),cos(dir-this.yaw)):.41*sin(t*.52);
       this.lookPitch=on?-.09:.173;
       return this
     }};
   actors.push(a)
 }
}
