import * as T from 'three';
import {Mill} from './nursery-base.js';
import {noise} from './sky.js';
import {layout,makePrint} from './auric-print.js';
export {lamp,lerp,nudge,S,PI,tau} from './nursery-base.js';
export const iron=0x1d2334,ink=0x101522,night=0x0c101e,slate=0x354056,
 alloy=0x647083,silver=0x9eb0bd,bronze=0x955f43,copper=0xb8794a,brass=0xd29a58,
 sandstone=0x9b806c,stone=0x554956,cream=0xdfc799,enamel=0x356160,
 teak=0x7c4730,moss=0x44724e,sage=0x66aa86,maroon=0x632f45,indigo=0x233352,
 orange=0xff8843,peach=0xffac68,gold=0xffce78,pearl=0xffe8bd,sky=0x7cdfff,
 mint=0x65e8cd,ice=0xbce6ff,rose=0xff678a,lavender=0xb294ff;
export const metal=2,timber=3,concrete=4,cloth=5,tile=6,print=7,glazing=8,leaf=9,
 lampGlass=10,glass=11,water=12,light=13,grate=14,shaft=15,ticker=16,facade=17,planet=18;
const {sin,cos,max,min,floor,ceil}=Math;
// Buildings and furniture use the same vertex format. Keeping UV in metres
// lets a fascia continue around a corner without stretching its grain.
export class Part extends Mill{
 plane(a,b,c,d,col,k=metal,uv=null){
   const n=this.v.length/3;
   for(const [j,p]of [a,b,c,d].entries())this.point(p,col,k,...(uv?.[j]||[0,0]));
   this.f.push(n,n+1,n+2,n,n+2,n+3)
 }
 trim(a,b,w,col,k=metal){
   this.beam(a,b,w,w,col,k)
 }
 strip(a,b,y,h,d,col,k=metal){
   const [x,z]=a,[X,Z]=b;
   this.profile((x+X)*.5,y,(z+Z)*.5,Math.hypot(x-X,z-Z),h,d,col,k,Math.atan2(z-Z,X-x))
 }
 led(x,y,z,w,h,d,col=pearl,power=1){
   const c=new T.Color(col).multiplyScalar(power);
   this.box(x,y,z,w,h,d,c.toArray(),light)
 }
 labelRect(id,x,y,z,w,h,power=1,yaw=0){
   const [a,b,d,e]=layout(id);
   const i=this.v.length/3;
   for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){
     this.point([x+(u-.5)*w*cos(yaw),y+(v-.5)*h,z-(u-.5)*w*sin(yaw)],
       [power,power,power],print,(a+2+u*(d-4))/2048,1-(b+2+(1-v)*(e-4))/2048)
   }
   this.f.push(i,i+1,i+2,i,i+2,i+3)
 }
 // A bevelled floor slab with a flat top and an independently coloured soffit.
 podium(loop,y,H,face,cap=face,k=metal,underside=ink){
   const points=h=>loop.map(([x,z])=>[x,h,z]);
   const a=points(y),b=points(y+H);
   for(let j=0;j<a.length;j++){
     const i=(j+1)%a.length;
     this.q(a[j],a[i],b[i],b[j],face,k);
   }
   for(let j=2;j<a.length;j++){
     this.tri(a[0],a[j-1],a[j],underside,k);
     this.tri(b[0],b[j],b[j-1],cap,k);
   }
 }
 // Reusable local axes, east-west first and then out from the storefront.
 place(x,y,z,angle,draw){
   const i=this.v.length,s=sin(angle),c=cos(angle);
   draw(this);
   for(let j=i;j<this.v.length;j+=3){
     const u=this.v[j],v=this.v[j+2];
     this.v[j]=x+u*c+v*s;this.v[j+1]+=y;this.v[j+2]=z-u*s+v*c
   }
 }
}
export function footprint(x,z,w,d,r=.873){
 const a=w*.5,b=d*.5,m=min(r,a*.83,b*.83);
 return [[-a+m,b],[a-m,b],[a,b-m],[a,-b+m],[a-m,-b],[-a+m,-b],[-a,-b+m],[-a,b-m]].map(([u,v])=>[x+u,z+v])
}
// A light volume with one sample per metre and RGB in linear space.
// Small pools from multiple windows and lamps can overlap without adding
// a lighting loop, an image of a building, or a fullscreen pass.
function radiance(){
 const W=224,H=36,D=146;
 const data=new Uint8Array(W*H*D*4),c=new T.Color();
 const texture=new T.Data3DTexture(data,W,H,D);
 texture.minFilter=texture.magFilter=T.LinearFilter;
 texture.format=T.RGBAFormat;texture.type=T.UnsignedByteType;
 texture.needsUpdate=true;
 function bulb(x,y,z,col,str,rX,rY=rX,rZ=rX){
   const u=x+247.5,v=y-.5,w=z+536.5;
   c.set(col).multiplyScalar(str*48);
   const f=1/(rX*rX),g=1/(rY*rY),h=1/(rZ*rZ);
   for(let k=max(0,floor(w-rZ));k<=min(D-1,ceil(w+rZ));k++){
     const depth=(k-w)**2*h;
     for(let j=max(0,floor(v-rY));j<=min(H-1,ceil(v+rY));j++){
       const d=depth+(j-v)**2*g;if(d>=1)continue;
       let idx=(k*H+j)*W;
       for(let i=max(0,floor(u-rX));i<=min(W-1,ceil(u+rX));i++){
         const d2=d+(i-u)**2*f;if(d2>=1)continue;
         const e=(1-d2)**2/(1+4.73*d2),a=4*(idx+i);
         data[a]=min(255,data[a]+c.r*e+.5);
         data[a+1]=min(255,data[a+1]+c.g*e+.5);
         data[a+2]=min(255,data[a+2]+c.b*e+.5);
       }
     }
   }
 }
 return {texture,bulb}
}
export const tap=`
 uniform highp sampler3D probes;
 vec3 radiance(vec3 p){
   vec3 q=(p+vec3(248.,0.,537.))/vec3(224.,36.,146.);
   float fade=1.-smoothstep(.86,1.,q.y);
   return texture(probes,clamp(q,.003,.996)).rgb*5.3125*fade;
 }
`;
const vertex=`
 attribute vec4 tintSlot;
 varying vec4 tint;
 varying vec2 st;
 varying vec3 norm,wp,local;
 void main(){
   st=uv;tint=tintSlot;
   local=position;
   vec4 P=modelMatrix*vec4(position,1.);
   wp=P.xyz;
   norm=mat3(modelMatrix)*normal;
   gl_Position=projectionMatrix*viewMatrix*P;
 }`;
const fragment=noise+tap+`
 uniform float seconds;
 uniform vec4 crossing;
 uniform sampler2D type;
 varying vec4 tint;
 varying vec2 st;
 varying vec3 norm,wp,local;
 float stroke(float q,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(q));}
 float hash(vec2 u){
   vec3 p=fract(u.xyx*vec3(.109,.178,.137));
   p+=dot(p,p.yzx+34.574);
   return fract((p.x+p.y)*p.z);
 }
 vec3 distantCity(vec3 n,vec3 eye,vec3 ray){
   float facing=clamp(dot(n,eye),.01,1.);
   float sheen=pow(1.-facing,3.);
   vec3 u=vec3(n.z,.0,-n.x);
   vec3 v=wp+ray*19.64/max(.17,facing);
   float a=dot(u,v);
   float blade=exp(-1.467*abs(mod(a,8.34)-3.7));
   float pulses=exp(-2.3*abs(mod(v.y,7.82)-3.1));
   vec3 stripe=mix(vec3(.071,.2,.336),vec3(.354,.153,.047),smoothstep(.18,.81,sin(a*.117)));
   vec3 skyline=mix(vec3(.012,.012,.026),vec3(.117,.169,.226),smoothstep(-.79,.72,ray.y));
   skyline+=stripe*(blade*.57+pulses*.283)*(.36+.51*sheen);
   return skyline;
 }
 void main(){
   vec3 c=tint.rgb;
   float k=tint.a;
   vec3 delta=cameraPosition-wp;
   float d=length(delta);
   vec3 eye=delta/max(.0001,d);
   vec3 n=normalize(norm+vec3(.000003));
   if(dot(n,eye)<.0)n=-n;
   float fres=pow(max(.0,1.-dot(n,eye)),3.);
   vec3 ray=reflect(-eye,n);
   vec3 bounce=radiance(wp+.184*n);
   // The two upper lanterns sit above the street radiance volume.
   if(wp.y>14.5&&wp.z< -528.8&&wp.x< -98.){
      vec3 q=(wp-vec3(-134.36,36.18,-543.46))*vec3(.143,.17,.127);
      vec3 b=(wp-vec3(-110.36,21.83,-534.05))*vec3(.099,.253,.194);
      bounce+=vec3(2.5,1.31,.462)*pow(max(0.,1.-dot(q,q)),1.57);
      bounce+=vec3(2.39,1.173,.482)*pow(max(0.,1.-dot(b,b)),1.22);
   }
   vec3 dist=abs(wp-vec3(crossing.x,14.572,-518.64));
   float profile=(1.-smoothstep(7.8,10.8,dist.x));
   float interior=profile*(1.-smoothstep(1.78,3.78,dist.z))*(1.-smoothstep(1.37,4.316,dist.y));
   bounce+=interior*vec3(1.381,1.138,.916);
   vec3 p=wp;
   vec2 uv=abs(n.y)>.63?p.xz:abs(n.x)>.7?p.zy:p.xy;
   vec2 f=max(vec2(.001),fwidth(uv))*.59;
   float age=seconds;
   vec3 shine=distantCity(n,eye,ray);
   float sun=max(.0,dot(n,vec3(-.48,.71,.461)));
   float bevel=pow(max(.0,dot(ray,vec3(-.548,.742,.38))),11.);
   float grit=noise(uv*61.);
   float alpha=1.;
   if(k>17.5){
     // A glazed relief with pin lights below the enamel. Spherical
     // coordinates follow the brass globe as the pendulum turns.
     vec3 pole=normalize((local-vec3(.0,.0,.694))/vec3(2.843,2.843,1.45));
     vec2 starmap=vec2(atan(pole.x,pole.z),asin(clamp(pole.y,-1.,1.)));
     starmap.x+=.0124*age;
     vec2 ul=starmap*vec2(4.,4.081);
     float sea=fb(ul+vec2(14.721,2.738));
     float cloud=fb((ul+vec2(0.,sea*.881))*vec2(1.3,5.8));
     float elev=smoothstep(.426,.614,sea);
     float dusk=smoothstep(.178,.714,dot(pole,vec3(-.573,.758,.279)));
     vec3 topaz=vec3(.164,.392,.507)*dusk;
     vec3 deep=mix(vec3(.0021,.006,.019),vec3(.029,.121,.151),elev);
     c=deep+topaz*(.134+.614*elev)+vec3(.243,.386,.483)*smoothstep(.52,.893,cloud)*(.36+1.64*dusk);
     // Pin pricks of light follow the bronze contours. Fade subpixel
     // points into an even band in the distance.
     float focus=1.-smoothstep(.33,1.5,length(fwidth(ul*9.1)));
     float bulbs=pow(noise(ul*23.66),6.72);
     float seam=exp(-abs(sea-.527)*37.23);
     c+=vec3(1.9,.864,.296)*seam*mix(.111,bulbs*1.74,focus)*(.96-.537*dusk);
     float curve=max(0.,1.-pole.z);
     c+=mix(vec3(.153,.282,.421),vec3(1.7,.648,.116),(1.-smoothstep(-.56,.218,pole.y)))*pow(curve,3.68);
     c+=vec3(.81,.727,.581)*pow(max(.0,dot(pole,normalize(vec3(-.396,.463,.641)))),28.91)*.38;
   }else if(k>16.5){
     // A solid second wall inside the inset frames of secondary blocks.
     // Room proportions, shutters and tenant light follow the local grid.
     vec2 q=st;
     vec2 cell=floor(q),u=fract(q);
     vec2 aa=max(vec2(.001),fwidth(q)*.53);
     float owner=hash(vec2(floor(q.x*.333),cell.y)+floor((wp.xz+vec2(500.))*.005)+tint.gb);
     float lamp=hash(cell+floor(97.*tint.rg));
     float curt=smoothstep(.314,.854,lamp);
     float lit=smoothstep(.45,.81,.648*owner+.352*lamp);
     vec3 window=mix(c,vec3(.98,.483,.194),smoothstep(.3,.82,owner));
     float bar=stroke(u.y-.814,.025,aa.y)*stroke(u.x-.51,.404,aa.x);
     float side=stroke(u.x-.49,.467,aa.x)*stroke(u.y-.493,.424,aa.y);
     float drape=step(.863-.621*curt,u.y);
     float film=.46+.14*sin(uv.y*46.)*(1.-smoothstep(.022,.087,f.y));
     c=shine*(.52+.78*fres)+lit*window*(.136+.221*u.y+.54*bar)*mix(1.,film,drape);
     c=mix(vec3(.009,.013,.019)+.167*shine,c,side);
     c+=bounce*.057;
   }else if(k>15.5){
     float a=fract(st.x*.064-.216*age);
     c*=.284+.813*exp(-13.2*abs(a-.47));
   }else if(k>14.5){
     float u=1.-smoothstep(.35,.5,abs(st.x-.5));
     c*=u*(.59+.41*sin(21.1*st.y+1.186*age));
   }else if(k>12.5&&k<13.5){
     c*=.94+.06*grit;
   }else if(k>11.5&&k<12.5){
     vec2 wave=wp.xz*vec2(2.17,5.67);
     float w=noise(wave+vec2(.127,.896)*age)+.5*noise(wave*2.326-vec2(.443,.736)*age);
     vec3 l=radiance(wp+vec3(ray.x*4.1,3.26,ray.z*(3.62+w)));
     c=c*(.19+.136*w)+(.41+fres)*shine*(.68+.371*w)+(.023+.114*w)*l;
   }else if(k>10.5&&k<11.5){
     c=shine*.641+c*(.148+.133*fres)+.231*bounce;
     alpha=.094+.294*fres;
   }else if(k>9.5&&k<10.5){
     c*=.61+.69*max(.0,n.y)+.26*max(.0,dot(n,eye));
   }else if(k>7.5&&k<8.5){
     c=c*(.216+.16*fres)+shine*(.66+fres)+.093*bounce;
   }else if(k>6.5&&k<7.5){
     c*=texture2D(type,st).rgb;
   }else{
     float spec=.23,rough=.78,grain=1.;
     vec3 base=vec3(.121,.151,.238)*(.614+.38*n.y+.644*sun);
     base+=vec3(.09,.044,.034)*smoothstep(-1.,.24,-n.y);
     if(k>13.5){
       float row=fract(uv.y*6.841);
       float gap=stroke(row-.47,.27,f.y*6.841);
       grain*=.31+.72*gap;
       spec=.441;
     }else if(k>8.5){
       base+=vec3(.111,.18,.11)*(.627+.469*abs(n.y));
       spec=.129;rough=.67;
     }else if(k>4.5){
       grain=.849+.14*grit+.06*noise(uv*17.);
       spec=.093;
       if(k>5.5){
         vec2 edge=abs(fract(uv*1.068)-vec2(.5));
         grain*=1.-.284*smoothstep(.453,.5,max(edge.x,edge.y));
       }
     }else if(k>3.5){
       grain=.783+.152*grit+.16*noise(uv*3.41);
       spec=.163;
     }else if(k>2.5){
       float vein=noise(uv*vec2(1.172,66.7)+noise(uv*vec2(.6,9.1))*.764);
       grain=.643+.344*vein+.234*grit;
       spec=.295;
     }else{
       grain=.841+.177*grit+.184*noise(uv*vec2(2.37,43.7));
       spec=.826;rough=.363;
     }
     float foot=1.-.31*exp(-max(0.,wp.y-4.611)*1.751);
     vec3 anode=(.283+sun*.324+n.y*.096)*bounce;
     c*=grain;
     c=(base+anode)*c*foot+(.063+.168*fres)*shine*spec;
     c+=spec*(.076+.288*fres)*mix(c,vec3(.3,.33,.434),rough)*(.104+.647*bevel+.26*bounce);
     c+=spec*.103*bevel*vec3(.68,.839,1.);
   }
   float haze=1.-exp(-max(.0,d-11.)*.00154);
   c=mix(c,vec3(.096,.068,.101),haze);
   gl_FragColor=vec4(c,alpha);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`;

export function production(root,map){
 const {bulb,texture}=radiance();
 const kit={seconds:{value:0},crossing:{value:new T.Vector4(-181.2,0,0,0)},probes:{value:texture},type:{value:makePrint()},randMap:{value:map}};
 const shader=transparent=>new T.ShaderMaterial({uniforms:kit,vertexShader:vertex,fragmentShader:fragment,
   side:T.DoubleSide,transparent,depthWrite:!transparent,forceSinglePass:transparent});
 const normal=shader(false),panes=shader(true);
 const meshes=[];
 const skyline=new T.Group();
 skyline.name='Auric · civic skyline';root.parent.add(skyline);
 function add(h,name,range=232,settings={}){
    if(!h.f.length)return;
    const g=h.bake();
    g.deleteAttribute('mechanism');
    const n=g.attributes.normal.array;
    const a=new Int16Array(n.length);
    for(let j=0;j<n.length;j++)a[j]=Math.round(32767*n[j]);
    g.setAttribute('normal',new T.BufferAttribute(a,3,true));
    const m=new T.Mesh(g,settings.shader||(settings.glass?panes:normal));
    m.name='Auric · '+name;
    if(settings.moves)m.userData.animated=true;
    else if(settings.glass)m.userData.solidRoof=true;
    // The massing remains the same at every point on the flight path.
    // Only fittings and interior detail transition with viewing distance.
    const fixedSky=range===Infinity;
    (fixedSky?skyline:settings.parent||root).add(m);
    if(!fixedSky&&settings.fixed!==false)meshes.push({m,range});
    return m
 }
 function render(t,camera){
   kit.seconds.value=t;
   const {position:p}=camera;
   const scale=camera.userData?.lodScale||1;
   for(const {m,range} of meshes){
     const r=m.geometry.boundingSphere;
     m.visible=Math.max(0,p.distanceTo(r.center)-r.radius)*scale<range;
   }
 }
 return {kit,add,bulb,render,root,normal,panes}
}
