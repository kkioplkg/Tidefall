// Two sheets from Lux's film. The paper, its folded-under plies and the
// striped return edges all cast depth. Even the close-up is a solid object.
import * as T from 'three';
const V=(...v)=>new T.Vector3(...v);
const nose=V(0,0,-2.78),low=V(0,-.92,1.46);
export const tip=side=>V(side*2.22,.36,3.02);
export function folded(){
 const pos=[],inks=[],surface=[],indices=[],spots=[];
 function strip(a,b,kind,front){
    const j=pos.length/3;
    for(const [p,u,v] of [[a,0,0],[b,1,0],[nose,0,1]]){
      pos.push(...p.toArray());inks.push(u,v);surface.push(kind)
    }
    indices.push(j,front?j+1:j+2,front?j+2:j+1)
 }
 for(const s of [-1,1]){
   const base=V(.18*s,-.14,1.66),wing=tip(s);
   strip(base,wing,1,s>0);
   strip(base,low,2,s<0);
   const crease=base.clone().lerp(wing,.77).add(V(0,-.11,-.025));
   const rim=wing.clone().add(V(-.022*s,-.041,-.026));
   strip(crease,rim,3,s>0);
   strip(rim,wing,4,s>0);
   strip(base,base.clone().add(V(.18*s,.054,.025)),5,s>0);
   for(const [f,h] of [[.43,.24],[.35,.42],[.59,.13],[.23,.12],[.2,.59]]){
     spots.push(base.clone().multiplyScalar(1-f-h).addScaledVector(wing,f).addScaledVector(nose,h))
   }
   spots.push(base.clone().lerp(low,.39).lerp(nose,.35));
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(inks,2));
 g.setAttribute('ply',new T.Float32BufferAttribute(surface,1));
 g.setIndex(indices);g.computeVertexNormals();
 const m=new T.ShaderMaterial({
   side:T.DoubleSide,
   uniforms:{reply:{value:0}},
   vertexShader:`
    attribute float ply;
    varying vec3 local,N,P;
    varying vec2 panel;
    varying float kind;
    void main(){
      kind=ply;local=position;panel=uv;
      N=mat3(modelMatrix)*normal;
      vec4 p=modelMatrix*vec4(position,1.);
      P=p.xyz;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,
   fragmentShader:`
    varying vec3 local,N,P;
    varying vec2 panel;
    varying float kind;
    uniform float reply;
    float mark(float x,float w){
      float h=max(fwidth(x)*.64,.0005);return 1.-smoothstep(w-h,w+h,abs(x));
    }
    float star(vec2 p,float r){
      vec2 a=sqrt(abs(p)*vec2(1.2,1.));
      return mark(a.x+a.y,sqrt(r));
    }
    void main(){
      vec3 v=normalize(cameraPosition-P),n=normalize(N);
      if(!gl_FrontFacing)n=-n;
      vec3 light=normalize(vec3(-.42,.7,.49));
      vec3 blue=vec3(.008,.102,.186);
      vec3 red=vec3(.98,.058,.021);
      vec3 face=mix(red,vec3(.018,.43,.47),reply);
      vec3 paper=vec3(1.,.89,.635);
      vec3 c=paper;
      float outer=1.-panel.x-panel.y;
      if(kind<1.5){
        float h=panel.y;
        float u=panel.x/max(.001,1.-h);
        // Alternating folds on the trailing edge, with a keyline along
        // the leading seam. The stamp is printed on both faces.
        float stripe=fract(4.75*u+2.15*h);
        vec3 fill=mix(face,blue,step(.5,stripe));
        float gap=mark(fract(stripe*2.)-.5,.39);
        c=mix(c,fill,mark(h-.064,.041)*gap);
        c=mix(c,face,max(mark(outer,.034),mark(h-.132,.008)));
        c=mix(c,blue,mark(outer-.057,.006));
        float pale=1.-smoothstep(.007,.27,panel.x);
        c*=1.-.23*pale;
        vec2 plate=vec2(abs(local.x)-.892,local.z-.695);
        c=mix(c,face,mark(length(plate),.345));
        c=mix(c,paper,max(star(plate,.249),mark(length(plate)-.3,.01)));
        c=mix(c,blue,mark(length(plate)-.386,.012));
        c+=vec3(.35,.142,.041)*mark(outer,.006);
      }else if(kind<2.5){
        c=mix(face,paper,mark(panel.x-.72,.084));
        c=mix(c,blue,mark(panel.x,.14));
        c*=.51+.4*panel.x;
      }else if(kind<4.5)c=kind<3.5?face:vec3(1.56,.56,.18);
      else c=mix(vec3(.78,.39,.143),paper,panel.x);
      vec2 fibre=floor(vec2(local.x*524.,local.z*219.));
      float grain=fract(52.982*fract(dot(fibre,vec2(.06711,.00583))));
      float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
      float diffuse=max(dot(n,light),0.);
      vec3 key=vec3(.86,.76,.72)+vec3(.27,.225,.16)*n.y+vec3(.55,.37,.25)*diffuse;
      c*=key*(.967+.066*grain);
      c+=vec3(.194,.133,.087)*edge;
      c+=vec3(.159,.113,.07)*pow(max(0.,dot(n,normalize(light+v))),39.);
      gl_FragColor=vec4(c,1.);
    }`
 });
 const mesh=new T.Mesh(g,m);
 mesh.userData.animated=true;
 mesh.name='Air Mail · 09';
 mesh.visible=false;
 return {mesh,spots,reply:m.uniforms.reply}
}
