// Last-mile freighters. In this frame +Z is the nose, +X faces the kerb.
// The rack, its load and the descending rear shutter have separate silhouettes.
import {Press,lit,ink,slate,silver,tin,ivory,copper,brass,pearl,either as S,tau,metal,light,foliage,clear} from './north-engine.js';
import {bevel} from './north-plan.js';
import {livery} from './porter-ways.js';
const {PI,sin,cos}=Math;
const pan=0x141b2a,night=0x0c1321,fastener=0xded9bd,red=0xff3c26;
const paint={
  basin:[0xcf5624,0x603a30],glass:[0x349888,0x204755],
  letter:[0xa7344c,0x592035],seam:[0x7368b8,0x2c2546]
};
const pad=(g,x,z,w,d,y,h,r,c,cap=c)=>g.podium(bevel(x,z,w,d,r,1),y,h,c,cap,metal,ink);
const rim=(g,x,z,w,d,y,h,r,c)=>g.rim(bevel(x,z,w,d,r,1),y,h,.019,c,light);
function shoe(g,x,z,hue){
   g.cylinder(x,.048,z,.199,.138,slate,metal,10);
   g.cylinder(x,-.031,z,.191,.034,lit(hue,1.28),light,12);
   g.cylinder(x,-.066,z,.171,.035,brass,metal,12);
   g.cylinder(x,-.091,z,.149,.029,ink,metal,12);
   g.cylinder(x,-.107,z,.121,.009,lit(hue,.72),light,12);
   g.cylinder(x,-.116,z,.067,.024,tin,metal,10)
}
// Faceted shield for the ranging optics, with a visor over the lenses.
function prow(g,c,k,hue,extra){
   const loops=[
     [.291,.644,.193,1.276,.145],[.51,.624,.215,1.228,.171],
     [.64,.581,.219,1.157,.193],[1.003,.492,.241,.716,.096],[1.052,.461,.268,.656,.096]
   ].map(([y,w,z,v,r])=>[[-w,z],[w,z],[w,v-r],[w-r,v],[r-w,v],[-w,v-r]].map(([x,z])=>[x,y,z]));
   for(let j=1;j<loops.length;j++){
      const a=loops[j-1],b=loops[j];
      for(let i=0;i<6;i++){
        const n=(i+1)%6;
        g.q(a[i],a[n],b[n],b[i],j===3?0x162a41:j===2||j===4?c:k,metal)
      }
   }
   pad(g,0,.462,.974,.463,1.042,.042,.121,c);
   pad(g,0,.447,.641,.355,1.08,.017,.051,slate);
   const [b,t]=loops.slice(2);
   for(const s of S){
      g.lamp(.382*s,.437,1.258,.162,.048,.038,pearl,2.15);
      g.lamp(.498*s,.512,1.167,.233,.026,.024,hue,1.69,-s*.75);
      g.lamp(.655*s,.42,.751,.026,.039,.684,hue,1.17);
      if(!extra)continue;
      const i=s===1?3:4;
      g.trim(b[i],t[i],.027,brass);
      g.trim(b[s===1?2:5],t[s===1?2:5],.023,tin);
      g.box(.584*s,.601,.545,.105,.118,.298,ink,metal);
      g.lamp(.641*s,.617,.551,.011,.026,.124,ivory,1.12);
      for(let j=0;j<4;j++){
         g.trim([.584*s,.766,.319+j*.066],[.61*s,.634,.369+j*.066],.023,silver)
      }
      g.trim([.48*s,.302,1.27],[.649*s,.302,1.121],.026,silver);
      g.box(.322*s,.394,1.268,.313,.082,.025,night,metal);
      g.lamp(.263*s,.404,1.285,.148,.033,.018,ivory,1.84)
   }
   g.lamp(0,.599,1.21,.714,.012,.025,hue,1.134);
   if(extra){
      for(let j=-3;j<=3;j++)g.box(0,1.1,.438+j*.037,.349,.016,.016,ink,metal);
      g.disk(0,.446,1.254,.133,.064,pan,metal,12);
      g.ring(0,.446,1.293,.099,.011,brass,metal,14,4);
      g.disk(0,.446,1.301,.052,.015,lit(hue,1.4),light,9);
      g.segment([.127,.683],[.062,.75],1.115,.019,.019,lit(hue,.66),light);
      for(let j=-1;j<=1;j++){
         g.trim([j*.179-.048,.733,1.054],[j*.179+.061,.89,.868],.014,lit(0x7ecdf2,.337),light)
      }
   }
}
function keel(g,hue,c,k,extra){
   pad(g,0,0,1.401,2.595,.109,.136,.196,ink,k);
   pad(g,0,-.014,1.493,2.632,.242,.061,.237,k,tin);
   rim(g,0,-.014,1.507,2.649,.275,.022,.237,lit(hue,1.25));
   pad(g,0,-.496,1.379,1.504,.299,.098,.099,c,k);
   for(const s of S){
      g.lamp(s*.469,.19,-1.288,.214,.077,.038,red,1.5);
      g.box(s*.718,.206,.007,.088,.19,1.906,c,metal);
      g.lamp(s*.769,.172,.038,.013,.026,1.837,hue,1.37);
      if(!extra)continue;
      for(const j of S){
         shoe(g,.511*s,.958*j,hue);
         g.box(.723*s,.235,j*.873,.104,.165,.353,slate,metal);
         for(let i=-1;i<=1;i++)g.box(.778*s,.212,.873*j+i*.071,.024,.091,.032,brass,metal);
         g.trim([.199*s,.083,j*.239],[.482*s,.068,j*.799],.04,tin)
      }
      g.box(s*.631,.107,0,.104,.134,1.276,ink,metal);
      for(let i=-5;i<=5;i++)g.box(s*.684,.076,.108*i,.024,.051,.042,silver,metal);
      g.box(.511*s,.365,-1.276,.109,.07,.063,ink,metal);
      g.lamp(.511*s,.365,-1.314,.067,.03,.018,ivory,.916);
      g.box(.236*s,.079,-1.216,.095,.116,.141,copper,metal)
   }
   if(extra){
      pad(g,0,0,.694,2.127,-.022,.133,.21,slate);
      g.box(0,-.041,-.162,.49,.044,1.116,ink,metal);
      for(let i=-4;i<=4;i++)g.box(0,-.074,i*.112-.162,.395,.032,.041,tin,metal)
   }
}

// A fishbone roof for Living Cargo. Two blue fruit trays slide under the glass.
function seed(g,v,hue){
   const z0=-1.131,z1=.182;
   for(const s of S){
     const sec=z=>[[.021*s,1.37,z],[.49*s,1.276,z],[.626*s,1.095,z],[.626*s,.632,z]];
     for(let j=1;j<4;j++)v.q(sec(z0)[j],sec(z1)[j],sec(z1)[j-1],sec(z0)[j-1],0x77bfa2,clear);
     for(let j=0;j<5;j++){
       const a=sec(z0+j*(z1-z0)/4);
       for(let i=1;i<4;i++)g.trim(a[i-1],a[i],.034,j%4?0x68ac99:brass)
     }
     g.trim(sec(z0)[1],sec(z1)[1],.023,lit(hue,1.227),light);
     g.trim(sec(z0)[2],sec(z1)[2],.032,fastener);
     v.q(sec(z0)[2],sec(z0)[1],sec(z0)[0],[0,1.095,z0],0x80d8bb,clear)
   }
   g.box(0,1.376,-.467,.112,.055,1.36,brass,metal);
   for(let j=0;j<2;j++){
      const z=j*.601-.779;
      g.box(0,.51,z,1.056,.207,.52,0x184693,metal);
      for(const s of S)g.box(.517*s,.627,z,.043,.039,.534,pearl,metal);
      g.box(0,.604,z,.98,.074,.481,0x553b32,metal);
      for(let i=-2;i<=2;i++){
         const x=.196*i,u=z+.087*sin(i+j*3);
         for(let n=0;n<10;n++){
            const a=tau*(i*.27+j*.1+n*.38196),r=.134-.065*cos(n*.75);
            const l=.251+.171*sin(n*.745+j+2*i),p=x+cos(a)*r*.59,q=u+sin(a)*r*.59;
            const c=[0x6fbb5e,0x2f8752,0x80bc78,0xe7a45e,0x4e9e46][n%5];
            const point=[x+cos(a)*r,.719+l,u+sin(a)*r],f=.624+l*.747;
            g.q([x,.616,u],[p+.05*sin(a),f,q-.05*cos(a)],point,[p-.05*sin(a),f,q+.05*cos(a)],c,foliage)
         }
         if(i%2===0)g.sphere(x,.995+.043*i,u,.059,0xf29e52,foliage,7,1.136)
      }
   }
   g.lamp(0,1.322,-.47,.121,.017,1.244,ivory,1.54)
}
// Interlocking film cans and the bigger drum from the floating dry dock.
function reel(g,y,z,r,w,c,hue,film){
   g.cylinder(0,y,z,r*.804,w-.047,night,metal,16,'x');
   for(let j=-4;j<=4;j++)g.cylinder((w-.214)*j*.105,y,z,r*(.828+.009*sin(j)),.062,j%2?c:film?0x53508f:0xc57638,metal,18,'x');
   for(const s of S){
     const x=w*.5*s;
     g.place(x,y,z,s*PI/2,()=>{
       g.disk(0,0,-.037,r,.079,c,metal,24);
       g.disk(0,0,.011,r*.861,.019,film?0x695aa1:0x5c3e33,metal,20);
       for(let i=0;i<7;i++){
          const a=tau*i/7;
          if(film)g.disk(r*.598*cos(a),r*.598*sin(a),.029,r*.178,.025,pan,metal,8);
          else g.radial(0,0,.032,a,r*.177,r*.901,.046,.047,brass);
       }
       g.ring(0,0,.026,r*.89,.011,lit(hue,1.51),light,24,4);
       g.disk(0,0,.064,r*.294,.101,tin,metal,12);
       g.disk(0,0,.117,r*.198,.024,lit(hue,.937),light,8)
     })
   }
}
function crates(g,v,variant,hue,c,k){
   if(variant==='glass'){seed(g,v,hue);return}
   if(variant==='basin'){
      reel(g,.856,-.447,.451,1.171,c,hue,false);
      for(const s of S){
         g.trim([s*.732,.855,-.447],[s*.692,.378,-.061],.058,slate);
         g.trim([s*.732,.855,-.447],[s*.692,.378,-.837],.058,slate);
         for(const j of S)g.box(.527*s,.511,-.448+j*.542,.149,.221,.119,brass,metal)
      }
      g.box(0,.551,-.982,.847,.268,.206,ink,metal);
      for(let i=-3;i<=3;i++)g.box(i*.108,.555,-1.092,.082,.207,.026,tin,metal);
      return
   }
   if(variant==='seam'){
      for(const z of [-.787,-.14])reel(g,.744,z,.319,1.077,silver,hue,true);
      for(const s of S){
         g.box(s*.60,.508,-.464,.101,.113,1.287,pan,metal);
         for(let j=0;j<11;j++)g.lamp(s*.659,.516,j*.107-1.004,.014,.066,.043,hue,.937);
         g.trim([.547*s,1.133,-1.018],[.547*s,1.133,.057],.066,brass);
         g.box(.553*s,.911,-.462,.065,.516,.044,c,metal)
      }
      pad(g,0,-.456,1.165,1.22,1.09,.106,.175,slate,c);
      pad(g,0,-.461,1.021,1.126,1.196,.054,.178,k);
      g.lamp(0,1.261,-.458,.68,.014,.063,hue,1.167);
      return
   }
   // The side of the mail chest is an embossed envelope. Parcels have
   // different dimensions and bands and are visible through the open rear.
   pad(g,0,-.443,1.299,1.357,1.102,.157,.09,k,c);
   for(const s of S){
      g.box(s*.612,.764,-.456,.082,.733,1.171,c,metal);
      g.box(s*.66,.833,-.456,.018,.431,.872,k,metal);
      for(const j of S){
        g.trim([s*.681,1.038,-.456+j*.425],[s*.681,.751,-.456],.019,lit(hue,1.025),light);
        g.trim([s*.678,.626,-.456+j*.425],[s*.678,.811,-.456+j*.093],.015,brass);
        g.box(.665*s,.653,-.46+j*.538,.053,.594,.07,brass,metal)
      }
      g.cylinder(s*.685,.751,-.456,.062,.037,0xf1be6d,metal,12,'x')
   }
   g.box(0,1.269,-.47,.617,.03,.148,ink,metal);
   g.lamp(0,1.286,-.47,.491,.018,.043,hue,.97);
   for(let j=0;j<3;j++){
     const w=.438+.068*sin(j*3.875);
     for(const [a,x] of [[w,-.521+w/2],[1.01-w,w/2]]){
        g.box(x,.498+j*.207,-.776,a-.013,.195,.56,x<0?0xc78b64:0xbeb199,metal);
        g.box(x+.054,.496+j*.207,-.776,.038,.202,.579,k,metal);
        g.box(x-.091,.509+j*.207,-1.061,.11,.08,.017,ivory,metal)
     }
   }
}

// A single independent roller per van. Scaling about the top cross-beam
// draws the slats into a head cassette when the load is ready for pickup.
export function carrier(variant){
   const hue=livery[variant],[c,k]=paint[variant],g=new Press(),v=new Press(),low=new Press(),gate=new Press(),wash=new Press(),slow=new Press();
   for(const base of [g,low]){
      const near=base===g;
      keel(base,hue,c,k,near);prow(base,c,k,hue,near);
      for(const s of S){
         base.box(.589*s,.734,-1.143,.114,.744,.117,k,metal);
         base.lamp(.59*s,.78,-1.212,.033,.612,.027,hue,1.213);
         base.box(.563*s,.74,.161,.111,.725,.1,slate,metal);
         base.lamp(.621*s,.822,.152,.029,.469,.038,hue,.89)
      }
      base.box(0,1.095,-1.134,1.284,.127,.167,ink,metal);
      base.lamp(0,1.112,-1.224,1.133,.025,.021,hue,1.518)
   }
   pad(low,0,-.49,1.157,1.276,.399,variant==='basin'?.897:.814,.114,k,c);
   low.lamp(0,variant==='basin'?1.31:1.228,-.497,.273,.035,.83,hue,.67);
   g.box(0,.737,.197,1.086,.67,.042,slate,metal);
   g.lamp(0,1.025,-1.117,.977,.028,.109,ivory,.91);
   for(const s of S){
      slow.lamp(.243*s,.201,-1.308,.19,.046,.021,red,2.87);
      slow.lamp(.449*s,.449,-1.225,.111,.021,.024,red,1.833);
      g.box(.516*s,.45,-1.186,.058,.251,.046,brass,metal);
      gate.box(s*.428,-.547,0,.041,.101,.074,brass,metal)
   }
   gate.box(0,-.329,0,1.053,.644,.046,k,metal);
   for(let j=0;j<8;j++)gate.box(0,-.049-.078*j,-.027,1.015,.051,.028,c,metal);
   gate.box(0,-.494,-.049,.354,.12,.049,pan,metal);
   gate.lamp(0,-.494,-.078,.253,.031,.021,hue,1.08);
   crates(g,v,variant,hue,c,k);
   // Shader uses metres, so the fan reflection doesn't stretch with the road.
   const p=[[-2.4,-2.55],[2.4,-2.55],[2.4,5.72],[-2.4,5.72]];
   wash.plane(...p.map(([x,z])=>[x,0,z]),hue,30,p);
   return {shell:g,glass:v,far:low,gate,wash,slow}
}
