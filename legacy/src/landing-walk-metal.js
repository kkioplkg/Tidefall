import * as T from 'three';

// All measurements are metres. d points to starboard when walking from
// the old iron rail to the hotel. Only continuous runs use the mitred rx,rz.
export function spot(p,d,h,u=0){
  return [p.x-d*p.tz+u*p.tx,p.y+h,p.z+d*p.tx+u*p.tz]
}
export function edge(p,d,h){return [p.x+p.rx*d,p.y+h,p.z+p.rz*d]}

const paints=new Map();
function tint(c){
  if(Array.isArray(c))return c;
  let a=paints.get(c);
  if(!a){a=new T.Color(c).toArray();paints.set(c,a)}
  return a
}
// Preserve the lamp flag through every facet of a lens. Polished brass
// and ivory enamel stay legible in daylight even with the streetlamps off.
export const lit=(r,g,b)=>[r,g,b,1];
function shade(c,k){
  const [r,g,b,on=0]=tint(c);
  return [r*k,g*k,b*k,on]
}
export const coating=street=>new T.ShaderMaterial({
  vertexColors:true,side:T.DoubleSide,fog:true,
  uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),street},
  vertexShader:`
    #include <fog_pars_vertex>
    attribute float lampMask;
    uniform float street;
    varying vec3 ink,world;
    void main(){
      ink=color*mix(1.,street,lampMask);world=position;
      vec4 mvPosition=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*mvPosition;
      #include <fog_vertex>
    }`,
  fragmentShader:`
    #include <fog_pars_fragment>
    uniform float street;
    varying vec3 ink,world;
    void main(){
      vec3 view=cameraPosition-world;
      float scale=dot(view,view),fade=1.-smoothstep(640.,6812.,scale);
      vec3 normal=cross(dFdx(world),dFdy(world));
      normal*=inversesqrt(max(1.e-16,dot(normal,normal)));
      vec3 eye=view*inversesqrt(max(.001,scale));
      vec3 r=reflect(-eye,normal);
      vec3 c=ink;
      float metal=clamp((ink.r-ink.b)*4.,.25,1.);
      float gloss=pow(1.-clamp(abs(dot(eye,normal)),0.,1.),3.);
      float band=1./(1.+86.*r.y*r.y);
      vec3 reflection=mix(vec3(.38,.52,.93),vec3(.96,.647,.353),metal);
      vec2 leg=world.xz-vec2(89.,-218.);
      vec2 axis=normalize(vec2(-44.,169.));
      float u=dot(leg,axis),v=dot(leg,vec2(-axis.y,axis.x))-11.499;
      float phase=(fract(u/8.7317+.5)-.5)*8.7317;
      vec3 lamp=vec3(phase*.72,world.y,v);
      float glow=.83/(.62+dot(lamp,lamp));
      vec3 direct=ink*vec3(1.324,.687,.192)*glow*street;
      float wet=.026*band+.045*gloss;
      c+=fade*(reflection*wet+direct)*clamp(1.21-ink.r,0.,1.);
      gl_FragColor=vec4(c,1.);
      #include <fog_fragment>
    }`
});

// A handful of static batches for the structural members and the nearby
// castings. Face tints put a narrow warm lip on top of the rubbed bronze.
export function metal(steel=coating({value:1})){
  const xyz=[],rgb=[],idx=[],mask=[];
  function panel(a,b,c,d,base,top=base){
    const off=xyz.length/3,B=tint(base),H=tint(top);
    xyz.push(...a,...b,...c,...d);
    rgb.push(B[0],B[1],B[2],B[0],B[1],B[2],H[0],H[1],H[2],H[0],H[1],H[2]);
    mask.push(B[3]||0,B[3]||0,H[3]||0,H[3]||0);
    idx.push(off,off+1,off+2,off,off+2,off+3)
  }
  function faces(a,b,c,d,e,f,g,h,k,top=shade(k,1.32),ends=true,bottom=true){
    const lo=shade(k,.61);
    panel(a,b,f,e,lo,k);panel(d,c,g,h,lo,k);
    panel(e,f,g,h,top);
    if(ends){panel(a,d,h,e,lo,shade(k,1.09));panel(b,c,g,f,lo,k)}
    if(bottom)panel(a,b,c,d,shade(k,.51))
  }
  function strip(p,q,d,w,y,t,k,top,bottom=true){
    const a=d-w*.5,b=d+w*.5,u=y+t;
    faces(edge(p,a,y),edge(q,a,y),edge(q,b,y),edge(p,b,y),
      edge(p,a,u),edge(q,a,u),edge(q,b,u),edge(p,b,u),k,top,false,bottom)
  }
  function box(p,d,y,u,w,h,l,c,top){
    const a=d-.5*w,b=d+.5*w,r=u-.5*l,s=u+.5*l,v=y+h;
    faces(spot(p,a,y,r),spot(p,a,y,s),spot(p,b,y,s),spot(p,b,y,r),
      spot(p,a,v,r),spot(p,a,v,s),spot(p,b,v,s),spot(p,b,v,r),c,top)
  }
  function beam(a,b,w,t,c,top){
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2];
    const q=Math.hypot(x,z),l=Math.hypot(x,y,z);
    if(l<1e-6)return;
    const ax=q?-z/q:1,az=q?x/q:0,bx=-az*y/l,by=q/l,bz=ax*y/l;
    function corner(p,f,g){
      const u=.5*w*f,v=.5*t*g;
      return [p[0]+u*ax+v*bx,p[1]+v*by,p[2]+u*az+v*bz]
    }
    faces(corner(a,-1,-1),corner(b,-1,-1),corner(b,1,-1),corner(a,1,-1),
      corner(a,-1,1),corner(b,-1,1),corner(b,1,1),corner(a,1,1),c,top)
  }
  function collar(p,d,y,u,r,h,c,s=8,R=r){
    const base=[],top=[],tau=2*Math.PI;
    for(let i=0;i<s;i++){
      const a=tau*(i+.5)/s,dx=Math.cos(a),dz=Math.sin(a);
      base.push(spot(p,d+r*dx,y,u+r*dz));
      top.push(spot(p,d+R*dx,y+h,u+R*dz))
    }
    for(let i=0;i<s;i++){
      const j=(i+1)%s,k=shade(c,.83+.24*Math.cos(tau*i/s-.4));
      panel(base[i],base[j],top[j],top[i],shade(k,.67),k)
    }
    for(let i=1;i<s-1;i+=2)panel(top[0],top[i],top[i+1],top[i+2],shade(c,1.44))
  }
  function seal(parent,name){
    if(!idx.length)return;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
    g.setAttribute('lampMask',new T.Uint8BufferAttribute(mask,1));
    g.setIndex(idx);g.computeBoundingSphere();
    const mesh=new T.Mesh(g,steel);mesh.name=name;
    parent.add(mesh);return mesh
  }
  return {panel,box,beam,strip,collar,seal}
}
