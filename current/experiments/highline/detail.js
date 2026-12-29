import {edge,colors as c,satin,glow,bronze,porcelain,wood,linear as lit,interpolate} from './kit.js';
export const TAU=Math.PI*2;
const {hypot,ceil,PI,atan2,cos,sin,min,max}=Math;
// All decorative parts share this metric frame. A placement authored here
// is also a valid transform for furniture in an external scene.
export function frame(x,z,a=0){
 const u=cos(a),w=sin(a);
 return {x,z,a,u,w,
  at:(i,j)=>[x+u*i+w*j,z-w*i+u*j],
  p:(i,y,j)=>[x+u*i+w*j,y,z-w*i+u*j],
  box:(g,i,y,j,b,h,d,k,m=satin,r=0)=>g.box(x+u*i+w*j,y,z-w*i+u*j,b,h,d,k,m,a+r)}
}
export function oval(x,z,r,t=r,n=24,a=0){
 return Array.from({length:n},(_,i)=>[x+r*cos(a+TAU*i/n),z+t*sin(a+TAU*i/n)])
}
export function polar(x,z,r,t=r,a=0){
 return [x+r*cos(a),z+t*sin(a)]
}
export function ring(g,x,z,y,r,w,col,kind=satin,n=36,h=.013,rz=r){
 g.rail(oval(x,z,r,rz,n),y,h,w,col,kind)
}
export function band(g,R,S,col,kind=satin,seed=0,closed=true){
 for(let i=0;i<(closed?R.length:R.length-1);i++){
   let j=(i+1)%R.length;
   g.polygon([R[i],R[j],S[j],S[i]],col,kind,seed)
 }
}
export function tube(g,points,r,c,m=satin,n=5){
 for(let i=1;i<points.length;i++)g.pin(points[i-1],points[i],r,c,m,n)
}
export function radiusBox(g,x,y,z,r,h,col,m,n=12,b=.023){
 const t=min(r*.31,h*.26,b);
 g.stick(x,y,z,t,r-t,col,m,n,r);
 g.stick(x,y+t,z,h-2*t,r,col,m,n);
 g.stick(x,y+h-t,z,t,r,col,m,n,r-t)
}
// Normal-continuous body of revolution. The northern meridian is duplicated
// only at the UV seam. Profile pairs are [radius, relative height].
export function lathe(g,p,profile,col,m,n=14,section=0){
 const [x,y,z]=p;
 const vs=[],ns=[];
 for(let i=0;i<profile.length;i++){
   const a=profile[max(0,i-1)],b=profile[min(i+1,profile.length-1)],r=b[1]-a[1],u=a[0]-b[0],d=hypot(r,u)||1;
   let row=[],norm=[];
   for(let j=0;j<n;j++){
     const t=TAU*j/n;
     row.push([x+profile[i][0]*cos(t),y+profile[i][1],z+profile[i][0]*sin(t)]);
     norm.push([cos(t)*r/d,u/d,sin(t)*r/d])
   }
   vs.push(row);ns.push(norm)
 }
 for(let i=1;i<profile.length;i++)for(let j=0;j<n;j++){
   const k=(j+1)%n,r=i-1;
   const indices=[[r,j],[i,j],[i,k],[r,k]];
   if(profile[i][0]<.000001)indices.splice(2,1);
   if(profile[r][0]<.000001)indices.pop();
   if(indices.length<3)continue;
   const p0=g.n.length;
   g.polygon(indices.map(([u,v])=>vs[u][v]),col,m,section);
   if(g.n.length>p0)indices.forEach(([u,v],l)=>{const A=ns[u][v];for(let t=0;t<3;t++)g.n[p0+l*3+t]=A[t]})
 }
}
export function ellipsoid(g,x,y,z,r,h,col,m,n=9,l=5){
 lathe(g,[x,y,z],Array.from({length:l+1},(_,j)=>{const t=(j/l-.5)*PI;return [j===0||j===l?0:r*cos(t),h*sin(t)]}),col,m,n);
}
export function arcBoard(g,x,y,z,inner,outer,a,b,h,col,m,n=34){
 for(let j=0;j<n;j++){
   const t=a+(b-a)*j/n,u=a+(b-a)*(j+1)/n;
   g.body([polar(x,z,inner,inner,t),polar(x,z,outer,outer,t),polar(x,z,outer,outer,u),polar(x,z,inner,inner,u)],y,y+h,col,m)
 }
}
export function bellLamp(g,x,y,z,h=2.7,s=1){
 g.stick(x,y,z,.207*s,.174*s,c.iron,satin,10,.156*s);
 g.stick(x,y+.148*s,z,h-.31*s,.069*s,c.bronze,bronze,8,.044*s);
 for(const v of [.317,.367,h-.762,h-.428])g.stick(x,y+v,z,.042,.087*s,c.brass,bronze,9);
 lathe(g,[x,y+h-.62*s,z],[[.068,0],[.107,.19],[.177,.261],[.197,.35],[.167,.511],[.091,.59],[.042,.62]].map(v=>v.map(x=>x*s)),lit(0xffcf89,2.94),glow,12);
 g.stick(x,y+h-.123*s,z,.191*s,.237*s,c.bronze,bronze,12,.047*s);
 g.stick(x,y+h+.019*s,z,.089*s,.058*s,lit(c.white,.89),glow,9,.019*s);
 for(let i=0;i<4;i++){
   const a=i*PI/2,u=cos(a)*s,v=sin(a)*s;
   g.pin([x+.116*u,y+h-.429*s,z+.116*v],[x+.217*u,y+h-.102*s,z+.217*v],.012*s,c.bronze,bronze,4)
 }
}
export function makeLayout(){
 const volumes=[],light=[],seats=[],people=[],wind=[],destinations=[];
 function block(site,x,z,w,d,a=0,kind='furniture'){
   volumes.push({site,x,z,w,d,a,kind})
 }
 function wall(site,A,B,w,kind='screen'){
   const l=hypot(B[0]-A[0],B[1]-A[1]);
   block(site,(A[0]+B[0])*.5,(A[1]+B[1])*.5,l,w,atan2(A[1]-B[1],B[0]-A[0]),kind)
 }
 function spot(site,x,z,r,value=.3,v=r,a=0,kind=0){light.push([site,x,z,r,v,a,value,kind])}
 const contact=(site,x,z,r,value=.46,v=r,a=0)=>spot(site,x,z,r,value,v,a,1);
 return {volumes,light,seats,people,wind,destinations,block,wall,spot,contact}
}
