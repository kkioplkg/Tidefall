import * as T from 'three';
import {random} from './sky.js';
import {face} from './neighbour-cat-face.js';

const {sin,cos,PI,max,min,abs,pow,floor,sqrt}=Math,tau=PI*2;
export const shade=hex=>new T.Color(hex).toArray();
export const blend=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
export const fur={
  milk:shade(0xf6ebd5),snow:shade(0xfff7ec),honey:shade(0xdb8649),ginger:shade(0xb35c36),
  chocolate:shade(0x603129),coal:shade(0x26202a),slate:shade(0x3e404d),silver:shade(0x757585),
  peach:shade(0xe28b84),lip:shade(0x674047),nose:shade(0x49242c),ear:shade(0xe0a391),
  gold:shade(0xe4aa57),jade:shade(0x237b77),ink:shade(0x10262b)
};
export function coat(){
  const pos=[],skin=[],paint=[],data=[],blink=[],index=[],coarse=[],hair=[],rng=random(991718);
  const F=fur;
  function point(pt,c,bone,kind=0,uv=[0,0],closed=null){
    const k=pos.length/3;
    pos.push(...pt);paint.push(...c,kind);
    if(typeof bone==='number')skin.push(bone,bone,0);
    else skin.push(...bone);
    data.push(...uv);
    if(closed)blink.push(closed[0]-pt[0],closed[1]-pt[1],closed[2]-pt[2]);
    else blink.push(0,0,0);
    return k;
  }
  // A strand at the edge of a patch takes its normal from the pelt. This
  // keeps a soft silhouette at grazing angles without transparent shells.
  function tuft(start,axis,width,c,bone,n,kind=1){
    const a=point(start,c,bone,kind);
    point([start[0]+width[0],start[1]+width[1],start[2]+width[2]],c,bone,kind);
    point([start[0]+axis[0],start[1]+axis[1],start[2]+axis[2]],c,bone,kind);
    index.push(a,a+1,a+2);hair.push(a,n);
  }
  function patch(cols,rows,fn,loop=true){
    const base=pos.length/3,stride=loop?cols:cols+1;
    for(let j=0;j<=rows;j++)for(let i=0;i<stride;i++){
      fn(i/cols,j/rows,i,j);
      if(i<cols&&j<rows){
        const a=base+j*stride+i,b=base+j*stride+(i+1)%stride;
        index.push(a,b,b+stride,a,b+stride,a+stride);
      }
    }
    // Share the same bind pose and vertex normals across both detail levels.
    // At promenade distance we can omit loose hairs and coarsen the lofts.
    const w=min(cols,cols<8?cols:cols>35?16:9);
    const h=min(rows,rows<5?rows:rows>31?15:6);
    const at=(i,j)=>base+Math.round(j*rows/h)*stride+Math.round(i*cols/w)%stride;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const a=at(i,j),b=at(i+1,j),c=at(i+1,j+1),d=at(i,j+1);
      coarse.push(a,b,c,a,c,d);
    }
  }
  function ball(bone,p,r,c,kind=0,n=16,m=10){
    patch(n,m,(u,v)=>{
      const a=tau*u,b=(v-.5)*(PI-.001),w=cos(b);
      point([p[0]+r[0]*sin(a)*w,p[1]+r[1]*sin(b),p[2]+r[2]*cos(a)*w],c,bone,kind);
    });
  }
  const V=T.Vector3;
  function tube(bone,path,width,c,kind=0,n=5){
    const up=new V(0,1,0),side=new V(),axis=new V(),p=new V();
    const rings=path.map((a,i)=>{
      const prev=path[max(0,i-1)],next=path[min(i+1,path.length-1)];
      axis.fromArray(next).sub(p.fromArray(prev)).normalize();
      if(!i&&abs(axis.y)>.94)up.set(0,0,1);
      side.crossVectors(up,axis).normalize();up.crossVectors(axis,side).normalize();
      const r=typeof width==='number'?width:width[i];
      return [a,side.clone().multiplyScalar(r),up.clone().multiplyScalar(r)];
    });
    patch(n,rings.length-1,(u,v,i,j)=>{
      const [a,s,h]=rings[j];
      point(p.fromArray(a).addScaledVector(s,cos(tau*u)).addScaledVector(h,sin(tau*u)).toArray(),c,bone,kind);
    });
  }
  function edge(bone,p,c,rad,n=16,m=0){
    tube(bone,p.map(a=>a),rad,c,m,n);
  }
  // Rows are axial position, transverse radii and the local fore-aft offset.
  function form(bone,rows,pigment,n=18,strands=0){
    function sample(a,k,f=0){
      const row=rows[k],next=rows[min(k+1,rows.length-1)];
      const steps=j=>(row[j]||0)*(1-f)+(next[j]||0)*f;
      const y=steps(0),x=steps(1)*sin(a),z=steps(2)*cos(a)+steps(3);
      const c=typeof pigment==='function'?pigment(x,y,z,a):pigment;
      return [[x,y,z],c];
    }
    patch(n,rows.length-1,(u,v,i,j)=>{
      const [p,c]=sample(tau*u,j);point(p,c,bone);
    });
    for(let j=0;j<strands;j++){
      const a=rng()*tau,h=(rows.length-1)*rng(),[p,c]=sample(a,floor(h),h-floor(h));
      const r=1.8+rng()*3.62;
      tuft(p,[sin(a)*r,3.74+4.87*rng(),cos(a)*r],[cos(a),.1,-sin(a)],c,bone,[sin(a),0,cos(a)]);
    }
  }
  const kit={point,patch,ball,tube,tuft,form,edge,rng};
  face(kit,F);
  const curves=[
    [-91,1,2,2],[-79,48,44,4],[-62,69,72,4],[-42,83,91,1],[-4,91,104,-4],
    [44,86,102,-7],[83,81,95,-6],[117,79,96,-7],[161,86,101,-4],
    [209,86,99,2],[244,77,86,8],[271,58,63,9],[288,33,44,1],[298,.6,2,4]
  ];
  function body(a,h){
    const k=min(curves.length-2,floor(h)),f=h-k;
    const [z,w,d,y]=blend(curves[k],curves[k+1],f);
    const x=w*cos(a),b=y+d*sin(a);
    const v=clamp((z+4)/228);
    const coat=cos(z*.037+x*.048+.72*sin(.039*b));
    const bars=sin(5.26*a+.117*z+.538*sin(.088*x)+.41*cos(.031*z));
    const spot=blend(F.slate,F.coal,smooth(bars,-.1,.52));
    const warm=blend(F.honey,F.ginger,smooth(bars,0,.59));
    const c=blend(spot,warm,smooth(coat+sin(z*.034)*.66,-.183,.053));
    const bib=smooth(z+.22*abs(x)+.28*b,219,257);
    const white=max(1-smooth(b+.22*x+18*coat,-71,-28),bib);
    return [[x,b,z],blend(c,F.milk,white),[0,1,v]];
  }
  patch(54,52,(u,v)=>point(...body(u*tau,v*(curves.length-1))));
  for(let j=0;j<6200;j++){
    const a=tau*rng(),[p,c,b]=body(a,(curves.length-1)*rng());
    const r=3.7+6.7*rng(),x=cos(a),y=sin(a);
    tuft(p,[x*r*.76,y*r*.72-.1*r,-r*.87],[y*.97,-x*.97,.26],c,b,[x,y,.06]);
  }
  form(2,[[-26,58,51],[12,76,69],[57,68,63],[89,55,51],[112,24,27]],
    (x,y,z)=>z> -19?F.milk:F.slate,28,510);
  for(let j=0;j<4;j++){
    const s=j%2?1:-1,fore=j<2,k=fore?9+j*3:15+(j-2)*4;
    const c=j===1||j===2?F.ginger:F.slate;
    if(fore){
      form(k,[[-26,2,2],[-17,32,29],[17,42,39],[64,37,32],[99,33,28],
        [119,29,27],[133,16,15],[138,1,1]],F.milk,20,192);
      ball(k+1,[0,0,0],[28,28,28],F.milk);
      form(k+1,[[-17,2,2],[0,29,28],[34,25,24],[78,21,19],[114,19,17],[132,17,16],[139,1,1]],F.milk,15,97);
    }else{
      form(k,[[-56,2,2],[-39,40,41],[-12,53,59],[25,57,66],[59,52,62],
        [92,45,49],[114,38,32],[134,24,21],[141,2,2]],
        (x,y,z)=>blend(c,F.milk,smooth(y+z*.257,53,96)),22,270);
      ball(k+1,[0,0,0],[35,34,34],F.milk,0,16,10);
      form(k+1,[[-25,2,2],[-13,35,31],[36,33,29],[75,29,28],[109,22,22],[127,16,16],[133,1,1]],F.milk,15,111);
      ball(k+2,[0,0,0],[21,22,22],F.milk);
      form(k+2,[[-15,1,1],[0,21,18],[31,18,17],[62,17,15],[77,13,11],[84,1,1]],F.milk,15,71);
    }
    const foot=fore?k+2:k+3;
    ball(foot,[0,2,7],[26,21,29],F.milk);
    ball(foot,[0,-12,7],[15,5,13],F.peach,3,10,6);
    for(let j=0;j<4;j++){
      const x=(j-1.5)*11,z=33-abs(x)*.519;
      ball(foot,[x,-3,z],[10.1,13.6,15.44],F.snow,0,10,7);
      ball(foot,[x,-13,z],[6.93,3.47,6.37],F.peach,3,8,6);
    }
  }
  function tail(a,y){
    const u=y/405,k=min(14,floor(u*15));
    const r=(21+7.1*sin(u*PI)+3.3*u)*sqrt(1-pow(u,13.3))+.48;
    const c=blend(F.slate,F.coal,smooth(sin(y*.083-.67*sin(a*2.1)),.13,.41));
    return [[sin(a)*r,y,cos(a)*r],blend(c,F.snow,smooth(y+2.1*sin(4.1*a),343,349)),[23+k,min(37,24+k),u*15-k]];
  }
  patch(22,60,(u,v)=>point(...tail(u*tau,v*405)));
  for(let j=0;j<1900;j++){
    const a=rng()*tau,r=4.2+6.9*rng(),[p,c,b]=tail(a,rng()*402);
    tuft(p,[sin(a)*r,r*.94,cos(a)*r],[cos(a),0,-sin(a)],c,b,[sin(a),0,cos(a)]);
  }
  // Braided teal leather collar with gilded piping and a star-shaped tag.
  for(const [h,r,c] of [[0,68,F.jade],[9,68.8,F.gold],[-9,68.8,F.gold]]){
    patch(42,1,(u,v)=>{
      const a=u*tau;
      point([r*sin(a),h+(v-.5)*(h?2.5:18),r*cos(a)],c,6,h?4:0);
    });
  }
  ball(7,[0,-9,0],[4,8,4],F.gold,4);
  ball(7,[0,-25,0],[15.3,15.3,4],F.gold,4);
  ball(7,[0,-25,2],[12.7,12.7,3.1],F.ink,4);
  patch(8,1,(u,v,i)=>{
    const a=u*tau,r=i%2?4.1:v?10:.36;
    point([r*sin(a),-25+r*cos(a),5.3],F.gold,6+1,5);
  });
  const g=new T.BufferGeometry();
  for(const [k,a,n] of [['position',pos,3],['joint',skin,3],['pigment',paint,4],['detail',data,2],['closing',blink,3]])
    g.setAttribute(k,new T.Float32BufferAttribute(a,n));
  g.setIndex(index);g.computeVertexNormals();
  g.setIndex(index.concat(coarse));
  g.userData.nearCount=index.length;
  g.setDrawRange(0,index.length);
  for(let i=0;i<hair.length;i+=2)for(let j=0;j<3;j++)g.attributes.normal.setXYZ(hair[i]+j,...hair[i+1]);
  g.boundingSphere=new T.Sphere(new V(0,218,0),711);
  return g;
}
function clamp(x){return max(0,min(1,x))}
function smooth(x,a,b){return T.MathUtils.smoothstep(x,a,b)}
