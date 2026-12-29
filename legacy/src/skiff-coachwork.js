import {paint,alloy,carbon,rubber,lamp,thrust,label,grille,
  onyx,graphite,steel,bronze,copper,navy,ice,ember,fog,pearl} from './skiff-finish.js';

const tau=2*Math.PI,sides=[-1,1],tin=0x596573,hot=0x916548,black=0x161923;
const lerp=(a,b,t)=>a+t*(b-a);
const profile=[[-.695,.814],[-.511,.947],[-.201,1.016],[.389,.982],[.661,.868],[.841,.695],[.991,.43]];
const at=(a,x)=>{
  let i=1;
  while(i<a.length-1&&a[i][0]<x)i++;
  const l=a[i-1],r=a[i],t=(x-l[0])/(r[0]-l[0]);
  return r.map((v,j)=>lerp(l[j],v,t));
};
const stripe=(h,path,r,c,m=alloy,n=5)=>{
  for(let i=1;i<path.length;i++)h.rail(path[i-1],path[i],r,c,m,n);
};

// Continuous vents on the centreline, with a cast sill under each blade.
export function exchanger(h){
  const top=(s,u,z,delta=0)=>{
    const t=(z-1.705)/.679;
    return [s*(.021+u*(.453-.111*t)),1.047-.116*t-.049*u+delta,z];
  };
  for(const s of sides){
    h.skin([1.701,2.079,2.29,2.386].map(z=>[
      top(s,0,z),top(s,1,z),top(s,1.045,z,-.019),top(s,1.045,z,-.112)
    ]),onyx,carbon);
    for(let j=0;j<7;j++){
      const z=1.716+.0931*j;
      const flap=(u,e,d)=>top(s,u,z+e,d);
      h.skin([0,.47,1].map(u=>[
        flap(u,.0,.005),flap(u,.04,.017),flap(u,.079,.012),flap(u,.079,-.011)
      ]),graphite,alloy);
      h.rail(flap(.013,.078,.009),flap(.994,.078,.009),.0048,j===6?ember:tin,j===6?lamp:alloy,6);
    }
    stripe(h,[1.689,1.941,2.2,2.392].map(z=>top(s,1.021,z,.006)),.0098,tin);
    h.rail(top(s,0,1.694,.009),top(s,0,2.38,.009),.004,bronze);
  }
  h.rail([0,1.059,1.67],[0,.938,2.39],.024,graphite,alloy,10);
}

function cowl(h,s,sections){
  const skin=(t,z,d=0)=>{
    const [,x,w,y,b]=at(sections,z);
    return [s*(x+w*t),y+b*at(profile,t)[1]+d,z];
  };
  const field=(t,u,a,b,p,c,m,k=0)=>h.q(skin(t,a,p),skin(u,a,p),skin(u,b,p),skin(t,b,p),c,m,k);
  // The forward shoulders sit in the pilot's view. Carry the original
  // ivory through the recessed titanium hatch and its exposed hinges.
  for(const [lo,hi] of [[-2.31,-.99],[.428,2.091]]){
    const zs=[lo,...sections.map(v=>v[0]).filter(z=>z>lo&&z<hi),hi];
    h.skin(zs.map(z=>[skin(.117,z,.0039),skin(.148,z,.0039)]),bronze,alloy);
    h.skin(zs.map(z=>[skin(.152,z,.003),skin(.223,z,.003)]),navy,paint);
    h.skin(zs.map(z=>[skin(.236,z,.0031),skin(.246,z,.0031)]),tin,alloy);
    h.skin(zs.map(z=>[skin(.832,z,.0041),skin(.858,z,.0041)]),graphite,rubber);
    h.skin(zs.map(z=>[skin(.853,z,.0044),skin(.886,z,.0044)]),bronze,alloy);
  }
  for(const [l,r] of [[-1.692,-1.411],[-1.342,-1.078],[.829,1.289]]){
    const outer=l>0?.414:.764,inner=l>0?-.446:.31;
    const z=[l,l+.016,.5*(l+r),r-.017,r];
    h.skin(z.map((v,j)=>{
      const end=j===0||j===4?.037:0;
      return [skin(inner+end,v,.009),skin(.5*(outer+inner),v,.009),skin(outer-end,v,.009)];
    }),onyx,carbon);
    for(const edge of [outer,inner]){
      const p=z.map(v=>skin(edge,v,.011));
      stripe(h,p,.0052,tin);
    }
    const n=l>0?6:5;
    for(let i=0;i<n;i++){
      const a=lerp(l+.017,r-.051,i/(n-1)),length=(r-l)/n*.63;
      const t=inner+.036,u=outer-.036;
      h.skin([t,.5*(t+u),u].map(q=>[skin(q,a,.011),skin(q,a+.021,.024),
        skin(q,a+length,.02),skin(q,a+length,.008)]),i===n-1?tin:graphite,alloy);
      stripe(h,[t,.5*(t+u),u].map(q=>skin(q,a+length,.023)),.0038,i===n-1?bronze:steel);
    }
  }
  // The two bleed slot banks leave the instrument-side hatch unbroken.
  for(const z of [-1.711,-1.019,1.523,1.832]){
    for(const q of [-.384,.565]){
      const p=skin(q,z,.012);
      h.rail([p[0],p[1]-.017,z],p,.0145,graphite,alloy,8);
      const f=(u,v,d)=>[p[0]+u,p[1]+d,p[2]+v];
      h.q(f(-.0096,-.0096,.0002),f(.0096,-.0096,.0002),f(.0096,.0096,.0002),f(-.0096,.0096,.0002),tin,alloy);
      h.rail(f(-.005,-.004,.0003),f(.005,.004,.0003),.0018,onyx,rubber,4);
    }
  }
  for(let j=0;j<3;j++)field(-.43,-.186,-1.28+j*.058,-1.251+j*.058,.005,j?navy:copper,paint);
  for(const [u,v,a,b] of [[-.456,-.261,-1.68,-1.423],[.299,.613,1.611,1.698]]){
    h.skin([a,a+.024,b-.024,b].map((z,j)=>{
      const k=(j===0||j===3)?.031:0;
      return [skin(u+k,z,.006),skin(v-k,z,.006)];
    }),navy,paint);
    field(u+.038,v-.038,a+.026,b-.029,.009,tin,grille);
  }
  for(let j=0;j<5;j++){
    const u=.22+j*.111;
    field(u,u+.063,1.742,1.793,.005,j%2?graphite:bronze,alloy);
  }
  // Nose lamp carriers and the grid of staggered recovery-air slots.
  for(let j=-1;j<=1;j++){
    const x=.826*s+.054*j;
    h.ring(x,.415,-2.353,-1,[[.026,-.011],[.024,.006],[.0185,.008],[.016,.003]],tin,alloy,10);
    h.ring(x,.415,-2.353,-1,[[.016,.003],[.008,.008],[0,.009]],j===0?[1.37,1.631,1.823]:ice,lamp,10);
  }
  for(let j=0;j<3;j++){
    const y=.478+j*.009;
    h.rail([s*.737,y,-2.357],[s*.922,y,-2.357],.0026,steel,alloy);
  }
  h.rail([s*.823,.528,-2.367],[s*.858,.525,-2.367],.005,bronze,alloy);
  for(const t of sides)h.ring(s*(.826+t*.133),.419,-2.364,-1,[[.011,-.004],[.01,.004],[.004,.005],[0,.003]],graphite,alloy,7);
  for(let i=0;i<4;i++){
    const z=.087+i*.064;
    const [,x,w,y]=at(sections,z);
    h.rail([s*(x+w-.011),y-.044,z],[s*(x+w+.006),y+.053,z+.053],.012,steel,alloy,6);
  }
  // Surround the registration plate with a shallow rolled metal gutter.
  for(const n of sides){
    const x=s*1.585;
    h.rail([x,.718+n*.103,.973],[x,.718+n*.103,1.744],.0042,tin,alloy);
    for(const t of sides){
      const z=1.36+t*.381;
      h.rail([x-s*.01,.718+n*.103,z],[x+s*.004,.718+n*.103,z],.0083,bronze,alloy,6);
    }
  }
}

function bell(h,s){
  const x=s*1.118,y=.722,z=2.161;
  const at=(a,r,t)=>[x+Math.sin(a)*r,y+Math.cos(a)*r,z+t];
  const ring=(profile,c,m,n=36)=>h.ring(x,y,z,1,profile,c,m,n);
  ring([[.361,.045],[.376,.059],[.372,.083],[.355,.094]],tin,alloy);
  ring([[.37,.072],[.37,.08]],bronze,alloy);
  ring([[.364,.105],[.357,.121],[.339,.163],[.325,.186]],graphite,carbon);
  ring([[.289,.147],[.266,.158],[.251,.142],[.261,.128]],tin,alloy);
  ring([[.253,.104],[.242,.116],[.233,.125]],black,carbon);
  ring([[.126,.138],[.099,.166],[.089,.169],[.084,.154]],steel,alloy);
  ring([[.081,.154],[.075,.183],[.057,.188],[.042,.18]],graphite,alloy,24);
  ring([[.052,.187],[.041,.188],[.031,.176]],bronze,alloy,24);
  for(let j=0;j<16;j++){
    const a=tau*j/16;
    // Independent articulated petals stand clear of the rotating fan.
    const segment=(q)=>[at(a+q,.371,.082),at(a+q,.365,.124),at(a+q,.327,.217),at(a+q,.324,.241)];
    h.skin([segment(.012),segment(.101),segment(.203),segment(.291)],j%4?tin:hot,alloy);
    h.q(at(a+.073,.369,.103),at(a+.207,.369,.103),at(a+.179,.349,.179),at(a+.101,.349,.179),onyx,carbon);
    h.q(at(a+.012,.324,.24),at(a+.291,.324,.24),at(a+.262,.301,.252),at(a+.028,.301,.252),steel,alloy);
    h.q(at(a+.028,.301,.252),at(a+.262,.301,.252),at(a+.253,.293,.224),at(a+.034,.293,.224),j%4?graphite:bronze,alloy);
    const pin=at(a+.145,.313,.248);
    h.ring(...pin,1,[[.008,-.006],[.007,.002],[.004,.0025],[0,.001]],black,alloy,6);
    if(j%2===0)h.q(at(a-.034,.349,.161),at(a-.006,.349,.161),at(a-.008,.334,.208),at(a-.033,.334,.208),copper,alloy);
  }
  for(let j=0;j<6;j++){
    const a=j*tau/6;
    h.q(at(a,.045,.189),at(a+.516,.045,.189),at(a+.383,.032,.182),at(a+.081,.032,.182),black,carbon);
  }
}
function foundation(h,s,sections){
  for(const z of [-2.327,-1.858,1.462,1.736,2.021]){
    const [,w,a,b]=at(sections,z);
    const atZ=(q,d)=>[s*q*w,lerp(a,b,(z>0?1.109:1.044)-q*.078)+d,z];
    if(z>0)h.rail(atZ(.67,.005),atZ(.836,-.022),.0047,black,rubber);
    else h.rail(atZ(.03,.011),atZ(.753,.031),.0054,graphite,rubber);
  }
  for(const u of [.222,.406]){
    const edge=sections.slice(2,15).map(([z,w,y])=>[s*u*w,y-.005,z]);
    stripe(h,edge,.0088,graphite);
  }
  for(let j=0;j<4;j++){
    const a=-1.3+.742*j;
    h.skin([a,a+.057,a+.577,a+.636].map((z,i)=>{
      const [,w,y]=at(sections,z),off=i===0||i===3?.067:0;
      return [[s*.042,y-.009,z],[s*(.404*w-off),y-.009,z],[s*(.654*w-off),y+.011,z]];
    }),j%2?graphite:navy,j%2?grille:paint);
  }
  for(const f of sides){
    const z=f>0?1.373:-1.467,y=f>0?.031:0,x=s*(f>0?1.113:.937);
    const p=(a,r,d)=>[x+r*Math.cos(a),y+d,z+r*Math.sin(a)];
    for(let i=0;i<12;i++){
      const a=tau*i/12;
      h.q(p(a,.22,.011),p(a+.324,.22,.011),p(a+.351,.188,.013),p(a+.041,.188,.013),i%4?steel:bronze,alloy);
    }
    h.rail([x,y+.105,z],[x,y+.279,z],.297,graphite,grille,18);
  }
}
export function coachwork(h,pods,body){
  for(const s of sides){
    cowl(h,s,pods);bell(h,s);foundation(h,s,body);
  }
}
