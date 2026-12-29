import {spot,lit} from './landing-walk-metal.js';
import {bay} from './landing-walk-plan.js';

const iron=0x292631,brass=0xae7853,bronze=0x755039;
const tau=2*Math.PI;

// A shallow bronze wind rose set into the planks of the two flat landings.
// The same eight rays appear on the enamel blades above the quay.
function windRose(g,p){
  const {panel}=g;
  const point=(theta,r,h=.009)=>spot(p,r*Math.sin(theta),h,r*Math.cos(theta));
  function ring(r,R,k){
    for(let i=0;i<48;i++){
      const a=tau*i/48,b=tau*(i+1)/48;
      panel(point(a,r),point(a,R),point(b,R),point(b,r),k)
    }
  }
  ring(.587,.627,0x382f32);
  ring(.574,.587,brass);ring(.552,.573,0x483b3a);ring(.528,.552,0xb29369);
  ring(.481,.528,0x433737);ring(.472,.481,brass);
  for(let i=0;i<16;i++){
    const a=tau*i/16;
    panel(point(a-.013,.497,.011),point(a-.013,.519,.011),
      point(a+.013,.519,.011),point(a+.013,.497,.011),brass)
  }
  for(let i=0;i<8;i++){
    const a=tau*i/8,r=i%2?.317:.441;
    const b=point(a,.092),c=point(a,r);
    panel(point(a-.267,.145),point(a-.392,.181),c,b,0x715246,0xb4986c);
    panel(point(a+.267,.145),point(a+.392,.181),c,b,0x44333a,0x816144)
  }
  ring(.074,.087,0xb29369)
}

// Two rescue brackets face the channel, kept on the landward rail. The
// grab line goes through four canvas eyes, loose between the lashings.
function lifering(g,p,id){
  const {box,beam,panel}=g;
  const a=1.539;
  const rim=(t,r,d=0)=>spot(p,d,a+Math.cos(t)*r,Math.sin(t)*r);
  for(const side of [-1,1]){
    const z=side*.149;
    box(p,.149,1.062,z,.047,.784,.051,iron,brass);
    box(p,.105,1.062,z,.234,.055,.084,bronze);
    beam(spot(p,.118,1.639,z),spot(p,.118,1.095,side*.046),.03,.043,iron);
    box(p,.087,1.744,z,.149,.051,.076,brass)
  }
  box(p,.129,1.82,0,.095,.142,.548,iron,bronze);
  box(p,.156,1.881,0,.198,.036,.577,brass);
  const n=32,m=8;
  for(let i=0;i<n;i++){
    const t=tau*i/n,u=tau*(i+1)/n;
    const stripe=(i+1)%8<3;
    const pt=(t,j)=>rim(t,.293+Math.cos(tau*j/m)*.079*(stripe?1.018:1),.079*Math.sin(tau*j/m));
    for(let j=0;j<m;j++){
      const f=.79+.224*Math.cos(t)*Math.cos(tau*(j+.47)/m)-.231*Math.sin(tau*(j+.47)/m);
      const c=stripe?[.752*f,.546*f,.329*f]:id?[.481*f,.065*f,.023*f]:[.569*f,.084*f,.035*f];
      panel(pt(t,j),pt(u,j),pt(u,j+1),pt(t,j+1),c)
    }
    const loose=k=>rim(k,.377+.045*Math.sin(2*k)**2,-.009);
    beam(loose(t),loose(u),.014,.014,0xb89d76);
    if(i%8===0)beam(rim(t,.342,-.064),rim(t,.381,-.007),.032,.026,0xd7ac7a)
  }
  // An arm and a shielded reading lamp on the back of the hoop.
  box(p,.031,2.015,0,.271,.056,.204,iron,bronze);
  box(p,.126,1.909,0,.042,.123,.062,iron);
  box(p,-.049,1.998,0,.086,.021,.162,lit(1.53,.886,.311))
}

export function fittings(detail,{A,at}){
  for(const s of [61.79,A-7*bay])windRose(detail(s),at(s));
  for(const [j,s] of [A-49*bay/3,A-22*bay/3].entries()){
    lifering(detail(s),at(s,2.035),j)
  }
}
