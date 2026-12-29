// The two side bridges use the same 3-D corners as the collision survey.
// Z points out to the mainland, X spans the two existing handrails.
import {Press,metal,ink,iron,slate,silver,tin,brass,copper,ivory,lit,light,grate,clear,either,tau} from './north-engine.js';
import {datum,stamp} from './north-plan.js';
import {passages} from './waterfront-plan.js';
import {crew,produce} from './line-twelve.js';
import {sign} from './north-type.js';
import {bush} from './north-sunfold.js';
const red=0x92402c,lacquer=0x703837,ice=0x75ffc9,mist=0x729da8,jade=0x397677,deep=0x24434d,amber=0xff8751,cream=0xffd792;
const {sin,cos,PI}=Math;
// The lens can swing well above the traveller's head when looking down.
// Only the camera needs a ceiling. All five crossings clear the full jump.
export function underPortico(x,z){
 if(z< -627.39||z> -516.92||x< -289.59||x> -127.926)return false;
 if(x> -140)return x> -137.84&&z> -589.75&&z< -581.71;
 if(x< -270)return x< -274.365&&z> -595.35&&z< -588.31;
 if(z< -625.647)return x> -185.566&&x< -177.134;
 if(z> -523.673)return x> -237.882&&x< -222.647;
 return x> -152.355&&x< -145.732&&z> -574.167&&z< -572.393
}
function revolving(h,q,u,y,z,w){
    h.place(u,y,z,0,()=>{
       h.disk(0,0,.136,w+.125,.577,iron,grate,24);
       h.disk(0,0,.486,w+.099,.167,brass,metal,28);
       h.disk(0,0,.63,w-.041,.19,ink,metal,28);
       h.ring(0,0,.761,w*.864,.058,lit(amber,1.241),light,28,5);
       h.disk(0,0,.919,.226,.472,brass,metal,12);
       h.disk(0,0,1.184,.164,.111,iron,metal,8);
       for(let j=0;j<8;j++){
          let a=tau*(j+.5)/8;
          h.radial(0,0,.812,a,.163,w*.787,.136,.106,red,metal,.09);
          h.radial(0,0,.878,a,.187,w*.753,.039,.038,brass,metal)
       }
    });
    for(let j=0;j<16;j++){
       const a=j*tau/16;
       q.disk(u+w*1.034*sin(a),y+w*1.034*cos(a),z+.593,.049,.067,silver,metal,7)
    }
}
// A small cast route marker is still in sight when the visitor is directly
// below the title. It fits wholly within the width of the existing shoe.
function marker(h,x,z,side,id){
   const out=side<0,east=id==='east',tint=out?east?ice:amber:cream;
   h.place(x,2.247,z,side>0?0:PI,()=>{
      h.box(0,0,0,.427,.907,.111,iron,grate);
      h.box(0,0,.048,.373,.843,.039,east?deep:lacquer);
      for(const s of either){
         h.box(0,s*.435,.006,.469,.059,.161,brass);
         h.box(s*.202,0,.044,.029,.836,.092,copper)
      }
      const c=lit(tint,1.443);
      const script=(...points)=>{
        for(let j=1;j<points.length;j++)h.segment(points[j-1],points[j],.082,.034,.024,c,light)
      };
      if(out&&!east){
         // The lock road turns north just beyond the zebra crossing.
         script([-.109,.034],[-.109,.144],[-.061,.207],[.134,.207]);
         script([.027,.312],[.134,.207],[.027,.097])
      }else{
         script([0,.031],[0,.317]);script([-.113,.195],[0,.317],[.113,.195])
      }
      if(!out)script([-.136,-.312],[-.136,-.077],[0,-.206],[.136,-.077],[.136,-.312]);
      else if(east){
        script([-.143,-.135],[-.085,-.079],[-.085,-.313]);
        script([.008,-.137],[.041,-.082],[.114,-.082],[.142,-.122],[.142,-.171],[.006,-.307],[.152,-.307])
      }else script([-.157,-.077],[-.088,-.299],[0,-.158],[.088,-.299],[.157,-.077])
   })
}
function wharf(h,q,g,b){
   const R=b+.109,rise=2.125;
   // Twin pier heads with side plates, gussets and a cable rising
   // through the gap. The deck itself is open to the sky.
   for(let d of either){
      const X=R*d;
      for(let k of [0,1]){
         const z=k?8.424:-2.753,H=rise+(k?4.523:7.24);
         h.box(X,.674,z,.474,1.597,.91,iron,grate);
         h.box(X,1.564,z,.473,.261,1.014,brass);
         h.box(X,H*.5+.241,z,.331,H-.161,.723,lacquer,grate);
         for(let a of either){
            h.box(X,H*.49+.463,z+.389*a,.43,H-.091,.093,red);
            q.box(X-.186*d,H*.543,z+.226*a,.032,H*.746,.076,copper)
         }
         h.lamp(X-d*.181,3.413,z,.079,3.09,.137,amber,1.539);
         marker(h,X,z+(k?-.482:.482),k?-1:1,'west');
         h.box(X,H,z,.694,.246,1.07,copper);
         h.lamp(X,H+.251,z,.288,.297,.355,amber,1.645);
         if(k===0){
            for(let a of either)h.trim([X+a*.169,H-.542,z+.442],[X+a*.169,1.324,z+2.628],.165,red);
            h.trim([X,H-.543,z+.317],[X,1.065,6.788],.117,silver);
            h.trim([X,H-.865,z+.589],[X,1.146,6.139],.062,brass);
            for(let j=0;j<7;j++){
               const Y=1.844+.893*j;
               h.box(X,Y,z+.341,.507,.186,1.559,copper);
               for(let i of either)q.cylinder(X+i*.157,Y+.124,z+.748,.055,.154,tin,metal,7)
            }
         }
         h.trim([X,.933*H+.191,z],[d*1.748,4.338+rise,z],.211,brass);
         q.trim([X,3.291+rise,z],[d*1.724,4.122+rise,z],.181,copper)
      }
      for(let j=0;j<6;j++){
         const z=-1.869+1.758*j;
         h.box(X,.239,z,.27,.364,1.621,red);
         q.box(X,.249,z,.29,.135,1.481,iron,grate);
         h.box(d*R,.631,z,.109,.363,.104,brass);
         for(let s of either)q.trim([X,.407,z+.746*s],[X,.942,z],.042,tin)
      }
      h.lamp(X,1.026,2.844,.195,.034,10.779,amber,1.091)
   }
   // Hoist the complete machinery and truss assembly. The pulleys and
   // their bright cast spokes keep their original proportions.
   h.place(0,rise,0,0,()=>q.place(0,rise,0,0,()=>{
   h.box(0,4.14,-2.766,R*2+.722,.791,.867,lacquer,grate);
   for(let Y of [3.76,4.605,5.767])h.box(0,Y,-2.766,R*2+.827,.134,.976,copper);
   for(let j=-4;j<=4;j++)q.box(j*.674,4.147,-2.762,.067,.724,.986,brass);
   h.lamp(0,3.637,-2.822,4.419,.093,.51,cream,1.464);
   h.box(0,4.179,8.371,R*2+.441,.427,.316,red);
   h.box(0,4.369,8.371,R*2+.516,.146,.462,brass);
   h.lamp(0,3.938,8.373,5.051,.073,.266,cream,1.362);
   for(let k of either){
       h.trim([k*R,6.804,-2.816],[k*1.312,5.843,-2.816],.189,copper);
       h.box(k*1.615,5.21,-2.697,.367,1.341,.689,red);
       h.cylinder(k*2.776,5.146,-2.788,.459,.763,ink,metal,20);
       h.cylinder(k*2.776,5.156,-2.788,.482,.181,brass,metal,20);
       h.place(k*2.719,5.046,-3.123,PI,()=>q.place(k*2.719,5.046,-3.123,PI,()=>revolving(h,q,0,0,0,.591)))
   }
   sign(h,'dock',0,4.496,-3.425,4.062,PI,1.489,iron,copper);
   sign(h,'isle',0,4.119,8.843,4.442,0,1.446,slate,brass);
   sign(h,'porchW',0,4.119,7.941,4.442,PI,1.514,iron,copper);
   sign(h,'islePass',0,4.231,-2.021,4.263,0,1.543,iron,copper);
   for(const k of either){
      h.box(k*1.716,4.091,8.378,.188,.421,.669,iron);
      h.box(k*1.716,4.193,-2.413,.234,.373,.473,iron)
   }
   for(let j=0;j<11;j++){
      const z=-2.127+j*.934;
      for(let k of either){
         h.trim([k*R,3.872,z],[k*R,4.271,z+.417],.067,lacquer);
         h.trim([k*R,4.271,z+.417],[k*R,3.872,z+.937],.068,red)
      }
   }
   for(let k of either)for(let y of [3.869,4.272])h.box(k*R,y,2.829,.151,.146,10.526,brass)
   }))
}
function petals(h,q,g,b){
   const W=b+.082,arches=[2.455,4.944,7.439,9.935],rise=2.041;
   const frame=(k,i)=>{
       const p=arches[i],s=i%2,g=s?.449:-.185;
       return [[W*k,3.861,p],[.873*W*k,4.523,p+.187],[W*.792*k,4.928+g,p+.281],[W*.338*k,5.964+g,p+.102],[0,5.241,p]].map(([x,y,z])=>[x,y+rise,z])
   };
   for(const k of either){
      const X=k*W;
      for(let j=0;j<4;j++){
          const z=arches[j],F=frame(k,j),c=k===1?j%2:1-j%2;
          h.box(X,1.613,z,.183,3.26,.206,jade);
          h.box(X,.826,z,.377,1.501,.451,deep,grate);
          h.box(X,1.509,z,.426,.122,.471,brass);
          h.trim([X,2.174,z],[X,3.965+rise,z],.197,tin);
          for(const l of either)h.box(X+.104*l,3.776,z,.057,4.318,.196,jade);
          h.box(X,4.916,z,.297,.174,.342,brass);
          h.box(X,5.104,z,.328,.249,.382,deep);
          if(!j||j===3)marker(h,X,z+(j?-.177:.177),j?-1:1,'east');
          h.lamp(X-.131*k,3.213,z,.046,3.214,.092,ice,1.316);
          for(let m=0;m<4;m++){
             const A=F[m],B=F[m+1];
             h.trim(A,B,m===2?.193:.156,c?jade:mist);
             if(j%2===0||m===3)h.trim([A[0],A[1]-.089,A[2]],[B[0],B[1]-.089,B[2]],.056,lit(c?ice:cream,1.131),light);
             if(j===3)continue;
             const next=frame(k,j+1);
             h.trim(A,next[m],m===0?.161:.114,brass);
             g.q(A,B,next[m+1],next[m],m===2?0x429d86:0x689baf,clear);
             if(m===2){
                const mix=(A,B,t)=>A.map((a,i)=>a+(B[i]-a)*t);
                for(let f of [.25,.5,.75])q.trim(mix(A,B,f),mix(next[m],next[m+1],f),.05,slate)
             }
          }
          const T=F[2];
          h.trim([X,3.26+rise,z],T,.106,brass);
          h.trim([X,3.263+rise,z],[k*(W-.813),3.869+rise,z],.118,jade);
          h.trim([X,3.763+rise,z],[0,5.249+rise,z],.096,mist);
          if(j===3)continue;
          // Troughs are clamped to the outside of each rail.
          const v=z+1.249,u=X+k*.246;
          h.box(u,.716,v,.663,.486,2.249,deep,grate);
          h.box(u,.985,v,.741,.081,2.27,brass);
          h.box(u,1.037,v,.586,.077,2.062,0x192632);
          h.lamp(X-k*.136,.795,v,.071,.067,1.926,ice,.933);
          // Seat the root balls in the outer half of the trough so even the
          // longest fronds stay clear of a shoulder grazing the handrail.
          for(let m=-2;m<=2;m++)bush(q,u+.122*k,1.083,v+m*.428,.417+.165*cos(j*6.51+m*4),stamp(80326,j*10+m,k),8,(j+m)%3===0)
      }
   }
   h.place(0,rise,0,0,()=>{
   for(let z of [2.48,9.918]){
       h.box(0,4.145,z,W*2+.104,.118,.147,brass);
       h.box(0,4.014,z,W*1.374,.14,.253,jade);
       h.lamp(0,3.42,z,W*.65,.069,.226,ice,1.237);
       h.box(0,3.484,z,W*1.307,.075,.414,deep);
       for(const d of either){
          h.box(d*1.956,3.834,z,.109,.701,.436,iron);
          h.box(d*.769,4.356,z,.104,.889,.403,brass)
       }
       for(let k of either){
          const a=k*(W-.727);
          h.cylinder(a,3.989,z,.096,.617,brass,metal,10);
          h.cylinder(a,3.689,z,.263,.426,lit(cream,1.041),light,12);
          for(let i of either)h.cylinder(a,3.692+i*.201,z,.287,.063,deep,metal,12)
       }
   }
   sign(h,'produce',0,4.189,2.093,4.641,PI,1.332,deep,brass);
   sign(h,'islePass',0,4.189,2.867,4.641,0,1.512,deep,brass);
   sign(h,'isle',0,4.123,10.305,4.683,0,1.516,deep,brass);
   sign(h,'porch12',0,4.123,9.531,4.683,PI,1.597,deep,brass);
   h.box(0,5.306,6.151,.161,.146,8.113,deep);
   h.lamp(0,5.179,6.156,.052,.063,7.648,ice,1.269)
   })
}
// Six side shutters on each crossing. Their faces change from the district
// colour to a gold return when that particular
// consignment reaches Meridian. This never advances the shared timetable.
export function porticos(kit){
   const h=new Press(),q=new Press(),g=new Press(),heads=[];
   for(const [x,z,a,b,id] of passages){
      if(id!=='west'&&id!=='east')continue;
      const west=id==='west',side=west?-1:1;
      const color=west?amber:ice,v=west?-2.1:2.819,cut=west?10.911:7.833;
      const loc=(mesh,i)=>{
         for(let j=i;j<mesh.v.length;j+=3){
            const X=mesh.v[j],Z=mesh.v[j+2];
            mesh.v[j]=x+Z*side;mesh.v[j+1]+=datum;mesh.v[j+2]=z-X*side
         }
      };
      const ih=h.v.length,iq=q.v.length,ig=g.v.length;
      if(west)wharf(h,q,g,b);else petals(h,q,g,b);
      const S=new Press();
      for(let k of either){
         h.box(k*(b-.376),.019,v+cut*.5,.142,.033,cut+.116,west?copper:jade);
         for(let j=0;j<6;j++){
            const V=v+(j+.5)*cut/6;
            h.box(k*(b-.377),.052,V,.198,.036,.473,iron);
            h.lamp(k*(b-.38),.082,V,.057,.018,.357,color,1.169);
            // Window either side of the handrail. No change to the clear width.
            const X=k*(b-.165);
            h.box(X,.579,V,.253,.393,.793,slate,grate);
            h.box(X-k*.137,.587,V,.059,.294,.731,ink,metal);
            for(let j of either)h.box(X-k*.168,.577+j*.138,V,.039,.027,.723,brass);
            h.lamp(X-k*.176,.574,V,.037,.066,.558,color,.946);
            S.box(X-k*.221,.579,V,.024,.213,.632,brass);
            S.lamp(X-k*.242,.58,V,.057,.17,.521,ivory,1.464)
         }
      }
      loc(h,ih);loc(q,iq);loc(g,ig);loc(S,0);
      const replies=kit.add(S,'Received · '+id,Infinity,false,{moving:true});
      heads.push({id,replies,x,z,load:west?crew:produce});
      for(let V of [v,v+cut*.63,v+cut]){
          kit.shadow(x+V*side,z,2.247,5.136,0,.271);
          kit.pool(x+V*side,z,color,4.935,5.84,.79)
      }
   }
   kit.add(h,'Meridian · gantry and garden');
   kit.add(q,'Meridian · bridge fasteners',147);
   kit.add(g,'Sunfold · glass blades',382,true);
   kit.api.shutters=heads;
   kit.changes.push(t=>{
       const s=kit.api.shift.read();
       for(let e of heads){
           e.replies.visible=s.arrivals===2||s.arrivals===1&&s.first===e.load
       }
   })
}
