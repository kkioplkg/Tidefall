// Eight domestic circuits, sharing the imported apartment's baked
// occlusion and automatic dimmer. Each vertex stores its two strongest
// circuits. No per-pixel light loop and no new Three point lights.
import * as T from 'three';
const zones=[0,1,2,3,3,4,4,4,5,6,6,6,6,7,7,3];
const names=['客厅吊灯','阅读灯','书桌灯','餐桌吊灯','厨房灯','玄关灯','卧室灯','露台壁灯'];
const {abs,max,min,exp}=Math;
function connect(o,inv,lamps){
 const {position}=o.geometry.attributes;
 const data=new Uint8Array(position.count*3),fixed=o.userData.circuit;
 const point=new T.Vector3(),local=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);
 const lights=new Float64Array(names.length);
 const bulb=o.name==='House_Lamp';
 for(let j=0;j<position.count;j++){
    if(fixed!=null){
       data[j*3]=data[j*3+1]=fixed;
       continue
    }
    point.fromBufferAttribute(position,j).applyMatrix4(local);
    const {x,y,z}=point;
    lights.fill(0);
    for(let i=0;i<lamps.length;i++){
       const at=lamps[i],k=zones[i]??1;
       const u=x-at[0],v=y-at[1],w=z-at[2];
       const d=.081+u*u+v*v+w*w;
       // Prevent a nearby fixture from shining straight through a wall.
       const cross=(x< -3.02&&z>0)!==(k===6)||(z<-.05)!==(k===7);
       lights[k]+=(cross?.024:1)*(bulb?1:at[3])/(d*d)
    }
    let a=0,b=1;
    if(lights[b]>lights[a]){a=1;b=0}
    for(let k=2;k<8;k++){
       if(lights[k]>lights[a]){b=a;a=k}
       else if(lights[k]>lights[b])b=k
    }
    data[j*3]=a;data[j*3+1]=b;
    data[j*3+2]=bulb?0:Math.round(255*lights[b]/max(.0000001,lights[b]+lights[a]))
 }
 o.geometry.setAttribute('circuits',new T.BufferAttribute(data,3))
}

function dimmer(material,levels,paper){
 const reveal=/^Willow_(Stone|Joinery|Weave|Gilding|Plaster)$/.test(material.name);
 const original=material.onBeforeCompile,emitter=material.name==='Willow_Lamp';
 const oldKey=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>oldKey+'/linn-27/'+material.name;
 material.onBeforeCompile=function(shader,renderer){
    original.call(this,shader,renderer);
    if(!shader.uniforms.homeNight)throw Error('Willow material '+material.name+' has no interior light map');
    shader.uniforms.houseSet=levels;
    shader.uniforms.paperCentre=paper;
    shader.vertexShader=`
       attribute vec3 circuits;
       uniform float houseSet[8], homeNight;
       varying float localLight;
       varying vec4 paperRay;
       uniform vec3 paperCentre;
       float branchLevel(float key){
          float v=houseSet[int(key)];
          return v<0.0 ? homeNight : v;
       }
    `+shader.vertexShader.replace('#include <begin_vertex>',`
       #include <begin_vertex>
       paperRay=vec4((modelMatrix*vec4(position,1.)).xyz-paperCentre,branchLevel(2.));
       localLight=mix(branchLevel(circuits.x),branchLevel(circuits.y),circuits.z/255.);
    `);
    let frag=shader.fragmentShader;
    if(!frag.includes('vec4 wid=wick;'))throw Error('Missing Willow lighting stage');
    const adjust=emitter?`
       totalEmissiveRadiance*=(.044+2.833*localLight)/(.044+2.833*homeNight);
       // Folded paper softens the source, especially near the bindings.
       if(dot(paperRay.xyz,paperRay.xyz)<.089)
          totalEmissiveRadiance*=.54-.425*abs(paperRay.y);
    `:'';
    frag=frag.replace('vec4 wid=wick;',adjust+'vec4 wid=wick;')
       .replace('*homeNight*(.027','*localLight*(.027')
       .replace('*homeNight*wid.z','*localLight*wid.z');
    // The exposed sash and the curtain receive spill from the same
    // circuit as the shade. The falloff ends before the next bay.
    if(reveal)frag=frag.replace('#include <opaque_fragment>',`
       vec3 ray=paperRay.xyz;
       float d2=dot(ray,ray);
       if(d2<2.89&&paperRay.w>.001){
          float facingPaper=max(0.,dot(normal,mat3(viewMatrix)*-ray)*inversesqrt(d2+.012));
          float reach=(1.-smoothstep(.891,2.89,d2))*smoothstep(-.53,-.188,ray.z);
          float spill=paperRay.w*reach*(.18+facingPaper)*.412/(.19+d2);
          outgoingLight+=diffuseColor.rgb*vec3(1.,.461,.146)*spill;
       }
       #include <opaque_fragment>`);
    shader.fragmentShader='varying float localLight; varying vec4 paperRay;\n'+frag
 };
 material.needsUpdate=true
}
const groupState=(k,n)=>k?.roomLights?.[n];
export function domesticLights(p){
 const h=p.willow,root=h.root;
 const lights=[...h.lights,[-2.067,1.438,4.542,1.214,.11]];
 const all=new Set(),values=new Float32Array(8).fill(-1);
 const levels={value:values};
 root.updateWorldMatrix(true,true);
 const inv=new T.Matrix4().copy(root.matrixWorld).invert();
 root.traverse(o=>{
    if(!o.isMesh)return;
    connect(o,inv,lights);
    for(const m of Array.isArray(o.material)?o.material:[o.material])all.add(m)
 });
 const paper={value:root.getObjectByName('Ferry light').getWorldPosition(new T.Vector3())};
 for(const mat of all)if(mat.name!=='Willow_Glass')dimmer(mat,levels,paper);
 const target=n=>groupState(p.kept,n)>0?1:groupState(p.kept,n)<0?0:-1;
 const effective=n=>target(n)>=0?target(n):base;
 let base=0,previous=-999,last=0;
 p.ticks.push((c,t)=>{
    if(!h.root.visible)return;
    const auto=.088+.912*min(1,max(0,(.741-c.light+.228*c.rain)*1.897));
    base=h.state.lamp==='on'?1:h.state.lamp==='off'?0:auto;
    const dt=abs(previous-c.t)>6||t<last?2:Math.max(0,t-last),f=1-exp(-dt*11);
    previous=c.t;last=t;
    for(let n=0;n<8;n++){
       const next=target(n);
       if(next<0){values[n]=-1;continue}
       let from=values[n]<0?base:values[n];
       values[n]=from+(next-from)*f
    }
 });
 const change=n=>{
    const manual=groupState(p.kept,n);
    if(manual===1)return -2;
    if(manual===-1)return 2;
    if(Math.abs(manual)===2)return 0;
    return base>.4?-1:1
 };
 function prompt(n){
    const next=change(n);
    return names[n]+'　·　'+(next<0?'关灯':next>0?'开灯':'跟随总灯')
 }
 function toggle(n,k,say){
    const next=change(n);
    if(!Array.isArray(k.roomLights))k.roomLights=Array(8).fill(0);
    k.roomLights[n]=next;
    say(names[n]+(next>0?'亮了。':next<0?'熄了。':'随总灯明暗。'),2610)
 }
 function clear(){
    if(p.kept)delete p.kept.roomLights;
    values.fill(-1)
 }
 return {prompt,toggle,clear,values,effective}
}
