import {Mill,teal,dark,iron,glaze,copper,brass,patina,walnut,clay,burgundy,rose,pale,ivory,pearl,ice,cyan,mint,
 flat,metal,wood,ceramic,cloth,print,glass,light,porcelain,grill,bright,S,tau,PI,nudge} from './nursery-base.js';
import {green,frond,clump,pot,tendril,blossom,shadow} from './nursery-grove.js';
import {downlamp} from './nursery-shell.js';
import {random} from './sky.js';

const {sin,cos,min,max,abs}=Math;
const plank=0x8b4632,cedar=0xb06b44,soot=0x301e23,milk=0xf3dba6,pickled=0x508674;
export const deskX=6.061,sel=[-.452,0,.452],counterY=1.0785;
const material=[clay,teal,0xddac7b,0x547075,burgundy,0xc96142];
export function can(o,x,y,z,size,style=0){
  const c=material[style%6],r=.119*size,h=.22*size;
  o.turn(x,y,z,[[r*.76,0],[r,h*.13],[r,h*.672],[r*.728,h*.841],[r*.42,h*.896],[r*.41,h],[r*.31,h]],c,ceramic,16,'y');
  o.ring(x,y+.111*size,z,r,.0081*size,brass,metal,16,5,'y');
  o.pipe([[x+r*.77,y+h*.162,z],[x+r*1.19,y+h*.26,z],[x+r*1.39,y+h*.69,z],[x+r*.68,y+h*.792,z]],.012*size,brass,metal,9,6);
  o.pipe([[x-r*.67,y+h*.28,z],[x-r*1.38,y+h*.48,z],[x-r*1.82,y+h*.926,z],[x-r*2.17,y+h*1.084,z]],.033*size,c,ceramic,9,7,.013*size);
  o.cylinder(x,y+h,z,r*.363,.024*size,brass,metal,15)
}
function jar(o,x,y,z,r,h,c,small=false){
 const n=small?8:14;
 o.cylinder(x,y+.47*h,z,r,h*.923,c,ceramic,n);
 o.cylinder(x,y+.96*h,z,r*1.03,.079*h,copper,metal,n);
 o.cylinder(x,y+.53*h,z,r*1.011,h*.29,milk,flat,n);
 if(!small){
   o.ring(x,y+.148*h,z,r,.004,milk,metal,15,4,'y');
   o.cylinder(x,y+h+.014,z,r*.23,.03,brass,metal,9);
   o.box(x,y+h*.51,z+r,.06,.012,.008,soot,flat)
 }
}
function cabinet(o,d,x,y,z,n,m,dx,dy,size=1){
 o.box(x,y+m*dy*.5,z,n*dx+.134,m*dy+.119,.548*size,soot,wood);
 for(let j=0;j<n;j++){
   const xx=x+(j-(n-1)*.5)*dx;
   for(let k=0;k<m;k++){
     const yy=y+(k+.5)*dy;
     const pull=((j*23+k*7)%11===0?.081:.02)*size;
     o.box(xx,yy,z+.256*size+pull,dx-.027,dy-.021,.139*size,(j+k*3)%7===0?plank:walnut,wood);
     const v=z+.324*size+pull;
     d.box(xx,yy+.043*size,v+.008,dx*.426,.062*size,.019,brass,metal);
     d.box(xx,yy+.043*size,v+.018,dx*.336,.041*size,.006,milk,cloth);
     d.box(xx,yy-.038*size,v+.018,.081*size,.055*size,.037,iron,metal);
     d.rail([xx-.052*size,yy-.043*size,v+.037],[xx+.052*size,yy-.043*size,v+.037],.011,brass,metal,5);
   }
 }
 for(const k of [0,m]){
    o.box(x,y+dy*k,z+.043,n*dx+.145,.068,.677*size,plank,wood);
    o.box(x,y+dy*k-.028,z+.358*size,.91*n*dx,.013,.092,brass,metal)
 }
}
function banner(o,x,y,z,id,w,h){
 o.box(x,y,z,w+.099,h+.081,.085,soot,wood);
 o.box(x,y,z+.063,w+.056,h+.061,.038,brass,metal);
 o.sign(id,x,y,z+.086,w,h,1.019);
}
function rack(o,d,x,y,z,count,r,dice){
 const span=r*count+.094;
 o.box(x,y+.805,z,span,1.647,.22,soot,wood);
 for(const s of S)o.box(x+s*(span-.081)/2,y+.796,z+.168,.052,1.757,.476,copper,metal);
 for(let j=0;j<4;j++){
   const h=y+j*.521;
   o.box(x,h,z+.15,span,.053,.482,cedar,wood);
   if(j===3)continue;
   o.box(x,h+.451,z+.335,span-.173,.019,.039,bright(pale,1.412),light);
   for(let k=0;k<count;k++){
     const xx=x+r*(k-(count-1)*.5);
     const c=material[(j*2+k*5)%6];
     if((j+k*3)%4===3){
       o.box(xx,h+.19,z+.209,r*.887,.32,.221,clay,cloth);
       d.sign(4+(j+2*k)%3,xx,h+.196,z+.329,r*.624,.28,1.006)
     }else{
       jar(o,xx,h+.028,z+.241,.096+.029*dice(),.257+.138*dice(),c,true)
     }
   }
 }
}
function workroom(o,d,plants,shadows,dice){
 // Apothecary drawers, a specimen library, an elevated catwalk, a potting
 // area and an assorted run of jars. No interior is painted onto a pane.
 for(let j=0;j<2;j++){
   const u=2.973+4.121*j;
   cabinet(o,d,u,.127,-5.662,7,5,.533,.316,1.094);
   rack(o,d,u,1.802,-5.692,9,.415,dice);
   for(let k=0;k<3;k++)banner(o,u-1.194+k*1.196,4.281,-5.768,15+(k+2*j)%4,.896,1.094);
   downlamp(o,u,3.633,-4.157,.263,ivory,1.82);
   const tX=j?9.077:1.314;
   o.box(tX,1.021,-3.149,.919,.112,4.582,cedar,wood);
   for(let k=0;k<5;k++){
     const v=-4.891+k*.82,s=.63+dice()*.187;
     o.box(tX,.518,v,.66,1,.119,plank,wood);
     pot(o,tX,1.091,v,.266,.367,material[k]);
     clump(plants,[tX,1.428,v],s,dice,(k+j)%3,10);
     if(k%2===0){
       const yy=3.086+.412*dice();
       pot(d,tX,yy,v,.213,.291,brass);
       tendril(plants,[tX,yy+.228,v+.219],1.113+.43*dice(),.103,dice);
       clump(plants,[tX,yy+.24,v],.464,dice,0,9);
       for(const b of S)o.rail([tX+.19*b,yy+.226,v],[tX,5.489,v],.0091,copper)
     }
   }
 }
 // rear counter, runner, ledger and spools
 const x=5.391,z=-3.143;
 o.box(x,1.021,z,4.394,.148,1.074,cedar,wood);
 o.box(x,.462,z,4.171,.913,.924,plank,wood);
 for(let j=-2;j<=2;j++){
    const u=x+.791*j;
    o.box(u,.497,z+.473,.735,.789,.094,walnut,wood);
    o.box(u,.486,z+.52,.561,.64,.058,soot,wood);
    d.disk(u+.183,.814,z+.581,.031,.05,brass)
 }
 o.box(x-.11,1.107,z,.79,.021,1.089,dark,cloth);
 can(d,x,1.132,z,1.57,1);
 for(let j=0;j<3;j++)jar(d,x-1.629+.29*j,1.11,z,.107,.209+.071*j,material[j]);
 for(let j=0;j<6;j++)d.profile(x+1.271,1.17+.109*j,z,.654,.083,.417,material[j],cloth,.099*sin(j*5));
 for(let j=0;j<4;j++){
   const u=3.391+j*1.193;
   downlamp(d,u,2.566,-2.637,.142,pale,2.981);
 }
 const yy=4.144;
 o.box(5.1,yy,-4.357,9.73,.163,1.414,teal);
 o.box(5.1,yy-.11,-3.693,9.743,.128,.228,copper);
 o.box(5.1,yy+.893,-3.686,9.543,.041,.053,brass);
 for(let j=0;j<21;j++)o.box(.429+j*.468,yy+.502,-3.706,.038,.951,.055,brass);
 for(let j=0;j<12;j++)if(j%3!==2){
   const u=.688+j*.81;
   pot(o,u,yy+.079,-4.148,.298,.352,dice()>.4?patina:plank);
   clump(plants,[u,yy+.403,-4.148],.982+.815*dice(),dice,j%3,11);
   if(j%2)tendril(plants,[u,yy+.419,-3.524],1.276,.151,dice);
 }
 for(const side of S){
   const u=5.1+side*3.886;
   for(const h of [1.078,2.293]){
     for(let j=0;j<3;j++){
       const a=u+(j-1)*.381;
       pot(d,a,h,.09,.149,.236,material[j+2],true);
       clump(plants,[a,h+.195,.09],.285+.317*dice(),dice,(j+1)%4,11);
       if(j===1)blossom(plants,[a,h+.482,.16],.115,.24,.634,side===1?1:2,.015,true)
     }
   }
   for(let j=0;j<4;j++){
     const a=u+(j-1.5)*.298;
     d.sign(4+j%3,a,1.293,.629,.248,.348,1.063);
     d.box(a,1.286,.592,.259,.369,.049,material[j],wood)
   }
   d.box(u,1.129,.701,1.382,.124,.039,plank,wood);
   for(let j=0;j<2;j++)d.box(u,1.112+.041*j,.723,1.38,.011,.014,brass,metal);
   banner(d,u,1.951,.408,11+(side===1?2:1),.539,.174)
 }
 const u=2.683;
 for(let j=0;j<3;j++){
   const v=.327+(j===1?.21:0);
   jar(d,u+j*.26,counterY,v,.106,.199+.081*j,[clay,glaze,patina][j]);
   const xx=u+j*.26;
   shadow(shadows,xx,1.083,v,.192,.201)
 }
 // Clerk's weighing scale with a suspended counterweight and needle.
 const xx=4.898;
 o.box(xx,1.131,.383,.613,.106,.459,iron,metal);
 o.box(xx,1.202,.375,.517,.043,.426,copper,metal);
 d.cylinder(xx,1.307,.401,.076,.216,brass);
 d.turn(xx,1.422,.401,[[.069,-.069],[.107,-.013],[.303,.04],[.304,.054],[.181,.036],[.08,.013]],brass,metal,26,'y');
 d.disk(xx,1.271,.611,.137,.063,brass,metal,25);
 d.disk(xx,1.271,.652,.119,.029,milk,ceramic,25);
 for(let j=0;j<=14;j++)d.radial(xx,1.271,.673,PI*(-.139+j/11),.077,.103,.005,.007,soot);
 d.radial(xx,1.271,.679,1.916,-.03,.092,.01,.01,burgundy);
 d.disk(xx,1.271,.681,.013,.021,copper);
 for(let k=0;k<7;k++){
   const a=tau*k/7,u=xx+.127*cos(a),h=1.498+.028*sin(a*3),v=.397+.117*sin(a);
   d.sphere(u,h,v,.062,[0xcc4724,0xeea347,0x972841][k%3],porcelain,12,1.217);
   d.rail([u,h+.056,v],[u+.007,h+.089,v-.01],.0046,dark,wood,5);
   for(let i=0;i<3;i++)frond(plants,u,h+.066,v,a+i*2.094,.077,.007,.023,.017,green[2][(k+i)%5],.026,5,.002)
 }
 for(let j=0;j<2;j++){
    const u=xx+.078*j-.051;
    d.sphere(u,1.593,.4,.076,j?0xff7a2a:0xf14734,ceramic,12,1.23);
    for(let i=0;i<4;i++)frond(plants,u,1.67,.402,j+i*1.571,.089,.016,.024,.016,green[2][(i+j)%6],.018,5,.002)
 }
 shadow(shadows,xx,1.082,.392,.498,.391);
 can(d,7.522,1.082,.286,1.24,1);
 // A leather-bound, open accession ledger with a slipped-in stem.
 const u0=3.86;
 shadow(shadows,u0,1.08,.379,.503,.325);
 d.profile(u0,1.092,.379,.672,.022,.441,burgundy,wood,.0);
 for(let s of S){
    const c=u0+s*.157;
    d.box(c,1.108,.379,.306,.024,.419,milk,cloth);
    for(let j=0;j<8;j++){
      d.box(c,1.121,.238+j*.035,.269,.0014,.0014,0xb88462);
      for(let k=0;k<5+j%3;k++)for(let q=0;q<5;q++){
        const u=c+.103-k*.034-.0057*q,z=.2437+j*.035+.0013*sin(k+j+q);
        const h=.001+.0048*(.51+.49*cos(2.9*q+j-k));
        d.rail([u,1.122,z],[u-.004,1.122,z+h],.00088,soot,flat,4)
      }
    }
    d.box(c,1.122,.516,.204,.0014,.004,clay)
 }
 d.rail([3.327,1.09,.296],[3.434,1.09,.661],.011,brass,metal,8);
 d.rail([3.328,1.09,.296],[3.313,1.09,.258],.011,iron,metal,8);
 d.rail([3.434,1.09,.661],[3.442,1.09,.688],.011,burgundy,ceramic,8);
 d.box(u0,1.124,.391,.021,.007,.528,0x372228,wood);
 for(let j=0;j<9;j++)d.ring(u0,1.129,.197+j*.047,.016,.00172,brass,metal,14,5,'z');
 for(const e of S){
   d.rail([u0+e*.037,1.124,.207],[u0+e*.269,1.124,.207],.0017,burgundy,flat,5);
   d.disk(u0+e*.307,1.118,.587,.004,.012,brass,metal,6)
 }
 d.profile(u0-.161,1.132,.557,.037,.005,.204,burgundy,cloth,.1);
 d.rail([u0-.15,1.125,.659],[u0-.15,1.10,.712],.002,brass,metal,6);
 d.sphere(u0-.15,1.091,.724,.012,patina,porcelain,9);
}
function press(stage,o,d,shadows){
 const x=deskX;
 const body=0x254150;
 // Mechanism occupies a single bench. Three lit envelopes, a machined
 // selector, an ejection slot and the horizontal delivery tray move together.
 o.box(x,1.146,.328,1.767,.132,.912,walnut,wood);
 o.box(x,1.549,.135,1.641,.874,.477,body,ceramic);
 o.box(x,1.589,.39,1.519,.829,.084,iron,metal);
 o.box(x,1.312,.517,1.589,.206,.37,patina,metal);
 o.box(x,1.289,.721,1.038,.137,.049,iron,metal);
 o.box(x,1.286,.75,.951,.086,.021,0x0d1118);
 for(const s of S){
    d.box(x+s*.794,1.575,.39,.054,.853,.116,brass,metal);
    d.box(x,1.633+s*.373,.45,1.604,.041,.063,brass,metal);
    for(const v of S)d.disk(x+.76*s,1.623+.285*v,.491,.021,.023,copper);
    d.disk(x+s*.659,1.297,.719,.075,.059,brass,metal,20);
    d.disk(x+s*.659,1.297,.752,.049,.04,bright(s<0?rose:ice,.93),light,20)
 }
 const packets=[];
 for(const [j,u]of sel.entries()){
   d.box(x+u,1.705,.436,.383,.542,.075,plank,wood);
   d.box(x+u,1.705,.477,.358,.505,.034,brass,metal);
   d.box(x+u,1.698,.507,.332,.479,.043,soot,wood);
   d.sign(4+j,x+u,1.699,.548,.294,.416,1.393);
   d.box(x+u,1.929,.565,.159,.027,.047,copper);
   const card=new Mill();
   card.box(0,0,0,.373,.021,.26,milk,cloth);
   const start=card.v.length;
   card.sign(4+j,0,0,.012,.364,.245,1.26);
   // Rotate the printed surface to face upwards, title towards the customer.
   for(let k=start;k<card.v.length;k+=3){
     const y=card.v[k+1];
     card.v[k+1]=card.v[k+2];card.v[k+2]=-y
   }
   const packet=stage.add(card,'envelope '+j,22);
   packet.userData.animated=true;packets.push(packet);
 }
 o.box(x,2.039,.233,1.748,.128,.631,walnut,wood);
 d.box(x,2.096,.255,1.811,.034,.673,brass);
 d.box(x,1.997,.548,1.36,.023,.043,bright(pale,1.331),light);
 banner(o,x,2.335,.416,9,1.361,.307);
 for(const s of S)o.box(x+s*.598,2.202,.379,.036,.256,.047,brass);
 o.box(x,1.147,.792,.88,.076,.472,iron);
 o.box(x,1.198,.786,.766,.037,.457,brass);
 for(const s of S)o.box(x+s*.391,1.231,.787,.027,.117,.45,copper);
 shadow(shadows,x,1.082,.388,1.034,.61);
 const carriage=new Mill();
 for(const s of S){
    carriage.box(s*.187,0,0,.014,.519,.031,bright(pale,1.864),light);
    carriage.box(0,s*.253,0,.379,.014,.031,bright(pale,1.864),light);
 }
 carriage.tri([-.06,-.321,.02],[.06,-.321,.02],[0,-.26,.02],bright(ivory,1.784),light);
 const selector=stage.add(carriage,'sliding key',36);
 selector.userData.animated=true;
 const shaft=new Mill();
 shaft.cylinder(0,0,0,.117,.111,brass,metal,20,'x');
 shaft.rail([.093,0,0],[.093,-.153,.164],.021,brass,metal,8);
 shaft.cylinder(.141,-.153,.164,.049,.123,burgundy,ceramic,14,'x');
 const crank=stage.add(shaft,'feed lever',43);
 crank.userData.animated=true;crank.position.set(x+.87,1.626,.223);
 return (state,t)=>{
   selector.position.set(x+sel[0]+.452*state.cursor,1.704,.588);
   crank.rotation.x=state.press*2*PI;
   for(let j=0;j<3;j++){
     const a=packets[j],page=state.press;
     a.visible=state.held===j&&page>.089&&state.pickup<1;
     const slide=max(0,min(1,(page-.09)*1.676));
     a.position.set(x+.04*state.pickup,1.254+.012*cos(slide*PI)+.128*state.pickup,.54+.347*slide+.062*state.pickup);
     a.rotation.x=.013-.082*(1-slide)-.421*state.pickup;
     a.scale.setScalar(1.-state.pickup**3);
   }
 }
}
export function shop(stage){
 const o=new Mill(),d=new Mill(),plants=new Mill(),shadows=new Mill(),dice=random(8663);
 workroom(o,d,plants,shadows,dice);
 const update=press(stage,o,d,shadows);
 stage.add(o,'seed library',154);
 stage.add(d,'tools, ledgers and specimen jars',41);
 stage.add(plants,'back bench & pots',64);
 stage.add(shadows,'counter shadows',41,true,2);
 return update
}
