// Metres. -Z is north. Stable topography is shared by map, walk mesh,
// station signals, air taxi, wayfinding, census and the procedural buildings.
import {fallGate} from './upper-water-plan.js';
import {airCut} from './bell-plan.js';
import {gardenCut} from './crocus-plan.js';
import {canalHeight} from './canal-plan.js';
import {loftVisit} from './lofting-plan.js';
import {yardStops} from './parallax-plan.js';
import {pressDesk} from './weigh-plan.js';
import {rainEntrance} from './rain-plan.js';
import {scenicStops} from './landmark-sites.js';
import {onRing,cove,inWater,onLakePier,orbitPoint,bays,linkX,upperEnd,summit,skyPier,tideHall} from './waterfront-plan.js';
export const datum=4.6,spine=-148.5;
export const bounds={l:-398.5,r:101.5,n:-922,s:-570};
export const districts=[
 {id:'core',name:'金塔中区',en:'MERIDIAN',letter:'M',color:'#f7bc75',light:0xffbd6b,tint:0x7d4530,
  motif:'黄铜折冠与仪表长廊',cue:'copper',line:'两岸港务、议事厅与十二号线的共用终点。'},
 {id:'rivet',name:'铆湾',en:'RIVET BASIN',letter:'W',color:'#ff8661',light:0xff673d,tint:0x713631,
  motif:'锈红船坞与潮闸',cue:'rivet',line:'泵房灯熄灭以后，夜班工人才从西堤上来。'},
 {id:'bloom',name:'晴棚',en:'SUNFOLD',letter:'E',color:'#88e2bf',light:0x72f4b3,tint:0x186259,
  motif:'叠层玻璃与悬挂苗床',cue:'bloom',line:'蓝筐的封条上写着第一锅汤要用的菜名。'},
 {id:'shift',name:'星见湖公园',en:'STARMERE',letter:'N',color:'#adaaff',light:0x9691ff,tint:0x393876,
  motif:'潮湖、芦苇和东岸换向轨道',cue:'shift',line:'四十七个夜班，报站器每到「北缝」就留下一段空白。'}
];
export function region(x,z){
 if(z> -628)return districts[0];
 return districts[x< -248.5?1:x> -48.5?2:z< -679||x< -111?3:0]
}
// Shared disembarkation mark for landings and quick travel. Leave the
// cabin, the blade sign, and a clear exit in the same field of view.
export const padStep=5.06;
export const taxiSites=[
 {x:-323.5,z:-812,y:datum,a:0,name:'铆湾停机坪',label:'RIVET',tag:'6',turn:'quays',exit:'西堤吊桥',main:'rivet'},
 {x:26.5,z:-812,y:datum,a:0,name:'晴棚停机坪',label:'SUNFOLD',tag:'7',turn:'bloom',exit:'晴棚灯渠',main:'glasshouse'},
 {x:-73.5,z:-856,y:datum,a:0,name:'北缝停机坪',label:'NORTH SEAM',tag:'8',turn:'seam',exit:'北缝总站',main:'seam'}
];
export const pavilion={x:-213.251,z:-862.643};
export const arcDeck={y:16.316,west:-239.684,east:-173.45,front:-615.623,back:-606.543};
export const glassLift={x:-171.55,z:-611.81,exit:-174.955};
export const railwayAxis=-98.5,lineX=railwayAxis-1.82,platformX=railwayAxis+3.66;
export const terminals=[-650,-842],platformTop=9.55,platformHalf=3.43;
export const gateHalf=2.315;
export const gatePoints=[[-148.525,-516.29],[-148.525,-526.3],[-145.32,-536.86],[-145.32,-554.82],[spine,-565.85],[spine,-571.2]];
export function passage(z){
 for(let j=1;j<gatePoints.length;j++){
   const [x,a]=gatePoints[j-1],[u,b]=gatePoints[j];
   if(z>=b)return x+(u-x)*Math.min(1,Math.max(0,(z-a)/(b-a)))
 }
 return spine
}
export const within=(x,z)=>x>bounds.l+.59&&x<bounds.r-.59&&z>bounds.n+.59&&z<bounds.s-.41;
export const inPassage=(x,z)=>z< -515.98&&z>=-571&&Math.abs(x-passage(z))<gateHalf-.446;
export const northLand=(x,z)=>((within(x,z)&&!cove(x,z))||onRing(x,z))&&(!inWater(x,z)||onLakePier(x,z));
export const gates=[
 ['lookout','62 层北窗挑台','NORTH WINDOW',linkX,upperEnd+.258,.018,-.974,'deck','62 层 · 听旧班次的回信'],
 ['crown','塔冠天台','MERIDIAN 80',-168.257,-536.915,3.871,-.284,'crown','在塔尖上方俯瞰旧港和行星'],
 ['astrolabe','天台星仪','AUREOLE 47',summit.clock[0]+1.624,summit.clock[1]+5.748,.278,.156,'crown','读奥洛斯的弧高和方位，跟随另一颗卫星'],
 ['zenview','望湖长桥','LAKE SPUR',skyPier.x,skyPier.tip+.608,.018,-1.071,'crown','80 层 · 在塔尖的玻璃桥俯望星见湖'],
 ['ascend','塔顶升降梯','ZENITH LIFT',summit.entry,summit.z,1.57,.14,'deck','从 62 层北廊直达 80 层天台'],
 ['sunarc','东弧观景廊','EAST ARC',...orbitPoint(bays[1],1.909),-.754,-.706,'deck','朝东看行星和晴棚'],
 ['quayarc','南弧观景廊','SOUTH ARC',...orbitPoint(bays[2],1.91),-2.841,-.369,'deck','从金塔外看旧港港灯'],
 ['rustarc','西弧观景廊','WEST ARC',...orbitPoint(bays[3],1.907),.528,-.759,'deck','西面是铆湾的泵房和船坞'],
 ['narrows','日蚀仪北口','CLOCK PASS',-148.525,-513.61,0,.023,'ground','沿钟下的灯带走到金塔背面'],
 ['returns','金塔南站','MERIDIAN 12',platformX-.278,-647.281,-.193,-.136,'ground','十二号线 · 去北缝总站'],
 ['rivet','铆湾交班闸','RIVET LOCK',-323.5,-698.9,3.14159,.108,'ground','西闸 · 查过闸时刻'],
 ['quays','西堤吊桥','DOCK BRIDGE',-348.5,-790,-.516,.35,'ground','从桥上看潮汐和起重架'],
 ['glasshouse','晴棚装筐台','FIRST CROP',26.5,-698.9,3.14159,.109,'ground','东棚 · 叠看两张收货单'],
 ['bloom','晴棚灯渠','SEED CANAL',51.5,-790,2.484,.313,'ground','沿玻璃苗床看灯渠'],
 ['seam','北缝总站','NORTH SEAM',platformX-.278,-839.281,-.191,-.14,'ground','试排这一班的六个座位'],
 ['tern','借艇南栈桥','TERN 03 · S',-177.272,-679.752,-1.938,-.139,'ground','借一艘小艇，绕过湖心的芦岛'],
 ['reedjetty','借艇北栈桥','TERN 03 · N',-161.957,-826.952,1.071,-.139,'ground','回望金塔，听十二号线从东岸驶过'],
 ['lakeside','星见湖公园','STARMERE PARK',-181.35,-683.432,0,.155,'ground','穿过林荫道，南栈桥东侧可以借艇'],
 ['harp','风弦亭','DRIFTWOOD',pavilion.x,pavilion.z+3.319,0,.055,'ground','北岸公园 · 在八片风弦上弹一段回应'],
 ['rain','接雨林','RAINFALL',-182.638,-892.887,-.12,.359,'ground','北岸树梢的三座集水伞'],
 ['gardenarc','星见湖北岸','THE REEDS',-176.711,-850.336,3.131,.261,'ground','从湖的北岸看金塔的倒影'],
 ['lockcurve','金塔环岛西岸','MERIDIAN ISLE',-274.61,-575.4,-.089,.186,'ground','绕岛看金塔与船坞会合'],
 ['haven','侧岸公寓','BANK HOUSES',-250.43,-861.71,2.031,.146,'ground','沿着公园边的暖窗回到居民区'],
 ['crownway','北缝岔道','NIGHT WEAVE',railwayAxis,-906,3.14,.066,'ground','扳动旧道岔，南望金塔'],
 ['liftgate','金塔北侧直梯','NORTH LIFT',glassLift.exit,glassLift.z,-1.571,.163,'ground','从十二号线步行上金塔 62 层'],
 ['match','桥下棋桌','TURN 12',-95.166,-750.821,Math.PI/2,-.111,'ground','等下一趟列车经过，看看谁在听车轮声'],
 ['weigh','旧过磅厅','WEIGH HOUSE',-204.198,-592.064,0,.071,'ground','铜秤对面是铜月剧场，东门通十二号线'],
 ['raincourt','金塔雨庭','RAIN COURT',...rainEntrance,-3.1094,.152,'ground','穿过塔间小径，听铜莲接雨'],
 ['press','潮落早报','LOW TIDE',pressDesk.x,pressDesk.z,Math.PI,-.024,'ground','过磅厅东门，取一份十二号线夜班特刊'],
 ['gauge','金塔潮位厅','TIDE GAUGE',tideHall.x,tideHall.door,Math.PI,.079,'ground','回拨旧潮表，看一轮开闸与蓄水'],
 ['hearth','北门长街','NORTH ARCADE',-149.673,-583.65,0,.187,'ground','沿金塔背后的灯街前往月台'],
 ['rivettaxi','铆湾停机坪','RIVET AIR',taxiSites[0].x,taxiSites[0].z+padStep,0,.089,'ground','铆湾 · 浮空车'],
 ['bloomtaxi','晴棚停机坪','SUNFOLD AIR',taxiSites[1].x,taxiSites[1].z+padStep,0,.089,'ground','晴棚 · 浮空车'],
 ['seamtaxi','北缝停机坪','SEAM AIR',taxiSites[2].x,taxiSites[2].z+padStep,0,.089,'ground','北缝 · 浮空车'],
 ['arcworks','金塔双环机廊','ARC WORKS',-182.651,-612.775,1.925,.034,'arcWorks','4 层 · 沿检修廊看双环仪的配重和滑轮']
].map(([id,title,label,x,z,a,b,level,story])=>({id,title,label,x,z,a,b,level,story,anchor:9,ward:level!=='ground'?'core':region(x,z).id,fov:id==='lookout'?82:id==='zenview'?74:67,travel:true}));
gates.splice(gates.findIndex(q=>q.id==='lakeside')+1,0,...scenicStops);
export const channels=[
 {x:-348.5,z:-751,w:10.34,d:311,bridges:[-614,-702,-790,-878],tone:0xff915c},
 {x:51.5,z:-746,w:6.26,d:284,bridges:[-614,-658,-702,-746,-790,-834,-878],tone:0x67ffc4}
];
export const bridgeHalf=4.85;
export const stationSurface=(x,z)=>{
 const f=Math.abs(x-platformX);
 if(f>platformHalf+.21)return null;
 const d=Math.min(...terminals.map(t=>Math.abs(z-t)));
 if(d>=32)return null;
 return datum+(platformTop-datum)*Math.min(1,(32-d)/16)
};
// A separate keyed stream for each plot and for each generation pass.
// Adding a vent in one district can never move a street or reseed a neighbour.
export function stamp(seed,index,band=0){
 let k=(seed^Math.imul(index+17,0x9e3779b1)^Math.imul(band+3,0x85ebca77))>>>0;
 k=Math.imul(k^(k>>>16),0x7feb352d);k=Math.imul(k^(k>>>15),0x846ca68b);
 return (k^(k>>>16))>>>0
}
export function stream(key){
 return ()=>{key=(Math.imul(key,1664525)+1013904223)>>>0;return key/4294967296}
}
export const edition=470453;
export function bevel(x,z,w,d,r=1.42,f=.75){
 const a=x-w/2,b=x+w/2,l=z-d/2,k=z+d/2;
 return [[a+r,l],[b-r*f,l],[b,l+r*f],[b,k-r],[b-r,k],[a+r*f,k],[a,k-r*f],[a,l+r]]
}
const preserved=new Map([[2,'isle'],[3,'atrium'],[4,'atrium'],[5,'isle'],[21,'lock'],[28,'garden'],[51,'yard'],[58,'yard'],[66,'yard'],[41,'drydock'],[48,'orchard'],[65,'concourse']]);
for(let j=1;j<=6;j++)for(let i=3;i<=5;i++)if(!preserved.has(j*10+i))preserved.set(j*10+i,'park');
// A recognisable group of stepped homes has moved away from the
// central water catchment. Parcel numbers and doors are permanent.
for(let i of [42,52,62,72,36,46,56])preserved.set(i,'housing');
preserved.set(9,'courtyard');preserved.set(74,'park');preserved.set(73,'park');
export function lots(seed=edition){
 const list=[];
 for(let j=0;j<8;j++)for(let i=0;i<10;i++){
   const id=i+j*10,key=stamp(seed,id),rand=stream(key);
   const ward=region(bounds.l+25+i*50,bounds.s-j*44-22),zone=ward.id;
   const west=zone==='rivet',east=zone==='bloom',north=zone==='shift';
   const border=(k)=>k===6?12.46:k===1?9.23:k===9?7.68:k===3||k===7?6.61:4.63;
   const side=(k)=>k===3||k===4||k===5?6.24:k%2?4.31:4.78;
   let l=bounds.l+50*i+border(i)+rand()*.79,r=bounds.l+50*(i+1)-border(i+1)-rand()*.79;
   let t=bounds.s-44*(j+1)+side(j+1)+rand()*.76,b=bounds.s-44*j-side(j)-rand()*.76;
   // A service side is tight. The public side gets a setback, larger on a market or canal.
   const parcel=stream(stamp(key,7,32));
   const remove=(parcel()<.22?4.506:1.143)+parcel()*1.852;
   const square=(j===3||j===2||i===5)?1.21:1;
   if(parcel()<.5)l+=remove*square;else r-=remove*square;
   if(parcel()<.5)t+=.76+parcel()*1.47;else b-=.76+parcel()*1.47;
   const x=(r+l)/2,z=(t+b)/2,w=r-l,d=b-t;
   const use=preserved.get(id)||'block';
   const form=(id+Math.floor(rand()*5)+j*3)%7;
   let h=west?19+rand()**1.61*56:east?13+rand()**1.49*37:north?27+rand()**1.25*72:36+rand()**1.13*87;
   if(i===5||i===6)h=Math.min(h,j<4?51:45);
   if(j===2||j===3)h=Math.min(h,west?33:east?24:55);
   if(id===13)h=119;
   if(id===16)h=56;
   if(id===73)h=111;
   if(id===76)h=75;
   if(i===2||i===6||i===7)h=Math.min(h,i===2?27+4*j:i===7?32+3*j:38+3*j);
   if(id===70)h=81;
   if(id===71)h=35.5;
   if(id===78)h=65;
   if(id===79)h=35.25;
   h=canalHeight(id,h);
   const cut=(form===1||form===5?3.7:1.45)+2.64*rand();
   const footprint=bevel(x,z,w,d,cut,.48+.48*rand());
   // The west towpath enters a sheltered triangular court at the last bridge.
   if(id===71){ footprint[5][0]=l+airCut;footprint[6][1]=b-airCut }
   if(id===79){ footprint[5][0]=l+gardenCut;footprint[6][1]=b-gardenCut }
   list.push({id,i,j,key,ward,zone,use,form,x,z,w,d,l,r,t,b,h:Math.round(h*4)/4,cut,footprint})
 }
 return list
}

export const lobbies={
  42:['wash','公用洗衣间','白色洗衣机留给第一批下班的人','FOLD'],
  52:['gear','修表铺','旧泵站的表盘还能换芯','OFFCUT'],
  62:['folds','面包书房','晚班的面包放在还书架旁','SALT LEAF'],
  72:['echo','磁带交换室','转动线盘，听邻居录下的两条街','ECHO'],
  36:['sown','种子图书馆','新芽和选种日志一起传阅','CANOPY'],
  46:['skylight','插枝房','窗台上的薄荷泡进水盘，月牙盆等着新种子','GRAFT'],
  56:['kitchen','街坊厨房','掀开锅盖就是整条街的夜宵','DAYBREAK']
};
// The plan, entry mat, listening zone, pin and fast travel use one local frame.
export function homeLayout(parcel){
  const west=parcel.i===2,s=west?1:-1,a=s*Math.PI/2;
  const x=parcel.x-s*.77,z=parcel.z,span=parcel.d,depth=parcel.w-4.263;
  const L=span/2,R=depth/2,front=R-1.389,half=6.083;
  const position=(u,v)=>[x+v*s,z-u*s];
  return {west,a,s,x,z,span,depth,L,R,front,half,position}
}
const doors=new Map(lots().filter(b=>b.use==='housing').map(p=>[p.id,p]));
for(const key of [72,62,52,42,56,46,36]){
   const {west,front,a,position}=homeLayout(doors.get(key));
   const [id,title,story,label]=lobbies[key];
   const [x,z]=position(0,front-1.644);
   gates.push({id,title,story,label:label+' '+key,x,z,a,b:-.079,bank:west?'W':'E',level:'ground',anchor:9,ward:region(x,z).id,fov:72,travel:true})
}

export function roofAddress(b){
 const {PI}=Math;
 const {west,a,s,L,depth,front,position:map}=homeLayout(b);
 const rng=stream(stamp(b.key,418,12)),T=6+~~(rng()*3),H=11+3.334*(T-3);
 const [x,z]=map(-L*.418,-1.511),W=L*.819,D=depth*.717,y=datum+H+.352;
 const position=(u,v)=>[x+s*v,z-s*u];
 const local=(X,Z)=>[s*(z-Z),s*(X-x)];
 const level=west?'dryRoof':'seedRoof',title=west?'西岸晾晒台':'东岸苗圃';
 const stairsU=-.262*W,stairsV=-D*.5+2.758;
 const groundU=-(L+.411)*.661;
 const at=([x,z])=>({x,z});
 const door={...at(map(groundU,front+2.334)),a,b:.019,y:datum+1.8};
 const landing={...at(position(stairsU+.464,stairsV+2.441)),a:a+PI+(west?-.041:.723),b:-.093,y:y+1.8};
 const ramp=west?[-4.174,-2.344]:[.0,-1.731];
 const control={...at(position(...ramp)),u:ramp[0],v:ramp[1]};
 const frame={west,a,s,b,x,z,y,W,D,level,title,groundU,position,local,map,front,stairsU,stairsV,door,landing,control};
 return frame
}
const decknames=[
 [42,'drying','FOLD 42','从洗衣间上楼，借公园的回水来收雨篷'],
 [46,'planter','GRAFT 46','插枝房上面，薄荷和水芹比人早起']
];
for(const [key,id,label,story] of decknames){
   const f=roofAddress(doors.get(key)),{west,level,control,title,position}=f;
   const [x,z]=position(west?-3.188:-.371,west?-3.547:-3.048);
   const [tx,tz]=position(.62,.953);
   const a=Math.atan2(x-tx,z-tz);
   gates.push({id,title,story,label,x,z,a,b:-.114,bank:west?'W':'E',level,anchor:9,ward:region(x,z).id,fov:74,travel:true})
}

// New addresses are appended so existing guide and travel indices remain stable.
export const loftLot=lots().find(v=>v.id===32);
gates.push(...yardStops,loftVisit(loftLot),{
 id:'crocus',title:'番红花房',label:'CROCUS 79',x:51.5,z:-875.85,a:-.7996834,b:.3830675,
 level:'ground',anchor:9,ward:'bloom',fov:73,travel:true,
 story:'北桥的称花橱窗里，三台铜秤各管一片坡顶。'
},{
 id:'bellows',title:'双钟泵房',label:'BELLOWS 71',x:-348.5,z:-875.85,a:-.8863587,b:.33616,
 level:'ground',anchor:9,ward:'rivet',fov:73,travel:true,
 story:'两只钟罩沿着桥头升降，替老船坞存住下一班的风。'
},fallGate)
