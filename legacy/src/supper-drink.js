import * as T from 'three';
import {common,vertex} from './supper-light.js';
import {pi,tau,S,cs,sn,mix,mul,path,steel,glaze,lacquer,produce,berry,frying,icecube,waffle,liquid,
 matte,brass,ivory,porcelain,teal,coral,dark,mirror} from './supper-craft.js';
import {signs} from './supper-print.js';

export function glasses(uniforms){
 return new T.ShaderMaterial({uniforms,vertexShader:vertex,transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,
   fragmentShader:common+`
     void main(){
       vec3 V=normalize(eye-p),N=facing(V),R=reflect(-V,N);
       float F=pow(1.-clamp(dot(N,V),.0,1.),3.);
       float bar=strip(R.x+.69,.048)+strip(R.x-.284,.029)*.633;
       float edge=strip(R.z-.726,.051)*.317+strip(R.y-.304,.023)*.446;
       vec2 uv=vec2(atan(p.x-.221,p.z+.078)*.047,p.y)*381.;
       vec2 q=fract(uv)-.18-texture2D(grainMap,(floor(uv)+.5)/256.).xy*.64;
       float mist=smoothstep(.691,.876,value(floor(uv)+.5))*strip(length(q)-.194,.081);
       vec3 color=vec3(.257,.416,.577)+warm*bar+windows*edge+vec3(.621)*mist;
       float alpha=.047+.45*F+.29*bar+.47*edge+.36*mist;
       if(finish.a>1.5){alpha=.33+.54*edge;color+=.257*windows;}
       gl_FragColor=vec4(color*finish.rgb,alpha);
     }
   `
 });
}
function ice(h,rng,x,z,y,coffee){
 for(let j=0;j<(coffee?6:5);j++){
   const a=j*tau/5+.027,r=j===5?.002:.023;
   const u=x+r*cs(a),v=z+r*sn(a);
   h.at(u,y+(rng()-.5)*.007,v,a+1.413,()=>{
     h.cushion(0,0,0,.023,.021,.022,.0048,.004,
       coffee?0xd9a477:0xffc292,icecube,3);
     h.box(.006,.0101,.003,.005,.0008,.009,coffee?0xffd8a8:0xffdeac,glaze);
   },1,rng()*.65-.38,rng()*.39);
 }
}
function stalk(h,x,y,z,slope,colour){
 h.at(x,y,z,.051,()=>{
   h.cylinder(0,.058,0,.0036,.116,porcelain,glaze,11);
   for(let j=0;j<8;j++)h.cylinder(0,.009+j*.014,0,.00375,.0056,colour,glaze,10);
   h.cylinder(0,.1167,0,.0031,.0009,dark,matte,10);
 },1,.14,slope);
}
function grape(h){
 const r=.036;
 h.disk(0,0,0,r,.0058,0xea7b24,produce,37);
 h.disk(0,0,.0032,r*.948,.0013,0xffdf9c,produce,37);
 h.ring(0,0,.0028,r*.976,.0013,0xffa33d,berry,35,4,'z');
 for(let j=0;j<10;j++){
   const a=j*tau/10+.036,b=(j+1)*tau/10-.036;
   const middle=(a+b)*.5;
   const tip=[.004*cs(middle),.004*sn(middle),.0041];
   for(let k=0;k<5;k++){
     const u=mix(a,b,k*.2),v=mix(a,b,(k+1)*.2),d=r*(.846+.028*sn(k*.79));
     const tint=k%2?0xf93525:0xff6040;
     h.tri(tip,[d*cs(u),d*sn(u),.0042],[d*cs(v),d*sn(v),.0043],tint,berry);
     h.tri([.013*cs(u),.013*sn(u),.00453],[.013*cs(u+.008),.013*sn(u+.008),.00464],
       [.028*cs(u+.06),.028*sn(u+.06),.00479],0xffbb62,berry);
   }
   h.orb(.017*cs(middle),.017*sn(middle),.0042,.00117,0xffbd75,berry,6,1.417,.41);
 }
}
function mintLeaf(h,x,y,z,a,tilt=.52,scale=1){
 h.at(x,y,z,a,()=>{
   const point=(t,s)=>{
     const length=.038*t,span=.014*sn(pi*t)**.62;
     const r=span*s*(1+.083*sn(48*t));
     return [length,.008*sn(pi*t)+.0026*sn(t*4)+.003*sn(14*t)*s-.006*Math.abs(s),r];
   };
   h.skin(path(13,t=>[-1,-.49,0,.49,1].map(s=>point(t,s))),0x489b42,produce);
   h.tube(path(8,t=>point(t,0)),.00067,0x9ccf5c,produce,4);
   for(let j=1;j<=4;j++)for(let s of S){
     const t=j*.167;
     const p=point(t,0),q=point(t+.081,.872*s),u=point(t+.041,0);
     p[1]+=.0005;q[1]+=.0004;u[1]+=.0005;
     h.tri(p,q,u,0x92ba59,produce);
   }
 },scale,.097,tilt);
}
function tumbler(h,g,rng,coffee){
 const x=.221,y=.017,z=-.078,r=coffee?.047:.044,H=coffee?.123:.177;
 const u=y+H,v=u-.023;
 h.cylinder(x,y+.002,z,.059,.004,coffee?teal:0xc04433,lacquer,34);
 h.ring(x,y+.0043,z,.052,.0011,ivory,glaze,33,4);
 g.turn(x,y,z,[[0,.004],[r*.762,.004],[r*.823,.009],[r*.898,H*.536],[r,H-.004],
   [r,H],[r*.948,H],[r*.923,H*.829],[r*.784,.014],[0,.014]],mirror,steel,44);
 h.ring(x,y+.008,z,.798*r,.00171,0xb7d8cc,glaze,38,5);
 h.ring(x,u,z,.975*r,.00145,0xffedd2,glaze,46,5);
 // A second, more tightly cut ring is visible under the ice at the top.
 h.ring(x,v+.0011,z,.907*r,.0011,coffee?0xd7a671:0xff9661,glaze,39,5);
 h.turn(x,y,z,[[.001,.015],[.784*r,.015],[.848*r,H*.48],[.923*r,H-.025],[.909*r,H-.022],[0,H-.022]],ivory,liquid,39);
 if(coffee){
   h.turn(x,y,z,[[.851*r,H-.026],[.9*r,H-.022],[.843*r,H-.016],[0,H-.014]],0xd8a464,waffle,35);
   for(let i=0;i<61;i++){
     const a=rng()*tau,q=.014+rng()*.026;
     h.cylinder(x+q*cs(a),v+.0094,z+q*sn(a),.00057+rng()*.0015,.0007,i%2?0xa86d37:0xffce96,produce,5);
   }
   g.tube(path(16,t=>[x+r*.79+.031*sn(pi*t),y+.067+.037*cs(pi*t),z-.002]),.0053,mirror,glaze,7);
   stalk(h,x-.016,v-.026,z-.011,.354,teal);
 }else{
   for(let j=0;j<36;j++){
     const a=.183+pi*.93*rng(),w=.025+.113*rng(),q=r*(.758+w*.971);
     h.orb(x+q*cs(a),y+w,z+q*sn(a),.00084+rng()*.0011,0xffc29c,glaze,6);
   }
   stalk(h,x-.016,v-.037,z-.014,.269,coral);
   h.at(x+.036,u-.005,z+.021,-.698,()=>grape(h),1,.096,.124);
   mintLeaf(h,x-.005,v+.008,z-.019,2.938,.72,.931);
   mintLeaf(h,x-.005,v+.008,z-.019,4.601,.42,.857);
   mintLeaf(h,x-.005,v+.008,z-.019,1.433,.61,1);
 }
 ice(h,rng,x,z,v+.008,coffee);
}
function fry(h,rng,l,k){
 const colours=[0xffab1c,0xd67719,0xffbd48,0xe99016,0xfea62f];
 const c=colours[k%5];
 const w=.00434+rng()*.00174,d=.0047;
 const r=.0013;
 const points=[[-w+r,-d],[w-r,-d],[w,-d+r],[w,d-r],[w-r,d],[-w+r,d],[-w,d-r],[-w,-d+r],[-w+r,-d]];
 const u=.0032*(rng()-.5),v=.0041*(rng()-.5),seed=rng()*.0022;
 const pieces=[0,.26,.697,.949,1];
 const rows=pieces.map((t,j)=>points.map(([a,b])=>[
   a*(j===4?.83:1)+u*sn(t*pi),t*l+(a+b)*(j===4?.117:.021),b*(j===4?.936:1)+v*sn(t*pi)+seed
 ]));
 h.skin(rows,c,frying);
 h.lid(rows.at(-1),mul(c,.81),frying);
}
function chips(h,rng){
 h.at(.107,.019,.008,.173,()=>{
   // Enamel fries basket, deep red and white waxed liner, cut potatoes.
   h.cushion(0,.027,0,.101,.054,.101,.019,.004,teal,glaze,4);
   h.trim(0,.054,0,.105,.105,.021,.006,brass,steel);
   h.trim(0,.017,0,.1015,.1015,.02,.0026,ivory,glaze);
   h.trim(0,.043,0,.1015,.1015,.02,.0026,ivory,glaze);
   h.label(0,.031,.051,.028,.028,signs.brand,1.22);
   const points=h.loop(0,0,.089,.091,.013,6);
   h.skin(points.map(([x,z])=>[[x,.048,z],[x*1.144,.07+.012*sn(59*x+48*z),z*1.169]]),0xffebbf,21);
   for(let j=0;j<26;j++){
     const i=j%5,k=Math.floor(j/5);
     const u=(i-2)*.014+.003*rng(),v=(k-2)*.012+.003*rng();
     h.at(u,.034,v,rng()*.53,()=>fry(h,rng,.051+.045*rng(),j),1,
       (k-2)*.074+rng()*.097,(2-i)*.087-rng()*.077);
   }
 },1);
 h.at(.123,.02,.126,0,()=>{
   h.turn(0,0,0,[[.02,0],[.027,.002],[.035,.031],[.034,.033],[.032,.03],[.026,.006],[0,.004]],
     porcelain,glaze,21);
   h.orb(0,.024,0,.031,0xb51d0d,glaze,17,.29,1);
   h.ring(0,.034,0,.013,.0023,0xc12210,glaze,15,5);
   h.orb(.001,.033,.003,.009,0xbb1b10,glaze,9,.65,1);
 });
}
function creamPot(h,g){
 h.at(.119,.019,.028,.174,()=>{
   const shape=[[.009,0],[.033,0],[.039,.011],[.044,.039],[.036,.068],[.035,.083],[.04,.089],[.037,.09],[.029,.083],[.026,.061],[0,.013]];
   h.turn(0,0,0,shape,0xfff5dc,glaze,29);
   h.ring(0,.083,0,.036,.0016,brass,steel,25,5);
   h.ring(0,.009,0,.038,.0016,teal,glaze,25,5);
   h.cylinder(0,.075,0,.031,.012,0x7f3210,glaze,25);
   h.tube(path(12,t=>[-.03-.029*sn(pi*t),.039+.027*cs(pi*t),-.006]),.0042,porcelain,glaze,6);
   h.skin(path(8,t=>[[.027,.072,(t-.5)*.025],[.049,.094,(t-.5)*.024],[.035,.084,(t-.5)*.027]]),porcelain,glaze);
 });
}
export function lemonade(h,g,rng){
 tumbler(h,g,rng,false);chips(h,rng);
}
export function latte(h,g,rng){
 tumbler(h,g,rng,true);creamPot(h,g);
 mintLeaf(h,-.097,.105,-.029,2.741,.197,.823);
 mintLeaf(h,-.097,.105,-.029,.275,.375,.782);
}
