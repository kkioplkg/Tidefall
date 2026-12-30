// Night light reaches the paving all around the tables. Short-range
// occlusion remains even under a local light, independent of sun shadows.
import {Draw} from './mesh.js';
import {contactMaterial} from './visitors.js';
import {road} from './layout.js';

export function streetContacts(p,game){
 const street=new Draw('Margot · chair feet');
 const plaza=new Draw('Brass Garden · chair feet');
 function footprint(g,f,x,z,w,d){
    const pt=(a,b)=>f.p(x+a*w*.5,road+.012,z+b*d*.5);
    g.polygon([pt(-1,-1),pt(-1,1),pt(1,1),pt(1,-1)],0x101018,0,0,[[0,0],[0,1],[1,1],[1,0]])
 }
 const pad=(...args)=>footprint(plaza,game,...args);
 pad(0,0,1.308,1.229);
 for(let s of [-1,1]){
    pad(s*.774,0,1.142,1.013);
    for(let v of [-1,1]){
       pad(s*.741,v*.198,.819,.227);
       pad(s*.302,v*.125,.404,.223)
    }
 }
 pad(-1.683,.286,.829,.754);
 for(let t of p.terraces){
    const square=Math.abs(t.F.z+582.766)<.07;
    if(!square&&(t.F.x<95||t.F.z<-111||t.F.z>-39))continue;
    const g=square?plaza:street;
    footprint(g,t.F,0,0,1.029,1.021);
    if(!t.shade)continue;
    for(let f of t.places){
       footprint(g,f,0,.126,.928,1.187);
       for(let s of [-1,1])footprint(g,f,s*.204,0,.198,.673)
    }
 }
 for(let g of [street,plaza]){
    const o=p.add(g,{role:'contact',material:contactMaterial(p),cut:47,cast:false,layer:false});
    o.renderOrder=5
 }
}
