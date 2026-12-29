// A paper theatre issued by the reading room. The inner model is a 1:1000
// relief cut directly from the 42 surveyed Meridian massing profiles. Each
// piece remains a rigid cutout, with a few accordion assemblies for the
// risers. Only the armatures move. The book has no dependency on the game UI.
import * as T from 'three';
import {Draw,cloth,wood,bronze,glow,porcelain,linear,rng} from '../kit.js';
import {mass,x0,z0,deckPlate,highPlate,cuts,sea,tip,rise,roof,mist,crown,bevel,mean} from '../plan.js';
import {oval,frame,lathe,ellipsoid} from '../detail.js';
import {plaque,letters,starMark} from '../letter.js';
import {arc,disk,petal} from './mould.js';
import {colours as C,rect,pave} from './base.js';
const {sin,cos,sqrt,PI,max,min,tan,abs,floor,atan2,hypot}=Math;
const smooth=x=>(x=max(0,min(1,x)),x*x*(3.-2.*x)),PI2=PI*2;
const foam=0xf4daaf,ink=0x273d41,lapis=0x24576a,verdi=0x37685f,pale=0xc1d3bf,blue=0x598c99,sky=0x6995a9,rust=0x9f4933,cover=0x8a3933,gold=0xddab63,brass=0xab6942;
const chalk=linear(0xe6cd96,1.246),lit=linear(0xffcb6e,2.183),ionic=linear(0x9fe3e4,1.671),milk=linear(0xffe8b5,2.147);
const tile=(g,x,y,z,r,a=0,c=ink)=>g.box(x,y,z,r,.0014,r,c,porcelain,a);
const SCALE=.001,U=-.041;
const plan=P=>P.map(([x,z])=>[U+SCALE*(x-x0),SCALE*(z-z0)]);
function book(g){
 for(let s of [-1,1]){
    g.box(s*.248,-.046,0,.488,.018,.903,cover,cloth);
    g.box(s*.246,-.022,0,.468,.034,.872,foam);
    for(let h of [-.017,-.023,-.032])g.box(s*.246,h,0,.469,.0009,.873,0xb19871);
    g.box(s*.243,-.004,0,.464,.004,.867,0x496759,cloth);
    g.box(s*.244,-.001,0,.448,.002,.844,0xecd298,cloth);
    for(let j of [-1,1]){
       g.box(s*.238,.0003,j*.396,.399,.001,.002,brass,bronze);
       g.box(s*.456,.0004,j*.197,.002,.001,.394,brass,bronze);
       tile(g,s*.445,.0016,j*.386,.017,PI/4,cover)
    }
 }
 g.pin([0,-.03,-.449],[0,-.03,.449],.031,cover,cloth,16);
 for(let z of [-.411,-.396,-.192,.192,.396,.411])
   g.pin([0,-.029,z-.006],[0,-.029,z+.006],.033,gold,bronze,16);
 for(let i=0;i<8;i++){
    const x=.183+i*.027,z=.472+.061*cos(i*11.27);
    if(i!==4)continue;
    g.polygon([[x-.016,-.014,.411],[x-.016,-.014,.43],[x+.014,-.014,.43],[x+.014,-.014,.411]],cover,cloth);
    g.polygon([[x-.016,-.014,.43],[x-.016,-.057,z],[x+.014,-.057,z],[x+.014,-.014,.43]],cover,cloth)
 }
 // Printed in the paper, then overlaid with a shallow brass armature.
 const title=(x,z,t,h,c,m=bronze,w=1)=>letters(g,[x,.0021,z],[1,0,0],[0,0,-1],t,h,{width:w,space:3.83,weight:.069,color:c,mat:m});
 title(-.245,.368,'MERIDIAN',.027,ink);
 title(.246,.358,'FOLIO  08',.019,cover);
 title(-.231,-.354,'SONNET',.017,cover);title(.228,-.355,'1 / 1000',.017,ink);
 for(let q of [-1,1]){
    for(let j=0;j<9;j++){
       const u=.273+.057*cos(j*.431);
       g.box(q*.21,.001,-.326+j*.005,u,.0005,.0017,0x88724e)
    }
 }
 for(let a of [0,1,2,3]){
    const r=.343+.004*a;
    g.stick(0,.002+a*.0012,0,.0012,r,a===0?lapis:a===1?gold:a===2?ink:brass,bronze,72)
 }
 g.stick(0,.0068,0,.007,.342,0x16353b,porcelain,72);
 for(let i=0;i<64;i++){
    const a=PI2*i/64,x=cos(a)*.331,z=sin(a)*.331;
    g.box(x,.0141,z,i%4===0?.02:.009,.0018,.0024,gold,bronze,-a)
 }
 for(let a of [0,PI*.5,PI,PI*1.5]){
    for(let v of [.167,.238,.291]){
       g.box(.198*cos(a),.0141,.198*sin(a),v*.5,.0005,.003,0x609694,bronze,-a)
    }
 }
 // Water and promenades from engraved green enamel.
 const W=[[-.302,-.068],[-.134,-.122],[-.068,-.086],[-.086,.012],[-.025,.136],[.046,.16],[.18,.141],[.262,.123],[.218,.044],[.092,.069],[.009,.017],[.034,-.101],[.097,-.179],[.278,-.094],[.238,-.188],[.027,-.273],[-.108,-.251],[-.278,-.166]];
 pave(g,W,.015,0x487b77,porcelain);
 for(let j=0;j<7;j++){
    let z=.191+.009*j;
    g.box(-.081+.009*j,.015,z,.114-.012*j,.0008,.002,C.brass,bronze);
 }
 g.stick(U,.0152,0,.009,.112,0x927353,bronze,42);
 g.stick(U,.0242,0,.004,.104,verdi,porcelain,42);
 for(let s of [-1,1])g.box(U+s*.177,.0208,.001,.152,.006,.017,gold,bronze,.038*s)
}
function tower(g){
 for(let [j,b]of mass.entries()){
    const P=plan(b.loop),base=max(0,b.min)*SCALE,cap=b.max.map(k=>k*SCALE);
    if(base>=max(...cap))continue;
    const wall=[0x4c605f,0x63574a,0x2f5356][j%3],metal=j%5===0?0xf8c380:j%2?0xc58848:0xd6a364;
    g.body(P,base,cap,wall,bronze,metal);
    for(let [a,p,i]of cuts(P)){
       const h=cap[i],H=cap[(i+1)%P.length];
       if(h>base)g.stick(a[0],base,a[1],h-base,.00142,metal,bronze,5);
       g.truss([a[0],h,a[1]],[p[0],H,p[1]],.002,.0026,j%5===0?chalk:gold,j%5===0?glow:bronze);
       let x=p[0]-a[0],z=p[1]-a[1],l=hypot(x,z);
       if(l<.0099)continue;
       const n=1+floor(l/.00533);
       for(let t=1;t<n;t++){
          let f=t/n,y=(1-f)*h+f*H;
          let u=a[0]+x*f+.00029*z/l,v=a[1]+z*f-.00029*x/l;
          if(y>base)g.stick(u,base,v,y-base,.00082,t%4===2?lit:metal,t%4===2?glow:bronze,4)
       }
       for(let k=ceilTo(base,.024);k<min(h,H)-.001;k+=.024){
          if(k<=base+.001)continue;
          g.truss([a[0],k,a[1]],[p[0],k,p[1]],.0019,.0015,brass,bronze)
       }
    }
 }
 for(let [a,h,t]of [[highPlate,roof,gold],[deckPlate,mist,pale]]){
    let P=plan(a);
    g.body(P,h*SCALE-.004,h*SCALE,t,bronze);
    g.rail(P,h*SCALE,.0016,.0023,milk,glow)
 }
 g.stick(U,.728,0,.054,.0086,0xd29b5c,bronze,7,.007);
 g.stick(U,.782,0,(tip-roof)*SCALE,.0026,milk,glow,7,.00072);
 for(let h of [crown,mist,roof]){
   const v=h===mist?.076:h===crown?.088:.042;
   g.rail(oval(U,0,v,v*.956,34),h*SCALE,.0017,.0021,h===mist?ionic:lit,glow)
 }
}
const ceilTo=(y,t)=>Math.ceil(y/t)*t;
function oldQuarter(g){
 const rnd=rng(7698241);
 for(let i=0;i<65;i++){
    const a=i*2.39996,r=.16+.143*rnd();
    const x=r*cos(a),z=r*sin(a);
    if(hypot(x-U,z)<.134||Math.abs(z)<.033||Math.abs(x)<.091&&z>.143)continue;
    const w=.014+.019*rnd(),d=.017+.016*rnd(),h=.023+.053*rnd();
    let P=bevel(x,z,w,d,.004);
    g.body(P,.001,h,i%3?0x875135:0xbb774c,wood,gold);
    g.box(x,h+.0023,z,w+.003,.003,d+.003,gold,bronze);
    const q=(u,t,v)=>[x+u,h+t,z+v];
    for(let k of [-1,1]){
       g.polygon([q(-w*.52,.003,k*d*.54),q(-w*.398,.013,0),q(w*.398,.013,0),q(w*.52,.003,k*d*.54)],0x416b64,bronze);
       g.polygon([q(k*w*.525,.003,-d*.54),q(k*w*.525,.003,d*.54),q(k*w*.398,.013,0)],sky,bronze);
       for(let h0=.016;h0<h-.001;h0+=.01){
          for(let side of [-1,1])g.box(x+w*.239*side,h0,z+d*.5*k,.004,.005,.001,h0>.031&&i%3?chalk:lit,glow)
       }
    }
 }
}

function vault(g){
 const f=frame(.007,-.239),Y=.013;
 const c=(t,r,v)=>f.p(r*cos(t),Y+r*sin(t),v);
 arc(g,f,0,Y,0,.329,.33,.013,.013,brass,bronze,52);
 arc(g,f,0,Y,.007,.319,.32,.003,.0033,lit,glow,52);
 for(let k=1;k<32;k++){
    let a=PI*k/32;
    g.truss(c(a,.344,.003),c(a,k%4===0?.389:.358,.003),.0032,.0044,gold,bronze)
 }
 disk(g,f,.176,.27,-.019,.167,.166,.011,0x28495f,bronze,44);
 disk(g,f,.172,.273,-.009,.151,.15,.005,0x6e9aa3,porcelain,46);
 disk(g,f,.155,.281,-.005,.139,.139,.004,0x396663,bronze,46);
 arc(g,f,.176,.27,.008,.164,.164,.0044,.0036,chalk,glow,46,0,PI2);
 for(let i=-5;i<=6;i++){
    const y=.28+i*.019;
    let w=sqrt(.142**2-(y-.279)**2);
    f.box(g,.171,y,-.001,w*1.804,.0035+.002*cos(i*3.214),.0017,i%3===0?gold:0x87bbac,bronze)
 }
 for(let i=0;i<4;i++)starMark(g,...f.p(-.303+i*.067,.244+.115*sin(i*.657),.015),0,i%2===0?.026:.012,lit,glow)
}
function cloud(g){
 // Three open arcs with separate paper scallops. Scallop peaks and toes
 // stay within the same vertical weather band as the distant tower.
 const rnd=rng(164105),low=sea.bottom*SCALE,high=sea.top*SCALE,k=high-low,top=k;
 const bank=(t,r,y)=>[r*cos(t),y,r*sin(t)];
 for(let j=0;j<3;j++){
    let a=PI2/3*j+.048,end=a+1.297+.361*rnd(),r=.163+.064*rnd();
    const height=(j===0?.261:j===1?.74:.506);
    const y=k*height,W=.031+.05*rnd();
    for(let i=0;i<23;i++){
       let theta=a+(end-a)*i/23,b=a+(end-a)*(i+1)/23;
       const H=y+.005*sin(theta*9.441),Y=y+.005*sin(b*9.441);
       const point=(a,r,y)=>bank(a,r,y);
       g.polygon([point(theta,r-W*.5,H),point(theta,r+W*.5,H),point(b,r+W*.5,Y),point(b,r-W*.5,Y)],i%3?0x92b9b5:0xbad0bf,porcelain);
       g.truss(bank(theta,r+W*.5,H),bank(b,r+W*.5,Y),.003,.0027,i%4===3?ionic:gold,i%4===3?glow:bronze)
    }
    for(let i=0;i<=13;i++){
       const t=a+i*(end-a)/13,h=.015+.031*rnd(),R=r+(rnd()-.5)*W*.545;
       const [x,a0,z]=bank(t,R,0),v=min(h,y,top-y);
       ellipsoid(g,x,y,z,h,v*.746,i%4?0xa0cbd3:0xe3d5bc,porcelain,8,5)
    }
    for(let v of [-.031,.027])for(let i=0;i<=14;i++){
       const t=(i/14),a0=a-.182+.799*t,d=.294+v;
       g.truss(bank(a0,d,y-.018),bank(a0+.796/14,d,y-.018),.0021,.0018,ionic,glow)
    }
 }
}
function index(g,n,r){
 const f=frame(0,0),x=n===128?-.414:n===200?.148:.184,v=n===128?.138:0;
 const l=x<0?-.077:n===200?-.038:.008;
 g.truss([l,0,0],[x,0,.013+v],.0026,.0038,gold,bronze);
 g.box(x,0,.013+v,.111,.047,.0082,0xd6ac68,bronze);
 g.box(x,0,.018+v,.104,.04,.0031,ink,wood);
 plaque(g,x,-.011,.02+v,0,String(n),.023,{space:2.43,color:milk,weight:.077,mat:glow});
 g.stick(x,-.003,v,.006,.007,lit,glow,7)
}
function craft(g){
 // A tiny round-winged ferry on the carousel.
 g.pin([-.047,0,0],[.031,0,0],.009,foam,porcelain,8,.013);
 g.pin([.031,0,0],[.052,0,0],.013,gold,bronze,8,.003);
 for(let s of [-1,1]){
    g.truss([-.021,.002,.012*s],[-.035,.019,.036*s],.0057,.011,brass,bronze);
    g.pin([-.051,.016,.035*s],[.019,.013,.035*s],.0042,lapis,bronze,7,.006);
    g.pin([-.057,.017,.035*s],[-.051,.016,.035*s],.003,ionic,glow,7,.004);
    for(let i=-3;i<=2;i++)g.box(i*.009,.002,.011*s,.0043,.0043,.0024,lit,glow)
 }
}
const specs=[
 ['Folio',book],['Homes',oldQuarter],['Horizon',vault],['Meridian',tower],['Mist',cloud],['Sparrow',craft],
 ...[[80,crown],[128,mist],[200,roof]].map(([n,h])=>['Level '+n,g=>index(g,n,h)])
];
export const buildTime=12.4;
export function parts(){
 return specs.map(([name,build])=>{
    const g=new Draw('Miniature · '+name);build(g);return {name,g}
 })
}
export function transforms(t,travel=0){
 const k=typeof t==='number'?t:0;
 const objects={};
 const asc=smooth((k-1.748)/9.36),upper=smooth((k-8.763)/2.141);
 const item=(name,x,y,z,spin=0,scale=1,s=1,pitch=0)=>{
    const visible=s*scale>.00013;
    objects[name]={x,y,z,spin,scale:max(.0001,scale),width:max(.0001,s),pitch,visible}
 };
 item('Folio',0,0,0);
 item('Homes',0,.0149,0,0,.039+.961*smooth(k/2.64));
 item('Horizon',0,.019,0,0,max(.014,smooth((k-1.05)/3.92)));
 item('Meridian',0,.0282,0,0,.004+.996*asc);
 const air=smooth((k-1.678)/2.38);
 item('Mist',U,.0282+sea.bottom*SCALE*air,0,travel*.139+.349,air,air);
 const a=travel*.611-.107;
 item('Sparrow',U+.265*sin(a),.634+.103*sin(a*.71),.217*cos(a),a,upper,upper,.167*cos(a*.71));
 for(let [floor,Y]of [[80,crown],[128,mist],[200,roof]]){
   const appear=smooth((asc*tip-Y+46)/49);
   item('Level '+floor,0,.0282+Y*SCALE,0,0,appear,appear)
 }
 return objects
}
export function applyFold(objects,t,travel){
 const state=transforms(t,travel);
 for(let [id,node]of Object.entries(objects)){
    const a=state[id];
    node.visible=a.visible;
    if(!a.visible)continue;
    node.position.set(a.x,a.y,a.z);
    node.rotation.set(0,a.spin,a.pitch,'YXZ');
    node.scale.set(a.width,a.scale*a.width,a.width)
 }
 return state
}
export function paperMaterial(){
 const m=new T.ShaderMaterial({side:T.DoubleSide,
 vertexShader:`
    attribute vec3 tint;
    attribute vec2 style;
    varying vec3 n,p,c;
    varying vec2 k;
    void main(){
       n=normalize(normalMatrix*normal);vec4 eye=modelViewMatrix*vec4(position,1.);
       c=tint;k=style;p=eye.xyz;
       gl_Position=projectionMatrix*eye;
    }`,
 fragmentShader:`
    varying vec3 n,p,c;
    varying vec2 k;
    void main(){
       vec3 N=normalize(n),V=normalize(-p);
       if(dot(N,V)<0.)N*=-1.;
       vec3 S=normalize(vec3(-.49,.82,.363));
       float hi=max(0.,dot(reflect(-V,N),S));
       float sun=max(0.,dot(N,S)),rim=1.-abs(dot(N,V));
       float metal=k.x>2.5&&k.x<3.5?1.:.22;
       vec3 col=c*(vec3(.337,.241,.205)+vec3(.172,.267,.297)*rim+vec3(1.,.798,.573)*sun*.679);
       col+=c*metal*vec3(1.,.711,.474)*(.16+pow(hi,8.)*.513);
       col+=vec3(.938,.694,.472)*metal*pow(hi,43.)*.812;
       if(k.x>1.5&&k.x<2.5)col=c;
       gl_FragColor=vec4(col,.8125);
    }`
 });
 m.name='Sonnet · cut brass';return m
}
