// The civic ground of Meridian. The old, narrow copper bay module is
// repeated in the soffit, the colonnade and the fountain, all in metres.
import * as T from 'three';
import {Draw,frame,oct,ring,linear,solid,edgeLoop,expand,bronze,slate,wood,glass,glow,plant,grass,street,rng,chord,belt,sides} from './mesh.js';
import {road as Y,meridian as M} from './layout.js';
import {word} from '../highline/garden/sign.js';
import {arc,disk} from '../highline/garden/mould.js';
const {sin,cos,PI,abs,max,min,floor}=Math;
const X=M.x,Z=M.z,F=frame(X,Z),brass=0xb79261,husk=0xb6a283,stone=0xb48964,mica=0x4d4a4a;
const ivory=0xe0cbab,pine=0x294341,deep=0x263031,dark=0x232832,dusk=0x57443c,walnut=0x905d3a,ash=0x56362a;
const drop=linear(0xffcf82,1.566),halo=linear(0xffdfb4,1.138),rim=linear(0xffb46c,.795);
const warm=0xffbe69;
const T2=PI*2;
export function metalHall(p,g,d,v){
 const sill=(x,h,z,w,H,D,c,k=49)=>F.box(g,x,Y+h,z,w,H,D,c,k);
 const detail=(x,h,z,w,H,D,c,k=49)=>F.box(d,x,Y+h,z,w,H,D,c,k);
 const front=frame(X,Z+91.573);
 // Deflect the weather at the upper edge of a double, slotted canopy.
 sill(0,17.679,86.239,66.19,.47,10.54,husk,48);
 sill(0,17.377,86.968,65.893,.299,9.16,0x674931,wood);
 sill(0,14.629,86.803,65.237,.598,9.482,0x414246);
 sill(0,14.387,86.889,65.32,.157,9.951,brass,48);
 sill(0,14.521,91.721,65.862,.214,.48,ivory,49);
 sill(0,17.861,91.633,66.364,.139,.373,ivory,49);
 sill(0,15.943,91.13,64.874,2.463,.341,deep);
 for(let j=-73;j<=73;j++){
    const u=j*.438;
    if(abs(u)<12.614)continue;
    detail(u,16.102,91.48,.156,2.321,.658,j%5===0?brass:0x7e674e,48)
 }
 for(let j=-45;j<=45;j++){
    const u=j*.716;
    detail(u,14.179,86.721,.379,.335,9.846,0x805236,wood);
    if(j%12===0){
       d.stick(X+u+.358,Y+13.931,Z+88,.294,.374,deep,49,16);
       d.stick(X+u+.358,Y+13.912,Z+88,.038,.257,drop,glow,16)
    }
 }
 for(let s of [-1,1]){
    sill(s*32.003,16.204,86.322,.473,2.576,10.106,deep);
    sill(s*32.338,16.231,86.382,.136,2.397,10.441,brass,48);
    for(let z of [83.919,87.71,89.772])detail(s*32.427,16.179,z,.191,2.433,.244,husk,bronze);
    for(let i of [6.109,14.648,23.917]){
       let x=i*s,r=i===6.109?.701:.839,z=84.159;
       let P=oct(X+x,Z+z,2.69,2.631,.47);
       solid(g,P,Y,Y+.316,dark,49,stone);
       solid(g,expand(P,.856),Y+.314,Y+.529,0xb29d81,4,brass);
       for(let [y,rr,h,c,k]of [[.55,1.236,.314,brass,48],[.826,1.242,.143,deep,49],[1.278,1.194,.081,brass,48],[1.36,1.101,.151,husk,49],[12.73,.961,.151,husk,49],[13.03,1.049,.151,brass,48],[13.224,1.379,.191,brass,49],[13.45,1.571,.261,brass,48]]){
          d.stick(X+x,Y+y,Z+z,h,r*rr,c,k,24,r*(rr+.038))
       }
       sill(x,13.964,z+.752,2.334,.681,4.561,brass,49);
       sill(x,14.173,z+1.242,2.626,.218,5.76,deep,49);
       for(let k=0;k<7;k++){
          const side=k-3;
          detail(x+side*.386,14.073,z+2.136,.121,.49,5.924,side===0?ivory:brass,48)
       }
    }
    for(let x of [8.087,17.181,25.356]){
       p.streetLights.push([X+x*s,Y+9.384,Z+85.884,0xffcf88,10.673,1.947,0,.022])
    }
    // Raking light from small apertures behind the colonnade.
    for(let i=0;i<7;i++){
       const u=s*(5.12+i*3.443);
       detail(u,5.671,83.288,.107,11.283,.189,brass);
       detail(u,10.78,83.017,3.441,.324,.489,husk);
       detail(u,11.326,83.04,3.441,.226,.371,dark)
    }
    // The paired piers on each side of the porch continue up into the
    // first transfer floor, rather than ending on top of a flat podium.
    for(let [u,hi,D]of [[32.816,132.59,7.451],[47.311,162.37,6.381],[61.635,42.181,4.031]]){
       const x=X+s*u;
       const P=oct(x,Z+61.871,4.846,D,1.046);
       solid(g,P,Y+.123,Y+41.947,0x675c53,49,0xad8963,.43);
       for(let k of [-1,1]){
          sill(u*s+k*1.184,21.507,61.86+D*.5,.393,41.315,.793,brass,48);
          detail(u*s+k*1.296,21.43,62.328+D*.5,.052,41.312,.161,0xc8af86,48);
       }
       for(let h of [.08,.484,1.813,8.6,9.221,24.17,38.663])edgeLoop(d,P,Y+h,.216,.287,brass,48);
       if(hi>52){
          const Q=oct(x,Z+55.634,4.776,6.67,1.022);
          solid(g,Q,Y+39.43,Y+hi,0x79624f,48,0x95826f,.466);
          sill(u*s,(hi+39.43)*.5,59,.291,hi-39.43,.438,0xc4af91,48);
          for(let h of [48.251,63.934,109.87])edgeLoop(d,Q,Y+h,.537,.372,brass,49);
          for(let i=-1;i<=1;i++)sill(u*s+i*.832,42.27,59.92,.662,5.41,5.376,brass)
       }
       p.props.push({x,z:Z+62.33,w:4.921,d:D+.916});
       p.streetLights.push([x,Y+1.05,Z+63.779+D*.5,0xffd581,5.18,3.14,0,.035])
    }
    for(let i=0;i<3;i++){
       const a=s*(40.121+i*14.51);
       for(let j=0;j<2;j++){
          let h=Y+5.48+j*6.24;
          F.box(g,a,h,62.117,11.6,.678,1.813,husk,49);
          for(let e of [-2.87,2.87])d.stick(X+a+e,h-.396,Z+62.611,.068,.222,drop,glow,12)
       }
    }
 }
 // Long bronze architrave, with separate individual brass characters.
 sill(0,16.147,91.453,25.688,2.69,.258,0x2e3532);
 for(let s of [-1,1]){
    detail(0,16.077+s*1.247,91.604,25.708,.063,.201,brass,48);
    detail(s*12.686,16.077,91.684,.073,2.511,.217,brass,48);
    for(let i=0;i<3;i++)detail(s*(11.372+.297*i),16.146,91.697,.063,.626+.312*i,.24,husk,bronze)
 }
 word(d,front,0,Y+15.419,.177,'M E R I D I A N',1.413,{space:16,maxWidth:19.863,face:halo,depth:.187});
 // Riveted jambs tie the lift marker to the floor and to the grille.
 for(let s of [-1,1]){
    sill(s*4.699,6.947,69.423,.761,13.899,1.152,0x775a45,48);
    detail(s*4.513,6.976,70.016,.127,13.941,.116,0xc39054,48);
    sill(s*4.718,.516,69.461,1.141,1.041,1.359,deep,49);
    detail(s*4.732,1.071,69.517,1.231,.091,1.511,brass,bronze)
 }
 sill(0,11.417,69.36,10.681,.421,1.198,deep,49);
 const board=frame(X,Z+69.941);
 sill(0,7.132,69.753,9.871,2.689,.427,0x624532,48);
 sill(0,7.173,70.031,9.467,2.336,.154,deep,49);
 detail(0,5.955,70.09,9.882,.076,.213,brass,48);
 for(let x of [-3.973,3.973])for(let y of [6.231,8.141])detail(x,y,70.188,.068,.068,.061,brass,bronze);
 word(d,board,0,Y+6.821,.219,'SKY     148',.899,{space:17,maxWidth:7.242,face:halo,depth:.079});
 for(let k=0;k<7;k++)detail(0,8.766+k*.343,69.923,8.873,.121,.616,0x9e835e,48);
 for(let x of [-9.271,9.271]){
    sill(x,7.371,63.164,2.389,14.43,.37,0x836249,48);
    for(let j=0;j<7;j++)detail(x+(j-3)*.299,7.496,63.473,.169,13.94,.497,j===3?ivory:brass,49)
 }
}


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
          p.elm.add(x,z,treeH,1,Y+.39,1.023)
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

