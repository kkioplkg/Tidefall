import {Casting,pi,tau,S,clamp,ink,night,bronze,brass,gilt,steel,pewter,carmine,opal,snow,metal,enamel,velvet} from './meridian-brass.js';

export const ease=x=>{const w=clamp(x);return w*w*(3-2*w)};
const cs=Math.cos,sn=Math.sin;
const mod=.0266;
export function screw(h,x,y,z,r,angle=.55,c=brass){
 h.disk(x,y,z,r,r*.36,c,metal,10);
 h.radial(x,y,z+r*.194,angle,-.68*r,.68*r,.25*r,.0015,ink);
}
function jewel(h,x,y,z,r,c=carmine){
 h.disk(x,y,z,r,r*.53,bronze,metal,16);
 h.ring(x,y,z+.24*r,r*.72,r*.097,gilt,metal,16);
 h.sphere(x,y,z+.33*r,r*.54,c,enamel,14,1,.65);
}
// True involute flanks with a small backlash allowance. The flanks, roots
// and addendum land are extruded separately for sharp specular breaks.
function toothSection(n,step){
 const pitch=n*step/2,a=20*pi/180,base=pitch*cs(a),r0=pitch-1.18*step,r1=pitch+step;
 const flank=r=>{
   const b=Math.acos(Math.min(1,base/r));
   return (.477*pi/n)+(Math.tan(a)-a)-(Math.tan(b)-b);
 };
 const b=Math.max(r0,base);
 const points=[[r0,-pi/n],[r0,-flank(b)-.0031]];
 for(const r of [b,pitch,(pitch+r1)*.5,r1])if(r>r0)points.push([r,-flank(r)]);
 return [...points,...points.slice().reverse().map(([r,t])=>[r,-t])];
}
export function cog(h,x,y,z,n,step=mod,depth=.064,c=brass,spokes=5){
 const pitch=step*n/2,inner=pitch-2.53*step,half=depth*.5;
 const points=toothSection(n,step);
 for(let i=0;i<n;i++){
   const start=tau*i/n;
   const point=(r,a,d)=>[x+r*cs(a+start),y+r*sn(a+start),z+d];
   for(let j=1;j<points.length;j++){
     const [r,a]=points[j-1],[s,b]=points[j];
     const A=point(r,a,half),B=point(s,b,half),D=point(r,a,-half),C=point(s,b,-half);
     h.q(A,B,C,D,bronze,metal);
     for(const sign of S){
       const k=half*sign;
       h.q(point(inner,a,k),point(r,a,k),point(s,b,k),point(inner,b,k),c,metal);
     }
     h.q(point(inner,a,half),point(inner,b,half),point(inner,b,-half),point(inner,a,-half),c,metal);
   }
 }
 h.ring(x,y,z+half,inner+.326*step,step*.14,gilt,metal,2*n,5);
 const hub=.217*pitch;
 for(let j=0;j<spokes;j++){
   const a=tau*j/spokes;
   h.radial(x,y,z,a,hub*.6,inner+.21*step,pitch*.159,depth*.78,c,metal,pitch*.09);
   h.radial(x,y,z+half*.81,a,hub*.93,inner*.918,pitch*.057,.003,bronze,metal,pitch*.027);
   const r=inner+.74*step;
   if(step>.02)screw(h,x+r*cs(a),y+r*sn(a),z+half,step*.32,1.14+a,bronze);
 }
 h.disk(x,y,z,hub,depth*1.2,c,metal,18);
 h.disk(x,y,z+depth*.6,hub*.716,depth*.27,steel,metal,16);
}
export function escapement(a){
 const h=new Casting(),c=-2.716,y=2.781,z=-6.855,pin=y+.711;
 const swing=a.pivot(c,pin),fork=a.pivot(c,pin);
 // Common module and true pitch circle spacing; derive the driven angle
 // from the angle of the line of centres at each successive mesh.
 const train=[];
 for(let [n,theta] of [[30,0],[23,-1.055],[32,-2.509],[16,-.837]]){
   const prev=train.at(-1),radius=mod*.5*n;
   const x=prev?prev.x+(radius+prev.radius)*cs(theta):c;
   const y1=prev?prev.y+(radius+prev.radius)*sn(theta):y;
   const pivot=a.pivot(x,y1);
   const ratio=prev?-prev.n/n*prev.ratio:1;
   const zero=prev?theta+pi-(pi-prev.n*(theta-prev.zero))/n:pi*.25;
   train.push({x,y:y1,n,ratio,zero,radius,pivot});
   h.disk(x,y1,z-.14,radius*.24,.275,pewter,metal,13);
   h.disk(x,y1,z-.272,radius*.42,.049,bronze,metal,14);
   h.part(pivot.id,()=>cog(h,x,y1,z,n,mod,.067,[23,32].includes(n)?brass:gilt,n>28?6:5));
   jewel(h,x,y1,z+.064,radius*.146,n===23?opal:carmine);
 }
 // Pendulum and fork share an arbor. The pendulum runs behind the train.
 h.part(swing.id,()=>{
   const bob=.796;
   for(const side of [-1,0,1])h.box(c+side*.04,(pin+bob)*.5,z-.396,.023,pin-bob,.025,side?brass:steel);
   h.disk(c,bob,z-.237,.056,.341,brass,metal,12);
   h.disk(c,bob,z-.112,.277,.073,bronze,metal,44);
   h.turn(c,bob,z-.086,[[.01,.052],[.11,.05],[.22,.036],[.26,.02],[.275,0]],brass,metal,44);
   h.ring(c,bob,z-.05,.244,.018,gilt,metal,48);
   h.disk(c,bob,z-.03,.092,.039,night,enamel);
   h.ring(c,bob,z-.009,.09,.009,brass,metal,26);
   jewel(h,c,bob,z-.01,.061);
   h.box(c,bob-.306,z-.084,.018,.092,.017,steel);
   h.cylinder(c,bob-.323,z-.084,.041,.032,gilt,metal,10);
 });
 // A reduction at the crutch makes the tips clear the tooth roots even
 // when the pendulum reaches its maximum excursion.
 h.part(fork.id,()=>{
   for(let side of S){
     const p0=[c,pin],p1=[c+side*.316,pin-.212],p2=[c+side*.327,pin-.352],p3=[c+side*.285,pin-.424];
     h.segment(p0,p1,z+.103,.124,.041,brass,metal,.084);
     h.segment(p1,p2,z+.102,.081,.044,brass,metal,.047);
     h.segment(p2,p3,z+.038,.054,.16,carmine,enamel,.015);
     h.segment([c+side*.084,pin-.057],p1,z+.126,.018,.009,night);
     screw(h,...p1,z+.132,.029);
   }
 });
 h.disk(c,pin,z-.146,.075,.601,bronze);
 jewel(h,c,pin,z+.155,.108,opal);
 // Rear clock plates and chains stay still while the teeth advance.
 for(let side of S){
   const x=c+side*.683;
   h.rail([x,.43,z-.319],[x,3.78,z-.319],.012,gilt,metal,6);
   const drop=side>0?1.14:2.953;
   h.turn(x,drop,z-.319,[[.005,-.244],[.047,-.205],[.073,-.142],[.073,.159],[.057,.184],[.006,.218]],brass,metal,16,'y');
   for(let sign of S)h.cylinder(x,drop+sign*.124,z-.319,.079,.027,bronze,metal,12);
 }
 for(const wheel of train)h.segment([wheel.x,wheel.y],[c+(wheel.x<c?-.72:.72),wheel.y+.23],z-.299,.066,.062,bronze);
 for(let i=0;i<17;i++)h.radial(c,pin,z-.359,pi*1.5+(i-8)*.0223,2.982,i%4?3.022:3.074,.009,.012,gilt);
 a.batch(h,'EPOCH · Toothed train and anchor',30);
 return t=>{
   const beats=t/.6,step=Math.floor(beats),phase=beats-step;
   const release=ease((phase-.002)/.151);
   const angle=-tau*(step+release)/60;
   for(const w of train)w.pivot(w.zero+w.ratio*angle);
   swing(.143*sn(pi*beats));
   fork(-.031*sn(pi*beats));
 };
}

export const hitTimes=[.48,1.68,2.88,4.08,5.28,6.48,8.28,10.08];
export const chimeOrder=[0,1,2,3,2,1,0,3];
export function carillon(a){
 const h=new Casting(),x=2.685,z=-6.91;
 const bends=[],strikers=[];
 // Four separately suspended cast bells. The descant pair occupy the
 // upper yoke, the larger and lower-pitched pair are hung below.
 for(let i=0;i<4;i++){
   const s=i%2?1:-1,u=x+s*.406,y=i<2?3.018:1.612;
   const r=.205+.021*i,p=y+r*.868;
   const bend=a.pivot(u,p);bends.push(bend);
   const hammer=a.pivot(u+s*.349,y+.28);strikers.push(hammer);
   h.box(u,p+.21,z,.053,.416,.076,bronze);
   h.rail([u,p+.23,z-.43],[u,p+.23,z+.047],.043,brass,metal,8);
   h.rail([u,p+.23,z-.34],[u,p+.327,z-.103],.026,steel,metal,8);
   h.disk(u,p,z,.073,.197,pewter,metal,14);
   jewel(h,u,p,z+.086,.041,opal);
   h.part(bend.id,()=>{
     const profile=[[.02,.95],[.32,.81],[.48,.63],[.531,.39],[.595,-.09],[.714,-.4],
       [.936,-.625],[1,-.697],[1,-.772],[.921,-.79],[.76,-.624],[.63,-.454],[.41,.325],[.025,.48]];
     const contour=profile.map(([a,b])=>[r*a,r*b]);
     h.turn(u,y,z,contour.slice(0,9),i===2?bronze:brass,metal,26,'y');
     h.turn(u,y,z,contour.slice(8),0x673117,metal,26,'y');
     for(let t of S){
       h.ring(u,y+t*.043*r,z,.61*r,.0044,bronze,metal,20,4,'y');
     }
     h.sphere(u,y-.012,z+.601*r,.029,i===2?gilt:bronze,metal,10,1.41,.37);
     for(const [v,w] of [[.568,.528],[.291,.562],[-.372,.723],[-.67,.984]]){
       h.ring(u,y+v*r,z,r*w,.008,gilt,metal,28,5,'y');
     }
     h.cylinder(u,y-.13*r,z,r*.042,1.75*r,pewter);
     h.sphere(u,y-r,z,r*.17,bronze,metal,12);
     h.lamp(3,i,()=>{
       h.ring(u,y-.782*r,z,.957*r,.009,snow,11.68,28,5,'y');
       h.ring(u,y-.409*r,z,.55*r,.01,0xffa14a,11.42,18,4,'y');
     });
   });
   // The head of the hammer rests clear of the sound bow between notes.
   const px=u+s*.349,py=y+.28,hx=u+s*(r*.926+.042),hy=y-r*.616;
   h.disk(px,py,z-.188,.039,.542,bronze);
   h.part(hammer.id,()=>{
     h.segment([px,py],[hx,hy],z,.033,.034,steel,metal,.026);
     h.sphere(hx,hy,z,.052,bronze,metal,14);
     h.cylinder(hx,hy,z,.047,.093,brass,metal,14,'x');
     h.lamp(3,i,()=>h.cylinder(hx-s*.049,hy,z,.037,.014,snow,11.74,14,'x'));
   });
   screw(h,px,py,z+.082,.027);
   for(let sign of S)h.lamp(3,i,()=>{
     h.arc(u,y,z-.236,.34,.012,pi*(.5*sign-.377),pi*(.5*sign+.377),i<2?opal:gilt,11.33,18);
   });
 }
 for(let j=-8;j<=8;j++){
   const u=x+j*.089,v=.858+Math.abs(j)*.114;
   h.cylinder(u,2.011,z-.492,.029,3.417,j%3===1?steel:bronze,metal,9);
   for(const y of [v,3.631])h.cylinder(u,y,z-.492,.038,.062,brass,metal,9);
   h.lamp(3,(j+8)%4,()=>h.cylinder(u,v,z-.494,.0294,.297,opal,11.36,10));
 }
 a.batch(h,'EPOCH · Four-note suspended carillon',30);
 return age=>{
   for(let i=0;i<4;i++){
     const side=i%2?1:-1;
     let spark=0,tilt=0,pose=.116;
     for(let j=0;j<hitTimes.length;j++){
       if(chimeOrder[j]!==i)continue;
       const d=age-hitTimes[j];
       if(d<-.39||d>2.42)continue;
       const ring=Math.max(0,d);
       pose+=.319*ease((d+.39)/.245)-.435*ease((d+.145)/.145)+.116*ease(d/.167);
       tilt-=Math.sin(17.12*ring)*.143*Math.exp(-2.281*ring);
       spark+=ease((d+.064)/.064)*Math.exp(-3.05*ring);
     }
     strikers[i](side*pose);bends[i](side*tilt);
     a.notes.setComponent(i,spark);
   }
 };
}

