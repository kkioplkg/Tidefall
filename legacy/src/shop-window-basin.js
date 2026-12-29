import {lit,metal,timber,grate,light,slate,tin,iron,ivory,copper,ink,brass,pearl,either} from './north-engine.js';
import {maple,ash,papaya,ecume,bronze,sable,pine,indigo,vermilion,cream,teal,clay,mechanism,rim,
   lightWell,lamp,bench,crate,doorTags,stool,clock,shelves,rig,joinery,teapot,glassware} from './shop-window-fittings.js';
const {sin,cos,PI}=Math;

// A leather tool roll clipped to the left bench and the right-hand
// tension controller. Coordinates are measured from the worktop.
function tensionDesk(p){
   const x=2.348,y=1.317,z=-1.049;
   p.box(x,y+.121,z,.553,.242,.443,ink,grate);
   p.box(x,y+.263,z,.573,.059,.464,clay);
   for(let i=-1;i<=1;i++){
      const u=x+i*.15;
      p.disk(u,y+.117,z+.226,.046,.057,brass,metal,8);
      p.box(u,y+.171,z+.247,.014,.055,.012,ivory)
   }
   p.box(x,y+.306,z+.052,.328,.044,.158,indigo);
   for(let k=0;k<6;k++){
      const u=x+(k-2.5)*.048;
      p.lamp(u,y+.33,z+.052,.027,.011,.098,k<4?ecume:papaya,k<4?.782:.479)
   }
   p.trim([x,y+.249,z-.153],[x-.114,y+.358,z-.147],.029,brass);
   p.disk(x-.113,y+.367,z-.145,.042,.099,vermilion,metal,9);
   // Two bent leads meet the splice guide underneath its lower roller.
   for(const i of either){
      const terminal=1.762+i*.061;
      const path=[[x-.211,y+.073,z-.212],[x-.427,1.711+i*.053,-1.257],
         [1.738+i*.059,1.816+i*.054,-1.271],[terminal,2.022,-1.311],[terminal,2.138,-1.454]];
      p.disk(terminal,2.138,-1.466,.054,.075,brass,metal,8);
      for(let j=1;j<path.length;j++)p.trim(path[j-1],path[j],.027,i>0?teal:vermilion)
   }
   const u=-3.142;
   p.box(u,y+.021,-1.227,.687,.044,.726,sable,timber);
   p.box(u,y-.135,-.842,.676,.319,.043,sable,timber);
   p.box(u,y-.241,-.806,.677,.078,.036,copper);
   for(let i=-1;i<=1;i++){
      const X=u+i*.161;
      p.box(X,y+.064,-1.246,.051,.031,.451,brass);
      p.box(X,y+.066,-1.109,.092,.056,.257,i===0?teal:vermilion);
      p.cylinder(X,y+.066,-1.494,.074,.036,tin,metal,7);
      p.cylinder(X,y+.086,-1.494,.046,.012,ink,metal,6);
      p.disk(X,y-.205,-.784,.019,.019,brass,metal,6)
   }
   // A steel reel blade rests across the far corner of the bench.
   p.profile(-4.119,y+.037,-1.004,.621,.034,.174,tin,metal,.166);
   p.profile(-4.117,y+.056,-1.005,.538,.016,.026,cream,metal,.166)
}

// The bicycle-sized eye of the braider rotates around a fixed pair of
// bearings. A second, offset rotor feeds coloured wire into the fairlead.
export function braider(room){
   const {s,d,theme:r}=room;
   const x=-.385,H=2.129,z=-1.214,tone=0xff9957;
   rig(room);
   // Two lines of overhead supply pipe descend behind the drive.
   for(const i of [0,1]){
      s.cylinder(0,2.964-.161*i,-3.09,.072,9.562,i?bronze:teal,metal,8,'x');
      for(let j=-1;j<2;j++)d.cylinder(.47+j*2.361,2.964-.161*i,-3.09,.097,.119,brass,metal,8,'x')
   }
   for(const u of [-4.11,2.19,4.01]){
      const c=u<0?pine:ash;
      s.box(u,1.563,-2.77,1.18,1.832,.56,c,timber);
      s.box(u,2.511,-2.785,1.262,.117,.611,maple,timber);
      for(let i=0;i<4;i++){
         const y=1.031+i*.353;
         d.box(u,y,-2.469,1.11,.325,.106,r.paint);
         d.box(u,y+.034,-2.389,.444,.054,.083,brass);
         if(i===3)doorTags(d,u-.314,y-.069,-2.399,.273,ink)
      }
   }
   for(let i=0;i<2;i++)lamp(room,i?3.447:-3.174,i?2.904:2.697,-1.526,.249,ivory);
   lightWell(s,x,1.953,-3.614,4.88,2.082,tone,.53);
   s.box(x,.731,z-.274,3.197,.326,1.334,r.body,grate);
   s.box(x,.905,z-.272,3.388,.092,1.391,bronze);
   for(let k of either){
      s.segment([x+k*1.118,.922],[x,H],z-.586,.314,.468,teal,grate,.491);
      d.segment([x+k*1.14,.922],[x,H],z-.336,.096,.083,brass);
      d.box(x+k*1.138,.926,z,.682,.115,.506,slate)
   }
   s.disk(x,H,z-.729,1.034,.26,ink,metal,40);
   rim(s,x,H,z-.544,.974,.048,lit(tone,.946),light,32);
   s.disk(x,H,z-.373,.662,.282,clay,grate,36);
   for(let j=0;j<4;j++){
      rim(d,x,H,z-.328+j*.073,.685,.044,j%2?brass:bronze,metal,28)
   }
   mechanism(room,'wire reel',x,H,z,(p)=>{
      rim(p,0,0,0,1.121,.146,bronze,metal,36);
      rim(p,0,0,.053,1.047,.036,lit(0xffbe68,1.163),light,36);
      p.disk(0,0,0,.326,.484,r.shade,grate,20);
      p.disk(0,0,.258,.298,.093,brass,metal,20);
      p.disk(0,0,.325,.196,.087,tin,metal,6);
      p.disk(0,0,.402,.087,.082,lit(tone,1.24),light,10);
      for(let j=0;j<6;j++){
         const a=j*PI/3,x=cos(a),y=sin(a);
         p.radial(0,0,0,a,.261,1.067,.243,.132,j%2?teal:r.paint,metal,.138);
         p.radial(0,0,.081,a,.338,.997,.045,.056,brass);
         p.disk(.973*x,.973*y,.092,.072,.141,cream,metal,8);
         p.disk(.568*x,.568*y,.14,.101,.217,sable,grate,8);
         p.disk(.568*x,.568*y,.247,.068,.053,j===0?lit(pearl,1.44):brass,j===0?light:metal,8)
      }
      p.radial(0,0,.196,PI/6,.962,1.146,.141,.071,lit(0x96f9ff,2.391),light,.052)
   },(mesh,t)=>{mesh.rotation.z=t*.583+.294*sin(t*.624)});
   // The wire itself remains taut at each point of contact.
   for(let j=0;j<2;j++){
      const k=j?1:-1,A=k>0?3.081:-3.739,Y=j?1.995:1.512;
      const c=k>0?teal:vermilion;
      bench(room,A,1.317,-1.249,2.127,.885,c);
      const X=x+k*2.147;
      s.box(X,1.613,z-.401,.234,2.056,.272,slate);
      for(let i=0;i<2;i++){
         const y=Y+.414+i*.22;
         s.disk(X,y,z-.347,.096,.494,brass,metal,12);
         d.disk(X,y,z-.085,.051,.047,ink,metal,8)
      }
      for(let i=0;i<3;i++){
         const y=Y+.471+i*.055;
         d.trim([A,y,z-.201],[X,y,z-.201],.026,i===1?lit(tone,1):cream,i===1?light:metal);
         d.trim([X,y,z-.201],[x,y+.48*(j?-.091:1),z-.151],.02,copper)
      }
      const size=.342;
      s.box(A,(Y+1.35)*.5,z-.542,.157,Y-1.035,.159,iron);
      s.disk(A,Y+.515,z-.446,size,.478,c,grate,16);
      d.disk(A,Y+.515,z-.183,size+.035,.067,brass,metal,16);
      d.disk(A,Y+.515,z-.124,size-.014,.047,c,grate,16);
      d.disk(A,Y+.515,z-.084,.113,.087,tin,metal,6);
      crate(d,A+.688*k,1.317,-1.188,.41,.495,.283,teal,1)
   }
   for(let i=0;i<8;i++)d.box(x+(i-3.5)*.214,.762,-.806,.143,.114,.047,i%3?ink:lit(tone,.909),i%3?metal:light);
   clock(d,3.077,2.785,-2.604,.341,tone);
   tensionDesk(d)
}

export function cloth(room){
   const {s,d,id,rng}=room;
   const linen=id==='loom',silk=id==='knit';
   const fabric=silk?[0xe07375,0x9565aa,0x467c87,0xebb380,cream]:[0xb76b49,0xdeb580,0x256979,0xdddacc,0x99594b];
   if(silk)joinery(room);else rig(room);
   const rod=silk?2.744:2.974;
   for(let j=0;j<3;j++)lamp(room,(j-1)*3.713,3.101-.09*(j%2),-.617,.174,silk?ecume:ivory);
   for(const side of either){
      const x=side*3.813;
      shelves(room,x,-2.612,2.21,3,silk?pine:sable,(j,y)=>{
         for(let i=0;i<4;i++){
            const U=x-.766+i*.514,r=rng()*.026;
            s.disk(U,y+.232,-2.517,.206+r,.448,fabric[(j*2+i+4)%5],silk?timber:grate,10);
            d.disk(U,y+.232,-2.286,.082,.039,ash,metal,8)
         }
      });
      crate(d,x,.573,-.901,1.162,.637,.526,side<0?teal:clay,1)
   }
   if(id==='sail'){
      // A seam loom viewed edge-on. The warp meets the take-up beam at
      // the front of the bench, leaving enough room to see the heddles.
      bench(room,0,1.116,-1.76,4.974,1.852,teal);
      for(const k of either){
         s.segment([k*1.984,1.104],[k*1.984,2.949],-2.371,.137,.146,maple);
         s.trim([k*1.984,1.127,-1.129],[k*1.984,2.59,-2.383],.087,brass);
         s.box(k*1.987,1.241,-1.072,.142,.288,.289,bronze)
      }
      s.cylinder(0,2.904,-2.374,.106,4.328,bronze,metal,10,'x');
      s.cylinder(0,1.364,-1.091,.178,4.311,pine,grate,12,'x');
      for(let j=-11;j<=11;j++){
         const x=j*.147;
         d.box(x,2.119,-2.317,.032,1.571,.034,j%4?cream:teal);
         d.trim([x,1.387,-2.317],[x,1.545,-1.092],.024,ivory);
         if(j%2===0)s.cylinder(x,1.365,-1.091,.185,.144,fabric[(j+10)/2%5],timber,12,'x')
      }
      for(let k of either){
         s.box(0,2.067+k*.144,-2.268,4.093,.066,.124,maple,timber);
         d.disk(k*1.921,2.067+k*.144,-2.199,.075,.082,tin,metal,8)
      }
   }else if(!silk&&!linen){
      // The sail rests in two bronze cradles, braced with stays on each end.
      for(const k of either){
         const x=k*1.421;
         s.box(x,1.004,-1.378,.312,.103,.594,sable,timber);
         s.segment([x,1.029],[x,1.236],-1.366,.164,.264,brass,metal,.277);
         d.trim([x,1.218,-1.362],[k*2.156,1.33,-1.362],.032,ivory)
      }
      s.box(-.213,2.093,-1.363,.087,1.923,.093,brass);
      s.trim([-2.134,1.271,-1.36],[2.247,1.271,-1.36],.126,bronze);
      const apex=[-.211,3.017,-1.363],top=[-.211,2.759,-1.363];
      for(const k of either){
         const u=[k*2.166,1.354,-1.362],lo=[-.208,1.343,-1.363];
         let a=k<0?top:apex,b=lo;
         for(let j=1;j<=7;j++){
            const f=j/7;
            const c=[u[0]*f+lo[0]*(1-f),u[1]+(k===1?1.629:1.378)*(1-f),-1.36+.314*sin(f*PI)];
            const e=[c[0],1.347+.204*sin(f*PI),c[2]+.132*sin(f*PI)];
            s.q(a,c,e,b,j===5?bronze:k<0?cream:teal,timber);
            a=c;b=e
         }
         d.trim(k<0?top:apex,u,.029,ivory)
      }
      bench(room,0,.953,-1.391,4.724,1.172,teal);
      for(let i=0;i<7;i++)d.box((i-3)*.423,.981,-.881,.038,.043,.158,brass)
   }else{
      // Seven lengths of fabric, clipped separately to the transverse rail.
      s.cylinder(0,rod,-2.066,.072,5.633,brass,metal,9,'x');
      for(const u of either)s.trim([u*2.56,3.589,-2.066],[u*2.56,rod,-2.066],.037,brass);
      for(let j=-3;j<=3;j++){
         const x=j*.677,lo=1.126+.36*rng();
         const cloth=fabric[(j+3)%5];
         for(let k=0;k<5;k++){
            const a=x-.298+k*.12,v=k%2?-.043:.043;
            s.q([a,lo,-2.073+v],[a+.125,lo,-2.073-v],[a+.125,rod,-2.073-v],[a,rod,-2.073+v],cloth,timber)
         }
         for(const e of either)d.box(x+e*.21,rod,-2.002,.064,.154,.121,bronze)
      }
      bench(room,0,1.276,-.873,4.133,.854,maple);
      for(let i=-2;i<=2;i++){
         for(let j=0;j<2+(i===0?1:0);j++){
            s.box(i*.673,1.328+j*.112,-.838,.562-j*.032,.098,.403,fabric[(i+2+j)%5],timber)
         }
      }
   }
}
// A shipwright's half model with cross sections at each pair of frames.
// The six warm panes correspond to the crew compartment on the lock run.
function tender(room){
   const {s,d}=room;
   const z=-1.544;
   for(const k of either){
      const x=k*1.304;
      s.box(x,1.359,z,.514,.136,1.187,sable,timber);
      for(const u of either)d.trim([x,1.411,z+u*.239],[x,1.724,z+u*.476],.065,brass)
   }
   const stations=[[-2.452,.353,1.786,1.954],[-2.149,.966,1.521,1.928],[-1.571,1,1.417,1.916],
      [.862,.984,1.417,1.916],[1.608,.893,1.443,1.933],[2.116,.553,1.604,2.013],[2.588,.012,1.991,2.178]];
   const rib=([x,w,base,top],k)=>[
      [x,base,z],[x,base+.021,z+k*w*.339],[x,top-.111,z+k*w*.556],
      [x,top-.079,z+k*w*.553],[x,top,z+k*w*.524],[x,top,z]
   ];
   for(const k of either){
      let A=rib(stations[0],k);
      for(const item of stations.slice(1)){
         const B=rib(item,k);
         for(let j=0;j<5;j++){
            const c=[iron,teal,bronze,cream,maple][j];
            s.q(A[j],A[j+1],B[j+1],B[j],c,j===4?timber:metal)
         }
         A=B
      }
   }
   for(let j=1;j<=4;j++){
      const a=rib(stations[0],1),b=rib(stations[0],-1);
      s.q(a[j-1],b[j-1],b[j],a[j],teal,metal)
   }
   for(let i=0;i<6;i++){
      const x=-1.414+i*.43;
      s.box(x,2.152,z,.058,.504,.896,cream);
      s.box(x+.212,2.124,z,.382,.329,.827,i===4?teal:lit(ivory,.594),i===4?metal:light);
      d.box(x,1.747,z+.534,.082,.234,.106,iron);
      d.disk(x,1.689,z+.537,.09,.069,tin,metal,9)
   }
   for(let i of either){
      s.trim([1.132,2.406,z+i*.422],[1.349,1.929,z+i*.422],.066,cream);
      d.trim([-2.331,2.163,z+i*.287],[-1.451,2.136,z+i*.397],.034,brass);
      d.trim([-2.331,2.153,z+i*.287],[-2.331,1.922,z+i*.287],.037,tin)
   }
   s.box(-.123,2.372,z,2.863,.089,.991,vermilion);
   s.box(-.106,2.431,z,2.742,.041,.969,bronze);
   s.box(-.461,2.571,z,.946,.262,.574,indigo,grate);
   s.box(-.461,2.728,z,1.046,.053,.636,cream);
   d.box(-.456,2.604,z+.303,.756,.139,.052,lit(ecume,.637),light);
   d.box(-.426,2.923,z,.058,.382,.066,tin);
   d.box(-.426,2.994,z,.476,.034,.082,brass);
   d.disk(-.428,3.112,z,.063,.088,lit(papaya,1.671),light,9);
   for(let k=0;k<3;k++){
      const x=1.393+k*.318,y=2.187+k*.053;
      d.box(x,(y+1.931)*.5,z+.279,.027,y-1.931,.024,brass);
      if(k<2)d.trim([x,y,z+.279],[x+.318,y+.053,z+.279],.034,brass)
   }
   for(let i=0;i<2;i++)d.disk(-1.79+i*3.568,1.812,z+.482,.068,.128,lit(i?pearl:papaya,1.452),light,8)
}

function pressure(room){
   const {s,d}=room;
   const z=-1.672;
   for(const k of either){
      const x=k*1.966;
      s.box(x,1.368,z,.928,.153,.901,indigo);
      s.cylinder(x,1.963,z,.326,.998,k===1?teal:clay,grate,12);
      s.turn(x,2.437,z,[[.321,0],[.241,.179],[.127,.247],[.055,.247]],brass,metal,12,'y');
      s.cylinder(x,2.97,z,.122,.647,bronze,metal,9);
      s.cylinder(k*.985,3.281,z,.11,2.189,bronze,metal,9,'x');
      for(let i of [1.493,2.352,2.684,3.259])d.cylinder(x,i,z,i>2.51?.167:.372,.062,tin,metal,10);
      s.cylinder(k*1.125,1.844,z,.169,1.326,k===1?teal:vermilion,metal,10,'x');
      for(let j=0;j<3;j++)d.cylinder(k*(1.019+j*.145),1.845,z,.212,.066,brass,metal,10,'x');
      s.disk(x,2.047,z+.381,.243,.183,copper,metal,12);
      d.disk(x,2.047,z+.493,.212,.041,lit(cream,.662),light,12);
      d.radial(x,2.047,z+.526,k*1.05+1.47,0,.184,.032,.023,ink)
   }
   s.box(0,1.766,z,1.368,.936,1.105,slate,grate);
   s.disk(0,2.218,z,.788,1.062,teal,metal,24);
   s.disk(0,2.218,z+.548,.643,.123,ash,grate,24);
   rim(s,0,2.218,z+.613,.568,.093,vermilion,metal,24);
   for(let i=0;i<6;i++){
      const a=i*PI/3;
      s.radial(0,2.218,z+.644,a,.084,.526,.078,.094,vermilion);
      d.disk(.722*cos(a),2.218+.722*sin(a),z+.542,.054,.07,brass,metal,6)
   }
   s.disk(0,2.218,z+.642,.146,.238,brass,metal,8);
   s.cylinder(0,3.064,z,.113,.379,bronze,metal,10);
   d.disk(0,2.218,z+.781,.076,.052,tin,metal,6)
}

function foundry(room){
   const {s,d}=room;
   const x=.391,z=-1.673;
   s.box(x,1.364,z,2.471,.145,1.052,tin);
   s.box(x,1.951,z,2.361,1.096,1.017,ash,grate);
   s.box(x,2.527,z,2.495,.146,1.149,tin);
   s.box(x,1.932,z+.543,2.051,.713,.09,bronze);
   s.box(x,1.932,z+.604,1.882,.564,.081,lit(papaya,.879),light);
   for(let i=-4;i<=4;i++)d.box(x+i*.217,1.931,z+.663,.053,.576,.053,tin);
   s.cylinder(x+.386,3.083,z,.23,1.024,iron,grate,12);
   for(let y of [2.633,3.241,3.539])d.cylinder(x+.386,y,z,.258,.102,copper,metal,12);
   teapot(d,x-.542,2.593,z,teal);
   for(let i=0;i<4;i++){
      const X=-1.894+(i%2-.5)*.633;
      crate(s,X,1.302+.423*(i>>1),z,.587,.941,.426,i%2?teal:clay,1)
   }
   for(let i of either)glassware(d,2.082,1.291,z+.198*i,.191,i>0?teal:cream)
}

export function workshop(room){
   const {s,d,id,rng,theme:r}=room;
   const brasswork=id==='brass',wire=id==='cable';
   rig(room);
   for(const side of either){
      const x=side*3.862;
      shelves(room,x,-2.776,1.838,3,r.paint,(j,y)=>{
         crate(s,x,y,-2.662,1.426,.444,.516,j%2?sable:teal,1)
      });
      lamp(room,x,2.996,-1.083,.301);
      stool(s,d,x,-1.286,copper)
   }
   bench(room,0,1.291,-1.529,5.458,1.334,r.paint);
   if(id==='ferry'){
      lightWell(s,0,2.154,-3.523,5.307,2.074,0x55aae4,.565);
      return tender(room)
   }
   if(id==='valves')return pressure(room);
   if(id==='stoves')return foundry(room);
   const tint=brasswork?cream:wire?papaya:ecume;
   if(brasswork){
      for(let k=-2;k<=2;k++){
         const y=2.193+.183*cos(k*1.26),x=k*1.094;
         d.box(x,(y+1.274)*.5,-1.822,.109,y-1.204,.158,bronze);
         clock(d,x,y,-1.727,k===0?.592:.417,k%2?tint:papaya);
         s.box(x,1.398,-1.719,.796,.213,.516,k%2?teal:maple);
         d.box(x,1.399,-1.437,.425,.047,.049,brass)
      }
   }else{
      for(let j=-1;j<2;j++){
         const x=j*1.683,z=wire?-1.676:-1.301,y=wire?1.907:1.693;
         s.box(x,y,z,1.427,wire?1.156:.791,.603,j%2?r.paint:indigo,grate);
         const R=wire?.498:.291;
         s.disk(x,y,z+.337,R,.096,ink,metal,20);
         rim(d,x,y,z+.399,R-.023,.046,brass,metal,20);
         if(wire){
            d.disk(x,y,z+.43,.329,.113,teal,grate,14);
            d.disk(x,y,z+.489,.136,.096,brass,metal,8)
         }else{
            for(let i=1;i<=3;i++)rim(d,x,y,z+.403,.074*i,.018,lit(i===3?tint:papaya,.953),light,14);
            for(let k of either)d.disk(x+.546*k,y,z+.329,.083,.093,bronze,metal,9)
         }
         doorTags(d,x-.434,y+(wire?.467:.284),z+.321,.339,ash)
      }
   }
   s.box(0,2.986,-2.665,5.132,.097,.141,bronze);
   for(const i of either)s.box(i*2.319,3.283,-2.665,.039,.618,.057,brass);
   for(let k=-3;k<=3;k++){
      const x=k*.718,L=.18+.239*rng();
      s.box(x,2.947-L*.5,-2.665,.054,L,.086,tin);
      d.box(x,2.949-L,-2.659,.116,.179,.135,k%2?teal:bronze)
   }
}
