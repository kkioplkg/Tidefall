import {random} from './sky.js';

const {sin,cos,PI,hypot}=Math;
const slate=0x252331,iron=0x322933,bronze=0x685040,dark=0x12121e;
const milk=[1.56,1.434,.951],pearl=[1.81,1.693,1.215],ember=[1.36,.628,.249];
const G=-1.26;

// Two former harbour offices step down from the hotels. Their hipped roofs
// leave a clear, low silhouette underneath the planetary limb.
export function oldQuay(kit,stone,floor,slab,person,rod){
  const {frame,world,edgeX,right,panel,quad,tri,brace,mul,glow,grove}=kit;
  const rnd=random(2533929);
  const light=(x,y,z,c,r,power=1)=>{
    const [a,,b]=world([x,y,z]);
    glow(x,y,z,c,r);
    floor.light(a,b,5.246,'#755e3f');
    grove.lamp(a,y,b,'pearl',power,8.719);
  };
  const office=(x,z,angle,w,d,top,n,tower)=>{
    frame(x,z,angle);
    const s=tower?0x443d39:0x3b3539;
    floor.shadow(x,z,w,d,angle);
    slab(0,G,0,w,top-G,d,s);
    slab(0,top-.121,0,w+.44,.214,d+.47,iron);
    const y=top+.089,peak=y+(tower?1.993:1.548),end=w*.5-3.937;
    for(const sign of [-1,1]){
      const f=sign*(d*.5+.292),a=sign*(w*.5+.279);
      stone.face([-w*.5-.279,y,f],[w*.5+.279,y,f],[end,peak,0],[-end,peak,0],10,0x211f2b,0x38343b);
      tri([a,y,-d*.5-.292],[a,y,d*.5+.292],[end*sign,peak,0],0x211d26,0x372e39);
      panel(0,y-.223,f,w+.63,.138,0x615043);
      for(let i=0;i<n;i++){
        const u=(i-(n-1)*.5)*(w-.6)/n,dx=(w-.6)/n;
        const lit=rnd()<.34;
        const c=lit?[.738,.693,.526]:[.542,.514,.492];
        for(let k=0;k<(tower?3:2);k++){
          const on=lit&&i%2===k;
          stone.panel(u,-.859+k*2.88,sign*(d*.5+.079),dx*.697,2.098,on?4:k===0?3:0,c,c,sign);
        }
        if(i%2===0)panel(u-dx*.472,G,sign*(d*.5+.091),.146,top-G-.204,0x6b5544);
      }
      for(let i=0;i<4;i++){
        const a=sign*(w*.5+.046),b=(i-1.5)*d*.223;
        for(let j=0;j<(tower?3:2);j++){
          const y=-.828+j*2.868;
          stone.face([a,y,b-.589],[a,y,b+.589],[a,y+1.94,b+.589],[a,y+1.94,b-.589],
            i===1&&j===1?5:0,[.456,.448,.438]);
        }
      }
    }
    slab(0,peak-.06,0,2*end+.379,.18,.274,bronze);
    if(tower){
      slab(0,peak-.061,0,.113,1.645,.122,bronze);
      slab(0,peak+1.58,0,.183,.227,.18,ember);
    }
    // Cast iron arcades and light leaking through the transoms.
    const projection=d*.5+1.746,depth=projection-1.02;
    slab(0,1.337,depth,w+.46,.242,2.367,slate);
    panel(0,1.513,projection+.175,w+.53,.088,0x73503a);
    for(let j=0;j<=n;j++){
      const u=(j/n-.5)*w;
      slab(u,G,projection,.114,2.654,.115,bronze);
      if(j===n)continue;
      panel(u+w/n*.5,1.226,projection+.104,w/n*.83,.086,j%5?mul(milk,.373):bronze);
      if(j%3===1){
        panel(u,.973,projection+.124,.221,.265,milk);
        light(u,1.086,projection+.211,mul(milk,.577),2.081);
      }
      brace(u,.717,u+.525,1.338,projection+.017,.053,bronze);
      brace(u+w/n,.717,u+w/n-.525,1.338,projection+.017,.053,bronze);
    }
    frame();
  };
  office(1.14,-318.91,.083,17.611,11.489,7.427,8,true);
  office(43.387,-282.811,.321,24.618,9.916,4.628,11,false);
  // A walkable-width path hugs the quay, with a pair of clustered white
  // lamps at each stone pier. Wet, weathered blocks meet the seawall.
  const line=right.slice(2,7);
  const strip=offset=>line.map(([x,z])=>[x+offset,z]);
  floor.path(strip(3.063),4.62,'#6b5547');
  floor.path(strip(3.071),4.22,'#34313a');
  floor.path(strip(4.798),.163,'#b58d59');
  floor.path(strip(4.48),.153,'#6a5644',[1.618,1.752]);
  floor.path(strip(1.438),.132,'#846549');
  for(let j=1;j<line.length;j++){
    const [x,z]=line[j-1],[u,v]=line[j],n=Math.round(hypot(u-x,v-z)/5.9);
    const pt=(i,d,h)=>[x+(u-x)*(i/n)+d,h,z+(v-z)*(i/n)];
    for(let i=0;i<n;i++){
      stone.face(pt(i,-.082,-4.212),pt(i+1,-.082,-4.212),pt(i+1,-.082,-1.587),pt(i,-.082,-1.587),12,0x211c27,0x55413a);
      for(const y of [-.372,-.781])
        quad(pt(i,.665,y),pt(i+1,.665,y),pt(i+1,.665,y+.067),pt(i,.665,y+.067),y<-.55?iron:bronze);
      const [a,,b]=pt(i,.618,0);
      slab(a,G,b,.218,1.062,.217,iron);
      slab(a,-.247,b,.241,.161,.239,i%2?milk:bronze);
      if(i%2)light(a-.136,-.167,b,mul(milk,.518),1.813,.518);
      quad(pt(i,1.471,-1.246),pt(i,4.594,-1.246),pt(i+.017,4.594,-1.246),pt(i+.017,1.471,-1.246),0x191723);
    }
  }
  for(let i=0;i<19;i++){
    const z=-218-i*6.15,x=edgeX(right,z);
    floor.light(x+2.167,z,6.874,i%2?'#574935':'#776349');
    if(i%2===0)continue;
    // Light boxes with brass hoods on short bollards. The secondary
    // glints sit between the more widely spaced, taller promenade lamps.
    slab(x+1.181,G,z,.34,1.264,.331,iron);
    slab(x+1.181,-.022,z,.302,.279,.309,pearl);
    slab(x+1.181,.246,z,.421,.068,.427,bronze);
    glow(x+1.051,.136,z+.073,mul(pearl,.74),2.738);
    if(i>3)glow(x+.897,.145,z,mul(pearl,1.256),1.603,10.554+2.391*sin(i));
    if(i%4===1){
      const x0=x+3.236;
      slab(x0,G,z,.169,2.963,.165,iron);
      slab(x0,1.589,z,.516,.163,.532,bronze);
      slab(x0,1.711,z,.381,.483,.374,milk);
      slab(x0,2.186,z,.598,.089,.574,bronze);
      light(x0-.174,1.935,z+.124,mul(milk,.762),3.141);
    }
  }
  // Four bays of shelter on the turn facing the river. The curved painted
  // roof follows the shore, picking up a narrow edge of blue dawn light.
  const origin=-250.39,angle=Math.atan2(-44,-64),start=edgeX(right,origin)+3.735;
  frame(start,origin,angle);
  const section=(u,j)=>{
    const a=PI*j/8;
    return [u,2.273+.649*sin(a),1.58*cos(a)];
  };
  for(let i=0;i<=4;i++){
    const x=i*5.615;
    for(const s of [-1,1]){
      slab(x,G,s*1.251,.147,3.626,.153,iron);
      slab(x,-1.203,s*1.252,.304,.271,.309,bronze);
      if(i!==4){
        panel(x+2.808,2.146,s*1.561,5.621,.137,bronze);
        panel(x+2.808,2.019,s*1.516,4.811,.073,mul(milk,.66));
      }
    }
    for(let k=0;k<8;k++){
      if(i!==4)quad(section(x,k),section(x+5.616,k),section(x+5.616,k+1),section(x,k+1),
        k%3===1?0x21303c:0x182330,0x302b37);
      rod(section(x,k),section(x,k+1),.069,0x6d5441,.067,4);
    }
    if(i===4)continue;
    light(x+2.718,1.996,1.473,mul(milk,.382),2.047,.71);
    slab(x+2.794,-.858,.673,3.176,.097,.517,0x7c5643);
    for(let k=0;k<2;k++)slab(x+1.711+2.163*k,G,.673,.129,.418,.469,iron);
    if(i===1||i===3)person(x+2.491,-1.202,.687,PI-.18,i+1,true);
  }
  frame();
}
