import * as T from 'three'
import {Press} from './north-engine.js'
import {datum,keeper,action} from './dial-bench-motion.js'
import {mount,machine} from './dial-bench-machine.js'
import {furniture} from './dial-bench-furniture.js'
import {taskLight} from './dial-bench-material.js'

// North clock gallery, fourth level. One civilian at the repair bench.
// Local moving meshes are not city roofs. The gallery owns its solid footprint.
export function dialBench(kit){
  const {x,y,z}=datum,group=new T.Group(),material=taskLight(),levels=[]
  group.name='Clock gallery · Ivor'
  group.position.set(x,y,z)
  kit.group.add(group)
  function add(h,label,limit=Infinity){
    const mesh=kit.add(h,'Optics · '+label,Infinity,false,{parent:group,moving:true,shader:material})
    if(Number.isFinite(limit))levels.push([mesh,limit])
    return mesh
  }
  const h=new Press(),f=new Press()
  furniture(h,f)
  mount(h,f)
  add(h,'bench and rack')
  add(f,'small parts',24)
  const run=machine(add)
  kit.api.seated.push(keeper())
  kit.changes.push((t,p,camera)=>{
    const d=Math.hypot(x-p.x,y+1-p.y,z+.549-p.z)*(camera.userData.lodScale||1)
    group.visible=d<116
    if(!group.visible)return
    for(const [mesh,limit] of levels)mesh.visible=d<limit
    const q=action(t)
    material.uniforms.test.value=q.light
    if(d<40)run(q,t)
  })
}
