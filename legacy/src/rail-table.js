// The pit is closed and the original steel rim is flush with the
// paving. Only the short bridge and its two inset rails still revolve.
import {Press,metal,timber,concrete,grate,light,lit,brass,iron,copper,tin,slate,ink,silver,either,tau,ivory} from './north-engine.js';
import {datum as y} from './north-plan.js';
import {turnX as x,turnZ as z,radius as R,reaches,point,gauge,crank,setting,yardClock,yardPlan,signal} from './turnout-plan.js';
import {sign,mosaic} from './north-type.js';
const {sin,cos,PI,hypot,sqrt,min,max,floor,round}=Math;
const nickel=0x9caaba,bright=0xe5c994,signalGreen=0x80fff0,old=0x5e4951,
   ironBlue=0x3e4262,crown=0x403b54,pale=0xc7c7ff,sleeper=0x734739,rail=0x424b66;
// Horizontal plates use an upright profile even on the angled sidings.
function strip(h,[u,H,v],[X,,Z],w,t,c,k=metal){
 h.strip([u,v],[X,Z],H,t,w,c,k)
}

function roadbed(kit,h,d,i,s){
 const q=reaches[i],end=s>0?q.span:q.front;
 const at=(l,r,H=0)=>{
    const [A,B]=point(i,l*s,r);
    return [A,y+H,B]
 };
 const start=R+.383,L=end-start,N=round(L/.692),colour=q.ink;
 const long=(u,v,b,w,col,k=metal,t=.028)=>{
    strip(h,at(start+u,v,b),at(end,v,b),w,t,col,k)
 };
 // Bevelled slate in the central walk. At both ends a row of
 // hand-cut steel stops marks the extent of the old rail.
 long(.071,0,.018,2.231,iron,grate,.061);
 for(let j=0;j<N;j++){
   const u=start+(j+.5)*L/N;
   strip(d,at(u,-1.092,.043),at(u,1.092,.043),.217,.039,[sleeper,old,0x895540,0x65484d][(j+i)%4],timber);
   for(let side of either){
      const b=side*gauge;
      strip(d,at(u-.161,b,.049),at(u+.161,b,.049),.27,.06,tin);
      if(j%2===0){
         d.cylinder(...at(u,b*.867,.094),.048,.04,copper,metal,6);
         d.cylinder(...at(u,b*1.142,.094),.048,.04,silver,metal,6)
      }
   }
 }
 for(let side of either){
    long(0,side*gauge,.058,.182,ink,metal,.073);
    long(0,side*gauge,.101,.115,nickel,metal,.045);
    long(0,side*(gauge-.136),.074,.041,brass,metal,.052);
    long(.081,side*1.098,.043,.071,lit(colour,.676),light,.057)
 }
 strip(h,at(end,-1.142,.059),at(end,1.142,.059),.164,.081,brass);
 if(s>0){
   for(const side of either){
      h.beam(at(end-.42,side*gauge,.102),at(end+.176,side*gauge,.357),.143,.146,ironBlue);
      h.beam(at(end+.507,side*gauge,.056),at(end+.126,side*gauge,.351),.138,.141,ironBlue)
   }
   h.beam(at(end+.169,-1.014,.362),at(end+.169,1.014,.362),.174,.21,brass);
   h.trim(at(end+.032,-.972,.399),at(end+.032,.972,.399),.089,lit(colour,1.442),light);
   const [X,,Z]=at(end+.166,0);
   kit.solid(X,Z,i?2.17:2.093,i?1.184:.711,.374,'Disused rail stop · '+i);
   kit.pool(X,Z,colour,4.87,4.16,.622)
 }else{
   const [A,,B]=at(end-.71,0),[C,,D]=at(end-1.14,0);
   strip(h,at(end-.71,-.597,.079),at(end-.71,.597,.079),.437,.044,rail);
   mosaic(h,['weave','paper','silverfilm'][i],y+.104,[A,B],[C,D],1.14,.301,1.384)
 }
}
function plinth(kit,h,d){
 const circle=(a,r,H)=>[x+r*sin(a),y+H,z+r*cos(a)];
 const lamp=0xffc467;
 h.cylinder(x,y+.012,z,R+.394,.029,ink,grate,96);
 h.cylinder(x,y+.025,z,R+.341,.025,old,metal,96);
 h.cylinder(x,y+.041,z,R+.19,.029,ironBlue,grate,96);
 h.cylinder(x,y+.029,z,R-.103,.036,ink,grate,96);
 for(let r of [R-.041,R+.297])h.ring(x,y+.112,z,r,.041,brass,metal,96,5,'y');
 for(let j=0;j<96;j++){
    const a=tau*j/96;
    const e=j%8===0;
    const c=e?lamp:j%4===0?pale:tin;
    d.trim(circle(a,R+.015,.149),circle(a,R+(e?.386:.216),.149),e?.082:.043,e||j%4===0?lit(c,1.174):c,e||j%4===0?light:metal);
    if(j%2===0)d.cylinder(...circle(a+.027,R+.189,.119),.032,.031,brass,metal,6)
 }
 for(let k=0;k<3;k++){
    roadbed(kit,h,d,k,1);roadbed(kit,h,d,k,-1);
    for(let s of either){
       const [u,v]=point(k,(R+.66)*s);
       kit.pool(u,v,reaches[k].ink,4.774,4.881,.532)
    }
 }
 kit.shadow(x,z,7.178,6.912,.049,.739)
}

function deck(h){
 const r=R-.173;
 h.cylinder(0,.135,0,r,.037,slate,grate,92);
 for(let j=-15;j<=15;j++){
    const u=j*.297,t=sqrt(r*r-(Math.abs(u)+.137)**2);
    h.box(u,.151,0,.289,.048,2*t,j%2?0x764e43:0x714840,timber);
    for(let s of either)h.cylinder(u,.176,s*(t-.157),.037,.019,brass,metal,6)
 }
 h.ring(0,.172,0,r*.964,.039,brass,metal,92,4,'y');
 h.ring(0,.179,0,r*.742,.016,lit(0xffe398,.911),light,72,4,'y');
 for(const s of either){
    h.box(s*3.93,.173,0,.314,.036,3.916,ironBlue,grate);
    h.box(s*3.93,.206,0,.054,.035,3.774,lit(ivory,1.461),light);
    for(let i=-8;i<=8;i++){
       const v=i*.519;
       h.box(s*gauge,.185,v,.312,.041,.177,iron);
       h.cylinder(s*(gauge-.108),.229,v,.029,.031,tin,metal,6)
    }
    h.box(s*gauge,.204,0,.147,.061,2*R-.438,silver);
    h.lamp(s*(gauge+.146),.201,0,.067,.048,2*R-.491,signalGreen,1.436);
    for(let i=-4;i<=4;i++){
       h.box(s*1.42,.18,i*.736,.259,.02,.447,ink,grate);
       h.box(s*1.42,.191,i*.736,.161,.022,.348,copper);
       for(let k of either)h.cylinder(s*1.423,.217,i*.736+k*.112,.033,.019,tin,metal,6)
    }
 }
 h.cylinder(0,.188,0,.636,.077,copper,metal,24);
 h.cylinder(0,.237,0,.552,.034,iron,grate,32);
 h.ring(0,.263,0,.486,.023,lit(pale,1.182),light,32,5,'y');
 for(let i=0;i<8;i++)h.cylinder(.379*sin(i*PI*.25),.261,.379*cos(i*PI*.25),.044,.023,brass,metal,7);
 h.cylinder(0,.271,0,.183,.049,silver,metal,8);
 for(let i=0;i<3;i++)for(let s of either){
    h.trim([0,.214,-4.296+i*.668],[s*.499,.214,-3.962+i*.668],.117,lit(bright,1.741),light)
 }
 for(let i=-2;i<=2;i++)h.box(0,.217,2.748+i*.566,.923,.044,.211,tin,grate);
 // The crews preserved the original year as a pair of brass notches.
 for(let s of either){
    h.box(s*2.572,.177,0,1.417,.046,3.91,ironBlue,grate);
    for(let j=0;j<9;j++){
       const v=(j-4)*.412;
       h.box(s*2.572,.203,v,1.263,.032,.358,old);
       h.box(s*2.572,.221,v,.997,.009,.067,j<5?brass:tin)
    }
 }
}
function gate(kit,h,d){
 const [A,B]=crank;
 kit.solid(A,B,.792,1.19,.431,'Signal Yard · crank');
 h.place(A,y,B,0,()=>d.place(A,y,B,0,()=>{
    h.box(0,.121,0,.854,.293,1.253,iron,grate);
    h.box(0,.314,0,.779,.126,1.069,brass);
    h.box(0,.658,0,.616,.624,.879,0x894339);
    for(let s of either){
       h.box(s*.282,.831,0,.133,.944,.977,ironBlue,grate);
       h.trim([s*.292,1.189,-.479],[s*.292,1.189,.479],.072,brass);
       h.lamp(s*.361,.64,0,.043,.177,.693,signalGreen,1.311);
       d.box(s*.345,.839,0,.053,.132,.784,copper);
       d.box(0,.67,s*.451,.206,.322,.064,tin);
       h.lamp(0,.698,s*.481,.078,.216,.035,ivory,1.353)
    }
    h.box(0,1.023,0,.423,.066,.941,ink);
    for(let i=-6;i<=6;i++){
       const x=i*.064;
       for(let u of either)d.box(u*.219,1.304,x,Math.abs(i)%6?.067:.114,.036,.029,lit(reaches[i===0?0:i>0?1:2].ink,1.14),light)
    }
    for(let side of either)sign(h,'yardKey',side*.371,.939,0,.837,side*PI*.5,1.25,iron,tin);
 }));
 kit.pool(A,B,signalGreen,4.182,3.44,.865)
}
function lever(h){
 h.cylinder(0,.362,0,.061,.852,silver,metal,10);
 h.cylinder(0,.164,0,.119,.228,brass,metal,12);
 h.box(0,.771,0,.697,.144,.137,0xb7472d);
 for(let s of either){
    h.box(s*.273,.776,0,.087,.186,.188,tin);
    h.lamp(s*.183,.776,0,.077,.168,.168,ivory,1.356)
 }
}

function lighting(h,i){
 // Recessed approach lamps light up only on a selected axis.
 const v=reaches[i],tint=v.ink;
 for(let s of either){
    const limit=(s===1?v.span:v.front)-.34;
    const n=round((limit-R)/.783);
    for(let j=0;j<n;j++){
       const dist=R+.62+(limit-R-.46)*(j+.5)/n;
       for(let k of either){
          const [X,Z]=point(i,s*dist,k*.461);
          h.profile(X,y+.091,Z,.099,.059,.397,lit(tint,1.873),light,v.yaw)
       }
    }
 }

}
export function turntable(kit,h,d){
 const build=(name,fn)=>{
    const f=new Press();fn(f);
    return kit.add(f,'Night Weave · '+name,Infinity,false,{moving:true})
 };
 plinth(kit,h,d);gate(kit,h,d);
 const turn=build('track bridge',deck);
 turn.position.set(x,y-.083,z);
 const handle=build('selector',lever);
 handle.position.set(crank[0],y+.972,crank[1]);
 const lines=reaches.map((q,i)=>build('street lights '+q.id,b=>lighting(b,i)));
 const {pull,peek}=yardClock();
 const api=kit.api.weave={survey:yardPlan(kit.api.lots),turn,handle,lines,peek};
 const prop={id:'turnout',at:setting,near:p=>p.y<y+3.771&&hypot(p.x-crank[0],p.z-crank[1])<3.265,
    prompt(t){const q=peek(t);return q.moving?'转盘正在接轨':'扳旧道岔　·　转向'+reaches[q.next].name},
    use(t,audio){
       const [line,chosen]=pull(t);
       if(chosen!=null)audio?.startMachine?.('points',t,[crank[0],y+1.023,crank[1]],[x,y+.267,z],peek(t).period);
       return [line]
    },state:peek};
 kit.api.local.push(prop);
 kit.changes.push((t,p,camera)=>{
    const q=peek(t);
    const d=hypot(p.x-x,p.z-z,p.y-y)*(camera.userData.lodScale||1);
    turn.rotation.y=q.angle;
    handle.rotation.x=1.19*q.angle;
    turn.visible=d<298;handle.visible=d<108;
    for(let i=0;i<3;i++)lines[i].visible=d<283&&q.target===i&&!q.moving;
    if(api.arrow)api.arrow.rotation.z=q.angle
 });
 return api
}
