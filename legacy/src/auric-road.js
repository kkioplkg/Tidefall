// A sunken avenue from the Lantern bank to the works beyond AMBER.
// The road, shadow and headlamp pools are all evaluated in metres on the
// same clock as the vehicles. The two return points are inside covered bays.
import * as T from 'three';
import {noise} from './sky.js';
import {Part,S,PI,lamp,tap,footprint,metal,light,glazing,grate,concrete,tile,
 night,ink,slate,iron,alloy,bronze,copper,cream,indigo,silver,teak,enamel,
 peach,pearl,rose,orange,sky,mint,ice,gold,brass} from './auric-kit.js';
import {precinct} from './auric-plan.js';
export const carriageway={axis:-518.968,half:4.227,roof:4.312};
const {axis,half,roof}=carriageway;
const level=2.209,first=-235,last=-33,length=last-first;
const spur=1.873;
const directions=[
 {s:1,n:7,speed:8.835,offset:12.79},
 {s:-1,n:6,speed:10.24,offset:2.39}
];
const wrap=(v,w)=>(v%w+w)%w;
export function shuttleAt(t,dir,i){
 const {s,speed,n,offset}=directions[dir];
 return first+wrap(i*length/n+offset+s*speed*t,length)
}
function lanes({kit,add}){
 const path=directions.map(({s,n,speed,offset})=>
  ' base+=lamps(p,'+[s,length/n,speed,offset].map(x=>x.toFixed(7)).join(',')+');').join('\n');
 const shader=new T.ShaderMaterial({
   uniforms:kit,side:T.DoubleSide,
   vertexShader:`
    varying vec3 wp;
    void main(){
      wp=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,
   fragmentShader:noise+tap+`
    varying vec3 wp;
    uniform float seconds;
    vec3 lamps(vec2 p,float s,float span,float speed,float offset){
      float x=mod((p.x-(offset+s*speed*seconds))*s+span*.5,span)-span*.5;
      float z=abs(p.y-s*${spur});
      float edge=1.-smoothstep(.72,1.23,z);
      vec3 h=vec3(.019,.124,.113)*edge*(1.-smoothstep(1.79,2.376,abs(x)));
      float w=abs(z-.68);
      float reach=1.-smoothstep(2.3,7.33,x);
      float ray=1.-smoothstep(.044,.239+.095*max(0.,x),w);
      h+=vec3(.384,.613,.694)*ray*smoothstep(1.747,2.45,x)*reach;
      h+=vec3(.84,.041,.067)*(1.-smoothstep(.051,.514,w))*smoothstep(-5.1,-2.1,x)*(1.-smoothstep(-2.17,-1.726,x));
      return h;
    }
    void main(){
      vec2 p=wp.xz-vec2(${first}.0,${axis}),pix=fwidth(p);
      float d=length(cameraPosition-wp);
      float grain=noise(p*50.47);
      float r=noise(vec2(p.x*.87,p.y*6.17)+.264*grain);
      float q=noise(vec2(p.x*.137,p.y*2.167)+.014*seconds);
      float moisture=.4+.46*q+.18*grain;
      vec3 bounce=radiance(wp);
      vec3 base=vec3(.014,.017,.027)*(.71+r*.693)+vec3(.083,.079,.067)*bounce;
      float a=abs(p.y);
      float lane=min(abs(a-.124),abs(a-3.515)),line=1.-smoothstep(.034,.056+pix.y*.63,lane);
      float dash=1.-smoothstep(.468,.498,abs(fract(p.x/3.24)-.5));
      base+=line*mix(vec3(.418,.244,.092),vec3(.224,.339,.44),step(2.,a))*mix(.76,dash,step(2.,a));
      base+=(1.-smoothstep(.013,.026+pix.y*.5,abs(a-3.685)))*vec3(.242,.18,.118);
      ${path}
      float joint=smoothstep(.481,.5,abs(fract(p.x*.169)-.5));
      base*=.717+.378*moisture-.21*joint;
      base=mix(base,vec3(.096,.068,.101),1.-exp(-max(0.,d-11.)*.00154));
      gl_FragColor=vec4(base,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 });
 const h=new Part(),a=first-3.119,b=last+3.119;
 h.q([a,level,axis-half],[a,level,axis+half],[b,level,axis+half],[b,level,axis-half],ink);
 add(h,'Union · basalt carriageway',219,{shader})
}
const paints=[0xdb9550,0xe3dfc3,0x29838e,0x375383,0x953f4c,0xc1c9cd,0x44716d];
// Side profile with a glazed, inset cabin and recessed air pads. Forward +X.
function body(h,i){
 const wagon=i%3===1,pickup=!wagon&&i%4===2,c=paints[i%paints.length];
 const f=pickup?-.079:.132,r=wagon?-1.739:pickup?-.381:-1.141,top=wagon?1.623:1.429;
 function rib(x,y,L,D,R){return footprint(x,0,L,D,R).map(([X,Z])=>[X,y,Z])}
 function loft(A,B,C,k=metal){
   for(let i=0;i<8;i++){
     let j=(i+1)%8;h.q(A[i],A[j],B[j],B[i],C,k)
   }
 }
 const sill=rib(-.06,.354,4.462,1.797,.34),belt=rib(-.114,.847,4.231,1.958,.331);
 h.podium(footprint(-.094,0,4.126,1.46,.389),.176,.211,ink);
 loft(sill,belt,c);
 h.podium(footprint(-.114,0,4.239,1.964,.331),.818,.092,c);
 const glass=rib((r+f+.854)*.5,.91,1.456+f-r,1.773,.318);
 const lintel=rib((r+f+.752)*.5,top-.08,.668+f-r,1.537,.201);
 loft(glass,lintel,0x122739,glazing);
 for(let j of [0,1,4,5])h.trim(glass[j],lintel[j],.057,c);
 h.podium(footprint((r+f+.752)*.5,0,.719+f-r,1.561,.204),top-.083,.09,c);
 for(let s of S){
   const X=(r+f+.752)*.5,L=.251+f-r;
   h.box(X,top+.024,.62*s,L,.073,.044,alloy);
   h.beam([X-.096,.922,s*.888],[X-.054,top-.079,.758*s],.09,.091,ink);
   h.box(.689,.934,s*.988,.25,.09,.278,iron);
   h.led(.804,.947,s*1.074,.05,.026,.113,pearl,1.138);
   h.box(-.443,.747,s*.975,.279,.043,.049,silver);
   h.box(1.562,.911,s*.35,.574,.043,.128,iron,grate)
 }
 if(!wagon&&i%3)h.podium(footprint((r+f+.752)*.5,0,.454+f-r,1.056,.151),top+.017,.028,ink,glazing);
 if(wagon||i%3===0){
   h.box(.177,top+.064,0,.213,.119,.732,iron);
   h.led(.177,top+.123,0,.183,.053,.701,wagon?gold:mint,1.842);
 }
 if(pickup){
   h.box(-1.903,1.014,0,.363,.209,1.511,alloy,grate);
   h.box(-1.923,1.118,0,.373,.05,1.531,bronze)
 }
 for(let s of S){
   h.box(2.103,.736,s*.589,.146,.191,.578,ink);
   h.led(2.179,.754,s*.59,.039,.071,.528,ice,3.782);
   h.led(2.176,.706,s*.82,.037,.147,.06,pearl,1.87);
   h.box(-2.258,.716,s*.526,.119,.228,.696,iron);
   h.led(-2.323,.778,s*.568,.024,.049,.536,0xff2546,2.17);
   h.led(-2.323,.691,s*.594,.026,.041,.482,0xff2546,1.68);
   h.led(-2.323,.732,s*.782,.023,.135,.059,orange,1.832);
   h.box(-2.203,.334,s*.461,.219,.156,.358,slate,grate);
   h.led(-2.319,.34,s*.462,.044,.031,.242,mint,.735);
   h.box(-.294,.731,s*.966,2.024,.096,.04,ink);
   for(let a of S){
     const x=1.395*a-.112;
     h.podium(footprint(x,s*.931,1.122,.328,.086),.232,.368,iron,alloy);
     h.box(x,.368,s*1.089,.845,.154,.041,ink);
     h.led(x,.37,s*1.126,.681,.048,.034,mint,1.184);
   }
   h.led(-.107,.234,s*.896,1.89,.042,.12,sky,1.016)
 }
 h.box(2.068,.596,0,.146,.194,.997,ink,grate);
 h.box(-2.274,.468,0,.087,.168,.516,ink);
 h.box(-2.326,.468,0,.02,.137,.42,cream);
 h.box(-2.247,.874,0,.129,.089,1.469,alloy);
 h.led(-2.271,.767,0,.027,.03,.528,rose,1.201) 
}
function covers({add,bulb}){
 const h=new Part(),q=new Part(),X=(first+last)*.5;
 const [W,E]=[precinct.left,precinct.right];
 for(const s of S){
   // The ceiling soffit starts at 4.312 m and leaves the roadway clear.
   const z=axis+s*(half-.146);
   h.box(X,2.255,z,length+4,.211,.256,slate,concrete);
   for(let x=first+1;x<last;x+=5.73){
     q.led(x,2.372,z,1.659,.034,.144,s>0?ice:peach,.722)
   }
   for(let j=0;j<15;j++){
     const x=W+3.385+j*5.915;
     h.box(x,3.224,z,.42,2.15,.282,iron);
     h.led(x,3.698,z-.177*s,.273,.813,.056,j%3?sky:peach,1.32);
     h.box(x,4.242,axis+2.144*s,.362,.137,4.213,iron);
     h.led(x,4.16,axis+2.113*s,.218,.046,2.13,ice,1.514);
     bulb(x,3.437,axis+2.59*s,ice,.711,4.1,2.91,3.067)
   }
 }
 for(let s of S){
   const edge=s<0?W:E,gate=s<0?first+7.06:last-7.06;
   for(const [x,j]of [[edge,s],[gate,-s]]){
     h.box(x+j*.226,4.457,axis,.441,.328,9.337,alloy);
     for(let a of S){
       h.box(x+j*.232,3.363,axis+a*4.248,.455,2.442,.686,bronze,grate);
       h.led(x+j*.471,3.386,axis+a*4.078,.044,1.548,.186,peach,1.829);
       h.led(x+j*.476,4.481,axis+a*2.284,.048,.119,3.588,j*a<0?mint:orange,1.764)
     }
     bulb(x+j*1.114,3.713,axis,s>0?sky:peach,1.361,4.047,3.374,6.643)
   }
   h.box(gate+s*4.979,s<0?4.421:4.864,axis,10.071,s<0?.28:1.18,9.413,slate,concrete);
   h.box(gate+s*9.832,s<0?3.21:3.597,axis,.638,s<0?2.614:3.419,9.26,night);
   for(let a of S)h.box(gate+s*4.859,3.3,axis+a*4.407,9.886,2.416,.564,iron);
 }
 add(h,'Union · covered approaches',204);add(q,'Union · centreline studs',102)
}
export function avenue(work){
 lanes(work);covers(work);
 const cars=directions.flatMap(({s,n},dir)=>Array.from({length:n},(_,i)=>{
   const h=new Part();body(h,dir*7+i);
   const node=work.add(h,'Union · '+dir+' · '+i,0,{moves:true,fixed:false});
   node.rotation.y=s>0?0:PI;
   return {node,i,dir}
 }));
 return (t,camera)=>{
   let p=camera.position;
   for(let {node,dir,i}of cars){
      const x=shuttleAt(t,dir,i);
      const z=axis+directions[dir].s*spur;
      node.position.set(x,level+.029*Math.sin(.61*i+t*1.41),z);
      const limited=p.y>4.53&&p.x>precinct.left&&p.x<precinct.right&&x>precinct.left+2.47&&x<precinct.right-2.47;
      const away=(p.x-x)**2+(p.z-z)**2+(p.y-3)**2;
      node.visible=!limited&&away*(camera.userData.lodScale||1)**2<167*167
   }
 }
}
