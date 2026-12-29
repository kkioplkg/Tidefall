// Bounce, near occlusion and daylight visibility come from the metric street,
// including the exhibits and the shades around each lamp. Only their intensity
// and colour change as the sun passes the two public entrances.
import {shoeShadows} from './neighbours.js';
import {lightField} from '../lumen/field.js';
import {terrazzo} from '../portico/terrazzo.js';
import {X,N,S} from './floor.js';
import data from './ember.json' with {type:'json'};
const response=`
    float near=1.-.897*smoothstep(.025,.951,roomLight.x);
    float space=clamp(roomLight.y,0.,1.);
    float spill=roomLight.w;
    float arcadeLamp=.549+.451*lampFraction;
    bool floorTile=p.y>4.607&&p.y<4.637&&N.y>.99;
    if(kind==2.){
        col=c*(.647+.344*lampFraction);
    }else if(kind==15.){
        col=c*vec3(.87,.69,.491)*(.71+.29*max(.0,N.y));
    }else{
        // The large, neutral roof diffuser gives different colour separation
        // from the small amber globes and nickel joints below it.
        float passOut=clamp(.026+.249*space+.81*spill,.038,.947);
        float indoors=1.-smoothstep(.083,.461,spill);
        float br=kind==3.?1.:kind==10.?.39:kind==0.?.137:.052;
        float top=smoothstep(8.22,12.73,p.y);
        vec3 china=vec3(.184,.158,.129)*(.494+.961*space);
        vec3 outside=(sky*.61+key*.315)*(.038+spill*1.174);
        vec3 lamps=vec3(1.,.669,.372)*arcadeLamp*(roomLight.z*(floorTile?3.447:2.827)+.049);
        vec3 lampTint=mix(vec3(1.,.83,.739),vec3(.612,.863,1.099),top);
        vec3 inside=(china+outside+lamps*lampTint)*c;
        inside+=vec3(1.,.636,.359)*(.164*F+.028)*arcadeLamp*roomLight.z;
        inside+=c*br*(.081+.258*F+roomLight.z*.893)*vec3(1.,.788,.514);
        float shine=pow(.5+.5*cos(8.1*R.x-5.36*R.y+3.7*R.z),12.);
        inside+=br*shine*c*vec3(.311,.216,.168)*arcadeLamp;
        col=(col*passOut+inside*(1.042-.541*passOut))*near;
        if(floorTile){
           vec2 delta=p.xz+vec2(306.1,496.07);
           vec2 uv=(delta.xy+vec2(-delta.y,delta.x))*1.476;
           vec2 bw=min(fract(uv),1.-fract(uv));
           vec2 fw=max(fwidth(uv),vec2(.0005));
           float h=max(fw.x,fw.y),fine=1.-smoothstep(.012,.079,h);
           float salt=(h2(floor(uv*94.))-.5)*fine;
           float veins=sin(delta.x*5.741+delta.y*1.174+sin(delta.y*2.08)*1.461);
           float a=smoothstep(.0,.007+min(fw.x,fw.y)*.573,min(bw.x,bw.y));
           float weather=.869+.141*a+.103*(h2(floor(uv))-.5)+.022*veins+.122*salt;
           col*=weather;
        }
    }
`;
export function irisGlaze(context){
   if(!context.scene)return;
   const {scene,clock}=context;
   const mat=context.towerMaterial(scene.userData.solar,clock);
   mat.uniforms.pool=context.building.uniforms.pool;
   mat.fragmentShader=mat.fragmentShader.replace('vec3(0.)),.875);','vec3(0.)),.8125);');
   const field=lightField(data,mat,response);
   const objects=[];
   function receive(m,o){
      if(!m?.isMesh)return;
      objects.push(m);
      if(!o.panel&&!o.motion&&!o.kinetic)field.receive(m)
   }
   function polish(people={}){
      const extent=(x,y,z)=>Math.min(1,Math.max(5.64-Math.abs(x-X),Math.min(6.34-Math.abs(z+488.43),x+324.1)),(z-N+6.48)*.143,(S+6.48-z)*.143,(15.6-y)*.471);
      return terrazzo(scene,mat,objects,people,{layer:26,extent,title:'Passage Iris'})
   }
   return {field,receive,polish,shoes:shoeShadows(mat)}
}
