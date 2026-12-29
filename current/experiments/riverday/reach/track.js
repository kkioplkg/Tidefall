import * as T from 'three';
import {tracks,verge} from './path.js';
import {ease} from '../weather.js';
const {abs,min,max,floor,round}=Math;
// Signed distance (red), support (green). Two metres per texel, filtered
// so the edge remains sharp right under a person's shoes. The little
// variations in colour, wear and dampness come from the material itself.
export function footpath(p){
 const size=2176,pixel=1.5,arr=new Uint8Array(size*size*2);
 const seen=new Set();
 for(let track of tracks)for(let [x,z] of track){
    const U=floor((x+4096)/pixel),V=floor((z+4576)/pixel);
    for(let j=V-8;j<=V+8;j++)for(let i=U-8;i<=U+8;i++){
       if(i<0||i>=size||j<0||j>=size)continue;
       const k=j*size+i;
       if(seen.has(k))continue;
       seen.add(k);
       const X=(i+.5)*pixel-4096,Z=(j+.5)*pixel-4576;
       const v=verge(X,Z,true);
       const factor=ease(7,3,abs(v))*ease(-1824,-1832,Z)*ease(0,15,Math.hypot(X+2679.4,Z+3801.75))*ease(0,9,Math.hypot(X+3480,Z+4091));
       arr[k*2]=min(255,max(0,round(127.5+v*14)));
       arr[k*2+1]=round(255*factor)
    }
 }
 const map=new T.DataTexture(arr,size,size,T.RGFormat);
 map.magFilter=map.minFilter=T.LinearFilter;
 map.needsUpdate=true;p.io.northPath.value=map
}
