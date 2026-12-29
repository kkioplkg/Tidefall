// Starmere water reserve. Basalt steps to the north, the floodable sedge
// flat to the south. All contour, shrub and stone roots share bankPoint.
import {Press,lit,iron,metal,concrete,light,foliage,tau} from './north-engine.js';
import {datum as y,stamp,stream} from './north-plan.js';
import {isles} from './waterfront-plan.js';
import {tree} from './lake-grove.js';
import {bankPoint} from './shore-rock.js';
const {sin,cos,min,max,hypot,PI}=Math;
const lawn=19,basalt=[0x47536b,0x324752,0x607074,0x354652,0x424053,0x5f6673];
function stack(h,x,z,r,b,H,tilt,rng,tone){
   // Tilted six-sided lava joint with a narrower damp cap and uneven bevels.
   const n=6,P=[],C=[],D=[],B=[];
   for(let j=0;j<n;j++){
      const a=tilt+tau*j/n+rng()*.196,k=(.843+rng()*.253)*r;
      const dx=k*cos(a),dz=k*sin(a),s=.107*dx-.296*dz;
      const edge=H+s;
      P.push([x+dx*.819,edge,z+dz*.811]);
      C.push([x+dx*.986,edge-r*.213,z+dz*.984]);
      D.push([x+dx*.948,edge-r*.338,z+dz*.988]);
      B.push([x+dx*.95+.184*r,b,z+dz*.98]);
   }
   for(let j=0;j<n;j++){
      const i=(j+1)%n;
      h.q(C[j],C[i],P[i],P[j],tone,concrete);
      h.q(D[j],D[i],C[i],C[j],0x79776c,concrete);
      h.q(B[j],B[i],D[i],D[j],tone,concrete);
      h.tri(P[j],P[i],[x,H+.037,z],0x70776f,concrete)
   }
}
function roots(kit,h,d){
  const x=-200.183,z=-782.78,t=y+2.03;
  const key=stamp(31111,4811,7),rng=stream(key);
  // Off-centre tree kept clear of the view from the end of the southern pier.
  tree(kit,x,t,z,16.94,key,false,true,0x386e62);
  tree(kit,x+2.831,t-.129,z-1.85,11.693,key+17,false,true,0x397670);
  tree(kit,x-3.5,t-.772,z+.188,11.481,key+71,false,false,0x2c584f);
  for(let i=0;i<8;i++){
     const a=i*2.39996,pt=(r,dy,u=0)=>[x+r*cos(a+u),t+dy,z+r*sin(a+u)];
     const [u,k,v]=bankPoint(1,a,.84);
     h.pipe([pt(.054,1.798),pt(1.155,.978,.213),pt(2.164,.627),[u,k-.22,v]],
       .397,0x5b4544,concrete,7,5,.107)
  }
  // The old flood line is marked by lanterns tied to the high branches.
  // No pad, dock or implied interaction on the protected island.
  for(let i=0;i<18;i++){
     const a=i*2.39996,s=sin(a),c=cos(a);
     const u=x+(3.348+2.02*rng())*c,v=z+(3.684+2.107*rng())*s;
     const b=y+3.97+rng()*4.414;
     const p=[u,b,v],f=[u-.093*s,b+1.413,v+.056*c];
     d.trim(p,f,.034,0xd3bb8d,metal);
     d.trim(f,[x+(u-x)*.836,y+13.84,z+(v-z)*.836],.033,iron);
     h.sphere(u,b,v,.129+rng()*.086,lit(i%4===0?0x92efdf:0xffd387,2.23),light,6,1.57,1);
     d.cylinder(u,b+.286,v,.179,.121,0x825c35,metal,8);
     d.cylinder(u,b-.269,v,.143,.113,0x825c35,metal,8);
     if(i%3===0)kit.pool(u,v,0xffc477,4.5,4,.67)
  }
  for(let j=0;j<5;j++){
     const [u,k,v]=bankPoint(2,j*2.39996,.167+.138*j);
     tree(kit,u,k-.23,v,j===3?11.431:j%2===1?6.15:4.992,key+102+j,false,false,
          j%3===0?0x4e8051:0x4f9483)
  }
}
function goldMarsh(kit,h,d,rng){
  // Crimped seed heads, designed to break up the flat horizon at boat height.
  const turn=2.39996323;
  for(let i=0;i<181;i++){
     const a=i*turn,q=.963*Math.sqrt((i+.35)/181);
     const [x,b,z]=bankPoint(0,a,q);
     const r=.562+.417*sin(a*3+.666)+.206*sq(cos(a*5));
     const size=(1.013+1.315*r)*(1.-q*.554)*(.617+.511*rng());
     const s=.812+.633*rng(),tone=i%3?0xbb883f:0xd0b475;
     for(let j=0;j<6;j++){
        const u=a+j*turn,c=cos(u),g=sin(u);
        const R=s*(.062+rng()*.371),L=size*(.46+.5*rng());
        const X=x+R*c,Z=z+R*g,Y=b-.129,H=Y+L,K=rng()*.46+.235;
        const T=[X+K*.52+.148*c,H,Z-.164+.253*g];
        const W=.067+s*.017;
        const V=[X-.112*g+.223*K,Y+.679*L,Z+.134*c];
        const target=j<3?h:d;
        target.q([X-W*g,Y,Z+W*c],[X+W*g,Y,Z-W*c],
          [V[0]+W*g,V[1],V[2]-W*c],[V[0]-W*g,V[1],V[2]+W*c],j%2?0x7c732f:0x535f32,foliage);
        target.tri([V[0]+W*g,V[1],V[2]-W*c],[V[0]-W*g,V[1],V[2]+W*c],T,tone,foliage);
        if(j<2||rng()<.62){
           const U=[T[0]+.093,H+.342*L,T[2]-.042],l=.038+.019*L;
           const glow=lit(i%7===2?0xffdb95:0xffae58,.142+.519*rng());
           target.q([T[0]-l,H,T[2]],[T[0]+l,H,T[2]],[U[0]+l*.533,U[1],U[2]],[U[0]-l*.533,U[1],U[2]],glow,light);
           target.tri([T[0],H,T[2]-l],[T[0],H,T[2]+l],U,glow,light)
        }
     }
     if(i%31===0)kit.pool(x,z,0xffab55,5.51,3.122,.72)
  }
  function sq(t){return t*t}
}
export function reserve(kit){
 const h=new Press(),d=new Press(),rng=stream(stamp(kit.api.seed,26017,33));
 for(const [id,[x,z,a,b]] of isles.entries()){
    const N=id?51:78,step=tau/N;
    const contour=(j,r)=>bankPoint(id,j*step,r);
    const rings=[1.099,1,.919,.794,.598,.408,.22,.005];
    const grass=id?[0x3e5b46,0x315d56,0x416a57,0x446349]:[0x7b632f,0x60542c,0x776442,0x696233];
    for(let j=0;j<N;j++){
       for(let k=1;k<rings.length;k++){
          const inner=rings[k],outer=rings[k-1],rock=k<=2;
          h.q(contour(j,inner),contour(j+1,inner),contour(j+1,outer),contour(j,outer),
              rock?basalt[(j+k)%6]:grass[(j*3+k)%4],rock?concrete:lawn)
       }
       const last=rings.at(-1);
       h.tri(contour(j,last),contour(j+1,last),contour(0,0),grass[2],lawn);
    }
    for(let j=0;j<N;j++){
       const a=j*step,rim=id?.881:.86;
       const c=sin(2*a-.643+id)+.693*sin(6*a+.947);
       if(c<-.57||id===0&&c<.423)continue;
       for(let k=0;k<(id&&c>.51?3:1);k++){
          const q=rim-.157*k+.103*rng(),[X,B,Z]=bankPoint(id,a+.041*rng(),q);
          const R=(id?.477:.524)+rng()*(id?.452:.76);
          const H=B+(id?1:.4)*(.079+rng()*.62+.72*c+.583*k);
          stack(h,X,Z,R,y-.376,H,k+a+.23*rng(),rng,basalt[(j+k)%6]);
       }
    }
 }
 goldMarsh(kit,h,d,rng);roots(kit,h,d);
 kit.add(h,'Starmere · High willow and golden reed flat');
 kit.add(d,'Starmere · lantern cords and seed heads',98)
}
