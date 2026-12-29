// Analytic reflection of the real 80F circle in its own deck. A pass
// through the plane of the dial gives the reflected ring, including foreshortening.
import {summit} from './waterfront-plan.js';
import {pivotHeight,tilt} from './aureole-plan.js';
const [x,z]=summit.clock;
export const rooftopLight=`
vec3 copperRoof(vec3 p,vec3 N,vec3 R,float f,float d){
   vec2 q=p.xz-vec2(${x},${z});
   float r=length(q);
   float theta=atan(q.y,q.x);
   float grit=noise(94.*q);
   float l=noise(q*.797+noise(q*3.28));
   vec2 large=vec2((q.x+.35)/2.064,(q.y-.52)/2.24);
   float plate=noise(floor(large)*4.751);
   vec2 pos=abs(fract(large)-.5);
   vec2 tile=vec2(.5)-pos;
   float textureFade=1.-smoothstep(9.,36.,d);
   float grout=smoothstep(.002,.006,min(tile.x,tile.y));
   float rivet=smoothstep(.008,.013,length(tile-.026));
   float arc=abs(fract(theta*3.81971863)-.5);
   float ring=smoothstep(.019,.026,min(abs(r-3.863),abs(r-5.326)));
   float inner=smoothstep(5.316,5.32,r);
   float panel=.6+.4*mix(min(ring,smoothstep(.005,.016,.5-arc)),grout,inner);
   vec3 c=mix(vec3(.026,.039,.069),vec3(.051,.067,.119),.395*l+.325*plate+.28*grit);
   c*=1.-smoothstep(.484,.5,pos.y)*.28;
   c=mix(c,mix(vec3(.082,.042,.037),vec3(.047,.049,.08),.6*l+.4*arc),1.-inner);
   c*=mix(1.,panel,textureFade);
   c+=vec3(.098,.126,.17)*(1.-rivet)*inner*textureFade;
   float pale=1.-smoothstep(.012,.032,abs(abs(q.x)-8.843));
   c+=pale*vec3(.13,.067,.042)*textureFade;
   // An uneven coat of clear finish breaks the highlights into soft streaks.
   vec3 v=normalize(R+vec3(.057*(noise(q*5.018)-.5),.026*(grit-.5),.036*(noise(q.yx*3.17)-.5)));
   vec3 b=vec3(q.x,-${pivotHeight},q.y);
   vec3 spec=reflected(v)*vec3(.044,.042,.059);
   if(abs(v.z)>.01){
      float t=-b.z/v.z;
      vec2 face=b.xy+t*v.xy;
      float e=length(face);
      if(t>0.){
         float lamp=1.-smoothstep(.04,.249,abs(e-1.495));
         float globe=1.-smoothstep(.716,1.013,e);
         spec+=vec3(.86,.458,.204)*lamp+vec3(.294,.289,.713)*globe;
         spec+=vec3(.749,.285,.082)*(1.-smoothstep(.067,.329,abs(face.y+1.943)))*(1.-smoothstep(.69,1.24,abs(face.x)));
      }
   }
   vec3 axis=vec3(${-Math.sin(tilt)},${Math.cos(tilt)},.0);
   float t=-dot(b,axis)/max(.001,dot(v,axis));
   if(t>0.)spec+=vec3(.394,.449,.782)*(1.-smoothstep(.045,.183,abs(length(b+v*t)-2.094)));
   spec+=vec3(.42,.206,.108)*(1.-smoothstep(.052,.4,abs(length(q+.29*v.xz)-2.106)));
   c+=spec*(.184+.327*f)*(.48+.35*l+.33*grit);
   c+=vec3(.31,.134,.044)*exp(-abs(r-2.167)*1.68)*(.56+.44*grit);
   float lens=min(length(q-vec2(-7.224,6.727)),length(q-vec2(5.247,6.727)));
   c+=vec3(.15,.056,.015)*exp(-abs(lens-.904)*3.12);
   c*=.37+.63*smoothstep(.243,.897,lens);
   float edge=length((p.xz-vec2(-182.9,-560.71))*vec2(.48,.341));
   c+=vec3(.214,.117,.054)*exp(-.7*edge*edge);
   return c;
}
`;
