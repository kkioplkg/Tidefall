import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {portrait,complexion} from './faces.js';
import {outfit,dyes,fabric} from './wardrobe.js';
import {FASTEN,SHORT,SCARF,SLEEVE,VEST,NO_INK} from './wardrobe-looks.js';
import {identity} from './profiles.js';

const {PI,sin,cos,hypot,min,max,sqrt,acos,atan2}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x));
const rows=58,slots=4*rows;

// Chair heights are measured from the floor, not sea level.
export const crew=[
  ['gaze',7,5,.509,1.043,-7.081,.61,1.032,.47,SCARF,0x426777,0x1a222f,0xeaac62],
  ['wave',0,2,1.317,1.052,-6.498,1.581,.966,0,SLEEVE,0xb74346,0x244253,0xffbd65],
  ['rail',4,4,-1.417,1.027,-6.061,-1.729,.963,0,SCARF|NO_INK,0xe1a959,0x263744,0xbb3239],
  ['watch',1,7,.517,1.246,-4.535,1.678,1.017,.493,VEST,0x37364b,0x364451,0xe9dbc7],
  ['book',2,0,-.536,1.246,-4.091,-1.607,.949,.493,SHORT|FASTEN,0x366272,0x2e2532,0xe1c19a],
  ['rest',6,6,-.544,1.246,-3.267,-1.428,.985,.493,SCARF|SHORT,0x714651,0x31304a,0xc3a87b],
  ['helm',3,3,.016,1.539,3.056,.013,.998,0,FASTEN|SLEEVE,0x18283d,0x19202a,0xe8dccc]
].map(([role,style,hair,x,y,z,yaw,size,seat,cut,shell,leg,accent],i)=>({
  i,role,style,hair,x,y,z,yaw,size,seat,cut,shell,leg,accent,
  head:new T.Vector3(x,y+(seat?seat+.786:1.364),z)
}));

// Keep the medium street cut throughout the boat. Only the two hands
// use the near mesh, so grasping the rail still has individual fingers.
function travelWear(style){
  const parts=[outfit(style,1),outfit(style,0)],data={},indices=[];
  for(const key of Object.keys(parts[0].attributes))data[key]=[];
  parts.forEach((g,fine)=>{
    const attr=g.attributes,ids=new Int32Array(attr.position.count).fill(-1);
    for(let i=0;i<ids.length;i++){
      const bone=attr.tailor.getX(i);
      if(+(bone===9||bone===15)!==fine)continue;
      ids[i]=data.position.length/3;
      for(const key in data){
        const {array,itemSize}=attr[key],start=i*itemSize;
        for(let j=0;j<itemSize;j++)data[key].push(array[start+j]);
      }
    }
    for(let i=0;i<g.index.count;i+=3){
      const a=ids[g.index.getX(i)],b=ids[g.index.getX(i+1)],c=ids[g.index.getX(i+2)];
      if(a>=0&&b>=0&&c>=0)indices.push(a,b,c);
    }
  });
  const g=new T.BufferGeometry();
  for(const key in data){
    const src=parts[0].attributes[key];
    g.setAttribute(key,new T.BufferAttribute(new src.array.constructor(data[key]),src.itemSize));
  }
  parts.forEach(part=>part.dispose());
  g.setIndex(indices);return g;
}

// Two batches, sharing an affine pose table. The window frame, the arm
// reaching for the wheel, and the ship all inherit the same tidal rotation.
export function launchCrew(boat){
  const values=new Float32Array(crew.length*slots);
  const poses=new T.DataTexture(values,rows,crew.length,T.RGBAFormat,T.FloatType);
  poses.minFilter=poses.magFilter=T.NearestFilter;
  const faces=complexion(poses),cloth=fabric(poses);
  const recolor=(base,k,code)=>new T.Color(code).toArray(values,base+192+4*k);
  const pigments=faces.uniforms.identityMap.value;
  for(const r of crew){
    const k=r.i*slots;
    dyes(values,k+192,r.style,80+r.i);
    values[k+195]=r.cut;
    recolor(k,0,r.shell);recolor(k,1,r.accent);recolor(k,2,r.leg);recolor(k,4,r.accent);
    if(r.role==='helm')recolor(k,3,0xdbac68);
    if(r.role==='watch')recolor(k,3,0x3c4356);
    if(r.role==='rail'||r.role==='wave')recolor(k,3,r.accent);
    pigments.image.data.set(identity([83,91,92,88,77,96,94][r.i]),24*r.i);
  }
  function batch(material,name,build){
    const offsets=[0];
    const parts=crew.map(r=>{
      const g=build(r);
      offsets.push(offsets.at(-1)+g.index.count);
      g.setAttribute('seat',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(r.i),1));
      return g;
    });
    const g=mergeGeometries(parts),mesh=new T.Mesh(g,material);
    for(const part of parts)part.dispose();
    mesh.name='STARLING · '+name;
    g.boundingSphere=new T.Sphere(new T.Vector3(0,2,-1.8),6.31);
    boat.add(mesh);mesh.visible=false;
    const source=g.index.array.slice();
    g.index.setUsage(T.DynamicDrawUsage);
    let old=0;
    return (mask,spill)=>{
      mesh.visible=mask!==0;
      if(!mesh.visible)return;
      material.uniforms.spill.value=spill||null;
      if(mask===old)return;
      old=mask;
      // The bodies never leave their seats, so visibility changes rarely.
      // Compact only on a mask change and leave the heavy vertex data alone.
      let count=0;
      for(let i=0;i<crew.length;i++)if(mask&(1<<i)){
        const part=source.subarray(offsets[i],offsets[i+1]);
        g.index.array.set(part,count);
        count+=part.length;
      }
      g.index.clearUpdateRanges();g.index.addUpdateRange(0,count);
      g.index.needsUpdate=true;
      g.setDrawRange(0,count);
    };
  }
  const dress=batch(cloth,'Tailoring',r=>travelWear(r.style));
  const gaze=batch(faces,'Passengers',r=>portrait(r.style,1,{hair:r.hair}));
  const bones=Array.from({length:16},()=>new T.Matrix4());
  const base=new T.Matrix4(),euler=new T.Euler(),scale=new T.Vector3();
  const pt=new T.Vector3(),dir=new T.Vector3(),facing=new T.Vector3(),viewer=new T.Vector3();
  const hand=new T.Vector3(),shoulder=new T.Vector3(),elbow=new T.Vector3(),pole=new T.Vector3();
  const inv=new T.Matrix4(),twist=new T.Matrix4(),rot=new T.Quaternion(),delta=new T.Vector3(),down=new T.Vector3(0,-1,0);
  function joint(i,parent,x,y,z,rx=0,ry=0,rz=0){
    return bones[i].makeRotationFromEuler(euler.set(rx,ry,rz,'YXZ')).setPosition(x,y,z).premultiply(parent);
  }
  // Analytical two-link solve in shoulder coordinates. The brass wheel and
  // the gunwale remain fixed relative to the fingers as the passenger sways.
  function reach(chest,b,s,w,rx,ry,rz,raised=false){
    shoulder.set(w*s,446,1);
    dir.subVectors(hand,shoulder);
    const length=clamp(dir.length(),80,571.7);
    dir.normalize();
    hand.copy(shoulder).addScaledVector(dir,length);
    const along=(310*310-262*262+length*length)/(2*length);
    pole.set(s*(raised?1.43:.617),raised?-1.34:-.44,raised?-.752:-1);
    pole.addScaledVector(dir,-dir.dot(pole)).normalize();
    elbow.copy(shoulder).addScaledVector(dir,along).addScaledVector(pole,sqrt(max(0,310*310-along*along)));
    function limb(i,a,z){
      rot.setFromUnitVectors(down,delta.subVectors(z,a).normalize());
      bones[i].makeRotationFromQuaternion(rot).setPosition(a).premultiply(chest);
    }
    limb(b+3,shoulder,elbow);limb(b+4,elbow,hand);
    bones[b+4].multiply(twist.makeRotationY(s*-.71));
    joint(b+5,chest,hand.x,hand.y,hand.z,rx,ry,rz);
  }
  function pose(r,t){
    const {i,x,y,z,yaw,seat,size,style,role}=r,phase=i*3.61;
    const breath=sin(55*t+phase),look=sin(29*t+phase+.93*cos(21*t+phase)),beat=cos(37*t+phase);
    const mm=.001*size;
    base.makeRotationY(yaw).scale(scale.setScalar(mm)).setPosition(x,y,z).premultiply(boat.matrix);
    const hip=seat?seat/mm+89:940.4,hipX=seat?1.66*beat:8.11*beat;
    const lean=role==='book'?.171:role==='rail'?.164:role==='helm'?.089:seat?.055:.017;
    const headPitch=role==='book'?.448:role==='rail'?.143:role==='helm'?-.044:.01;
    const talk=role==='rest'?max(0,sin(8*t+phase)-.51):0;
    joint(0,base,hipX,hip,0,.019);
    const chest=joint(1,base,hipX,hip+43+2.7*breath,0,lean+.012*breath,.022*look,-.026*beat);
    joint(2,chest,0,552,7,headPitch+.053*beat,(role==='helm'?.199:.364)*look+talk,.025*breath);
    joint(3,chest,0,1.9,-3,.014*beat);
    inv.copy(chest).invert().multiply(boat.matrix);
    for(const s of [-1,1]){
      const b=s===-1?4:10,step=seat?458+s*43*beat:45*s*beat;
      const len=clamp(hypot(hip-95,step),30,849.915);
      const thigh=-atan2(step,hip-95)-acos(clamp((len*len+6800)/(858*len),-1,1));
      const bend=PI-acos(clamp((429*429+421*421-len*len)/(2*429*421),-1,1));
      const spread=(38*s-hipX)/850;
      joint(b,base,hipX+s*96,hip,0,thigh,0,spread);
      joint(b+1,bones[b],0,-429,0,bend);
      joint(b+2,bones[b+1],0,-421,0,-thigh-bend,s*.094,-spread);
      const w=style%2?183:168;
      if(role==='helm'){
        hand.set(s*.164,2.704,3.521).applyMatrix4(inv);
        reach(chest,b,s,w,-1.627,-s*.042,s*.043);
      }else if(role==='rail'){
        hand.set(-1.783,2.086,z+s*.21).applyMatrix4(inv);
        reach(chest,b,s,w,-1.422,-s*.088,-s*.11);
      }else if(role==='book'){
        hand.set(-.846,1.997,z+s*.162).applyMatrix4(inv);
        reach(chest,b,s,w,-1.726,-s*.141,s*.036);
      }else if(role==='wave'&&s===1){
        const arc=sin(139*t+phase)*(.627+.32*sin(13*t));
        hand.set(399+106*arc,623-44*arc*arc,207+27*beat);
        reach(chest,b,s,w,-2.716,-1.375,.292*arc,true);
      }else if(seat){
        hand.set(s*(124+5*beat),69+(s>0?7:0),301+13*breath);
        reach(chest,b,s,w,-1.363,-s*.13,-s*.014);
        bones[b+5].multiply(twist.makeRotationY(-s*1.27));
      }else{
        const upper=.11+.045*beat;
        joint(b+3,chest,w*s,446,1,upper,-.101*s,s*(.131+.025*breath));
        joint(b+4,bones[b+3],0,-310,0,-.302,-s*.254,s*.059);
        joint(b+5,bones[b+4],0,-262,0,.053,-.17*s,-.04*s);
      }
    }
    let k=i*slots;
    for(const bone of bones){
      const m=bone.elements;
      for(let j=0;j<3;j++){
        values[k++]=m[j];values[k++]=m[4+j];values[k++]=m[8+j];values[k++]=m[12+j];
      }
    }
    k=i*slots+216;
    pt.set(x,y,z).applyMatrix4(boat.matrix).toArray(values,k);
    values[k+3]=size;
    values[k+4]=T.MathUtils.smoothstep(cos((41+3*i)*t+phase),.98,1);
    values[k+5]=talk*(.246+.116*sin(641*t));
    values[k+6]=.61*look;values[k+7]=.149*beat;
    const aft=z< -5.264;
    if(aft)pt.set(0,3.76,-7.852);
    else if(role==='helm')pt.set(0,3.421,3.847);
    else pt.set(x<0?-.897:.897,2.974,-4.332);
    pt.applyMatrix4(boat.matrix).toArray(values,k+8);
    values[k+12]=aft?.341:.817;values[k+13]=aft?.181:.411;values[k+14]=aft?.092:.183;
    values[k+15]=0;
  }
  return (angle,camera,close)=>{
    let mask=0;
    if(close){
      camera.getWorldDirection(facing);
      const cone=1/Math.sqrt(1+(1+camera.aspect*camera.aspect)*Math.tan(camera.fov*PI/360)**2);
      boat.updateMatrix();
      viewer.copy(camera.position).applyMatrix4(inv.copy(boat.matrix).invert());
      for(const r of crew){
        pt.copy(r.head).applyMatrix4(boat.matrix).sub(camera.position);
        if(pt.dot(facing)+1.21<pt.length()*cone)continue;
        // Wide margins keep partially visible shoulders at door frames.
        if(viewer.y>1.28&&viewer.y<3.139){
          const dx=viewer.x-r.x,dz=viewer.z-r.z;
          const covered=(plane,w)=>(plane-viewer.z)*(plane-r.z)<0&&
            Math.abs(r.x+dx*(plane-r.z)/dz)<w;
          if(covered(1.298,.689)||covered(-5.194,.472))continue;
          if(viewer.x*r.x<0){
            const z=r.z-dz*r.x/dx;
            if((z> -4.514&&z< -3.251)||(z>-.868&&z<.017))continue;
          }
        }
        mask|=1<<r.i;
      }
    }
    const spill=boat.parent.parent?.userData.spill;
    dress(mask,spill);gaze(mask,spill);
    if(!mask)return;
    for(const r of crew)if(mask&(1<<r.i))pose(r,angle);
    poses.needsUpdate=true;
  };
}
