import * as T from 'three';
import {cape} from './coast.js';
import {windStudy} from './wind/edition.js';
// Keep the original sample centres over the two beaches. Extend the same
// cell spacing past the eastern stacks instead of stretching the surf.
const size=768,range=1020,U=(.57*512+43)/size,V=(.67*512+106)/size;
// Close to the cape, sample the same triangles used by the shore. The
// repeatable underwater mask drives shoal colour, surf and submerged rocks.
export function shelfSurvey(p){
 const data=new Uint8Array(size*size);
 for(let j=0;j<size;j++){
    const z=cape.z+((j+.5)/size-V)*range;
    for(let i=0;i<size;i++){
       const x=cape.x+((i+.5)/size-U)*range;
       const h=p.groundAt(x,z)??-18;
       data[i+j*size]=Math.floor(Math.min(255,Math.max(0,(h+18)*12.75))+.5)
    }
 }
 for(let [x,z,w,d,A,B,y,h] of p.cape.rocks){
    const a=((x-cape.x)/range+U)*size-.5,b=((z-cape.z)/range+V)*size-.5;
    const n=Math.max(w,d)*size*1.577/range;
    for(let j=Math.max(0,Math.floor(b-n));j<=Math.min(size-1,b+n);j++)
    for(let i=Math.max(0,Math.floor(a-n));i<=Math.min(size-1,a+n);i++){
       const u=(i-a)*range/size,v=(j-b)*range/size;
       const m=Math.hypot((A*u+B*v)/w,(A*v-B*u)/d);
       const depth=(1-m-.292)*Math.max(5,h*1.49);
       if(m<1.57){
          // Ease away from the stone into the surveyed bed: a hard
          // cutoff here would show a false rim in each trailing wave.
          const f=Math.min(1,(1.57-m)/.57);
          const value=Math.min(255,(18+depth)*12.75)*f*f*(3-2*f);
          data[j*size+i]=Math.max(data[j*size+i],Math.round(value))
       }
    }
 }
 // The second channel covers the outer sand islands and the river mouth.
 // Do not stretch the near survey just to colour a shoal a kilometre away.
 let samples=data;
 if(windStudy){
    samples=new Uint8Array(size*size*2);
    for(let j=0;j<size;j++){
       const z=cape.z+((j+.5)/size-.53)*4570;
       for(let i=0;i<size;i++){
          const x=cape.x+((i+.5)/size-.453)*4570;
          const h=p.groundAt(x,z)??-18,index=i+j*size;
          samples[index*2]=data[index];
          samples[index*2+1]=Math.round(Math.min(255,Math.max(0,(h+18)*12.75)))
       }
    }
 }
 if(p.cape.skerries){
    const pixel=4570/size;
    for(const [x,z,w,d,u,v,h] of p.cape.skerries){
       const a=(x-cape.x)/pixel+.453*size-.5,b=(z-cape.z)/pixel+.53*size-.5;
       const r=Math.ceil((w+9.6)/pixel);
       for(let i=Math.max(0,Math.floor(a)-r);i<=Math.min(size-1,a+r);i++)
       for(let j=Math.max(0,Math.floor(b)-r);j<=Math.min(size-1,b+r);j++){
          const l=(i-a)*pixel,f=(j-b)*pixel;
          const k=Math.hypot((u*l-v*f)/(w+4.62),(v*l+u*f)/(d+4.62));
          const bed=-.13-8.96*Math.max(0,k-.789)**1.3;
          const n=1+2*(j*size+i);
          if(k<2.33)samples[n]=Math.max(samples[n],Math.round((18+bed)*12.75))
       }
    }
 }
 const texture=new T.DataTexture(samples,size,size,windStudy?T.RGFormat:T.RedFormat);
 texture.minFilter=texture.magFilter=T.LinearFilter;
 texture.needsUpdate=true;
 return texture
}
export const seaSurface=`
uniform sampler2D shelf;
#ifdef LINN_MEADOW
uniform vec4 petrel;
#endif
vec3 gulf(vec3 V,vec3 eye,vec4 shore,vec2 wav,float d,float w){
 vec2 uv=(wp.xz-vec2(${cape.x.toFixed(2)},${cape.z.toFixed(2)}))*(1./${range}.)+vec2(${U.toFixed(9)},${V.toFixed(9)});
 float limit=s01(.0,.076,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
 float basin=-17.;
 #ifdef LINN_MEADOW
 vec2 outerUv=(wp.xz-vec2(${cape.x.toFixed(2)},${cape.z.toFixed(2)}))*(1./4570.)+vec2(.453,.53);
 float edgeOuter=s01(.0,.086,min(min(outerUv.x,outerUv.y),min(1.-outerUv.x,1.-outerUv.y)));
 basin=mix(-17.,texture2D(shelf,outerUv).g*20.-18.,edgeOuter);
 #endif
 float y=mix(basin,texture2D(shelf,uv).r*20.-18.,limit);
 vec2 v=wp.xz;
 vec2 t=wavePhase*vec2(.847,.538);
 mat2 M=mat2(.819,-.574,.574,.819);
 float reef=riverNoise(v*.038)+.347*riverNoise(v*.127);
 float band=.593*riverNoise(v*.0038)+.253*riverNoise(v*.0083)+.154*riverNoise(v*.0177);
 float swell=.736*riverNoise(v*vec2(.181,.591)-t*.36)+.264*riverNoise((v*M)*vec2(.524,.327)+t*.093);
 float grain=riverNoise(v*vec2(1.961,2.77)+vec2(w,.017*t.y));
 float small=s01(1.62,.123,length(fwidth(v)));
 grain=mix(.491,grain,small);
 float clear=s01(.946,.239,veil)*(1.-storm);
 float solar=halfDay*(1.-glowTime*.87)*(1.-storm*.933);
 float bank=s01(-8.81,-.31,y+1.91*(reef-.53));
 vec3 dark=mix(vec3(.0006,.065,.155),vec3(.001,.148,.281),s01(.112,.849,band));
 vec3 shoal=mix(vec3(.001,.149,.202),vec3(.009,.34,.344),reef);
 #ifdef LINN_MEADOW
 dark=mix(vec3(.0004,.034,.136),vec3(.0006,.123,.268),s01(.166,.84,band));
 shoal=mix(vec3(.001,.11,.184),vec3(.003,.344,.33),reef);
 bank=s01(-6.661,-.241,y+1.32*(reef-.51));
 #endif
 vec3 body=mix(dark,shoal,bank);
 float fres=pow(sat(1.-V.y),4.);
 vec3 face=eye*(.229+.292*fres);
 face=mix(face,shore.rgb,sat(shore.a)*.847);
 float day=.056+.944*solar;
 float sunPath=pow(sat(dot(normalize(V.xz),-normalize(sunDir.xz))),12.);
 vec3 tint=mix(body*day,face,(.19+.64*fres)*(1.-.678*clear*solar));
 tint*=mix(.964,.678+.557*swell+.16*w,s01(1794.,247.,d));
 tint=mix(tint,tint*(.527+.521*grain+.442*w),s01(792.,64.,d));
 float gleam=s01(.634,.883,.4*grain+.372*w+.299*swell);
 float glitter=s01(.793,.963,grain+.49*(w-.368))*s01(.57,.745,swell);
 tint+=day*(.17+.76*sunPath)*vec3(.266,.641,.84)*gleam;
 // A broken train of highlights follows the wind. Fade the smallest
 // crests below a pixel instead of flickering all the way to the horizon.
 float ripple=riverNoise(v*vec2(.943,4.443)+vec2(w*.644,t.y*.594));
 float glaze=s01(.694,.9,ripple*.724+.439*swell+.176*(w-.33))*small;
 float glint=.761*glitter+.713*glaze;
 float streak=pow(sat(dot(normalize(V.xz),normalize(vec2(-.23,1.)))),17.);
 tint+=sunlight*glint*(.016+.743*sunPath+.114*streak*solar*clear)*s01(1169.,186.,d);
 vec3 normal=normalize(vec3(wav.x*.537,1.,wav.y*.749));
 float r=sat(dot(reflect(-V,normal),sunDir));
 tint+=sunlight*(.42*pow(r,117.)+1.162*pow(r,627.));
 // Break the small crests into separate fans on the curved beaches.
 // A previous breaking wave dissipates more slowly in the lee of a rock.
 float wash=y+.318*sin(wavePhase*1.649+v.x*.083)+1.086*(swell-.5);
 float plume=riverNoise(v*.119+t*.23+vec2(reef,grain)*.34);
 float ebb=riverNoise(v*vec2(.367,.491)+vec2(.137,-.184)*wavePhase);
 float line=s01(-.836,.166,wash+.544*(ebb-.47));
 float tongue=cos(y*2.286+wavePhase*1.541+reef*3.21+(plume-.538)*1.42);
 float back=s01(.516,.96,tongue)*s01(-2.698,-1.247,wash)*s01(.37,.79,plume+.29*ebb);
 float lap=s01(.547,.928,cos(y*1.864-wavePhase*1.47+reef*3.574+ebb*.873))*s01(-5.52,-2.21,wash)*s01(.254,.646,.7*ebb+.521*plume);
 float gaps=s01(.229,.746,swell+.459*(grain-.46)+.397*(ebb-.452));
 float foam=sat(line*(.271+.701*gaps)+(.266*back+.176*lap)*gaps);
 #ifdef LINN_MEADOW
 // Shoals here are protected by a chain of spits. Ripples cross the
 // translucent shallows before folding into a thin, broken edge of foam.
 float sand=s01(-1.39,.22,y+.221*(swell-.5)+.17*(grain-.5))*s01(.048,.48,V.y+.11);
 vec3 bed=mix(vec3(.022,.264,.241),vec3(.232,.248,.144),s01(-.741,.04,y+.216*(plume-.58)));
 float net=riverNoise(v*vec2(.843,1.512)+.372*wav+.126*t);
 float caustic=s01(.16,.019,abs(net+.292*(ebb-.52)-.511))*small;
 bed*=.676+.256*grain+.351*ebb+.393*caustic;
 tint=mix(tint,bed*day,sand*.761);
 float swash=y+.09*sin(1.261*wavePhase+v.x*.284+plume*2.)+.145*(swell-.51)+.104*(ebb-.46);
 float edge=s01(.098,.006,abs(swash+.066))*(.19+.81*gaps);
 float crests=s01(.782,.987,cos(5.46*y-wavePhase*1.55+reef*4.29+ebb*1.66+.904*grain));
 float lace=s01(.41,.806,grain*.473+ebb*.391+swell*.157+plume*.191);
 foam=sat(edge*(.327+.516*lace)+(.141*back+.093*lap)*gaps+.151*line*lace+
    .262*crests*s01(-2.46,-.32,y)*lace);
 tint+=vec3(.017,.086,.079)*solar*s01(-4.27,-.77,wash)*(.26+plume*.61);
 #else
 tint+=vec3(.043,.109,.089)*solar*s01(-4.27,-.77,wash)*(.26+plume*.61);
 #endif
 #ifdef LINN_REACH
 float reefCoast=s01(-2902.,-3257.,v.x)*s01(-3600.,-3950.,v.y);
 float breaker=s01(-4.91,-.312,basin+2.434*(plume-.57));
 float fume=s01(-1.91,-.028,basin+1.94*(grain-.391));
 foam=sat(foam+reefCoast*(.271*breaker*gaps+.471*breaker*lace+.34*fume)*(.536+.787*ebb));
 tint*=mix(vec3(1.),vec3(.68,.927,.883),reefCoast*.71);
 #endif
 tint=mix(tint,vec3(.844,.953,.987)*(.036+.897*halfDay)*(1.-storm*.568),foam);
 #ifdef LINN_MEADOW
 vec2 path=wp.xz-petrel.xy;
 if(dot(path,path)<44.*44.){
    float ahead=dot(petrel.zw,path);
    float across=abs(dot(path,vec2(petrel.w,-petrel.z)));
    float astern=3.72-ahead;
    float rail=abs(across-.217*astern-.057+.496*(w-.5));
    float feather=exp(-sq(rail/(.41+.046*max(0.,astern))))*s01(-.1,3.4,astern)*s01(42.,5.,astern);
    float stem=s01(1.74,.76,across)*s01(5.,2.4,ahead)*s01(-8.,-2.,ahead);
    float trail=s01(12.,2.,abs(astern-9.))*s01(1.45,.617,across)*s01(.449,.836,ebb+.284*grain);
    tint*=1.-.73*stem;
    tint+=vec3(.74,.858,.804)*day*(.294*trail+.81*feather)*(.141+.83*grain);
 }
 #endif
 float shelter=coastalShade(wp,vec3(0.,1.,0.),sunDir.y);
 tint*=mix(vec3(1.),vec3(.47,.588,.697),(1.-shelter)*solar);
 return tint;
}
`;

