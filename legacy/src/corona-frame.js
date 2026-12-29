// High-level metalwork for the exposed roofs. The basis of each run is
// measured from the actual prism rather than from screen coordinates.
import * as T from 'three';

export const sides=[-1,1],turn=2*Math.PI;
export const metal=0,vents=1,panel=2,oak=3,leaf=4,pebble=5,veil=6,opal=7,clock=8,parquet=9;
export const black=0x131724,coal=0x222739,slate=0x354056,iron=0x4c5772,
  chrome=0x929ca9,copper=0x9d5536,brass=0xca8551,dark=0x502f2d,
  cool=0x44779c,aqua=0x59cbec,ice=0x95ddff,warm=0xffb560,milk=0xffe1b6,red=0xff4c48;
export const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
export const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
export const scale=(p,t)=>p.map(v=>v*t);
export const sub=(a,b)=>a.map((x,i)=>x-b[i]);
export const unit=a=>scale(a,1/Math.max(1e-8,Math.hypot(...a)));
export const mix=(a,b,t)=>a.map((x,i)=>x+t*(b[i]-x));
export const off=([x,y,z],u=0,v=0,w=0)=>[x+u,y+v,z+w];
export const add=(a,b,t=1)=>a.map((x,i)=>x+t*b[i]);
export const distance=(a,b)=>Math.hypot(...sub(a,b));
const UP=[0,1,0];
const colors=new Map();
const paint=k=>{
 if(Array.isArray(k))return k;
 if(!colors.has(k))colors.set(k,new T.Color(k).toArray());
 return colors.get(k)
};
export const lit=(c,k=1)=>scale(paint(c),k);
export const basis=(a,b,y=0)=>{
   const dx=b[0]-a[0],dz=b[2]-a[2],w=Math.hypot(dx,dz),tx=dx/w,tz=dz/w;
   const place=(x,Y,z)=>[a[0]+tx*x-tz*z,y+Y,a[2]+tz*x+tx*z];
   const center=(u,h,v)=>place(w*.5+u,h,v);
   return {w,place,center,tx,tz,n:[-tz,0,tx],u:[tx,0,tz]};
};
export function bay(tower,i,y=0){
 const {hull}=tower;
 const a=hull[i],b=hull[(i+1)%hull.length];
 return {...basis(a.lo,b.lo,y),A:a.hi,B:b.hi}
}

const vertex=/* glsl */`
 attribute vec4 pigment;
 attribute float transformId;
 attribute vec3 glow;
 uniform mat4 frame[24];
 varying vec3 n,point,color,baked;
 varying vec2 local;
 varying float mode;
 void main(){
    mat4 pivot=frame[int(transformId+.5)];
    vec3 q=(pivot*vec4(position,1.)).xyz;
    point=q;n=mat3(pivot)*normal;
    local=uv/256.;mode=pigment.w;color=pigment.xyz/4096.;baked=glow/4096.;
    gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
 }`;
const fragment=/* glsl */`
 uniform float uTime;
 uniform vec4 uBells;
 uniform float uResolved;
 uniform float uDetailOpacity;
 varying vec3 n,point,color,baked;
 varying vec2 local;
 varying float mode;
 float stripe(float x,float w,float a){return 1.-smoothstep(max(.0,w-a),w+a,abs(x));}
 float rand(vec2 t){vec3 q=fract(t.xyx*.103);q+=dot(q,q.yzx+19.28);return fract((q.x+q.y)*q.z);}
 void main(){
    vec3 N=normalize(n);
    vec3 D=cameraPosition-point;
    float d=length(D);
    vec3 E=D/max(.001,d);
    if(dot(E,N)<0.)N=-N;
    vec3 r=reflect(-E,N);
    float fres=pow(1.-min(1.,abs(dot(E,N))),3.);
    float key=max(.0,dot(N,vec3(.469,.673,.573)));
    float gloss=pow(max(.0,dot(r,vec3(.469,.673,.573))),28.);
    float edge=max(.0,N.y*.88+.12);
    float lit=.211+.419*key+.103*edge+.097*max(.0,-N.x);
    vec3 sky=mix(vec3(.064,.026,.032),vec3(.078,.147,.263),smoothstep(-.31,.56,r.y));
    vec2 f=max(vec2(.0003),fwidth(local)*.59);
    float k=mode,alpha=1.;
    vec3 c=color*(lit+baked)+sky*(.076+.296*fres)+vec3(.206,.219,.263)*gloss;
    if(k<1.5){
       vec2 cells=fract(local*vec2(.83,.63))-.5;
       float deck=stripe(abs(cells.x)-.5,.006,f.x*.83)+stripe(abs(cells.y)-.5,.006,f.y*.63);
       float rivet=stripe(length(abs(cells)-.465),.012,max(f.x,f.y));
       float mottled=rand(floor(local*vec2(29.,113.)))-.5;
       float contrast=1.-smoothstep(.008,.048,max(f.x,f.y));
       float panel=1.-smoothstep(.061,.177,max(f.x,f.y));
       if(k>.5)c*=mix(.183+.94*fract(local.y*6.6),.597,smoothstep(.024,.096,f.y));
       c*=1.-.36*min(1.,deck)*panel+.147*mottled*contrast;
       c+=vec3(.123,.128,.146)*rivet*contrast;
    }else if(k<2.5)c=color;
    else if(k<3.5){
       float grain=sin(163.*local.y+2.41*sin(.9*local.x));
       c*=1.+.19*grain*(1.-smoothstep(.012,.086,f.y));
       c*=.94-.29*stripe(fract(local.y*4.77)-.5,.014,f.y*4.77);
    }else if(k<4.5){
       c=color*(.334+key*.487+baked*.83)+vec3(.09,.122,.083)*fres;
    }else if(k<5.5){
       c=color*(.139+.625*key+baked)+sky*.076;
    }else if(k<6.5){
       // A single transparent batch over the opaque room furniture.
       float streak=.5+.5*cos(16.*r.x+7.*r.z);
       float line=stripe(fract((r.x*11.+r.z*6.3))-.5,.054,.038+f.x*.092);
       c=sky*(.622+.141*streak)+color*(.277+.45*fres)+.23*gloss;
       c+=vec3(.079,.089,.116)*line;
       alpha=(.113+.225*fres+.029*line)*smoothstep(.3,.83,uResolved);
    }else if(k<7.5){
       c=color*(.23+.273*key+baked)+sky*(.29+.32*fres)+.33*gloss;
       float band=stripe(fract(local.x*.87)-.5,.021,f.x);
       c*=1.-.29*band;
    }else if(k<8.5){
       float q=.5+.5*cos(uTime*3.67-.19*point.x+.37*point.z);
       c=color*(.32+1.33*q*q*q*q*q);
    }else{
       float row=floor(local.y*3.07);
       float across=local.x*.457+.569*row;
       float longitudinal=stripe(fract(local.y*3.07)-.5,.013,f.y*3.07);
       float join=stripe(fract(across)-.5,.005,f.x*.457);
       float board=rand(vec2(row,floor(across)));
       float grain=sin(local.y*140.+sin(local.x*1.37+row*6.));
       float edge=max(longitudinal,join)*(1.-smoothstep(.04,.13,f.y));
       float rough=.885+.21*board+.07*grain*(1.-smoothstep(.009,.05,f.y));
       c=color*(.26+baked)*rough*(1.-.64*edge)+fres*sky*.412;
       c+=baked*baked*.023*fres;
    }
    if(uBells.y>.0 && point.z< -510.){
       float p=point.y-uBells.x;
       float rise=(1.-smoothstep(-7.,9.,p))*uBells.y;
       float bar=.17+exp(-abs(p)*.051)+.37*uBells.z+.71*uBells.w;
       c+=vec3(1.,.49,.119)*(k>1.5&&k<2.5?.496:.029+.043*fres)*bar*rise;
    }
    c=mix(c,vec3(.067,.035,.077),1.-exp(-d*d*.00000064));
    gl_FragColor=vec4(c,alpha*uDetailOpacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 }`;
export function stock(city,uniforms){
 const frames=Array.from({length:24},()=>new T.Matrix4()),movement=[];
 const common={...uniforms,frame:{value:frames}};
 const solid=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,
   side:T.DoubleSide,uniforms:common});
 solid.forceSinglePass=true;
 const glazing=solid.clone();
 glazing.uniforms=common;glazing.transparent=true;glazing.depthWrite=false;glazing.forceSinglePass=true;
 const stock=[],lanes=[];
 const animate=(step,draw)=>{
   const n=movement.push(step);
   if(n>=frames.length)throw Error('Meridian transform count');
   draw(n)
 };
 const slide=(axis,location,draw)=>{
   const [a,b,c]=axis;
   animate((m,t)=>{
      const s=location(t);
      m.makeTranslation(a*s,b*s,c*s)
   },draw)
 };
 const frame=(pivot,axis,phase,draw)=>{
   const direction=new T.Vector3(...axis).normalize(),[x,y,z]=pivot;
   const home=new T.Matrix4().makeTranslation(-x,-y,-z);
   animate((m,t)=>{
      m.makeRotationAxis(direction,phase(t)).multiply(home);
      m.elements[12]+=x;m.elements[13]+=y;m.elements[14]+=z;
   },draw)
 };
 const mesh=(g,m,name,draw)=>{
   const part=new T.Mesh(g,m);
   part.name=name;city.add(part);part.visible=false;
   part.userData.solidRoof=true;
   stock.push(part);lanes.push(draw)
 };
 const updates=(t,camera)=>{
    const p=camera?.position;
    const gain=uniforms.uDetailOpacity.value;
    solid.transparent=gain<1;
    const lens=p?(camera.fov?Math.min(1.17,.91*Math.tan(camera.fov*Math.PI/360)/.55):1):1;
    if(gain>0)for(let i=0;i<movement.length;i++)movement[i](frames[i+1],t);
    for(let i=0;i<stock.length;i++){
       const o=stock[i],g=o.geometry,[coarse,mid,fine,pivot,r]=lanes[i];
       if(!p||gain<=0){o.visible=false;continue}
       const d=Math.hypot(p.x-pivot[0],p.y-pivot[1],p.z-pivot[2]);
       const est=Math.max(0,d-r)*lens;
       o.visible=est<401;
       if(o.visible)g.setDrawRange(0,est<46?fine:est<113?mid:coarse)
    }
 };
 return {mesh,solid,glazing,updates,frame,slide};
}

export function atelier(stock,name,pivot,r=0){
 const create=()=>({p:[],n:[],uv:[],color:[],slot:[],gain:[],index:[[],[],[]]});
 const opaque=create(),glass=create();
 let slot=0,detail=0,lamps=[];
 function group(tier,draw){
    const last=detail;detail=Math.max(tier,detail);draw();detail=last
 }
 const mid=draw=>group(1,draw),fine=draw=>group(2,draw);
 function light(p,c,radius,power=1){
    lamps.push([p,lit(c,power),1/(radius*radius)])
 }
 function hollow(){lamps=[]}
 function glide(axis,position,draw){
    stock.slide(axis,position,i=>{slot=i;draw();slot=0})
 }
 function around(p,axis,f,draw){
    stock.frame(p,axis,f,i=>{slot=i;draw();slot=0})
 }
 // Positions retain full world precision. Measurements relative to each
 // panel fit in fixed-point shorts. A single byte addresses the motion.
 const channel=v=>Math.min(65535,Math.round(v*4096));
 function vertex(batch,p,n,rgb,style,u,v,ao=1){
    batch.p.push(p[0],p[1],p[2]);
    batch.color.push(channel(rgb[0]*ao),channel(rgb[1]*ao),channel(rgb[2]*ao),style);
    batch.n.push(n[0],n[1],n[2]);
    batch.slot.push(slot);
    batch.uv.push(Math.round(u*256),Math.round(v*256));
    let red=0,green=0,blue=0;
    if(style!==panel)for(const [q,color,inv] of lamps){
       const x=q[0]-p[0],y=q[1]-p[1],z=q[2]-p[2];
       const d=x*x+y*y+z*z,f=1-d*inv;
       if(f<=0)continue;
       const direct=Math.abs(x*n[0]+y*n[1]+z*n[2])*.00003052/Math.sqrt(.0001+d);
       const falloff=f*f*(.21+.79*direct);
       red+=falloff*color[0];green+=falloff*color[1];blue+=falloff*color[2]
    }
    batch.gain.push(channel(red*ao),channel(green*ao),channel(blue*ao))
 }
 function quad(a,b,c,d,ink,style=metal){
    const batch=style===veil?glass:opaque;
    const start=batch.p.length/3;
    const normal=cross(sub(b,a),sub(d,a)),length=Math.hypot(...normal);
    if(length<1e-7)return;
    const n=scale(normal,32767/length),rgb=paint(ink),e=distance(c,d);
    const w=.5*(distance(a,b)+e),h=.5*(distance(b,c)+distance(a,d));
    vertex(batch,a,n,rgb,style,0,0);vertex(batch,b,n,rgb,style,w,0);
    vertex(batch,c,n,rgb,style,w,h);
    const size=Math.max(w,h),thin=Math.min(w,h);
    const small=size<.33||(thin<.084&&size<1.25);
    const level=style===panel||style===clock?detail:
      Math.max(detail,size<.164?2:small?1:0);
    batch.index[level].push(start,start+1,start+2);
    if(e>1e-6){
       vertex(batch,d,n,rgb,style,0,h);
       batch.index[level].push(start,start+2,start+3)
    }
 }
 // A shared grid lets the light pools and furniture shadows fade across
 // the floor. Neighbouring triangles reuse the same vertices at the seam.
 function deck(nx,nz,paintPoint,ink){
    const n=[0,32767,0],rgb=paint(ink);
    for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
       const [p,u,v,ao]=paintPoint(i/nx,j/nz);
       const s=opaque.p.length/3;
       vertex(opaque,p,n,rgb,parquet,u,v,ao);
       if(i&&j)opaque.index[Math.max(1,detail)].push(s-2-nx,s-1,s,s-2-nx,s,s-1-nx)
    }
 }
 function box(center,w,h,d,c,k=metal,angle=0){
   const X=[Math.cos(angle)*w*.5,0,-Math.sin(angle)*w*.5],Z=[Math.sin(angle)*d*.5,0,Math.cos(angle)*d*.5];
   brick(center,X,[0,h*.5,0],Z,c,k)
 }
 function brick(center,X,Y,Z,c,k=metal){
   const p=(x,y,z)=>add(add(add(center,X,x),Y,y),Z,z);
   const a=p(-1,-1,1),b=p(1,-1,1),u=p(1,1,1),v=p(-1,1,1);
   const A=p(-1,-1,-1),B=p(1,-1,-1),U=p(1,1,-1),V=p(-1,1,-1);
   quad(a,b,u,v,c,k);quad(B,A,V,U,c,k);
   quad(A,a,v,V,c,k);quad(b,B,U,u,c,k);
   quad(v,u,U,V,c,k);quad(A,B,b,a,c,k)
 }
 function post(a,b,w,c,k=metal,d=w,face=null){
    const Y=scale(sub(b,a),.5);
    const ref=face||(Math.abs(Y[1])>.94*Math.hypot(...Y)?[0,0,1]:UP);
    const X=scale(unit(cross(Y,ref)),w*.5),Z=scale(unit(cross(X,Y)),d*.5);
    brick(mix(a,b,.5),X,Y,Z,c,k)
 }
 function disk(center,r,h,c,k=metal,n=14,qp=1,inside=0){
    const at=(i,rad,H)=>off(center,Math.cos(turn*i/n)*rad,H,Math.sin(turn*i/n)*rad);
    for(let i=0;i<n;i++){
       const a=at(i,r,-h*.5),b=at(i+1,r,-h*.5);
       const p=at(i,r*qp,h*.5),q=at(i+1,r*qp,h*.5);
       const x=at(i,inside,h*.5),y=at(i+1,inside,h*.5);
       const X=at(i,inside,-h*.5),Y=at(i+1,inside,-h*.5);
       quad(a,b,q,p,c,k);
       quad(q,p,x,y,c,k);quad(a,b,Y,X,c,k);
       if(inside)quad(X,x,y,Y,c,k)
    }
 }
 function finish(){
    for(const data of [opaque,glass]){
      if(!data.p.length)continue;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(data.p,3));
      g.setAttribute('normal',new T.Int16BufferAttribute(data.n,3,true));
      g.setAttribute('uv',new T.Int16BufferAttribute(data.uv,2));
      g.setAttribute('pigment',new T.Uint16BufferAttribute(data.color,4));
      g.setAttribute('transformId',new T.Uint8BufferAttribute(data.slot,1));
      g.setAttribute('glow',new T.Uint16BufferAttribute(data.gain,3));
      const [body,trim,near]=data.index;
      g.setIndex(body.concat(trim,near));g.computeBoundingSphere();g.boundingSphere.radius+=4;
      const clear=data===glass;
      stock.mesh(g,clear?stock.glazing:stock.solid,'Corona · '+name+(clear?' · glazing':''),
        [body.length,body.length+trim.length,g.index.count,pivot,r]);
    }
 }
 return {quad,deck,brick,box,post,disk,mid,fine,around,glide,light,hollow,finish}
}
