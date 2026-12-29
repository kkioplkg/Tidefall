import * as T from 'three';
import {sunUniforms} from './solar.js';
import {ephemeris} from './marea.js';
export function random(seed=4242) {
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
}
export function grainTex(){
 const d=new Uint8Array(256*256*4),r=random();
 for(let i=0;i<d.length;i++)d[i]=r()*256;
 let t=new T.DataTexture(d,256,256);t.magFilter=t.minFilter=T.LinearFilter;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;
 return t;
}
export const noise=`
uniform sampler2D randMap;
float noise(vec2 p) {
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return texture2D(randMap,(i+f+.5)/256.).x;
}
float fb(vec2 p) {
 mat2 m=mat2(1.75,1.11,-1.11,1.75);
 float a=noise(p)*.51;p=m*p+42.;a+=noise(p)*.26;p=m*p+42.;a+=noise(p)*.13;p=m*p+42.;
 return a+noise(p)*.07+noise(m*p)*.03;
}
`
export const orosBands=`
   // Adjacent belts on the spherical surface have distinct angular speeds.
   theta+=skyAge*(.00947+.00129*sin(lat*19.72));
   theta+=.0095*(sin(skyAge*.227+lat*36.12)-sin(lat*36.12));
   float wrap=fb(vec2(theta*2.05,lat*19.1)+16.4);
   float vortices=fb(vec2(theta*8.9,lat*112.)+wrap*3.);
   float mist=fb(vec2(theta*17.,lat*423.)+wrap*.82+vortices*3.9);
   float cirrus=fb(vec2(theta*48.,lat*765.)+mist*2.7+vortices*2.23);
   float bands=.31*wrap+.38*vortices+.21*mist+.1*cirrus;
`;
export function atmosphere(scene,randMap,clock){
 const orbit=scene.userData.orbit=ephemeris();
 let g=new T.SphereGeometry(2200,48,24), m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,
  uniforms:{randMap:{value:randMap},t:clock,...orbit.uniforms,...scene.userData.solar.uniforms},
  vertexShader:`
 varying vec3 skyDir;
 void main(){skyDir=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.999999;}
 `,fragmentShader:noise+sunUniforms+`
 varying vec3 skyDir; uniform float t,skyAge;uniform vec3 planet,sibling;
 void main(){
 vec3 v=normalize(skyDir);
 float y=v.y, hz=max(0.,y);
 float morning=lightBand.x,high=lightBand.y,late=lightBand.z,night=lightBand.w;
 float openDay=morning+high+late;
 float blue=exp(-2.74*dot(v-vec3(-.32,.467,-.82),v-vec3(-.32,.467,-.82)));
 float seaward=smoothstep(-.14,.68,v.z);
 float sunrise=exp(-3.18*dot(v-vec3(.46,.042,.88),v-vec3(.46,.042,.88)));
 // Project the two decks of vapour into world coordinates. A rising
 // viewpoint sees them part slightly, and the river mirrors the same sky.
 vec2 p=v.xz*(1.32/(max(.01,y)+.119))*(1.-cameraPosition.y*.000215)
      +cameraPosition.xz*.00027+vec2(.00092,-.00031)*t;
 float n=fb(p*1.72+8.3),cir=fb(p*vec2(3.7,5.8)+n*.93);
 float windowLight=.718+.45*n+.075*cir;
 vec3 a=mix(vec3(.008,.006,.018),vec3(.046,.062,.19),blue)*windowLight;
 a+=vec3(.018,.039,.086)*seaward*windowLight;
 a*=1.-smoothstep(.39,.93,hz)*.78;
 a*=1.-.23*smoothstep(.411,.568,hz)*(1.-seaward);
 float upslope=smoothstep(.14,.47,hz)*smoothstep(.1,.6,-v.x)*smoothstep(.04,.63,-v.z);
 a*=vec3(1.-.24*upslope,1.-.36*upslope,1.-.435*upslope);
 float haze=exp(-max(y-.003,0.)*10.8);
 vec3 coral=mix(vec3(.171,.078,.096),vec3(.389,.187,.111),blue);
 coral=mix(coral,vec3(.156,.093,.121)+vec3(.39,.137,.021)*sunrise,seaward);
 a=mix(a,coral,haze*(.68+.37*n));
 a+=vec3(.048,.022,.052)*exp(-pow(abs((y-.158)*6.),2.))*blue;
 a+=vec3(.23,.056,.021)*sunrise*exp(-9.*hz);
 // High air clears to the east of the planet. The brightest part of
 // the sky moves with the actual light direction and is mirrored below.
 vec3 sunDir=normalize(sunPosition);
 float mu=max(.0,dot(v,sunDir)),fall=sqrt(max(.0,2.-2.*mu));
 float zenith=pow(smoothstep(.0,.86,hz),.323);
 vec3 skyDawn=mix(vec3(1.022,.551,.337),vec3(.063,.198,.381),zenith);
 vec3 skyHigh=mix(vec3(.824,1.143,1.473),vec3(.025,.188,.516),zenith);
 vec3 skyDusk=mix(vec3(1.236,.356,.117),vec3(.061,.058,.212),zenith);
 vec3 afterDark=mix(vec3(.074,.051,.079),vec3(.0016,.0044,.025),zenith);
 vec3 sky=morning*skyDawn+high*skyHigh+late*skyDusk+night*afterDark;
 sky*=.94+.14*n;
 float tMorning=exp(-pow(.1+fall*2.63,2.));
 vec3 sunTint=vec3(1.,.725,.454)*morning+vec3(1.,.954,.862)*high+vec3(1.,.379,.103)*late;
 vec3 sunHalo=(.023/(.011+fall*fall)+.286*tMorning+.243*pow(mu,81.))*sunTint;
 sunHalo+=openDay*.048*pow(mu,3.)+sunTint*.072*pow(mu,6.);
 float disk=1.-smoothstep(.014-fwidth(fall),.014+fwidth(fall),fall);
 sunHalo+=sunTint*(disk*18.+.248*exp(-fall*72.))*smoothstep(-.011,.068,sunDir.y);
 vec3 cool=vec3(.048,.034,.074)*exp(-pow(abs(hz-.258)*4.9,2.)-pow(abs(v.x+.119)*2.25,2.));
 a+=cool*blue;
 a+=vec3(.157,.053,.023)*exp(-pow(abs(hz-.063)*10.,2.)-pow(abs(v.x+.241)*2.64,2.))*blue;
 a=a*(1.-openDay-night)+sky+sunHalo;
 // Fit angular radius and centre to six points on the source's horizon.
 // Intersection and lighting are in world space, independent of camera FOV.
 vec3 axis=planet;
 float z=dot(v,axis),k=.544,dh=z-k;
 float limb=max(.00019,fwidth(z)*.67);
 float above=smoothstep(.026,.212,y);
 float west=1.-smoothstep(.229,.561,v.x);
 float inscatter=above*(.063+.937*west);
 if (dh>-.052 && above>0.) {
   float surface=z-sqrt(max(.0,z*z-k*k));
   vec3 norm=normalize(surface*v-axis);
   float theta=atan(norm.x,norm.z);
   float lat=dot(norm,normalize(vec3(-.119,.983,.13)));
${orosBands}
   float glider=1.-smoothstep(.12,.64,abs(bands-.56));
   float sun=clamp(dot(norm,normalize(vec3(-.73,.43,-.69)))+.08,0.,1.);
   float edge=exp(-max(dh,0.)*54.);
   float storms=smoothstep(.326,.702,bands);
   vec3 gases=mix(vec3(.078,.049,.14),vec3(.40,.318,.576),storms);
   vec3 color=gases*(.29+.89*sun)*(.54+glider*.44);
   color+=vec3(.24,.184,.186)*(.45+sun)*edge*(.52+.49*mist);
   color*=.417+.584*west;
   color=mix(color,vec3(.119,.076,.167)+.244*color,(1.-west)*.742);
   color*=vec3(.957,.973,1.);
   color+=vec3(.28,.215,.233)*max(0.,cirrus-.41)*mist*(.24+edge)*west;
   color+=vec3(.219,.173,.214)*smoothstep(.41,.97,storms)*edge*west;
   float transmit=smoothstep(-limb,limb,dh);
   float air=smoothstep(.035,.332,y)*(.048+.952*west);
   color=mix(color,a*(.621+.097*bands)+color*(.369+1.458*edge),.898*openDay);
   color*=1.-.522*night;
   air*=1.-.11*morning-.119*high;
   a=mix(a,color,air*transmit);
   a+=vec3(.057,.044,.089)*exp(-abs(dh)*79.)*inscatter;
   a+=vec3(.239,.219,.349)*exp(-abs(dh)*472.)*inscatter*(.532+.468*west);
   a+=sunTint*(.71+.31*bands)*exp(-abs(dh)*232.)*inscatter*pow(mu,17.);
 }
 // Small moon in front of the primary, with a shaded disk, craters and a
 // thin crescent on the sunward limb.
 vec3 sat=sibling;
 vec3 off=(v-sat)*56.7;
 float r=length(off);
 if(r<1.14){
  vec3 lunar=normalize(off-sat*sqrt(max(.0,1.-r*r)));
  float albedo=.39+.97*fb(lunar.xy*8.5+4.77*lunar.z);
  float sun=max(0.,dot(lunar,normalize(sat-vec3(.75,-.03,.12))));
  vec3 moon=(vec3(.019,.014,.048)+vec3(.019,.015,.025)*albedo)*(.89+.24*r);
  moon+=vec3(.44,.385,.54)*albedo*sun*sun*1.8;
  moon+=vec3(.018,.014,.027)*smoothstep(.85,1.,r);
  moon=mix(moon,moon*(.64+.263*albedo)+a*.514+sunTint*.13*albedo*sun,openDay);
  a=mix(a,moon,(1.-smoothstep(.972,1.025,r))*smoothstep(.021,.131,y));
 }
 // A shallow band of broken clouds. Edge light is estimated from two
 // staggered samples along the sun direction, not baked into a backdrop.
 if(y>-.025&&y<.71){
    vec2 low=v.xz*(1.72/(hz+.162))*(1.-cameraPosition.y*.000579)
       +cameraPosition.xz*.0008+vec2(.0024,.00116)*t+vec2(13.47,125.321);
    vec2 wide=low*vec2(2.41,1.85)+vec2(n*.58,cir*.37);
    float fold=fb(wide);
    float edge=fb(wide+vec2(.029,.104)+vec2(.13,.014)*fold);
    float tuft=fb(wide*3.36+vec2(.74,.34)*edge+fold*.42);
    float vapor=.59*fold+.19*tuft+.22*cir;
    float band=exp(-pow(abs((hz-.208)*(mix(7.1,6.,seaward))),2.));
    float thickness=smoothstep(.31,.641,vapor+.076*band);
    float west=1.-smoothstep(-.52,.054,v.x);
    float mask=band*(.56+.41*west+.38*seaward);
    float silver=clamp((fold-edge)*2.421+.15*tuft,0.,1.);
    vec3 shade=mix(vec3(.015,.009,.026),vec3(.049,.041,.086),.91*seaward+.58*n);
    shade+=mix(vec3(.049,.032,.088),vec3(.12,.064,.044),sunrise)*smoothstep(.51,.797,tuft);
    shade+=vec3(.131,.121,.189)*silver*(.78+.49*cir);
    vec3 veil=a*mix(vec3(.488,.433,.534),vec3(.632,.65,.731),seaward)+shade*.64;
    // A warm lower deck at dusk and ice-blue cumulus at noon. Rays
    // pick out illuminated cloud edges while the underside stays cool.
    vec3 cloudBase=morning*vec3(.366,.323,.353)+high*vec3(.537,.644,.792)+late*vec3(.161,.078,.161);
    vec3 ivory=vec3(1.41,1.009,.763)*morning+vec3(1.43,1.521,1.636)*high+vec3(.904,.296,.096)*late;
    float cover=clamp(.083+(.79*tuft+.38*cir)*.67-.482*fold+silver*1.243,.0,1.);
    vec3 litCloud=mix(cloudBase,ivory,cover);
    litCloud+=sunTint*(silver*4.+.126)*pow(mu,7.)+sunHalo*(.46+.217*(1.-thickness));
    veil=veil*(1.-openDay-.447*night)+litCloud;
    float cuts=smoothstep(.19,.715,fb(p*1.39-vec2(12.847,22.329)+vec2(cir,.3*n)));
    float window=1.-.521*smoothstep(-.04,.24,v.x)*exp(-pow(abs(hz-.34)*6.19,2.));
    float fraction=.94*morning+.58*high+.897*late;
    mask=mix(mask,(mask*.533+.431*exp(-pow(abs((hz-.36)*3.6),2.)))*cuts*window,fraction>0.?openDay:0.);
    mask*=1.-openDay+fraction;
    a=mix(a,veil,clamp(thickness*mask*1.09,0.,.97));
    a+=vec3(.242,.113,.046)*(1.-.786*night)*(1.-thickness)*sunrise*exp(-pow(abs(y-.074)*13.,2.));
    a+=vec3(.052,.044,.111)*(1.-.854*night)*pow(cir,4.)*exp(-pow(abs(hz-.395)*5.,2.));
 }
 // Western rain shadow and wind-sheared edge over the first ridge.
 float rain=smoothstep(.068,.682,-v.x)*(1.-smoothstep(-.92,-.35,v.z));
 float deck=fb(v.xz*vec2(9.,4.)+vec2(.00063*t,y*28.+42.15));
 float roll=fb(v.xz*vec2(11.,7.)+vec2(5.7,y*37.-t*.0013)+deck*.57);
 float cap=.176+.048*(deck-.5)+.063*(roll-.5);
 float cloud=smoothstep(.108,.72,rain)*(1.-smoothstep(cap-.065,cap+.028,y));
 vec3 wall=vec3(.022,.014,.023)+vec3(.062,.034,.016)*exp(-25.*hz);
 wall=wall*(1.-openDay-.648*night)+.63*sky+.233*sunHalo;
 a=mix(a,wall,cloud*(.962-.483*high));
 float edgeWest=exp(-pow(abs(y-cap-.021)*29.,2.));
 a+=vec3(.072,.057,.119)*rain*edgeWest*(.257+.937*deck);
 a*=1.-.184*rain*exp(-pow(abs(y-.286)*8.,2.));
 a*=1.-.115*smoothstep(.39,.611,v.x)*smoothstep(.11,.45,hz);
 a+=vec3(.023,.012,.026)*exp(-pow(abs(hz-.435)*11.,2.)-pow(abs(v.x+.094)*5.3,2.))*blue;
 float horizonGlow=exp(-pow(abs((hz-.067)*9.),2.));
 a+=vec3(.086,.046,.021)*horizonGlow*blue*(1.-rain);
 a+=vec3(.071,.021,.013)*exp(-pow(abs(hz-.069)*9.,2.))*exp(-pow(abs(v.x-.043)*3.78,2.))*(1.-openDay-night)*smoothstep(.4,.91,-v.z);
 a+=vec3(.139,.067,.024)*exp(-18.*hz-14.*pow(abs(v.x+.23),2.))*blue;
 a*=mix(mix(.476,1.023,smoothstep(-.05,.76,blue)),1.,openDay);
 a*=1.-(.476-.43*openDay)*smoothstep(.293,.76,v.x)*(1.-smoothstep(-.36,.02,v.z));
 a=mix(a,(vec3(.096,.053,.081)*(1.-openDay)+.691*sky)*(1.-.471*night),smoothstep(.004,.154,-y));
 // A taller observer can see across several saddles of the crater.
 // Only the distant skyline fades into the moving cloud bank. Nothing
 // is put between the player and the buildings or over the planet.
 float loft=smoothstep(46.,233.,cameraPosition.y);
 if(loft>.001&&y<.216){
    vec2 capDir=normalize(v.xz+vec2(.000001));
    vec2 bank=capDir+cameraPosition.xz*.00021;
    float w=fb(bank*5.1+vec2(21.23,11.47));
    float rib=noise(bank*26.36+7.915);
    float veil=fb(vec2(bank.x*6.15+bank.y*14.2+t*.00081,y*28.7+30.9));
    float sw=smoothstep(-.5,.719,v.z);
    float margin=y+cameraPosition.y*.000241;
    vec3 dawn=mix(vec3(.104,.099,.173),vec3(.226,.123,.152),sw);
    dawn+=vec3(.126,.059,.024)*(sunrise+.44*blue)*(.317+veil);
    dawn=dawn*(1.-openDay-.662*night)+.842*sky;
    a=mix(a,dawn*(.695+.417*veil),loft*(1.-smoothstep(-.012,.181,y))*.752);
    float horizon=.036+(w-.5)*.098+.016*(rib-.5)+.006*noise(bank*157.);
    float edge=1.-smoothstep(horizon-.002,horizon+.001,margin);
    vec3 distant=mix(vec3(.078,.077,.152),vec3(.126,.062,.103),sw);
    distant+=vec3(.041,.022,.034)*(sunrise+.438*blue);
    distant=distant*(1.-openDay-.511*night)+.558*sky;
    a=mix(a,distant*(.823+.426*veil),loft*edge*.87);
    float shoulder=.026+.014*sin(12.*bank.x-6.*bank.y)+.016*noise(bank*58.)+
           .047*(noise(bank*9.24)-.5)+.009*noise(bank*212.);
    float mid=1.-smoothstep(shoulder-.002,shoulder+.001,y+cameraPosition.y*.000329);
    a=mix(a,distant*.733+vec3(.016,.008,.023)*veil,loft*mid*.88);
 }
 if(night>.01&&hz>.094&&dh<-.001&&r>1.029){
   vec2 s=vec2(atan(v.x,-v.z),asin(y))*296.;
   float star=texture2D(randMap,(floor(s)+.5)/256.).z;
   float flicker=.78+.22*sin(6.28*star*257.+.984*t);
   float radius=dot(fract(s)-.5,fract(s)-.5);
   float point=exp(-38.*radius)*flicker;
   a+=vec3(.217,.242,.391)*point*smoothstep(.982,1.,star)*night*smoothstep(.094,.55,hz);
 }
 gl_FragColor=vec4(max(a,.0001),1.);
 }
`});let o=new T.Mesh(g,m);o.frustumCulled=false;o.renderOrder=1000;scene.add(o);
}
