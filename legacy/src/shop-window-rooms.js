import {lit,metal,timber,concrete,clear,grate,light,slate,tin,iron,ivory,copper,ink,brass,pearl,
   either,tau} from './north-engine.js';
import {maple,ash,terracotta,papaya,ecume,bronze,sable,lobelia,pine,indigo,vermilion,cream,teal,
   clay,tones,mechanism,rim,lightWell,lamp,bench,crate,doorTags,herb,shelves,rig,joinery} from './shop-window-fittings.js';
import {braider,cloth,workshop} from './shop-window-basin.js';
import {tea,supper,sprouts} from './shop-window-gardens.js';
const {sin,cos,abs,PI,floor}=Math;

// Extra working bays face the ends of the two towpaths. Loose coils are
// stored beside the braider. The salt tea shop dries its peel in the sun.
export function returns(room,L,A,depth){
   const {s,d,q,h,g,theme:r,id}=room;
   const tea=id==='drip',width=L-A;
   for(const e of either){
      const x=e*(A+.5*width);
      h.panel(x,2.028,-depth,width,3.132,1,r.shade,timber);
      h.end(e*L,2.028,-depth/2,depth,3.132,e,r.body,concrete);
      q.box(x,.498,-.772,width,.095,1.712,r.edge,timber);
      q.box(x,.593,.034,width,.152,.151,r.paint);
      q.box(x,3.352,.031,width,.157,.178,r.rail);
      g.panel(x,1.974,-.099,width-.164,2.98,1,r.tint,clear);
      q.lamp(x,3.369,-.426,width-.429,.061,.187,tea?ivory:papaya,.867);
      // The same plot may be narrower under another city seed.
      // Pick a whole number of bays before placing any large object.
      const n=Math.floor(width/(tea?1.69:2.18));
      for(let j=1;j<n;j++)q.box(e*(A+j*width/n),1.983,.006,.075,2.729,.184,r.body);
      if(tea){
         if(e===1){
            shelves(room,x,-1.075,width-.548,3,pine,(j,y)=>{
               const count=Math.max(1,Math.min(5,Math.floor((width-.739)/.534)));
               for(let i=0;i<count;i++){
                  const u=x+(i-(count-1)*.5)*(width-.739)/count;
                  const C=[teal,indigo,cream,papaya,vermilion][(j*2+i)%5];
                  s.cylinder(u,y+.208,-.931,.191,.396,C,grate,8);
                  s.cylinder(u,y+.427,-.931,.124,.088,brass,metal,8);
                  d.cylinder(u,y+.478,-.931,.095,.034,sable,timber,8);
                  d.panel(u,y+.259,-.733,.15,.202,1,cream,concrete);
                  d.panel(u,y+.263,-.716,.093,.066,1,C,metal)
               }
            });
            for(const k of either)d.box(x+k*width*.423,1.941,-.498,.025,2.726,.021,brass)
         }else{
            bench(room,x,1.032,-.873,width-.364,.833,maple);
            const count=width<3.933?3:5;
            for(let i=-Math.floor(count/2);i<=Math.floor(count/2);i++){
               const u=x+(width-.477)*i/count;
               const color=i%2?terracotta:teal;
               herb(room,u,1.033,-.841,i%2?.162:.231,color);
               const t=2.087+.203*cos(i*4.342);
               d.box(u,(3.361+t)*.5,-.662,.022,3.361-t,.029,cream);
               for(let j=0;j<3;j++){
                  const U=u+.088*sin(2.61*j+i),Y=t+j*.231;
                  s.disk(U,Y,-.642,.169,.062,bronze,metal,9);
                  d.disk(U,Y,-.595,.133,.039,lit(0xffab39,.825),light,9);
                  for(let f=0;f<3;f++)d.radial(U,Y,-.567,f*2.094+.831*i,.026,.114,.016,.017,cream)
               }
            }
         }
      }else if(e<0){
         s.box(x,.769,-.787,width-.329,.384,1.212,r.paint,grate);
         s.box(x,.99,-.791,width-.546,.096,1.254,bronze,metal);
         const count=Math.max(1,Math.min(3,Math.floor((width-.328)/1.859)));
         for(let k=0;k<count;k++){
            const u=x+(k-(count-1)*.5)*(width-.451)/count;
            const height=1.908+.141*(k%2),R=.753+.106*(k%2),t=k===1?teal:bronze;
            for(let sign of either)s.segment([u-R*.961*sign,1.01],[u,height],-1.013,.125,.438,r.rail);
            s.disk(u,height,-.973,R,.364,ink,grate,20);
            for(let i=0;i<3;i++)rim(d,u,height,-.751,R*(.474+i*.156),.064,i===1?copper:t,metal,18);
            rim(s,u,height,-.724,R,.108,t,metal,20);
            s.disk(u,height,-.687,.174,.407,tin,metal,8);
            d.disk(u,height,-.473,.076,.051,lit(ivory,.75),light,8);
            for(let i=0;i<5;i++){
               const a=i*tau/5+.231*k;
               d.radial(u,height,-.706,a,.185,R,.112,.063,k===1?teal:r.paint,metal,.056);
               d.radial(u,height,-.669,a,R-.109,R-.047,.049,.073,cream)
            }
         }
         d.box(x,3.038,-.183,width-.264,.103,.157,ink)
      }else{
         const count=Math.max(1,Math.min(5,Math.floor((width-.379)/1.291)));
         lightWell(s,x,1.918,-1.599,width-.369,2.627,0xe3864f,.394);
         for(let i=0;i<count;i++){
            const k=i-Math.floor(count/2);
            const u=x+(i-(count-1)*.5)*(width-.574)/count;
            s.box(u,1.992,-1.424,.078,2.707,.121,tin);
            const c=tones[k+2];
            const height=.371+.216*abs(k);
            crate(s,u,.677,-.898,1.094,.883,height,c,1);
            if(k%2)crate(d,u-.11,.693+height,-.821,.751,.63,.254,sable,1);
            const H=2.194+.223*sin(2*k);
            d.box(u,(H+3.341)*.5,-.744,.049,3.341-H,.059,brass);
            s.disk(u,H,-.786,.22,.152,iron,grate,12);
            d.disk(u,H,-.697,.173,.061,teal,metal,12);
            d.disk(u,H,-.621,.066,.104,lit(0xff825f,.738),light,6)
         }
      }
   }
}

function printroom(room){
   const {s,d,rng}=room;
   rig(room);
   for(let k of either){
      const x=k*3.881;
      lamp(room,x,3.065,-1.142,.242);
      shelves(room,x,-2.483,1.833,3,indigo,(j,y)=>{
         for(let i=-1;i<=1;i++){
            const X=x+i*.54;
            s.disk(X,y+.242,-2.395,.241,.562,cream,timber,9);
            d.disk(X,y+.242,-2.103,.064,.039,ash,metal,7)
         }
      });
      bench(room,x,1.089,-1.086,2.09,.878);
      for(let i=-1;i<=1;i++){
         const X=x+i*.629,h=4+floor(7*rng());
         for(let j=0;j<h;j++)d.profile(X,1.111+j*.05,-1.073,.578,.041,.415,j%2?cream:0xb0b5bc,timber,(rng()-.5)*.163)
      }
   }
   s.box(0,.876,-1.826,4.713,.616,1.372,indigo,grate);
   s.box(0,1.217,-1.826,4.798,.122,1.451,bronze);
   for(let k of either){
      s.box(k*1.997,1.997,-1.878,.441,1.559,.99,slate);
      for(let j=0;j<3;j++){
         const y=1.549+j*.473;
         s.disk(k*1.997,y,-1.342,.177,.19,j===1?teal:clay,metal,12);
         d.disk(k*1.997,y,-1.23,.082,.033,brass,metal,7)
      }
   }
   for(let j=0;j<3;j++){
      s.cylinder(0,1.571+j*.487,-1.8,.234,3.636,j%2?lobelia:cream,timber,12,'x');
      for(let i of either)d.cylinder(i*1.664,1.571+j*.487,-1.797,.249,.081,bronze,metal,10,'x')
   }
   for(let i of either){
      const x=i*.716;
      const paper=(x,t,z=.0)=>[x,1.566-t*.448,-1.539+t*.561+z];
      d.q(paper(x-.587,0),paper(x+.587,0),paper(x+.587,1),paper(x-.587,1),cream,timber);
      for(let j=0;j<4;j++){
         const t=.133*j+.139;
         for(let k of either){
            const u=x+k*.248;
            d.q(paper(u-.187,t,.007),paper(u+.186,t,.007),paper(u+.186,t+.073,.007),paper(u-.187,t+.073,.007),j?ink:teal,metal)
         }
      }
   }
   s.box(0,2.833,-1.822,4.641,.17,1.051,indigo);
   s.lamp(0,2.748,-1.296,3.226,.052,.056,ivory,.754)
}

function relay(room){
   const {s,d,id,rng}=room;
   const parcels=id==='glove';
   if(parcels)rig(room);else joinery(room);
   for(let j=-2;j<3;j++){
      const x=j*1.883,p=j%2?lobelia:pine;
      s.box(x,1.667,-2.662,1.828,2.196,1.055,p);
      s.box(x,2.893,-2.661,1.778,.161,1.104,bronze);
      for(let l=0;l<3;l++){
         const y=.934+l*.701;
         for(let k=0;k<2;k++){
            const u=x+(k-.5)*.836,c=tones[(k+l+j+7)%6];
            s.box(u,y,-2.051,.748,.613,.139,c,grate);
            if(parcels){
               d.box(u+.214,y,-1.963,.068,.113,.041,iron);
               d.lamp(u+.24,y+.197,-1.962,.071,.037,.063,ecume,.694)
            }else{
               d.box(u,y,-1.962,.567,.083,.058,ash);
               doorTags(d,u,y+.133,-1.96,.349,ink)
            }
         }
      }
      if(j%2===0)lamp(room,x,3.091,-1.111,.258,ivory)
   }
   if(parcels){
      for(let i=-1;i<=1;i++)crate(s,i*1.19,.576,-.908,1.037,.563,.522,tones[i+3],1);
      crate(d,1.094,1.134,-.832,.722,.441,.238,terracotta,1)
   }else{
      bench(room,-1.381,1.263,-.986,4.477,.833,bronze);
      for(let j=-2;j<=2;j++){
         const x=j*.827-1.398,n=3+floor(rng()*5);
         for(let i=0;i<n;i++){
            d.profile(x,1.277+i*.041,-.967,.654,.039,.538,i%3?cream:ivory,timber,(rng()-.5)*.113)
         }
         d.box(x,1.269+n*.041,-.96,.092,.033,.564,clay);
         d.box(x,1.266+n*.022,-.679,.083,n*.043,.049,clay)
      }
      s.box(2.848,1.055,-.946,1.344,.973,.914,slate,grate);
      s.box(2.848,1.655,-.946,1.229,.264,.879,clay);
      s.box(2.848,1.216,-.486,1.129,.218,.099,ink);
      d.lamp(2.848,1.306,-.397,.913,.061,.039,ivory,.741)
   }
}

function atlas(room){
   const {s,d,theme:r}=room;
   joinery(room);
   lightWell(s,0,1.917,-3.553,4.901,2.378,0x9551a1,.385);
   for(const k of either){
      const x=k*3.756;
      s.panel(x,1.919,-3.321,2.168,1.837,1,0x241d33,grate);
      s.disk(x,1.898,-3.187,.639,.096,lit(k===1?ecume:papaya,.366),light,18);
      s.disk(x-.192,2.084,-3.122,.617,.073,0x26243c,grate,18);
      lamp(room,x,2.989,-1.471,.241,ivory);
      bench(room,x,1.316,-1.947,1.853,.948,r.paint);
      for(let j=0;j<5;j++)d.profile(x,1.357+j*.087,-1.864,.836-j*.056,.081,.464,j%2?lobelia:cream,timber,j*.11)
   }
   s.box(0,.782,-1.719,3.216,.398,1.442,r.shade,timber);
   s.box(0,.998,-1.719,3.339,.074,1.49,brass);
   s.trim([0,.945,-1.763],[0,1.89,-1.763],.078,brass);
   s.sphere(0,2.159,-1.764,.614,lit(0xc29661,.623),light,22);
   s.ring(0,2.159,-1.806,1.073,.037,bronze,metal,32,4);
   s.ring(0,2.159,-1.817,.913,.017,lit(ecume,.745),light,32,4);
   for(let i=0;i<12;i++)d.radial(0,2.159,-1.832,i*PI/6,.993,1.116,.041,.147,i%2?cream:brass);
   mechanism(room,'orbits',0,2.159,-1.834,p=>{
      p.ring(0,0,0,.884,.036,brass,metal,28,4,'y');
      p.sphere(.884,0,0,.114,lit(pearl,1.099),light,10);
      p.sphere(-.441,0,.763,.083,teal,metal,8);
      p.ring(0,0,0,1.278,.026,lit(0xffca67,.821),light,28,4,'y');
      p.sphere(0,0,1.278,.115,lit(0x9a9aff,.767),light,9)
   },(m,t,yaw)=>m.rotation.y=yaw+t*.241);
}

function projection(room){
   const {s,d}=room;
   rig(room);
   lightWell(s,.142,1.97,-3.529,4.658,2.749,0xb16364,.418);
   s.box(0,1.085,-1.939,2.971,.997,1.347,indigo,grate);
   s.box(0,1.661,-1.939,3.084,.218,1.393,lobelia);
   for(const k of either){
      const x=k*.894;
      s.trim([0,1.367,-1.877],[x,2.578,-1.877],.126,bronze);
      mechanism(room,'reel '+k,x,2.578,-1.636,p=>{
          rim(p,0,0,0,.708,.056,tin,metal,24);
          p.disk(0,0,-.136,.582,.184,ash,grate,24);
          for(let j=0;j<5;j++)p.radial(0,0,.043,j*tau/5,.133,.687,.119,.077,brass,metal,.072);
          p.disk(0,0,.016,.196,.394,teal,metal,8);
          p.disk(0,0,.251,.082,.137,lit(ivory,.748),light,8)
      },(p,t)=>p.rotation.z=-t*.497);
      const U=k*3.682;
      lamp(room,U,2.984,-1.848,.234);
      shelves(room,U,-2.757,2.221,3,sable,(j,y)=>{
         for(let i=-1;i<=1;i++){
            const u=U+i*.623;
            s.disk(u,y+.289,-2.638,.282,.417,i===j?teal:slate,grate,10);
            doorTags(d,u,y+.268,-2.423,.286,ash)
         }
      })
   }
   s.disk(0,1.567,-1.042,.312,.917,ink,metal,16);
   s.disk(0,1.568,-.556,.186,.104,lit(ivory,1.477),light,16);
   rim(d,0,1.567,-.582,.279,.047,brass,metal,18)
}
import {sway,folio} from './shop-window-time.js';
import {brio,iris} from './shop-window-hall.js';
import {kite,gale} from './shop-window-air.js';
export function fittings(room){
   switch(room.id){
      case 'sway':return sway(room);
      case 'folio':return folio(room);
      case 'brio':return brio(room);
      case 'iris':return iris(room);
      case 'kite':return kite(room);
      case 'gale':return gale(room);
      case 'braid':return braider(room);
      case 'cable':case 'stoves':case 'ferry':case 'coil':case 'brass':case 'valves':return workshop(room);
      case 'untie':case 'loom':case 'knit':case 'sail':return cloth(room);
      case 'care':case 'planter':case 'fruit':case 'sprouts':case 'seed':return sprouts(room);
      case 'drip':return tea(room);
      case 'late':case 'kitchen':case 'herb':return supper(room);
      case 'atlas':return atlas(room);
      case 'flick':return projection(room);
      case 'news':return printroom(room);
      case 'glove':case 'dawn':return relay(room)
   }
}
