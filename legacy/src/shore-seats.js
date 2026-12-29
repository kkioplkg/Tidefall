import {Press,lit,metal,timber,light,grate,slate,ink,ivory,iron,brass,tin,copper,either} from './north-engine.js';
import {fallBenches} from './upper-water-plan.js';
import {shore} from './waterfront-plan.js';
import {datum as Y} from './north-plan.js';
const {cos,sin,atan2,min,max,abs,hypot,PI}=Math;
const sea=0x59d9ce,steel=0x344b59,eave=0x784537;
const edge=(i,r,h=0)=>{const [x,z]=shore(i,r);return [x,Y+h,z]};
// An old sounding scale let the boatmen check the lake before they set off.
// The two seating wings share a flush, step-free gap through to the water.
function landing(kit,h,d,seat){
   const planks=[0x965b40,0x79493e,0x805146,0x875343,0x765042];
   const start=139,end=151,N=96;
   for(let j=0;j<N;j++){
      const i=start+j/8,k=i+.125;
      const cell=(a,b,y,c,kind=metal,cut=0)=>d.q(edge(i+cut,a,y),edge(i+cut,b,y),edge(k-cut,b,y),edge(k-cut,a,y),c,kind);
      h.q(edge(i,-.177,.041),edge(i,5.821,.041),edge(k,5.821,.041),edge(k,-.177,.041),steel,metal);
      h.q(edge(i,-.178,.061),edge(i,-.178,-.293),edge(k,-.178,-.293),edge(k,-.178,.061),eave,timber);
      cell(.16,5.207,.056,planks[(17*j+Math.floor(j/5))%5],timber,.002);
      cell(5.224,5.77,.05,slate);
      cell(5.186,5.21,.063,brass);
      cell(-.181,.131,.065,copper);
      cell(.021,.063,.067,lit(j%8===0?sea:ivory,1.218),light);
      cell(.553,.581,.062,brass);
      if(j%3===0)d.cylinder(...edge(i,5.463,.059),.051,.015,tin,metal,8);
      d.trim(edge(i,.591,.063),edge(i,j%8===0?1.351:j%4===0?1.116:.832,.063),j%8===0?.031:.013,j%8===0?lit(sea,1.289):brass,j%8===0?light:metal)
   }
   for(const j of [139.52,150.53]){
      const [x,z]=shore(j,1.393);
      // Paired graduated lights, always outside the through route.
      h.cylinder(x,Y+.145,z,.227,.218,iron,grate,12);
      h.cylinder(x,Y+.705,z,.104,1.061,brass,metal,12);
      for(let n=0;n<7;n++)h.cylinder(x,Y+.348+.122*n,z,n%3?.113:.143,.032,lit(n%3?ivory:sea,1.11),light,10);
      h.cylinder(x,Y+1.244,z,.219,.183,lit(ivory,1.838),light,12);
      d.cylinder(x,Y+1.36,z,.268,.087,slate,metal,12);
      d.cylinder(x,Y+1.412,z,.104,.041,brass,metal,12);
      kit.solid(x,z,.41,.41,.337,'lake gauge');
      kit.pool(x,z,ivory,4.44,4.51,.584)
   }
   for(const [i,yaw] of [[142,-.073],[148.1,-.089]]){
     const [x,z]=shore(i,3.934);
     seat(kit,h,d,x,z,yaw);
     const row=kit.api.benches.at(-1);
     row.tide=true;row.label='坐在水位刻度旁看金塔';
     d.place(x,Y,z,yaw,()=>{
        for(let k=0;k<14;k++)d.box(-1.346+k*.207,.523,.261,.064,.022,.024,k%2?brass:tin);
        for(const s of either){
            d.box(s*1.427,.338,0,.063,.681,.461,brass);
            d.box(s*1.427,.694,.012,.112,.061,.588,eave,timber);
            d.lamp(s*1.427,.381,-.247,.026,.324,.018,sea,.877)
        }
     })
   }
}
const neighbours=[
  ['Mori',3,'湖边的画家','第一张画是在西堤画的。画到一半，起重架抬起来了，我想，算了，就让它举着那朵云吧。'],
  ['Denna',4,'北缝的早班邻居','每只雏鸟的尾巴都短一截。算准出门的时间，连着一周都能看见四条小尾巴。'],
  ['Yvette',2,'夜游爱好者','有人说这里的水是从河里引的。我小时候看他们填上旧船闸，最下面那排铜刻度埋进去了一半。'],
  ['Kiran',7,'带着旧水壶的人','母星落到楼顶的时候，刚好够泡完第二壶。这一个钟点，楼里谁也别找我。'],
  ['Yuri',6,'侧岸的邻居','想知道风往哪边吹，就数芦花。先动的这一簇是风头，隔两拍，那一片才跟上。'],
  ['Eliot',1,'车站的常客','他们换了站名以后，我就认那扇亮着灯的窗。六十二层，从这里数不上去，得看塔腰的那圈金线。'],
  ['Joni',5,'练琴的邻居','你在北岸敲的那几下，东边的楼会送回来一遍。我爸说这叫白捡一个合奏的人。'],
];
function resident(kit,b,idx,d){
  const [name,style,role,line]=neighbours[idx],s=idx%2?-1:1;
  const {x,z,a}=b,u=x+cos(a)*s*.631+sin(a)*.034,v=z-sin(a)*s*.631+cos(a)*.034;
  const yaw=a-s*.122;
  b.guest=s;b.northWindow=name==='Eliot';
  if(name==='Joni')kit.api.harp.neighbour={x:u,z:v};
  const answer=()=>name==='Joni'&&kit.api.harp.age>=0&&kit.api.harp.age<22;
  kit.api.seated.push({name,style,role,x:u,z:v,y:Y+.015,yaw,chair:.516,table:true,private:false,watchingLake:true,
    within:p=>hypot(p.x-u,p.z-v)<2.62,
    voice:state=>{
       if(name==='Eliot'&&state?.arrivals){
          if(state.arrivals===2)return state.signed?
             '沿塔身往上看，金环那儿。北窗把灯拨回来了。两班都到了。':
             '两班都到了。金环下那扇窗还亮着，我再等一声铃。';
          if(state.signed)return '刚才你也听见了吧？北窗回了一声铃。还有一趟，我不急。';
          return state.first==='produce'?'蓝筐先到了。等人的这会儿，能不能让北窗回一声铃？':
             '我看见他们下车了。北窗那头还没答铃，换了班的人都在等着听呢。'
       }
       if(answer())return '刚刚亭子里的那一段，后头多出来的半拍，是我拍的手。';
       return line
    },
    sample(t){
      const q=t*.826+idx*3.63,passing=kit.api.lake.birds?.rows;
      // Let the gaze settle before the birds pass, and drift back to the
      // skyline as they leave. Weighting the whole family also avoids a
      // sudden change of direction when two swimmers exchange places.
      let focus=0,angle=0,near=0;
      for(const bird of passing||[]){
        const dx=bird.x-u,dz=bird.z-v;
        if(abs(dx)>=22||abs(dz)>=22||bird.wet<=.73)continue;
        const distance=hypot(dx,dz);if(distance>=22)continue;
        const direction=atan2(dx,dz)-yaw;
        const turn=atan2(sin(direction),cos(direction));
        const fade=min(1,(22-distance)/3.859,(bird.wet-.73)*5);
        const see=min(1,max(0,(1.872-abs(turn))*1.822));
        const w=fade*fade*(3-2*fade)*see*bird.size;
        near=max(near,w);angle+=w*turn;focus+=w
      }
      let eye=.246*sin(.243*q);
      if(focus>.0001){
        const goal=.773*Math.tanh(1.327*angle/focus);
        eye+=(goal-eye)*min(1,near)
      }
      const awake=answer(),age=kit.api.harp.age;
      this.following=focus>.0001;
      this.beatTime=awake?age:40;
      this.clapping=this.beatTime<1.334;
      this.lookYaw=this.clapping?.139:eye+.051*cos(q);
      this.lookPitch=.119+.081*sin(q*.41)+.084*min(1,near);
      this.act=cos(q*.52)>.632?'watch':'idle';
      return this
    },
    work(t,k){
       const f=.329+.027*sin(t*.486+idx),w=k*(.146+.044*sin(t*.626+idx));
       if(this.clapping){
          const phase=this.beatTime;
          const lift=max(0,min(1,phase/.307,(1.334-phase)/.362));
          const near=phase<.55?.341:.755;
          const beat=max(0,1-abs(near-phase)/.182);
          const x=w*(1-lift)+k*lift*(.168-.136*beat*beat);
          const z=f+(.037+.053*beat)*lift;
          return [u+cos(yaw)*x+sin(yaw)*z,Y+.808+lift*(.306+.064*beat),v+cos(yaw)*z-sin(yaw)*x,.7]
       }
       return [u+cos(yaw)*w+sin(yaw)*f,Y+.801+.027*sin(.636*t+idx),v+cos(yaw)*f-sin(yaw)*w,.38]
    }
  });
  d.place(x,Y,z,a,()=>{
     const end=s*1.203;
     if(idx%2){
       d.cylinder(end,.714,-.059,.084,.382,idx%3?steel:copper,metal,10);
       d.cylinder(end,.911,-.059,.082,.054,brass,metal,10);
       d.cylinder(end,.793,-.059,.089,.029,lit(sea,.782),light,10)
     }else{
       d.box(end,.572,.062,.324,.076,.335,idx%3?ink:eave,timber);
       d.box(end,.581,.066,.293,.039,.342,ivory,timber);
       d.box(end-.095,.605,.177,.031,.015,.118,copper,metal)
     }
  })
}
export function lakesideSeats(kit,seat){
  const h=new Press(),d=new Press();
  landing(kit,h,d,seat);
  const ordinary=kit.api.benches.filter(b=>!b.shell&&!b.tide);
  // Linked dialogue follows the appropriate shore. Incidental planting
  // can displace an old bench without suppressing a response.
  const assign=(x,z,name)=>{
     if(!ordinary.length)return;
     ordinary.sort((a,b)=>hypot(x-a.x,z-a.z)-hypot(x-b.x,z-b.z));
     resident(kit,ordinary.shift(),neighbours.findIndex(r=>r[0]===name),d)
  };
  assign(-116,-705,'Mori');assign(-156,-850,'Eliot');assign(-212,-662,'Yvette');
  assign(-225,-675,'Kiran');assign(-134,-824,'Yuri');
  for(const [x,z,a,name] of [[-239.42,-720.36,1.512,'Denna'],[-198.753,-861.54,-1.707,'Joni']]){
      seat(kit,h,d,x,z,a);
      const spot=kit.api.benches.at(-1);
      if(name==='Joni')spot.label='坐下听风弦亭';
      resident(kit,spot,neighbours.findIndex(r=>r[0]===name),d)
  }
  for(const {x,z,a,...opt} of fallBenches){
      seat(kit,h,d,x,z,a);
      Object.assign(kit.api.benches.at(-1),opt,{lookout:true,label:'坐看六叠泉'})
  }
  const publicSeats=kit.api.benches.filter(b=>!b.shell);
  kit.api.parkSeats=publicSeats.map(b=>{
    const side=b.guest?-.639*b.guest:0;
    const x=b.x+cos(b.a)*side+sin(b.a)*.041,z=b.z-sin(b.a)*side+cos(b.a)*.041;
    return {x,z,y:Y+1.31,yaw:b.a,a:b.look??(b.a+PI),b:b.pitch??(b.tide?.231:.078),fov:b.fov??(b.tide?65:58),
            ...(b.lookout?{place:'接雨林 · 六叠泉',lookout:true}:{}),
            floor:Y+(b.tide?.05:.011),chair:b.tide?.479:.518,wing:!!b.tide,northWindow:!!b.northWindow,
            label:b.label||'在湖边坐一会儿'}
  });
  kit.api.parkSeat=p=>{
      if(p.z> -645||p.z< -921.8||p.z< -864&&p.z> -914||p.x> -107||p.x< -252)return;
      for(const b of kit.api.parkSeats){
        const x=p.x-b.x,z=p.z-b.z;
        const v=x*sin(b.yaw)+z*cos(b.yaw),u=x*cos(b.yaw)-z*sin(b.yaw);
        if(abs(u)<1.04&&v>.336&&v<2.312&&x*x+z*z<5.58)return b
      }
  };
  kit.add(h,'Starmere · old sounding quay',321);
  kit.add(d,'Starmere · copper levels',144)
}
