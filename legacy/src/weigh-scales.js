// An old tare demonstration, independent of the live dispatcher. Each of
// the six rods has two positions. A brass weight either hangs from the frame
// or rests on the left pan. The right pan holds six folding seat models.
import * as T from 'three';
import {Press,ink,iron,slate,tin,silver,ivory,metal,timber,grate,light,lit,brass,copper,either as S,tau} from './north-engine.js';
import {bevel} from './north-plan.js';
export {weightFrame} from './weigh-plan.js';
import {weightFrame,scales as A} from './weigh-plan.js';
import {sign} from './north-type.js';
const {sin,cos,PI,abs,hypot,min,max}=Math;
const warm=0xffb94f,cold=0x72ede0,green=0x286057,teal=0x14333a,oak=0x663825,bronze=0x925335,paper=0xffecc1,steel=0x6e879d,milk=0xdcc8a7;
const [x,z]=A.balance,Y=A.floor;
const pivot=2.368,dist=2.641,hang=1.355,span=1.043,back=-.42;
const angle=i=>PI*.5+(3-i)*.382;
const belt=i=>(i-2.5)*.305;
function scaleFace(h,q){
   const u=1.934;
   h.box(0,1.403,-.78,2.492,1.833,.476,teal,metal);
   h.disk(0,u,-.842,1.544,.441,iron,metal,48);
   h.disk(0,u,-.575,1.507,.131,bronze,metal,56);
   h.disk(0,u,-.494,1.391,.067,ink,metal,56);
   h.disk(0,u,-.433,1.282,.102,teal,metal,56);
   h.disk(0,u,-.372,1.121,.077,0x263443,metal,56);
   h.ring(0,u,-.505,1.416,.053,brass,metal,54,6);
   h.ring(0,u,-.411,1.314,.022,lit(warm,1.543),light,56,5);
   h.ring(0,u,-.315,1.08,.027,tin,metal,48,5);
   h.ring(0,u,-.302,.842,.014,copper,metal,48,4);
   h.ring(0,u,-.327,.438,.053,bronze,metal,36,5);
   for(let i=0;i<72;i++){
      const a=tau*i/72;
      if(i%3===0)q.disk(1.456*cos(a),u+1.456*sin(a),-.435,.048,.101,i%6?slate:paper,metal,6);
      if(i%2===0)q.radial(0,u,-.315,a,.421,.759,.028,.041,0x51636b,metal,.11)
   }
   for(let i=0;i<=60;i++){
      const a=angle(i*.1),major=i%10===0;
      const tone=major?paper:i<30?warm:cold;
      h.radial(0,u,-.306,a,major?.882:i%5?1.128:1.047,1.252,major?.06:.023,.031,lit(tone,major?1.47:.84),light,major?.094:.022);
      if(major){
         const X=.787*cos(a),y=u+.787*sin(a);
         h.disk(X,y,-.288,.093,.064,ink,metal,10);
         h.disk(X,y,-.238,.056,.048,lit(i===30?paper:tone,1.117),light,10)
      }
   }
   for(let s of S){
      h.trim([.866*s,.51,-.622],[1.353*s,1.719,-.622],.118,brass);
      h.disk(.954*s,.929,-.328,.237,.133,iron,metal,16);
      h.disk(.954*s,.929,-.247,.176,.059,brass,metal,14);
      h.disk(.954*s,.929,-.19,.102,.06,ink,metal,10);
      for(let i=0;i<12;i++){
         q.radial(.954*s,.929,-.249,i*tau/12,.14,.209,.033,.056,brass)
      }
   }
   h.disk(0,u,-.157,.192,.225,brass,metal,20);
   h.disk(0,u,-.023,.099,.094,lit(cold,1.15),light,10);
   sign(h,'scale',0,.317,1.338,1.478,0,1.128,teal,brass)
}
function rack(h,q){
   const base=bevel(0,0,8.643,2.521,.491,1);
   h.podium(base,.006,.176,slate,0x543b32,metal);
   h.rim(base,.165,.036,.056,brass);
   const wood=bevel(0,0,8.287,2.282,.342,1);
   h.podium(wood,.182,.226,oak,teal,timber);
   h.rim(wood,.374,.064,.112,bronze);
   h.rim(wood,.315,.021,.086,lit(warm,1.183),light);
   h.box(0,.297,1.173,1.516,.432,.146,slate,grate);
   for(let i=-6;i<=6;i++)q.box(i*.526,.406,.048,.427,.012,1.954,0x524334,timber);
   for(let k of S){
      const x=k*3.993;
      h.cylinder(x,1.554,-.856,.144,2.879,bronze,metal,12);
      h.cylinder(x,.676,-.856,.198,.541,iron,metal,12);
      h.cylinder(x,2.936,-.856,.194,.377,teal,metal,12);
      h.box(x,1.724,-.705,.074,1.51,.051,lit(k<0?warm:cold,1.25),light);
      h.cylinder(x,3.191,-.856,.109,.171,brass,metal,14);
      h.sphere(x,3.349,-.856,.107,lit(paper,1.5),light,12);
      for(let y of [.563,.864,1.154,2.496,2.876,3.067])
        q.cylinder(x,y,-.856,.201,.066,brass,metal,12);
      h.trim([x,2.963,-.856],[k*1.284,2.962,-.856],.124,bronze);
      h.trim([x,2.884,-.856],[k*1.251,2.884,-.856],.039,lit(ivory,.988),light);
      q.trim([x,2.361,-.856],[x-k*.566,2.918,-.856],.069,brass);
      for(let i=0;i<7;i++){
          const u=k*(i*.353+1.616);
          q.box(u,2.992,-.854,.078,.225,.19,slate);
          q.disk(u,3.013,-.743,.037,.086,brass,metal,7)
      }
      h.box(x,.509,.727,.367,.453,.367,iron);
      h.box(x,.696,.727,.381,.097,.386,brass);
      h.sphere(x,.821,.727,.131,lit(k<0?warm:cold,1.36),light,12)
   }
   // Cantilevered weight rack. Its needles stop above the moving tray.
   h.box(-dist,2.016,back+.008,1.925,.074,1.053,bronze);
   for(let i=0;i<6;i++){
      const u=-dist+belt(i);
      h.box(u,2.009,.211,.153,.077,.269,bronze);
      q.cylinder(u,1.966,.231,.089,.102,iron,metal,10);
      h.trim([u,1.868,.232],[u,1.492,.232],.033,copper);
      h.lamp(u,2.016,.137,.15,.041,.036,warm,1.33)
   }
}
function chair(g,x,z){
   g.box(x,.196,z,.489,.081,.321,0x315670,metal);
   g.box(x,.422,z-.116,.482,.299,.073,0x355473,metal);
   g.box(x,.422,z-.074,.397,.176,.041,0x9b6243,timber);
   g.lamp(x,.562,z-.08,.359,.021,.026,cold,1.113);
   for(let k of S){
      const X=x+.204*k;
      g.trim([X,.064,z-.143],[X,.232,z+.083],.031,brass);
      g.trim([X,.053,z+.125],[X,.288,z-.108],.029,brass);
      g.disk(X,.232,z+.132,.028,.067,tin,metal,8)
   }
}
function tray(s){
   const g=new Press();
   const outline=bevel(0,0,span*2,1.287,.208,1);
   g.podium(outline,-.076,.131,slate,brass,metal);
   g.rim(outline,.046,.036,.05,lit(s<0?warm:cold,1.049),light);
   for(let i of S){
      for(let k of S)g.trim([0,hang,.067],[i*.996,0,k*.484],.026,brass);
      g.box(i*.963,-.041,0,.089,.185,1.112,bronze);
      for(let j=-1;j<=1;j++)if(s>0)chair(g,j*.568,i*.261)
   }
   if(s<0)for(let u=0;u<6;u++)g.cylinder(belt(u),.062,-.024,.138,.032,ink,metal,12);
   return g
}

function brassWeight(){
   const g=new Press();
   g.cylinder(0,.039,0,.13,.076,bronze,metal,14);
   g.cylinder(0,.153,0,.118,.172,brass,metal,14);
   g.cylinder(0,.238,0,.091,.031,steel,metal,12);
   g.cylinder(0,.265,0,.045,.059,brass,metal,12);
   g.ring(0,.305,0,.058,.016,copper,metal,12,5);
   g.cylinder(0,.107,0,.12,.024,lit(amberTone,1.26),light,16);
   g.disk(0,.167,.114,.04,.034,teal,metal,7);
   return g
}
const amberTone=0xffbb57;
function parts(kit){
   const h=new Press(),q=new Press(),bar=new Press(),needle=new Press(),lever=new Press();
   rack(h,q);scaleFace(h,q);
   h.cylinder(0,1.031,.614,.269,1.232,teal,metal,10);
   h.cylinder(0,.523,.614,.394,.249,bronze,metal,10);
   h.box(0,.926,.618,.534,.864,.571,ink,grate);
   h.disk(0,.94,.868,.327,.296,brass,metal,24);
   h.disk(0,.94,1.039,.267,.059,ink,metal,24);
   for(let i=-6;i<=6;i++)q.radial(0,.94,1.076,PI*.5+i*.227,.18,.251,.026,.018,lit(i>0?warm:cold,1.047),light);
   lever.radial(0,0,0,PI*.5,-.124,.437,.117,.071,brass,metal,.079);
   lever.disk(0,0,.039,.097,.121,slate,metal,12);
   lever.disk(0,.446,.152,.078,.282,oak,timber,12);
   lever.disk(0,.446,.296,.086,.043,lit(ivory,1.412),light,12);
   needle.radial(0,0,0,PI*.5,-.307,1.202,.104,.049,lit(ivory,1.579),light,.017);
   needle.radial(0,0,0,PI*.5,-.271,.039,.153,.057,copper,metal,.188);
   bar.segment([-dist,0],[dist,0],0,.161,.144,brass);
   bar.segment([-dist,.11],[dist,.11],0,.037,.159,lit(warm,1.319),light);
   for(let s of S){
      bar.disk(s*dist,0,.694,.115,1.533,copper,metal,14);
      bar.disk(s*dist,0,1.472,.129,.054,slate,metal,14);
      bar.disk(s*dist,0,1.501,.071,.061,lit(s<0?warm:cold,1.413),light,12);
      const t=s*dist;
      q.box(t,.572,.946,1.316,.231,.219,bronze,metal);
      q.box(t,.593,1.062,1.243,.163,.029,ink,metal);
      for(let j=0;j<6;j++)q.lamp(t+(j-2.5)*.181,.599,1.093,.079,.099,.028,s<0?warm:cold,1.181)
   }
   // The front housing hides the central axle but the two pairs of pins
   // remain visible at the far ends of the beam.
   h.disk(0,pivot,-1.013,.117,.646,brass,metal,18);
   const fixed=new T.Group();
   fixed.position.set(x,Y,z);fixed.name='The tare room · balance';fixed.userData.animated=true;
   kit.group.add(fixed);
   function model(item,label){
      return kit.add(item,'Six latches · '+label,Infinity,false,{parent:fixed,moving:true})
   }
   model(h,'counter');const detail=model(q,'trim');
   const arm=model(bar,'beam'),dial=model(needle,'pointer'),key=model(lever,'brake');
   arm.position.set(0,pivot,-1.164);
   dial.position.set(0,1.934,-.086);key.position.set(0,.94,1.112);
   const left=model(tray(-1),'brass'),right=model(tray(1),'seating');
   const seed=model(brassWeight(),'weight');
   const weights=Array.from({length:6},(_,i)=>{
      let mesh=i?seed.clone(false):seed;
      if(i)fixed.add(mesh);
      return mesh
   });
   const rim=bevel(x,z,8.709,2.714,.426,1);
   kit.polygon(rim,.418,'public balance');
   kit.pool(x,z,warm,5.311,3.63,.981);
   for(let k of S)kit.pool(x+k*dist,z,k<0?warm:cold,2.884,3.76,.625);
   kit.shadow(x,z,5.36,2.013,.0,.88);
   return {fixed,arm,detail,dial,key,left,right,weights}
}
export function weighScales(kit){
   const v=parts(kit);
   let at=-100,reverse=true;
   const stroke=t=>max(0,t-at);
   const active=t=>stroke(t)<2.55;
   const current=t=>weightFrame(stroke(t),reverse);
   const weigh={
     id:'weigh',at:[x,z],
     prompt:t=>active(t)?'旧铜秤　·　等指针停稳':reverse?'拨下秤柄　·　给六张折椅去皮':'回拨秤柄　·　收起六枚砝码',
     near:p=>p.z>z+1.225&&p.z<z+4.274&&abs(p.x-x)<3.084,
     use(t,audio){
        if(active(t))return ['等到最后一声轻响，秤柄才会松开。',null];
        reverse=!reverse;at=t;
        audio.weigh(6,reverse);
        return [reverse?'砝码收回了。旧表上，这六张椅子跟货架一样，都算「空车」。':'六枚铜砝码落了下来。一枚，恰好抵一张折椅。',null]
     },
     state:t=>({elapsed:min(2.55,stroke(t)),reverse,active:active(t),...current(t)})
   };
   kit.api.weigh.balance=weigh;
   kit.api.local.push(weigh);
   kit.changes.push((t,p,camera)=>{
      const near=hypot(p.x-x,p.y-Y,p.z-z)*(camera.userData.lodScale||1);
      v.fixed.visible=near<169;
      if(!v.fixed.visible)return;
      v.detail.visible=near<61;
      const q=current(t);
      v.arm.rotation.z=q.arm;v.key.rotation.z=q.key;v.dial.rotation.z=q.dial;
      const R=dist*cos(q.arm),H=dist*sin(q.arm);
      v.left.position.set(-R,pivot-hang-H,.263);
      v.right.position.set(R,pivot-hang+H,.263);
      v.weights.forEach((w,i)=>{
         const level=q.values[i],x0=-dist+belt(i),y0=1.537;
         w.position.set(x0+(dist-R)*level,y0+(pivot-hang-H+.078-y0)*level,.239)
      })
   })
}
