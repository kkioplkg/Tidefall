import * as T from 'three';

const {sin,cos,PI}=Math,tau=2*PI;
const V=T.Vector3;

// Indexed lofts, shared by the mantle, circular rails and launch hull. Each
// patch has its own material coordinates but neighbouring strips share normals.
export function loft(){
  const p=[],m=[],ix=[];
  function vertex(q,finish){
    p.push(q[0],q[1],q[2]);m.push(...finish);
  }
  function face(a,b,c,d,finish){
    const k=p.length/3;
    for(const v of [a,b,c,d])vertex(v,finish);
    ix.push(k,k+1,k+2,k,k+2,k+3);
  }
  function sheet(w,h,point,finish,invert=false,loop=false){
    const k=p.length/3,stride=loop?w:w+1;
    for(let j=0;j<=h;j++)for(let i=0;i<stride;i++){
      const u=i/w,v=j/h;
      vertex(point(u,v,i,j),typeof finish==='function'?finish(u,v,i,j):finish);
      if(j<h&&i<w){
        const a=k+j*stride+i,b=k+j*stride+(i+1)%stride,c=b+stride,d=a+stride;
        if(invert)ix.push(a,c,b,a,d,c);
        else ix.push(a,b,c,a,c,d);
      }
    }
  }
  function bulb([x,y,z],[w,h,d],finish,n=10,r=7){
    sheet(n,r,(u,v)=>{
      const a=u*tau,b=(v-.5)*(PI-.001),f=cos(b);
      return [x+w*f*cos(a),y+h*sin(b),z-d*f*sin(a)];
    },finish,false,true);
  }
  function pipe(points,radius,finish,n=7,sealed=false){
    let up=new V(0,1,0);
    const frames=points.map((a,i)=>{
      const b=points[Math.min(i+1,points.length-1)],c=points[Math.max(i-1,0)];
      const axis=new V().fromArray(b).sub(new V().fromArray(c)).normalize();
      if(!i&&Math.abs(axis.y)>.95)up.set(0,0,1);
      const across=new V().crossVectors(up,axis).normalize();
      up=new V().crossVectors(axis,across).normalize();
      const r=typeof radius==='number'?radius:radius[i];
      return [a,across.multiplyScalar(r[0]??r),up.clone().multiplyScalar(r[1]??r)];
    });
    const point=(u,v,i,j)=>{
      const [a,r,h]=frames[j],s=sin(u*tau),c=cos(u*tau);
      return [a[0]+r.x*c+h.x*s,a[1]+r.y*c+h.y*s,a[2]+r.z*c+h.z*s];
    };
    sheet(n,points.length-1,point,finish,false,true);
    if(sealed){
      for(const j of [0,points.length-1]){
        const k=p.length/3;
        for(let i=0;i<n;i++)vertex(point(i/n,0,i,j),finish);
        for(let i=1;i<n-1;i++)ix.push(k,k+i+(j?0:1),k+i+(j?1:0));
      }
    }
  }
  function box(x,y,z,w,h,d,finish,angle=0){
    const c=cos(angle),s=sin(angle),a=[];
    for(let i=0;i<8;i++){
      const u=i&1?w*.5:-w*.5,l=i&4?d*.5:-d*.5;
      a.push([x+c*u+s*l,y+(i&2?h*.5:-h*.5),z+c*l-s*u]);
    }
    const side=(i,j,k,l)=>face(a[i],a[j],a[k],a[l],finish);
    side(4,5,7,6);side(1,0,2,3);side(5,1,3,7);side(0,4,6,2);
    side(6,7,3,2);side(0,1,5,4);
  }
  function geometry(){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('finish',new T.Float32BufferAttribute(m,4));
    g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;
  }
  function throughX(start,k){for(let j=start;j<p.length;j+=3)p[j]*=k}
  return {sheet,face,pipe,bulb,box,geometry,offset:()=>p.length,indices:()=>ix.length,throughX};
}
