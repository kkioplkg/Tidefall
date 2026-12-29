// Metric profiles used by the original customs arcade and later stations.
// A frame has +U to the viewer's right, +Y up and +V pointing at the street.
import {bronze,glow,linear} from '../kit.js';
import {colours as C} from './base.js';
const {sin,cos,hypot,PI,max,atan2,abs,sqrt}=Math;
export const curve=(n,F)=>Array.from({length:n+1},(_,i)=>F(i/n,i));
export const bow=(w,h,y=0,u=0,n=22,a=0,b=PI)=>curve(n,i=>[u-w*cos(a+i*(b-a)),y+h*sin(a+i*(b-a))]);
export const oval=(u,y,w,h,n=28)=>bow(w,h,y,u,n,0,2*PI);
export function strand(g,F,points,v,w,d,c,k=bronze){
 for(let i=1;i<points.length;i++)
    g.truss(F.p(...points[i-1],v),F.p(...points[i],v),w,d,c,k)
}
export function arc(g,F,u,y,v,w,h,t,d,c,k=0,n=22,a=0,b=PI){
 const A=bow(w,h,y,u,n,a,b),B=bow(w+t,h+t,y,u,n,a,b);
 rim(g,F,A,B,v,d,c,k)
}
export function rim(g,F,A,B,v,d,c,k=0){
 const a=v+d*.5,b=v-d*.5;
 for(let i=1;i<A.length;i++){
    const p=A[i-1],q=A[i],P=B[i-1],Q=B[i];
    g.polygon([F.p(...p,a),F.p(...q,a),F.p(...Q,a),F.p(...P,a)],c,k);
    if(!d)continue;
    g.polygon([F.p(...P,b),F.p(...Q,b),F.p(...q,b),F.p(...p,b)],c,k);
    g.polygon([F.p(...p,b),F.p(...q,b),F.p(...q,a),F.p(...p,a)],c,k);
    g.polygon([F.p(...P,a),F.p(...Q,a),F.p(...Q,b),F.p(...P,b)],c,k);
    if(i===1&&hypot(A.at(-1)[0]-p[0],A.at(-1)[1]-p[1])>.00001){
       g.polygon([F.p(...p,b),F.p(...p,a),F.p(...P,a),F.p(...P,b)],c,k)
    }
    if(i===A.length-1&&hypot(q[0]-A[0][0],q[1]-A[0][1])>.00001){
       g.polygon([F.p(...Q,b),F.p(...Q,a),F.p(...q,a),F.p(...q,b)],c,k)
    }
 }
}
export function disk(g,F,u,y,v,w,h,t,c,k=0,n=22){
 const P=oval(u,y,w,h,n).slice(0,n);
 g.polygon(P.map(([x,Y])=>F.p(x,Y,v+.5*t)).reverse(),c,k);
 if(t>0){
    g.polygon(P.map(([x,Y])=>F.p(x,Y,v-.5*t)),c,k);
    for(let i=0;i<n;i++){
       let p=P[i],q=P[(i+1)%n];
       g.polygon([F.p(...p,v+t*.5),F.p(...q,v+t*.5),F.p(...q,v-t*.5),F.p(...p,v-t*.5)],c,k)
    }
 }
}
// Fill from a shaped lintel to a horizontal datum, or invert to form transoms.
export function fill(g,F,P,Y,v,d,col,k=0,mix=0){
 const a=v+d*.5,b=v-d*.5;
 for(let i=1;i<P.length;i++){
    const p=P[i-1],q=P[i],m=F.p(...p,a),n=F.p(...q,a),u=F.p(p[0],Y,a),w=F.p(q[0],Y,a);
    const h=Y>p[1]+1e-6||Y>q[1]+1e-6;
    let c=h?[m,n,w,u]:[u,w,n,m];
    if(abs(p[1]-Y)<1e-6||abs(q[1]-Y)<1e-6){
       if(abs(p[1]-Y)<1e-6)c.pop();
       if(abs(q[1]-Y)<1e-6)c.splice(1,1)
    }
    if(c.length>2)g.polygon(c,col,k,mix);
    if(!d)continue;
    const M=F.p(...p,b),N=F.p(...q,b),U=F.p(p[0],Y,b),W=F.p(q[0],Y,b);
    if(c.length>2)g.polygon(c.map(([x,y,z])=>[x-F.w*d,y,z-F.u*d]).reverse(),col,k,mix);
    g.polygon(h?[M,N,n,m]:[m,n,N,M],col,k);
    g.polygon(h?[u,w,W,U]:[U,W,w,u],col,k);
    if(i===1)g.polygon([U,u,m,M],col,k);
    if(i===P.length-1)g.polygon([N,n,w,W],col,k)
 }
}
export function petal(g,F,u,y,v,w,h,a,col,k=0,n=9){
 const pts=[];
 for(let i=0;i<n;i++){
    let b=2*PI*i/n,along=h*(1-cos(b))*.5,across=w*sin(b)*(.74-.267*cos(b));
    pts.push(F.p(u+along*sin(a)-across*cos(a),y+along*cos(a)+across*sin(a),v))
 }
 g.polygon(pts,col,k)
}
export function irisMark(g,F,u,y,v,r,c=C.brass,k=bronze){
 const pos=(x,d)=>[u+x*r,y+d*r];
 for(let sign of [-1,1]){
   petal(g,F,...pos(sign*.029,-.07),v,.201*r,.94*r,sign*.778,c,k);
   petal(g,F,...pos(0,-.065),v+.001,.149*r,.77*r,sign*2.14,c,k);
   g.truss(F.p(...pos(0,-.64),v),F.p(...pos(sign*.58,-.37),v),r*.049,r*.036,c,k)
 }
 petal(g,F,...pos(0,-.159),v+.002,.217*r,1.184*r,0,c,k);
 F.box(g,u,y-r*.393,v,.061*r,r*1.14,.042*r,c,k);
 disk(g,F,u,y-.112*r,v+.014*r,.137*r,.131*r,0,C.honey,glow,8)
}
export function practical(g,p,power,radius=.098){
 (g.lamps??=[]).push([...p,power,radius])
}
