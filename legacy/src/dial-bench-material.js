import * as T from 'three'
import {datum} from './dial-bench-motion.js'

// The two practicals are in the resident lighting rig as well. Work in
// bench coordinates to keep the fine grain stable at a 600 m world offset.
export function taskLight(){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{origin:{value:new T.Vector3(datum.x,datum.y,datum.z)},test:{value:0}},
    vertexShader:`
      attribute vec4 tintSlot;
      uniform vec3 origin;
      varying vec4 paint;
      varying vec3 v,local;
      void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        v=mat3(modelMatrix)*position+(modelMatrix[3].xyz-origin);
        local=position;
        paint=tintSlot;
        gl_Position=projectionMatrix*viewMatrix*w;
      }
    `,
    fragmentShader:`
      varying vec4 paint;
      varying vec3 v,local;
      uniform vec3 origin;
      uniform float test;
      float pad(vec2 at,vec2 size,float feather){
        vec2 u=max(abs(at)-size,vec2(0.));
        return smoothstep(0.,feather,length(u));
      }
      vec3 shade(vec3 ray,vec3 rgb,vec3 n,vec3 eye,float gloss,vec3 dye){
        float d=dot(ray,ray);
        vec3 l=normalize(ray);
        float diffuse=.057+.939*max(0.,dot(n,l));
        float mid=max(dot(n,normalize(l+eye)),0.);
        float bright=pow(mid,39.)*.233+pow(mid,117.);
        return rgb*(diffuse*dye+bright*gloss*(.155+dye*.593))/(.545+d*.734);
      }
      void main(){
        // A constant slot can drift by an ulp under perspective interpolation.
        float slot=floor(paint.w+.5);
        vec3 pigment=paint.xyz;
        vec3 eye=cameraPosition-origin-v;
        float distanceToEye=length(eye);
        eye/=distanceToEye;
        vec3 n=normalize(cross(dFdx(v),dFdy(v)));
        float f=pow(clamp(1.-abs(dot(n,eye)),0.,1.),3.);
        if(slot==3.){
          float wave=418.*(local.y*.774+local.z)+sin(local.x*17.+local.y*3.)*1.47;
          float grain=.137*sin(wave)+.041*cos(wave*4.31);
          pigment*=1.+grain*(1.-smoothstep(.81,2.94,fwidth(wave)));
        }
        float gloss=slot==2.?.88:slot==3.?.338:slot==5.?.072:1.24;
        vec3 fill=vec3(.176,.253,.376)*(.87+.38*n.y-.27*n.z);
        vec3 c=fill*pigment;
        c+=shade(vec3(.57,1.933,-.07)-v,vec3(1.93,1.25,.621),n,eye,gloss,pigment);
        c+=shade(vec3(-1.32,2.2,1.48)-v,vec3(.29,.962,1.27),n,eye,gloss,pigment);
        c+=shade(vec3(0.,1.264,-.094)-v,test*vec3(.245,.37,.381),n,eye,gloss,pigment);
        vec3 r=reflect(-eye,n);
        float line=pow(max(0.,1.-abs(r.y-.478)),22.);
        c+=gloss*(vec3(.201,.316,.482)*f+vec3(.23,.189,.112)*line)*(.35+pigment);
        if(slot==8.||slot==21.){
          float k=slot==21.?test:0.;
          float caustic=.33+.61*pow(abs(r.z),5.)+.29*max(0.,-n.y);
          c=c*.503+pigment*caustic*(.55+1.31*k);
          float core=1.-smoothstep(.031,.16,length(local.xy));
          c+=vec3(1.,.698,.344)*k*(.195+.342*core+.516*line);
        }
        if(slot==22.)c=paint.rgb*(.391+3.52*test);
        if(slot==13.)c=paint.rgb;

        // Finite contact shadows for the bed, the lamp flange and the
        // instruments on the worktop. No extra shadow or refraction pass.
        if(v.y>.976&&v.y<.988&&n.y>.82){
          vec2 p=v.xz;
          c*=.31+.69*pad(p-vec2(.052,.033),vec2(.378,.161),.082);
          c*=.48+.52*pad(p-vec2(-.594,-.095),vec2(.044),.082);
          c*=.59+.41*pad(p-vec2(.99,.136),vec2(.081),.086);
          c*=.57+.43*pad(p-vec2(-1.24,.052),vec2(.302,.18),.116);
        }
        if(v.y<.113)c*=.34+.66*smoothstep(0.,.178,v.y);
        if(v.y<.916&&v.z<.214)c*=.89-.28*smoothstep(.357,.94,v.y);
        gl_FragColor=vec4(mix(c,vec3(.044,.059,.111),1.-exp(-max(0.,distanceToEye-9.)*.00066)),1.);
      }
    `
  })
}
