import * as T from 'three'
import {metal,tau} from './north-engine.js'

export const origin={x:-233.6,y:16.316,z:-607.72},deck=1.196,level=1.506,front=-.379
export const coal=0x121d2a,iron=0x283748,gun=0x415368,teal=0x246273,
  brass=0xf4b758,amber=0xd27534,rust=0x884029,wine=0x8e3239,
  copper=0xc86a3f,copperHi=0xf89455,tin=0x778e9c,steel=0xb8ced1,
  ivory=0xffe1b0,milk=0xf3dab1,leather=0x723828,lime=0x6ad6cb
export const wire=31,paint=32,cloth=33,hide=34,water=35,glazing=36,tape=37
const {sin,cos}=Math

// A folded channel along a cylindrical guard. Ends are closed so the
// depth can be seen looking back down the gallery.
export function hood(h,x,y,z,r,R,w,a,b,c,n=22){
  const rows=Array.from({length:n+1},(_,i)=>{
    const t=a+(b-a)*i/n
    return [[r,-1],[R,-1],[R,1],[r,1],[r,-1]].map(([u,s])=>[x+u*cos(t),y+u*sin(t),z+s*w*.5])
  })
  h.skin(rows,c,paint)
  for(const row of [rows[0],rows[n]])h.q(row[0],row[1],row[2],row[3],c,paint)
}

export function bolt(h,x,y,z,r,c=brass){
  h.disk(x,y,z,r,r*.602,c,metal,6)
}
export function plate(h,x,y,z,w,d,t,cut,c,top=c){
  const u=w*.5,v=d*.5,a=cut
  const loop=[[-u+a,-v],[u-a,-v],[u,-v+a],[u,v-a],[u-a,v],[-u+a,v],[-u,v-a],[-u,-v+a]]
  h.podium(loop.map(([p,q])=>[p+x,q+z]),y,t,c,top,paint,coal)
}

// Twisted lays follow a common transported frame. Individual metal strands
// remain visible around the sheave, through the guides and into the ferrule.
export function hawser(h,points,r,steps,turns,palette){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  const {normals,binormals}=path.computeFrenetFrames(steps,false)
  const track=path.getSpacedPoints(steps)
  for(let j=0;j<palette.length;j++){
    const rows=track.map((p,i)=>{
      const t=tau*(j/palette.length+turns*i/steps)
      const center=p.clone().addScaledVector(normals[i],r*.585*cos(t)).addScaledVector(binormals[i],r*.585*sin(t))
      return Array.from({length:6},(_,k)=>{
        const a=tau*k/5
        return center.clone().addScaledVector(normals[i],r*.46*cos(a)).addScaledVector(binormals[i],r*.46*sin(a)).toArray()
      })
    })
    h.skin(rows,palette[j],wire)
  }
}

export function surface(transparent=false){
  return new T.ShaderMaterial({
    side:T.DoubleSide,transparent,depthWrite:!transparent,forceSinglePass:true,
    uniforms:{datum:{value:new T.Vector3(origin.x,origin.y,origin.z)}},
    vertexShader:`
      uniform vec3 datum;
      attribute vec4 tintSlot;
      varying vec3 p;
      varying vec4 coat;
      void main(){
        p=mat3(modelMatrix)*position+(modelMatrix[3].xyz-datum);
        coat=tintSlot;
        gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
      }
    `,
    fragmentShader:`
      varying vec3 p;
      varying vec4 coat;
      uniform vec3 datum;
      float shade(vec2 q,vec2 size,float fade){
        return smoothstep(0.,fade,length(max(abs(q)-size,vec2(0.))));
      }
      vec3 lamp(vec3 light,vec3 power,vec3 albedo,vec3 n,vec3 eye,float gloss){
        vec3 ray=light-p;
        float d=dot(ray,ray);
        vec3 l=normalize(ray);
        float dLambert=max(0.,dot(n,l));
        float m=max(0.,dot(n,normalize(eye+l)));
        float shine=.23*pow(m,27.)+.73*pow(m,113.);
        return power*((.054+.917*dLambert)*albedo+shine*gloss*(.132+.572*albedo))/(.813+.71*d);
      }
      void main(){
        vec3 ray=cameraPosition-datum-p;
        float far=length(ray);
        vec3 eye=ray/far;
        vec3 n=normalize(cross(dFdx(p),dFdy(p)));
        vec3 refl=reflect(-eye,n);
        float frost=pow(clamp(1.-abs(dot(n,eye)),0.,1.),3.);
        float slot=floor(coat.w+.5);
        vec3 dye=coat.rgb;
        float polish=slot==31.?1.25:slot==32.?.41:slot==33.?.11:slot==34.?.258:slot==37.?.25:.92;
        if(slot==33.||slot==34.||slot==37.){
          vec2 coord=vec2(p.x,p.z-.64*p.y);
          float weave=sin(coord.x*741.)*cos(coord.y*492.);
          dye*=1.+.143*weave*(1.-smoothstep(.002,.005,length(fwidth(coord))));
          if(slot==33.){
            vec2 mark=(p.xz-vec2(-1.509,-.63))*vec2(8.,16.);
            float stain=length(mark)+.193*sin(27.*mark.x+16.*mark.y);
            dye*=.46+.54*smoothstep(.48,.96,stain);
          }
        }
        vec3 c=dye*vec3(.147,.203,.289)*(.913+.35*n.y-.42*n.z);
        // The hood strip is a continuous source rather than a point over
        // the centre. Its falloff follows the span of the physical diffuser.
        c+=lamp(vec3(clamp(.78*p.x,-1.13,1.13),2.713,-.347),vec3(2.296,1.516,.844),dye,n,eye,polish);
        c+=lamp(vec3(2.619,3.172,-1.084),vec3(1.51,1.18,.863),dye,n,eye,polish);
        c+=lamp(vec3(-2.84,2.13,-1.71),vec3(.313,.778,1.215),dye,n,eye,polish);
        float strip=pow(max(0.,1.-abs(refl.y-.352)),31.);
        c+=polish*(vec3(.152,.331,.468)*frost+vec3(.294,.221,.144)*strip)*(.27+dye);
        float alpha=1.;
        if(slot==35.)c=dye*(.63+.47*abs(refl.z))+.36*strip+vec3(.093,.272,.333)*frost;
        if(slot==36.){
          c=.18*c+vec3(.122,.297,.406)+vec3(.53,.71,.817)*frost+.43*strip;
          alpha=.156+.561*frost+.239*strip;
        }
        if(slot==13.)c=dye;
        if(p.y>=1.192&&p.y<1.231&&n.y>.741){
          c*=.36+.64*shade(p.xz-vec2(0.,-.379),vec2(.463,.146),.14);
          c*=.35+.65*shade(p.xz-vec2(1.813,-.394),vec2(.062),.083);
          c*=.39+.61*shade(p.xz-vec2(-1.273,-.659),vec2(.386,.112),.097);
          c*=.57+.43*shade(p.xz-vec2(0.,.195),vec2(1.593,.321),.183);
          c*=.69+.31*shade(vec2(abs(p.x)-1.148,p.z+.379),vec2(.128,.093),.103);
        }
        if(p.y<1.13)c*=.582+.204*smoothstep(.211,1.13,p.y);
        gl_FragColor=vec4(mix(c,vec3(.042,.061,.113),1.-exp(-max(0.,far-8.)*.00073)),alpha);
      }
    `
  })
}
