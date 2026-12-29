// Two exposed service floors address opposite ends of the same cross street.
// Keeping the lower polygon means the tram, crowds and street grid retain
// their original clearances. The upper return is cut into the actual shell.
import {Press,lit,metal,light,clear,grate,timber,concrete,ink,iron,slate,tin,ivory,brass,either} from './north-engine.js';
import {datum} from './north-plan.js';
import {orchidRack} from './orchid-rack.js';
import {slipBearing} from './slip-bearing.js';
const {hypot,atan2,sin,cos}=Math;
const notches={40:{edge:1,cut:10.424},57:{edge:3,cut:9.536}};
export const cutEdge=(b,i)=>notches[b.id]?.edge===i;

// The two points stay on their parent orthogonal faces. Keep a single
// continuous bevel between them. All storeys above this floor are uncut.
export function setback(b,p){
 const {edge,cut}=notches[b.id],f=p[edge],g=p[edge+1];
 if(edge===1){ f[0]=g[0]-cut;g[1]=f[1]+cut }
 else { f[1]=g[1]-cut;g[0]=f[0]-cut }
 return p
}
export function turningBay(kit,b,h,q,g){
 const spec=notches[b.id];
 if(!spec)return;
 const a=b.footprint[spec.edge],c=b.footprint[spec.edge+1];
 const x=(a[0]+c[0])*.5,z=(a[1]+c[1])*.5;
 const yaw=atan2(c[1]-a[1],a[0]-c[0]),w=hypot(c[0]-a[0],c[1]-a[1]);
 const garden=b.id===57,colour=garden?0x388271:0xb4401b,trim=garden?0xaacbbe:0xf38239;
 const lamp=garden?0xffd993:0xff9d4b;
 const d=new Press(),room=new Press();
 const place=(form,next)=>form.place(x,datum,z,yaw,next);
 place(h,()=>place(q,()=>place(g,()=>place(d,()=>place(room,()=>{
    // The shop windows are four metres deep. The glass and small fasteners
    // fade out first. The shell, sill and jambs must remain in the far LOD.
    const L=w*.5;
    h.box(0,2.046,-4.24,w+.06,3.188,.121,garden?0x1d413e:0x422d39,grate);
    h.box(0,.508,-2.06,w,.118,4.206,0x4e4751,concrete);
    h.box(0,3.506,-2.06,w,.187,4.211,slate,metal);
    h.box(0,.553,.055,w,.186,.31,colour);
    for(const s of either){
       h.box((L-.02)*s,2.029,-2.076,.107,3.237,4.183,iron,metal);
       h.box(s*(L-.184),2.062,.016,.318,3.366,.372,colour);
       q.box(s*(L-.346),2.021,.125,.086,2.841,.188,trim);
       q.box(s*(L-.105),1.241,.038,.353,1.316,.393,iron);
       q.box(s*(L-.116),1.903,.074,.342,.089,.335,brass);
       room.lamp(s*(L-.219),2.54,-2.375,.105,.083,2.986,ivory,.779);
       for(const y of [.827,1.793,3.344])d.disk(s*(L-.143),y,.241,.046,.093,tin,metal,6)
    }
    h.box(0,3.404,-.113,w,.179,.579,iron);
    q.lamp(0,3.292,-.225,w-.44,.062,.124,lamp,1.218);
    q.box(0,.707,.012,w-.672,.046,.105,brass);
    // Narrow gasket at the junction between the two panes.
    g.panel(0,2.002,-.019,w-.565,2.862,1,garden?0x96bfae:0x968b79,clear);
    q.box(w*(garden?.12:-.201),1.998,-.004,.035,2.763,.065,slate);
    (garden?orchidRack:slipBearing)({h,q,g,d,room,w,b,kit,x,z,yaw});
 })))));
 kit.pool(x+sin(yaw)*1.64,z+cos(yaw)*1.64,lamp,4.97,4.47,.912);
 kit.pool(x+sin(yaw)*2.68,z+cos(yaw)*2.68,garden?0x37ffba:0xff7438,6.65,6.25,.327);
 kit.add(room,garden?'Propagating bench':'Brake lining shop',74);
 kit.add(d,garden?'Flowers on the hoist':'Roller bearings',49)
}
