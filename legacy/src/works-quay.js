// The foundry waterline. Build around the surveyed concrete caissons of
// the old railyards, without duplicating towers on top of their roof plant.
import {Press,lit,metal,grate,light,iron,ink,tin,slate,silver,brass,copper,ivory,tau,either as S} from './north-engine.js';
import {foundryTender} from './foundry-tender.js';
import {boathouse} from './works-landing.js';
import {bevel,stamp} from './north-plan.js';
const {max,min,sin,cos,PI,hypot,round}=Math;
const wash=0x2a4955,berry=0x60343b,salt=0x756568,oxide=0xaa4a34,green=0x37a88c;
const pearl=0xffdb9b,ice=0x8fdaef,lightbox=0xff956b;
function caisson(h,d,n,H,colour,a,b,depth){
   const F=6.393,v=a-.56,f=max(1,round((H-F-.804)/3.372)),delta=(H-F-.804)/f;
   const outer=depth+.09;
   const L=a+.007;
   const U=2*v/n;
   // Short, boxed projecting runs of glazing, set in a solid stone reveal.
   h.box(0,(F+H)/2,outer,2*L,H-F,.181,iron,grate);
   h.plane([-v,F+.217,outer+.137],[v,F+.217,outer+.137],[v,H-.587,outer+.137],[-v,H-.587,outer+.137],
      colour,23,[[b,0],[b+n*2.07,0],[b+n*2.07,f*3.52],[b,f*3.52]]);
   for(let j=0;j<=n;j++){
      const u=U*j-v,edge=j===0||j===n,broad=j%3===0;
      const mid=(H+F)/2;
      h.box(u,mid,outer+.183,edge?.409:broad?.221:.098,H-F,edge?.496:broad?.386:.249,broad?colour:tin);
      if(edge||broad)h.box(u,mid,outer+.402,.069,H-F-.21,.178,brass)
   }
   for(let j=0;j<=f;j++){
      const y=F+.217+delta*j,shade=j%3===1;
      h.box(0,y,outer+.243,2*v+.691,shade?.486:.217,shade?.758:.316,shade?colour:slate,shade?grate:metal);
      if(shade){
          h.box(0,y-.226,outer+.447,2*v+.782,.084,.497,copper);
          for(let k=1;k<n;k+=3)d.lamp(U*k-v+.131,y+.179,outer+.649,1.366,.066,.097,b===1?pearl:ice,1.158)
      }
   }
   h.box(0,H-.157,outer+.146,2*L+.341,.396,.488,iron,grate);
   h.box(0,H+.097,outer+.167,2*L+.52,.141,.713,colour);
   h.lamp(0,H-.176,outer+.463,2*L-.361,.071,.066,b===1?pearl:ice,1.21);
   h.box(0,F-.044,outer+.106,2*L+.131,.384,.53,ink);
   h.box(0,4.763,outer,2*L,2.991,.371,wash,grate);
   for(let j=-2;j<=2;j++){
      const x=j*v*.399;
      h.box(x,5.527,outer+.231,U*.953,.796,.21,ink,grate);
      h.lamp(x,5.981,outer+.331,U,.058,.096,colour===berry?lightbox:ice,.943);
      for(let s of S)d.box(x+U*.437*s,5.307,outer+.312,.078,1.745,.271,copper)
   }
}
function hoist(h,d,x,z,y){
   const x0=x-8.767;
   d.box(x0,y*.5+2,z,.526,y-4.113,1.346,iron,grate);
   for(let s of S){
      h.box(x0-.267,y*.5+2,z+.684*s,.386,y-4.207,.259,oxide);
      h.box(x0-.398,y-.471,z+.684*s,.166,.476,.191,brass)
   }
   for(let j=0;j<y-6;j+=3.376){
      const k=5.16+j;
      if(k+.82>y)break;
      h.box(x0-.381,k,z,.317,.317,1.41,slate);
      if(k+3.375<y)d.trim([x0-.34,k,z-.679],[x0-.34,k+3.375,z+.679],.094,brass)
   }
   const a=x0-1.824;
   h.box(a,y-.164,z,4.169,.327,1.534,iron);
   for(let s of S){
      h.trim([x0,y-1.832,z+s*.639],[a-1.138,y-.21,z+s*.639],.211,oxide);
      h.lamp(a-1.882,y+.077,z+s*.581,.15,.134,.154,lightbox,1.18)
   }
   const length=min(5.123,y-8.623);
   for(let s of S)d.trim([a-1.269,y-.33,z+s*.265],[a-1.269,y-length,z+s*.265],.046,brass);
   d.box(a-1.269,y-length,z,.542,.265,.765,oxide);
   d.ring(a-1.269,y-length-.237,z,.216,.063,brass,metal,10)
}
export function worksQuay(kit){
   const plots=kit.scene.getObjectByName('Railyards')?.userData.roofPlots;
   if(!plots)return;
   const h=new Press(),d=new Press(),deck=new Press();
   for(const [x,y,z,w,height,depth,active] of plots){
      if(!active||x< -337||x> -257||z> -471||depth!==17||y<8.1)continue;
      const H=y+.132,flag=z===-523;
      const id=stamp(802,x,z),index=id%4;
      const col=[berry,salt,oxide,0x285364][index];
      const base=bevel(x,z,17.964,20.901,.911,1);
      h.podium(base,1.368,3.129,slate,tin,grate);
      h.rim(base,4.521,.154,.387,iron);
      h.rim(base,4.657,.072,.129,lit(flag?lightbox:ice,.918),light);
      for(let k=0;k<4;k++){
         const m=k%2,bearing=PI+k*PI/2,inset=!m?8.15:9.5;
         // Upper workrooms face the canal. Narrow alleys receive a row
         // of hopper windows. No enlarged billboard image on these returns.
         const form=()=>caisson(h,d,m?9:7,H,col,inset,1+index, m?8.15:9.5);
         d.place(x,0,z,bearing,()=>h.place(x,0,z,bearing,form))
      }
      if(x>=-317&&((z===-497&&x< -257)||z===-523&&x< -297))hoist(h,d,x,z,H);
      if(flag)kit.pool(x,z-10.8,lightbox,11,5.783,.592);
      for(const s of S){
         const u=x+s*7.432;
         h.cylinder(u,5.463,z-10.312,.174,2.817,copper,metal,9);
         d.cylinder(u,6.931,z-10.312,.239,.163,lit(pearl,1.128),light,10)
      }
   }
   // A narrow maintenance quay east of the last three trusses, along the
   // west edge of the return basin. Bollards and fenders break the waterline.
   for(const [x,z,w,angle] of [[-286.983,-522.94,18.34,PI/2],[-273.097,-512.812,29.84,PI]]){
      const side=angle===PI,tf=side?oxide:wash;
      deck.place(x,0,z,angle,()=>{
         deck.box(0,4.391,0,w,.506,2.393,iron,grate);
         deck.box(0,4.661,0,w,.081,2.456,tf);
         deck.lamp(0,4.469,1.211,w-.192,.109,.077,pearl,1.195);
         const n=Math.ceil(w/3.34);
         for(let i=0;i<n;i++){
            const u=w*((i+.5)/n-.5);
            deck.cylinder(u,3.811,.771,.247,2.69,iron,metal,10);
            deck.cylinder(u,5.013,.771,.336,.214,brass,metal,10);
            deck.box(u,4.26,1.237,.614,.811,.356,ink,grate);
            deck.box(u,4.682,1.287,.621,.121,.313,oxide);
            if(i%2){
               deck.cylinder(u,5.213,-.724,.163,1.213,tf,metal,8);
               deck.cylinder(u,5.819,-.724,.136,.297,lit(ice,1.416),light,8);
               deck.cylinder(u,6.027,-.724,.24,.163,brass,metal,8)
            }
         }
      })
   }
   boathouse(kit,h,d,deck);
   foundryTender(kit);
   kit.add(h,'West works · repair sheds',344);
   kit.add(d,'West works · brackets',116);
   kit.add(deck,'West works · maintenance quay',279)
}
