// The northern face of the old arch carries the pond's hydraulic return.
// The moving clothes of the garden do not intrude into the service lane.
import {Press,light,metal,grate,lit,iron,ink,slate,tin,brass,copper,ivory,tau,either as S} from './north-engine.js';
import {sign} from './north-type.js';
const {sin,cos,PI,hypot,max,min}=Math;
const x=-232.168,z=-527.106,y=4.59,vc=2.694;
const ox=0x25444e,green=0x22605f,verdant=0x408568,blue=0x168b9c,ice=0x8eeedb,amber=0xffbe61;
function chamber(h,d){
   h.box(0,2.482,.048,8.53,5.041,.143,ox,grate);
   h.box(0,.366,.359,9.076,.823,.866,slate,grate);
   h.box(0,.769,.472,8.966,.107,.879,brass);
   h.box(0,4.98,.401,8.849,.428,1.046,copper);
   h.lamp(0,4.728,.746,7.021,.07,.281,ivory,1.143);
   h.box(0,5.242,.424,9.067,.112,1.154,ox);
   for(let s of S){
      const u=s*3.964;
      h.box(u,2.772,.365,.497,4.937,.684,iron);
      h.box(u,2.786,.688,.241,4.868,.154,copper);
      h.lamp(u,2.647,.804,.097,3.571,.089,amber,1.401);
      h.box(u,.978,.613,.683,.642,.641,ox);
      h.box(u,4.454,.614,.662,.531,.608,green);
      h.trim([u,4.079,.641],[u-.877*s,4.913,.641],.149,brass);
      h.box(s*2.868,vc,.216,1.358,3.662,.167,ink,grate);
      for(let j=0;j<3;j++){
         const X=s*(2.391+.473*j),height=2.131+.323*(2-j);
         h.cylinder(X,vc,.389,.186,3.617,copper,metal,9);
         h.cylinder(X,vc,.438,.19,height,green,metal,10);
         h.lamp(X,vc,.634,.069,height-.075,.031,ice,1.127);
         for(let k of S){
            h.cylinder(X,vc+k*(height/2+.043),.424,.22,.145,brass,metal,10);
            h.cylinder(X,vc+k*1.739,.4,.239,.178,iron,metal,10)
         }
         for(let j=0;j<=8;j++){
            const Y=vc+j*.235-.931;
            d.box(X+s*.131,Y,.629,j%4?.079:.141,.036,.054,ivory)
         }
      }
      for(let j=0;j<3;j++){
         d.pipe([[s*(2.39+j*.473),1.096,.503],[s*(2.33+j*.451),.946,.693],[s*(2.08+j*.421),.84,.767],[s*(1.714+j*.423),.767,.791]],.053,copper,metal,9,7)
      }
      h.box(2.92*s,.945,.372,1.634,.32,.714,green,grate);
      h.box(2.92*s,4.49,.372,1.631,.337,.712,green,grate);
      for(let j=0;j<6;j++)h.box(s*(2.27+.251*j),4.553,.79,.121,.221,.083,brass)
   }
   h.disk(0,vc,.27,2.087,.332,iron,metal,48);
   h.disk(0,vc,.474,1.72,.089,green,metal,52);
   h.ring(0,vc,.544,1.977,.092,copper,metal,58,8);
   h.ring(0,vc,.567,1.524,.066,brass,metal,58,8);
   h.ring(0,vc,.533,1.425,.035,lit(ice,1.164),light,58,7);
   for(let i=0;i<48;i++){
      const a=tau*i/48;
      h.radial(0,vc,.59,a,i%4?1.768:1.61,1.868,i%4?.061:.087,.071,i%4?brass:lit(amber,1.124),i%4?metal:light);
      if(!(i%2))d.disk(cos(a)*1.975,vc+sin(a)*1.975,.627,.059,.062,tin,metal,7)
   }
   h.disk(0,vc,.741,.422,.482,copper,metal,24);
   h.disk(0,vc,.988,.294,.087,ox,metal,24);
   h.disk(0,vc,1.054,.169,.112,lit(amber,1.253),light,14);
   sign(h,'pumphead',0,.682,1.033,3.086,0,1.302,ox,brass)
}
function wheel(){
   const h=new Press();
   for(let i=0;i<9;i++){
      const a=tau*i/9;
      const p=(t,s,y)=>[(.277+t)*cos(a+.36*t+s*.159),(.277+t)*sin(a+.36*t+s*.159),y];
      for(let j=0;j<6;j++){
         const u=j*.177,v=u+.177;
         h.q(p(u,-1,0),p(u,1,0),p(v,1,0),p(v,-1,0),j>3?verdant:blue);
         h.trim(p(u,0,.019),p(v,0,.019),.067,brass);
         h.trim(p(u,1,.016),p(v,1,.016),.031,lit(ice,.942),light)
      }
      h.trim(p(1.058,-1,0),p(1.058,1,0),.066,copper)
   }
   return h
}
export function returnPump(kit){
   const h=new Press(),d=new Press();
   h.place(x,y,z,PI,()=>d.place(x,y,z,PI,()=>chamber(h,d)));
   kit.add(h,'After Rain · pump house',236);
   kit.add(d,'After Rain · oil pipes',72);
   const impeller=kit.add(wheel(),'After Rain · impeller',Infinity,false,{moving:true});
   impeller.position.set(x,y+vc,z-.705);
   impeller.rotation.order='YXZ';impeller.rotation.y=PI;
   kit.pool(x,z-1.504,ice,6.749,3.734,.414);
   kit.api.lily.impeller=impeller;
   kit.changes.push((t,p,cam)=>{
      impeller.visible=hypot(p.x-x,p.y-y,p.z-z)*(cam.userData.lodScale||1)<176;
      if(impeller.visible)impeller.rotation.z=.674*kit.api.lily.travel(t)
   })
}
