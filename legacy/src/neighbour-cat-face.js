const {sin,cos,PI,abs,sqrt,max,min,floor}=Math,tau=2*PI;
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const sat=t=>max(0,min(1,t));
const ease=t=>{const a=sat(t);return a*a*(3-2*a)};

export function face({point,patch,ball,tube,tuft,rng},F){
  const rows=[[-72,2,4,27],[-65,34,41,24],[-56,49,54,14],[-41,67,64,7],
    [-23,79,74,2],[-4,80,78,0],[16,78,77,-1],[36,74,72,-1],
    [53,61,61,-3],[66,43,44,-4],[74,21,24,-6],[76,2,3,-6]];
  function row(y){
    let i=1;while(i<rows.length-1&&rows[i][0]<y)i++;
    const a=rows[i-1],b=rows[i];
    return mix(a,b,sat((y-a[0])/(b[0]-a[0])));
  }
  function front(x,y){
    const [,w,d,z]=row(y);
    return z+d*sqrt(max(.002,1-(x/w)**2));
  }
  function patchwork(x,y,z){
    const side=x<0;
    const bar=cos(.226*x+.054*y+.046*z+1.33*sin(y*.057));
    const colour=side?mix(F.slate,F.coal,ease((bar-.071)*1.72)):
      mix(F.honey,F.ginger,ease((bar-.29)*1.77));
    const bridge=abs(x-4.9*sin(y*.052))-17+(.32*y)+2.89*sin(y*.238);
    const white=max(1-ease((y+41+.14*x+sin(.143*x)*6)/19),
      (1-ease(bridge/7))*ease((z-14)/34));
    return mix(colour,F.milk,white);
  }
  function skull(a,y){
    const [,w,d,z]=row(y),p=[w*sin(a),y,z+d*cos(a)];
    return [p,patchwork(...p)];
  }
  patch(80,63,(u,v)=>point(...skull(u*tau,-72+148*v),3));
  for(let j=0;j<7301;j++){
    const a=tau*rng(),h=-70+145*rng(),[p,c]=skull(a,h),w=sin(a),z=cos(a);
    const mask=abs(abs(p[0])-33)/25+abs(h-9)/24;
    if(mask<1.29&&z>0)continue;
    const r=(1.8+4.4*rng())*(1+.637*ease((-h-2)/24));
    tuft(p,[w*r*1.56,(h<9?-1:.51)*r,z*r*.451-2.21],
      [z*.741,.131,-w*.741],c,3,[w,h/73,z]);
  }
  // The nose bridge, chin, two whisker pads and the short philtrum.
  ball(3,[0,-52.5,60],[25,14.2,26],F.milk);
  patch(24,14,(u,v)=>{
    const x=(u-.5)*(22+17*v),y=10-33.4*v;
    point([x,y,front(x,y)+.351+20.3*Math.pow(sin(u*PI),1.44)*v**1.8],F.milk,3);
  },false);
  for(let j=0;j<2;j++){
    const s=j?1:-1,bone=4+j;
    const mask=s>0?F.ginger:F.coal;
    ball(3,[s*13.41,-33.7,71.7],[23.3,17.82,22.81],F.milk,0,26,16);
    for(let k=0;k<3;k++)for(let m=0;m<3;m++){
      const x=16+5.3*k+1.79*m,y=-39.1+3.81*m+.71*k;
      const z=71.7+22.81*sqrt(max(0,1-((x-13.41)/23.3)**2-((y+33.7)/17.82)**2));
      ball(3,[x*s,y,z],[.78,.671,.44],F.lip,3,6,4);
    }
    tube(3,[[0,-36,90.81],[s*2,-39,90.9],[s*6,-42,90.82],[s*11,-44,90.41],
      [s*16,-44.4,90.42],[s*20,-43.1,90.9],[s*24,-41.1,89.4]],
      [.981,1.07,.98,.93,.86,.63,.09],F.lip,3,7);
    // Arched, asymmetrical ear cups with a rolled dark edge and pale furnishings.
    const ear=(u,v,inner)=>{
      const q=u*2-1,flap=1-v**1.51;
      const x=13.4*v+q*(36*flap+2.088),y=v*66+(1-v)*(q*7-17);
      const z=15.28-9.3*v+8.7*q*q-10.3*q;
      return [s*x,y,z+inner];
    };
    patch(20,18,(u,v)=>point(ear(u,v,1.42),mix(mask,F.lip,v*.56),bone),false);
    patch(20,18,(u,v)=>{
      const x=.5+(u-.5)*.731,y=.11+.79*v;
      point(ear(x,y,3.19),mix(F.ear,F.lip,.31+.44*sin(PI*u)*(1-.836*v)),bone,3);
    },false);
    patch(20,18,(u,v)=>{
      const k=4.67+31.3*sin(PI*u)*(1-v);
      point(ear(u,v,-k),mask,bone);
    },false);
    for(const edge of [0,1]){
      patch(1,18,(u,v)=>point(ear(edge,v,1.42-6.1*u),mask,bone),false);
      tube(bone,Array.from({length:14},(_,i)=>ear(edge,i/13,1)),Array.from({length:14},(_,i)=>4.67-2.65*i/13),mask);
    }
    ball(bone,[13.4*s,65,4],[5.1,5.1,6.55],mask,0,10,8);
    for(let i=0;i<339;i++){
      const edge=i%2,v=rng()*.93,p=ear(edge?.917:.081,v,8.19);
      const h=7.8+rng()*19.1;
      tuft(p,[s*(edge?-1:1)*h*(1-v),h*.671,h*.28],[.13,.89,.09],i%3?F.milk:mask,bone,[0,0,1]);
    }
    // Eyelids and irises meet on a gently bowed arc as the cat blinks.
    const centerY=7;
    function lid(u,v,xScale=1,puff=0,closed=false){
      const f=2*u-1,w=Math.pow(max(0,1-f*f),.663);
      const x=s*(32.4+18.8*f*xScale);
      const cy=centerY+f*4.76;
      const y=cy+(closed?-2.44*w+(v-.5)*.236:
        (v<.5?(v-.5)*23.63:(v-.5)*28.57)*w*xScale);
      return [x,y,front(x,y)+1.64+puff+(closed?.39:6.01*w*w*sin(PI*v))];
    }
    patch(32,18,(u,v)=>{
      const p=lid(u,v);
      point(p,F.slate,3,j?7:6,[(abs(p[0])-32.4)/16.7,(p[1]-7.6)/16.7],lid(u,v,1,0,true));
    },false);
    for(const open of [0,1]){
      patch(32,4,(u,v)=>{
        const w=1+.126*v;
        const p=lid(u,open,w,.1+.667*sin(PI*v));
        const q=lid(u,open,w,.18,true);
        q[1]+=(open?1:-1)*v*.871;
        point(p,v>.77?mask:F.coal,3,3,[0,0],q);
      },false);
      patch(32,5,(u,v)=>{
        const w=1.118+.211*v;
        const p=lid(u,open,w,.13-1.56*v);
        const q=lid(u,open,w,.071,true);
        q[1]+=(open?1:-1)*(.807+4*v);
        point(p,patchwork(...p),3,0,[0,0],q);
      },false);
    }
    for(let j=0;j<10;j++){
      const h=-42.7+1.966*j,x=19+rng()*9,z=85.46+2.91*rng();
      const scale=.61+.383*rng(),path=[],r=[];
      for(let k=0;k<=9;k++){
        const t=k/9;
        path.push([s*(x+96*t*scale),h+t*(4.3*j-19)-18*t*t,z+13*sin(PI*t)-11.1*t*t]);
        r.push(.383-.36*t);
      }
      tube(3,path,r,F.milk,2,4);
    }
    for(let j=0;j<4;j++){
      const x=22.1+j*2.911,y=28+1.36*j,z=front(x,y);
      tube(3,Array.from({length:6},(_,i)=>{
        const t=i/5;return [s*(x+(18+j*3.119)*t),y+37*t-11*t*t,z+28*t-17*t*t];
      }),[.296,.224,.218,.15,.09,.031],F.milk,2,4);
    }
  }
  // Velvet triangular nose with a darker fold at each nostril.
  const nose=[[-33,1.15,2.49,94.21],[-31,4.217,4.64,94.51],[-25.4,10.6,6.04,94.51],[-21,12,5.73,94.49],[-19,9.77,4.03,93.8],[-18.4,.81,.75,92.2]];
  patch(31,nose.length-1,(u,v,i,j)=>{
    const [h,w,d,z]=nose[j],a=u*tau;
    point([w*sin(a),h,z+d*cos(a)],mix(F.lip,F.peach,.18+.822*v),3,3);
  });
  for(const s of [-1,1])tube(3,[[s*4.746,-27,99.17],[s*6,-24.4,99.26],[s*8.17,-22.93,98.4],[s*10.6,-23,96.1]],
    [.22,1.138,1.6,.58],F.nose,3,8);
  tube(3,[[0,-31.1,95.84],[0,-33.63,93.21],[0,-36.43,90.81]],.73,F.lip,3,6);
  ball(8,[0,-1,-3],[8.62,5.73,12.9],F.peach,3);
}
