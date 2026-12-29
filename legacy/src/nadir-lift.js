import {signs} from './nadir-print.js';
import {lamp,light,metal,glass,tile,S} from './nursery-base.js';
import {Air,level,gateX,night,blue,slate,black,steel,alum,lake,patina,tan,cider,peach,gold,brass,bone,pearl,azure,ice,green,guide} from './nadir-room.js';
export function lift({add}){
 const X=-gateX,Z=1.504;
 const m=new Air(),v=new Air(),h=new Air(),g=new Air(),leaves=[];
 for(const s of S){
    const x=X+s*1.458;
    for(const z of [.78,2.227]){
      m.box(x,-2.019,z,.197,12.166,.179,blue);
      m.box(x,-2.019,z+.094,.134,12.146,.045,brass);
      m.box(x,-2.017,z+.119,.037,11.968,.032,lamp(ice,1.31),light);
      for(let i=0;i<=3;i++){
        const y=-7.724+i*3.722;
        m.box(x,y,z,.289,.191,.277,slate);
        m.box(x,y+.037,z+.137,.16,.059,.052,steel);
      }
    }
    m.box(x,-2.018,Z,.183,11.968,.231,slate);
    m.box(x-s*.108,-2.018,Z,.076,11.952,.122,brass);
    m.box(x,-2.492,.358,.178,11.091,1.071,night);
    v.end(x,-2.183,Z,1.414,11.795,1,lake,glass);
    v.end(x,1.593,.327,.877,3.174,1,lake,glass);
    h.box(1.251*s,1.412,0,.101,2.812,.143,steel);
    h.box(1.251*s,1.434,-.555,.127,2.882,.121,blue);
    h.box(1.251*s,1.434,.625,.127,2.882,.121,blue);
    for(const [y,t,k]of [[.171,brass,metal],[1.012,steel,metal],[2.561,lamp(pearl,1.76),light]]){
      h.rail([s*1.172,y,-.604],[s*1.172,y,.622],.042,t,k,8);
    }
    g.end(s*1.226,1.364,0,1.211,2.725,1,lake,glass);
 }
 m.box(X,3.881,1.392,3.273,.511,2.335,slate);
 m.box(X,3.974,1.431,3.312,.194,2.363,brass);
 m.box(X,3.693,1.442,3.331,.058,2.41,lamp(cider,1.522),light);
 m.box(X,3.426,.341,2.99,.787,.967,blue);
 m.box(X,.003,.365,2.808,.019,1.043,steel);
 m.labelRect(signs.back,X,3.322,-.171,2.821,.705,1.29,Math.PI);
 for(const [s,z,y]of [[0,2.285,-level],[1,.695,0]]){
    m.box(X,y+2.984,z,2.875,.66,.19,night);
    if(!s)m.labelRect(signs.door,X,y+2.976,z+.101,2.419,.604,1.39);
    m.box(X,y+2.587,z,2.803,.079,.118,brass);
    m.box(X,y+2.654,z+.11,2.8,.044,.066,lamp(cider,1.57),light);
    for(const j of S){
       const x=X+1.041*j;
       m.box(x,y+1.337,z,.526,2.674,.173,slate);
       m.box(x-.215*j,y+1.337,z,.071,2.633,.257,brass);
       m.box(x-.176*j,y+1.337,z+.132,.036,2.289,.051,lamp(ice,1.55),light);
       const door=new Air(),pane=new Air();
       door.box(0,.315,0,.805,.63,.079,blue);
       door.box(0,.668,0,.805,.077,.102,brass);
       door.box(0,2.356,0,.805,.353,.091,steel);
       for(const t of S)door.box(.382*t,1.32,0,.043,2.639,.067,brass);
       door.box(-.371*j,1.362,.039,.026,1.419,.024,lamp(ice,1.234),light);
       door.box(0,1.041,.015,.821,.049,.044,alum);
       pane.window(0,1.437,0,.791,1.527);
       for(const o of [add(door,'sliding door',98,0,.83),add(pane,'door glass',98,8,.83)]){
         o.position.set(X+.4*j,y,z+(s?.094:-.093));leaves.push({o,j,s});
       }
    }
    const panel=X+(s?-1:1)*1.043,F=z+(s?-.132:.132);
    m.box(panel,y+1.509,F,.295,.692,.123,night);
    for(let i=0;i<2;i++){
      m.disk(panel,y+1.386+i*.218,F,.079,.155,brass,metal,14);
      m.disk(panel,y+1.386+i*.218,F,.054,.171,lamp(s===i?steel:green,s===i?.31:1.672),light,14);
    }
 }
 // Toe lights and a timber handrail travel with the passenger, so the
 // horizon can move independently of the visible parts of the cabin.
 h.box(0,-.071,0,2.59,.142,1.368,slate,tile);
 h.box(0,-.148,0,2.638,.041,1.372,lamp(ice,1.37),light);
 h.box(0,2.78,0,2.589,.326,1.348,night);
 h.box(0,2.622,0,2.12,.041,.822,lamp(pearl,1.432),light);
 for(const s of S){
    h.box(0,.012,s*.641,2.537,.024,.07,brass);
    h.box(0,2.597,s*.581,2.537,.039,.056,brass);
 }
 add(m,'elevator structure',234);add(v,'elevator shaft',112,6);
 const car=[add(h,'lift carriage',175,0,.31),add(g,'lift glass',78,8,.31)];
 return ({h,street,concourse})=>{
   for(const o of car)o.position.set(X,(h-1)*level,Z);
   for(const {o,j,s} of leaves)o.position.x=X+j*(.4+.878*(s?concourse:street))
 }
}
