import {nearVertex,nearFragment,nearTest} from './sightline.js';
import * as T from 'three';
import {identities} from './profiles.js';

export function complexion(poses,spill){
 return new T.ShaderMaterial({
  uniforms:{poses:{value:poses},identityMap:{value:identities()},spill:{value:spill||null},clock:{value:0}},
  vertexShader:`
    attribute vec4 tint,traits;
    attribute vec3 closing,phoneme;
    attribute float seat;
      ${nearVertex}
    uniform highp sampler2D poses,identityMap;
    uniform float clock;
    varying vec4 character;
    varying vec4 cosmetic;
    varying vec3 W,N,Q,lamp,heat,comb;
    varying vec4 color,F;
    varying vec2 gaze;
    vec3 direction(vec3 v){
      return v*inversesqrt(max(1e-17,dot(v,v)));
    }
    void main(){
      closePass=nearCover;
      ivec2 px=ivec2(6,int(seat));
      vec4 u=texelFetch(poses,px,0),v=texelFetch(poses,px+ivec2(1,0),0),w=texelFetch(poses,px+ivec2(2,0),0);
      vec4 face=texelFetch(poses,ivec2(55,int(seat)),0);
      vec4 local=texelFetch(poses,ivec2(57,int(seat)),0);
      vec4 pigment=texelFetch(identityMap,ivec2(0,int(seat)),0);
      vec4 eyeColor=texelFetch(identityMap,ivec2(1,int(seat)),0);
      vec4 form=texelFetch(identityMap,ivec2(2,int(seat)),0);
      vec4 mature=texelFetch(identityMap,ivec2(3,int(seat)),0);
      vec4 frame=texelFetch(identityMap,ivec2(4,int(seat)),0);
      vec4 paint=texelFetch(identityMap,ivec2(5,int(seat)),0);
      float layer=floor(tint.a+.5);
      cosmetic=vec4(paint.x,paint.z,paint.w,seat);
      character=vec4(mature.yz,form.w,frame.w);
      color=tint;F=traits;
      Q=position;
      comb=vec3(0.);
      gaze=vec2(0.);
      if(layer>6.5){
        if(frame.w<.01){
          gl_Position=vec4(0.,0.,-2.,1.);
          return;
        }
        if(abs(F.x)>.1){
          float d=F.y-31.*F.x;
          float corner=(1.-frame.w)*pow(min(abs(d*F.z)/266.,1.),2.);
          Q.xy+=vec2(d*.143,F.z*.207)*corner;
          Q.y-=F.z*.207*(1.-frame.w);
          Q.z-=.77*corner;
        }
        color.rgb=layer==8.?vec3(.641,.502,.312):layer==9.?vec3(.232,.741,.974):frame.rgb;
      }else if(layer==3.){
        // Hair shares the unused eyelid stream with the guide tangents.
        comb=direction(vec3(dot(closing,u.xyz),dot(closing,v.xyz),dot(closing,w.xyz)));
        float old=dot(tint.rgb,vec3(.29,.61,.1));
        float rate=clamp(.52+old*3.36,.43,1.55);
        vec3 hairColor=pigment.rgb*rate*(.84+.23*smoothstep(0.,190.,Q.y));
        color.rgb=mix(tint.rgb,hairColor,pigment.w);
        // Only the unsupported ends move. Identity morphs never move the
        // fitted base through the scalp on short cuts.
        float t=smoothstep(167.,244.,Q.y);
        Q.x+=t*t*paint.y*1.99;
        Q.y+=form.x*34.*t;
        Q.z+=t*t*form.z*.83;
        if(F.z>0.){
          float a=clock*1.84+paint.z*11.7+Q.z*.017;
          float sway=F.z*(.63*sin(a)+.21*sin(1.77*a+Q.x*.027)+.26*face.z);
          Q.x+=sway;
          Q.z+=sway*.49;
        }
      }else{
        // The fourth lamp component is the slow conversation envelope.
        // Keep it independent from the fast phonemes to prevent chattering
        // brows and pupils. Every sample is a pure function of film time.
        float phase=paint.z*15.7,voice=max(0.,local.a);
        float beat=sin(clock*1.32+phase)+.43*sin(clock*2.74+.71*phase);
        float interest=smoothstep(.27,1.28,beat);
        float smile=.211+.122*sin(clock*.781+phase)+interest*.064+voice*(.224+.286*interest);
        float sideSign=sign(Q.x);
        float narrow=.021+.104*smile-.026*interest+.027*mature.y-.038*face.w;
        float close=face.x+(1.-face.x)*narrow;
        float vowel=clamp(face.y,0.,.257);
        Q+=closing*close+phoneme*(vowel*1.14);
        // Saccades end on short holds, independent of head nods. Preserve
        // the wider wander of idle residents and the downwards wrist glance.
        float fixation=smoothstep(-.118,.119,sin(.926*clock+phase)+.52*sin(2.97*clock+phase));
        gaze.x=face.z*mix(1.48,1.06,voice)+(.68*fixation-.34)*(1.-face.x);
        gaze.y=face.w*2.05-.26+.22*sin(phase+clock*.96)+.21*interest;
        float side=abs(Q.x),front=smoothstep(33.,81.,Q.z);
        float jaw=smoothstep(-3.,26.,Q.y)*(1.-smoothstep(26.,81.,Q.y))*smoothstep(3.,35.,Q.z);
        float cheek=(1.-smoothstep(0.,42.,abs(Q.y-79.)))*smoothstep(11.,36.,side)*smoothstep(-.5,52.,Q.z);
        float nose=front*(1.-smoothstep(8.,22.,side))*(1.-smoothstep(7.,33.,abs(78.-Q.y)));
        float lips=front*(1.-smoothstep(24.,39.,side))*(1.-smoothstep(5.,23.,abs(42.-Q.y)));
        float orbit=(1.-smoothstep(16.,31.,abs(Q.y-111.)))*smoothstep(8.,18.,side)*(1.-smoothstep(46.,62.,side))*front;
        Q.x*=1.+form.x*jaw+form.w*cheek+mature.x*lips+.019*form.z*nose;
        Q.y+=form.y*(1.-smoothstep(0.,64.,Q.y))*smoothstep(27.,91.,Q.z);
        Q.z+=form.z*nose+24.*form.w*cheek+1.7*(paint.x-.5)*lips;
        Q.x+=orbit*mature.w*sign(Q.x);
        float corner=lips*smoothstep(5.,24.,side);
        float curl=smile*(3.49+sideSign*(paint.z-.5)*1.43);
        Q.y+=corner*(paint.y*.39+curl-.263);
        Q.x+=corner*sideSign*(smile*1.29-1.35);
        Q.z-=corner*curl*.56;
        if(layer==0.&&Q.y<61.){
          // The corners stay attached to the upper lip during a wide
          // vowel. Add a little rounding on the stressed syllable.
          float hinge=corner*smoothstep(.18,.76,-phoneme.y*.061);
          float shape=.52+.48*sin(clock*12.2+phase);
          Q.y+=12.9*vowel*hinge;
          Q.x-=sideSign*corner*shape*vowel*6.8;
          Q.z+=lips*vowel*shape*3.6;
        }
        Q.y+=cheek*smile*1.65;
        Q.z+=cheek*smile*1.25;
        float browMove=.49*sin(.71*clock+phase)+.34*beat+
          (.89+.86*sideSign*sin(phase))*interest*(.44+1.42*voice)-.51*close;
        float browArea=front*smoothstep(8.,18.,side)*(1.-smoothstep(46.,61.,side))*
           (1.-smoothstep(4.,15.,abs(Q.y-128.)));
        if(layer==0.)Q.y+=browArea*browMove;
        if(layer==1.)color.rgb=mix(tint.rgb,eyeColor.rgb,eyeColor.w);
        if(layer==4.&&F.z>-.5){
          color.rgb=mix(tint.rgb,pigment.rgb*.39,.48);
          if(F.z>.5){
            Q.y+=paint.w+(F.x-.5)*form.z*.49+browMove*(1.09-.32*F.x);
            Q.z+=.46*browMove;
          }
        }
      }
      W=vec3(dot(u,vec4(Q,1.)),dot(v,vec4(Q,1.)),dot(w,vec4(Q,1.)));
      N=direction(vec3(dot(normal,u.xyz),dot(normal,v.xyz),dot(normal,w.xyz)));
      if(position.y<46.&&layer==0.){
        ivec2 c=ivec2(3,int(seat));
        vec4 cx=texelFetch(poses,c,0),cy=texelFetch(poses,c+ivec2(1,0),0),cz=texelFetch(poses,c+ivec2(2,0),0);
        vec4 q=vec4(Q+vec3(0.,552.,7.),1.);
        float nape=1.-smoothstep(-16.,43.,position.z);
        float weight=1.-smoothstep(-37.,mix(-2.,46.,nape),position.y);
        W=mix(W,vec3(dot(cx,q),dot(cy,q),dot(cz,q)),weight);
        N=mix(N,direction(vec3(dot(normal,cx.xyz),dot(normal,cy.xyz),dot(normal,cz.xyz))),weight);
      }
      lamp=texelFetch(poses,ivec2(56,int(seat)),0).xyz-W;
      heat=local.rgb;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }
  `,fragmentShader:`
      ${nearFragment}
    uniform sampler2D spill;
    varying vec4 character,cosmetic;
    varying vec3 W,N,Q,lamp,heat,comb;
    varying vec4 color,F;
    varying vec2 gaze;
    float sq(float a){return a*a;}
    float rnd(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    float spot(vec2 p,vec2 center,float width){return 1.-smoothstep(width*.38,width,length(p-center));}
    // Longitudinal reflection along the groomed section.
    float lobe(vec3 tangent,vec3 h,float shift){
      float q=dot(tangent,h)+shift;
      return exp2(-26.*q*q);
    }
    float fibres(float x,float slope){
      float a=sin(1.42*x+.38*sin(.99*x));
      float b=sin(3.94*x-.41*sin(2.5*x));
      float c=sin(8.82*x+1.282*sin(7.91*x));
      return .43*a*(1.-smoothstep(.55,2.21,slope))+
             .49*b*(1.-smoothstep(.21,1.08,slope))+
             .26*c*(1.-smoothstep(.11,.48,slope));
    }
    vec3 cornea(vec3 lighting,vec3 v,vec3 n,vec3 localLight){
      vec2 p=F.xy-gaze-vec2(-.61*sign(Q.x),.83*F.w+.24);
      float r=length(p),a=atan(p.y,p.x+.001);
      float fibre=(.173*sin(57.*a+.65*r)+.16*sin(33.*a+2.1*cos(8.*a)))*(1.-smoothstep(.33,1.96,fwidth(r)));
      vec3 c=mix(color.rgb,vec3(.23,.106,.032),.35*(1.-smoothstep(2.1,5.,r)));
      c*=1.26+fibre-.32*smoothstep(-3.,4.,p.y);
      c*=1.-.83*smoothstep(4.82,6.17,r);
      c=mix(vec3(.002,.001,.004),c,smoothstep(2.74,3.24,r));
      float corner=smoothstep(6.9,13.48,-F.x*sign(Q.x));
      float shadow=clamp(.93-.62*smoothstep(-1.,4.,F.y-F.w)-.38*smoothstep(4.,14.,abs(F.x)),.15,1.);
      vec3 sclera=mix(vec3(.53,.453,.411),vec3(.357,.144,.131),corner);
      c=mix(c,sclera,smoothstep(5.69,6.21,r))*shadow;
      c*=clamp(lighting*.53+.42,.41,1.14);
      // A broad cool window and a sharp nearby practical reflected in
      // the corneal dome. The highlight moves past a stationary iris.
      vec3 ray=reflect(-v,n);
      float lightBar=1.-smoothstep(.046,.16,abs(ray.y-.343));
      float key=1.-smoothstep(.047,.289,abs(ray.x+.23));
      c+=vec3(.147,.276,.425)*lightBar*key*max(0.,ray.z);
      c+=heat*.822*pow(max(0.,dot(n,normalize(localLight+v))),182.);
      c+=vec3(.019,.041,.064)*spot(p,vec2(.93,2.68),4.91);
      c+=vec3(.48,.56,.56)*spot(p,vec2(-1.62,1.37)+.22*ray.xy,1.05);
      c+=vec3(.179,.21,.233)*spot(p,vec2(2.23,-1.71),.61);
      c+=color.rgb*.77*smoothstep(1.,3.8,-p.y)*(1.-smoothstep(3.82,5.66,r));
      return c;
    }
    void main(){
      ${nearTest}
      float layer=floor(color.a+.5);
      vec3 n=N*inversesqrt(max(1e-17,dot(N,N))),v=cameraPosition-W;
      float d=length(v);v/=max(.00001,d);
      vec3 base=color.rgb;
      vec3 l=normalize(vec3(-.49,.87,.52)),r=normalize(vec3(.64,.5,-.51));
      float fr=pow(max(0.,1.-max(0.,dot(v,n))),3.4);
      float dif=clamp((dot(n,l)+.27)*.79,0.,1.);
      float fill=max(dot(n,r),0.);
      float spec=max(0.,dot(n,normalize(v+l)));
      float rim=max(0.,dot(n,normalize(v+r)));
      vec2 uvSpill=vec2((W.x+192.)/384.,1.-(W.z+36.)/192.);
      vec3 bounce=texture2D(spill,clamp(uvSpill,.001,.999)).rgb;
      if(any(lessThan(uvSpill,vec2(0.)))||any(greaterThan(uvSpill,vec2(1.))))bounce=vec3(0.);
      if(W.z<-350.){
        vec2 row=abs(vec2(W.x+151.,W.z+420.));
        float salon=max(1.-smoothstep(4.,11.,abs(row.x-27.)),0.);
        bounce=vec3(.07,.112,.22)+vec3(.39,.174,.059)*salon*smoothstep(5.,13.,row.y);
      }
      vec3 ambient=mix(vec3(.109,.093,.141),vec3(.31,.37,.58),n.y*.5+.5);
      vec3 light=ambient+vec3(.69,.59,.53)*dif+vec3(.18,.32,.55)*fill+bounce*.94;
      vec3 localLight=normalize(lamp+vec3(.0001));
      float strength=clamp(max(heat.x,max(heat.y,heat.z)),0.,1.);
      light*=1.-.34*strength;
      light+=heat*(.061+.91*max(0.,dot(n,localLight)));
      vec3 gloss=vec3(1.,.82,.68)*pow(spec,31.)+vec3(.34,.72,1.21)*pow(rim,49.);
      gloss+=1.21*heat*pow(max(0.,dot(n,normalize(v+localLight))),36.);
      vec3 edge=fr*(vec3(.052,.126,.256)+bounce*.34);
      edge+=heat*fr*.187;
      vec3 lit=base*light;
      if(layer==0.){
        float a=clamp(F.w,.015,1.);
        vec2 cheek=(vec2(abs(Q.x),Q.y)-vec2(42.,79.))/vec2(24.,15.);
        float blush=exp(-dot(cheek,cheek))*smoothstep(50.,84.,Q.z);
        // The small planes that a broad, softly lit room loses first.
        // Coordinates are millimetres in skull space, including the jaw.
        float ax0=abs(Q.x),mouthY=Q.y-41.;
        float faceSide=smoothstep(48.,83.,Q.z);
        float under=exp(-.019*sq(Q.y-62.-.17*ax0)-.0058*sq(ax0-7.7));
        float nostril=exp(-.214*sq(Q.y-64.1-.17*ax0)-.074*sq(ax0-8.82));
        float groove=exp(-.071*sq(ax0-4.71)-.026*sq(Q.y-55.3));
        float chinFold=exp(-.041*sq(mouthY+12.6)-.0034*ax0*ax0);
        float temple=smoothstep(37.,70.,ax0)*smoothstep(104.,171.,Q.y);
        float brim=smoothstep(139.,177.,Q.y);
        float plane=.238*under+.337*nostril+.154*chinFold+.231*temple+.424*brim;
        base*=1.-faceSide*plane*vec3(.81,.98,1.);
        base+=.035*groove*faceSide*base;
        vec2 xy=Q.xy+Q.z*vec2(.32,.56);
        float pores=(rnd(floor(xy*3.53))-.5)*(1.-smoothstep(.51,1.85,d));
        base*=1.+pores*.095;
        base=mix(base,base*vec3(1.117,.809,.801),blush);
        base=mix(base,base*vec3(.57,.427,.46),F.y);
        vec3 lip=mix(vec3(1.,.567,.565),vec3(.787,.212,.377),cosmetic.x);
        float lipstick=max(0.,F.x);
        base=mix(base,base*lip,lipstick);
        if(d<6.){
          float ax=abs(Q.x);
          float front=smoothstep(52.,82.,Q.z);
          float old=smoothstep(.28,.92,character.x);
          float age=old*front;
          float chin=1.-smoothstep(16.,32.,abs(Q.y-26.));
          float around=smoothstep(18.,29.,ax)*(1.-smoothstep(32.,57.,ax));
          float bag=(Q.y-101.7)+9.1*(1.-sq(clamp((ax-31.)/19.,-1.,1.)));
          float naso=ax-23.2+.42*(Q.y-51.)+.008*sq(Q.y-51.);
          float fold=exp(-.274*bag*bag)*around*.22;
          fold+=exp(-.269*naso*naso)*(.5+.5*chin)*(1.-smoothstep(4.,22.,abs(Q.y-52.)))*.48;
          float trace=sin(1.56*Q.y+.0023*ax*ax+.29*sin(.45*Q.x));
          fold+=pow(max(0.,trace),6.)*(1.-smoothstep(6.,18.,abs(Q.y-144.)))*(1.-smoothstep(20.,52.,ax))*.138;
          base*=1.-age*fold;
          base*=1.-.079*age*around*exp(-.031*sq(bag-1.7));
          if(character.y>.01){
            vec2 uv=Q.xy*.32+cosmetic.w*.93;
            vec2 coin=floor(uv),dotPos=fract(uv)-.25-vec2(rnd(coin),rnd(coin+29.))*.49;
            float mask=blush+.79*front*exp(-.012*sq(Q.y-82.));
            float fleck=step(.5,rnd(coin+13.))*(1.-smoothstep(.061,.209,length(dotPos)));
            base*=1.-min(.64,mask*fleck*character.y)*(1.-smoothstep(.64,2.9,d));
          }
          float glint=1.-smoothstep(.85,2.67,abs(Q.y-36.+.003*ax*ax));
          base+=glint*lipstick*.026;
        }
        if(F.x<0.&&Q.y<93.){
          float ax=abs(Q.x),old=smoothstep(.48,.91,character.x);
          float edgeY=22.+.301*ax+.0064*ax*ax;
          float growth=1.-smoothstep(-10.,10.,Q.y-edgeY);
          float moustache=(1.-smoothstep(1.8,6.1,abs(Q.y-52.4+.162*ax)))*
            (1.-smoothstep(14.,24.,ax))*(.44+.56*smoothstep(1.,6.,ax));
          float beard=max(growth,.83*moustache)*smoothstep(-3.,10.,Q.y)*smoothstep(6.,39.,Q.z);
          float salt=rnd(floor(vec2(Q.x+Q.z*.67,Q.y+Q.z*.244)*1.75));
          float grain=(1.-smoothstep(.58,2.63,d))*(salt-.5);
          vec3 bristle=mix(vec3(.027,.016,.021),vec3(.143,.115,.109),old*(.33+.61*salt));
          float strength=-F.x*beard*(.67+grain*.64);
          base=mix(base,bristle,strength);
        }
        // The crease of a resting lip stays soft. The mouth cavity
        // already supplies its own black while someone is speaking.
        base*=1.-.85*F.z;
        // A slight wrap under the cheek, with blue return from the
        // opposite window. Keep a warm penumbra at the ear and nose.
        float bone=smoothstep(-.47,.54,dot(n,normalize(vec3(.86,.08,-.37))));
        float transmission=fr*max(0.,dot(-v,l))+.42*bone*fr;
        vec3 scatter=vec3(.091,.047,.04)*(1.-dif)+vec3(.44,.097,.05)*transmission;
        float grad=1.-.126*(1.-smoothstep(-.29,.19,dot(n,l)));
        lit=base*(light*grad+scatter);
        lit+=gloss*(.032+.061*lipstick)+edge*(.23+.14*bone);
        float occlusion=mix(a*a,a,.37*lipstick);
        lit*=mix(vec3(.153,.072,.061),vec3(1.),occlusion);
        lit*=mix(.62,1.,smoothstep(-5.,41.,Q.y));
      } else if(layer==1.)lit=cornea(light,v,n,localLight);
      else if(layer==2.)lit*=.33;
      else if(layer==3.){
        float strand=F.x+.135*sin(.109*F.y+cosmetic.y*54.)+.21*sin(.043*F.y+.33);
        float slope=fwidth(strand),stripe=fibres(strand,slope);
        vec3 fw=comb;
        fw*=inversesqrt(max(1e-19,dot(fw,fw)));
        float old=smoothstep(.49,.91,character.x);
        float gray=old*(.23+.64*smoothstep(42.,76.,abs(Q.x))*(1.-smoothstep(103.,193.,Q.y)));
        gray*=.043+.136*smoothstep(.12,.71,stripe);
        base=mix(base,vec3(.34,.32,.33),gray);
        float shift=.045+.026*stripe;
        float key=lobe(fw,normalize(v+l),shift),thin=lobe(fw,normalize(v+r),-.137);
        float practical=lobe(fw,normalize(v+localLight),shift);
        vec3 reflection=vec3(.087,.066,.056)*key*sq(dif)+vec3(.053,.07,.118)*thin*fill;
        reflection+=heat*.118*practical*max(dot(n,localLight),0.);
        lit=base*light*(1.+.57*stripe);
        lit+=(.59+.68*stripe)*(reflection+.012*gloss)+edge*.19;
        lit*=F.w;
        if(F.z<0.){
          vec2 uv=vec2(F.x*2.11,F.y*1.93);
          float clipper=(rnd(floor(uv))-.5)*(1.-smoothstep(.6,3.,d));
          vec3 nap=base*(.82+clipper*.92)+vec3(.046,.025,.021)*sq(F.z)*(.72+.67*clipper);
          lit=mix(lit,nap*light+edge*.19,-F.z);
        }
      } else if(layer==4.){
        if(F.z<-.5){
          float inside=1.-smoothstep(.08,.36,F.x);
          lit=lit*vec3(.64,.41,.51)+inside*vec3(.039,.008,.007);
          lit+=vec3(.16,.166,.177)*F.y*pow(max(0.,sin(F.x*3.14)),3.)+gloss*.071;
        }else if(F.z>.5){
          float stroke=sin((F.x-F.y*(.031+.114*F.x))*173.);
          lit*=.94+.39*stroke+.31*abs(F.y-.5);
          lit+=light*vec3(.061,.038,.03)*(1.-smoothstep(.0,.28,F.x));
        }else lit*=.42;
      }
      else if(layer==5.)lit+=.58*gloss+edge;
      else if(layer==7.||layer==8.)lit=base*(light+.084)+.65*gloss+edge*.84;
      else lit=base*1.63;
      float haze=1.-exp(-.000016*d*d);
      gl_FragColor=vec4(mix(lit,vec3(.043,.063,.13),haze),1.);
    }
  `
 });
}
