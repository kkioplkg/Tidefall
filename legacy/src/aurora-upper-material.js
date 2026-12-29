import * as T from 'three';

// One small float record per window. Reading it in the vertex stage keeps
// each west/east wing down to three opaque batches and one batch of glass.
export const plaster=1,linen=2,bulb=3,glazing=4,ashlar=5,brass=6,oak=7,plant=8,shingle=9,lacquer=10;
const vs=`
 attribute vec3 paint;
 attribute vec2 param;
 uniform sampler2D ledger;
 uniform vec4 lightBand;
 varying vec3 pigment,loc,N,at;
 varying vec4 room;
 varying vec3 guest;
 varying float id;
 void main(){
    int no=int(param.y+.5);
    vec4 frame=texelFetch(ledger,ivec2(0,no),0);
    vec4 power=texelFetch(ledger,ivec2(1,no),0);
    vec4 values=texelFetch(ledger,ivec2(2,no),0);
    float blue=max(0.,1.-dot(lightBand,vec4(1.)));
    room=vec4(frame.w,values.z,values.w,dot(power,lightBand)+blue*values.x);
    guest=vec3(values.y,frame.y,frame.z);
    loc=position-frame.xyz;at=position;N=normal;pigment=paint;id=param.x;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`;
const fs=`
 uniform vec4 lightBand;
 uniform float sunWeight;
 uniform vec3 eye,sunPosition;
 uniform sampler2D speck;
 varying vec3 pigment,loc,N,at;
 varying vec4 room;
 varying vec3 guest;
 varying float id;
 float sq(float a){return a*a;}
 vec3 dust(vec2 u){return texture2D(speck,u/256.).rgb-.5;}
 void main(){
    vec3 n=normalize(N),v=normalize(eye-at);
    n*=dot(n,v)<0.?-1.:1.;
    int mat=int(id+.5);
    float span=room.x,h=room.y,side=room.z,light=room.w;
    float seed=guest.x;
    float d=length(eye-at);
    vec3 lamps=mix(vec3(1.,.412,.158),vec3(1.,.752,.487),seed*.9);
    if(seed<.142)lamps=vec3(.572,.746,.91);
    float solar=dot(lightBand.xyz,vec3(.491,.92,.56));
    vec3 window=vec3(.11,.172,.271)*(1.-lightBand.w*.55)+vec3(.49,.58,.72)*solar+
                 vec3(.946,.479,.174)*lightBand.z*.6;
    vec3 norm=vec3(.99328*n.x-.11574*n.z,n.y,.11574*n.x+.99328*n.z);
    vec3 L=vec3(side*span*.236,.848,-.707)-loc;
    float atten=dot(L,L);
    float lobe=(.176+.824*max(0.,dot(n,normalize(L))))/(.528+1.48*atten);
    float edge=sq(1.-clamp(dot(n,v),.0,1.));
    vec3 R=reflect(-v,n);
    vec2 uv=at.xy+n.xy*at.z;
    vec3 a=dust(uv*43.),b=dust(uv*1.615)+.51*dust(uv*8.46);
    float wear=a.r*.154+b.y*.128;
    float arch=1.-smoothstep(1.112,1.91,abs(loc.x));
    float outside=max(.0,dot(norm,sunPosition));
    float paper=mix(.54,1.,smoothstep(-1.48,-.09,loc.z));
    vec3 co=pigment;
    if(mat==4){
       float band=abs(R.y-.19-.06*cos(R.x*22.));
       float k=exp(-band*7.)*(.207+.71*pow(abs(sin(R.x*266.+R.y*5.15)),6.));
       vec3 reflected=window*(.61+R.y*.41+k*.297)+vec3(.247,.135,.065)*k;
       reflected+=vec3(.023,.018,.033)*sin(12.*R.x+at.x*1.49);
       gl_FragColor=vec4(reflected*(.879+b.r*.097),min(.611,.121+.39*edge+.057*solar));
       return;
    }
    if(mat<=3||mat==10){
       if(mat==2){
          co*=.971+a.b*.138+.062*sin(loc.y*148.);
          co+=lamps*light*(.027+.063*max(.0,loc.y));
       }
       vec3 env=window*(.19+.38*solar)*paper;
       env+=lamps*light*(.58+.913*lobe+.453*max(.0,n.y));
       env+=lamps*light*.417*exp(-sq(loc.x-.35*side)-sq(loc.y-1.041));
       float jamb=abs(loc.x)/(span*.5);
       float ao=mix(.64,1.,smoothstep(-.578,.21,loc.y))*mix(.731,1.,smoothstep(.0,.27,h-loc.y+.043));
       ao*=1.-.239*smoothstep(.81,1.,jamb);
       co*=env*(1.+wear*.42)*ao;
       if(mat==3)co+=lamps*light*(1.481+.54*max(.0,n.y));
       if(mat==10)co+=window*.051*edge;
    }else{
       float vOccl=mix(.732,1.,smoothstep(-.13,.17,loc.z));
       float glow=arch*exp(-sq(loc.y-.827)*.77)*exp(-sq(loc.x)*.714);
       vec3 env=mix(vec3(.446,.457,.481),vec3(.778,.766,.736),n.y*.5+.5);
       env+=vec3(.378,.513,.721)*solar;
       env+=vec3(.973,.79,.578)*outside*sunWeight;
       env+=mix(vec3(.133,.069,.017),vec3(.043),solar)*exp(-.225*max(.0,at.y-2.38));
       env+=lamps*light*.47*glow;
       if(mat==5){
          float j=abs(fract((at.y+.147)*2.109)-.5);
          float k=abs(fract((at.x+.638*floor((at.y+.147)*2.109))*.907)-.5);
          co*=(1.+wear+.058*b.z)*(1.-.171*smoothstep(.475,.5,max(j,k)));
       }
       if(mat==9)co*=.74+.222*sin((at.x+at.y)*85.)+.121*b.z;
       if(mat==7)co*=1.+.73*wear+.081*sin(84.*loc.y+loc.x*3.+floor(a.r*3.));
       if(mat==8)env+=window*.32+lamps*.42*light;
       if(mat==6||mat==7){
          float k=(mat==6?1.:.258);
          vec3 rim=mix(window,lamps*(.573+.257*light),(1.-smoothstep(-.38,.32,R.y)));
          co+=rim*(.086+edge*.36+.487*pow(.5+.5*sin(R.x*18.+R.z*6.),12.))*k;
          co+=vec3(.428,.361,.242)*pow(max(0.,R.y),11.)*k;
       }
       co*=env*vOccl*(1.-.28*lightBand.w);
    }
    vec3 haze=vec3(.119,.106,.176)*(1.+.31*solar);
    gl_FragColor=vec4(mix(co+.0016,haze,1.-exp(-sq(max(0.,d-41.)*.00139))),1.);
 }`;
export function hotelMaterial(kit,city,entries){
 const ledger=new T.DataTexture(new Float32Array(entries),3,entries.length/12,T.RGBAFormat,T.FloatType);
 ledger.minFilter=ledger.magFilter=T.NearestFilter;ledger.needsUpdate=true;
 const uniforms={...city.solar.uniforms,ledger:{value:ledger},eye:kit.uniforms.eye,speck:kit.uniforms.noiseTex};
 const create=glass=>new T.ShaderMaterial({uniforms,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,transparent:glass,depthWrite:!glass,forceSinglePass:true});
 return [create(false),create(true)]
}
