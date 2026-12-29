import * as T from 'three';
import {skyTraffic as flightPaths} from './sky-traffic.js';
import {paintShop} from './vehicles-material.js';
import {carHull,models} from './vehicles-body.js';
import {createFleet,driver,junctions,carLights} from './vehicles-motion.js';
import {trainTime,trainHull} from './vehicles-train.js';
import {furnishedCoach,cabinGlass} from './vehicles-cabin.js';
import {commuters,satelliteCoaches} from './vehicles-open.js';
import {platformDetails} from './vehicles-platform.js';

export function transit(scene){
  scene.userData.remoteRiders=commuters();
  const air=flightPaths(scene),shop=paintShop(),cars=createFleet(),road=driver(cars);
  const root=new T.Group();root.name='Transit · South Loop';scene.add(root);
  const light=carLights(cars.length),train=shop.batch(trainHull(),'02 / South Loop express');
  const signals=shop.batch(junctions(),'Pedestrian priority signals');
  root.add(light,train,signals);
  train.frustumCulled=true;
  const cabin=shop.batch(furnishedCoach(),'03 / passenger saloon'),glass=cabinGlass(shop.doors);
  train.add(cabin,glass);cabin.frustumCulled=true;
  const coaches=satelliteCoaches(train,shop);
  const platform=platformDetails(root,shop);
  const batches=[];
  for(const [i,model] of models.entries())for(const near of [true,false]){
    const count=cars.filter(c=>c.type===i).length+(i===0&&near?1:0);
    const mesh=shop.batch(carHull(i,near),model.name+(near?' · detail':' · street'),count);
    mesh.frustumCulled=true;batches.push(mesh);root.add(mesh);
  }
  const m=new T.Matrix4();
  let color='red',rail={x:0,doors:0};
  function update(t,camera,interactive=false){
    const p=camera.position;
    air(t,camera,interactive);
    color=road.update(t,p,interactive);
    shop.signal.value.set(color==='red'?1:.013,color==='amber'?1:.013,color==='green'?1:.011);
    rail=trainTime(t);
    train.position.set(rail.x,12,64);
    train.visible=Math.abs(rail.x)<266||Math.abs(rail.x-p.x)<23;
    coaches(p);
    platform(p);
    cabin.visible=glass.visible=Math.abs(rail.x-p.x)<78&&Math.abs(p.z-64)<75;
    train.geometry.attributes.state.setX(0,rail.x);
    const cycle=(t%47.5+47.5)%47.5;
    const status=cycle<21.1||cycle>35.7?0:cycle<26.96?1:cycle<31.44?2:3;
    const swing=x=>x<0?0:.212*(1-Math.exp(-x*2.31)*Math.cos(x*5.61));
    shop.sway.value=swing(cycle-21.1)-swing(cycle-26.5)-swing(cycle-33.18)+swing(cycle-38.58);
    train.geometry.attributes.state.setW(0,status);
    train.geometry.attributes.state.needsUpdate=true;
    shop.doors.value=rail.doors;
    for(const mesh of batches)mesh.count=0;
    light.count=0;
    // VANTA's showroom mock-up is a scaled Morrow with a unique plate.
    if((p.x-9.73)**2+(p.z-20.168)**2<72**2) {
      const body=batches[0],a=body.geometry.attributes;
      m.makeRotationY(Math.PI*.5);m.multiplyScalar(.644);m.setPosition(9.73,.318,20.168);m.elements[15]=1;
      body.setMatrixAt(body.count++,m);
      a.paint.setXYZ(0,.62,.63,.67);a.team.setXYZ(0,3.16,1.31,.083);a.state.setXYZW(0,0,.29,18,0);
    }
    for(const c of cars){
      const dist2=(c.x-p.x)**2+(c.z-p.z)**2+p.y*p.y;
      if(Math.abs(c.x)>197||dist2>235**2)continue;
      const nx=c.x-p.x,nz=c.z-p.z,yaw=camera.rotation.y;
      if(Math.abs(camera.rotation.x)<.76&&nx*Math.sin(yaw)+nz*Math.cos(yaw)>9+Math.abs(p.y)*1.1)continue;
      const mesh=batches[c.type*2+(dist2<32**2?0:1)];
      const i=mesh.count++,a=mesh.geometry.attributes;
      m.makeScale(c.d,1,c.d);m.setPosition(c.x,0,c.z);
      mesh.setMatrixAt(i,m);
      a.paint.setXYZ(i,c.paint.r,c.paint.g,c.paint.b);
      a.team.setXYZ(i,...c.team);a.state.setXYZW(i,c.dist,c.brake,c.id,0);
      if(dist2<111**2){
        const j=light.count++,b=light.geometry.attributes;
        light.setMatrixAt(j,m);b.dims.setXYZW(j,c.spec.L,c.spec.W,[.619,.704,.792][c.type],c.brake);
        b.under.setXYZ(j,...c.team);
      }
    }
    for(const mesh of [...batches,light]){
      mesh.visible=mesh.count>0;
      if(!mesh.visible)continue;
      if(mesh.frustumCulled)mesh.computeBoundingSphere();
      mesh.instanceMatrix.needsUpdate=true;
      for(const a of Object.values(mesh.geometry.attributes))if(a.isInstancedBufferAttribute)a.needsUpdate=true;
    }
  }
  update.blocked=road.blocked;
  update.snapshot=()=>({signal:color,train:{...rail},cars:cars.map(c=>({
    id:c.id,x:c.x,z:c.z,v:c.v,type:c.type,d:c.d,L:c.spec.L,W:c.spec.W,brake:c.brake
  }))});
  return update;
}
