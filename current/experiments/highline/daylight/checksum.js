// Same guard in the offline baker and during install. A changed mesh
// is left unbaked, never paired with another asset's illumination.
export function geometryKey(g,ignoreZeroNoise=false){
 let x=2166136261;
 for(let a of [g.attributes.position.array,g.attributes.normal.array,g.index.array]){
    const u=new Uint32Array(a.buffer,a.byteOffset,a.byteLength>>2);
    // Near-axial normals from cross products of very short brass trims
    // retain different sub-nanoradian tails in Node and Chrome. Suppress
    // those only. Vertex positions, face indices and topology stay exact.
    if(ignoreZeroNoise&&a===g.attributes.normal.array){
      for(let i=0;i<u.length;i++)x=Math.imul(x^(Math.abs(a[i])<1e-8?0:u[i]),16777619)
    }else for(let i=0;i<u.length;i++)x=Math.imul(x^u[i],16777619)
 }
 return (x>>>0).toString(16)+'_'+g.attributes.position.count
}
