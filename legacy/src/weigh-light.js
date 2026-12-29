// The floor is dry inside the hall. Compute reflections of its three
// pendant rows from their actual heights, including the oblique view from
// a doorway. No reflection photographs or screen-space history.
import {scales,ceiling} from './weigh-plan.js';
const {pitch,mid,rack,roofLamp,wallLamp}=ceiling;
const n=v=>v.toFixed(6);
export const measureLight=`
const vec3 counterCentre=vec3(${n(scales.x)},${n(scales.floor)},${n(mid)});
const float spacingW=${n(pitch)};
float centreW(float x){return x-spacingW*clamp(floor(x/spacingW+.5),-6.,6.);}
vec3 surfaceW(vec3 q,vec3 r,vec3 fill,float f,float d){
  float tile=spacingW/6.;
  vec2 g=abs(fract((q.xz+vec2(tile*.5,0.))/tile)-.5);
  float a=max(g.x,g.y);
  float far=smoothstep(7.,38.,d);
  float wave=noise(q.xz*2.169+2.731*noise(q.xz*.657));
  float grit=mix(noise(q.xz*155.),.52,far);
  float edge=(1.-far)*(1.-smoothstep(.484,.499,a));
  float stud=(1.-smoothstep(.042,.066,1.-g.x-g.y))*(1.-far);
  float wear=wave*.098+grit*.259;
  vec3 stone=mix(vec3(.153,.155,.186),vec3(.169,.234,.247),smoothstep(.39,.67,wave));
  stone=mix(stone,vec3(.076,.091,.129),smoothstep(6.52,6.62,abs(q.z)));
  stone=stone*(.687+wear)+vec3(.172,.089,.033)*stud;
  float lampX=centreW(q.x);
  vec2 lamp=vec2(lampX,min(abs(q.z),abs(abs(q.z)-${n(rack)})));
  vec3 c=stone*(vec3(.337,.273,.32)+vec3(.567,.327,.136)/(1.+.267*dot(lamp,lamp)));
  c+=fill*(.141+stone*.74);
  vec2 v=r.xz*(1./max(.047,r.y));
  vec2 buzz=vec2(grit-.5,wave-.5)*(.057+.134*f);
  vec2 u=q.xz+v*${n(roofLamp)}+buzz;
  vec2 b=vec2(centreW(u.x)*.83,u.y);
  vec2 t=q.xz+v*${n(wallLamp)}+buzz;
  vec2 l=vec2(centreW(t.x),abs(t.y)-${n(rack)});
  float visible=1.-smoothstep(7.,13.,abs(u.y));
  float shade=exp(-.6*dot(b,b));
  float glow=exp(-1.043*dot(l,l));
  float drum=1.-smoothstep(.253,.822,length(b));
  vec3 reflected=vec3(.9,.586,.28)*(.074*shade+.258*drum)
                +vec3(.381,.631,.632)*(.089*glow+.142*glow*glow);
  c+=reflected*(.34+1.34*f*f)*visible*(.78+.4*wear);
  c*=.367+.633*max(edge,far);
  c*=.37+.63*smoothstep(0.,1.13,9.806-abs(q.z));
  return c;
}
vec3 focusW(vec3 q,vec3 N,vec3 V,vec3 col,vec3 base,float m){
   float side=step(${n(.5*rack)},abs(q.z)),x=centreW(q.x);
   vec3 bulb=vec3(-x,mix(${n(roofLamp)},${n(wallLamp)},side)-q.y,side*sign(q.z)*${n(rack)}-q.z);
   float fall=1./(1.+.135*dot(bulb,bulb));
   vec3 l=normalize(bulb);
   vec3 halfV=normalize(V+l);
   vec3 tone=mix(vec3(1.,.631,.329),vec3(.692,.82,.93),side*.663);
   float spec=pow(max(dot(halfV,N),.0),m==2.?46.:17.);
   return base*vec3(.867,.812,.658)+tone*fall*(col*(.443+1.43*max(0.,dot(l,N)))+spec*(m==2.?.549:.085));
}
`;
