import * as T from 'three';
import {lerp,clamp,ease} from './weather.js';
const {sin,cos,min,max,abs,floor,PI}=Math;
const col=a=>new T.Color(a);
const blend=(a,b,t)=>col(a).lerp(col(b),t);
const u=value=>({value});
export function air(){
 const io={seaAir:u(0),zenith:u(new T.Color()),haze:u(new T.Color()),lowAir:u(new T.Color()),sunlight:u(new T.Color()),ambient:u(new T.Color()),
    sunDir:u(new T.Vector3()),moonDir:u(new T.Vector3()),ray:u(new T.Vector3()),halfDay:u(0),glowTime:u(0),warm:u(0),even:u(0),
    lamps:u(0),wet:u(0),rain:u(0),storm:u(0),front:u(0),timeLocal:u(0),calendarDay:u(0),hue:u(0),veil:u(0),twilight:u(0),
    rainbow:u(0),doubleBow:u(0),wavePhase:u(0),wind:u(0),flashing:u(0),stormCenter:u(0),visibility:u(.00016),shower:u(0),crown:u(0),orient:u(0),airFlash:u(new T.Vector3())};
 let height=0;
 const horizon=(l,c,d)=>blend(l,c,d);
 function update(q,elapsed,flash=0){
    const {light,lamps,wet,rain,front,dark,golden,twilight,sun,day,cloud,brilliance,hue,m,t,d,storm,orientation,distant,curtain,bow,double}=q;
    const vers=day*(1-.86*dark);
    const dusk=golden*(1-dark*.857),blue=twilight*(1-dark);
    const peak=(1.-.113*day);
    const daytop=blend(0x0b4492,0x043287,hue);
    const duskTop=blend(0x6974ad,0x5468ad,brilliance);
    const midnight=blend(0x030922,0x15163f,blue);
    const top=midnight.lerp(daytop,day).lerp(duskTop,dusk*.73).lerp(col(0x35457f),blue*.804);
    const horizonDay=blend(0xb0d6f9,0x95ceff,hue);
    const coast=blend(0x1c254c,0x58609d,blue).lerp(horizonDay,day);
    const horizonWarm=blend(0xffb17a,0xff9973,brilliance);
    const azimuth=blend(0x4058a6,0xffcea3,dusk);
    const veil=clamp(.8*ease(.56,.92,cloud)+dark*.314);
    const fog=blend(0x272d54,0x858daf,blue).lerp(blend(0x6bb0ec,0x64aaff,hue),day).lerp(azimuth,dusk*.691);
    fog.lerp(blend(0x645889,0x9d7fab,dusk),blue*.758);
    coast.lerp(horizonWarm,dusk*.96);
    coast.lerp(blend(0x86534c,0xde9a7b,dusk),blue*.51);
    const fade=1-blue*(1-day)*.696;
    top.multiplyScalar(.859*fade);
    fog.lerp(col(0x46488b),blue*.57).multiplyScalar(fade);
    coast.multiplyScalar(fade);
    const ceil=blend(0x20263f,0x90a1b9,day).lerp(col(0x4e5f7e),dark);
    const grey=blend(0x303653,0xc0ced2,day).lerp(col(0x959fb2),dark);
    const dimness=(1-veil*.23);
    io.zenith.value.copy(top).lerp(ceil,veil).multiplyScalar(.968+.243*day);
    io.haze.value.copy(coast).lerp(grey,veil).multiplyScalar(1.038+.592*day);
    io.lowAir.value.copy(fog).lerp(veil>.01?grey:coast,veil*.66).multiplyScalar(1.011+.368*day);
    const duskSun=blend(0xffb675,0xff9155,brilliance);
    let beam=blend(0xfff8ee,duskSun,ease(.537,.02,sun[1]));
    const intensity=(1.-.948*veil)*ease(-.014,.168,sun[1])*(2.732+.236*dusk);
    const moon=new T.Vector3(-.52,.658,.316).normalize();
    const dir=new T.Vector3(...sun);
    const pos=lerp(.2,1.,day);
    io.sunDir.value.copy(dir);io.moonDir.value.copy(moon);
    io.ray.value.copy(sun[1]>.013?dir:moon);
    const l=sun[1]>.013?intensity:.083*(1-day);
    if(sun[1]<=.013)beam.setHex(0x8facf8);
    io.sunlight.value.copy(beam).multiplyScalar(l);
    const ambience=blend(0x7794e2,0xdaebff,day).lerp(col(0xa6adf8),blue*.53).lerp(col(0xfddaac),dusk*.346);
    const hemi=(.146+1.16*day+.189*blue)*(1-dark*.312);
    io.ambient.value.copy(ambience).multiplyScalar(hemi);
    const r=io.airFlash.value;
    r.set(.79,.867,1.1).multiplyScalar(flash);
    const visibility=.000094+.00009*cloud+.000114*blue+.000068*dusk+.000163*dark+.000578*rain;
    const v={halfDay:day,glowTime:dusk,warm:brilliance,even:m>744?1:0,lamps,wet,rain,storm:dark,front,timeLocal:t,calendarDay:d,
      hue,veil:cloud,twilight:blue,rainbow:bow,doubleBow:+double,wavePhase:elapsed,wind:q.breeze,flashing:flash,stormCenter:distant,visibility,
      shower:curtain,crown:q.summit,orient:orientation};
    for(let k in v)io[k].value=v[k];
    return {io,dir:io.ray.value,beam,ambience,intensity:l,hemi}
 }
 return {io,update}
}
import {windStudy,reachStudy} from './wind/edition.js';
export const atmosphere=`
${windStudy?'#define LINN_MEADOW 1':''}
${reachStudy?'#define LINN_REACH 1':''}
uniform vec3 zenith,haze,lowAir,sunlight,ambient,sunDir,moonDir,ray,airFlash;
uniform float seaAir,halfDay,glowTime,warm,even,twilight,hue,timeLocal,calendarDay,lamps,wet,rain,storm,front,veil;
uniform float rainbow,doubleBow,wavePhase,wind,flashing,stormCenter,visibility,shower,crown,orient;
float sat(float x){return clamp(x,0.,1.);}
float s01(float a,float b,float x){float f=sat((x-a)/(b-a));return f*f*(3.-2.*f);}
float sq(float x){return x*x;}
float h1(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
}
#ifdef LINN_REACH
// Long, broken bands of light, phase-locked across grass, trees, coast
// and the water. Fine ripples sit on wavePhase, clouds on civil time.
float skyShade(vec2 xz){
  float reach=s01(-1290.,-2390.,xz.y);
  vec2 p=xz*.00453+vec2(.014,-.0051)*(timeLocal-2174.);
  float a=sin(p.x*.483+p.y+.797*sin(p.y*.913-.63*p.x))+
          .644*sin(p.y*2.037-p.x*.917)+.39*cos(2.416*p.x+3.17*p.y+.592*cos(p.x*1.6));
  float shade=s01(.379,1.54,a+.671*veil);
  return 1.-shade*reach*halfDay*(.57+.093*veil)*(1.-storm*.817);
}
#endif
// Local cloud cover and the rain curtain share an in-scattering colour.
// Apply it to glazing and water as well as to the sky above the horizon.
vec3 rainLight() {return vec3(.08,.117,.19)*(.61+.766*halfDay);}
vec3 skyDiffuse(vec3 v) {
 float t=max(.0,v.y);
 float g=max(0.,dot(v,sunDir));
 float clear=1.-storm*.83;
 float glare=.162*pow(g,5.)+.313*pow(g,15.);
 float d=exp(-abs(t)*6.9);
 vec3 c=mix(zenith,lowAir,exp(-t*2.77));
 c=mix(c,haze,d);
 c+=vec3(1.,.87,.722)*glare*halfDay*clear;
 c+=vec3(1.,.314,.145)*sq(glowTime)*(.129+.81*g)*exp(-sq(t-.09)*23.)*(.36+.95*warm);
 float pulse=s01(-.086,.404,t)*twilight;
 c+=vec3(.012,.009,.033)*twilight*exp(-sq(t-.26)*24.);
 c=mix(c,c*vec3(.719,.798,1.113),pulse*.834);
 vec2 city=normalize(vec2(-.299,-1.));
 c+=vec3(.089,.023,.011)*twilight*pow(sat(dot(v.xz,city)),17.)*exp(-sq(t/.101));
 float duskAir=twilight*(1.-halfDay)*(.42+.58*warm);
 float east=sat(.279+.86*v.x);
 c*=1.-duskAir*east*east*.673;
 c+=vec3(.064,.051,.167)*duskAir*exp(-sq((v.y-.436)/.316))*pow(max(.0,dot(v.xz,city)),7.);
 c+=vec3(.097,.052,.083)*duskAir*exp(-sq((v.y-.087)/.137))*.28;
 float airglow=pow(sat(dot(v.xz,city)),6.);
 float upper=s01(.32,.684,v.y);
 c*=mix(vec3(1.),vec3(.643,.749,.813),duskAir*.734);
 c+=duskAir*airglow*vec3(.057,.007,.0)*exp(-sq((v.y-.057)/.078));
 c*=1.-.408*upper*duskAir;
 c*=1.-.433*duskAir*s01(.22,.773,v.x);
 c+=vec3(.056,.042,.054)*duskAir*exp(-sq((v.y-.158)/.128))*sat(.614+v.x);
 float wetAir=s01(.021,.948,rain);
 vec3 slate=rainLight()*(1.08-.51*s01(.0,.73,t));
 return mix(c,slate,wetAir*.874);
}
#ifdef LINN_MEADOW
vec3 clearMarineSky(vec3 sky,vec3 v){
 float clarity=seaAir*halfDay*(1.-glowTime)*(1.-s01(.431,.815,veil))*(1.-storm);
 vec3 zen=mix(vec3(.059,.643,1.24),vec3(.001,.025,.729),1.-exp(-max(0.,v.y)*6.89));
 zen+=vec3(.192,.413,.532)*exp(-abs(v.y)*32.);
 float openAir=.935*clarity+.432*(1.-seaAir)*halfDay*(1.-glowTime)*(1.-s01(.41,.773,veil))*(1.-storm);
 return mix(sky,zen,openAir*(1.-smoothstep(.733,.987,dot(v,sunDir))));
}
#endif
vec3 aerial(vec3 c,vec3 v,float distanceM,float alt) {
 float h=exp(-max(0.,alt-12.)*.000998);
 float marine=seaAir*(1.-s01(.02,.738,rain))*(1.-storm*.73);
 #ifdef LINN_MEADOW
 h*=1.-.194*halfDay*s01(.594,.26,veil)*(1.-storm);
 #endif
 float extinction=1.-exp(-distanceM*visibility*h*(1.-.616*marine));
 vec3 farLight=skyDiffuse(v);
 #ifdef LINN_MEADOW
 float farEnd=s01(7980.,16380.,distanceM);
 float reach=halfDay*(1.-rain)*s01(.701,.283,veil);
 farLight=mix(farLight,clearMarineSky(farLight,v),.431+.569*farEnd);
 extinction*=1.-.282*reach*s01(1416.,5796.,distanceM)*(1.-farEnd);
 #endif
 float k=smoothstep(1650.+marine*4677.,13000.+marine*4121.,distanceM);
 float illum=.518+.412*halfDay+.258*k;
 vec3 airColor=mix(farLight*min(1.,illum),rainLight()*(1.02-.40*max(.0,v.y)),.87*s01(.03,.82,rain))+airFlash;
 vec3 scattered=mix(c,airColor,sat(extinction+(1.-extinction)*k*.62));
 #ifdef LINN_MEADOW
 scattered=mix(scattered,farLight+airFlash,farEnd*reach);
 #endif
 return scattered;
}
`;

