import {vapour} from './shop-window-steam.js';
import {lit,metal,timber,concrete,grate,light,slate,tin,iron,ivory,copper,ink,brass,either} from './north-engine.js';
import {maple,ash,terracotta,papaya,ecume,bronze,sable,pine,indigo,cream,teal,clay,tones,rim,vermilion,
   lightWell,lamp,bench,crate,doorTags,stool,leaflet,herb,shelves,joinery,teapot,glassware} from './shop-window-fittings.js';
const {sin,cos,abs,PI}=Math;

// A crossed-out check on the brass price rail, a spare glass and
// a folded tea towel break the rhythm of the identical counter stools.
function serviceShelf(p){
   const y=1.367;
   p.box(-2.109,y+.035,-1.581,.574,.071,.53,sable,timber);
   for(let j=0;j<4;j++){
      const t=y+.078+j*.043;
      p.turn(-2.117,t,-1.584,[[.093,0],[.211,.037],[.211,.058],[.091,.022],[0,.023]],j===1?teal:cream,metal,9,'y')
   }
   glassware(p,-2.127,y+.245,-1.595,.106,teal);
   p.box(2.121,y+.022,-1.452,.558,.046,.603,cream,timber);
   p.box(2.122,y-.115,-1.147,.554,.283,.035,cream,timber);
   for(const u of [1.944,2.265]){
      p.box(u,y+.047,-1.45,.042,.007,.619,teal,timber);
      p.box(u,y-.111,-1.122,.042,.287,.016,teal,timber)
   }
   glassware(p,2.112,y+.044,-1.539,.131,pine);
   p.box(-.75,1.196,-1.202,.975,.051,.061,brass);
   for(let i=-2;i<=2;i++){
      const X=-.75+i*.181,H=.219+.054*(i%3);
      p.box(X,1.189-H*.5,-1.163,.144,H,.019,i===1?papaya:cream,concrete);
      p.box(X,1.193,-1.147,.061,.064,.041,pine);
      for(let j=0;j<=2;j++)p.panel(X-.006,1.145-j*.016,-1.149,.081+.029*(j%2),.009,1,ash,metal);
      if(i===1)p.segment([X-.061,1.091],[X+.059,1.151],-1.145,.008,.012,vermilion)
   }
}

export function tea(room){
   const {s,d,theme:r}=room;
   joinery(room);
   const teacup=0x82beac;
   lightWell(s,0,1.992,-3.548,5.172,2.222,0xe48c62,.376);
   // Glazed half-moon window set in a painted timber arch.
   s.disk(0,2.088,-3.421,.953,.117,lit(0xffc788,.412),light,32);
   s.fan(0,2.058,-3.186,1.521,1.07,.113,.256,maple,metal,0,PI,18);
   rim(s,0,2.088,-3.254,1.021,.084,teal,metal,36);
   for(const side of either){
      const x=3.452*side;
      s.box(1.576*side,1.468,-3.186,.117,1.754,.187,maple,timber);
      shelves(room,x,-2.846,3.172,3,pine,(j,y)=>{
         for(let i=0;i<5;i++){
            const u=x+(i-2)*.571,t=tones[(i+j*2+1)%6],h=.365+.125*((i+1)%2);
            if((j+i)%4===1)herb(room,u,y,-2.827,.127,terracotta);
            else{
               s.cylinder(u,y+h/2,-2.824,.152,h,t,grate,9);
               d.cylinder(u,y+h,-2.824,.163,.036,brass,metal,9);
               doorTags(d,u,y+.174,-2.671,.204,pine)
            }
         }
      });
      const u=side*3.961;
      bench(room,u,1.316,-1.122,1.621,.97,teal);
      herb(room,u,1.316,-1.103,.319,side===1?teal:papaya,true);
      herb(room,u-.57*side,1.316,-1.087,.15,cream)
   }
   for(let i=0;i<3;i++){
      const x=-.367+i*.351;
      s.box(x,2.304,-3.276,.024,1.213,.056,pine)
   }
   for(let i=0;i<3;i++)s.box(0,2.279+i*.138,-3.267,1.172,.024,.089,pine);
   s.box(0,.939,-1.746,5.266,.744,.834,pine,timber);
   s.box(0,1.311,-1.746,5.381,.108,1.034,maple,timber);
   s.lamp(0,1.232,-1.256,5.131,.043,.047,ivory,.883);
   for(let j=-6;j<=6;j++)d.box(j*.393,.893,-1.287,.332,.523,.091,j%2?r.paint:teal,timber);
   for(const x of [-1.88,.138,1.927])stool(s,d,x,-.682,terracotta);
   lamp(room,-1.98,2.972,-1.776,.342,ivory);
   lamp(room,1.95,2.873,-1.808,.347,ivory);
   s.box(-.102,3.271,-1.407,3.616,.052,.076,copper);
   for(const k of either)s.box(k*1.312,3.435,-1.407,.027,.337,.031,copper);
   for(let j=-4;j<=4;j++){
      if(j===0)continue;
      const x=j*.346,z=-1.43,T=2.927+.041*j;
      d.box(x,.5*(T+3.264),z,.018,3.268-T,.018,brass);
      d.cylinder(x,T,z,.079,.127,j%2?cream:teacup,metal,10);
      d.cylinder(x,T-.063,z,.087,.033,lit(ivory,.724),light,9)
   }
   s.box(.029,1.407,-1.691,1.928,.072,.643,sable,timber);
   teapot(d,-.271,1.444,-1.691,teacup);
   for(const x of [-.668,.312,.69])glassware(d,x,1.441,-1.668,.117,x<0?cream:teal);
   for(const x of [-1.433,1.461])herb(room,x,1.366,-1.717,.134,cream);
   serviceShelf(d);
   vapour(room,.104,1.752,-1.691,.681)
}

function counters(room){
   const {s,d}=room;
   s.box(-1.253,1.416,-1.674,2.872,.126,.846,sable);
   for(let i=-1;i<=1;i++){
      const x=i*.864-1.241;
      s.cylinder(x,1.541,-1.668,.316,.129,bronze,metal,12);
      s.turn(x,1.604,-1.668,[[.308,0],[.297,.054],[.122,.232],[.039,.239]],teal,metal,12,'y');
      d.cylinder(x,1.843,-1.668,.065,.091,brass,metal,9);
      for(let j of either)d.box(x+j*.315,1.563,-1.654,.13,.038,.088,tin)
   }
   for(let j=0;j<3;j++){
      const x=.682+.708*j;
      s.box(x,1.391,-1.727,.562,.074,.698,clay,timber);
      glassware(d,x-.076,1.425,-1.678,.166,j%2?cream:teal);
      for(let k=0;k<2;k++)d.box(x+.182+k*.051,1.444,-1.663,.028,.029,.423,brass)
   }
   for(let k=-1;k<=1;k++){
      const x=k*1.074;
      s.box(x,2.71,-2.365,.637,.143,.053,ash,timber);
      for(let j=-2;j<=2;j++)d.box(x+j*.116,2.705,-2.331,.069,.047,.016,j===0?teal:cream)
   }
   // The amber light under the serving ledge catches the steam.
   vapour(room,1.318,1.597,-1.657,.643)
}

function seedRack(room,x,y,z,k){
   const {s,d}=room;
   for(let j=0;j<3;j++){
      const Y=y+j*.284,Z=z-.277*j;
      s.box(x,Y+.161,Z-.11,1.621,.337,.087,pine,timber);
      s.box(x,Y+.072,Z,1.644,.144,.241,bronze);
      for(let i=0;i<4;i++){
         const u=x+(i-1.5)*.37;
         const C=tones[(i+j+2*k+8)%6];
         d.box(u,Y+.291,Z,.284,.324,.072,i%3?cream:terracotta);
         d.panel(u,Y+.343,Z+.039,.216,.151,1,C,metal);
         d.panel(u,Y+.206,Z+.043,.183,.024,1,ink,metal)
      }
   }
}

function conservatory(room,x,y,z,k){
   const {s,d,rng}=room;
   const r=(k===0?.934:k%2?.684:.723);
   const rise=k===0?2.331:2.239-.063*abs(k);
   s.arc(x,rise,z-.62,r*.761,.073,0,PI,bronze,metal,14);
   d.arc(x,rise,z-.623,r*.649,.027,0,PI,lit(ecume,.721),light,14);
   for(let j of either){
      const u=x+j*.761*r;
      s.box(u,(rise+y)*.5,z-.619,.063,rise-y,.072,brass);
      const p=x+j*r*.556,tip=rise+r*(.051+rng()*.389);
      d.trim([x,y+.29,z],[p,tip,z-.38],.019,pine);
      for(let i=0;i<5;i++){
         const f=.339+i*.164;
         leaflet(d,x+f*(p-x),y+.29+f*(tip-y-.29),z-.373*f,.183+.094*rng(),f*8.179,.14+rng()*.159,i%2?0x629d58:0x52a470)
      }
   }
   s.turn(x,y,z,[[.178,0],[.419,.283],[.419,.361],[.362,.361],[.351,.211]],k%2?pine:clay,timber,10,'y');
   s.cylinder(x,y+.269,z,.357,.063,ash,concrete,9);
   for(let i=0;i<8;i++){
      const a=2.391*i,tint=k%2?0x599d79:0x40bd89;
      leaflet(s,x,y+.286,z,(.233+rng()*.393)*r,a,r*(.261+rng()*.482),tint)
   }
   if(k===0){
      lamp(room,x,3.021,-1.107,.267,ivory);
      for(let j of either)herb(room,x+j*.592,y,z+.22,.143,teal)
   }
}

function tubeFarm(room,x,y,z,k){
   const {s,d}=room;
   const H=k%2?1.311:1.708;
   const top=y+H;
   s.cylinder(x,y+.125,z,.411,.244,indigo,grate,10);
   s.cylinder(x,y+.545*H,z,.124,H*.839,slate,grate,10);
   for(let i=0;i<4;i++){
      const Y=y+.219+i*(H-.342)*.329;
      const R=.479-i*.047;
      s.turn(x,Y,z,[[.149,-.073],[R,0],[R,.079],[.123,.049]],k%2?teal:bronze,metal,10,'y');
      for(let j=0;j<6;j++){
         const a=j*PI/3+i*.537;
         const p=x+R*.783*sin(a),b=z+R*.783*cos(a);
         leaflet(d,p,Y+.042,b,.212,a,.246,0x6acf75);
         leaflet(d,p,Y+.042,b,.149,a-.776,.19,0x338567)
      }
   }
   s.cylinder(x,top+.038,z,.288,.134,cream,grate,12);
   d.cylinder(x,top-.038,z,.278,.044,lit(ecume,.721),light,12);
   s.box(x,(3.133+top)*.5,z,.065,3.133-top,.071,bronze)
}

// The shutters advertise Salt Leaf as "Bread & Books". One folded
// corner and a ribbon mark the recipe open beside the fresh loaves.
function recipe(room){
   const {s,d}=room;
   const X=1.781,Z=-1.686;
   s.box(X,1.394,Z,.981,.081,.702,pine,timber);
   s.box(X,1.465,Z,.903,.066,.642,cream,timber);
   s.box(X,1.507,Z,.892,.029,.672,terracotta,timber);
   for(const k of either){
      const page=(u,v,h=0)=>[X+k*u,1.526+u*.218+h,Z+v];
      s.q(page(0,-.299),page(.442,-.299),page(.442,.298),page(0,.298),cream,timber);
      s.q(page(0,.298),page(.442,.298),[X+k*.442,1.522,Z+.298],page(0,.287),maple,timber);
      for(let i=0;i<4;i++){
         const z=.166-i*.109;
         d.q(page(.064,z,.009),page(.354,z,.009),page(.354,z+.022,.009),page(.064,z+.022,.009),i===3?clay:ink,metal)
      }
   }
   d.trim([X,1.535,Z-.249],[X,1.535,Z+.351],.028,teal,timber);
   d.trim([X,1.535,Z+.351],[X,1.369,Z+.384],.028,teal,timber)
}
export function supper(room){
   const {s,d,id}=room;
   const crust=id==='herb',late=id==='late';
   joinery(room);
   for(let i=-1;i<=1;i++)lamp(room,i*2.243,2.85-.116*(i+1),-.976,.264,crust?ivory:papaya);
   const c=late?terracotta:crust?maple:teal;
   for(const k of either){
      const x=k*3.579;
      shelves(room,x,-2.902,2.682,3,ash,(j,y)=>{
         for(let i=-1;i<=1;i++){
            const u=x+i*.798;
            if(crust&&k>0){
               for(let t=-1;t<=1;t++){
                  const X=u+t*.243,H=.364+.054*((t+j+i+8)%5);
                  const spine=tones[(t+i+2+j*3)%6];
                  s.box(X,y+H/2,-2.857,.211,H,.428,spine,timber);
                  d.panel(X,y+H-.069,-2.634,.126,.037,1,cream,concrete);
                  d.panel(X,y+.058,-2.634,.178,.026,1,bronze,metal)
               }
            }else if(crust){
               s.disk(u,y+.194,-2.754,.192,.35,j%2?0xdd9755:cream,timber,8);
               d.box(u,y+.195,-2.564,.198,.073,.019,ivory)
            }else if(j===1){
               crate(d,u,y,-2.849,.653,.43,.443,i?teal:terracotta,1)
            }else{
               s.cylinder(u,y+.181,-2.769,.241,.362,j%2?clay:cream,grate,8);
               d.cylinder(u,y+.379,-2.769,.269,.044,tin,metal,8)
            }
         }
      })
   }
   lightWell(s,0,2.025,-3.447,3.871,2.104,0xfba961,.612);
   s.box(0,3.004,-2.884,4.182,.404,1.246,c,grate);
   s.box(0,2.781,-2.884,4.283,.079,1.404,bronze);
   for(let i=0;i<7;i++){
      const x=(i-3)*.554;
      d.box(x,2.455,-2.393,.031,.593,.042,tin);
      d.disk(x,2.139,-2.393,.124,.074,i%2?clay:brass,metal,10)
   }
   s.box(0,.906,-1.726,7.698,.694,.929,c,timber);
   s.box(0,1.294,-1.724,7.874,.119,1.126,maple,timber);
   s.lamp(0,1.219,-1.177,7.71,.031,.044,ivory,.781);
   for(let j=-3;j<=3;j++)s.box(j*1.078,.866,-1.241,.087,.531,.151,brass);
   if(crust){
      recipe(room);
      for(let i=-3;i<=1;i++){
         const x=i*.716;
         s.box(x,1.388,-1.637,.692,.068,.671,cream);
         for(const u of either){
            d.cylinder(x+u*.144,1.511,-1.635,.117,.48,i%2?bronze:0xe4ac63,timber,8,'z');
            for(let j=0;j<3;j++)d.profile(x+u*.143,1.611,-1.477-j*.147,.132,.056,.043,cream,metal,-.507)
         }
      }
   }else if(id==='kitchen')counters(room);
   else{
      for(let j=-1;j<=1;j++){
         const u=j*1.385,r=j===0?.358:.237;
         s.cylinder(u,1.404,-1.616,r+.071,.097,iron,metal,14);
         s.cylinder(u,1.464,-1.617,r+.024,.048,lit(papaya,1.161),light,12);
         s.cylinder(u,1.683,-1.617,r,.387,j===0?c:bronze,grate,16);
         d.cylinder(u,1.882,-1.617,r+.024,.033,brass,metal,16);
         d.cylinder(u,1.906,-1.617,r-.017,.027,clay,metal,16);
         for(const side of either)d.box(u+side*r,1.767,-1.618,.183,.063,.084,ash)
      }
      vapour(room,0,1.914,-1.614,.794)
   }
   for(let j of either){
      stool(s,d,j*2.291,-.713,ash);
      const x=j*3.207;
      herb(room,x,1.354,-1.513,.177,teal,true)
   }
}

export function sprouts(room){
   const {s,d,id,rng,theme:r}=room;
   joinery(room);
   const fruit=id==='fruit'||id==='seed';
   const sun=fruit?papaya:ecume;
   for(let k=-2;k<=2;k++){
      const u=1.942*k,T=abs(k)*.307;
      s.box(u,2.095,-3.351,1.721,1.976,.286,pine,grate);
      s.panel(u,2.149,-3.181,1.496,1.592,1,lit(sun,.142),light);
      s.box(u,3.107,-2.131,.078,.164,2.651,bronze);
      s.box(u,3.379,-1.174,.068,.482,.068,tin);
      const floor=.569,H=.926-T*.46;
      for(const j of either)s.box(u+j*.666,(floor+H)*.5,-1.946,.112,H-floor,.657,pine);
      s.box(u,1.135-T*.46,-1.946,1.772,.426,.879,teal,timber);
      s.box(u,1.345-T*.46,-1.932,1.821,.069,.93,maple,timber);
      const y=1.38-T*.46;
      if(id==='seed'){
         seedRack(room,u,y,-1.644,k);
         if(k%2===0)lamp(room,u,2.989,-1.342,.188,ivory)
      }else if(id==='planter')conservatory(room,u,y,-1.895,k);
      else if(id==='sprouts')tubeFarm(room,u,y,-1.941,k);
      else if(fruit){
         for(let i=0;i<3;i++){
            const X=u+(i-1)*.562;
            crate(s,X,y,-1.915,.484,.627,.262,k%3?teal:maple);
            for(let j=-1;j<=1;j++){
               const fx=X+j*.139;
               const c=[0xff9933,0xa3bc47,0xe06242][i];
               d.sphere(fx,y+.31,-1.743,.093,c,metal,6);
               leaflet(d,fx,y+.391,-1.752,.085,j*2.31+i,.045,pine)
            }
            doorTags(d,X,y+.135,-1.581,.269,pine)
         }
      }else{
         const c=k%2?clay:cream;
         herb(room,u,y,-1.912,.321+rng()*.087,c,k%2===0);
         for(let i of either)herb(room,u+i*.607,y,-1.641,.184,teal)
      }
      if(k%2===0&&(id==='care'||id==='fruit')){
         for(let j of either)s.box(u+j*.451,2.189+T*.216,-.976,.022,1.996-T*.436,.041,bronze);
         s.box(u,1.199+T*.436,-.976,1.26,.117,.463,r.paint,timber);
         herb(room,u,1.258+T*.436,-.974,.188,teal,true);
         s.lamp(u,2.89,-.974,1.237,.076,.241,sun,.876);
         s.box(u,3.183,-.976,1.194,.083,.145,bronze)
      }
   }
}
