// Eight sheets of copper from the old weigh house. The upper leaves are
// individual rigid parts, the lower row carries the return hoses.
import * as T from 'three';
import {Press,metal,grate,light,lit,tau,either as S,slate,ink,silver,tin,brass,copper,iron,ivory} from './north-engine.js';
import {returnPump} from './rain-pump.js';
import {scales} from './weigh-plan.js';
import {lily,angleOf,lilyPose,flow,jet,duration,landing} from './lily-plan.js';
const {sin,cos,hypot,max,min,abs,sqrt,PI}=Math;
const {x:X,z:Z,r:R,n,pivot,h:H,head,mouth,bath}=lily,Y=scales.floor;
const jade=0x194646,emerald=0x31716a,moss=0x5da08c,gold=0xf1b259,vermilion=0xc25332,
  ruby=0x8c3040,orange=0xff905b,rose=0xff7661,blue=0x5988b7,frost=0x8ffff1,sea=0x54dabe;
const circle=(a,r,y=0)=>[sin(a)*r,y,cos(a)*r];
function bowl(kit,h,d){
   const oct=(i,r)=>[X+sin(tau*i/72)*r,Z+cos(tau*i/72)*r];
   kit.polygon(Array.from({length:72},(_,i)=>oct(i,R)),.419,'Rain Court · bronze waterlily');
   kit.shadow(X,Z,5.738,5.687,0,.917);
   // The top lip deliberately leaves a visible dark gap over the water.
   h.turn(0,0,0,[[.001,.012],[R,.012],[R,.139],[3.918,.146],[3.94,.379],[4.016,.434],[4.021,.557],[3.776,.568],[3.779,.284],[.001,.284]],jade,metal,80,'y');
   h.turn(0,0,0,[[3.974,.147],[3.924,.164],[3.939,.371],[3.97,.389]],iron,grate,80,'y');
   for(const [y,r,w,c,k] of [[.103,4.079,.047,copper],[.193,3.944,.026,lit(sea,1.116),light],[.379,3.978,.049,brass],[.554,4.02,.043,brass],[.56,3.906,.016,lit(ivory,1.601),light],[.558,3.785,.032,copper],[.498,3.768,.024,lit(frost,1.484),light]]){
      h.ring(0,y,0,r,w,c,k,80,5,'y')
   }
   const i0=h.point([0,bath,0],sea,37,0,0);
   for(let j=0;j<80;j++){
      const p=circle(j*tau/80,3.814,bath);
      h.point(p,sea,37,p[0],p[2]);
      h.f.push(i0,i0+j+1,i0+(j+1)%80+1)
   }
   // Curved iron ribs and octagonal drain grilles laid over the dark rim.
   for(let i=0;i<n*2;i++){
      const a=i*tau/(n*2),r=3.983;
      if(i%2)kit.pool(X+r*sin(a),Z+r*cos(a),sea,3.067,3.111,.492);
      h.place(0,0,0,a,()=>{
         h.box(0,.276,r,.327,.26,.148,copper);
         h.box(0,.262,4.049,.241,.196,.077,slate);
         h.disk(0,.269,4.101,.066,.034,lit(i%2?ivory:frost,1.22),light,8)
      });
      d.place(0,0,0,a,()=>{
         for(let j=-3;j<=3;j++)d.box(j*.119,.568,3.844-(j*.119)**2*.134,.046,.019,.084,j?tin:gold);
         if(i%2===0){
            for(let j=0;j<7;j++){
              const v=.079*j;
              for(let s of S)d.trim([s*(.149+v),.049,4.438-v*.08],[s*(.104+v),.049,4.312-v*.081],.019,brass)
            }
            d.box(0,.047,4.239,.089,.026,.312,lit(frost,.835),light)
         }
      })
   }
}
function throat(h,d){
   h.turn(0,0,0,[[.001,.149],[1.127,.263],[1.113,.497],[.948,.561],[.774,.569],[.676,.986],[.428,1.153],[.39,1.804],[.97,2.01],[.79,2.257],[.507,2.577],[.001,2.633]],jade,metal,40,'y');
   for(let [y,r,w,c,k]of [[.502,1.086,.052,brass],[.589,.868,.035,lit(sea,1.376),light],[.894,.705,.063,copper],[1.139,.478,.042,brass],[1.56,.421,.027,lit(gold,1.304),light],[1.754,.421,.057,brass],[1.957,.836,.052,gold],[2.202,.776,.036,lit(orange,1.416),light],[2.579,.511,.041,brass]]){
      h.ring(0,y,0,r,w,c,k,40,6,'y')
   }
   h.cylinder(0,2.967,0,.294,1.163,copper,metal,14);
   h.sphere(0,3.661,0,.396,lit(0xffbd77,1.743),light,24,1.162);
   h.ring(0,3.671,0,.429,.039,brass,metal,28,7,'y');
   h.cylinder(0,4.147,0,.077,.398,brass,metal,12);
   h.sphere(0,4.355,0,.111,lit(ivory,1.923),light,10,1.221);
   for(let i=0;i<n;i++){
      h.place(0,0,0,angleOf(i),()=>{
        h.cylinder(0,H,pivot,.114,.494,brass,metal,12,'x');
        for(const s of S){
           const u=.244*s;
           h.trim([.136*s,1.128,.371],[u,H,pivot],.099,copper);
           h.cylinder(u,H,pivot,.134,.113,copper,metal,12,'x');
           h.cylinder(u*1.21,H,pivot,.072,.029,lit(ivory,1.189),light,10,'x')
        }
        // Barley-like stamens stand clear of the hinge even when closed.
        h.pipe([[0,2.207,.343],[0,2.71,.572],[0,3.057,.631],[0,3.315,.586]],.067,brass,metal,10,6,.031);
        const y=i%2?3.461:3.384;
        h.sphere(0,y,.586,.102,lit(i%2?ivory:gold,1.716),light,10,1.84);
        h.trim([0,2.529,.517],[0,3.128,.405],.071,copper)
      });
      d.place(0,0,0,angleOf(i)+PI/n,()=>{
         d.pipe([[0,.621,.737],[.023,1.171,.558],[.042,1.483,.61],[0,1.916,.771]],.051,brass,metal,12,7,.028);
         d.pipe([[0,.714,.938],[-.019,1.029,.911],[0,1.192,.644]],.021,lit(gold,1.263),light,7);
         d.trim([0,3.146,.033],[0,3.63,.399],.032,brass);
         d.trim([0,3.631,.399],[0,4.183,.039],.028,brass)
      })
   }
}
// The edges of each fluted shell stay inside its 45 degree sector,
// including the trim and permanent fittings, even in the folded position.
export function blade(){
   const p=new Press(),N=18;
   const pt=(i,s,v=0)=>{
      const t=i/N,b=Math.pow(max(0,sin(PI*t)),.73);
      const z=t*head;
      const y=.273*t+.143*b-.18*sin(t*PI)+.096*sin(tau*t);
      const w=min(.158*(1-t)+.036*t+.559*b,.378*(pivot+.449*z-.894*(y+.242*b))-.036);
      return [s*w,y+v+.198*b*(.19+.81*s*s),z-.114*b*s*s]
   };
   p.cylinder(0,0,0,.154,.302,iron,metal,14,'x');
   for(let i=1;i<=N;i++){
      const a=i-1;
      for(let s of S){
         for(let j=0;j<3;j++){
            const u=[0,.287,.764,1][j]*s,w=[.287,.764,1][j]*s;
            const hue=j===0?vermilion:j===2?ruby:i>11?0xf18a49:0xcd6341;
            p.q(pt(a,u),pt(a,w),pt(i,w),pt(i,u),hue,36);
            p.q(pt(a,u,-.064),pt(a,w,-.064),pt(i,w,-.064),pt(i,u,-.064),j===1?0x9b453c:0xe08349,36)
         }
         p.q(pt(a,s),pt(i,s),pt(i,s,-.064),pt(a,s,-.064),brass,metal);
         p.trim(pt(a,s,-.01),pt(i,s,-.01),.045,brass);
         p.trim(pt(a,s,-.055),pt(i,s,-.055),.023,lit(orange,1.812),light);
         if(i>=3&&i<17){
            p.trim(pt(a,s*.764,.007),pt(i,s*.764,.007),.016,lit(gold,1.283),light);
            if(i%3===0){
               p.trim(pt(i-2,.018*s,.016),pt(i-1,.317*s,.026),.023,brass);
               p.trim(pt(i-1,.317*s,.026),pt(i,.779*s,.021),.021,brass);
               p.sphere(...pt(i,s*.78,.034),.033,lit(ivory,1.787),light,6)
            }
         }
      }
      p.trim(pt(a,0,.016),pt(i,0,.016),.046,gold);
      p.trim(pt(a,0,-.071),pt(i,0,-.071),.047,copper);
      p.trim(pt(a,0,-.095),pt(i,0,-.095),.021,lit(rose,1.234),light)
   }
   p.cylinder(0,mouth+.099,head,.083,.19,brass,metal,10);
   p.cylinder(0,mouth+.016,head,.059,.032,jade,metal,10);
   p.sphere(0,mouth+.219,head,.098,lit(gold,1.486),light,10,1.154);
   return p
}
function sepals(h,d){
   const N=11;
   const pt=(i,s,k=0)=>{
      const t=i/N,a=sin(t*PI);
      return [(a*.409+.071)*s,.857+.426*t+.18*sin(PI*t)+.213*a*s*s+k, .578+2.118*t-.291*a*s*s]
   };
   for(let a=0;a<n;a++){
      const yaw=angleOf(a)+PI/n;
      h.place(0,0,0,yaw,()=>{
         for(let i=1;i<=N;i++){
            for(let s of S){
               for(let j=0;j<2;j++){
                  let u=.5*s*j,v=.5*s*(j+1);
                  h.q(pt(i,u),pt(i,v),pt(i-1,v),pt(i-1,u),j?emerald:moss,metal)
               }
               h.trim(pt(i,s),pt(i-1,s),.029,brass)
            }
            h.trim(pt(i,0),pt(i-1,0),.046,lit(sea,1.105),light)
         }
         h.sphere(...pt(N,0),.081,lit(frost,1.651),light,9,1.23)
      });
      d.place(0,0,0,yaw,()=>{
         for(let j=2;j<=N-2;j+=2)for(let s of S){
            d.trim(pt(j-1,0,.018),pt(j,.53*s,.018),.022,brass);
            d.trim(pt(j,.53*s,.018),pt(j+1,s,.012),.021,brass)
         }
         d.pipe([[0,.636,.967],[0,.791,1.417],[0,1.067,2.018],[0,1.251,2.55]],.044,copper,metal,13,6,.017)
      })
   }
}

function cascades(h){
   for(let k=0;k<n;k++){
      const a=angleOf(k);
      const steps=21;
      h.place(0,0,0,a,()=>{
         // Small ellipsoids at each impact. UVs carry a launch angle and
         // an offset for the free fall, independent of the camera direction.
         for(let i=0;i<26;i++){
            const first=h.v.length/3;
            h.sphere(0,bath-.018,landing,.008+((i*11+k*7)%23)/2310,lit(i%3?frost:ivory,.917+(i%4)*.139),39,5,1.327);
            for(let u=first;u<h.v.length/3;u++){
               h.uv[2*u]=(i+.59*k)*2.399+1.778;
               h.uv[2*u+1]=((i*41+k*5)%79)/79
            }
         }
         for(let s=-1;s<=1;s++){
            const tube=(j,f)=>{
               const [r,y]=jet(f);
               const index=j*PI*.4;
               const w=(s?.009:.033)*(1-.476*f);
               return [w*sin(index)+s*(.013+f*.074),y+.012*f*s,r+.035*f*f*s+w*cos(index)]
            };
            for(let j=0;j<steps;j++){
               const l=j/steps,r=(j+1)/steps;
               for(let u=0;u<5;u++){
                  const g=(s?.723:.858)*(u%3?.87:1.328);
                  const phase=k*.37+s*.634;
                  h.plane(tube(u,l),tube(u+1,l),tube(u+1,r),tube(u,r),lit(s?frost:0x6dd9db,g),38,[[phase,l],[phase,l],[phase,r],[phase,r]])
               }
            }
         }
      })
   }
}
export function rainLily(kit){
   const fixed=new Press(),d=new Press(),water=new Press();
   fixed.place(X,Y,Z,0,()=>{bowl(kit,fixed,d);throat(fixed,d);sepals(fixed,d)});
   for(let j=0;j<d.v.length;j+=3){d.v[j]+=X;d.v[j+1]+=Y;d.v[j+2]+=Z}
   water.place(X,Y,Z,0,()=>cascades(water));
   kit.add(fixed,'Clockmaker’s lily · basin',356);
   kit.add(d,'Clockmaker’s lily · spokes',64);
   const wet=kit.add(water,'Clockmaker’s lily · jets',Infinity,false,{moving:true});
   const seed=kit.add(blade(),'Clockmaker’s lily · fluted blade',Infinity,false,{moving:true});
   const wings=Array.from({length:n},(_,i)=>{
      const m=i?seed.clone(false):seed;
      if(i)kit.group.add(m);
      const a=angleOf(i);
      m.position.set(X+pivot*sin(a),Y+H,Z+pivot*cos(a));
      m.rotation.order='YXZ';m.rotation.y=a;
      return m
   });
   let last=-999,closed=false,odometer=-999+2.4805;
   // Integral of the pressure curve. Hold the pump at its actual resting
   // angle until water returns, including while it is off-camera.
   function travel(t){
      const a=t-last,s=closed?.191:.261,start=closed?0:2.35;
      const u=max(0,min((a-start)/s,1));
      const integral=s*u**4*(2.5+u*(u-3))+max(0,a-start-s);
      return odometer+(closed?a-integral:integral)
   }
   const phase=t=>max(0,t-last);
   const busy=t=>phase(t)<duration+.389;
   const action={
      id:'raincourt',at:[X,Z],
      near:p=>hypot(p.x-X,p.z-Z)<8.264,
      state:t=>({closed,active:busy(t),elapsed:min(3.31,phase(t)),open:lilyPose(closed?max(0,phase(t)-.216):phase(t),closed,2).open,splash:flow(phase(t),closed,1)}),
      prompt:t=>busy(t)?(closed?'铜莲收拢，等叶片合上':'铜莲舒展，等水流落下'):closed?'松开水闸　·　让铜莲开花':'合上水闸　·　收起八片铜莲',
      use(t){
         if(busy(t))return ['铜轴还在转。',null];
         odometer=travel(t);closed=!closed;last=t;
         return [closed?'水停了。那八片铜皮，原本该补在磅房的屋顶上。':'叶尖又开始滴水。师傅说，每次听见这个声音，屋里的锅盆就该拿出来了。',null]
      }
   };
   kit.api.local.push(action);
   kit.api.lily={action,wings,travel};
   returnPump(kit);
   kit.changes.push((t,p,camera)=>{
      const near=hypot(p.x-X,p.z-Z,p.y-Y-H)*(camera.userData.lodScale||1),age=phase(t);
      const q=lilyPose(closed?max(0,age-.216):age,closed,2).open;
      kit.uniforms.lilyGate.value.set(q,closed?-max(.0001,age):age,flow(age,closed,1));
      wet.visible=near<116&&(!closed||age<.833);
      for(let i=0;i<n;i++){
         const w=wings[i];w.visible=near<362;
         if(w.visible)w.rotation.x=lilyPose(closed?max(0,age-.216):age,closed,i).tilt
      }
   })
}
