import * as T from 'three';
import leda from '../assets/workshop/leda.model.json';
import reply from '../assets/workshop/reply.model.json';
import {foundry} from './workshop.js';
import {homeX as x,homeY as y,homeZ as z,pivot,sill,quietHands} from './drawer-plan.js';

// Grain follows the wood even when the slides move. The actual opal globe,
// silk diffuser and the light falling on the bed all share one circuit.
function patina(mesh,source,heat,isHand=false){
 const material=mesh.material;
 material.uniforms.heat=heat;
 material.vertexShader='uniform float heat; varying vec3 grain; varying float sawn;\n'+material.vertexShader;
 material.fragmentShader='varying vec3 grain; varying float sawn;\n'+material.fragmentShader;
 const test=k=>{
    const item=source.materials.find(row=>row[0]===k);
    if(!item)throw Error('No pigment '+k);
    return 'distance(pigment,vec3('+item.slice(1,4).map(n=>n.toFixed(6)).join(',')+'))<0.0001'
 };
 const finish=isHand?`
    grain=position; sawn=finish.x>.46?1.:0.;
 `:`
    grain=position;
    sawn=(${['oak','rail','curl','mahogany','burnish'].map(test).join(' || ')})?1.:0.;
    if(${test('glacier')})base=mix(vec3(.361,.642,.97),vec3(.905,.916,.792),heat);
    if(${test('motherPearl')})base=mix(vec3(1.,.945,.793),vec3(.986,.943,.783),heat);
    detail.z*=heat;
 `;
 material.vertexShader=material.vertexShader.replace('detail=finish;','detail=finish;'+finish);
 const surface=isHand?`
    if(sawn>.5){
       vec2 st=vec2(grain.z*.948+grain.x*.431+grain.y*.163,grain.y-grain.z*.266)*5090.;
       float k=1.-smoothstep(.25,3.8,max(fwidth(st.x),fwidth(st.y)));
       c*=1.+.055*k*(sin(st.x+sin(st.y*.11))+.53*cos(st.y));
    }
 `:`
    if(sawn>.5){
       float h=grain.y+.0016*sin(grain.x*43.+grain.z*32.);
       float a=474.*(h+.006*sin(5.*grain.x+grain.z*7.+16.*h));
       float p=sin(a+.621*sin(a*.315)+.67*sin(12.*grain.x+41.*grain.z+54.*h));
       float q=4617.*h+.57*p;
       float light=.078*p+.061*sin(2.57*a+4.*h)+.044*cos(q)*(1.-smoothstep(.47,3.25,fwidth(q)));
       c*=1.+light*(1.-smoothstep(.423,2.13,fwidth(a)));
    }
 `;
 material.fragmentShader=material.fragmentShader.replace('float d=distance(wp,cameraPosition);',
   surface+'float d=distance(wp,cameraPosition);');
}
export function bedside(o,scene){
 const state=quietHands(),heat={value:1};
 const craft=foundry(leda,{origin:[x,y+.64,z],key:[-.118,.618,-.083],fill:[.631,1.572,1.174],
    name:'Leda · The night drawer',lampSize:.476,ambient:[.171,.226,.265],strength:1.11});
 const hand=foundry(reply,{origin:[x,y+sill,z+pivot],key:[-.118,.753,-.504],fill:[.393,.826,.666],
    name:'Rowan · South Quay',lampSize:.416,ambient:[.263,.276,.278],strength:1.13});
 patina(craft.links.Frame,leda,heat);
 patina(hand.links.Frame,reply,heat,true);
 o.group.add(craft.group,hand.group);
 const {Carriage,BellPull}=craft.links;
 const home=BellPull.position.y;
 const watt=o.uniforms.watts.value[1],bulb=watt.clone();
 const amber=new T.Vector3(1.819,1.024,.443),window=new T.Vector3(.242,.396,.593);
 const shade=new T.Vector3(.287,.452,.643),moon=new T.Vector3(.61,1.032,1.683);
 // Opening M or Q suspends redraw. Restore the physical joints immediately
 // so that the closed cabinet is already in place under the chart.
 const restore=()=>{Object.assign(state,quietHands());tick(0,{x,y,z})};
 // A private recollection for this visit. No quest flag, save or unlock.
 let blue=false,cuff=false,told=false,opened=false;
 function notice(index,lit){opened=true;if(index===2&&!lit)blue=true;if(index===4)cuff=true}
 function recollect(){if(!told&&blue&&cuff){told=true;return true}return false}
 scene.userData.bedside={...craft,hand,state,restore,notice,recollect,get opened(){return opened}};
 function tick(t,p){
    const close=Math.hypot(p.x-x,p.y-y-.593,p.z-z)<29;
    craft.group.visible=close;hand.group.visible=close&&state.visible;
    // Restore the bulb even when closing the map directly from the detail.
    const flash=state.lamp;
    watt.copy(bulb).multiplyScalar(flash);
    heat.value=flash;
    if(!close)return;
    Carriage.position.z=state.extension;
    BellPull.position.y=home-.029*state.chain;
    BellPull.rotation.z=state.pendulum;
    if(state.visible){
       hand.group.position.set(x+state.dx,y+sill+state.dy,z+pivot+state.dz);
       hand.group.rotation.set(state.press,0,0);
    }
    const u=craft.uniforms;
    u.day.value.copy(moon).lerp(window,flash);
    u.tungsten.value.copy(amber).multiplyScalar(flash);
    u.ambient.value.copy(shade).multiplyScalar(1.-flash*.51);
    hand.uniforms.day.value.copy(u.day.value).multiplyScalar(1.357);
    hand.uniforms.tungsten.value.copy(u.tungsten.value);
 }
 tick(0,{x,y,z});
 return tick
}
