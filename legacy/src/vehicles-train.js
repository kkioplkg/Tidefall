import {Hull, METAL,LIGHT,LABEL,CAB} from './vehicles-material.js';
import {openSide} from './vehicles-open.js';
import {middleLeaf,middleSide} from './vehicles-cabin.js';

const black=0x181923,grey=0x505364,chrome=0xa3a9b2,white=0xc0c3c9,navy=0x20334a;
const amber=[3.22,1.17,.133],ice=[.12,1.98,3.51],ivory=[4.5,3.8,2.9],red=[5.6,.036,.014];
const half=7.146, pitch=14.85;
const row=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/(n-1),i));

// A complete, five-car electric multiple unit. The x coordinates of all the
// wheel centres and sliding door leaves stay in the train's local frame.
export function trainHull() {
  const h=new Hull();
  for(let car=-2;car<=2;car++){
    const mid=pitch*car;
    const x0=mid-(car===-2?5.54:half),x1=mid+(car===2?5.54:half);
    const x=(x0+x1)/2,w=x1-x0;
    h.box(x,.83,0,w,.205,3.51,navy);
    h.box(x,.939,0,w-.025,.043,3.43,0x787378);
    h.box(x,.553,0,w-.11,.34,2.37,black);
    h.box(x,3.11,0,w-.04,.173,3.46,white);
    // A raised, inset equipment well with high-voltage covers and blower grilles.
    h.box(mid,3.399,0,8.32,.146,2.24,grey);
    for(const d of [-1,1]){
      const bx=mid+d*2.19;
      h.box(bx,3.546,0,3.26,.196,1.98,0x858794);
      for(const s of [-1,1]){
        h.box(bx,3.654,s*.486,2.66,.027,.728,black);
        for(let i=0;i<13;i++)h.box(bx+(i-6)*.205,3.677,s*.486,.096,.028,.718,grey);
        h.rail([mid-5.07,3.449,s*1.24],[mid+5.07,3.449,s*1.24],.047,grey);
      }
    }
    if(car<2){
      const joint=mid+pitch/2;
      h.box(joint,1.92,0,.62,2.66,2.99,0x1a1a26);
      for(let j=-3;j<=3;j++)h.box(joint+j*.081,1.92,0,.043,2.76,3.15,0x373746);
      h.box(joint,.53,0,.97,.23,.21,grey);
      for(const s of [-1,1]){
        h.rail([joint-.34,3.34,s*.56],[joint,3.51,s*.56],.046,black);
        h.rail([joint,3.51,s*.56],[joint+.34,3.34,s*.56],.046,black);
      }
    }
    for(const d of [-1,1]){
      const center=mid+4.76*d;
      h.box(center,.42,0,2.87,.25,2.91,0x282732);
      for(const s of [-1,1]){
        const z=.96*s;
        h.box(center,.527,1.17*s,3.1,.232,.21,0x414557);
        for(const a of [-1,1]){
          const ax=center+.94*a;
          h.move=[ax,.371,.371];
          h.ring(ax,.371,z,s,[[.39,-.126],[.391,-.089],[.371,-.062],[.371,.094],[.323,.123],[.167,.101],[0,.11]],0x5a5d69,METAL,18);
          h.move=[0,0,0];
          h.box(ax,.378,z+s*.24,.319,.265,.161,black);
          h.box(ax,.378,z+s*.331,.192,.178,.042,grey);
          h.rail([center+.19*a,.337,z+s*.24],[ax,.454,z+s*.26],.043,chrome);
          h.box(ax+.293*a,.461,z+s*.183,.143,.213,.205,0x6a5145);
        }
        for(let j=0;j<4;j++)h.box(center,.39+j*.066,1.36*s,.37,.042,.36,0x343243);
        h.box(center,.59,1.54*s,3.33,.186,.17,navy);
      }
    }
    for(const s of [-1,1]){
      const strip=(a,b,profile,c,m=METAL)=>h.skin([a,b].map(xx=>profile.map(([y,z])=>[xx,y,z*s])),c,m);
      const panel=(u,y,z,l,r,c,m=METAL,i=0)=>h.panel(u,y,z*s,l,r,s,c,m,i);
      strip(x0,x1,[[.44,1.22],[.61,1.56],[.768,1.75],[.872,1.792]],0x40546c);
      strip(x0,x1,[[2.951,1.796],[3.079,1.776],[3.21,1.649],[3.351,1.347],[3.417,.77],[3.441,0]],white);
      strip(x0,x1,[[3.25,1.591],[3.316,1.45]],0x1c3046);
      strip(x0,x1,[[3.258,1.601],[3.27,1.576]],ice,LIGHT);
      panel(x,2.936,1.8,w,.168,navy);
      panel(x,2.987,1.812,w-.04,.044,ice,LIGHT);
      panel(x,.843,1.807,w,.069,amber,LIGHT);
      panel(x,2.894,1.823,w-.1,.011,ivory,LIGHT);
      // Cabins have actual openings backed by recessed vestibules.
      if(car===0)middleSide(h,s);
      else openSide(h,car,s);
      panel(mid,2.765,1.838,1.17,.226,[1.96,1.86,1.75],LABEL,car===0?24:26);
      panel(mid,1.135,1.82,.948,.224,[.73,.79,.93],LABEL,46+car);
      for(const d of [-1,1]){
        const u=mid+3.85*d,ext=mid+5.1*d;
        h.box(u,2.91,1.11*s,1.59,.021,.053,[1.14,1.17,1.09],LIGHT);
        h.box(u,.979,1.665*s,1.741,.051,.45,0xa2a4a9);
        const atPlatform=Math.abs(u)<26.8;
        if(atPlatform){
          for(let j=0;j<3;j++){
            h.move=[0,s*(.53+j*.237),-1];
            const sy=.714-.201*j;
            h.box(u,sy,1.39*s,1.683,.065,.262,0x696d79);
            h.box(u,sy+.028,1.51*s,1.683,.021,.032,amber,LIGHT);
          }
          h.move=[0,0,0];
        }
        for(const a of [-1,1]){
          h.rail([u+.61*a,.986,1.41*s],[u+.61*a,2.862,1.41*s],.023,0xe0ac62);
          h.box(u+.811*a,1.89,1.8*s,.05,2.03,.153,black);
          h.move=atPlatform?[a*.78,0,-1]:[0,0,0];
          const center=u+.398*a;
          middleLeaf(h,center,s,a);
          panel(center,1.115,1.89,.771,.186,navy);
          panel(center,1.439,1.89,.644,.036,0xb99b63);
          panel(u+.046*a,1.878,1.89,.035,1.89,0x151522);
          panel(u+.116*a,1.521,1.897,.052,.143,ice,LIGHT);
          h.move=[0,0,0];
        }
        panel(ext,1.141,1.834,.689,.211,[1.06,1.13,1.34],LABEL,27);
        panel(u,2.935,1.834,1.56,.034,car===2?amber:ice,LIGHT);
      }
    }
    if(Math.abs(car)===2){
      const d=car>0?1:-1;
      const lead=d===1;
      const endPoint=(q,u,s,offset=0)=>{
        const top=3.39-1.06*q*q;
        const x=5.54+q*(2.28+.38*Math.sin(Math.PI*u)-1.04*u**2);
        const y=.59+(top-.59)*u+.12*q;
        const width=1.797-(.064+.264*q*q)*Math.pow(2*u-1,2)-.664*q**3;
        return [mid+x*d,y,s*(width+offset)];
      };
      for(const s of [-1,1]){
        for(const [a,b,k,m] of [[0,.185,navy,METAL],[.185,.47,white,METAL],[.47,.895,0x182130,CAB],[.895,1,white,METAL]]){
          h.skin(row(14,q=>row(5,u=>endPoint(q,a+(b-a)*u,s))),k,m);
        }
        h.skin(row(12,q=>[endPoint(q,.283,s,.006),endPoint(q,.371,s,.006)]),navy);
        h.skin(row(12,q=>[endPoint(q,.157,s,.006),endPoint(q,.182,s,.006)]),amber,LIGHT);
        h.skin(row(11,q=>[endPoint(q,.877,s,.006),endPoint(q,.899,s,.006)]),ice,LIGHT);
        h.skin(row(12,q=>row(5,u=>{
          const v=endPoint(q,1,s);v[2]*=u;v[1]+=.069*(1-u*u)*(1-q);v[0]+=d*.32*(1-u*u)*q;return v;
        })),white);
        for(const u of [.37,.657]){
          h.skin(row(6,t=>[endPoint(u,t*.427+.47,s,.01),endPoint(u+.031,t*.427+.47,s,.01)]),grey);
        }
        h.skin(row(12,u=>row(5,t=>{
          const v=endPoint(1,u,s);v[2]*=t;v[0]+=d*.32*(1-t*t);return v;
        })),navy);
        h.skin(row(12,u=>row(5,t=>{
          const v=endPoint(1,.41+.482*u,s);v[2]*=t;v[0]+=d*(.041+.32*(1-t*t));return v;
        })),0x101629,CAB);
        const head=lead?ivory:red;
        h.skin(row(8,t=>row(2,u=>{
          const p=endPoint(1,.277+.057*u,s),r=.32+t*.64;
          p[2]*=r;p[0]+=d*(.028+.32*(1-r*r));return p;
        })),head,LIGHT);
        h.skin(row(5,t=>[endPoint(.779+.221*t,.288,s,.018),endPoint(.779+.221*t,.354,s,.018)]),head,LIGHT);
        h.skin(row(5,t=>row(2,u=>{
          const v=endPoint(1,.201+.021*u,s);v[2]*=t;v[0]+=d*(.018+.32*(1-t*t));return v;
        })),lead?ice:red,LIGHT);
        const cabPoint=(u,q)=>{
          const p=endPoint(1,u,s);p[2]*=q;p[0]+=d*(.083+.32*(1-q*q));return p;
        };
        h.rail(cabPoint(.428,.17),cabPoint(.559,.59),.018,black);
        h.rail(cabPoint(.477,.301),cabPoint(.593,.728),.016,black);
        h.rail(cabPoint(.477,.301),cabPoint(.593,.728),.009,grey);
        h.rail(cabPoint(.411,.973),cabPoint(.909,.973),.023,navy);
        h.skin(row(12,t=>[
          endPoint(0,t,s),[mid+d*5.535,.554+t*2.813,s*(1.759-.154*(2*t-1)**2)]
        ]),navy);
        h.box(mid+d*7.695,.607,s*.486,.491,.24,.432,0x393744);
      }
      h.box(mid+8.451*d,1.109,0,.132,.231,.761,black);
      h.end(mid+d*8.529,1.109,0,.723,.18,d,[1.78,1.57,1.32],LABEL,27);
      h.box(mid+7.711*d,2.128,0,.116,.239,1.03,black);
      h.end(mid+d*7.775,2.128,0,.981,.207,d,[1.87,1.81,1.72],LABEL,26);
      h.box(mid+d*7.839,.738,0,.261,.187,.461,grey);
    }
  }
  return h;
}

export function trainTime(t) {
  const v=17.28,arrive=26.5,stop=6.68,ramp=5.4,period=47.5;
  const a=((t%period)+period)%period-arrive,b=a-stop;
  const delta=n=>n<ramp?(.5*v/ramp)*n*n:(n-ramp*.5)*v;
  const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  return {
    x:95+(a<0?-delta(-a):b>0?delta(b):0),
    doors:smooth((a-.36)/1.14)*(1-smooth((b+1.74)/1.21))
  };
}
