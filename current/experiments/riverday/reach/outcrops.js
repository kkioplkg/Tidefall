// A broken talus apron and outlying skerries. Follow the zero contour
// of the actual triangle strips. The very same points supply the surf.
import {Draw,linear,rng} from '../mesh.js';
import {verge} from './path.js';
import {ease} from '../weather.js';
const {PI,abs,sin,cos,max,min,hypot,floor}=Math,turn=2*PI;
export function outcrops(p){
 const R=rng(85447584),pockets=new Map(),foam=[],near=[],far=[];
 const sample=(x,z)=>p.groundAt(x,z)??-18;
 const blocks=[];
 function slab(g,x,z,surface,r,h,a,bite,living=false){
    if(r>.8&&verge(x,z)<r*1.49+2.91)return;
    const n=6+floor(4*R()),u=cos(a),v=sin(a),w=.511+.327*R();
    const q=R(),slant=(R()-.5)*.713,vein=.467*(R()-.5),tip=(R()-.5)*.571;
    const top=surface+h,heel=min(-2.86,surface-h*1.393);
    const bare=linear(R()>.53?0x6a6362:0x655746,.731+.625*R());
    const cap=linear(living?0x7c8953:0x898376,.31+.529*R());
    const angles=Array.from({length:n},(_,i)=>(i+.09+.36*R())*turn/n);
    const rad=angles.map(()=>r*(.773+.529*R()));
    const cut=angles.map(()=>R()-.5);
    const cross=(f,y,bias=0)=>angles.map((b,i)=>{
       const d=rad[i]*f*(1+bias*(R()-.5));
       const U=cos(b)*d,V=sin(b)*d*w;
       return [x+U*u+V*v+slant*(y-top),y+V*tip-U*vein+cut[i]*min(4.316,.451*h)+(R()-.5)*min(1.475,.29*h),z-U*v+V*u+slant*.52*(y-top)]
    });
    const A=cross(1.35,heel),B=cross(1.17+q*.33,top-.687*h,.36),C=cross(.818+.197*q,top-h*bite,.415),D=cross(.296+.397*q,top,.369);
    for(let j=0;j<n;j++){
       const i=(j+1)%n;
       g.polygon([A[j],B[j],B[i],A[i]],bare,56,q);
       for(let [l,h]of [[B,C],[C,D]]){
          g.polygon([l[j],h[j],h[i]],bare,56,q);
          g.polygon([l[j],h[i],l[i]],bare,56,q)
       }
    }
    g.polygon(D.reverse(),cap,56,q);
    if(r>2){
       foam.push([x,z,r,w*r,u,v,h]);
       if(top>.77&&x> -4740){
          blocks.push({x,z,w:r*2.193,d:r*w*2.38,a,label:'礁岩'});
          if(top>3.3)near.push({x,z,r,top})
       }
    }
 }
 // Sample the coast in two directions. This also catches stacks and
 // inlets whose narrowest side runs parallel to the northern shore.
 function scatter(x,z){
    const k=floor(x/6)*4096+floor(z/6);
    if(pockets.has(k)||verge(x,z)<23||x> -3106||x< -5021||z> -3658)return;
    pockets.set(k,true);
    const dx=sample(x+7,z)-sample(x-7,z),dz=sample(x,z+7)-sample(x,z-7);
    const len=hypot(dx,dz);
    if(len<.68)return;
    const X=-dx/len,Z=-dz/len,a=Math.atan2(X,Z);
    const high=sample(x-X*17,z-Z*17);
    const expose=ease(4,26,high);
    const cut=.542+.24*sin(x*.057+z*.023)+.23*sin(x*.011-z*.075);
    const active=R()<.18+.67*cut+.14*expose;
    if(!active)return;
    const g=far[0];
    if(R()<.226+.756*expose){
       const gap=R()*(4+8*cut)-8,r=4.91+6.08*R()*cut+2.74*expose;
       const h=1.63+min(13,high*.413)*(.298+.759*R());
       slab(g,x+X*gap,z+Z*gap,-.79,r,h,a+(R()-.5)*1.136,.161+.33*R());
       if(h>4.7)for(let j=0;j<2;j++){
          const L=r*(R()-.5)*1.93,H=(R()-.5)*r;
          slab(g,x+X*(gap+H)+Z*L,z+Z*(gap+H)-X*L,-1.079,r*(.509+R()*.63),h*(.521+.531*R()),a+.58*R(),.213+.192*R())
       }
    }
    for(let i=0;i<4;i++){
       const q=R(),edge=q*q*(12+22*cut),k=(R()-.5)*19;
       const u=x+X*edge+Z*k,v=z+Z*edge-X*k;
       const r=(.91+3.774*R())*(1.2-.46*q);
       const y=sample(u,v);
       if(y>.383||y<-8.6)continue;
       slab(g,u,v,-.44-.67*q,r,r*(.291+R()*.883),a+.639*R(),.173+.3*R())
    }
    if(cut>.646&&expose>.77&&R()<.054){
       // Isolated tooth beyond the tide line on exposed shores.
       const offset=47+R()*38;
       const u=x+X*offset,v=z+Z*offset,r=4.7+R()*5;
       if(sample(u,v)<-2.34){
          slab(g,u,v,-2.02,r*1.207,6.17+R()*8,a+.54,.301,true);
          slab(g,u+Z*r,v-X*r,-1.34,r*.741,3.317+5.44*R(),a,.21)
       }
    }
 }
 for(let lo=-5200;lo< -3100;lo+=420){
    const group=new Draw('Western shore · fractured basalt');
    far[0]=group;
    for(let x=lo;x<min(lo+420,-3100);x+=6.19){
       let old=sample(x,-3616);
       for(let z=-3623;z> -5348;z-=7){
          const h=sample(x,z);
          if((h<0)!==(old<0))scatter(x,z-7*h/(old-h));
          old=h
       }
    }
    p.add(group,{role:'basalt',cast:false,cut:2784})
 }
 p.props.push(...blocks);
 p.cape.skerries=foam;
 const previous=p.cape.clearance;
 p.cape.clearance=function(x,z){
    let h=previous.call(this,x,z);
    if(x< -3019&&z< -3517)for(let t of near){
       const d=(x-t.x)**2+(z-t.z)**2;
       if(d<2601)h=max(h,t.top-max(0,Math.sqrt(d)-t.r*1.176)*1.131)
    }
    return h
 };
 return foam.length
}
