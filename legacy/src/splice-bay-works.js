import {lit,metal,light,either,tau} from './north-engine.js'
import {deck,level,front,coal,iron,gun,teal,brass,amber,rust,wine,copper,copperHi,tin,steel,ivory,leather,lime,wire,paint,hide,tape,hood,bolt,plate,hawser} from './splice-bay-stock.js'

const {PI,sin,cos}=Math
function base(h,d){
  // A folded and riveted brake table with a split service hatch. Stay
  // entirely behind the visitor rail. The bed is above its handrail.
  plate(h,0,1.083,-.037,3.979,1.405,.085,.107,gun)
  plate(h,0,1.168,-.037,3.968,1.403,.028,.11,brass,iron)
  h.box(0,1.106,-.743,3.641,.018,.012,amber)
  h.box(0,.989,.031,3.727,.163,1.012,teal,paint)
  h.box(0,.378,.03,3.632,.603,.764,coal)
  for(const s of either){
    h.box(.833*s,.631,-.382,1.572,.68,.096,iron,paint)
    h.box(.833*s,.68,-.433,1.491,.536,.027,gun,paint)
    h.box(.833*s,.786,-.453,1.109,.16,.029,coal)
    for(let j=0;j<14;j++)d.box(.833*s-.487+j*.075,.786,-.477,.026,.124,.023,tin)
    for(const j of either){
      const x=1.761*s,z=.482*j
      h.box(x,.581,z,.147,1.025,.167,teal,paint)
      h.box(x,.075,z,.215,.15,.228,gun)
      h.box(x,.952,z,.203,.067,.217,amber)
      d.box(x,.555,z-.091,.061,.708,.022,iron)
    }
    h.trim([s*1.754,.18,.432],[s*.949,.98,.432],.071,gun)
    d.box(s*1.789,1.127,-.748,.112,.084,.013,copper)
    for(const k of either)bolt(d,s*1.789+.033*k,1.126,-.76,.012)
  }
}
function gantry(h,d){
  // Carried by the rear uprights. Cool inspection side, warm diffuser
  // directly over the dies. The back stays open to the glazed facade.
  for(const s of either){
    const x=1.608*s
    h.box(x,1.984,.546,.089,1.583,.111,iron)
    h.box(x,1.249,.546,.151,.113,.171,gun)
    h.trim([x,2.231,.548],[x,2.776,-.046],.055,copper)
    h.box(x,2.758,.066,.109,.088,1.036,gun)
    h.box(x,2.759,-.224,.128,.099,.097,brass)
    d.box(x,1.994,.479,.023,1.472,.027,amber)
    for(const y of [1.311,2.223,2.711])bolt(d,x,y,.45,.019)
  }
  h.box(0,2.751,.536,3.292,.096,.095,iron)
  h.box(0,2.785,-.352,3.429,.116,.216,teal,paint)
  h.box(0,2.824,-.463,3.333,.017,.017,brass)
  h.box(0,2.726,-.347,3.163,.037,.157,coal)
  h.lamp(0,2.707,-.347,2.995,.024,.127,0xffdc9f,2.514)
  for(let j=-2;j<=2;j++)d.box(j*.592,2.694,-.347,.021,.02,.154,brass)
  for(const s of either){
    h.box(s*1.547,2.718,-.345,.117,.066,.153,copper)
    h.disk(s*1.604,2.778,-.469,.033,.017,amber,metal,8)
    d.disk(s*1.604,2.778,-.481,.014,.012,steel,metal,6)
  }
  d.pipe([[1.62,2.782,-.37],[1.746,2.86,-.35],[1.749,2.841,.228],[1.689,2.269,.498],[1.689,1.349,.504],[1.759,1.196,.494]],.015,coal,metal,16,5)
}

function drum(h,d,f,side,x,y,R){
  const z=.288,r=R-.098,isCopper=side<0,col=isCopper?copper:tin,lip=isCopper?copperHi:steel
  // A stout rear A-frame takes the axle. A cowl covers the upper turn
  // without sealing the outer tangency where the loose stock is led off.
  h.box(x,1.222,.366,1.624*R,.052,.474,gun)
  for(const s of either){
    h.segment([x+s*R*.673,1.236],[x,y],.423,.091,.136,teal,paint,.124)
    d.segment([x+s*R*.582,1.248],[x,y-.047],.346,.027,.023,copper)
    d.cylinder(x+s*R*.681,1.26,.229,.031,.032,brass,metal,6)
  }
  h.disk(x,y,.381,R-.028,.071,iron,metal,28)
  h.disk(x,y,.249,r+.014,.207,col,wire,28)
  h.band(x,y,.127,r-.039,r+.028,.042,lip,wire,28)
  h.disk(x,y,.102,r-.027,.056,isCopper?rust:gun,wire,28)
  // The individual wraps are only drawn near the rail.
  for(let j=0;j<5;j++){
    const b=r*(.458+.119*j)
    f.ring(x,y,.074,b,.0245,j%2?col:lip,wire,32,4)
  }
  h.band(x,y,.038,R-.104,R-.039,.056,iron,metal,28)
  d.band(x,y,.008,R-.073,R-.052,.017,brass,metal,28)
  h.disk(x,y,.008,.147,.096,gun,metal,16)
  h.disk(x,y,-.037,.111,.058,col,metal,12)
  h.disk(x,y,-.079,.074,.051,brass,metal,8)
  d.disk(x,y,-.109,.044,.023,iron,metal,10)
  d.disk(x,y,-.128,.027,.025,tin,metal,6)
  // Split safety cage with a fixed latch. Both drums stay parked.
  for(let j=0;j<6;j++){
    const a=tau*(j/6+.012*side)
    h.radial(x,y,.012,a,.135,R-.064,.059,.036,gun,metal,.032)
    d.radial(x,y,-.01,a,.15,R-.121,.012,.009,brass)
    const u=x+(R-.06)*cos(a),v=y+(R-.06)*sin(a)
    bolt(d,u,v,-.006,.016,steel)
  }
  hood(h,x,y,z-.081,R-.027,R+.051,.476,.075,PI-.075,teal,19)
  hood(d,x,y,-.031,R-.051,R+.053,.044,.067,PI-.067,iron,19)
  hood(d,x,y,-.059,R+.025,R+.046,.017,.064,PI-.064,brass,19)
  for(let i=0;i<9;i++){
    const a=(.154+i*(PI-.308)/8),u=x+(R-.001)*cos(a),v=y+(R-.001)*sin(a)
    if(i===4)d.radial(x,y,-.059,a,R-.044,R+.047,.091,.021,amber)
    bolt(d,u,v,-.073,.0145,i===4?steel:copper)
  }
  // The free end turns forward between the cowl lip and the table.
  const route=[
    [x+side*(r-.009),y,.161],[x+side*(r+.028),y-.149,.136],
    [x+side*(R+.072),1.658,.008],[side*1.579,1.569,-.238],
    [side*1.417,level,-.372],[side*1.269,level,front],
    [side*.642,level,front],[side*.271,level,front]
  ]
  h.pipe(route,.0275,isCopper?rust:gun,wire,28,7)
  hawser(f,route,.043,69,side*7.23,isCopper?[copperHi,copper,brass,copper]:[steel,tin,0xcbd1bc,0x618698])
}

function bench(h,d,f){
  // Ceramic fairleads and the two halves of a closed swage die. The
  // strand is continuous all the way into the copper compression sleeve.
  const y=level,z=front
  plate(h,0,deck,z,.993,.431,.061,.042,teal,gun)
  h.box(0,1.286,z,.823,.078,.339,iron)
  h.box(0,1.312,z-.171,.814,.026,.015,copper)
  for(const s of either){
    const x=s*1.159,j=s*.321
    h.box(x,1.228,z,.235,.061,.234,gun)
    h.box(x,1.351,z,.077,.218,.124,teal)
    h.turn(x,y,z,[[.05,-.073],[.089,-.073],[.102,-.057],[.102,.057],[.089,.073],[.05,.073],[.05,-.073]],brass,metal,14,'x')
    h.turn(x,y,z,[[.098,-.02],[.105,-.02],[.105,.02],[.098,.02]],iron,metal,14,'x')
    for(const k of either){
      d.turn(x+k*.078,y,z,[[.047,-.011],[.071,-.011],[.071,.011],[.047,.011],[.047,-.011]],ivory,metal,12,'x')
      d.cylinder(x+k*.079,1.27,z-.078,.015,.024,brass,metal,6)
    }
    h.box(j,1.408,z,.173,.196,.267,teal,paint)
    h.box(j,y+.069,z,.176,.13,.268,gun)
    h.box(j,y-.004,z-.132,.178,.01,.015,coal)
    h.box(j,y+.131,z,.157,.028,.231,brass)
    for(const k of either){
      d.box(j+k*.058,1.435,z-.14,.018,.188,.019,tin)
      bolt(d,j+k*.057,y+.081,z-.146,.018,brass)
      d.cylinder(j,y+.161,z+k*.078,.024,.044,milkCeramic,metal,6)
      d.cylinder(s*.431,1.27,z+k*.159,.025,.03,tin,metal,6)
    }
    d.cylinder(s*.203,y,z,.076,.033,brass,metal,12,'x')
    d.cylinder(s*.148,y,z,.081,.018,iron,metal,12,'x')
  }
  h.turn(0,y,z,[[.046,-.264],[.073,-.238],[.073,-.142],[.091,-.121],[.091,.121],[.073,.142],[.073,.238],[.046,.264]],copperHi,wire,16,'x')
  d.cylinder(0,y,z,.096,.104,steel,metal,12,'x')
  for(let j=-1;j<=1;j++)f.cylinder(j*.034,y,z,.098,.009,iron,metal,12,'x')
  // Folded handle is latched across the centre. A fabric witness tag
  // hangs on the front ear rather than being attached to a live switch.
  h.segment([-.321,y+.076],[.228,y+.479],z-.183,.054,.053,gun,metal,.047)
  h.segment([.148,y+.421],[.412,y+.615],z-.183,.082,.073,wine,hide,.082)
  h.disk(-.321,y+.076,z-.167,.064,.096,amber,metal,14)
  bolt(d,-.321,y+.076,z-.219,.031,tin)
  d.segment([.371,y+.582],[.395,y+.601],z-.183,.086,.079,brass,metal,.086)
  h.box(.106,y+.267,z,.059,.409,.073,iron)
  h.box(.106,y+.391,z-.111,.054,.063,.243,copper)
  h.disk(.106,y+.391,z-.226,.041,.05,brass,metal,12)
  d.disk(.106,y+.391,z-.254,.018,.029,tin,metal,10)
  // A guarded release dog is at the other end of the handle.
  h.box(.323,y+.204,z,.093,.134,.104,iron)
  h.disk(.323,y+.271,z-.023,.053,.135,rust,metal,12)
  bolt(d,.323,y+.271,z-.103,.031,brass)
  d.box(.323,y+.269,z-.133,.017,.065,.071,tin)
  d.ring(.323,y+.231,z-.163,.031,.006,brass,metal,14,5)
}
const milkCeramic=0xc1c2ab

export function works(h,d,f){
  base(h,d);gantry(h,d)
  drum(h,d,f,-1,-.956,1.963,.493)
  drum(h,d,f,1,.913,1.947,.411)
  bench(h,d,f)
}
