// Brass inlays are flush to the tread. Both instruments and the lift shroud
// use the clearances of the original 80th floor survey.
import {foundry} from './workshop.js';
import model from '../assets/workshop/fieldglass.model.json';
import {summit,skyPier} from './waterfront-plan.js';
import {bevel} from './north-plan.js';
import {sign} from './north-type.js';
import {Press,ink,iron,metal,tin,slate,light,lit,blue,copper,brass,ivory,either,grate} from './north-engine.js';
const {PI,hypot,min,max,sin,cos,abs}=Math;
const {x:U,z:V,clock:[X,Z],y:H}=summit;
const honey=0xffac60,gold=0xffd289,pale=0xb9e7ff,navy=0x203451;
const arc=(x,z,r,a)=>[x+r*sin(a),z+r*cos(a)];
function rim(h,x,z,r,w,col,gain=0,n=72,y=.011){
   for(let j=0;j<n;j++){
      const a=j*PI*2/n,b=(j+1)*PI*2/n;
      const f=(r,a)=>[x+sin(a)*r,H+y,z+cos(a)*r];
      h.plane(f(r-w,a),f(r-w,b),f(r,b),f(r,a),gain?lit(col,gain):col,gain?light:metal)
   }
}
function marquetry(h){
   for(const [r,w,c,k] of [[2.32,.038,copper,0],[2.788,.047,brass,0],[2.821,.014,honey,.818],[3.816,.042,brass,0],[3.9,.022,copper,0],[5.247,.14,navy,0],[5.278,.034,gold,.312],[5.36,.023,brass,0]])rim(h,X,Z,r,w,c,k,120);
   for(let i=0;i<16;i++){
      const a=i*PI/8,r=i%2?4.139:5.045,w=i%2?.044:.089;
      const pt=(k,b,y=.015)=>[X+k*sin(b),H+y,Z+k*cos(b)];
      for(let s of either){
         h.tri(pt(2.887,a),pt(3.644,a+w*s),pt(r,a),s<0?0x8d583c:0xc1905a,metal);
         h.strip(arc(X,Z,3.159,a+.091*s),arc(X,Z,3.621,a+(w+.038)*s),H+.013,.014,.026,copper);
         const edge=arc(X,Z,3.613,a+s*(w+.038));
         h.strip(edge,arc(X,Z,r,a+s*.009),H+.013,.014,.022,i%2?brass:lit(gold,.571),i%2?metal:light);
         if(i%2)continue;
         for(let k=0;k<6;k++){
            const b=a+s*(.087+.034*k);
            h.strip(arc(X,Z,k%3===0?4.784:4.957,b),arc(X,Z,5.046,b),H+.014,.012,.024,k%3?copper:brass)
         }
      }
      const [x,z]=arc(X,Z,3.715,a);
      h.cylinder(x,H+.022,z,i%2?.045:.072,.016,lit(i===8?blue:gold,1.14),light,10)
   }
   const dx=skyPier.x;
   // Staggered inlays to the glass pier and the return lift.
   for(let j=0;j<11;j++){
      const z=Z-5.694-j*.928;
      for(const s of either){
        const x=dx+s*1.046;
        h.box(x,H+.009,z,.057,.021,.836,j%3?brass:lit(pale,.779),j%3?metal:light);
        h.box(x+.196*s,H+.011,z,.041,.017,.759,slate);
        if(j%3!==1)continue;
        h.strip([dx,z-.22],[dx+.398*s,z+.164],H+.013,.019,.042,lit(gold,.777),light)
      }
   }
}
function windBox(h,d){
   // One closed face on each side of the open lift doors. A roof light
   // and exposed reserve winch above a copper cap are visible on arrival.
   h.place(U,H,V,0,()=>d.place(U,H,V,0,()=>{
      for(const s of either){
         const f=s*1.758;
         h.box(-1.753,1.855,s*1.56,.149,3.697,.138,iron);
         h.box(-1.742,1.867,s*1.287,.145,3.682,.192,copper);
         for(const x of [-1.472,-.062,1.288]){
            h.box(x,1.798,f,.091,3.591,.103,iron);
            d.box(x,1.878,s*1.816,.043,2.948,.021,brass)
         }
         h.box(.002,.416,f,3.392,.821,.166,navy,grate);
         h.box(.002,.853,f,3.39,.098,.144,brass);
         for(let i=0;i<7;i++){
            const u=-1.337+i*.462;
            h.box(u,.427,s*1.862,.389,.642,.061,iron,grate);
            d.box(u,.633,s*1.908,.313,.035,.059,brass);
            d.box(u,.224,s*1.908,.281,.061,.059,copper)
         }
         for(let y of [1.023,1.132,2.822,3.374]){
            h.box(0,y,f,3.419,.042,.114,brass);
         }
         for(let x of [-1.211,1.226]){
            for(let j=0;j<3;j++){
               let u=x+.146*(j-1);
               h.box(u,1.933,s*1.797,.067,1.788,.046,slate);
               d.lamp(u,1.853,s*1.838,.023,1.779-.27*abs(j-1),.025,j===1?gold:honey,j===1?1.284:.581)
            }
         }
         sign(h,'highlift',-.012,2.982,s*1.908,2.508,s<0?PI:0,1.921,navy);
         for(let a of either)h.trim([a*1.566,3.436,f],[a*1.659,3.882,f*1.068],.139,copper);
         h.box(0,3.717,s*1.958,3.81,.124,.082,brass);
         d.lamp(0,3.737,s*2.003,3.671,.053,.054,gold,1.417)
      }
      for(let j=0;j<11;j++){
         const z=-1.44+j*.289;
         h.box(-1.758,1.746,z,.122,3.391,.123,navy,grate);
         d.box(-1.822,1.768,z,.029,3.044,.056,brass);
         if(j%3===2)d.lamp(-1.842,1.993,z,.018,1.191,.046,pale,.791)
      }
      for(let s of either)h.box(-1.846,s*1.576+1.738,0,.073,.064,3.081,brass);
      sign(h,'highlift',-1.886,2.422,-.007,2.266,-PI/2,1.824,navy);
      for(let i=0;i<3;i++){
         const q=bevel(.116,0,4.377-i*.35,4.22-i*.35,.38);
         h.podium(q,4.025+.105*i,.121,i===1?brass:iron,i===2?slate:navy,metal);
         if(i===0)h.rim(q,4.076,.052,.036,lit(gold,1.5),light)
      }
      h.box(-.421,4.524,.152,2.025,.478,2.76,navy,grate);
      h.box(-.421,4.727,.152,2.08,.028,2.811,brass);
      for(let i=0;i<14;i++)h.box(-1.289+.136*i,4.794,.152,.071,.12,2.619,tin);
      for(let i=0;i<3;i++){
        const x=.761+.26*i;
        d.pipe([[x,4.356,-1.196],[x,4.836,-1.021],[x,4.896,-.785],[x,4.896,.796],[x,4.827,1.103],[x,4.369,1.214]],.092,i===1?tin:copper,metal,18,8)
      }
      for(const s of either)for(const t of either){
         const x=s*1.514,z=t*1.575;
         h.cylinder(x,4.392,z,.113,.10,brass,metal,14);h.cylinder(x,4.514,z,.081,.162,lit(0xff5b35,2.132),light,14);
         h.cylinder(x,4.614,z,.098,.039,iron,metal,14)
      }
   }))
}
function binocular(s,kit,h,d,high){
   const right=s===1;
   const x=X+(right?5.247:-7.224),z=Z+6.727;
   const tone=right?0x99ffde:honey;
   high.item(x,z,1.52,.836);
   rim(h,x,z,.917,.074,brass,0,40);
   rim(d,x,z,.978,.013,tone,.74,40);
   h.box(x,H+.047,z,1.428,.081,.781,navy,grate);
   h.box(x,H+.093,z,1.407,.014,.737,brass);
   for(let i of either)for(let j of either){
      const u=x+i*.572,v=z+j*.219;
      d.cylinder(u,H+.113,v,.062,.042,copper,metal,10);
      d.cylinder(u,H+.143,v,.027,.03,lit(tone,.942),light,10)
   }
   // The control head is a remote eyepiece for the northern roof carriage.
   const yaw=right?-PI/2:PI/2;
   const unit=foundry(model,{name:right?'Sunfold glass':'Rivet glass',origin:[x,H+.106,z],yaw,
     key:[-1.6,4.66,1.332],fill:[2.673,3.096,-1.3],ambient:[.214,.242,.379],strength:1.178,
     tungsten:right?[1.537,1.218,.916]:[2.146,1.301,.634],day:[.342,.732,1.844]});
   kit.group.add(unit.group);
   kit.changes.push((t,p,camera)=>{
      const v=unit.group.visible=hypot(p.x-x,p.z-z,p.y-H)*(camera.userData.lodScale||1)<75;
      if(v)unit.links.Pitch.rotation.x=-.31+.047*sin(t*.412+s*.97)
   });
   return {x,z,id:right?2:4,label:right?'看晴棚　·　接通东岸观景镜':'看铆湾　·　接通西岸观景镜',
     near:p=>{
        const dx=p.x-x,dz=p.z-z,r=hypot(dx,dz);
        return r<2.853&&dx*sin(p.a)+dz*cos(p.a)>r*.479
     }}
}
export function zenithWork(kit,high,sides){
   const h=new Press(),d=new Press();
   windBox(h,d);marquetry(d);
   const lenses=either.map(s=>binocular(s,kit,h,d,high));
   for(const [a,b] of sides){
      const length=hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(length/2.804);
      const dx=(b[0]-a[0])/length,dz=(b[1]-a[1])/length; 
      const to=(i,v=0)=>[a[0]+dx*length*i/n-dz*v,a[1]+dz*length*i/n+dx*v];
      h.strip(to(0,.124),to(n,.124),H+.092,.084,.069,copper);
      for(let i=0;i<n;i++){
         const [u,v]=to(i,.056);
         h.strip(to(i,.051),to(i+1,.051),H+.381,.02,.058,brass);
         d.strip(to(i+.064,.186),to(i+.936,.186),H+.014,.02,.037,lit(gold,.758),light);
         h.cylinder(u,H+.305,v,.09,.442,iron,metal,8);
         h.cylinder(u,H+.549,v,.093,.073,brass,metal,8);
         h.cylinder(u,H+.624,v,.056,.093,lit(i%3===0?pale:gold,1.253),light,10);
         h.cylinder(u,H+.679,v,.071,.022,brass,metal,10);
         if(i%2===0)for(let j=0;j<7;j++){
            const t=i+.376+.041*j;
            d.strip(to(t,.292),to(t,.459+((j%3===0)?.143:0)),H+.012,.018,.023,j===3?brass:ink)
         }
      }
   }
   kit.add(h,'Aureole · the north relay',165);
   kit.add(d,'Aureole · marquetry and skirting',69);
   return lenses
}
