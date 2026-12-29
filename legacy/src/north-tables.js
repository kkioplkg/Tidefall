import * as T from 'three';
import {Press,lit,metal,timber,concrete,paving,print,storeGlass,foliage,clear,water,light,grate,facade,signal,ink,slate,iron,silver,tin,ivory,brass,copper,orange,pearl,blue,leaf,either,tau} from './north-engine.js';
import {datum as y,bounds,terminals,platformHalf,platformTop,platformX,lineX,stationSurface,channels,bridgeHalf,gates,spine,gateHalf,gatePoints,passage,region,bevel,stamp,stream} from './north-plan.js';
import {sign} from './north-type.js';
const {sin,cos,max,min,abs,PI,hypot,sqrt,round}=Math;

import {homeLayout} from './north-plan.js';
import {tableX,tableZ} from './rail-clearance.js';
import {mug,hardcover} from './household.js';
const shade=0x192936,plum=0x723657,jade=0x337273,buff=0xffdf93,walnut=0x703934,shell=0xf0cf98;
const smooth=x=>(x=max(0,min(1,x)),x*x*(3-2*x));
const wrap=(x,d)=>((x%d)+d)%d;
const pulse=(v,a,b,f)=>smooth((v-a)/f)-smooth((v-b)/f);
const leg=.758,desk=.808,period=11.64;
function board(kit,x,z,a,floor,read){
 const h=new Press(),d=new Press(),moving=new Press();
 const yaw=cos(a),w=sin(a);
 const flat=(u,v)=>[x+u*yaw+v*w,z-u*w+v*yaw];
 const obstacle=(u,v,b,l,tag)=>kit.polygon([flat(u-b,v-l),flat(u+b,v-l),flat(u+b,v+l),flat(u-b,v+l)],.365,tag);
 obstacle(0,0,.683,.472,'tea table');
 if(read)obstacle(1.213,.023,.291,1.601,'reading shelf');
 const wood=read?0x8f4c32:0x615653;
 h.place(x,floor,z,a,()=>{
   h.box(0,.028,0,1.782,.026,2.568,read?0x6a3240:0x32444c,timber);
   h.box(0,.055,0,1.572,.028,2.427,read?0x794841:0x3c585b,timber);
   for(let i=0;i<=8;i++)h.box(-.776+i*.194,.074,0,.013,.011,2.284,copper);
   for(let s of either){
     h.box(0,.098,s*1.093,1.511,.011,.032,brass);
     h.box(s*.532,.413,0,.113,.713,.464,iron,grate);
     h.box(s*.532,.113,0,.217,.084,.627,copper);
     h.box(s*.532,.681,0,.212,.116,.764,brass);
     const V=leg*s;
     h.box(0,.395,V,.571,.133,.576,ink,grate);
     h.box(0,.474,V,.567,.096,.536,s>0?plum:jade,timber);
     h.box(0,.693,V+s*.311,.608,.648,.103,iron);
     h.box(0,.797,V+s*.247,.569,.351,.064,s>0?plum:jade,timber);
     h.box(0,1.012,V+s*.304,.631,.049,.145,brass);
     for(let r of either){
       h.box(.219*r,.203,V+s*.206,.065,.401,.075,brass);
       h.trim([.24*r,.117,V-s*.245],[.212*r,.411,V-s*.172],.068,copper)
     }
     obstacle(0,V,.316,.357,'reading seat')
   }
   h.box(0,desk-.044,0,1.343,.078,.906,wood,timber);
   h.box(0,desk-.009,0,1.359,.018,.909,read?0xba885e:0x647277,timber);
   h.lamp(-.67,.746,0,.028,.025,.779,read?ivory:blue,1.25)
 });
 d.place(x,floor,z,a,()=>{
    for(const e of either){
       const a=e*.497,b=e*.247;
       d.cylinder(a,desk+.012,b,.121,.024,iron,metal,12);
       mug(d,a,desk+.021,b,e>0?jade:ivory);
       d.box(.548*e,.333,.943*e,.097,.046,.087,copper)
    }
    if(read){
      hardcover(d,.48,desk+.006,-.261,.318,navyBlue,-.088);
      hardcover(d,.506,desk+.112,-.246,.317,plum,.091);
      d.turn(.482,desk,.002,[[0,.009],[.076,.016],[.029,.063],[.014,.423],[.089,.438],[.14,.303],[.126,.299]],0x4b542b,metal,18,'y');
      d.cylinder(.482,desk+.296,.002,.113,.03,lit(buff,2.53),light,14);
      wallPrint(d);
      d.box(-.674,.702,0,.028,.041,.901,brass)
    }else{
      d.box(0,desk+.024,0,.719,.042,.719,shade);
      for(let i=-3;i<4;i++){
        d.box(i*.099,desk+.047,0,.006,.007,.632,buff);
        d.box(0,desk+.047,i*.099,.632,.007,.006,buff)
      }
      d.cylinder(0,desk+.067,0,.022,.026,brass,metal,6);
      const places=[[0,-3],[-2,-3],[3,-2],[-3,-2],[3,-1],[1,-1],[2,1],[-1,1],[2,2],[-2,2],[-3,3],[3,3],[0,3],[2,3]];
      places.forEach(([u,v],i)=>{
        d.turn(.099*u,desk+.055,.099*v,[[.037,0],[.044,.009],[.043,.046],[.034,.065],[.024,.064],[0,.088]],i<6?0xc76532:jade,metal,9,'y');
        d.cylinder(.099*u,desk+.131,.099*v,.015,.013,lit(i<6?orange:blue,1.362),light,8)
      });
      d.cylinder(.543,desk+.08,-.264,.079,.156,tin,metal,10)
    }
 });
 if(read){
    hardcover(moving,0,.004,0,.346,0x266769);
    moving.box(.032,.107,-.154,.063,.012,.134,0xe77431,timber);
    moving.box(.032,.116,-.129,.047,.008,.059,0xffe4b0,timber)
 }else{
    moving.turn(0,0,0,[[.029,0],[.046,.021],[.038,.061],[.023,.072],[.026,.108],[0,.124]],brass,metal,12,'y');
    moving.sphere(0,.117,0,.037,lit(ivory,1.23),light,9,1.18)
 }
 const tag=read?'A borrowed book':'A game in the rain';
 kit.add(h,tag);kit.add(d,tag+' · lamp & cups',62);
 const token=kit.add(moving,tag+' · in play',Infinity,false,{moving:true});
 const opposite=read?null:kit.add(moving,tag+' · other player',Infinity,false,{moving:true});
 const room=kit.api.domestic.people.find(q=>q.room===62);
 const clip={id:read?'readers':'players',at:[x,z],a,read:null};
 kit.api.meet.push(clip);
 // Time advances for both seats and the physical object in lock-step.
 // Each partner touches one edge, pushes, then draws their hand back.
 function state(t){
    const v=wrap(t+(read?2.77:7.16),4*period),turn=Math.floor(v/period);
    const source=turn%2?-1:1,u=v%period;
    const k=smooth((u-4.214)/1.036),movement=1-k*2;
    const inward=turn<2?k:1-k;
    const z0=read?source*.246*movement:source*(.297-.198*inward);
    const otherZ=-source*(turn===0||turn===3?.297:.099);
    const x0=read?-.032:source*.099;
    const high=read?0:.117*pulse(u,3.931,5.236,.274);
    const height=desk+(read?.005:.055)+high;
    const [px,pz]=flat(x0,z0);
    const pass=kit.api.shift.peek();
    const wake=read?0:1-smooth((abs(pass.z-z)-1.246)/26.719);
    return {u,source,k,otherZ,x0,z0,px,pz,height,wake}
 }
 clip.read=state;
 kit.changes.push((t,p,camera)=>{
    token.visible=hypot(p.x-x,p.z-z,p.y-floor)*(camera.userData.lodScale||1)<54;
    if(opposite)opposite.visible=token.visible;
    if(!token.visible)return;
    const q=state(t);
    token.position.set(q.px,floor+q.height,q.pz);
    token.rotation.y=a+(read?.071:q.source*.26)*(1-q.k*2);
    token.rotation.x=read?0:sin(q.k*PI)*.078;
    if(opposite){
      const [cx,cz]=flat(-q.x0,q.otherZ);
      opposite.position.set(cx,floor+desk+.055,cz)
    }
 });
 for(const side of either){
    const [X,Z]=flat(0,leg*side),yaw=a+(side>0?PI:0);
    const [name,style,role]=read?(side===1?['Dara',4,'先看结尾的读者']:['Enzo',5,'给插图涂色的读者']):(side===1?['Alix',1,'从不悔棋的邻居']:['Tilda',6,'借半张桌子下棋的人']);
    const voice=read?(side===1?()=> '我先看结尾。他总爱把书签夹在我没读到的那一页。':()=> '这本书缺了一张地图。她记得桥在哪里，我记得树。两张车票拼起来，正好能画一张。'):
      side===1?()=> '一听车过桥她就抬头。我得替她记住走到哪一格了。':()=> '我们约好了，每过一趟车，就把输的那边换成先走。';
    kit.api.seated.push({name,style,role,voice,x:X,z:Z,y:floor+.013,yaw,private:false,chair:.502,table:true,within:read?room.within:p=>abs(p.x-x)<3.12,
      sample(t){
        const q=state(t),mine=side===q.source;
        this.yaw=yaw;
        this.act=(!mine&&q.u<3.268)||(mine&&q.u>6.56&&q.u<9.017)?'talk':'idle';
        const quiet=pulse(q.u,mine?1.812:2.316,7.2,.91);
        this.lookPitch=.092+.312*quiet+.043*cos(t*.683)-q.wake*.884;
        this.lookYaw=.106*sin(t*.721)+(read?0:q.wake*(side===1?.657:-.682));
        this.wake=q.wake;this.turn=mine;
        return this
      },
      work(t,s){
        const q=state(t),mine=side===q.source;
        const hand=read?(mine?pulse(q.u,3.184,4.923,.924):pulse(q.u,4.012,5.834,.846)):mine?pulse(q.u,3.071,5.653,.826):0;
        const active=s===-1?hand:0;
        const zReach=min(.562,max(.276,leg-q.z0*side-(read?.134:.084)));
        const raised=pulse(q.u,mine?7.166:1.592,mine?7.64:2.318,.651);
        const limb=s*(.171+.032*cos(t*.64+side))*(1-active)+(q.x0*-side-.034)*active;
        const depth=.379+.031*sin(t*.863+s)+(zReach-.379)*active;
        const contact=q.height+(read?.119:.154);
        const lift=.868+.016*cos(t*1.157+s)+.17*raised*(s===1?1:.46);
        return [X+cos(yaw)*limb+sin(yaw)*depth,floor+lift+(contact-lift)*active,Z+cos(yaw)*depth-sin(yaw)*limb,active]
      }
    })
 }
}
const navyBlue=0x344174;
export function placeTables(kit){
 kit.api.seated=[];kit.api.meet=[];
 const {front,a,position}=homeLayout(kit.api.lots.find(q=>q.id===62));
 const [x,z]=position(4.456,front-1.801);
 board(kit,x,z,a,y+.077,true);
 board(kit,tableX,tableZ,0,y+.016,false)
}

// The shared reading nook keeps a small relief of the old port. Cut brass
// horizons sit in front of the shaded disk, leaving a place for the ferry.
function wallPrint(d){
 const night=0x14253d,rim=0x8eaebe,maroon=0x873444,rose=0xf49461;
 d.place(1.451,1.991,.071,-PI/2,()=>{
   d.box(0,0,0,2.888,1.517,.116,night,grate);
   for(let side of either){
     d.box(1.462*side,0,.071,.068,1.548,.132,copper);
     d.box(0,.741*side,.071,2.877,.071,.132,brass);
     d.lamp(0,.694*side,.093,2.816,.014,.025,rose,.933)
   }
   const random=stream(9134);
   d.disk(-.497,.113,.067,.522,.032,maroon,metal,56);
   d.band(-.497,.113,.106,.517,.532,.039,lit(0xffb875,1.052),light,52);
   d.band(-.497,.113,.101,.398,.417,.014,0xbb794a,metal,52);
   for(let j=0;j<30;j++){
      const u=2.571*random()-1.285,q=.183+random()*.431;
      if(hypot(u+.497,q-.113)<.572)continue;
      d.disk(u,q,.089,.006+.009*random(),.016,lit(j%2?blue:ivory,.97),light,5)
   }
   for(let j=0;j<3;j++){
      let u=-1.371;
      while(u<1.321){
         const h=.072+random()*(.593-j*.13),w=.046+random()*.106;
         if(u+w>1.365)break;
         const x=u+.5*w,z=.119+.027*j;
         d.box(x,h*.5-.321,z,w-.012,h,.022,[0x523543,0x31405a,0x174655][j],metal);
         d.box(x,h-.318,z+.019,w-.007,.013,.014,j===2?rim:brass);
         if(random()>.4)d.lamp(x,h-.352,z+.017,w*.641,.013,.014,j===1?ivory:blue,1.083);
         u+=w
      }
   }
   for(let e of either){
      d.segment([.382+e*.092,-.316],[.382+e*.032,.472],.223,.076,.044,brass,metal,.05);
      d.segment([.382+e*.074,-.24],[.382,.314],.243,.013,.018,lit(ivory,.878),light)
   }
   d.box(.382,.066,.187,.111,.884,.035,0x875036,timber);
   d.lamp(.382,.402,.227,.157,.017,.041,ivory,1.432);
   d.lamp(.382,.523,.227,.012,.122,.028,rose,1.732);
   d.box(0,-.314,.241,2.724,.041,.035,copper);
   for(let j=0;j<27;j++){
     let u=random()*2.173-1.092,q=-.359-random()*.245;
     d.box(u,q,.127,.052+random()*.414,.012,.036,j%2?tin:brass)
   }
   d.lamp(0,.681,.229,2.573,.021,.073,ivory,.762)
 });
 d.box(1.245,.374,.023,.414,.732,3.193,walnut,timber);
 d.box(1.215,.742,.023,.529,.067,3.236,brass);
 d.lamp(1.084,.837,.01,.117,.033,2.806,buff,.962)
}
