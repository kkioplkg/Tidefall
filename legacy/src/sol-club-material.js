import * as T from 'three';
import {printKit} from './sol-club-print.js';

export function materials(origin){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{origin:{value:new T.Vector3(...origin)},atlas:{value:printKit()},time:{value:0}},
    vertexShader:`
      attribute vec4 finish;
      attribute float spindle;
      varying vec4 dye;
      varying vec3 P,N,V;
      uniform float time;
      uniform vec3 origin;
      vec3 turn(vec3 p,float a){
        vec2 c=vec2(cos(a),sin(a));
        p.xz=mat2(c.x,c.y,-c.y,c.x)*p.xz;
        p.yz=mat2(.817,-.577,.577,.817)*p.yz;
        p.xy=mat2(.978,.207,-.207,.978)*p.xy;
        return p;
      }
      void main(){
        vec3 p=position,n=normal;
        if(spindle>.5){
          float a=spindle<1.5?0.:spindle<2.5?time*.497+1.1:time*.239-.841;
          p=origin+turn(p-origin,a);n=turn(n,a);
        }
        vec4 w=modelMatrix*vec4(p,1.);
        V=cameraPosition-w.xyz;
        P=p;N=n;dye=finish;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader:`
      varying vec4 dye;
      varying vec3 P,N,V;
      uniform vec3 origin;
      uniform sampler2D atlas;
      uniform float time;
      float hash(vec2 p){
        vec3 m=fract(p.xyx*vec3(.1024,.0989,.1041));
        m+=dot(m,m.zxy+35.19);
        return fract((m.x+m.y)*m.z);
      }
      float curve(float x,float r){return 1.-smoothstep(.12*r,r,abs(x));}
      float shine(float cosine,float power){return pow(max(0.,cosine),power);}
      void main(){
        vec3 n=normalize(N),v=normalize(V);
        if(dot(n,v)<0.)n=-n;
        vec3 ref=reflect(-v,n);
        float kind=dye.a,fr=pow(max(0.,1.-dot(n,v)),3.2);
        vec3 base=dye.rgb;
        vec2 st=P.xy+vec2(.5,.77)*P.z;
        float dust=hash(floor(st*1077.));
        vec3 L=normalize(vec3(.443,.82,-.18)),R=normalize(vec3(-.76,.48,-.64));
        vec3 s=origin-P;
        float rad=dot(s,s);
        s*=inversesqrt(max(.00001,rad));
        vec3 warm=vec3(1.,.593,.257)*.047/(.031+rad);
        vec3 blue=vec3(.052,.48,.836)*.073/(.059+dot(P-vec3(.694,1.44,-.093),P-vec3(.694,1.44,-.093)));
        vec3 ambient=mix(vec3(.089,.078,.123),vec3(.548,.461,.389),n.y*.5+.5);
        vec3 light=ambient+vec3(.83,.476,.242)*max(0.,dot(n,L))+vec3(.266,.458,.716)*max(0.,dot(n,R));
        light+=warm*(.184+max(0.,dot(n,s)))+blue*(.255+.237*n.y);
        vec3 safelight=vec3(.409,.663,.107)-P;
        light+=vec3(.90,.19,.075)*.023/(.012+dot(safelight,safelight));
        float smear=curve(ref.y-.19,.217),strip=curve(ref.y-.45,.078);
        vec3 view=mix(vec3(.042,.044,.073),vec3(.381,.432,.627),ref.y*.5+.5);
        view+=vec3(.882,.412,.209)*smear+vec3(1.04,.864,.597)*strip;
        view+=vec3(.392,.844,1.21)*curve(ref.x+.49,.077)*max(0.,-ref.z);
        vec3 spec=vec3(1.99,1.438,.793)*shine(dot(n,normalize(L+v)),61.);
        spec+=vec3(.431,.861,1.372)*shine(dot(n,normalize(R+v)),42.);
        spec+=warm*shine(dot(n,normalize(s+v)),28.);
        vec3 c=base*light;
        if(kind<-.5){
          vec3 paper=texture2D(atlas,dye.xy).rgb;
          c=paper*(.436+.428*light+vec3(dye.z))*(.893+.174*dust);
        }else if(kind<.5){
          c+=.106*spec+view*(.047+.137*fr);
        }else if(kind<1.5){
          c=c*.476+base*view*(.672+.276*fr)+.371*spec;
          c+=view*(.022+.171*fr);
          c*=.887+.191*dust;
        }else if(kind<2.5){
          c*=.918+.127*sin(st.y*361.+sin(st.x*57.)*1.71)+.138*dust;
          c+=.052*spec+.069*fr*view;
        }else if(kind<3.5){
          c*=.757+.465*dust;
          c+=fr*(.137+.068*dust)*vec3(.762,.61,.551);
        }else if(kind<4.5){
          c=base*(.849+.151*dot(n,v)+.034*sin(time*2.648));
        }else if(kind<5.5){
          c+=spec*.362+view*(.068+.539*fr);
        }else if(kind<6.5){
          vec3 glass=mix(vec3(.017,.068,.179),vec3(.016,.333,.471),smoothstep(-.61,.93,ref.y));
          c=glass*(.363+.884*fr)+view*(.083+.229*fr)+.697*spec;
          c+=vec3(.42,.915,1.26)*curve(ref.x+.42,.073)*max(.24,ref.y);
        }else if(kind<7.5){
          vec2 q=dye.xy;
          float d=length(q);
          vec2 sweep=q+.21*ref.xy;
          float foil=curve(length(sweep-vec2(-.45,-.32))-.958,.081);
          float spark=curve(length(sweep-vec2(.281,.248)),.096);
          c=mix(vec3(.009,.027,.078),vec3(.049,.333,.396),.24+.192*q.y+.406*d);
          c+=vec3(.054,.53,.667)*(foil*.75+curve(d-.727,.014)*.33);
          c+=vec3(.639,1.438,1.673)*(spark+.291*curve(d-.87,.024));
          c+=vec3(.216,.148,.034)*curve(d-.793,.044);
          c+=view*(.048+.118*fr)+spec*.283;
          c*=1.-.731*smoothstep(.895,.992,d);
        }else{
          float h=(P.y-.659)*12.;
          c=mix(base,vec3(2.49,.813,.197),curve(h,.84));
          c*=.839+.098*cos(h*36.)+.083*dot(n,v);
        }
        c*=.84+.16*smoothstep(.488,.712,P.y);
        gl_FragColor=vec4(c,1.);
      }`
  });
}

// One transparent batch for the chalk and contact shadows. Leave the gaps
// between the bench slats clear, including when viewed from underneath.
export function impressions(map){
  const points=[],uv=[],index=[];
  function patch(l,r,y,a,b){
    const k=points.length/3;
    points.push(l,y,a,l,y,b,r,y,b,r,y,a);
    uv.push(1,0,1,1,0,1,0,0);
    index.push(k,k+1,k+2,k,k+2,k+3);
  }
  patch(-16.3,3.1,.0028,-3.675,1.175);
  for(let j=-2;j<=2;j++)patch(-1.326,1.327,.4891,j*.136-.051,j*.136+.051);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(index);
  const m=new T.ShaderMaterial({
    transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
    uniforms:{ink:{value:map},fade:{value:1}},
    vertexShader:`
      varying vec3 p;varying vec2 mark;
      void main(){
        p=position;mark=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform sampler2D ink;
      uniform float fade;
      varying vec3 p;varying vec2 mark;
      float cloud(vec2 v){return exp(-dot(v,v));}
      float pad(vec2 d,vec2 size,float width){
        return cloud(max(abs(d)-size,vec2(0.))*width);
      }
      void main(){
        vec4 outC;
        if(p.y<.1){
          vec4 src=texture2D(ink,mark);
          float ao=.67*pad(p.xz,vec2(1.317,.27),4.12);
          outC=vec4(mix(vec3(.006,.004,.012),src.rgb,min(1.,src.a*4.)),max(.875*src.a,ao));
        }else{
          vec2 q=p.xz;
          float carpet=.486*pad(q,vec2(.483,.339),48.);
          float kit=.82*pad(q-vec2(-.91,-.018),vec2(.384,.237),24.);
          float feet=max(cloud((q-vec2(.555,-.167))*14.),
            max(cloud((q-vec2(1.174,-.193))*14.),cloud((q-vec2(.851,.155))*15.)));
          float shade=.271*cloud((q-vec2(.85,-.044))*vec2(2.29,4.73));
          float red=cloud((q-vec2(.409,.107))*vec2(4.36,3.46));
          vec3 c=mix(vec3(.011,.008,.018),vec3(.576,.117,.025),red);
          outC=vec4(c,max(max(kit,carpet),max(.859*feet,shade+red*.33)));
        }
        gl_FragColor=vec4(outC.rgb,outC.a*fade);
      }`
  });
  return new T.Mesh(g,m);
}
