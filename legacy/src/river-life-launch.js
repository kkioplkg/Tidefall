import * as T from 'three';
import {loft} from './river-life-loft.js';
import {ink} from './lettering.js';
import {noise} from './sky.js';
import {period,packetPose,mooring} from './river-life-route.js';
import {passengers} from './river-life-travellers.js';
import {launchCrew} from './river-life-crew.js';
import {interior,prints} from './river-life-saloon.js';

const {sin,cos,PI,abs,pow}=Math;
const TAU=PI*2;
function paint(code,k=0){
  const c=new T.Color(code);
  return [c.r,c.g,c.b,k];
}
const teal=paint(0x215256),hull=paint(0x193d43,-10),ivy=paint(0x285960,-2);
const brass=paint(0xd0954e,-2),gilt=paint(0xffce8c,-2),steel=paint(0x8d9399,-2);
const marrow=paint(0xebe2c7),linen=paint(0xb2a582),coal=paint(0x12181c);
const teak=paint(0xab633e,-1),walnut=paint(0x814931,-1),dark=paint(0x3a2525,-1);
const teakDeck=paint(0x9d613f,-5),roof=paint(0x244247,-6),opal=paint(0xb45f34,-8);
const rust=paint(0x9b3727),red=paint(0xde502c),rubber=paint(0x222026,-3);
const window=paint(0xffba6e,1.421),gold=paint(0xffb052,2.91),bulb=paint(0xffdca0,4.76);
const sides=[-1,1];
const profile=[[-8.12,.044],[-8.06,.471],[-7.84,1.013],[-7.49,1.419],
  [-7.02,1.731],[-6.28,1.969],[-5.38,2.123],[-4.14,2.194],[-2,2.236],
  [.72,2.232],[2.39,2.197],[3.61,2.117],[4.53,1.971],[5.46,1.723],
  [6.21,1.429],[6.97,1.033],[7.62,.597],[8.09,.24],[8.327,.017]];
const shear=z=>1.063+.253*pow(abs(z*.121),4)+.018*z;
function width(z){
  let k=1;
  while(k<profile.length-1&&z>profile[k][0])k++;
  const [a,x]=profile[k-1],[b,y]=profile[k];
  return x+(y-x)*(z-a)/(b-a);
}
function registry(){
  const c=document.createElement('canvas');c.width=c.height=2048;
  const g=c.getContext('2d');g.scale(2,2);
  g.fillStyle='#17272b';g.fillRect(0,0,512,256);
  const rim='#d7a05d',white='#ffdfa3',cream='#f8e7ca';
  g.strokeStyle=rim;g.lineWidth=6;
  g.strokeRect(8,8,496,108);g.strokeRect(8,140,496,108);
  ink(g,'narrow','STARLING',256,62,74,white,357,17);
  ink(g,'mono','EAST FERRY',243,194,48,cream,310,2);
  ink(g,'narrow','04',447,194,57,white,48,3);
  for(const x of [45,468]){
    g.beginPath();g.moveTo(x,36);g.lineTo(x+11,62);
    g.lineTo(x,88);g.lineTo(x-11,62);g.closePath();
    g.fillStyle=rim;g.fill();
  }
  prints(g);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=4;return tex;
}

function vessel(fine){
  const g=loft(),{box,pipe,bulb:orb,sheet}=g;
  const beam=(a,b,r,m,n=5)=>pipe([a,b],r,m,n,fine&&r>.021);
  const post=(x,z,y,h,r,m,n=7)=>beam([x,y,z],[x,y+h,z],r,m,n);
  function plate(x,y,z,w,h,heading,tile=0){
    const r=cos(heading),s=sin(heading);
    sheet(1,1,(u,v)=>[x+r*(u-.5)*w,y+(v-.5)*h,z-s*(u-.5)*w],
      (u,v)=>[u*.498,.876+.12*v-.125*tile,1.15,-7]);
  }
  // Raked keel, copper boot stripe, two rubbing strakes and a rising
  // forecastle. All gunwales follow the same plan and sheer as the deck.
  const bands=[
    [-1.26,.44,coal],[-.335,.831,rust],[.125,.928,rust],
    [.173,.94,brass],[.638,.997,hull],[.677,1.019,coal],
    [.759,1.021,rubber],[.782,1.004,brass],[.864,1.001,teal],
    [.904,1.0,marrow],[.966,1.,teal],[1.,1.013,teak]
  ];
  for(const s of sides){
    for(let i=1;i<bands.length;i++){
      sheet(profile.length-1,1,(u,v,j,k)=>{
        const [z,w]=profile[j],[a,r]=bands[i-1+k];
        return [s*r*w,shear(z)*a,z-(1-r)*.92];
      },bands[i][2],s>0);
    }
    for(const [l,r,n] of [[-8.1,-5.23,7],[1.27,8.29,10]]){
      const rail=[],middle=[],low=[];
      for(let j=0;j<=n;j++){
        const z=l+(r-l)*j/n,x=s*(width(z)-.064),y=shear(z);
        rail.push([x,y+.989,z]);middle.push([x,y+.598,z]);low.push([x,y+.257,z]);
        post(x,z,y,.984,.029,marrow,5);
        if(fine)post(x,z,y,.119,.048,brass,5);
      }
      pipe(rail,.044,teak,6);pipe(middle,.016,brass,4);
      if(fine)pipe(low,.014,steel,4);
    }
    for(const z of [-5.63,-3.83,2.22,3.86]){
      const x=s*width(z),w=s*.149;
      pipe([[x,.999,z],[x+w,1.004,z],[x+w,.701,z]],
        [.019,.016,.018],linen,5);
      pipe([[x+w,.432,z],[x+w,.49,z],[x+w,1.039,z],[x+w,1.126,z]],
        [.034,.116,.116,.053],rubber,fine?10:6);
      if(fine)for(const y of [.518,.973])post(x+w,z,y,.048,.118,linen,8);
    }
    // Bronze portholes with a dark recess and a narrow caulk line.
    for(const z of [-4.91,-2.397,-1.196,.032,1.256,3.103,4.637]){
      const x=s*(width(z)-.093);
      if(fine){
        beam([x-s*.041,.459,z],[x+s*.131,.459,z],.129,brass,10);
        beam([x+s*.117,.459,z],[x+s*.14,.459,z],.102,coal,10);
      }
      orb([x+s*.146,.459,z],[.017,.097,.097],z<.24?dark:opal,fine?8:5,fine?5:3);
    }
    if(fine)for(const z of [-6.02,5.616]){
      const x=s*(width(z)-.199),y=shear(z);
      post(x,z,y,.147,.059,coal);
      beam([x,y+.15,z-.14],[x,y+.15,z+.14],.047,coal);
    }
    // Folded canvas, lifebuoy clips and white cotton grab rope.
    for(const z0 of [-4.338,1.866]){
      const x=s*(width(z0)+.016),y=1.837;
      const at=(a,h,r)=>[x+s*h,y+r*cos(a),z0+r*sin(a)];
      const count=fine?24:12;
      const pts=Array.from({length:count+1},(_,j)=>at(j/count*TAU,0,.283));
      pipe(pts,.063,red,6);
      if(fine){
        for(let j=0;j<4;j++){
          const a=j*PI*.5+.07;
          pipe([at(a-.149,0,.283),at(a,0,.283),at(a+.149,0,.283)],.068,marrow,7);
        }
        const cable=Array.from({length:29},(_,j)=>at(j/28*TAU,.012,.359+.021*sin(j/7*TAU)));
        pipe(cable,.011,linen,4);
      }
      beam([s*(z0>0?1.979:1.756),y+.232,z0],[x,y+.232,z0],.03,brass,5);
      beam([x,y+.232,z0],[x,1.071,z0],.029,brass,5);
    }
  }
  sheet(profile.length-1,1,(u,v,i)=>{
    const [z,r]=profile[i];return [(2*v-1)*r,shear(z),z];
  },teakDeck);
  for(const [z,w] of [[-7.18,1.68],[6.59,1.441]]){
    const y=shear(z);
    box(0,y+.109,z,w,.292,.887,dark);
    box(0,y+.29,z,w+.057,.078,.931,teak);
    if(fine)for(const s of sides)box(s*w*.328,y+.341,z,.074,.027,.92,brass);
    if(z<0)box(0,y+.399,z,1.613,.137,.823,teal);
  }

  function lantern(x,y,z,m=gold){
    orb([x,y,z],[.089,.139,.089],m,8,fine?6:4);
    post(x,z,y+.091,.054,.106,brass);
    post(x,z,y-.131,.039,.099,coal);
    if(fine){
      for(let j=0;j<4;j++){
        const a=j*PI*.5+.483;
        post(x+.083*sin(a),z+.083*cos(a),y-.093,.197,.008,brass,4);
      }
    }
  }
  function trim(x,y,z,w,d){
    box(x,y,z,w,.077,d,walnut);
    box(x,y+.068,z,w+.036,.029,d+.036,brass);
    box(x,y+.107,z,w-.011,.054,d-.013,teal);
  }
  // The packet's central lounge uses open arched bays, not a row of
  // opaque illuminated rectangles. A back-lit privacy partition lets
  // the silhouettes on the far bench read through the openings.
  const front=1.264,rear=-5.203,L=front-rear,mid=(rear+front)*.5,bay=L/7;
  interior(g,paint,fine);
  for(const s of sides){
    const x=s*1.835;
    const sections=s<0?[[rear,front]]:[[rear,mid-.783],[mid+.783,front]];
    for(const [a,b] of sections){
      const h=(a+b)*.5;
      box(x,1.567,h,.114,.92,b-a,teal);
      box(x+s*.071,1.896,h,.042,.133,b-a,marrow);
      box(x,2.046,h,.17,.087,b-a,teak);
    }
    if(s===1)for(const k of sides){
      const d=mid+.388*k,side=-40.5+.5*k;
      box(1.786,1.636,d,.062,.821,.777,paint(0x17484a,side));
      box(1.786,2.051,d,.083,.064,.777,paint(0xb5794a,side));
      box(1.786,2.102,mid+.043*k,.062,1.758,.049,paint(0x965231,side));
      box(1.786,2.946,d,.061,.196,.776,paint(0x824732,side));
    }
    box(x,3.174,mid,.163,.168,L+.053,walnut);
    box(x,3.287,mid,.181,.057,L+.057,brass);
    for(let i=0;i<=7;i++){
      if(s>0&&(i===3||i===4)){
        box(x,2.213,mid+(i===3?-.811:.811),.12,2.269,.099,marrow);
        continue;
      }
      const z=rear+i*bay;
      box(x,2.226,z,.127,2.254,.109,marrow);
      box(x+s*.035,2.41,z,.087,1.876,.076,walnut);
      if(i===7)continue;
      if(s>0&&i===2)continue;
      const a=z+.5*bay;
      box(x,3.094,a,.175,.087,bay-.006,marrow);
      box(x-s*.07,3.015,a,.053,.059,bay-.113,window);
      if(fine){
        box(x+s*.087,1.528,a,.039,.414,bay-.175,ivy);
        box(x+s*.104,1.528,a,.009,.335,bay-.213,teal);
        const arch=[-.411,-.355,-.267,-.123,.123,.267,.355,.411];
        const h=[2.893,2.981,3.011,3.033,3.033,3.011,2.981,2.893];
        pipe(arch.map((dz,j)=>[x+s*.031,h[j],a+dz]),.047,walnut,6);
        box(x+s*.017,2.902,a,.071,.028,bay-.069,brass);
        for(const q of [-.231,.231])post(x+s*.037,a+q,2.909,.169,.011,brass);
        box(x-s*.007,2.477,z+.082,.041,.961,.091,linen);
      }
      if(i===1||i===5)lantern(x+s*.098,2.753,z);
    }
  }
  for(const [a,b] of [[-4.953,-2.816],[-1.308,.421]]){
    box(0,2.295,(a+b)*.5,.15,1.961,b-a,dark);
    for(let j=0;j<2;j++)box(0,2.506,a+(j+.5)*(b-a)*.5,.176,1.169,(b-a)/2-.086,opal);
  }
  // A raised centre of ventilated, amber clerestory glass.
  trim(0,3.265,mid,4.116,L+.576);
  box(0,3.281,mid,3.918,.171,L+.329,walnut);
  box(0,3.456,mid,4.037,.131,L+.478,roof);
  for(const s of sides){
    box(s*1.983,3.39,mid,.063,.024,L+.48,window);
    box(s*1.992,3.498,mid,.091,.068,L+.526,brass);
    box(s*1.566,3.578,mid,.087,.106,L+.21,teal);
    box(s*.434,2.25,rear,.812,1.912,.119,teal);
    box(s*.434,2.607,rear,.731,.817,.15,opal);
    // A little illuminated registration board in the green bulwark.
    if(s<0){
      box(s*1.971,1.528,-1.53,.118,.474,2.712,dark);
      plate(s*2.037,1.528,-1.53,2.604,.442,s*PI*.5);
    }else plate(1.954,1.54,.107,1.94,.383,s*PI*.5);
    if(fine){
      for(const z of [rear+.13,front-.13]){
        const roll=[[s*1.42,3.581,z],[s*1.641,3.581,z]];
        pipe(roll,.131,linen,7);
      }
      for(const z of [-4.75,-3.12,-1.49,.14,1.09]){
        post(s*1.706,z,3.538,.25,.027,brass);
      }
      beam([s*1.706,3.782,-4.75],[s*1.706,3.782,1.09],.03,teak);
    }
  }
  box(0,3.692,mid,1.856,.341,L-.477,teal);
  for(let i=0;i<9;i++){
    const step=(L-.704)/9;
    box(0,3.709,rear+.352+step*(i+.5),1.884,.192,step-.1,window);
  }
  box(0,3.873,mid,2.037,.071,L-.317,brass);
  box(0,3.932,mid,2.021,.079,L-.312,roof);
  if(fine)for(let i=0;i<12;i++){
    const a=rear+.171+i*(L-.331)/11;
    box(0,3.973,a,2.016,.019,.026,teal);
  }

  // Wheelhouse with raised bridge, individual sashes and a wooden wheel.
  const bridge=g.offset(),f=4.348,b=1.329,m=(f+b)/2,len=f-b;
  box(0,1.273,m,2.744,.433,len,teal);
  box(0,1.507,m,2.611,.058,len,teakDeck);
  for(const s of sides){
    box(s*1.294,1.874,m,.096,.753,len,marrow);
    box(s*1.294,2.239,m,.116,.093,len+.061,walnut);
    box(0,1.874,m+s*len*.481,2.569,.753,.122,marrow);
    box(0,2.239,m+s*len*.481,2.621,.093,.122,walnut);
  }
  box(0,3.553,m,2.756,.136,len+.164,marrow);
  box(0,3.683,m,3.081,.143,len+.367,brass);
  box(0,3.767,m,3.049,.107,len+.344,roof);
  box(0,3.903,m,1.774,.19,1.526,teal);
  box(0,4.005,m,1.802,.045,1.549,brass);
  box(0,4.031,m,1.642,.039,1.41,teal);
  for(let i=0;i<4;i++)box(0,4.053,m-.461+i*.307,1.486,.031,.164,ivy);
  box(0,2.869,b,2.534,1.173,.091,walnut);
  for(const s of sides)box(s*.587,2.869,b+.034,1.066,1.026,.079,opal);
  for(const s of sides){
    box(s*1.371,1.846,m,.088,.359,1.738,teal);
    plate(s*1.421,1.846,m,1.679,.311,s*PI*.5,1);
    box(s*1.36,3.534,m,.073,.047,len+.13,window);
    lantern(s*1.388,3.161,f-.209,s<0?paint(0x4bf9b3,2.92):paint(0xff4237,3.61));
    for(let j=0;j<=4;j++){
      const z=b+j*len*.25;
      box(s*1.272,2.858,z,.108,1.37,.109,walnut);
      if(j===4)continue;
      box(s*1.271,3.25,z+len*.125,.098,.047,len*.25,brass);
      box(s*1.24,3.406,z+len*.125,.063,.141,len*.25-.082,opal);
      if(fine)box(s*1.311,2.841,z,.039,1.187,.041,marrow);
    }
  }
  for(let j=0;j<5;j++){
    const x=-1.272+j*.636;
    box(x,2.893,f,.096,1.224,.109,walnut);
    if(j===4)continue;
    box(x+.318,3.266,f,.586,.038,.09,brass);
    box(x+.318,3.419,f,.552,.136,.037,opal);
  }
  box(0,1.975,3.864,1.153,.876,.376,walnut);
  beam([0,2.561,3.58],[0,2.561,4.117],.043,brass);
  post(0,3.834,2.36,.209,.054,brass);
  if(fine){
    const spoke=a=>[.272*cos(a),2.561+.272*sin(a),3.65];
    pipe(Array.from({length:21},(_,j)=>spoke(TAU*j/20)),.024,teak,6);
    for(let j=0;j<6;j++)beam([0,2.561,3.65],spoke(j*PI/3),.013,brass);
    for(const s of sides)beam([s*.671,2.405,f+.081],[s*.339,3.113,f+.081],.014,coal);
  }
  g.throughX(bridge,.826);
  // Clinker steam funnel, brass whistle, king post and flying pennant.
  const stackZ=-2.932;
  const stack=[3.955,4.106,4.21,4.258,4.859,5.12,5.173,5.603,5.711,5.742];
  const radii=[.649,.526,.469,.455,.451,.451,.468,.461,.556,.562];
  const tints=[coal,brass,coal,brass,teal,marrow,brass,teal,coal,brass];
  for(let i=1;i<stack.length;i++){
    pipe([[0,stack[i-1],stackZ],[0,stack[i],stackZ]],[radii[i-1],radii[i]],tints[i],fine?22:12);
  }
  orb([0,5.634,stackZ],[.517,.049,.517],coal,16,5);
  for(const s of sides){
    if(fine){
      beam([s*.421,5.037,stackZ],[s*1.708,3.571,stackZ+1.859],.016,steel);
      beam([s*.421,5.037,stackZ],[s*1.708,3.571,stackZ-1.687],.016,steel);
      post(s*.417,-1.146,3.962,.396,.126,brass);
      orb([s*.417,4.32,-1.146],[.135,.135,.135],brass);
      beam([s*.417,4.32,-1.146],[s*.417,4.32,-.95],.126,brass,9);
    }
    beam([s*1.105,3.714,4.298],[0,5.957,4.044],.012,steel,4);
    beam([s*.893,3.997,3.553],[0,5.957,4.044],.012,steel,4);
  }
  post(0,4.044,3.733,2.249,.061,teak,8);
  beam([-.848,5.074,4.044],[.848,5.074,4.044],.031,brass);
  lantern(0,6.046,4.044,bulb);
  beam([0,3.653,4.51],[0,3.653,4.816],.028,brass);
  pipe([[0,3.654,4.782],[0,3.453,4.782],[0,3.403,4.782]],[.048,.149,.183],brass,10);
  post(0,-7.852,1.247,2.483,.038,brass);
  lantern(0,3.76,-7.852);
  // A forked harbour burgee, with the company's star on both sides.
  sheet(fine?11:6,6,(u,v)=>{
    const l=u*(.763+.533*abs(v-.5));
    return [.049*sin(5.41*l),3.075+v*.463+.02*l,-7.87-l];
  },(u,v)=>[u,v,0,-9]);
  const bare=g.indices();
  passengers(g,paint);
  const geometry=g.geometry();
  geometry.userData.bare=bare;
  return geometry;
}

const vertexShader=`
attribute vec4 finish;
varying vec3 P,N,W;
varying vec4 tint;
uniform float clock,openGate;
void main(){
  P=position;N=normal;tint=finish;
  if(finish.w<= -40.){
    P.z+=(finish.w==-40.?1.:-1.)*.788*openGate;
  }else if(finish.w== -9.){
    float u=max(0.,-P.z-7.87);
    P.x+=.211*u*sin(8.81*u-136.*clock+2.173*P.y);
    P.y+=.041*u*sin(6.33*u-101.*clock);
  }else if(finish.w<=-11.){
    float id=-finish.w;
    float rider=id>30.5?12.:id;
    float weight=smoothstep(1.361,2.951,P.y);
    P.x+=weight*(.014*sin(clock*61.+rider*4.53)+.019*sin(clock*29.+rider));
    P.y+=weight*.009*sin(clock*45.+rider*2.);
    if(id>30.5){
      float arc=sin(169.*clock)*(.632+.35*sin(29.*clock));
      P.z+=.132*arc*smoothstep(2.443,2.891,P.y);
      P.y-=.038*arc*arc*smoothstep(2.443,2.891,P.y);
    }
  }
  W=(modelMatrix*vec4(P,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
}`;

const fragmentShader=noise+`
uniform sampler2D labels;
uniform mat4 modelMatrix;
varying vec3 P,N,W;
varying vec4 tint;
float sq(float x){return x*x;}
vec3 lamp(vec3 p,vec3 n,vec3 a,vec3 colour,float strength){
  vec3 d=a-p;
  float rr=dot(d,d);
  float diffuse=max(0.,dot(normalize(d),n));
  return colour*(.176+.824*diffuse)*strength/(1.+2.77*rr);
}
void main(){
  if(W.y< -4.)discard;
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 nw=normalize(mat3(modelMatrix)*n);
  vec3 eye=cameraPosition-W;
  float range=length(eye),x=abs(P.x),z=P.z;
  vec3 v=eye/max(.01,range),albedo=tint.rgb;
  float r=1.-clamp(dot(v,nw),0.,1.);
  float kind=tint.w;
  vec2 uv=vec2(P.x-.357*P.z,P.y+.492*P.z);
  float fine=noise(uv*88.);
  float grain=noise(uv*7.97);
  float chip=noise(uv*17.6)+fine*.49+grain*.33;
  vec3 sky=mix(vec3(.073,.063,.104),vec3(.421,.494,.614),n.y*.5+.5);
  vec3 candle=vec3(1.,.483,.176);
  vec3 ivory=vec3(1.,.719,.469);
  float shininess=.123;
  if(kind==-1.||kind==-5.){
    float growth=noise(vec2(P.z+.32*P.x,144.*P.y+126.*P.x+noise(P.xz*4.)));
    albedo*=.546+.36*grain+.377*growth;
    if(kind==-5.){
      float seam=abs(fract(6.617*P.x)-.5);
      albedo*=.56+.44*smoothstep(0.,.044,seam);
    }
    shininess=.17;
  }else if(kind==-4.){
    float stitch=sin(552.*P.z)*sin(583.*(P.y+P.x));
    albedo*=.637+.269*grain+.179*fine+.044*stitch;
    shininess=.052;
  }else if(kind==-2.){
    albedo*=.716+.383*chip;
    shininess=.69;
  }else if(kind==-6.){
    float seam=abs(fract(2.99*z)-.5);
    albedo*=.716+.423*noise(P.xz*4.);
    albedo+=vec3(.117,.114,.077)*(1.-smoothstep(.018,.064,seam));
    shininess=.39;
  }else if(kind==-10.){
    albedo*=.73+.371*grain+.241*fine;
    albedo+=vec3(.058,.029,.009)*smoothstep(1.19,1.597,chip);
    albedo*=.41+.59*smoothstep(.043,.7,P.y);
  }
  float sheltered=(1.-smoothstep(1.68,2.118,x))*smoothstep(-5.73,-4.697,z)*
    (1.-smoothstep(4.33,4.648,z))*(1.-smoothstep(3.286,3.757,P.y))*smoothstep(1.061,1.363,P.y);
  vec3 light=sky*(1.-.77*sheltered);
  vec3 local=vec3(0.);
  if(P.y<3.731){
    float nearZ=z< -2.651?-4.332:-.557;
    local+=lamp(P,n,vec3(sign(P.x)*.517,2.976,nearZ),candle,2.41);
    local+=lamp(P,n,vec3(sign(P.x)*1.63,2.958,-1.97),ivory,1.084);
    local+=lamp(P,n,vec3(0.,3.443,3.326),ivory,3.11);
    local+=lamp(P,n,vec3(0.,2.794,6.226),candle,1.807);
    local+=lamp(P,n,vec3(0.,3.682,-7.412),candle,2.411);
    local+=lamp(P,n,vec3(0.,2.476,clamp(P.z,-4.327,.517)),ivory,.936);
  }else{
    local+=lamp(P,n,vec3(0.,6.036,4.998),ivory,2.477);
    local+=lamp(P,n,vec3(sign(P.x)*1.127,3.71,-2.417),candle,1.137);
  }
  vec3 reflected=reflect(-v,nw);
  vec3 rim=mix(vec3(.038,.02,.053),vec3(.261,.283,.479),smoothstep(-.11,.66,reflected.y));
  rim+=vec3(.318,.124,.047)*exp(-29.*abs(reflected.y-.03));
  vec3 c=albedo*(light+local)+rim*shininess*(.13+.87*r*r)+.024*local;
  if(kind>0.)c=albedo*kind;
  if(kind==-7.)c=texture2D(labels,tint.xy).rgb*tint.z;
  if(kind==-9.){
    vec2 k=tint.xy;
    float mark=abs(k.x-.317)*1.94+abs(k.y-.5);
    c=vec3(.007,.094,.114);
    if(mark<.274||abs(k.y-.5)>.431)c=vec3(1.093,.637,.211);
    if(mark<.125)c=vec3(.057,.177,.172);
  }
  if(kind==-5.){
    // Soft contact from bodies on the open decks, hatch coamings and
    // cabin posts. The warm lamps under the canopy light the rest.
    vec2 forward=(P.xz-vec2(1.317,-6.498))*vec2(4.71,2.114);
    vec2 stern=(P.xz-vec2(-1.46,-5.96))*vec2(4.36,2.476);
    float footing=max(exp(-dot(forward,forward)),exp(-dot(stern,stern)));
    float wall=exp(-sq(.5*max(z-4.27,-z-5.239)))*(1.-smoothstep(1.396,2.061,x));
    vec2 seats=vec2(max(0.,x-.787),min(abs(z-clamp(z,-4.953,-2.816)),abs(z-clamp(z,-1.308,.421))));
    c*=1.-.756*exp(-13.61*dot(seats,seats));
    vec2 toes=vec2(x-1.069,z-clamp(z,-4.683,P.x<0.?-3.169:-4.32));
    c*=1.-.691*exp(-31.*dot(toes,toes));
    c*=1.-.693*footing;
    c*=1.-.342*wall;
  }
  if(kind==-8.){
    float slat=sin(77.*(P.x+P.z)+P.y*.467);
    c=vec3(1.041,.476,.131)*(.63+.076*slat+.088*grain+.054*fine);
  }
  c=mix(c,vec3(.064,.052,.094),.53*(1.-exp(-range*range*.000001)));
  gl_FragColor=vec4(c,1.);
}`;

export function launch(parent,randMap,exhibit){
  const high=vessel(true),low=vessel(false);
  const clock={value:0},openGate={value:0};
  const material=new T.ShaderMaterial({uniforms:{clock,openGate,randMap:{value:randMap},labels:{value:registry()}},
    vertexShader,fragmentShader,side:T.DoubleSide});
  // The model in the river gallery uses this vessel's actual build.
  // Share immutable vertex/index buffers but keep an independent draw range.
  if(exhibit)exhibit.model=()=>{
    const model=new T.BufferGeometry();
    for(const [name,attr] of Object.entries(high.attributes))model.setAttribute(name,attr);
    model.setIndex(high.index);model.setDrawRange(0,high.userData.bare);
    const miniature=new T.Mesh(model,material);
    miniature.name='Meridian · Starling builders model';
    return miniature
  };
  const starling=new T.Mesh(high,material);
  starling.name='STARLING · East ferry 04';
  parent.add(starling);
  const act=launchCrew(starling);
  const frame={},stack=new T.Vector3();
  return (time,camera,tide)=>{
    const {x,y,z,yaw,pitch,roll}=packetPose(time,frame);
    const p=starling.position.set(x,y,z);
    clock.value=TAU*time/period;
    openGate.value=mooring(time).open;
    starling.rotation.set(pitch,yaw,roll,'YXZ');
    const pixels=p.distanceTo(camera.position)*Math.tan(camera.fov*PI/360);
    const close=pixels<7.41;
    starling.geometry=pixels<14.21?high:low;
    high.setDrawRange(0,close?high.userData.bare:high.index.count);
    act(clock.value,camera,close);
    stack.set(0,5.737,-2.932).applyQuaternion(starling.quaternion).add(p);
    tide.packet(time,p.x,p.z,yaw,stack);
  };
}
