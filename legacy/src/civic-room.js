import {axis,lerp,FORUM as Y,DECK} from './observatory-layout.js';
import {BRASS,STEEL,WOOD,MARBLE,CEILING,GRILLE,STONE,navy,black,carbon,ink,steel,bronze,brass,honey,pearl,ice,jade,alloy,indigo,wood,sides,TAU,point} from './observatory-material.js';
import {fern} from './observatory-objects.js';
export const CX=-180.18,CZ=-541.64;
const H=DECK-.36;
export function wash(o){
 o.lamp(CX,Y+3.63,CZ,0x91fdfa,2.98,3.667);
 o.lamp(-184.09,Y+3.071,-545.208,0xffbd69,2.24,3.17);
 o.lamp(-174.64,Y+2.884,-542.68,0xffae63,2.87,2.83);
 o.lamp(-181.23,Y+3.127,-552.47,0x67bdff,2.771,4.49);
 o.lamp(-191.8,Y+2.37,-547.4,0xe88b57,2.03,3.21);
 o.lamp(-168.384,Y+2.662,-539.27,0x9fddff,1.608,3.047);
 o.lamp(-170.81,Y+3.482,-532.85,0xffba75,2.374,3.481);
 o.lamp(-183.31,Y+2.84,-531.47,0x76bdff,1.98,3.217)
}
export function label(o,f,id,h,w,H,s,gain=1.08){
 const {box,sign}=o;
 box(...point(f.at(0,s),h),w+.107,H+.109,.133,black,0,STEEL,f.angle);
 for(let k of sides)box(...point(f.at(0,s+.07),h+k*(H/2+.031)),w+.102,.021,.018,brass,.17,BRASS,f.angle);
 sign(f.at(-w/2,s+.079),f.at(w/2,s+.079),h,H,id,gain)
}
function doors(o,plan){
 const {gold:f,forum}=plan,{box,skin}=o;
 const panel=(u,h,s,w,d,b,c,power=0,code=STEEL)=>box(...point(f.at(u,s),Y+h),w,d,b,c,power,code,f.angle);
 panel(0,5.27,-.119,5.488,4.442,.349,indigo,0,GRILLE);
 for(let i of sides){
   panel(i*2.1,1.58,-.087,1.315,3.18,.257,ink);
   panel(i*2.44,3.73,-.41,.436,7.46,.643,carbon,0,MARBLE);
   panel(i*2.324,3.62,-.756,.108,6.931,.086,brass,.119,BRASS);
   panel(i*2.328,3.622,-.806,.043,6.773,.018,honey,1.56);
   for(let j=0;j<7;j++)panel(i*(.921+.172*j),5.815,-.324,.071,3.43,.211,j%2===0?bronze:navy,0,BRASS);
   forum.rect(f,i*2.44,-.4,.536,.77);
 }
 label(o,axis(f.at(2.2,-.379),f.at(-2.2,-.379)),'sky',Y+3.734,3.394,.86,.115);
 panel(0,.003,-.969,3.733,.006,1.743,navy,0,STONE);
 for(let j=-6;j<=6;j++)panel(j*.249,.007,-.969,.014,.005,1.635,brass,0,BRASS);
 // The same external aperture serves two storeys, with a continuous sill.
 panel(0,7.62,.135,2.59,.471,.18,bronze,0,BRASS);
 for(const s of sides){
   const n=axis(f.at(s*2.734,0),f.at(s*2.734,-.3));
   skin(n.a,n.b,Y,H,bronze,0,BRASS)
 }
}
function windowBay(o,f,cold,first,last){
 const {glass,box,post,span,skin}=o;
 const tint=cold?ice:pearl;
 const e=(depth,h,height,thickness,c,p=0,mat=BRASS)=>span(f.at(-f.w*.5,depth),f.at(f.w*.5,depth),h,height,thickness,c,p,mat);
 skin(f.a,f.b,Y-.245,Y+.254,carbon);
 skin(f.a,f.b,H-.74,H+.055,navy,0,GRILLE);
 glass(f.a,f.b,Y+.24,H-.664,cold?0x6aa9fd:0xb9b8d3,cold?.13:.19);
 e(.021,Y+.098,.32,.228,bronze);
 e(-.079,Y+.281,.052,.191,tint,.831);
 e(-.021,H-.596,.31,.216,bronze);
 e(-.052,H-.773,.061,.217,tint,1.11);
 e(-.076,H-.069,.137,.23,brass,.083);
 e(-.236,Y+.881,.054,.09,brass,.094);
 e(-.236,Y+.842,.024,.092,bronze);
 const n=Math.max(1,Math.round(f.w/1.28));
 for(let j=0;j<=n;j++){
   const u=f.w*(j/n-.5);
   if(!j||j===n&&last){
      const w=(first&&!j||last&&j===n)?.209:cold?.071:.028;
      box(...point(f.at(u,-.064),Y+3.62),w,7.18,w+.029,cold?steel:bronze,0,BRASS,f.angle)
   }
   if(j===n&&!last)continue;
   post(point(f.at(u,-.117),Y+.202),point(f.at(u,-.239),Y+.869),.024,bronze,0,BRASS,.023,6);
   post(point(f.at(u,-.085),H-.645),point(f.at(u,-1.24),H-.138),.037,brass,.088,BRASS,.052,5);
   if(cold){
     for(let i=0;i<4;i++)box(...point(f.at(u,-.212),Y+.48+i*.065),.063-i*.009,.013,.052,ice,.508,STEEL,f.angle);
   }
 }
}
function ribs(o,f){
 const {box,skin,span,post}=o;
 const p=(x,y,z)=>point(f.at(x,z),Y+y);
 skin(f.a,f.b,Y-.12,H+.071,ink,0,CEILING);
 span(f.a,f.b,Y+.149,.298,.276,carbon,0,MARBLE);
 span(f.a,f.b,Y+.291,.031,.311,brass,.129,BRASS);
 span(f.a,f.b,H-.87,.117,.558,bronze,0,BRASS);
 span(f.a,f.b,H-.912,.026,.569,pearl,.916);
 const n=Math.ceil(f.w/2.649),w=f.w/n;
 for(let i=0;i<n;i++){
   const x=(i+.5)*w-f.w/2;
   box(...p(x,3.437,-.065),w-.074,6.12,.118,0x55333a,0,WOOD,f.angle);
   for(let s of sides){
     const a=x+s*(w/2-.059);
     box(...p(a,3.668,-.146),.082,7.34,.111,bronze,.025,BRASS,f.angle);
     post(p(a,5.31,-.255),p(a,7.358,-1.604),.091,bronze,0,BRASS,.154,4);
   }
   box(...p(x,4.891,-.164),w-.241,.085,.09,brass,.176,BRASS,f.angle);
   for(let j=-4;j<=4;j++)box(...p(x+j*(w-.29)/9,5.732,-.164),.049,1.461,.088,j%2?carbon:wood,0,WOOD,f.angle);
   box(...p(x,4.844,-.186),w-.338,.025,.099,honey,.971,BRASS,f.angle);
 }
}
function clerestory(o){
 const {box,hoop,drum,post}=o, x=CX,z=CZ;
 const at=(a,r,h)=>[x+r*Math.sin(a),h,z+r*Math.cos(a)];
 // A broad timber canopy thins down to paired bronze fins over each seat.
 for(let i=0;i<36;i++){
    const a=(i+.5)*TAU/36;
    for(let j=0;j<4;j++){
      const slope=.102+.18*j,w=.282+j*.224;
      box(...at(a,2.563+j*1.258,H-.334-.022*j*j),w,.167,1.243,j%2?0x713e2b:wood,0,WOOD,[slope*.233,a,0,'YXZ']);
    }
    if(i%3===0){
      for(let s of sides){
        const b=a+.027*s;
        post(at(b,2.299,H-.337),at(b,5.063,H-.742),.066,brass,.086,BRASS,.105,4);
        post(at(b,5.063,H-.742),at(b,7.684,H-1.668),.105,bronze,.0,BRASS,.153,4);
      }
      post(at(a,2.469,H-.381),at(a,5.011,H-.748),.027,honey,1.32,STEEL,.022,4)
    }
 }
 for(const [r,d,k,c,g] of [[7.58,1.622,.129,bronze,0],[7.46,1.608,.036,pearl,.86],[5.09,.718,.119,carbon,0],[4.99,.76,.027,brass,.37],[2.193,.204,.261,bronze,0],[2.07,.409,.061,pearl,1.479],[1.924,.403,.039,ice,1.481],[1.381,.303,.032,brass,.229]]){
   hoop(x,H-d,z,r,k,c,g,BRASS,undefined,88)
 }
 drum(x,H-.146,z,2.12,.278,navy,0,GRILLE,48);
 for(let j=0;j<24;j++){
   const a=j*TAU/24;
   post(at(a,.51,H-.235),at(a,1.821,H-.315),.034,brass,.076,BRASS,.016,6);
   if(j%2===0)post(at(a,1.717,H-.319),at(a,1.717,Y+5.023),.011,steel,0,BRASS,.013,5)
 }
}
export function chamber(work,plan){
 const o=work.craft('Meridian · Assembly / north bay',Y,238);
 o.group.userData.solidRoof=true;
 const {forum,forum:{loop}}=plan;
 wash(o);o.floor(loop,Y,0x474453,MARBLE);o.floor(loop,Y-.31,carbon,STONE,true);o.floor(loop,H,navy,CEILING,true);
 for(let j=0;j<loop.length;j++){
   const a=loop[j],b=loop[(j+1)%loop.length],f=axis(a,b);
   if(j===14)doors(o,plan);
   else if(j>=2&&j<12||j>=19&&j<22)windowBay(o,f,j>=19,j===2||j===19,j===11||j===21);
   else ribs(o,f);
   if(j!==14){
     const m=axis(f.at(-f.w*.5,-.43),f.at(f.w*.5,-.43));
     o.span(m.a,m.b,Y+.004,.008,.031,brass,.109,BRASS)
   }
 }
 clerestory(o);
 // Lettering is set into a narrow enamel transom below the roof, with
 // no opaque cutout or backdrop across the actual view of the planet.
 const header=axis([-185.22,-552.859],[-175.07,-552.859]);
 label(o,header,'assembly',Y+5.538,8.03,1.359,0,.79);
 const tally=axis([-183.914,-552.822],[-176.384,-552.822]);
 o.span(tally.a,tally.b,Y+4.142,1.324,.097,navy);
 o.span(tally.a,tally.b,Y+3.454,.067,.229,brass,.159,BRASS);
 for(const u of [-3.81,-3.64,3.64,3.81]){
   const p=header.at(u,0);o.post(point(p,Y+5.819),point(p,H),.033,brass,.034,BRASS)
 }
 for(const [x,z,s] of [[-188.7,-532.31,.95],[-167.11,-545.19,1.26],[-193.11,-536.04,1.26],[-173.81,-530.31,1.035],[-189.13,-554.41,1.176]]){
   fern(o,x,Y,z,s);forum.item(x,z,.48*s,.48*s);o.shade(x,z,.54*s,.54*s)
 }
 for(const [r,k,c,p] of [[7.132,.019,bronze,.123],[7.22,.008,brass,.043],[6.976,.006,pearl,.619],[2.335,.017,brass,.196],[2.401,.006,ice,.438],[4.024,.02,bronze,.016]]){
   o.hoop(CX,Y+.003,CZ,r,k,c,p,BRASS,undefined,96)
 }
 for(let i=0;i<120;i++){
   const a=i*TAU/120;
   o.box(CX+Math.sin(a)*7.041,Y+.003,CZ+Math.cos(a)*7.041,i%5?.013:.044,.006,i%5?.05:.104,i%5?brass:pearl,i%5?.04:.47,BRASS,a)
 }
 o.shade(CX,CZ,2.27,2.27);
 o.finish();
}
