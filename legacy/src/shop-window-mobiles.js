// A handful of commissions. All pieces are fixed to the reveals or to
// ceiling lines. Their shadows and overlap change with the viewing angle.
import {lit,light,metal,timber,ink,brass,copper,tin,ivory,tau} from './north-engine.js';
const {sin,cos,min,hypot}=Math;
const ice=0xace7ea,apricot=0xf19577,glassBlue=0x4ea1bd,shellViolet=0x827fb4;
function ribbon(q,a,b,w,col,k=metal){
 const dx=b[0]-a[0],dy=b[1]-a[1],f=.5*w/hypot(dx,dy);
 const edge=(p,e)=>[p[0]-e*f*dy,p[1]+e*f*dx,p[2]];
 q.q(edge(a,1),edge(b,1),edge(b,-1),edge(a,-1),col,k)
}
function fin(q,x,y,H,turn,sign,small=false){
 const s=sin(turn),c=cos(turn),op=small?.77:1;
 const at=(u,v,t=.169)=>[x+sign*H*(u*c-v*s),y+H*(u*s+v*c),t];
 const nose=at(.832,.036,.149),chin=at(.705,-.089,.135);
 const gill=at(.365,.021,.246),back=at(.208,.236,.142),side=at(-.182,.011,.248),tail=at(-.716,-.038,.147);
 const belly=at(.143,-.197,.121);
 q.tri(back,nose,gill,lit(ice,.72*op),light);
 q.tri(gill,nose,chin,lit(0xfec886,.809*op),light);
 q.q(gill,chin,belly,side,lit(glassBlue,.63*op),light);
 q.tri(back,gill,side,lit(0x6febd7,.681*op),light);
 q.tri(side,belly,tail,lit(shellViolet,.471*op),light);
 q.tri(side,tail,back,lit(0x377996,.754*op),light);
 // The forked tail and two pectoral fins are separate facets.
 const upper=at(-1.099,.281,.122),lower=at(-1.069,-.323,.181),fork=at(-.896,-.027,.219);
 q.tri(tail,upper,fork,lit(apricot,.684*op),light);
 q.tri(tail,fork,lower,lit(0xf5bb8a,.769*op),light);
 const A=at(.147,.008,.262),B=at(-.529,.731,.232),C=at(-.352,.282,.257);
 q.tri(A,B,C,lit(0x7edeed,.798*op),light);
 q.tri(B,C,at(-.791,.612,.202),lit(0x656db1,.678*op),light);
 q.tri(at(.198,-.061,.224),at(-.446,-.438,.209),at(-.368,-.158,.217),lit(0x6cb9b5,.727*op),light);
 const [a,b]=at(.562,.054);
 q.disk(a,b,.217,.036*H,.026,ink,metal,7);
 if(!small){
   ribbon(q,A,B,.021,brass);
   ribbon(q,upper,tail,.02,brass);
   const knot=at(-.186,-.015,.253);
   ribbon(q,knot,gill,.014,ivory)
 }
 const X=x+sign*H*.059;
 ribbon(q,[X,y,.091],[X,3.018,.091],.009,tin)
}
export function flyingFish(q,w,key){
 const s=min(w*.348,.969),p=key%2?1:-1;
 fin(q,p*w*.112,1.963,s,.134,p);
 fin(q,-p*w*.292,2.429,min(.421,w*.164),-.081,p,true);
 fin(q,-p*w*.238,1.417,min(.467,w*.149),.067,p,true);
 for(let j=0;j<3;j++){
   const v=.989+.087*j;
   for(let i=0;i<6;i++){
      const t=k=>[w*(k/6-.5),v+.043*sin(2.43*k+j),.146+j*.024];
      ribbon(q,t(i),t(i+1),.023,j?0x438798:tin)
   }
 }
 for(let i=0;i<4;i++){
   const x=p*w*(.396+.023*sin(i*4.02)),r=.022+(i%2)*.021;
   q.disk(x,2.29+.149*i,.14,r,.035,lit(ice,.618),light,7)
 }
}
// The shipyard clock has only one other marine window. A solitary
// whale has its tail raised above the dock, with fluted brass pleats.
export function harbourWhale(q,w){
 const u=min(1.09,w*.273);
 const pt=(x,y,z=.154)=>[u*x,1.88+u*y,z];
 const rostrum=pt(-1.41,.193),lip=pt(-1.478,.068),crown=pt(-.699,.417,.124),
   head=pt(-.649,.159,.222),fluke=pt(.961,.412,.173),neck=pt(-.411,-.371,.169),
   shoulder=pt(-.296,.028,.245),belly=pt(.481,-.183,.132),ridge=pt(.387,.227,.188);
 q.tri(rostrum,crown,head,lit(0x57b4c8,.73),light);
 q.q(lip,rostrum,head,shoulder,lit(0x86cfd1,.733),light);
 q.q(crown,ridge,shoulder,head,lit(0x447a9e,.92),light);
 q.tri(shoulder,ridge,belly,lit(0x7966ab,.681),light);
 q.tri(lip,shoulder,neck,lit(0xd8c68b,.789),light);
 q.tri(shoulder,neck,belly,lit(0x80bfcc,.643),light);
 q.tri(ridge,belly,fluke,lit(glassBlue,.5),light);
 q.tri(ridge,pt(.473,.384),pt(.582,.242),0x819fbf);
 q.tri(fluke,pt(1.46,.549),pt(1.174,.263,.226),lit(ice,.721),light);
 q.tri(fluke,pt(.718,.811),pt(1.031,.731,.218),lit(0x679cd6,.829),light);
 q.tri(pt(-.482,-.096,.253),pt(.374,-.71,.191),pt(.019,-.191,.243),lit(0x88b4cb,.747),light);
 q.tri(pt(-.489,-.081,.247),pt(.374,-.71,.191),pt(-.094,-.542,.217),lit(0x337495,.865),light);
 for(let j=0;j<5;j++){
    ribbon(q,pt(-1.251+.132*j,.042-.003*j,.228),pt(-.773+.085*j,-.203-.027*j,.225),.017,copper)
 }
 for(let i=0;i<2;i++){
    const x=(i?1:-1)*u*.741;
    ribbon(q,[x,2.011,.089],[x,3.026,.089],.011,tin)
 }
 const [x,y]=pt(-.849,.128);
 q.disk(x,y,.224,.041,.023,ink,metal,8);
 q.disk(x-.011,y+.009,.241,.013,.008,ivory,metal,5);
 for(let j=0;j<3;j++){
    const a=pt(-.816,.466),b=pt(-1.063+j*.29,.816+.133*(j%2));
    ribbon(q,a,b,.013,brass);
    q.disk(...b,.046,.042,lit(0xffbb70,.914),light,7)
 }
}
function kite(q,x,y,r,sign){
 const pt=(u,v,d=.146)=>[x+r*(u+v*.224*sign),y+r*v,d];
 const A=pt(0,.843),B=pt(.681,-.032),C=pt(0,-1.085),D=pt(-.762,-.118),E=pt(0,0,.253);
 q.tri(A,B,E,lit(0xffb362,.819),light);q.tri(B,C,E,lit(0x4e7589,.91),light);
 q.tri(C,D,E,lit(0xde6553,.452),light);q.tri(D,A,E,lit(0x98ebd4,.628),light);
 for(const [x,y,z] of [A,B,C,D])ribbon(q,[x,y,z+.012],pt(0,0,.265),.017,brass);
 const P=pt(-.391*sign,-1.326),Q=pt(-.281*sign,-1.581);
 ribbon(q,C,P,.017,ivory);ribbon(q,P,Q,.017,ivory);
 q.tri(P,pt(-.617*sign,-1.24),pt(-.643*sign,-1.476),apricot);
 q.tri(P,pt(-.173*sign,-1.27),pt(-.105*sign,-1.496),apricot);
 ribbon(q,A,[A[0],3.031,.122],.014,tin)
}
export function flight(q,w,key){
 const p=key%2?1:-1;
 if(p>0){
    kite(q,w*.139,2.238,min(w*.341,.686),p);
    kite(q,-w*.269,2.069,min(w*.205,.423),-p)
 }else{
    q.disk(w*.171,2.041,.078,min(.589,w*.191),.023,lit(0xf97f5d,.618),light,22);
    kite(q,-w*.111,2.271,min(w*.272,.793),p);
    for(let j=0;j<4;j++){
       const x=w*(.076+.085*j);
       q.panel(x,1.425,.14,.026,.636,1,brass)
    }
 }
 for(let i=0;i<5;i++){
    const n=i%2?-1:1;
    q.panel(n*w*(.273+.033*cos(i*4.72)),2.627-.271*i,.099,w*(.198+.064*sin(2.31*i)),.043,1,lit(0xffbc7f,.361),light)
 }
 // Saw-tooth roofline of the docks, cut in two staggered strips.
 for(let i=0;i<7;i++){
    const a=w*(i/7-.5),b=a+w/7,y=1.166+.182*cos(2.16*i);
    q.q([a,.941,.224],[a,1.085,.224],[b,y+.136,.224],[b,.941,.224],0x273548,timber);
    q.panel((a+b)*.5,1.029,.235,w*.076,.034,1,lit(0xffb16d,.548),light)
 }
}
export function starMap(q,w,key){
 const band=key%5===4,flip=band?1:-1;
 const X=w*.42,H=min(.823,w*.331);
 const at=(x,y,z=.166)=>[X*x*flip,1.973+y*H,z];
 for(let i=0;i<28;i++){
   const a=i*tau/28,b=(i+1)*tau/28;
   const rim=v=>at(cos(v),sin(v),.118);
   ribbon(q,rim(a),rim(b),.024,brass);
   if(i%2===0)ribbon(q,rim(a),at(cos(a)*.932,sin(a)*.932,.121),.022,copper)
 }
 const packed=band?
   [[-.744,-.308],[-.583,.111],[-.274,-.042],[-.427,-.616],[.034,.711],[.579,.526],[.719,.097],[.18,.083],[.339,-.701]]:
   [[-.81,.011],[-.645,.448],[-.246,.537],[-.141,.128],[.233,-.373],[.474,.097],[.788,.149],[.511,-.347],[.174,-.65]];
 const stars=packed.map(([a,b],i)=>at(a,b,.193+.029*cos(i*2.132)));
 for(const [a,b] of [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6],[6,7],[7,4],[4,8]]){
    ribbon(q,stars[a],stars[b],.013,lit(0x77d5e5,.744),light)
 }
 for(let i=0;i<stars.length;i++){
    const [x,y,z]=stars[i];
    const r=i%3?.049:.071;
    q.disk(x,y,z,r,.043,lit(i%3?ice:band?0xff9f87:0xffce83,1.474),light,7);
    if(band&&!(i%3)){
       q.panel(x,y,z+.018,r*.37,r*4.093,1,lit(0xffbdad,1.073),light);
       q.panel(x,y,z+.018,r*3.866,r*.296,1,lit(0xffbdad,1.073),light)
    }
 }
 for(let i=0;i<31;i++){
    const x=sin(301*i+key)*.452*w,y=1.976+.912*cos(5.476*i),r=.014+.013*(i%3);
    q.panel(x,y,.103,r,r,1,lit(ice,.737),light)
 }
}
