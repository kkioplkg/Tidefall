// Skin space stays the same when moving between the kerb and a tabletop.
import * as T from 'three';
const {round}=Math;
const coarse=new Map();
export function farBody(root,key,bodies){
 let model=coarse.get(key);
 if(!model){
    const p=[],n=[],c=[],w=[],s=[],idx=[];
    for(let part of bodies){
       if(/Gaze|Fastener|Eyes/.test(part.name))continue;
       const map=new Map(),g=part.geometry,aa=g.attributes;
       const f=/Strand|Contour/.test(part.name)?23.7:16.1;
       const to=new Uint16Array(aa.position.count),p0=aa.position.array,C=aa.color.array;
       for(let i=0;i<to.length;i++){
          const j=i*3,k=i*4;
          const a=round(p0[j]*f),b=round(p0[j+1]*f),d=round(p0[j+2]*f);
          const code=a+b*512+d*262144;
          let v=map.get(code);
          if(v===undefined){
             v=p.length/3;map.set(code,v);
             p.push(p0[j],p0[j+1],p0[j+2]);
             c.push(C[j],C[j+1],C[j+2]);
             n.push(0,0,0);
             for(let m=0;m<4;m++){s.push(aa.skinIndex.array[k+m]);w.push(aa.skinWeight.array[k+m])}
          }
          for(let m=0;m<3;m++)n[3*v+m]+=aa.normal.array[j+m];
          to[i]=v
       }
       const seen=new Set(),u=g.index.array;
       for(let j=0;j<u.length;j+=3){
          const a=to[u[j]],b=to[u[j+1]],d=to[u[j+2]];
          if(a===b||b===d||a===d)continue;
          const k=a+b*32768+d*1073741824;
          if(!seen.has(k)){idx.push(a,b,d);seen.add(k)}
       }
    }
    const g=new T.BufferGeometry();
    for(let [name,data,itemSize] of [['position',p,3],['normal',n,3],['color',c,3],['skinWeight',w,4]])
       g.setAttribute(name,new T.Float32BufferAttribute(data,itemSize));
    g.setAttribute('skinIndex',new T.Uint16BufferAttribute(s,4));
    g.setIndex(idx);g.normalizeNormals();g.computeBoundingSphere();model=g;coarse.set(key,model)
 }
 const o=new T.SkinnedMesh(model,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83}));
 o.name=key+' · across the street';root.add(o);o.bind(bodies[0].skeleton,bodies[0].bindMatrix);
 o.frustumCulled=false;o.visible=false;
 return o
}
export function seatedLod(root){
 if(root.name!=='CafeGuest')return null;
 const bodies=[];
 root.traverse(o=>{if(o.isSkinnedMesh)bodies.push(o)});
 const distant=farBody(root,'seated/'+(root.userData.appearance??'plain'),bodies);
 const small=[];
 root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh)small.push(o)});
 let close;
 return d=>{
    const detail=d<12.4**2;
    if(close!==detail){
       for(const part of bodies)part.visible=detail;
       distant.visible=!detail;close=detail
    }
    // A saucer is only two centimetres thick. Keep the moving cup and
    // the silhouette of a hat much longer than its thin white rim.
    for(const part of small)part.visible=d<(part.name==='Nilo_Saucer'?10.6**2:23.8**2)
 }
}
