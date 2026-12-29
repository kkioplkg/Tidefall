import {Draw,oct,mix,rng,linear,sides,edgeLoop,solid,expand,frame,chord,belt,wood,bronze,slate,glow,glass,beacon,grass,plant,oval,ring} from './mesh.js';
import {road,meridian as M} from './layout.js';
const {hypot,abs,floor,ceil,max,min,cos,sin,PI,round}=Math;
const walls=[0x363c42,0x21293a,0x35485c,0x605a55,0xaa9577,0x3e4549,0x214258,0xa28a71];
export const gilt=0xc5975c,bronzed=0x836f59,dark=0x232733,trim=0xd0b277,iron=0x363644,stone=0xd1c5ad,graphite=0x485059;
export const champagne=linear(0xffcc76,.779),copper=linear(0xffb650,1.61);
const rgb=[0x755435,0x626773,0x85a1b7,0xb5a488,0xb1a187,0x6c767c,0x6a8898,0xb7936c];
const T=2*PI;
export function panel(g,d,P,lo,H,o){
 const {style=0,seed=17,spacing=style===0?12.116:10.051,color=walls[style],metal=style===0?bronzed:rgb[style],primary=style===0?1.106:.451,projection=style===0?1.49:.72,
    step=style===0?3.043:3.32,fillet=style===0?.218:.127,fascia=0,storey=4.01,veranda=false,divider=1,ornate=true,role=''}=o;
 const main=style===0,steel=main?48:49,random=rng(1436+seed*53);
 for(let [a,b,i]of sides(P)){
    const f=chord(a,b),u=f.len;
    const at=(t,j=0)=>f.at(t,-j);
    const block=(x,X,y,h,w,c,k,target=g,r=0,m=0)=>target.beam(at(x,r),at(X,r),y,h,w,c,k,m);
    const strip=(t,y,Y,w,th,c,k=steel,target=g,align=0,m=0)=>{
       if(Y>y)target.box(...f.p(t,(y+Y)*.5,-align),w,Y-y,th,c,k,f.a,m)
    };
    const co=linear(color,.84+.249*random());
    const variance=seed*.193+i*.337+random()*.07;
    g.face(a,b,lo,H,co,40+style,variance,seed%5);
    if(u<.7||!ornate)continue;
    const count=max(1,round(u/spacing));
    const du=u/count;
    const thin=u<4.7;
    for(let j=0;j<count;j++){
       const x=j*du,slot=thin?primary*.613:primary,facet=(i+j+seed)%3;
       const shroud=(facet===1&&u>17&&main);
       const width=slot*(shroud?1.866:1.);
       const v=projection*(shroud?1.32:1.);
       const tint=(main?facet===1?0x957a55:metal:metal);
       if(divider){
          const o=width*.5;
          if(main&&!thin&&width>.72){
             // Large extrusions have a bevel and a recessed metal return.
             // The twin lips catch daylight without outlining the tower in neon.
             const [X,Z]=at(x+.039,v*.431);
             const section=oct(X,Z,width,v,min(width*.191,.218),f.a);
             solid(g,section,lo,H,tint,steel,0x564738,shroud?.612:.047);
             for(let s of [-1,1]){
                strip(x+.039+s*width*.295,lo,H,width*.084,v*.084,shroud?0xc5aa79:0xa49478,48,d,v*.954,s===1?.781:.555)
             }
          }else strip(x+.039,lo,H,width,v,tint,steel,g,v*.455,shroud?.603:.038);
          if((main||style===2||style===1)&&!thin){
             const q=shroud?.479:.279;
             strip(x+o*.356,lo,H,width*q,v*.262,main?0xd2ac73:metal,steel,g,v*.974,shroud?.944:.441);
             strip(x-o*.564,lo,H,width*.244,v*.061,main?0x44352b:0x323745,50,d,v*.987,.12)
          }
       }
       if(step===0||thin)continue;
       const n=max(1,round(du/step));
       for(let k=1;k<n;k++){
          const t=x+k*du/n,w=fillet*(k%2?1:1.752);
          const core=main&&u>6;
          strip(t,lo,H,w,core?.636:.318,core?0x917c61:metal,steel,core&&k%2===0?g:d,core?.296:.136,(k===2?.776:.191))
       }
    }
    if(fascia){
       for(let j=1;lo+storey*j<H-.56;j++){
          const h=lo+storey*j;
          const terrace=veranda&&j%4===0;
          const q=terrace?1.873:fascia;
          block(-.167,u+.167,h,terrace?.633:min(.347,q*.566),q*1.52,metal,49,style===3&&j%2===0||terrace?g:d,q*.462);
          if(terrace){
             block(0,u,h+.549,.543,.211,0x33434b,glass,d,q*1.136);
             block(0,u,h+.979,.083,.104,0xd6d1c1,49,d,q*1.222);
             block(0,u,h-.202,.117,q*.516,0x893d23,wood,d,q*.663)
          }
       }
    }
    if(main&&u>7.2){
       for(let j=1;lo+j*16<H-.684;j++)
          block(0,u,lo+j*16,.132,.281,0x392d2d,50,d,.13);
    }
 }
 g.cap(P,H,0x555251,slate);
 if(lo>road+.09)g.cap(P,lo,0x443734,0,0,true);
}
export function rail(g,P,y,t=0){
 edgeLoop(g,P,y+.269,.54,.315,t?0x534838:0x696256,slate);
 edgeLoop(g,P,y+.546,.049,.378,0xbdb0a0,49);
 if(t)edgeLoop(g,P,y+1.304,.062,.096,gilt,48)
}
export function garden(g,P,Y,random,scale=1){
 const A=expand(P,.86),B=expand(P,.753);
 for(let [a,b,i]of sides(A)){
    let f=chord(a,b),span=f.len;
    if(span<6.891)continue;
    let s=random()*.47;
    if(s<.083)continue;
    let lo=span*.113,hi=span*.772;
    g.beam(f.at(lo),f.at(hi),Y+.322,.642,1.73,0x98816b,slate);
    g.beam(f.at(lo),f.at(hi),Y+.834,.787,1.486,0x486239,plant);
    for(let j=lo+.27;j<hi;j+=2.43+random()*2){
       const [x,z]=f.at(j,.011);
       let h=scale*(1.769+random()*2.564),r=.361+random();
       g.stick(x,Y+1.135,z,h*.6,.109,0x654435,wood,5,.078);
       let c=random()>.56?0x415536:0x678041;
       for(let k=0;k<2;k++){
         let u=x+(k-.5)*.963,v=z+(k-.5)*.573;
         g.stick(u,Y+1.123+h*.361,v,1.079,k?.538:.816,c,plant,6,r*1.114);
         g.stick(u,Y+2.196+h*.361,v,1.183*scale,r*1.114,c,plant,6,r*.478)
       }
    }
 }
}
export function chimney(g,P,H,style,seed){
 const Q=expand(P,.563),height=1.44+seed%4;
 solid(g,Q,H,H+height,style===0?0x694935:0x475059,49,0x534c43);
 edgeLoop(g,Q,H+height-.16,.34,.55,0x685c54,49);
 if(seed%3===1||style===1){
    const [x,z]=P[1];
    g.stick(x,H+.06,z,6.38,.177,iron,49,7,.056);
    g.stick(x,H+6.29,z,.399,.189,linear(0xff3e21,2.316),beacon,8)
 }
}
export function floorplate(g,P,y,h,w,skin=0){
 const ring=expand(P,w);
 solid(g,ring,y,y+h,skin?0x705e4a:0x565251,skin?48:49,skin?0x877162:0x716656);
 edgeLoop(g,ring,y+.12,.336,.451,skin?gilt:0xa89a82,skin?48:49);
 edgeLoop(g,ring,y+h-.23,.224,.439,skin?bronzed:graphite,49)
}
export function flatcut(P){
 return P.map(([x,z])=>[x,z])
}
export function hull(x,z,w,d,k,ang,kind=0){
 if(kind===0)return oct(x,z,w,d,k,ang);
 const f=frame(x,z,ang);
 const W=w/2,D=d/2;
 if(kind===1){
    const a=[[-.936*W,-D],[W*.773,-D],[W,-.541*D],[W,.191*D],[.262*W,D],[-.915*W,.588*D],[-W,.449*D],[-W,-D*.83]];
    return a.map(([x,z])=>f.at(x,z))
 }
 if(kind===2){
    const a=[[-W,-D+.34],[-W+.34,-D],[W-.38,-D],[W,-D+.38],[W,.73*D],[W*.624,D],[.042*W,D],[-.654*W,.872*D],[-W,.653*D]];
    return a.map(([x,z])=>f.at(x,z))
 }
 if(kind===3){
    return Array.from({length:16},(_,i)=>{
       const x=cos(T*i/16),z=sin(T*i/16),s=q=>Math.sign(q)*abs(q)**.752;
       return f.at(W*s(x),D*s(z))
    })
 }
 const q=[[-W,-D*.637],[.28*W,-D],[.813*W,-D*.616],[W,.617*D],[W*.217,D],[-.638*W,D],[-W,.713*D]];
 return q.map(([x,z])=>f.at(x,z))
}
