// The city occupies the old salt basin below a breached volcanic rim.
// Keep the low saddle under Oros open, viewed from the original south pier.
// The ridges move in parallax because each crest has an actual x,y,z.
import * as T from 'three';
import {noise} from './sky.js';
const {max,min,sin,cos,abs,PI,pow,exp,hypot}=Math;
const ease=(a,b,x)=>{let t=min(1,max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const lobe=(a,c,s)=>exp(-2*(1-cos(a-c))/(s*s));
const tau=2*PI;
const rows=[
  [908,-7,1],[1009,-3,1],[1079,1.9,1],
  [1112,7.6,1],[1144,26,1],[1162,19,1],[1184,12.4,1],
  [1218,7.3,1],[1253,8,2],[1272,18,2],[1299,37,2],
  [1315,66,2],[1326,51,2],[1341,37,2],[1376,11,2],
  [1401,16,3],[1428,26,3],[1464,47,3],[1489,69,3],
  [1518,123,3],[1539,78,3],[1571,52,3],[1618,26,3],[1655,21,3]
];
// Independent angular frequencies line up only on one side of a pass.
function strata(t,band){
 const p=t+.263*band;
 const terrace=.747+.171*sin(8*p)+.203*sin(13*p+1.4)+.066*sin(37*t+band);
 const fissure=.141*abs(sin(t*46+2.9*band))+.061*cos(67*t+band)+.027*sin(126*t);
 const small=band*.428;
 const peak=.941*lobe(t,1.315-small*.078,.193)+1.047*lobe(t,-1.153+small*.063,.167)
      +.781*lobe(t,2.348,.381)+.723*lobe(t,-2.369,.232)
      +.325*lobe(t,-.123,.267)+.363*lobe(t,-.571,.19);
 const saddle=1.-.692*ease(-.151,.137,sin(t))*(1-ease(.634,.768,sin(t)))*ease(.436,.682,cos(t));
 const lee=1.-.49*lobe(t,-.663,.226)-.23*lobe(t,-.193,.338);
 const amplitude=max(.113,terrace+fissure)*(.754+peak)*saddle*lee;
 const north=ease(.548,.883,cos(t));
 const depth=119*north+17*sin(11*p)+6.73*sin(32*t+band)+1.7*sin(81*t+band*3.317);
 return [amplitude,depth]
}
export function shoreRidge(t){
 const [amp,depth]=strata(t,1);
 return {r:1144+depth,h:amp*26}
}
export function caldera(land,map){
 const vertices=[],tris=[],N=768,M=rows.length;
 for(let i=0;i<N;i++){
    const t=tau*i/N,c=cos(t),s=sin(t);
    const shape=[null,strata(t,1),strata(t,2),strata(t,3)];
    for(let j=0;j<M;j++){
       const [radius,height,k]=rows[j],amp=shape[k][0];
       const a=j===0?0:ease(3,11,j),b=ease(11,19,j);
       const offset=(1-a)*shape[1][1]+a*(1-b)*shape[2][1]+b*shape[3][1];
       const ridge=radius+offset+2.53*sin(13*t+j)+1.62*cos(71*t-.93*j);
       // Rock cuts fall back toward sea level in the narrow eastern strait.
       const erosion=1.+.068*sin(29*t+j*2.361)+.058*sin(197*t+j);
       const H=height>0?amp*height*erosion:height;
       vertices.push(ridge*s,H,-ridge*c);
       if(j===0)continue;
       const A=i*M+j,B=((i+1)%N)*M+j;
       if((i+j)%2)tris.push(A-1,B-1,B,A-1,B,A);
       else tris.push(A-1,B-1,A,B-1,B,A)
    }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(tris);
 g.computeBoundingBox();g.computeBoundingSphere();
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{randMap:{value:map}},
   vertexShader:`varying vec3 p;
    void main(){p=position;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:noise+`
   varying vec3 p;
   void main(){
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      vec2 r=normalize(p.xz);
      float rim=length(p.xz);
      float slope=1.-abs(n.y);
      float d=distance(p,cameraPosition);
      float hollow=smoothstep(.548,.883,-r.y);
      float w=rim-119.*hollow;
      float yaw=atan(r.x,-r.y);
      float side=(.5+.5*sin(11.*yaw));
      float stratum=clamp((w-1110.)/436.,0.,1.);
      float warm=smoothstep(.061,.835,r.y);
      float high=smoothstep(19.,231.,cameraPosition.y)*smoothstep(121.,681.,d);
      vec2 uv=vec2((p.x-.237*p.z)*.039,(p.z+.237*p.x)*.057+p.y*.072);
      float layer=noise(uv)*.55+noise(uv*2.62)*.31+.14*noise(uv*11.);
      float face=max(0.,dot(n,normalize(vec3(.774,.416,.398))));
      float tint=.59+.48*layer+.31*face;
      vec3 dark=mix(vec3(.009,.014,.034),vec3(.041,.024,.046),warm);
      vec3 cool=mix(vec3(.058,.073,.148),vec3(.148,.083,.096),warm);
      vec3 stone=dark*(.619+tint*.612)+vec3(.013,.018,.04)*layer*face;
      float cliff=smoothstep(11.,93.,p.y);
      stone+=mix(vec3(.037,.027,.056),vec3(.092,.046,.045),warm)*face*cliff*layer;
      float frost=smoothstep(74.,179.,p.y+layer*54.)*(1.-smoothstep(.36,.68,slope));
      stone+=vec3(.047,.055,.097)*frost*(.31+.83*face);
      float back=.27*stratum+.69*smoothstep(530.,1758.,d);
      vec3 c=mix(stone,cool,back*.81);
      // Sparse workers' homes along the first two old tide lines.
      float settled=smoothstep(.226,.776,noise(p.xz*.007)+side*.199);
      float ridge=p.y+17.7*noise(p.xz*.0096)+4.8*noise(p.xz*.031);
      float terrace=abs(fract(ridge/6.7)-.5);
      float pitch=min(1.,.103/max(.03,fwidth(ridge/6.7)));
      float lane=(1.-smoothstep(.031,.18,terrace))*pitch;
      vec2 house=vec2(floor((p.x*.29+p.z*.246)),floor(ridge/6.7));
      float occupied=smoothstep(.56,.94,noise(house*9.71))*settled;
      occupied*=smoothstep(.25,.68,noise(p.xz*.031))*(1.-smoothstep(.13,.445,slope));
      float lit=occupied*lane*(1.-smoothstep(16.,79.,p.y))*smoothstep(.5,5.,p.y);
      vec3 warmth=mix(vec3(.263,.489,1.),vec3(.991,.426,.169),step(.29,noise(house*.31)));
      c+=warmth*lit*mix(.13,.548,high);
      c=mix(c,vec3(.051,.028,.045),.493*(1.-high)*(1.-warm));
      float vapour=(1.-smoothstep(2.,56.,p.y))*smoothstep(1160.,1374.,w);
      c+=vec3(.014,.017,.036)*vapour*(.49+layer);
      // Subtle scatter at the seam between the coast and the city grid.
      float foot=1.-smoothstep(-6.,11.,p.y);
      c=mix(c,vec3(.047,.029,.053)+.021*vec3(.23,.34,.74)*high,foot*.72);
      gl_FragColor=vec4(c,1.);
   }`
 });
 const m=new T.Mesh(g,mat);m.name='Foothills';land.add(m)
}
