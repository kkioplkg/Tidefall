import {crew} from './river-life-crew.js';
import {skinTones} from './wardrobe.js';

const {cos,sin,PI}=Math;
const tau=2*PI;

// From across the basin each face occupies a few pixels. Keep the stances
// and colour silhouettes in the packet batch, without drawing a second rig.
export function passengers(g,paint){
  const colours=[0xb6aaac,0x463435,0x292637,0x382525,0x212437,0xaaa5b8,0x2b2125];
  for(const r of crew){
    const {i,x,y,z,yaw,size,seat,role}=r;
    const dx=cos(yaw)*size,dz=sin(yaw)*size;
    const at=(u,h,v)=>[x+u*dx+v*dz,y+h*size,z+v*dx-u*dz];
    const id=i===1?12:13+i;
    const tone=(code,tag=-id)=>paint(code,tag);
    const shell=tone(r.shell),leg=tone(r.leg),cap=tone(colours[i]),pale=tone(skinTones[r.style]);
    const shoe=tone(0x241d24),trim=tone(r.accent);
    const hip=seat?seat/size+.089:.94;
    const oval=(u,h,v,a,b,c,m)=>g.bulb(at(u,h,v),[a*size,b*size,c*size],m,5,4);
    const limb=(pts,r,m)=>g.pipe(pts.map(a=>at(...a)),r,m,4);
    function trunk(rows,c){
      g.sheet(5,rows.length-1,(u,v,i,j)=>{
        const [h,w,d,a]=rows[j];
        return at(w*cos(tau*u),hip+h,a-d*sin(tau*u));
      },c,false,true);
    }
    const lean=role==='book'||role==='rail'?.101:seat||role==='helm'?.058:.019;
    trunk([[-.061,.153,.119,0],[.077,.172,.124,.011],[.288,.173,.137,lean*.77],
      [.458,.207,.115,lean],[.507,.159,.091,lean],[.547,.062,.061,lean]],shell);
    trunk([[.495,.114,.092,lean],[.544,.101,.089,lean],[.592,.073,.075,lean+.016]],trim);
    const top=hip+.693,face=lean+.026;
    oval(0,top,face,.084,.118,.102,pale);
    oval(0,top+.067,face-.033,.095,.081,.102,cap);
    if(role==='wave')oval(0,top+.113,face-.104,.059,.066,.056,cap);
    else if(r.style%2===0)oval(0,top+.017,face-.079,.098,.105,.071,cap);
    for(const s of [-1,1]){
      let elbow=[s*.257,hip+.182,.058],wrist=[s*.259,hip-.057,.13];
      const raised=role==='wave'&&s===1;
      if(raised){
        elbow=[.406,hip+.466,.153];wrist=[.434,hip+.726,.234];
      }else if(seat){
        elbow=[s*.229,hip+.19,.148];wrist=[s*.148,hip+.131,.388];
      }else if(role==='helm'){
        elbow=[s*.24,hip+.203,.203];wrist=[s*.192,hip+.136,.518];
      }else if(role==='rail'){
        elbow=[s*.242,hip+.176,.126];wrist=[s*.213,hip+.024,.356];
      }
      limb([[s*.16,hip+.453,lean],elbow,wrist],[.084,.067,.046],raised?tone(r.shell,-31):shell);
      oval(...wrist,.039,.068,.037,raised?tone(skinTones[r.style],-31):pale);
      if(seat){
        limb([[s*.091,hip-.009,0],[s*.114,hip-.021,.403],[s*.147,.093,.456]],[.092,.079,.061],leg);
        oval(s*.15,.081,.519,.071,.079,.13,shoe);
      }else{
        const v=(s===1?.048:-.036)*(i%2?1:-1);
        limb([[s*.081,hip-.015,0],[s*.111,.516,v+.03],[s*.164,.092,v]],[.091,.081,.058],leg);
        oval(s*.164,.071,v+.042,.077,.066,.13,shoe);
      }
    }
  }
}
