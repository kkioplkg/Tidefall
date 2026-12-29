// Irradiance and soft contact for the 14 terrace floors. All furniture,
// foliage, lamp and railing triangles stay 3-D. Only the light falling on
// the tiles is cached, as in the street grid in north-engine.
import * as T from 'three';
import {light} from './north-engine.js';
const S=192,n=4,scale=S/26;
function panel(w,h){
 const b=document.createElement('canvas');b.width=w;b.height=h;
 return b.getContext('2d',{willReadFrequently:true})
}
export function roofLighting(kit){
 const bank=panel(S*n,S*n),shade=panel(S,S),tile=panel(S,S);
 const texture=new T.CanvasTexture(bank.canvas);texture.flipY=false;texture.anisotropy=4;
 kit.uniforms.terraces={value:texture};
 let at=0;
 return function deck(h,ring,color){
    if(at>=n*n)throw Error('terrace light capacity');
    const x0=S*(at%n),z0=S*Math.floor(at/n);at++;
    const i=h.v.length/3;
    for(const [x,z]of ring)h.point([x,.074,z],color,20,(x0+S*.5+x*scale)/(S*n),(z0+S*.5+z*scale)/(S*n));
    for(let k=2;k<ring.length;k++)h.f.push(i,i+k-1,i+k);
    const start=h.f.length,verts=h.v.length/3;
    return ()=>{
      tile.setTransform(1,0,0,1,0,0);
      tile.fillStyle='#acacac';tile.fillRect(0,0,S,S);
      const project=(x,z,height)=>{
         shade.clearRect(0,0,S,S);shade.fillStyle='#000';
         const pos=(k,a)=>S*.5+(h.v[k+a]+(a?z:x)*h.v[k+1])*scale;
         for(let j=start;j<h.f.length;j+=3){
             const a=h.f[j]*3,b=h.f[j+1]*3,c=h.f[j+2]*3;
             if(Math.min(h.v[a+1],h.v[b+1],h.v[c+1])>height)continue;
             shade.beginPath();
             shade.moveTo(pos(a,0),pos(a,2));shade.lineTo(pos(b,0),pos(b,2));shade.lineTo(pos(c,0),pos(c,2));
             shade.fill()
         }
      };
      const mark=(alpha,px)=>{
        tile.save();tile.filter='blur('+px+'px)';tile.globalAlpha=alpha;
        tile.drawImage(shade.canvas,0,0);tile.restore()
      };
      project(.36,-.59,6.5);mark(.44,2.4);
      project(0,0,1.12);mark(.54,3.1);mark(.69,.66);
      tile.save();tile.globalCompositeOperation='lighter';
      const glow=(x,z,r,c,v)=>{
          x=x*scale+S*.5;z=z*scale+S*.5;r*=scale;
          const g=tile.createRadialGradient(x,z,0,x,z,r);
          const rgb=c.map(a=>Math.min(255,Math.round(a*v)));
          g.addColorStop(0,'rgb('+rgb.join(',')+')');g.addColorStop(1,'rgba('+rgb.join(',')+',0)');
          tile.fillStyle=g;tile.fillRect(x-r,z-r,2*r,2*r)
      };
      // Box lamps have six quads. Integrate only one contribution per
      // cell to keep a continuous rail from overpowering a table light.
      const done=new Set();
      for(let j=verts;j<h.v.length/3;j++){
         if(h.attr[4*j+3]!==light)continue;
         const [x,y,z]=h.v.slice(3*j,3*j+3);
         const c=h.attr.slice(j*4,j*4+3);
         const id=Math.floor(x/1.4)+128*Math.floor(z/1.4);
         if(done.has(id))continue;done.add(id);
         glow(x,z,1.52+y,c,97/(1+y*.31))
      }
      tile.restore();
      bank.drawImage(tile.canvas,x0,z0)
    }
 }
}
