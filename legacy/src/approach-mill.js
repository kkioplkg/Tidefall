import * as T from 'three';
import {Mill} from './nursery-base.js';
import {gain} from './vehicles-material.js';

// The same square-section ribs, cast mouldings and kitchen fittings used in
// Vesper are set out in metres on the river side. No facade images. All the
// arcades and both sides of each shop window are open cuts in the envelope.
export const S=[-1,1],tau=Math.PI*2,pi=Math.PI;
export const metal=2,plaster=0,stone=1,wood=3,zinc=4,enamel=5,glass=8,
  water=6,jet=7,planet=16,foliage=9,globe=10,paving=11,velvet=12,lit=13,grate=18;
export const ink=0x191e30,gun=0x2e3146,slate=0x434558,
  steel=0x6f7480,tin=0xa3abaf,gold=0xb27c48,bronze=0x88533d,
  rose=0x714041,bark=0x532f2c,oak=0x986041,brass=0xeab165,chalk=0xc6a082,
  brick=0x855041,umber=0x5d3f3e,prune=0x48313a,limestone=0xb58870,
  lagoon=0x296475,peacock=0x214553,marine=0x162943,garnet=0x842e40,
  palm=0x347069,olive=0x677348,ivory=0xffe7ae,
  cream=0xffdfab,amber=0xffa251,coral=0xff6658,opal=0xb7e8f6,aqua=0x71e2e5;
export const mix=(a,b,t)=>a+(b-a)*t;
export const blend=(a,b,t)=>a.map((v,j)=>mix(v,b[j],t));
export const plus=([x,y,z],u,v,w)=>[x+u,y+v,z+w];
export const glow=gain;
const {PI}=Math;
const vertex=`
 attribute vec4 tintSlot;
 attribute vec3 mechanism;
 varying vec4 paint;
 varying vec3 wp,N;
 uniform float seconds;
 void main(){
   vec3 p=position,n=normal;
   paint=tintSlot;
   float id=mechanism.x;
   if(id>.5){
     if(id<3.5 || id>5.5&&id<8.5){
       // The three shafts share the EPOCH escapement's time base.
       float hand=id<5.?id:id-5.;
       float cycle=hand<1.5?43200.:hand<2.5?3600.:60.;
       float time=17580.+seconds;
       float spin=(id<5.?1.:-1.)*6.2831853*mod(time,cycle)/cycle;
       float c=cos(spin),s=sin(spin);
       mat2 m=mat2(c,-s,s,c);
       p.xy=mechanism.yz+m*(p.xy-mechanism.yz);
       n.xy=m*n.xy;
     }else if(id<4.5){
       // Counterbalanced smoked-glass vanes have fixed bearings.
       float u=seconds*.693-p.x*.718;
       float e=.192*sin(u)+.078*sin(.571*u-1.642);
       mat2 m=mat2(cos(e),sin(e),-sin(e),cos(e));
       p.yz=mechanism.yz+m*(p.yz-mechanism.yz);
       n.yz=m*n.yz;
       if(paint.w==13.)paint.rgb*=.82+.21*cos(u-.91);
     }else if(id<5.5){
       float f=sin(seconds*.871+p.x*.812+p.z*2.);
       p.xz+=vec2(f,f*.54)*mechanism.y*smoothstep(0.,.713,p.y-mechanism.z);
     }else if(id>8.5&&id<9.5){
       float cycle=abs(fract(seconds/31.4+.36)-.5)*2.;
       p.y+=mechanism.y*smoothstep(.178,.793,cycle);
     }else if(id>9.5&&id<10.5){
       float a=seconds*.443;
       mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));
       p.xz=m*p.xz;n.xz=m*n.xz;
     }else if(id>11.5&&id<12.5){
       float a=sign(p.z)*seconds*.291;
       mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));
       p.xy=mechanism.yz+m*(p.xy-mechanism.yz);n.xy=m*n.xy;
     }else if(id>10.5&&id<13.5){
       float a=seconds*(id<11.5?.1745:sign(p.z)*1.37);
       mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));
       p.xz=mechanism.yz+m*(p.xz-mechanism.yz);n.xz=m*n.xz;
     }else if(id>13.5&&id<14.5){
       float stream=mechanism.y*6.2831853;
       float a=seconds*6.619-stream+mechanism.z;
       paint.rgb*=.857+.193*sin(3.*a)+.231*sin(7.*a);
     }else if(id>14.5&&id<15.5){
       float u=fract(.862*seconds+sin(mechanism.y*2.177+mechanism.z));
       p.xz=mechanism.yz+(p.xz-mechanism.yz)*(.438+u*1.477);
       paint.rgb*=1.-.834*u;
     }
   }
   wp=(modelMatrix*vec4(p,1.)).xyz;
   N=mat3(modelMatrix)*n;
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }
`;
const fragment=`
 varying vec4 paint;
 varying vec3 wp,N;
 uniform float seconds;
 float pool(vec3 d){return 1./(1.+dot(d,d));}
 float h(vec2 p){
   vec3 q=fract(p.xyx*vec3(.1039,.1229,.1183));
   q+=dot(q,q.yzx+17.17);
   return fract((q.x+q.z)*q.y);
 }
 float line(float x,float r,float aa){
   return 1.-smoothstep(max(0.,r-aa),r+aa,abs(x));
 }
 void main(){
   int k=int(paint.w+.01);
   vec3 n=normalize(N+vec3(.00003,.00002,-.00001));
   vec3 v=cameraPosition-wp;
   float d=length(v);
   v/=max(.0001,d);
   if(dot(n,v)<0.)n=-n;
   vec3 r=reflect(-v,n);
   float f=1.-clamp(dot(n,v),0.,1.);
   float rim=f*f*f,level=smoothstep(-.36,.51,r.y);
   vec3 sky=mix(vec3(.013,.008,.023),vec3(.049,.078,.134),level);
   vec3 cold=vec3(.197,.598,.749),warm=vec3(1.,.457,.155);
   vec3 base=paint.rgb;
   vec3 col;
   float alpha=1.;
   if(k==13){
     col=base;
   }else if(k==6){
     // The fountain has a shallow bed. The reflection of its central brass
     // orrery follows the eye and breaks across the moving surface.
     vec2 t=wp.xz+vec2(172.18,384.328);
     float rho=length(t);
     float da=length(fwidth(t));
     float ripple=sin(14.8*rho-4.96*seconds+sin(t.y*4.11+seconds))
                  *sin(4.19*t.y+seconds*.895)+.69*sin(t.x*8.31+seconds*1.779);
     ripple*=1.-smoothstep(.079,.391,da);
     vec2 p=t+r.xz*(2.713+.216*ripple)/max(.11,r.y);
     float rr=length(p);
     float sun=pool(vec3(p*.611,0.));
     float band=line(length(p*vec2(1.,.527))-1.85,.077,.094+da);
     float edge=line(rho-5.731,.134,.269+da);
     col=sky*(.619+rim)+cold*(.047+.097*edge+.016*ripple)
        +warm*(.196*sun+.184*band)+vec3(.005,.018,.029);
     float bearing=floor(atan(t.y,t.x)*.95492966+.5)*1.04719755;
     vec2 jet=t-2.94*vec2(cos(bearing),sin(bearing));
     float splash=length(jet);
     float wave=sin(32.*splash-9.721*seconds+sin(bearing*2.))*exp(-3.423*splash);
     col+=cold*(.193*wave+.41*exp(-64.*dot(jet,jet)));
   }else if(k==7){
     col=sky+base*(.691+.52*rim);
     alpha=.51+.28*rim;
   }else if(k==16){
     // The enamel planet turns under its bronze meridians. Rotating the
     // coordinates around the pole keeps the continents seamless at dawn.
     vec3 axis=normalize(wp+vec3(172.18,-2.322,384.328));
     float t=seconds*.087;
     axis.xz=mat2(cos(t),sin(t),-sin(t),cos(t))*axis.xz;
     float a=sin(4.72*axis.x+3.06*axis.z)+.63*cos(7.23*axis.y+2.49*axis.x);
     float b=sin(9.74*axis.z+2.18*a)+.5*cos(12.3*axis.x-8.11*axis.y);
     float c=sin(22.45*axis.x+17.15*axis.y-.771*b);
     float land=smoothstep(.218,.28,a+.377*b+.138*c);
     float day=.133+.912*max(0.,dot(n,vec3(-.411,.369,-.823)));
     vec3 sea=vec3(.009,.111,.195),terrain=vec3(.094,.329,.244);
     col=mix(sea,terrain,land)*day+sky*.51+cold*.182*rim;
     col+=warm*(1.-day)*land*step(.82,c)*smoothstep(.15,.41,b)*.566;
   }else if(k==8){
     // Reflections on the actual glazing. A ray into the street strikes
     // the same vertical window bank as the camera moves past the glass.
     vec3 a=wp+r*17.85/max(.127,dot(n,v));
     float U=dot(a.xz,normalize(n.zx*vec2(1.,-1.)+vec2(.001)));
     float u=fract(U*.046)-.5;
     float flare=pow(max(0.,1.-abs(u-.17)*6.8),7.);
     float ring=line(fract(a.y*.032)-.5,.02,.024);
     col=sky+base*.088+(.29*flare+.14*ring)*mix(cold,warm,step(.0,u));
     alpha=clamp(.107+.313*rim+.074*ring+.138*flare,.069,.51);
   }else{
     vec3 q=wp+vec3(87.7,0.,395.46);
     vec3 u=wp+vec3(99.,0.,372.);
     float path=abs(q.x);
     float display=pool(vec3(max(0.,abs(path-35.716)-14.714)*1.39,(q.y-6.347)*1.121,(q.z-1.462)*1.289));
     float arc=pool(vec3((path-5.81)*.67,(q.y-7.31)*.51,(q.z-1.6)*.37));
     float bistro=pool(vec3((path-13.94)*.41,(q.y-7.97)*.63,(q.z-2.241)*.55));
     float hall=pool(vec3((path-4.3)*.31,(q.y-9.57)*.29,(q.z-7.2)*.33));
     float port=pool(vec3((length(u.xz)-4.7)*1.22,(u.y-12.314)*.89,0.));
     float bell=pool(vec3((length(u.xz)-1.08)*1.31,(u.y-20.)*1.2,0.));
     float nave=pool(vec3(max(0.,abs(u.x-18.)-13.)*.51,(u.y-5.6)*.67,(abs(u.z)-4.857)*.579));
     vec3 lift=wp+vec3(58.,-18.,368.);
     float beacon=pool(lift*vec3(.57,.63,.57));
     float carriage=pool(vec3(length(lift.xz)*.56,(lift.y+14.5-10.186*smoothstep(.178,.793,abs(fract(seconds/31.4+.36)-.5)*2.))*.75,0.));
     vec3 rain=wp+vec3(172.18,.344,384.328);
     float cistern=pool(vec3(length(rain.xz)*.332,rain.y*.352,0.));
     float glasshouse=pool(vec3((rain.x-11.95)*.62,(rain.y-5.03)*.521,(rain.z+5.86)*.227));
     float works=pool(vec3(max(0.,abs(wp.x+186.557)-4.148)*.49,(wp.y-1.624)*.408,(abs(wp.z+370.)-6.051)*.62));
     float keel=pool(vec3(max(0.,abs(u.x-53.23)-4.73)*.81,(u.y-4.937)*.521,(u.z-2.28)*.439));
     float boat=pool(vec3(max(0.,abs(u.x+30.)-17.4)*.58,(u.y-4.23)*.75,(u.z-.42)*.518));
     float up=max(n.y,0.);
     float dark=max(-n.y,0.);
     float grad=smoothstep(1.44,10.26,wp.y);
     float side=.39+.61*max(0.,dot(n,vec3(-.433,.796,.417)));
     float haze=.66+.34*grad;
     vec3 light=(vec3(.166,.141,.204)+vec3(.141,.226,.354)*side)*haze;
     light+=vec3(.086,.053,.034)*max(0.,dot(n,vec3(-.614,.551,-.551)));
     light*=1.-.47*dark;
     vec3 key=mix(warm,cold,step(0.,q.x));
     light+=warm*(.79*port+.63*bell+.54*nave+.667*boat+.21*hall+.818*keel+.996*works);
     light+=mix(warm,key,.617)*(.594*bistro+.418*arc);
     light+=mix(warm,vec3(.713,.657,.784),.378)*display*1.186;
     light+=cold*(.128*hall+.636*carriage+.977*cistern+.664*glasshouse)+warm*(2.196*beacon+.273*cistern);
     vec2 wall=vec2(wp.x+wp.z,wp.y);
     vec2 st=abs(n.y)>.63?wp.xz:wall;
     vec2 aa=max(vec2(.00031),fwidth(st)*.6);
     float filigree=1.-smoothstep(.018,.129,length(aa));
     float grain=(h(floor(st*113.))-.5)*filigree;
     float shine=.077;
     if(k==1||k==11){
       vec2 grid=st*(k==1?vec2(.986,2.432):vec2(.623,1.26));
       grid.x+=.5*mod(floor(grid.y),2.);
       vec2 p=fract(grid)-.5;
       float cut=line(abs(p.x)-.5,.009,aa.x)+line(abs(p.y)-.5,.019,2.*aa.y);
       base*=.853+.253*h(floor(grid))-.361*min(1.,cut)*filigree+.153*grain;
       shine=k==11?.287:.064;
     }else if(k==2){
       base*=.971+.104*grain;
       shine=.54;
     }else if(k==3){
       float stria=sin(162.*st.y+6.*sin(4.1*st.y+.526*st.x)+1.5*grain);
       base*=.927+.119*stria*filigree+.081*grain;
       shine=.167;
     }else if(k==4){
       vec2 tile=st*vec2(1.054,.697);
       float cut=line(abs(fract(tile.x)-.5)-.5,.011,aa.x)+line(abs(fract(tile.y)-.5)-.5,.006,aa.y);
       base*=.832+.207*h(floor(tile))-.402*min(1.,cut)*filigree;
       shine=.4;
     }else if(k==5){
       shine=.91;
     }else if(k==9){
       base*=.959+.09*grain;
       light+=vec3(.051,.111,.069);
     }else if(k==10){
       light+=vec3(.558,.49,.41)*(.436+.564*rim);shine=.683;
     }else if(k==12){
       base*=.901+grain*.123;shine=.017;
     }else if(k==18){
       float slit=line(fract(st.y*8.691)-.5,.311,aa.y*8.691);
       base*=.821-.54*slit*filigree;shine=.182;
     }
     float white=pow(clamp(dot(r,vec3(-.41,.651,-.634)),.0,1.),21.);
     float hot=pow(clamp(dot(r,vec3(.36,.71,.604)),.0,1.),34.);
     vec3 reflection=sky*(.395+.794*rim)+vec3(.169,.247,.402)*white+warm*.194*hot;
     col=base*light+reflection*shine;
     col+=warm*(port*.052+bell*.06+nave*.021+boat*.02)*(rim+.21);
     col+=key*(bistro*.039+arc*.042)*(rim+.29);
     // The two colours of the actual Portico pier lamps travel across
     // the wet landing. The reflected ray intersects the line of columns.
     if(k==11&&up>.89&&abs(q.y-4.127)<.06&&path<4.662&&q.z<10.93){
       float pier=sign(r.x)*4.351;
       float along=(pier-q.x)*sign(r.x)/max(.026,abs(r.x));
       vec3 lamp=q+r*along;
       float err=min(abs(lamp.z-.753),min(abs(lamp.z-5.254),abs(lamp.z-10.422)));
       float patina=h(floor(st*49.))-.5;
       float src=pool(vec3(max(0.,abs(lamp.y-6.34)-1.16)*1.69,(err+.118*patina)*2.63,0.));
       vec3 tint=mix(warm,cold,step(0.,pier));
       col+=tint*src*(.17+.183*rim)*(.871+.19*grain);
       col+=key*.033*pool(vec3((path-3.688)*3.692,0.,0.));
     }
   }
   float fog=1.-exp(-.00052*max(0.,d-14.)-.086*(1.-exp(-.012*d)));
   if(k==13)col*=1.-.476*smoothstep(87.,363.,d);
   col=mix(col,vec3(.058,.036,.069),fog);
   gl_FragColor=vec4(col,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }
`;

// Draw coarse massing, joinery and small parts from a single index buffer
// per block. Static solids are part of the normal flight clearance survey.
export class Brass extends Mill {
 constructor(){super();this.layers=[this.f,[],[]];this.wet=[]}
 withIndices(list,fn){
   const f=this.f;this.f=list;fn();this.f=f;
 }
 nearer(fn){this.withIndices(this.layers[1],fn)}
 fine(fn){this.withIndices(this.layers[2],fn)}
 crystal(fn){this.withIndices(this.wet,fn)}
 pane(a,b,c,d,tint=lagoon){
   this.crystal(()=>this.q(a,b,c,d,tint,glass));
 }
 moving(id,y,z,fn){
   const old=this.move;this.move=[id,y,z];fn();this.move=old;
 }
 base(x,y,z,w,h,d,c,k=stone){this.box(x,y+.5*h,z,w,h,d,c,k)}
 led(x,y,z,w,h,d,c=cream,power=1.22){
   this.box(x,y,z,w,h,d,gain(c,power),lit)
 }
 strip(a,b,width,c=cream,power=1.27){
   this.beam(a,b,width,width,gain(c,power),lit)
 }
 ridge(a,b,c,d,h,tint,slot=zinc,trim=gun){
   this.q(a,b,c,d,tint,slot);
   const low=[a,b,c,d].map(([x,y,z])=>[x,y-h,z]);
   this.q(...low,trim,metal);
   for(let j=0;j<4;j++)this.q([a,b,c,d][j],[a,b,c,d][(j+1)%4],low[(j+1)%4],low[j],trim,metal)
 }
 column(x,z,y,h,w,c=slate,tone=gold){
   this.base(x,y,z,w,h,w,c,metal);
   this.base(x,y,z,w*1.48,.333,w*1.48,c,metal);
   this.base(x,y+h-.332,z,w*1.48,.332,w*1.48,c,metal);
   this.nearer(()=>{
     for(let l of [.342,h-.391])this.base(x,y+l,z,w*1.53,.053,w*1.53,tone,metal);
     for(let s of S)this.base(x,y+.43,z+w*s*.519,w*.408,h-.86,w*.104,tone,metal)
   });
 }
 lowrail(x0,x1,y,z,c=slate,tint=brass,spacing=1.456){
   this.box((x0+x1)*.5,y+.934,z,x1-x0,.072,.105,c,metal);
   const n=Math.max(2,Math.ceil((x1-x0)/spacing));
   this.nearer(()=>{
      this.box((x0+x1)*.5,y+.254,z,x1-x0,.066,.087,c,metal);
      this.box((x0+x1)*.5,y+.978,z,x1-x0,.026,.119,tint,metal);
      for(let j=0;j<=n;j++)this.box(mix(x0,x1,j/n),y+.467,z,.077,.931,.083,c,metal)
   });
 }
}
export function blocks(group){
 const parts=[],clock={value:0};
 const mat=transparent=>new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,
   side:T.DoubleSide,uniforms:{seconds:clock},transparent,depthWrite:!transparent,forceSinglePass:true});
 const solid=mat(false),glazing=mat(true);
 function add(name,x,z,h,medium=177,near=65,shader){
    const levels=[h.f.length,h.f.length+h.layers[1].length,h.f.length+h.layers[1].length+h.layers[2].length];
    h.f=h.f.concat(h.layers[1],h.layers[2]);
    const g=h.bake();
    // Only the existing park branch atlas needs UVs.
    if(!shader)g.deleteAttribute('uv');
    g.boundingSphere.radius+=.47;
    const mesh=new T.Mesh(g,shader?shader(group,clock):solid);
    mesh.name='North bank · '+name;mesh.position.set(x,0,z);
    mesh.userData.levels=levels.map(n=>n/3);
    group.add(mesh);
    let pane;
    if(h.wet.length){
       const f=new T.BufferGeometry();
       for(const [k,v]of Object.entries(g.attributes))f.setAttribute(k,v);
       f.setIndex(h.wet);
       // Vertex normals belong only to the active index set. The panes have
       // separate vertices, so fill their normals without touching the brass.
       const pos=f.attributes.position,norm=g.attributes.normal;
       const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
       for(let i=0;i<h.wet.length;i+=3){
          const l=h.wet[i],u=h.wet[i+1],v=h.wet[i+2];
          a.fromBufferAttribute(pos,l);b.fromBufferAttribute(pos,u);c.fromBufferAttribute(pos,v);
          b.sub(a).cross(c.sub(a)).normalize();
          for(let j=i;j<i+3;j++)norm.setXYZ(h.wet[j],b.x,b.y,b.z)
       }
       f.boundingBox=g.boundingBox.clone();f.boundingSphere=g.boundingSphere.clone();
       pane=new T.Mesh(f,glazing);pane.name=mesh.name+' glazing';pane.position.copy(mesh.position);
       pane.renderOrder=2;group.add(pane);
    }
    parts.push({g,mesh,pane,levels,medium,near})
 }
 function update(t,camera){
    clock.value=t;
    const p=camera?.position;
    const scale=Math.min(1.32,Math.max(.068,Math.tan((camera?.fov||57)*PI/360)/.543));
    for(const {g,mesh,pane,levels,medium,near} of parts){
       const b=g.boundingBox,u=mesh.position;
       const axis=(q,a,c)=>q<a?a-q:q>c?q-c:0;
       const d=p?Math.hypot(axis(p.x-u.x,b.min.x,b.max.x),axis(p.y,b.min.y,b.max.y),
                            axis(p.z-u.z,b.min.z,b.max.z))*scale:0;
       const level=d>medium?0:d>near?1:2;
       g.setDrawRange(0,levels[level]);mesh.visible=levels[level]>0;
       if(pane)pane.visible=level>0;
    }
 }
 return {add,update}
}
