// The civic ground of Meridian. The old, narrow copper bay module is
// repeated in the soffit, the colonnade and the fountain, all in metres.
import * as T from 'three';
import {Draw,frame,oct,ring,linear,solid,edgeLoop,expand,bronze,slate,wood,glass,glow,plant,grass,street,rng,chord,belt,sides} from './mesh.js';
import {pleached} from './street-canopy.js';
import {road as Y,meridian as M} from './layout.js';
import {word} from '../highline/garden/sign.js';
import {arc,disk} from '../highline/garden/mould.js';
const {sin,cos,PI,abs,max,min,floor}=Math;
const X=M.x,Z=M.z,F=frame(X,Z),brass=0xb79261,husk=0xb6a283,stone=0xb48964,mica=0x4d4a4a;
const ivory=0xe0cbab,pine=0x294341,deep=0x263031,dark=0x232832,dusk=0x57443c,walnut=0x905d3a,ash=0x56362a;
const drop=linear(0xffcf82,1.566),halo=linear(0xffdfb4,1.138),rim=linear(0xffb46c,.795);
const warm=0xffbe69;
const T2=PI*2;
const fresh=[0x576d3b,0x536942,0x384e3b,0x839147];
function bouquet(g,x,z,t,n,r,Y0,o){
 const q=rng(n*4411+77171);
 for(let j=0;j<n;j++){
    const u=q(),a=2*PI*q(),k=q()*.796+.36;
    const X=x+t*(q()-.5),Z=z+r*(q()-.5),h=Y0+k*.338;
    const s=sin(a),c=cos(a);
    const v=(b,e,f)=>[X+b*c-f*s,Y0+e,Z+b*s+f*c];
    for(let j=0;j<4;j++){
       g.polygon([v(0,.0,.0),v(.08,.156*k,-.126),v(.21*k,.227*k,0),v(.112,.164*k,.131)],fresh[floor(4*q())],plant);
       const aa=a+j*2.087;
       g.polygon([[X,Y0,Z],[X+.13*cos(aa),h+.057,Z+.15*sin(aa)],[X+.35*cos(aa),h-.096,Z+.329*sin(aa)]],fresh[floor(4*q())],plant)
    }
    if(q()<.527){
       g.stick(X,h,Z,.294,.0135,0x718343,plant,4);
       g.stick(X,h+.282,Z,.076,.068,o||[0xe7bc60,0xd27956,0xebcd91][j%3],plant,5,.087)
    }
 }
}
function jets(p){
 const a=[],geo=new T.BufferGeometry();
 const R=rng(76223);
 for(let s of [-1,1])for(let n=0;n<5;n++)for(let j=0;j<131;j++)a.push(s,n,R(),R());
 geo.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(a.length*3/4),3));
 geo.setAttribute('params',new T.Float32BufferAttribute(a,4));
 const clock={value:0},power={value:1};
 const drop=new T.ShaderMaterial({uniforms:{clock,power},transparent:true,depthWrite:false,vertexShader:`
   #include <common>
   #include <logdepthbuf_pars_vertex>
   attribute vec4 params;
   varying float fall,op;
   uniform float clock;
   void main(){
     float t=fract(params.z+clock*.868);
     float r=6.28318*params.w;
     float f=.71+.66*sin(params.y+clock*.461);
     float h=1.664+.279*f+.231*cos(clock*1.713+params.y);
     float y=.335+h*4.*t*(1.-t);
     vec3 p=vec3(-350.+params.x*(12.738+(.084+.511*t*t)*cos(r)),3.24+y,-1081.67+(params.y-2.)*2.541+(.099+.824*t*t)*sin(r));
     vec4 b=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*b;
     gl_PointSize=clamp(53./max(.001,-b.z),.764,5.6);
     fall=t;op=1.-smoothstep(28.,143.,-b.z);
     #include <logdepthbuf_vertex>
   }`,fragmentShader:`
   #include <logdepthbuf_pars_fragment>
   uniform float power;
   varying float fall,op;
   void main(){
    #include <logdepthbuf_fragment>
    float r=length(gl_PointCoord-.5);
    float k=op*(1.-smoothstep(.15,.5,r))*(.47-.216*fall);
    gl_FragColor=vec4(mix(vec3(.94,.614,.254),vec3(.65,.803,.887),power),k);
   }`});
 const mist=new T.Points(geo,drop);
 mist.name='Fountains · a line of shallow springs';mist.frustumCulled=false;
 p.scene.add(mist);
 p.ticks.push((q,t)=>{
    const b=p.camera.position;
    mist.visible=Math.hypot(b.x-X,b.z+1081.67,b.y-Y)<152;
    clock.value=t;power.value=q.light
 })
}
export function plaza(p){
 const g=new Draw('Meridian · civic axis'),d=new Draw('Meridian · pool edges'),h=new Draw('Meridian · garden'),R=rng(2234);
 const at=(x,z)=>[X+x,Z+z],F=frame(X,Z),seat=(u,v,w,angle,type=false)=>{
    const [x,z]=at(u,v),A=frame(x,z,angle);
    for(let j of [-1,1]){
       A.box(d,j*(w/2-.36),Y+.323,0,.186,.527,.67,deep,49);
       A.box(d,j*(w/2-.36),Y+.082,.02,.33,.099,.78,brass,bronze);
       A.box(d,j*(w/2-.36),Y+.306,.314,.113,.326,.066,drop,glow)
    }
    for(let j=-2;j<=2;j++)A.box(d,0,Y+.515,j*.142,w,.129,.127,j%2?0x915d3b:0x9b6c45,wood);
    if(type)for(let j=0;j<3;j++)A.box(d,0,Y+.638+j*.169,.334,w,.143,.168,walnut,wood);
    p.sitting.push({id:'parvis.'+u+'.'+v,label:'在金塔前休息',x,z,y:Y+1.254,a:angle,b:.102,fov:72});
    p.props.push({x,z,w,d:.773,a:angle})
 };
 const offer=(u,v,col=warm)=>{
    const [x,z]=at(u,v),y=Y+.083;
    g.stick(x,y,z,.168,.21,deep,49,8,.164);
    g.stick(x,y+.167,z,.793,.141,dusk,49,8,.118);
    g.stick(x,y+.868,z,.121,.127,drop,glow,10);
    g.stick(x,y+.986,z,.113,.159,brass,48,10,.119);
    p.props.push({x,z,r:.198});
    p.streetLights.push([x,y+.928,z,col,4.107,2.136,0,.066])
 };
 // Cream and plum stone strips continue the module of the hall columns.
 for(let i=-6;i<=6;i++){
    const w=5.683;
    F.box(g,i*w,Y+.019,118.486,w-.035,.067,58.64,i%2?0x978c82:0xa39988,street);
    for(let j of [-1,1])F.box(d,i*w+j*(w*.5-.13),Y+.064,118.361,.087,.016,57.67,0x645546,4)
 }
 for(let s of [-1,1]){
    for(let i of [.0,7.411,19.483,36.514]){
       const u=i===0?4.61:i;
       F.box(g,u*s,Y+.073,116.11,.307,.023,56.211,0x423c38,4);
       F.box(d,u*s,Y+.091,116.11,.063,.018,56.11,0xba9b74,bronze)
    }
    for(let q of [90.34,96.631,102.957,119.36,125.654,131.948,138.22]){
       offer(s*6.893,q);
       for(let j=0;j<4;j++)F.box(d,s*(5.328+j*.207),Y+.092,q,.094,.036,.187,0xb7986e,bronze)
    }
    const bed=(u,v,w,D,treeH=0,flower=true)=>{
       const [x,z]=at(s*u,v),P=oct(x,z,w,D,min(w,D)*.148);
       solid(g,P,Y+.054,Y+.377,0x67513d,49,0x52482f);
       edgeLoop(g,P,Y+.329,.176,.257,0xa48257,48);
       edgeLoop(d,P,Y+.176,.054,.163,0xedb17d,bronze);
       solid(g,expand(P,.919),Y+.326,Y+.716,0x375636,plant,0x556339);
       if(flower)bouquet(h,x,z,w*.83,floor(w*D*.819),D*.875,Y+.583);
       if(treeH){
          p.elm.add(x,z,1,pleached,Y+.39,1.086,1,0);
          // Keep the poplar roots inside the long beds. A broad linden
          // in each outer bed fills the gap above the clipped crowns.
          if(u===23.596&&D>=10){
             if(v>110)p.elm.add(x,z+3.487,1.162,1,Y+.39,1.038,1.142,s*1.635);
             else{
                p.elm.add(x,z-3.119,1.437,1,Y+.39,1.128,1.116,s*1.635);
                p.elm.add(x+s*.163,z+3.238,1.161,2,Y+.39,1.223,1.018,-s*.937)
             }
          }
          if(u===31.894)p.elm.add(x+s*.996,z+1.432,1.465,0,Y+.39,1.153,1.104,s*1.172)
       }
       p.props.push({x,z,w:w+.12,d:D+.18})
    };
    const x=s*12.739;
    for(let [v,D,w]of [[98.33,14.637,7.39],[129.377,20.469,5.93]]){
       const P=oct(X+x,Z+v,w,D,1.283);
       solid(g,P,Y+.058,Y+.269,0x5f5044,slate,0x364346);
       edgeLoop(g,P,Y+.28,.259,.316,0xb8a78e,slate);
       edgeLoop(d,expand(P,.971),Y+.353,.061,.076,brass,bronze);
       g.cap(expand(P,.961),Y+.334,0x1a5962,34);
       p.props.push({x:X+x,z:Z+v,w:w+.14,d:D+.21});
       edgeLoop(d,expand(P,.974),Y+.341,.038,.061,rim,glow);
       if(v<105)for(let j=-2;j<=2;j++){
          const [a,b]=at(x,v+2.541*j);
          g.stick(a,Y+.335,b,.048,.264,dark,49,17);
          ring(d,a,b,Y+.382,.199,.042,drop,glow,19,.051);
          for(let k of [1,2,3])ring(d,a,b,Y+.343,.262*k+.12,.017,0x798883,34,25,.011);
          p.streetLights.push([a,Y+.481,b,0xf6c480,3.14,1.83,0,.058])
       }
    }
    for(let [v,k]of [[98.363,1.149],[126.777,1.387],[138,1.149]]){
       bed(23.596,v,3.67,v===126.777?7.14:10.204,v<110?k*.947:k);
       seat(s*19.648,v,4.096,s*PI*.5,true)
    }
    for(let [u,v]of [[31.894,90.216],[32,101.27],[32.211,122.914],[32.567,140],[44.511,82.34],[56.711,88.572],[53.331,114.11]]){
       const [x,z]=at(s*u,v);if(!p.urban.circle(x,z,4.897))continue;
       bed(u,v,6.007,6.617,.926+R()*.517);
       p.streetLights.push([x-.419,Y+1.171,z+.31,0xffbd71,7.93,4.1,0,.086])
    }
    for(let v of [95.777,125.35,136.7])if(p.urban.circle(...at(s*27.977,v),2.157))seat(s*27.977,v,4.12,-s*PI*.5)
 }
 const C=Z+110.423;
 g.stick(X,Y+.056,C,.117,8.736,0xb3a693,street,72);
 for(let r of [8.588,8.124,6.481,4.012,1.241]){
    ring(g,X,C,Y+.179,r,r>7?.166:.061,0x725743,bronze,72,.041)
 }
 for(let j=0;j<72;j++){
    const a=j*T2/72,k=j%6===0,t=j%18===0;
    const A=frame(X,C,a),r=t?4.601:k?1.1:.44;
    A.box(d,0,Y+.199,7.976-r/2,t?.243:k?.159:.084,.021,r,k?0xd8bd86:0x614e3e,bronze)
 }
 // Route through the plaza remains clear. The title and programme are
 // placed on the civic rostrum, leaving the sky and the roof unobstructed.
 p.stories??=[];
 p.stories.push({x:X,z:C,r:4.08,id:'compass',label:'看看地上的刻度',visit:(record,tell)=>{
    tell('圆心刻着旧港桥的位置。长线指向河对岸的第一所学校，余下七十一条，每条记着在这里度过的一年。',7900)
 }});
 p.add(g,{role:'parvis',layer:false,cut:755});p.add(d,{role:'inlay',cut:163,layer:false});p.add(h,{role:'gardens',cut:103,layer:false});
 jets(p)
}

