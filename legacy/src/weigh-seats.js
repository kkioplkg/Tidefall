// The bench backs, leather welt and the lamp rails are modelled at eye level.
// One seat looks across the inlet, the other along the glass of the test bed.
import {Press,metal,light,grate,timber,lit,ink,slate,iron,tin,copper,brass,ivory,silver,either as S,tau} from './north-engine.js';
import {scales,ceiling} from './weigh-plan.js';
import {stream,bevel} from './north-plan.js';
const {floor:F,x:X,south:Z}=scales,{pitch:P}=ceiling;
const {sin,cos,PI,max,min,abs,floor}=Math;
const oak=0x65342c,red=0x773038,hide=0x9a4638,teal=0x266365,pine=0x173c41,lacquer=0x336674,sepia=0xb6744c;
const sand=0xdaa161,linen=0xeece92,amber=0xffba69,ice=0x9ae5ef,moss=0x59956b;
const local=(h,d,x,z,a,fn)=>h.place(x,F,z,a,()=>d.place(x,F,z,a,()=>fn(h,d)));
function chair(h,d,n,color){
   const w=.823*n;
   h.box(0,.265,-.03,w+.224,.29,.643,iron,grate);
   h.box(0,.361,0,w+.271,.136,.781,oak,timber);
   h.box(0,.711,-.352,w+.173,.877,.131,oak,timber);
   h.box(0,1.095,-.312,w+.285,.088,.149,copper);
   h.box(0,.716,-.458,w+.213,.088,.079,brass);
   for(let i=0;i<n;i++){
      const x=.823*(i-.5*(n-1));
      h.podium(bevel(x,.043,.797,.667,.083,1),.401,.093,red,color,5);
      h.podium(bevel(x,.043,.777,.65,.083,1),.489,.031,color,color,5);
      h.box(x,.788,-.251,.795,.534,.164,color,5);
      d.box(x,.995,-.165,.681,.011,.019,sepia);
      d.box(x,.463,.368,.61,.013,.02,sand);
      for(let j of S)for(let y of [.734,.898])d.disk(x+.18*j,y,-.16,.023,.046,copper,metal,8)
   }
   for(let s of S){
      const x=(w*.5+.074)*s;
      h.box(x,.262,-.01,.136,.524,.638,brass);
      h.box(x,.074,-.012,.31,.148,.927,ink);
      h.box(x,.599,.206,.086,.267,.113,tin);
      h.trim([x,.487,-.307],[x,1.091,-.367],.143,brass);
      h.box(x,.726,.031,.172,.093,.654,sepia,timber);
      h.lamp(x,.317,.316,.071,.166,.023,ivory,1.036)
   }
}
function readingLamp(h,d,x,z,c){
   h.cylinder(x,.138,z,.211,.213,slate,metal,10);
   h.cylinder(x,.263,z,.188,.076,brass,metal,10);
   h.cylinder(x,1.045,z,.037,1.682,tin,metal,9);
   h.turn(x,1.966,z,[[.068,.359],[.186,.317],[.242,.261],[.337,-.177],[.334,-.216]],lit(c,1.18),light,12,'y');
   for(let i=0;i<6;i++){
      const a=i*tau/6;
      d.trim([x+.193*cos(a),2.261,z+.193*sin(a)],[x+.336*cos(a),1.751,z+.336*sin(a)],.018,oak)
   }
   for(let [v,r] of [[2.276,.19],[1.757,.335]])h.ring(x,v,z,r,.021,brass,metal,14,4,'y');
   h.cylinder(x,2.307,z,.161,.058,copper,metal,12)
}
function mural(h,d,s,r){
   // Hammered metal relief under old downward-facing reading lights.
   const cold=s<0,facing=cold?0x153344:0x362e40,moon=cold?ice:amber;
   h.box(0,2.027,.059,6.659,3.844,.238,oak,timber);
   h.box(0,2.046,.207,6.287,3.42,.156,facing,grate);
   for(let u of S){
      h.box(3.109*u,2.072,.302,.117,3.482,.163,brass);
      h.lamp(3.014*u,2.171,.314,.031,2.82,.022,moon,.692);
      h.box(0,1.989+1.66*u,.266,6.422,.127,.344,copper);
      h.trim([u*3.011,3.062,.329],[u*2.427,3.62,.329],.076,brass)
   }
   h.disk(s*.68,2.478,.31,.883,.035,lit(moon,.673),light,43);
   h.ring(s*.68,2.478,.327,.981,.016,brass,metal,39,5);
   for(let k=0;k<3;k++){
      const c=[cold?0x3a637d:0x8f4640,cold?0x2b5067:0x5b3748,0x122d3c][k];
      const n=38,V=.361+k*.057;
      let prev=0;
      for(let i=0;i<=n;i++){
         const x=(i/n-.5)*5.94;
         const y=2.431-.312*k+.21*sin(1.812*x+.773*k)+.12*cos(2.889*x-.413*k)+.177*r();
         if(i){
            h.q([x-5.94/n,.42,V],[x-5.94/n,prev,V],[x,y,V],[x,.42,V],c,metal);
            d.segment([x-5.94/n,prev],[x,y],V+.014,.021,.018,k===1?brass:tin)
         }
         prev=y
      }
   }
   for(let i=0;i<7;i++){
     const x=(i-3)*.81-.137,alt=2.944+.125*sin(i*1.204);
     const t=.124+.061*r();
     for(const u of S)d.segment([x,alt],[x+t*u,alt+.051],.51,.021,.032,lit(cold?ice:ivory,.818),light,.008)
   }
   for(let x of [-1.797,1.797]){
     h.box(x,3.768,.324,2.239,.124,.709,iron,grate);
     h.lamp(x,3.685,.598,2.129,.063,.143,moon,.825)
   }
}
function sideTable(h,d,x,z,book){
   h.cylinder(x,.087,z,.292,.099,iron,metal,12);
   h.cylinder(x,.408,z,.063,.64,brass,metal,8);
   h.cylinder(x,.676,z,.348,.096,copper,metal,14);
   h.cylinder(x,.727,z,.339,.023,oak,timber,14);
   if(book)for(let i=0;i<2;i++){
      const a=i*.447-.186;
      d.profile(x-.058,.762+.049*i,z,.241,.037,.303,linen,timber,a);
      for(let s of S)d.profile(x-.058,.762+.049*i+s*.021,z,.253,.009,.312,i?teal:red,metal,a)
   }
   const u=x+.139,v=z+.162;
   h.cylinder(u,.824,v,.069,.173,linen,metal,10);
   d.cylinder(u,.911,v,.072,.009,iron,metal,11);
   d.ring(u,.913,v,.073,.007,ivory,metal,10,4,'y');
   d.ring(u+.077,.846,v,.047,.009,linen,metal,9,4)
}
function publicBench(kit,h,d,s){
   const wet=s<0,u=wet?X-3.5*P:X+4.183*P;
   const z=Z-(wet?4.495:1.878),yaw=wet?0:-PI/2;
   const n=wet?3:2;
   local(h,d,u,z,yaw,()=>chair(h,d,n,wet?teal:hide));
   const box=[n*.823+.488,.998];
   kit.solid(u,z,...(wet?box:box.reverse()),.376,'Weigh · passenger bench');
   kit.shadow(u,z,1.978,.862,-yaw,.938);
   if(wet){
      local(h,d,u,z,0,()=>{
         readingLamp(h,d,-2.916,.282,amber);
         sideTable(h,d,1.965,.068,true)
      });
      kit.solid(u+1.965,z+.068,.731,.748,.359,'Weigh · reading stand');
      kit.solid(u-2.916,z+.282,.467,.468,.359,'Weigh · standing lamp')
   }
   const point={x:u,z,y:F+1.302,floor:F+.012,chair:.519,yaw,
      a:wet?PI:2.172,b:wet?.078:.063,fov:wet?57:53,indoor:true,
      place:wet?'西廊 · 灯鳐缸':'东廊 · 晴棚育苗窗',label:wet?'坐看灯鳐游过铆湾旧水管':'坐看晴棚育苗窗的夜蛾'};
   return {point,near:p=>wet?abs(p.x-u)<.988&&p.z-z>.658&&p.z-z<2.27:
      abs(p.z-z)<.947&&p.x-u<-.693&&p.x-u> -2.549}
}

function alcove(kit,h,d,s){
   const x=X+s*2*P,c=s<0?amber:ice,a=PI,v=1.062;
   local(h,d,x,Z,a,()=>{
      mural(h,d,s,stream(s<0?6133:6834));
      h.place(0,0,v,0,()=>d.place(0,0,v,0,()=>chair(h,d,4,s<0?hide:teal)));
      readingLamp(h,d,s*2.656,1.047,c);sideTable(h,d,-s*2.246,1.061,true)
   });
   kit.solid(x,Z-.754,6.447,1.543,.353,'Weigh · copper relief');
   kit.shadow(x,Z-1.09,3.622,1.217,0,.944);
   kit.pool(x-s*2.656,Z-1.047,c,1.644,2.635,.688);
   const U=x+s*1.23,V=Z-v;
   kit.api.seated.push({name:s<0?'Paz':'Simi',style:s<0?7:4,x:U,y:F+.013,z:V,
     yaw:a,chair:.518,table:true,fixed:true,private:true,noBlock:true,alcove:true,
     sample(t){
       const glance=sin(.157*t+s),nap=(.5+.5*glance)**3;
       this.speed=this.stride=0;this.lookPitch=.018+.371*nap;
       this.lookYaw=s*.344*cos(.236*t+s);this.act=nap>.53?'wrist':'idle'
     }});
   kit.solid(U,Z-1.52,.953,.744,.321,'Weigh · traveller')
}
export function passengerSeats(kit){
  const h=new Press(),d=new Press(),a=kit.api.weigh,seats=[];
  for(let s of S){
     alcove(kit,h,d,s);
     seats.push(publicBench(kit,h,d,s))
  }
  kit.add(h,'South aisle · reading lamps',122);
  kit.add(d,'South aisle · book edges',34);
  const theatre=a.seatAt;
  a.benches=seats.map(q=>q.point);
  a.seatAt=p=>theatre(p)||seats.find(v=>v.near(p))?.point||null
}
