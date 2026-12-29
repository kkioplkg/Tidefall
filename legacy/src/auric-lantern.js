import {Part,PI,tau,S,lerp,lamp,nudge,footprint,iron,ink,night,slate,alloy,silver,bronze,copper,brass,
 sandstone,stone,cream,enamel,teak,indigo,orange,peach,gold,pearl,sky,mint,ice,rose,lavender,
 metal,timber,concrete,tile,glazing,light,grate,glass,lampGlass,facade,leaf} from './auric-kit.js';
const {cos,sin,hypot,max,min,abs}=Math;
const spruce=0x183636,linen=0xe2d6b5,leather=0x542e24;
const volumes=[0x8e5258,0xb4684e,0xac9568,0xac7939,0x477579,0x832d3a,0xa5aaa0,0x456060,0x2b404f,0xb6854a,0x572633];
const Y=[2.452,6.562,10.672];
function collection({h,q,d,g,bulb},s,floor){
 const y=Y[floor],Z=-4.816;
 const x=s*(floor===0?6.313:6.058);
 h.box(x,y+1.753,Z-.216,8.296,3.493,.427,leather,timber);
 h.led(x,y+3.461,Z+.189,7.936,.127,.224,gold,.779);
 // Closed cabinets break up open stacks. Each shelf receives its own
 // set of folios, with different depths and colours by collection.
 for(let j=-2;j<=2;j++){
    const u=x+j*1.601;
    q.box(u-.799,y+1.749,Z+.207,.102,3.496,.538,teak,timber);
    if((j+floor*3+s)%5===0){
       q.box(u,y+1.728,Z+.319,1.424,3.324,.265,spruce,timber);
       d.box(u+.528,y+1.614,Z+.494,.044,.373,.079,brass);
       for(let k=0;k<5;k++)d.box(u,y+.53+k*.591,Z+.475,1.112,.093,.052,alloy,grate);
       continue
    }
    for(let k=0;k<6;k++){
      const H=y+.184+k*.526;
      q.box(u,H,Z+.293,1.559,.071,.533,teak,timber);
      const a=abs(13+floor*21+k*7+j*17+3*s);
      if((a*3)%23===7)continue;
      let l=-.709;
      const end=.546-(a%7===2?.51:.0);
      for(let b=0;l<end;b++){
         const n=(a*13+b*7+b*b*3+11*j*j)%139;
         const w=.114+.079*(n%7),Hb=.246+.026*(n%8),e=min(w,.705-l);
         d.box(u+l+e*.5,H+.037+Hb*.5,Z+.26,e-.019,Hb,.338+(n%6)*.029,volumes[(n*23+a)%11],timber);
         if(n%7===2)d.box(u+l+e*.5,H+.097,Z+.497,e*.824,.027,.031,brass);
         l+=e
      }
    }
 }
 const desky=y+.847;
 for(let j=0;j<3;j++){
    const u=s*(4.39+2.527*j);
    const counter=floor===0&&s<0,v=counter?-1.417:-1.993;
    const width=counter?2.496:2.081;
    q.box(u,desky,v,width,.137,.862,teak,timber);
    q.box(u,desky-.44,v+.241,width-.157,.763,.143,counter?spruce:leather,timber);
    for(let k of S)q.box(u+k*(width*.5-.137),desky-.451,v,.112,.881,.663,bronze);
    if(counter){
      q.box(u-.284,desky+.317,v,.587,.379,.174,slate);
      d.led(u-.284,desky+.364,v+.098,.377,.035,.038,mint,.757)
    }else{
      q.box(u-.51,desky+.108,v,.617,.068,.367,linen,timber);
      d.box(u-.49,desky+.157,v,.431,.044,.321,0xb47b58,timber);
      q.box(u+.084,y+.52,v-1.073,.644,.127,.537,enamel,timber);
      q.box(u+.084,y+.812,v-1.267,.654,.593,.128,spruce,timber);
      d.box(u+.084,y+.258,v-1.073,.118,.496,.126,brass);
    }
    q.box(u+.651,desky+.333,v+.118,.051,.562,.05,brass);
    q.box(u+.605,desky+.687,v+.131,.664,.185,.328,enamel);
    q.led(u+.605,desky+.596,v+.137,.581,.081,.34,pearl,1.76);
    bulb(u+.354,desky+.57,v+.531,peach,1.727,2.745,1.861,2.47)
 }
 bulb(x,y+2.517,-3.512,gold,2.517,7.994,4.67,3.488);
 bulb(x+s*2.623,y+2.248,-3.382,peach,2.044,4.2,3.72,2.93);
}
function floorPlate({h,q,g,d,bulb},i){
 const y=Y[i],span=10.853;
 h.podium(footprint(0,-2.958,span*2,7.364,.963),y-.31,.303,slate,stone,tile);
 for(let s of S){
   const u=6.24*s;
   if(i>0){
     h.box(u,y-.071,.931,8.882,.423,1.163,alloy);
     h.led(u,y-.112,1.536,8.79,.079,.071,mint,1.433);
     q.box(u,y+.381,1.351,8.437,.085,.132,alloy);
     for(let k=0;k<9;k++)d.box(s*(2.335+1.009*k),y+.173,1.35,.036,.492,.045,brass)
   }
   h.box(u,y+3.729,-1.924,8.944,.134,4.84,leather,timber);
   q.led(u,y+3.617,-1.275,8.462,.14,.13,peach,.857);
   h.box(u,y+3.776,.313,8.441,.471,.309,spruce);
   g.plane([s*1.794,y+.07,.218],[s*10.765,y+.07,.218],[s*10.765,y+3.79,.218],[s*1.794,y+3.79,.218],silver,glass);
   for(let j=0;j<=5;j++){
      const x=s*(1.816+j*1.79);
      q.box(x,y+1.917,.33,.124,3.86,.226,enamel);
   }
   if(i===0){
     q.box(u,y+.14,.31,8.906,.267,.587,bronze);
     h.led(u,y+.208,.627,8.539,.077,.087,peach,1.213)
   }
 }
}
function bookRoof({h,q,d,g,bulb}){
 // Three offset folded eaves wrap the reading rooms, each connected
 // to the rear wall by a ridge, rafters and a continuous underside.
 function panel(a,b,U,V,t,c,edge){
    const r=(p,v)=>[p[0],p[1],v];
    const u=[a[0],a[1]+t],v=[b[0],b[1]+t];
    h.q(r(a,V),r(b,V),r(b,U),r(a,U),c,timber);
    h.q(r(u,V),r(v,V),r(v,U),r(u,U),slate,metal);
    for(const d of [U,V])h.q(r(a,d),r(b,d),r(v,d),r(u,d),edge,metal);
    for(const [x,y]of [[a,u],[b,v]])h.q(r(x,U),r(y,U),r(y,V),r(x,V),bronze);
 }
 for(let a of S){
   h.box(a*10.938,8.56,-1.442,.852,16.78,3.465,spruce);
   h.box(a*10.938,9.961,.167,.486,14.003,.549,alloy);
   h.led(a*10.938,9.94,.459,.111,13.902,.133,mint,1.397);
   for(let j=0;j<3;j++){
     const v=2.296+j*.84,t=16.309+j*1.067;
     const d=12.323+.58*j;
     const P=[0,t],Q=[a*d,t+3.313+1.286*j];
     panel(P,Q,v,-10.793-j*.911,.308,j===0?teak:spruce,j===2?linen:alloy);
     h.trim([0,t+.041,v+.04],[Q[0],Q[1]+.041,v+.04],.098,lamp(j===0?pearl:mint,j===1?1.421:2.127),light);
     if(j>0){
       const prev=[a*(d-.58),t-1.067+3.313+1.286*(j-1)+.308];
       const u=v-1.22;
       h.q([0,prev[1]-3.313-1.286*(j-1),u],[...prev,u],[...Q,u],[...P,u],enamel,glazing);
       h.q([...prev,u],[...prev,-10.397],[...Q,-10.397],[...Q,u],ink,grate);
       h.q([0,t-.759,-10.397],[...prev,-10.397],[...Q,-10.397],[...P,-10.397],iron);
       for(let s=1;s<=16;s++){
         let w=s/16;
         q.trim([w*prev[0],t-.759+w*(3.313+1.286*(j-1)),u+.11],[w*Q[0],t+w*(3.313+j*1.286),u+.11],.099,brass)
       }
       if(j===2){
          for(let k=0;k<8;k++){
             let x=a*d*(k+.5)/8,Y=t+(k+.5)*5.885/8+.347;
             h.box(x,Y,-4.18,.122,.115,15.863,alloy);
             h.led(x,Y+.063,-9.611,.084,.035,4.438,mint,.83)
          }
       }
     }else{
       const t0=14.312,T=19.38;
       h.q([0,t0,-5.327],[a*11.28,t0,-5.327],[a*11.28,T,-5.327],[0,t,-5.327],spruce,tile);
       g.q([0,t0,.371],[a*11.073,t0,.371],[a*11.073,T,.371],[0,t,.371],silver,glass);
       h.q([a*11.07,t0,-10.657],[a*11.07,t0,.356],[a*11.07,T,.356],[a*11.07,T,-10.657],iron,grate);
       h.q([0,t0,-10.669],[a*11.134,t0,-10.669],[a*11.134,T,-10.669],[0,t,-10.669],bronze);
       h.box(a*5.551,14.332,-2.237,11.166,.263,6.45,bronze);
       for(let s=0;s<9;s++){
          const u=.716+s*1.214,H=t+u*3.313/d;
          h.box(a*u,(H+t0)*.5,.59,.114,H-t0,.539,brass);
          q.box(a*u,H-.094,-1.32,.149,.227,7.419,bronze);
          q.led(a*u,H-.233,-.814,.086,.091,5.217,pearl,.914);
          q.box(a*u,(H+t0)*.5,-4.361,1.039,H-t0-.17,.944,teak,timber);
          for(let k=0;k<5;k++)q.led(a*u,t0+.37+k*.321,-3.872,.873,.028,.064,peach,.783)
       }
     }
   }
   const v=[a*13.562,24.34,1.39],u=[a*8.215,3.127,1.39];
   h.beam(u,v,.452,.788,alloy);
   h.beam(nudge(u,-a*.158,.041,.425),nudge(v,-a*.158,.041,.425),.086,.081,lamp(mint,1.957),light);
   h.beam(nudge(u,a*.336,-.181,.034),nudge(v,a*.366,-.227,.034),.181,.661,bronze);
   h.trim([a*7.744,3.164,1.382],[a*11.496,8.684,1.382],.212,silver);
   h.box(a*8.213,2.572,.62,1.374,1.663,2.682,stone,concrete);
   bulb(a*8.116,16.642,-.131,gold,2.208,6.541,4.517,5.02)
 }
}
function pendant({h,q,d,bulb}){
 for(let s of S){
    const P=[0,17.668,2.197],Q=[3.576*s,11.482,2.197],R=[0,6.012,2.197];
    h.beam(P,Q,.34,.666,bronze);
    h.beam(Q,R,.34,.666,bronze);
    for(let [a,b] of [[P,Q],[Q,R]])h.trim(nudge(a,0,0,.357),nudge(b,0,0,.357),.075,lamp(pearl,2.124),light);
    for(let z of [.952,2.278]){
      h.trim([-s*.067,15.488,z],[s*2.451,11.499,z],.123,brass);
      h.trim([s*2.451,11.499,z],[s*.046,7.791,z],.123,brass);
    }
    h.box(s*1.816,9.384,-1.617,.319,14.138,4.829,spruce);
    h.led(s*1.816,10.587,.883,.07,11.217,.131,mint,1.372);
    q.box(s*1.431,4.332,.147,.101,3.839,.113,brass);
    q.box(s*.811,4.144,.107,1.176,3.386,.084,enamel,glazing);
    q.box(s*.381,4.097,.189,.048,.491,.089,brass);
    q.box(s*.226,4.107,.132,.083,3.374,.12,bronze);
    q.led(s*1.417,4.332,.219,.036,3.258,.039,gold,1.093);
    q.box(s*.85,2.601,.171,1.232,.158,.072,bronze)
 }
 q.box(0,4.587,-4.34,3.351,4.212,.723,spruce,timber);
 q.led(0,4.387,-3.963,1.863,.11,.089,peach,.865);
 bulb(0,4.643,-2.616,gold,2.431,2.309,3.771,3.87);
 const y=11.497;
 h.box(0,y,-2.527,3.301,11.023,.371,ink,grate);
 h.cylinder(0,14.961,1.494,.058,6.728,brass,metal,8);
 h.turn(0,y,1.594,[[.018,-3.023],[.413,-2.317],[1.528,-.297],[1.528,.297],[.413,2.317],[.018,3.023]],lamp(gold,1.784),lampGlass,8,'y');
 for(let j=0;j<8;j++){
    const a=j*PI/4;
    const v=u=>[cos(a)*u,0,1.594+sin(a)*u];
    const r=v(1.566),b=v(.468);
    for(let s of S){
      q.trim([r[0],y+.319*s,r[2]],[b[0],y+s*2.294,b[2]],.081,bronze);
      q.trim([r[0],y+.341*s,r[2]],[r[0],y,r[2]],.081,bronze)
    }
 }
 for(let s of S){
    q.cylinder(0,y+s*2.31,1.594,.493,.177,bronze,metal,8);
    h.cylinder(0,y+s*.281,1.594,1.561,.083,bronze,metal,8)
 }
 h.podium(footprint(0,1.446,9.127,4.027,.837),5.646,.376,enamel,slate);
 h.led(0,5.819,3.484,7.428,.087,.109,mint,1.643);
 h.box(0,7.027,3.013,6.791,1.93,.823,iron);
 h.labelRect(28,0,7.042,3.438,6.707,1.841,1.826);
 for(let i=-4;i<=4;i++)q.led(i*.88,5.633,1.914,.152,.039,2.331,pearl,1.426);
 bulb(0,6.457,3.747,mint,1.581,6.17,5.91,6.29);
 bulb(0,11.876,1.093,gold,2.58,5.241,7.927,6.454)
}
export function lantern(stage){
 stage.masonry(23.728,14.241,14.322,5.521,mint,spruce,alloy);
 for(let i=0;i<3;i++){
   floorPlate(stage,i);
   for(let s of S)collection(stage,s,i)
 }
 bookRoof(stage);pendant(stage)
}
