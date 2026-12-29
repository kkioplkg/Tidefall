// The spout, water and splash marks are derived from the same open hinge.
import {lily,fall,landing} from './lily-plan.js';
const f=x=>x.toFixed(7);
export const waterLily=`
uniform vec3 lilyGate;
vec3 inPool(vec2 q,vec3 v,float skyF,float farW){
   float radius=length(q);
   float a=atan(q.x,q.y)-${f(lily.twist)};
   // Fold to the nearest lip. The travelled arc of a ring is in metres.
   float da=(fract(a*${f(lily.n/(Math.PI*2))}+.5)-.5)*${f(Math.PI*2/lily.n)};
   float d=length(vec2(radius*sin(da),radius*cos(da)-${f(landing)}));
   float alive=lilyGate.z*(1.-smoothstep(.28,2.03,d));
   float u=noise(q*1.647+.281*time);
   float ruffle=sin(33.*d-11.32*time+.244*u);
   float swell=.781*sin(radius*21.-3.26*time+u)+.217*cos(13.*(q.x-q.y)+u*14.-time);
   float rip=.011*(swell+.91*u)+.042*ruffle*alive;
   vec3 n=normalize(vec3(rip+.039*(u-.5),1.,rip*.743+.053*(noise(.176*time+6.*q)-.5)));
   vec3 ray=reflect(-v,n);
   vec3 sky=reflected(ray);
   vec2 co=vec2(radius,.423*radius*da);
   float caustic=1.-smoothstep(.006,.098,abs(noise((q+vec2(u,swell*.031))*4.24-time*.18)-.51));
   float scale=1.-smoothstep(.53,3.58,radius);
   float copper=pow(max(0.,cos(da*8.+rip*9.)),6.);
   vec3 deep=mix(vec3(.008,.096,.103),vec3(.004,.026,.049),scale);
   vec3 surf=deep+vec3(.037,.147,.098)*(.19*(u+.32)+caustic*(.44+.44*u));
   surf+=vec3(.075,.271,.268)*line(radius+.013*swell-3.747,.064,.159);
   surf+=vec3(.029,.224,.195)*(line(ruffle-.883,.063,.217)*alive+.13*swell);
   surf+=vec3(.379,.684,.567)*line(d,.054,.193)*lilyGate.z;
   float petal=smoothstep(.79,1.21,radius)*(1.-smoothstep(2.9,3.77,radius));
   surf+=vec3(.479,.206,.055)*copper*petal*(.58+.26*swell)*lilyGate.x;
   float fresnel=.236+.862*pow(clamp(skyF,0.,1.),3.27);
   return surf*(1.12-.364*fresnel)+sky*fresnel+vec3(.092,.047,.014)*line(radius+.019*u-1.134,.028,.061);
}
vec3 fromLip(vec2 jet,vec3 seed){
   float f=jet.y;
   float age=lilyGate.y-f*${f(fall)};
   float load=lilyGate.y<0.?1.-smoothstep(0.,.191,-lilyGate.y-f*${f(fall)}):smoothstep(2.35,2.611,age);
   float v=fract(jet.x*.127+f*3.422-time*1.9);
   float water=load*(1.-smoothstep(.712,1.,f)*.36);
   if(water<.011||water<.71&&v<.64-water*.78)discard;
   float pulse=.67+.35*sin(v*6.2831853)+.33*sin(31.*f-6.7*time);
   return seed*(.48+.76*pulse)*(.55+.45*water);
}`;
