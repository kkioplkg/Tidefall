// North garden. A level strip of recycled boat decking between the ferns.
// The six drops on the inlay point to the six weirs across the railing.
import {Press,lit,metal,timber,copper,brass,slate,grate,light,foliage,irisLeaf,clear,either,tau} from './north-engine.js';
import {datum,stamp,stream,bounds} from './north-plan.js';
import {fallBenches,fallRail,fallFront} from './upper-water-plan.js';
const {sin,cos,PI,abs}=Math;
const honey=0xf2c87a,sage=0x5a947f,jet=0x133042,
  elm=0x784a35,bark=0x533738,brine=0xb4ecdf,
  bone=0xffdfb2,reed=0x3b7561,seal=0x223941;
const woods=[0x644237,0x744638,0x77503d,0x704031,0x615057,0x68403b,0x66423a];
const {c:center,half}=fallRail,Z=bounds.n;
const edge=x=>fallFront(Z,x);
function landing(kit,h,d,g){
 // Cut each plank at the outer curve. A shallow lip sits under the brass.
 const n=78;
 for(let j=0;j<n;j++){
    const u=-half+j*2*half/n,U=-half+(j+1)*2*half/n;
    const pt=(x,z,h)=>[center+x,datum+h,z],front=x=>pt(x,edge(x),.05);
    const a=front(u),b=front(U),z=Z+.128;
    h.q(pt(u,z,.022),a,b,pt(U,z,.022),slate,metal);
    const v=u+.006,W=U-.005;
    for(let i=0;i<3;i++){
       const s=j%3*.522,L=[z,z+1.46+s,z+4.442+.416*s,edge(v)-.061],K=edge(W)-edge(v);
       const q=(f,at=0)=>pt(f?W:v,L[i+at]+(i+at===3&&f?K:0)+(at?-.01:.008),.059);
       d.q(q(false),q(false,1),q(true,1),q(true),woods[(j*37+i*59)%woods.length],timber)
    }
    h.trim(a,b,.092,copper);
    if(j%5===0)h.trim([a[0],a[1]+.052,a[2]],[b[0],b[1]+.052,b[2]],.032,lit(honey,.922),light);
    if(j%2===1)d.cylinder(center+(u+U)*.5,datum+.066,edge((u+U)*.5)-.162,.024,.009,brass,metal,6)
 }
 for(const side of either)h.box(center+side*half,datum+.057,Z+2.774,.077,.087,5.43,brass);
 h.box(center,datum+.227,Z,2*half,.454,.164,jet,grate);
 h.box(center,datum+.912,Z,2*half,.113,.176,copper);
 h.box(center,datum+.982,Z,2*half,.071,.218,elm,timber);
 h.lamp(center,datum+.316,Z+.106,2*half,.032,.057,brine,1.032);
 const post=half/7;
 for(let j=-7;j<=7;j++){
    const x=center+j*post;
    h.box(x,datum+.639,Z,.111,.927,.157,jet);
    h.box(x,datum+.453,Z,.202,.249,.269,brass);
    d.box(x,datum+.985,Z,.17,.079,.242,copper);
    if(j<7)g.box(x+post*.5,datum+.661,Z,post-.109,.569,.039,0x263a50,clear)
 }
 // Six waterlines. Their spacing and angle belong to the direction of flow.
 h.place(center,datum+.079,Z+5.022,0,()=>{
    h.cylinder(0,0,0,1.03,.021,seal,grate,46);
    for(const [r,k]of [[1.012,.027],[.82,.014]])h.ring(0,.016,0,r,k,brass,metal,46,5,'y');
    for(let j=0;j<6;j++){
        const r=.295+j*.066;
        for(let k=-5;k<5;k++){
           const at=u=>[r*sin(.241*u),.024,r*(cos(.241*u)-1)-.348+.192*j];
           h.trim(at(k),at(k+1),.032,lit(j<3?brine:honey,.852),light)
        }
    }
    h.sphere(0,.042,-.584,.066,lit(honey,1.169),light,8,.24,1.629)
 });
 for(const a of fallBenches){
    const {x,z}=a;
    d.place(x,datum,z,a.a,()=>{
       for(const k of either){
          d.box(1.437*k,.488,0,.072,.079,.554,copper);
          d.box(1.421*k,.718,-.337,.08,.421,.144,copper);
          d.box(1.442*k,.677,0,.113,.084,.618,elm,timber);
          d.box(1.442*k,.527,.245,.076,.314,.072,brass)
       }
       // A little oil lamp is recessed in the outside armrest.
       d.cylinder(-1.441,.73,.222,.041,.039,lit(brine,.841),light,9)
    });
    for(let k=-6;k<=6;k++){
       const x0=x+.201*k;
       const n=abs(k)===6;
       d.box(x0,datum+.073,z-1.308,n?.098:.043,.019,n?.314:.134,n?lit(honey,1.167):brass,n?light:metal)
    }
    kit.pool(x, z-1.708, honey,3.71,2.868,.43)
 }
}
export function rainSill(kit){
 const h=new Press(),d=new Press(),g=new Press();
 landing(kit,h,d,g);eaves(kit,d);
 kit.add(h,'Six Falls · tide marks',413);
 kit.add(d,'Six Falls · curved deck',166);
 kit.add(g,'Six Falls · clear rail',132,true)
}

// Umbrella ferns take root inside the two existing basalt beds. The
// hanging spore cases grow on separate stalks. Only the thin outer
// blades move, so a breeze never opens a seam along the central rib.
function eaves(kit,d){
 const moss=[0x538977,0x41786b,0x62925e,0x549865,0x7ca46f,0x407266];
 const pods=[],crowns=[];
 function plant(id,x,z,rise,dx,dz,r){
    const seed=stamp(2631,109,id),roll=stream(seed);
    const stem=(k,n=0,s=0)=>[x+dx*k*k+n,datum+.461+rise*k,z+dz*k*k+s];
    const c=stem(1);
    const to=(a,L,H,W=0)=>[c[0]+L*sin(a)+W*cos(a),c[1]+H,c[2]+L*cos(a)-W*sin(a)];
    const rings=rise>3?6:4;
    const main=[stem(0),stem(.23),stem(.58),stem(.84),c];
    d.pipe(main,r*.139,bark,timber,13,8,r*.089);
    for(let j=0;j<rings;j++){
       const a=tau*j/rings,lean=(.32+roll()*.42)*r;
       const at=(u,s)=>stem(u,lean*s*cos(a),lean*s*sin(a));
       d.pipe([at(-.011,1.111),at(.19,.335),at(.327,.158),at(.54,.024)],r*.086,j%3?bark:reed,timber,6,5,r*.024)
    }
    const count=rise>3?10:7;
    crowns.push({x,z,c,r});
    for(let j=0;j<count;j++){
       const a=j*2.39996+roll()*.225+id*2.148;
       const len=r*(2.235+roll()*.79)*(j>=count-2?.664:1);
       const H=r*(.572+roll()*.422);
       const drop=j>=count-2?r*(1.21+.655*roll()):r*(-.782+1.392*roll());
       const off=r*(roll()-.5)*.39;
       const at=(t,w=0,h=0)=>to(a,len*(.762*t+.238*t*t),H*sin(PI*t)+drop*t+h,w+off*t*t);
       const b=Array.from({length:7},(_,k)=>at(k/6));
       d.pipe(b,r*.036,sage,foliage,11,4,r*.009);
       const tone=moss[Math.floor(roll()*moss.length)];
       const N=Math.ceil(len/r*4.163);
       for(let n=0;n<N;n++){
          const step=n/N,t=.133+.79*step;
          const l=r*(.278+.37*sin(PI*(step+.137)))*(1.11-.327*step);
          for(let side of either){
             const reach=l*(.845+roll()*.238),width=r*(.085+.051*(1-step));
             const k=t+side*.007;
             const folds=reach*(.463+.326*roll());
             const blade=(v,w)=>at(k+(v*.356*reach+width*w)/len,
                side*(reach*v*(1.194-.194*v)),.118*reach*sin(3.1416*v)-folds*v*v-.053*r*abs(w));
             for(let f of either){
                const q=(v,w)=>blade(v,f*w);
                const left=q(.54,.881),rib=q(.54,0),start=q(0,0);
                const tip=q(1,.064),cut=q(.844,.573);
                const tint=f===1?tone:(n%2?sage:0x64996f);
                d.plane(start,q(.184,.611),left,rib,tint,irisLeaf,[[0,0],[f,.16],[f,.54],[0,.54]]);
                d.plane(rib,left,cut,tip,tint,irisLeaf,[[0,.54],[f,.54],[f,.84],[0,1]])
             }
          }
       }
       if(j%3===0&&drop<r*.664){
          const b=.484+.263*roll(),tip=at(b);
          const reach=r*(.617+roll()*.561);
          const line=t=>at(b,.123*r*sin(PI*t),-t*reach);
          d.pipe([tip,line(.23),line(.69),line(1)],.013*r,reed,foliage,7,4,.008*r);
          for(let f=0;f<3;f++){
             const k=.531+f*.234,S=f===2?1:.782;
             const p=line(k),base=[p[0],p[1]-.038*r*S,p[2]];
             d.sphere(...p,.072*S*r,reed,foliage,6,1.615,.948);
             d.sphere(...base,.068*S*r,lit(f===2?bone:0xe3f7af,.743),light,6,2.243,1);
             pods.push(base)
          }
       }
    }
 }
 plant(0,-187.311,-913.069,4.639,1.881,-.852,1.246);
 plant(1,-188.194,-914.014,1.226,.537,-.288,.811);
 plant(2,-170.722,-910.791,5.112,-2.454,-2.518,1.266);
 plant(3,-172.014,-909.878,1.141,-.11,-.323,.839);
 kit.api.rain.falls.fern={crowns,pods}
}
