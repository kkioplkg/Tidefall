import * as T from 'three';
import {spot,lit} from './landing-walk-metal.js';
import {gate} from './landing-walk-plan.js';

const iron=0x272632,bronze=0x795140,rim=0xba9066,glass=lit(1.84,1.23,.59);

// Double-sided enamel blades. The letters and the compass on each are
// painted into a single small atlas; the straps, sleeves and rails are solid.
function enamel(){
  const image=document.createElement('canvas');
  image.width=1024;image.height=1280;
  const c=image.getContext('2d'),w=1024,h=320;
  const gold='#ddae74',cream='#ffeaca';
  function line(points,colour=gold,r=4){
    c.strokeStyle=colour;c.lineWidth=r;c.beginPath();
    for(const point of points)c.lineTo(...point);
    c.stroke()
  }
  for(let i=0;i<4;i++){
    c.save();c.translate(0,i*h);
    const out=i===3;
    const grad=c.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,out?'#4d3d42':'#304652');grad.addColorStop(.19,out?'#362a34':'#193441');
    grad.addColorStop(.92,out?'#241d2c':'#112131');grad.addColorStop(1,'#362e36');
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    c.strokeStyle='#d0a668';c.lineWidth=4;c.strokeRect(14,13,w-28,h-26);
    for(const x of [32,w-32])for(const y of [31,h-31]){
      c.fillStyle=gold;c.beginPath();c.arc(x,y,4.6,0,2*Math.PI);c.fill()
    }
    c.save();c.translate(126,147);
    const step=Math.PI/4;
    for(let j=0;j<8;j++){
      c.rotate(step);
      const high=(j%2?73:47);
      c.fillStyle=j%2?cream:gold;
      c.beginPath();c.moveTo(-11,17);c.lineTo(0,high);c.lineTo(11,17);c.lineTo(0,8);c.fill()
    }
    c.restore();
    for(let k=0;k<3;k++)line([[58+11*k,229+k*10],[103,229+k*10],[126,222+k*10],[149,229+k*10],[194-11*k,229+k*10]],gold,3.3);
    c.save();c.translate(900,h/2);c.rotate(i===1?-Math.PI/2:i===2?Math.PI/2:0);
    line([[0,63],[0,-62]],cream,11);
    line([[-54,-5],[0,-64],[54,-5]],cream,11);c.restore();
    c.textAlign='center';c.fillStyle=cream;c.textBaseline='alphabetic';
    c.font='138px Georgia, "Times New Roman", serif';
    c.fillText(out?'QUAY':'AURORA',510,174,557);
    c.font='bold 58px Arial, sans-serif';c.fillStyle=gold;
    c.fillText(out?'O L D   P O R T':'H O T E L',510,250,403);
    for(const side of [-1,1])line([[510+side*(out?214:157),232],[510+side*263,232]],gold,3);
    c.restore()
  }
  const texture=new T.CanvasTexture(image);
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8;
  return texture
}
export function wayfinding(root,route,g,lamp){
  const xyz=[],uv=[],idx=[];
  const {box,collar,beam}=g;
  function sign(p,d,h,w,front,back){
    const H=w*320/1024;
    box(p,d,h-H*.5-.039,0,w+.082,H+.078,.118,iron,bronze);
    for(const side of [-1,1]){
      box(p,d,h+side*(H*.5+.012)-.012,0,w+.075,.024,.131,bronze,rim);
      const n=xyz.length/3;
      const t=side===1?front:back;
      const a=1-(t+.994)*.25,b=1-(t+.006)*.25;
      for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        xyz.push(...spot(p,d+side*x*w*.5,h+y*H*.5,-side*.061));
        uv.push(.5+x*.498,y<0?a:b)
      }
      idx.push(n,n+1,n+2,n,n+2,n+3)
    }
  }
  function blade(p,w,dir,front,back){
    const d=dir*(w*.5+.175),h=2.67;
    const y=h+w*.15625+.164;
    sign(p,d,h,w,front,back);
    for(const v of [y-.044,y+.038])collar(p,0,v,0,.115,.042,bronze);
    box(p,dir*(w+.237)*.5,y-.031,0,w+.237,.062,.079,iron,rim);
    for(const x of [-1,1]){
      box(p,d+x*w*.36,y-.156,0,.047,.164,.05,bronze);
    }
    beam(spot(p,0,y+.335),spot(p,dir*.55,y),.046,.051,bronze);
    box(p,d,y-.046,0,w*.71,.019,.091,glass);
    lamp(spot(p,d,y-.085),[.128,.077,.026],.75)
  }
  // Put the wayfinding blades to seaward. Even a boosted jump between
  // the old lamps and the fence stays entirely outside their projection.
  for(const post of [13,64,90]){
    const p={x:post*.7+.035,y:0,z:-.185,tx:1,tz:0};
    collar(p,0,-.493,0,.098,1.71,iron,8,.079);
    collar(p,0,1.209,0,.077,2.319,iron,8,.052);
    for(const y of [-.312,.081,1.087]){
      box(p,.126,y-.037,0,.27,.076,.081,iron,bronze);
      collar(p,0,y-.047,0,.108,.09,bronze)
    }
    collar(p,0,3.421,0,.087,.044,bronze);
    collar(p,0,3.52,0,.094,.081,iron,8,.118);
    collar(p,0,3.601,0,.118,.229,bronze,8,.008);
    blade(p,1.67,-1,0,3)
  }
  for(const d of [-2.1,2.1]){
    const p={x:gate+d,y:0,z:-.32,tx:d<0?1:0,tz:d<0?0:-1};
    collar(p,0,-.28,0,.203,.58,iron,8,.143);
    collar(p,0,.229,0,.15,3.33,iron,8,.086);
    for(const v of [.32,.872,1.149,3.406,3.484])collar(p,0,v,0,v<2?.176:.128,.049,bronze);
    collar(p,0,3.512,0,.177,.093,iron);
    collar(p,0,3.6,0,.113,.268,glass);
    collar(p,0,3.873,0,.191,.109,bronze,8,.076);
    lamp(spot(p,0,3.749),[.794,.49,.19],1.05);
    if(d<0)blade(p,1.98,-1,1,2);
    else blade(p,2.24,1,0,3)
  }
  // Reverse blade on the hotel side, clear of the timber handrail.
  const p=route.at(route.length-3.34,-2.098);
  collar(p,0,-.13,0,.13,3.86,iron,8,.08);
  for(const y of [.13,1.132,3.586])collar(p,0,y,0,.138,.059,bronze);
  collar(p,0,3.701,0,.116,.187,glass);
  collar(p,0,3.886,0,.15,.084,bronze,8,.071);
  lamp(spot(p,0,3.786),[.67,.429,.212],1.04);
  blade(p,1.86,-1,0,3);
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);
  const mat=new T.MeshBasicMaterial({map:enamel(),color:new T.Color(1.31,1.36,1.56)});
  const plates=new T.Mesh(geo,mat);
  plates.name='Hotel and embankment · double-sided enamel';root.add(plates);
  return mat.color
}
