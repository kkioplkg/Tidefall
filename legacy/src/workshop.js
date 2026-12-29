// Rigid parts keep pivots, split normals and contact shadows from their
// Blender source. Decode once per asset. No loader, network or storage needed.
import * as T from 'three';
import {unzlibSync} from 'three/addons/libs/fflate.module.js';
const library=new WeakMap();
export function castParts(asset){
   if(library.has(asset))return library.get(asset);
   if(asset.v!==1)throw Error('Unknown mould '+asset.asset);
   const code=atob(asset.data),input=new Uint8Array(code.length);
   for(let i=0;i<input.length;i++)input[i]=code.charCodeAt(i);
   const bytes=unzlibSync(input);
   const {buffer,byteOffset}=bytes;
   const forms=asset.groups.map(({name,axis,pivot,turns,nv,ni,offset,bits})=>{
     const pos=new Float32Array(nv*3),normal=new Int8Array(nv*3),tint=new Float32Array(nv*3),finish=new Uint8Array(nv*4);
     const view=new DataView(buffer,byteOffset+offset,12*nv);
     for(let i=0;i<nv;i++){
        let j=i*12;
        const [,r,g,b,rough,metal,glow]=asset.materials[view.getUint8(j+9)];
        for(let k=0;k<3;k++){
           pos[i*3+k]=view.getInt16(j+2*k,true)/asset.scale;
           normal[i*3+k]=view.getInt8(j+6+k)
        }
        tint[i*3]=r;tint[i*3+1]=g;tint[i*3+2]=b;
        finish[i*4]=Math.round(rough*255);finish[i*4+1]=Math.round(metal*255);
        finish[i*4+2]=Math.min(255,Math.round(63*glow));finish[i*4+3]=view.getUint8(j+10)
     }
     const g=new T.BufferGeometry();
     g.setAttribute('position',new T.BufferAttribute(pos,3));
     g.setAttribute('normal',new T.BufferAttribute(normal,3,true));
     g.setAttribute('pigment',new T.BufferAttribute(tint,3));
     g.setAttribute('finish',new T.BufferAttribute(finish,4,true));
     const Index=bits===16?Uint16Array:Uint32Array;
     g.setIndex(new T.BufferAttribute(new Index(buffer,byteOffset+offset+12*nv,ni),1));
     g.computeBoundingBox();g.computeBoundingSphere();
     return {name,axis:new T.Vector3(...axis),pivot,turns,g}
   });
   library.set(asset,forms);
   return forms
}
// Soft reflections of two task lights, the high blue windows and the street.
const vertexShader=`
 attribute vec3 pigment;
 attribute vec4 finish;
 varying vec3 base,W,wp;
 varying vec4 detail;
 void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    wp=p.xyz;W=mat3(modelMatrix)*normal;
    base=pigment;detail=finish;
    gl_Position=projectionMatrix*viewMatrix*p;
 }`;
const fragmentShader=`
 uniform vec3 keyPos,fillPos,ambient,tungsten,day;
 uniform float strength,lampSize;
 varying vec3 base,W,wp;
 varying vec4 detail;
 vec3 lamp(vec3 p,vec3 k,vec3 N,vec3 V,vec3 f0,float rough){
   float r2=dot(p,p)/(lampSize*lampSize);
   float fall=1./(.731+.12*r2);
   vec3 L=normalize(p),H=normalize(L+V);
   float nl=max(0.,dot(N,L));
   float m=2.+162.*(1.-rough)*(1.-rough);
   float b=pow(max(0.,dot(N,H)),m);
   vec3 c=f0*b*(1.27+.026*m);
   return k*fall*(base*(.101+.774*nl)+c*smoothstep(-.24,.231,dot(N,L)));
 }
 void main(){
   vec3 N=normalize(W);
   vec3 V=normalize(cameraPosition-wp);
   if(dot(N,V)<0.)N=-N;
   float f=pow(1.-min(1.,max(dot(N,V),.0)),3.);
   float ao=.242+.758*detail.w;
   vec3 R=reflect(-V,N);
   float rough=detail.x,metal=detail.y;
   vec3 f0=mix(vec3(.045),base,metal);
   vec3 c=base*ambient*(1.+.46*N.y);
   c+=lamp(keyPos-wp,tungsten,N,V,f0,rough);
   c+=lamp(fillPos-wp,day,N,V,f0,rough);
   float slot=smoothstep(.826,.969,sin(R.x*15.+R.z*12.))*smoothstep(-.74,.4,R.y);
   float top=smoothstep(.82,.93,R.y);
   float bar=exp(-abs(R.y-.267)*14.);
   vec3 reflection=vec3(.132,.288,.393)*slot+(.64*top+.61*bar)*tungsten;
   reflection+=mix(vec3(.027,.037,.071),vec3(.213,.311,.485),.5+.5*R.y);
   c+=mix(f0,vec3(1.),.14+.72*f)*reflection*(1.-rough)*(.243+.533*metal);
   float d=distance(wp,cameraPosition);
   c=ao*c*strength+base*detail.z*(255./63.);
   gl_FragColor=vec4(mix(c,vec3(.044,.058,.111),1.-exp(-max(.0,d-9.)*.000645)),1.);
 }`;
export function foundry(asset,{
    name=asset.asset,origin=[0,0,0],yaw=0,
    key=[-1.3,3.84,2.76],fill=[2.74,2.76,3.36],ambient=[.187,.222,.302],
    tungsten=[1.49,.84,.351],day=[.333,.628,.965],strength=1,lampSize=1
}={}){
   const group=new T.Group();group.name='Workshop · '+name;
   group.position.fromArray(origin);group.rotation.y=yaw;
   group.updateMatrix();
   const point=p=>new T.Vector3(...p).applyMatrix4(group.matrix);
   const u=value=>({value});
   const uniforms={keyPos:u(point(key)),fillPos:u(point(fill)),ambient:u(new T.Vector3(...ambient)),
     tungsten:u(new T.Vector3(...tungsten)),day:u(new T.Vector3(...day)),strength:u(strength),lampSize:u(lampSize)};
   const material=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms,side:T.DoubleSide});
   const links={},moving=[];
   for(const entry of castParts(asset)){
      const mesh=new T.Mesh(entry.g,material);
      mesh.name=name+' / '+entry.name;
      mesh.position.fromArray(entry.pivot);
      mesh.userData.animated=entry.name!=='Frame';
      links[entry.name]=mesh;
      if(entry.turns)moving.push({...entry,mesh});
      group.add(mesh)
   }
   function turn(cycles){
      for(const {mesh,axis,turns} of moving)mesh.quaternion.setFromAxisAngle(axis,turns*cycles*2*Math.PI)
   }
   return {group,links,turn,uniforms}
}
