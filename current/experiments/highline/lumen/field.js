import * as T from 'three';
import {unzlibSync} from 'three/addons/libs/fflate.module.js';
import {geometryKey} from '../daylight/checksum.js';
const decode=b=>unzlibSync(Uint8Array.from(atob(b),c=>c.charCodeAt(0)));
const header=`
varying vec4 windowSample;
varying vec2 windowUV;
uniform sampler2D localAtlas;
uniform float probeRow;
`;
export function lightField(data,material,fragment){
 const {width,height,cut,objects}=data;
 const bytes=decode(data.data),uv=decode(data.uv);
 const n=width*height,t=new Uint8Array(n*4);
 for(let j=0;j<4;j++)for(let i=0;i<n;i++)t[i*4+j]=bytes[i+n*j];
 const tex=new T.DataTexture(t,width,height,T.RGBAFormat,T.UnsignedByteType);
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
 tex.name=data.authoring;
 const checked=[],stale=[];
 const out=material;
 if(out){
    out.uniforms.localAtlas={value:tex};
    out.uniforms.probeRow={value:cut/height};
    out.vertexShader=header+'attribute vec2 lightChart;\n'+out.vertexShader.replace('c=tint;',`
      windowUV=lightChart;
      windowSample=texture2D(localAtlas,windowUV);
      c=tint;`);
    out.fragmentShader=header+out.fragmentShader.replace('float y=clamp(p.y/427.',`
      vec4 arrival=texture2D(localAtlas,windowUV);
      vec4 roomLight=windowUV.y>probeRow?windowSample:arrival;
      ${fragment}
      float y=clamp(p.y/427.`);
    out.name=data.authoring
 }
 function receive(node){
    const g=node?.geometry;if(!g)return;
    const q=objects[g.name];
    if(!q)return;
    if(geometryKey(g,true)!==q.hash){
       stale.push(g.name);return
    }
    const st=new Uint16Array(uv.buffer,uv.byteOffset+q.offset,2*q.count);
    g.setAttribute('lightChart',new T.Uint16BufferAttribute(st,2,true));
    g.userData.chart=q.hash;
    if(out)node.material=out;
    checked.push(g.name)
 }
 return {tex,receive,stats:()=>({size:[width,height],expected:Object.keys(objects).length,applied:checked.length,stale})}
}
