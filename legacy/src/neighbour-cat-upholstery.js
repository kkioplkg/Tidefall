import * as T from 'three';

export function upholstery(atlas){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{spin:{value:0},body:{value:new T.Vector3()},axis:{value:new T.Vector2()},atlas:{value:atlas},time:{value:0},
      feet:{value:Array.from({length:4},()=>new T.Vector3())}},
    vertexShader:`
      uniform float spin;
      attribute vec4 finish;
      varying vec3 P,N,W;
      varying vec4 pigment;
      void main(){
        P=position;N=normal;
        if(spin>0. && position.z>-.2071 && position.y>1.91){
          bool large=position.x<.795;
          vec2 axle=large?vec2(.597,2.157):vec2(.955,2.084);
          vec2 delta=P.xy-axle;
          if(length(delta)<(large?.198:.158)){
            float a=spin*(large?1.:1.255);
            mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
            P.xy=turn*delta+axle;N.xy=turn*N.xy;
          }
        }
        W=(modelMatrix*vec4(P,1.)).xyz;pigment=finish;
        gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
      }`,
    fragmentShader:`
      varying vec3 P,N,W;
      varying vec4 pigment;
      uniform vec3 body,feet[4];
      uniform vec2 axis;
      uniform sampler2D atlas;
      uniform float time;
      float hash(vec2 uv){
        vec3 a=fract(uv.xyx*vec3(.1031,.1039,.1017));
        a+=dot(a,a.yzx+33.33);
        return fract((a.x+a.y)*a.z);
      }
      float mask(float u,float w){
        float aa=clamp(fwidth(u),.001,.02);
        return 1.-smoothstep(w-aa*.5,w+.0018+aa*.5,abs(u));
      }
      vec3 woven(vec3 color){
        vec2 p=P.xz-vec2(.001,.313);
        vec2 b=vec2(1.204,.8445)-abs(p);
        float d=min(b.x,b.y);
        vec3 gold=vec3(.644,.318,.108),rose=vec3(.247,.018,.05);
        float t=b.x<b.y?P.z+.625:P.x;
        float a=abs(fract(7.*t)-.5);
        float frame=mask(d-.03,.004)+mask(d-.118,.004)+mask(d-.135,.0018);
        color=mix(color,rose,mask(d-.074,.034));
        color=mix(color,gold,min(1.,frame+mask(a*.083+abs(d-.074)-.027,.0022)));
        vec2 v=p*vec2(.826,1.);
        float r=length(v);
        float star=abs(sin(atan(v.y,v.x+.00001)*4.))*.31;
        float sun=mask(r+star-.49,.0025)+mask(r-.541,.0019)+mask(r-.565,.0034);
        color=mix(color,gold,min(.68,sun));
        float weave=1.-smoothstep(.0006,.002,fwidth(P.z));
        return color*(.58+.29*hash(floor(P.xz*494.))+.105*sin(2512.*P.z)*weave);
      }
      float gaussian(vec2 p){return exp(-dot(p,p));}
      float shadow(vec2 p,vec2 r,float scale){
        return gaussian(max(abs(p)-r,vec2(0.))*scale);
      }
      float contact(vec3 n){
        vec3 a=P-body;
        float oc=0.;
        if(a.y<.035&&n.y>.08){
          float h=max(0.,-a.y);
          vec2 q=vec2(dot(a.xz,vec2(axis.x,-axis.y)),dot(a.xz,axis.yx));
          float under=gaussian(q*vec2(6.56,4.52))*exp(-4.7*h);
          float paw=0.;
          for(int i=0;i<4;i++){
            vec2 p=q-feet[i].xz-vec2(0.,.014);
            paw=max(paw,gaussian(p*vec2(28.,21.))*exp(-24.*max(.0,h+feet[i].y-.018)));
          }
          float tail=gaussian((q+vec2(.149,.024))*vec2(19.,5.3))*exp(-7.*h);
          oc=max(max(under*.76,under*.36+.87*paw),tail*.48);
        }
        if(P.y<.021){
          vec2 v=P.xz;
          oc=max(oc,.873*shadow(v-vec2(.608,-.051),vec2(.47,.395),16.));
          oc=max(oc,.697*shadow(v-vec2(-.548,.02),vec2(.432,.302),6.));
          oc=max(oc,.904*shadow(vec2(abs(v.x+.548)-.427,v.y),vec2(.063,.36),24.));
          oc=max(oc,.944*gaussian((v-vec2(-.952,.705))*14.));
          oc=max(oc,.945*gaussian((v-vec2(-1.097,.25))*8.));
        }
        float chair=(1.-smoothstep(.53,.631,P.y))*(1.-smoothstep(-.158,-.099,P.x));
        chair*=1.-smoothstep(.372,.458,P.z);
        oc=max(oc,.55*chair*exp(-19.*abs(P.z+.262)));
        oc=max(oc,.63*chair*exp(-31.*abs(.365-abs(P.x+.548))));
        return 1.-min(.966,oc);
      }
      void main(){
        vec3 n=normalize(N),v=normalize(cameraPosition-W);
        if(dot(n,v)<0.)n=-n;
        float fr=pow(clamp(1.-dot(n,v),0.,1.),3.2);
        float kind=pigment.a;
        vec3 base=kind<-.5?texture2D(atlas,pigment.xy).rgb:pigment.rgb;
        if(kind>4.5){
          gl_FragColor=vec4(base*(.89+.111*dot(n,v)+.028*sin(time*10.27)),1.);
          return;
        }
        vec3 L=vec3(-1.097,1.467,.25)-P,R=vec3(.799,1.473,-.233)-P;
        vec3 warm=vec3(1.,.582,.28)*.841/(.341+dot(L,L));
        vec3 blue=vec3(.091,.401,1.487)*.92/(.38+dot(R,R));
        L=normalize(L);R=normalize(R);
        float nl=max(0.,dot(n,L)),nr=max(0.,dot(n,R));
        vec3 light=mix(vec3(.099,.098,.116),vec3(.438,.441,.503),n.y*.5+.5);
        light+=warm*(.146+nl)+blue*(.12+1.2*nr)+vec3(.21,.156,.128)*max(0.,n.z);
        vec2 st=(P.xy+vec2(.69,.83)*P.z);
        float grain=hash(floor(st*901.));
        vec3 rim=warm*nl+blue*nr+vec3(.149,.159,.241);
        vec3 shine=warm*pow(max(0.,dot(normalize(v+L),n)),43.)+blue*pow(max(0.,dot(normalize(v+R),n)),49.);
        if(kind>3.5)base=woven(base);
        vec3 c=base*light;
        if(kind>2.5&&kind<3.5){
          c*=.87+.236*grain;
          c+=.35*rim*fr+shine*.442+vec3(.081,.06,.039)*pow(max(0.,dot(n,v)),4.);
        }else if(kind>1.5&&kind<2.5){
          c*=.93+.11*sin(st.y*327.+sin(st.x*18.))+.11*grain;
          c+=.078*fr*rim+.102*shine;
        }else if(kind>.5&&kind<1.5){
          c*=.748+.462*grain;
          c+=fr*rim*(.103+.09*grain)+.025*base*shine;
        }else if(kind<-.5)c+=base*.21;
        c*=contact(n);
        gl_FragColor=vec4(c,1.);
      }`
  });
}
