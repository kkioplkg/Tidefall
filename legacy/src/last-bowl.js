import * as T from 'three';
import {axis,BRIDGE as Y} from './observatory-layout.js';
import {BRASS,GRILLE,MARBLE,WOOD,LINEN,STEEL,FLUID,black,navy,ink,indigo,brass,bronze,alloy,steel,pearl,ice,honey,wood,sides,point,TAU} from './observatory-material.js';
import {label} from './civic-room.js';
import {berth} from './river-life-route.js';
import {cup} from './observatory-objects.js';

const berry=0x76332f,cream=0xf2cf96,celadon=0x57988d,green=0x54783c;

function porcelain(o,x,h,z,r=.155,hot=false){
  const {drum,hoop,orb}=o;
  drum(x,h+.013,z,.431*r,.026,cream,0,STEEL,12);
  drum(x,h+.061,z,.474*r,.094,hot?0x8dbcb5:cream,.054,STEEL,20,r);
  hoop(x,h+.11,z,r,.007,hot?pearl:celadon,.144,BRASS,undefined,20);
  if(hot){
    drum(x,h+.107,z,r-.014,.005,0xd06428,.134,FLUID,20);
    for(let k=0;k<17;k++){
       const a=k*TAU*.3819;
       const d=r*(.217+.449*k/17);
       orb(x+d*Math.sin(a),h+.112,z+d*Math.cos(a),.024,.011,.009,k%3===0?green:k%5?0x963624:cream,0,LINEN,[0,k*1.88,0],5)
    }
  }
}
function steam(parent,clock,f){
 const verts=[];
 for(let i=0;i<32;i++){
   const [x,z]=f.at(i%3?.908:1.542,i%3?1.944:.724);
   verts.push(x,Y+(i%3?1.136:1.309),z)
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{time:clock},vertexShader:`
    varying float life;
    uniform float time;
    void main(){
      float a=float(gl_VertexID);
      float p=fract(time*(.409+.087*cos(a*3.1))+a*.38197);
      vec3 q=position+vec3(.039*sin(a*15.)+.097*sin(5.92*p+a*.16)*p,.047+.57*p,.042*sin(6.74*a)+.035*sin(7.8*p+a*.67));
      life=.087*sin(p*3.14159);
      vec4 v=modelViewMatrix*vec4(q,1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp((30.+127.*p)/max(.1,-v.z),1.,117.);
    }`,fragmentShader:`
    varying float life;
    void main(){
       float d=length(gl_PointCoord-.5)*2.;
       gl_FragColor=vec4(.82,.89,1.,life*(1.-smoothstep(.02,1.,d)));
    }`});
 const m=new T.Points(geo,mat);m.name='Last Bowl · rising steam';m.frustumCulled=false;m.renderOrder=4;parent.add(m);
}
function pricing(work,id,prices,f,y,w,h,d){
 return prices.map(rate=>{
   const q=work.craft(id+' · '+rate,y,54);
   q.sign(f.at(-w/2,d),f.at(w/2,d),y,h,'rate'+rate,.996);q.finish();
   return q.group
 })
}
export function kitchens(work,plan,clock){
 const o=work.craft('Sapphire · Last Bowl / the end of the shift',Y,86);
 const f=axis(plan.lobby[3],plan.lobby[2]),a=f.angle;
 const p=(x,h,z)=>point(f.at(x,z),Y+h);
 const box=(x,y,z,w,h,d,c,power=0,k=STEEL)=>o.box(...p(x,y,z),w,h,d,c,power,k,a);
 const post=(x,y,z,h,r,c,power=0,k=BRASS)=>o.post(p(x,y,z),p(x,y+h,z),r,c,power,k,r,10);
 const {drum,hoop,orb}=o;
 o.lamp(...p(.81,2.383,1.984),pearl,1.873,1.092);
 o.lamp(...p(-1.21,2.901,1.438),0xff8861,1.396,1.172);
 o.lamp(...p(-1.71,1.428,.71),0x7ddcff,1.442,1.819);
 o.lamp(...p(1.021,1.76,.62),honey,1.668,1.121);
 o.lamp(...p(-.26,3.366,3.109),ice,1.606,1.738);
 // A shallow angled galley uses the solid bay between the mural and lift.
 box(0,1.573,.231,4.341,3.146,.328,berry,0,WOOD);
 box(0,1.62,.414,4.27,1.596,.05,0x325054);
 box(0,.471,.55,4.381,.921,.716,wood,0,WOOD);
 box(0,.937,.551,4.42,.085,.774,steel);
 for(let i=-10;i<=10;i++){
   for(let j=0;j<3;j++)box(i*.19,1.076+.19*j,.448,.18,.181,.026,(i+j)%3?0x517167:0x345459);
 }
 for(let k of sides){
   box(k*2.103,1.694,1.107,.139,3.387,1.88,wood,0,WOOD);
   box(k*2.102,1.394,2.061,.152,2.763,.061,bronze,.121,BRASS);
   box(k*2.098,1.324,2.098,.042,2.562,.039,pearl,1.009);
   box(k*2.081,.174,1.087,.213,.334,2.017,black,0,GRILLE);
   post(k*1.63,3.12,1.667,2.251,.033,bronze);
   post(k*.844,3.12,.578,2.2,.019,brass);
 }
 box(0,3.012,1.139,4.628,.298,2.259,black,0,GRILLE);
 box(0,3.161,1.161,4.712,.068,2.298,bronze,.032,BRASS);
 box(0,3.203,1.157,4.543,.044,2.219,honey,.881);
 box(0,2.854,1.163,4.414,.031,2.144,wood,0,WOOD);
 label(o,f,'galley',Y+3.022,3.199,.827,2.283,1.31);
 for(let i=-4;i<=4;i++){
    box(i*.479,2.733,1.813,.456,.252,.074,i%2?berry:0x572732,0,LINEN);
    box(i*.479,2.624,1.813,.459,.021,.085,i%2?cream:brass,.186,LINEN)
 }
 for(let k of sides){
   for(let i=0;i<3;i++){
     const x=k*(1.344+i*.262),y=2.261-(i%2)*.151;
     post(x,y,1.709,2.861-y,.009,bronze);
     drum(...p(x,y+.068,1.715),.087,.166,bronze,.048,BRASS,14,.058);
     orb(...p(x,y-.043,1.715),.061,.089,.062,pearl,1.872,STEEL,null,12)
   }
 }
 // Upper cupboards, strip lighting and a stack of used bowls.
 for(let i=0;i<3;i++){
   const h=1.601+i*.404;
   box(.206,h,.559,3.572,.043,.376,wood,0,WOOD);
   box(.206,h+.019,.747,3.577,.022,.033,brass,.118,BRASS);
   box(.206,h-.033,.714,3.441,.021,.028,pearl,.971);
   for(let j=0;j<14;j++){
     const x=-1.332+.224*j,seed=i*49+j*29+17;
     if(j===2+i||j===9-i*2)continue;
     if(i===0&&j>6){
       for(let k=0;k<3;k++){
         const v=1.631+k*.049;
         drum(...p(x,v+.047,.635),.048,.088,k===0?celadon:cream,.042,STEEL,12,.096);
       }
     }else{
       const H=.106+.146*(.5+.5*Math.sin(seed));
       drum(...p(x,h+.031+H/2,.631),.064,H,[cream,celadon,berry,steel][seed%4],.047,STEEL,10);
       drum(...p(x,h+.042+H,.631),.066,.029,brass,.034,BRASS,10);
       drum(...p(x,h+.03+H*.59,.631),.0646,.031,cream,.119,LINEN,10)
     }
   }
 }
 // Soup pot and separate blue-bound pan. The sign is enamel, the ticket
 // lid and two heat lamps have depth when viewed from over the counter.
 for(let k of sides){
    const x=1.131+k*.413,r=k>0?.231:.152;
    drum(...p(x,1.019,.723),r+.044,.046,black,0,STEEL,16);
    hoop(...p(x,1.054,.723),r,.016,honey,1.281,BRASS,undefined,18);
    drum(...p(x,1.164,.723),r,.237,k>0?steel:celadon,.081,STEEL,22);
    drum(...p(x,1.285,.723),r-.009,.006,0x9e4732,0,FLUID,20);
    hoop(...p(x,1.28,.723),r,.013,alloy,.116,BRASS,undefined,24);
    if(k<0){
      box(x-.31,1.221,.741,.372,.051,.068,black);
      for(let j=0;j<10;j++)box(x-.433+.019*j,1.222,.741,.014,.053,.072,0x4593c1,.183,LINEN);
    }
 }
 box(0,.503,1.902,4.324,.943,.633,0x31444a,0,WOOD);
 box(0,.129,1.938,4.336,.139,.686,black,0,GRILLE);
 for(let i=-17;i<=17;i++)box(i*.118,.559,2.216,.071,.713,.076,i%3?0x70402e:wood,0,WOOD);
 box(0,.962,1.921,4.478,.079,.766,brass,.085,BRASS);
 box(0,1.021,1.911,4.497,.071,.773,0x593836,0,MARBLE);
 box(0,.904,2.302,4.293,.031,.021,honey,.927);
 for(let x of [-1.952,-.574,.417,1.966])box(x,.538,2.265,.047,.703,.027,brass,.169,BRASS);
 box(-1.048,1.371,2.086,1.043,.431,.117,ink,0,GRILLE);
 box(-1.048,1.129,2.046,.312,.201,.073,brass,.051,BRASS);
 box(-.991,1.094,1.986,.592,.066,.254,navy);
 const panel=axis(f.at(-1.585,2.159),f.at(-.511,2.159));
 const prices=pricing(work,'Sapphire · menu',[8,5],panel,Y+1.371,1.001,.399,0);
 for(let i=0;i<6;i++)box(-.34+i*.048,1.071,2.124,.026,.031,.045,i<4?bronze:ice,i<4?.016:.688);
 for(let j=0;j<4;j++)porcelain(o,...p(-1.771,1.06+j*.058,1.936),.164);
 for(let i=0;i<2;i++){
    const x=.909+i*.653;
    box(x,1.068,1.934,.579,.024,.487,wood,0,WOOD);
    porcelain(o,...p(x,1.086,1.956),.149,true);
    for(let j=0;j<2;j++)o.post(p(x-.234+j*.024,1.095,1.783),p(x-.191+j*.025,1.095,2.122),.006,cream,0,WOOD,.009,6)
 }
 for(let k=0;k<2;k++)cup(o,...p(.108,.993+.068,1.821+k*.244));
 const [x,z]=f.at(0,2.115),staff=f.at(.16,1.271);
 plan.bridge.rect(f,0,1.221,4.441,2.257);
 plan.bridge.rect(f,0,.19,4.477,.421);
 plan.api.kitchen={x,z,a,staff};
 box(.417,1.068,2.042,.378,.02,.407,bronze,0,BRASS);
 o.shade(x,z,1.241,1.029);steam(o.group,clock,f);
 o.finish();
 const take=work.craft('Last Bowl · served',Y,46);
 take.lamp(...p(-.068,2.117,2.062),pearl,2.177,1.047);
 porcelain(take,...p(.417,1.075,2.042),.148,true);
 take.finish();
 // The six meal chits use a second strip below the public price board.
 // They belong to tonight's shift, independent of the council vote.
 const bar=work.craft('Last Bowl · order rail',Y,61);
 bar.box(...p(0,.793,2.308),3.438,.088,.047,ink,0,STEEL,a);
 bar.box(...p(0,.762,2.334),3.479,.019,.029,brass,.47,BRASS,a);
 bar.finish();
 const details=['bread','covered','hot'].map((name,state)=>{
   const tickets=work.craft('Last Bowl · '+name,Y,49);
   for(let j=0;j<6;j++){
      const X=(j-2.5)*.498;
      const Y=.608+.025*Math.sin(5.11*j);
      const note=(u,v,w,h,d,k,c,b=0)=>tickets.box(...p(X+u,Y+v,2.34+w),h,d,k,c,b,LINEN,a);
      note(0,0,0,.249,.322,.019,cream);
      note(0,.083,.013,.247,.043,.009,state===0?0xc55226:state===1?0x4263b0:celadon,.12);
      note(0,.153,.017,.08,.059,.015,brass,.082);
      for(let n=0;n<4;n++)note(-.024,.028-n*.037,.013,.124-(.018*(j+n)%.04),.01,.01,navy);
      note(.077,-.088,.014,.048,.048,.01,state===2?0x156049:0xa85934);
      note(0,.213,.013,.193,.024,.017,state===2?0x82ffbf:state===0?honey:ice,1.297)
   }
   tickets.finish();
   return tickets.group
 });
 return (state,run)=>{
   const slip=run?.arrivals?run.arrivals===2?2:run.first==='crew'?0:1:-1;
   for(let i=0;i<3;i++)details[i].visible=details[i].visible&&i===slip;
   prices[0].visible=prices[0].visible&&state.result!==2;
   prices[1].visible=prices[1].visible&&state.result===2;
   take.group.visible=take.group.visible&&state.redemption===2
 }
}

export function ticketKiosk(work){
 const y=berth.floor,f=axis([44.912,-9.249],[44.912,-10.982]);
 const o=work.craft('Old Port · ferry ticket clip',y,66);
 const p=(x,h,z)=>point(f.at(x,z),y+h),a=f.angle;
 const box=(x,h,z,w,H,d,c,k=STEEL,g=0)=>o.box(...p(x,h,z),w,H,d,c,g,k,a);
 o.lamp(...p(0,1.666,1.127),pearl,1.834,1.353);
 o.lamp(...p(-.68,2.62,.687),ice,1.006,1.26);
 for(let k of sides){
   box(k*.791,1.666,0,.065,.811,.067,bronze,BRASS);
   box(k*.73,1.68,0,.025,.701,.071,honey,BRASS,.783)
 }
 box(0,2.061,0,1.817,.068,.216,brass,BRASS);
 box(0,2.078,.092,1.696,.013,.073,pearl,BRASS,.891);
 box(0,1.72,0,1.493,.604,.083,navy);
 box(0,1.456,.058,1.563,.041,.132,brass,BRASS);
 // Low brass punch, with a roll under the fare instead of a full-height
 // sheet running through the sign. Both rails are visible from the wharf.
 for(const k of sides){
   box(k*.287,1.362,.106,.049,.147,.184,bronze,.038,BRASS);
   box(k*.287,1.365,.222,.024,.111,.03,honey,.192,BRASS)
 }
 o.round(...p(0,1.348,.194),.621,.146,.156,.022,0x1f3746,.147,STEEL,a);
 box(0,1.342,.274,.49,.066,.013,bronze,.192,BRASS);
 box(0,1.346,.284,.453,.03,.015,black);
 for(let i=0;i<3;i++)box(.27,1.323+i*.024,.277,.025,.012,.009,i===2?0x6ee6ba:steel,i===2?.789:.06);
 for(let i=-11;i<=11;i++)box(.019*i,1.315,.296,.012,.029,.026,alloy,.088,STEEL);
 box(0,1.392,.274,.433,.008,.013,cream,.488,STEEL);
 o.finish();
 const prices=pricing(work,'Old Port · fare',[4,1],f,y+1.744,1.348,.533,.059);
 const ticket=work.craft('Starling · hand-stamped ticket',y,48);
 const foil=(u,h,w,H,c,k=.123,s=.304)=>ticket.box(...p(u,h,s),w,H,.003,c,k,LINEN,a);
 ticket.box(...p(0,1.221,.296),.386,.256,.009,0xffe3a9,.373,LINEN,a);
 foil(0,1.099,.383,.012,berry);
 ticket.sign(f.at(-.174,.31),f.at(.174,.31),y+1.25,.091,'aboard',.706);
 for(let i=-8;i<=8;i++)foil(.021*i,1.186,.013,.004,0x9b6931);
 for(let i=0;i<26;i++){
   const h=(i%7?.033:.046);
   foil(-.15+i*.007,1.15,.002+(i%4)*.0006,h,ink,.068)
 }
 for(let i=0;i<2;i++)foil(.104,1.159-i*.016,.101-.036*i,.006,0x3a5261);
 for(const k of sides)for(let i=0;i<6;i++)foil(k*.182,1.127+.031*i,.008,.014,bronze);
 ticket.hoop(...p(.119,1.15,.312),.035,.004,berry,.21,LINEN,[0,a,0],20);
 ticket.post(p(.111,1.139,.316),p(.134,1.164,.316),.004,berry,.26,LINEN);
 ticket.post(p(.111,1.139,.316),p(.102,1.15,.316),.004,berry,.26,LINEN);
 ticket.finish();
 return state=>{
   prices[0].visible=prices[0].visible&&state.result!==1;
   prices[1].visible=prices[1].visible&&state.result===1;
   ticket.group.visible=ticket.group.visible&&state.redemption===1
 }
}
