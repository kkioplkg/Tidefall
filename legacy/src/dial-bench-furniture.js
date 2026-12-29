import {lit,metal,light,timber,either,tau} from './north-engine.js'
import {graphite,navy,oil,turquoise,brass,pewter,silver,copper,chalk,walnut,mint,red,matte,optic} from './dial-bench-machine.js'

const {cos,sin,PI}=Math
const dark=0x101b29,bottle=0x477c75,leather=0x7c4036,cream=0xdfbc83
function slab(h,x,y,z,w,d,height,cut,c,top=c,kind=metal){
  const a=w*.5,b=d*.5,r=cut
  const loop=[[-a+r,b],[a-r,b],[a,b-r],[a,-b+r],[a-r,-b],[-a+r,-b],[-a,-b+r],[-a,b-r]]
  h.podium(loop.map(([u,v])=>[x+u,z+v]),y,height,c,top,kind,dark)
}
function worktop(h,f){
  slab(h,0,.899,-.103,3.684,.763,.072,.075,walnut,leather,timber)
  slab(h,0,.965,-.103,3.674,.759,.013,.074,brass,walnut,timber)
  slab(h,0,.978,.007,1.513,.432,.005,.017,graphite,oil,matte)
  h.box(0,.87,-.089,3.548,.063,.682,oil)
  h.box(0,.874,-.435,3.526,.014,.017,brass)
  // Ruler inset in the front lip. The thin backstop keeps loose screws on the mat.
  h.box(0,.98,-.417,1.552,.007,.051,pewter)
  f.box(0,.993,.21,1.494,.019,.017,copper)
  for(let j=-35;j<=35;j++)f.box(j*.021,.984,-.411,j%5?.002:.004,.002,j%5?.014:.026,graphite)
  for(const s of either){
    const x=1.306*s
    h.box(x,.48,-.067,.901,.742,.632,navy)
    h.box(x,.49,-.399,.819,.712,.047,dark)
    h.box(x,.124,-.068,.908,.063,.659,pewter)
    h.box(x,.063,-.068,.749,.115,.571,graphite)
    h.box(x,.091,-.356,.538,.015,.017,copper)
    for(const u of either){
      h.box(x+.412*u,.513,-.407,.037,.693,.067,oil)
      f.box(x+.412*u,.513,-.443,.013,.666,.006,copper)
      for(const y of [.197,.83])f.disk(x+.412*u,y,-.45,.0091,.008,brass,metal,6)
      h.box(x+.409*u,.567,.231,.041,.552,.062,pewter)
    }
    let y=.173
    for(let i=0;i<4;i++){
      const size=[.224,.158,.151,.128][i],mid=y+size*.5
      h.box(x,mid,-.427,.758,size-.011,.047,i===1?oil:turquoise)
      f.box(x,mid,-.454,.712,size-.043,.014,oil)
      f.box(x,mid,-.467,.195,.035,.011,graphite)
      f.box(x,mid+.013,-.494,.221,.026,.019,brass)
      for(const k of either)f.box(x+k*.099,mid+.012,-.479,.024,.022,.033,copper)
      f.box(x+s*.249,mid,-.464,.101,.041,.008,copper)
      f.box(x+s*.249,mid,-.47,.083,.028,.005,chalk,matte)
      f.box(x+s*.249,mid,-.473,i===3?.037:.053,.006,.002,i===3?red:navy)
      y+=size
    }
    h.box(s*.785,.647,-.09,.084,.393,.534,oil)
    h.segment([.744*s,.543],[.48*s,.838],-.311,.049,.042,copper)
    h.disk(s*.743,.563,-.34,.018,.018,brass,metal,8)
    f.box(s*1.696,.94,-.481,.104,.063,.013,copper)
  }
  // Recessed transformer under the working bed. Perforated grille, rotary
  // cut-off, glass fuses and a braided lead instead of a luminous label.
  h.box(0,.715,-.108,1.426,.245,.553,graphite)
  h.box(0,.72,-.392,1.339,.207,.023,oil)
  h.box(.017,.72,-.407,.664,.158,.019,dark)
  for(let j=-10;j<=10;j++)f.box(.017+.03*j,.72,-.423,.011,.139,.021,pewter)
  h.disk(-.484,.72,-.423,.071,.037,graphite)
  h.disk(-.484,.72,-.453,.052,.036,copper)
  f.radial(-.484,.72,-.473,1.306,-.047,.043,.016,.013,chalk)
  for(let j=0;j<3;j++){
    const x=.424+.079*j
    h.disk(x,.72,-.425,.03,.036,pewter,metal,12)
    h.disk(x,.72,-.447,.022,.024,j?lit(mint,.706):lit(0xffb768,1.58),j===1?22:light,12)
    f.box(x,.66,-.409,.041,.006,.009,brass)
  }
  for(const x of [-.604,-.356,.351,.649])for(const y of [.63,.807])f.disk(x,y,-.418,.009,.018,brass,metal,6)
  h.box(0,.563,-.343,1.495,.029,.069,pewter)
  h.lamp(0,.563,-.379,1.052,.009,.008,0xffae57,.847)
  h.cylinder(0,.187,-.173,.024,1.733,brass,metal,10,'x')
  f.pipe([[-.85,.529,-.172],[-.681,.248,-.221],[-.431,.354,-.244],[-.251,.593,-.242]],.017,dark,metal,14)
}
function lamp(h,f){
  const a=[.99,1.057,.136],b=[1.291,1.687,.102],c=[.765,2.093,-.07]
  h.cylinder(.99,.991,.136,.09,.026,oil)
  h.cylinder(.99,1.027,.136,.041,.054,brass)
  for(const [u,v] of [[a,b],[b,c]]){
    for(const s of either)h.beam([u[0]+s*.036,u[1],u[2]],[v[0]+s*.036,v[1],v[2]],.023,.034,oil)
    h.beam(u,v,.012,.021,brass)
  }
  for(const [x,y,z] of [a,b,c]){
    h.disk(x,y,z,.053,.076,graphite,metal,16)
    h.disk(x,y,z-.042,.039,.024,copper,metal,16)
    f.disk(x,y,z-.066,.018,.023,silver,metal,6)
    f.ring(x,y,z-.057,.032,.0037,brass,metal,14,4)
  }
  h.trim(c,[.57,2.129,-.07],.034,brass)
  h.cylinder(.57,2.133,-.07,.045,.089,graphite)
  h.cylinder(.57,2.177,-.07,.039,.019,copper)
  h.turn(.57,1.933,-.07,[[.176,.002],[.181,.039],[.146,.097],[.081,.149],[.058,.181],[.042,.184]],oil,metal,20,'y')
  h.turn(.57,1.933,-.07,[[.175,.001],[.142,.094],[.058,.143]],lit(0xffc48c,1.07),light,20,'y')
  h.cylinder(.57,1.941,-.07,.153,.016,lit(0xffdead,3.15),light,20)
  h.ring(.57,1.94,-.07,.179,.009,brass,metal,24,5,'y')
  f.ring(.57,2.088,-.07,.078,.0048,brass,metal,16,5,'y')
  f.pipe([[.57,2.182,-.07],[.592,2.24,-.052],[.78,2.187,-.025],[1.296,1.719,.164],[1.363,1.411,.188],[1.04,.995,.205]],.008,dark,metal,17)
}

function rack(h,f){
  // A free-standing open rack. The cyan work strip is the second local
  // light, centered on (-219.87,18.516,-608.07). No wall behind the stock.
  const x=-1.32,z=1.728
  for(let col=0;col<3;col++)for(const s of either){
    const u=x+(col-1)*1.133,v=z+s*.271
    h.box(u,1.135,v,.052,2.251,.065,navy)
    h.box(u,.059,v,.106,.103,.124,pewter)
    f.box(u,1.13,v-.037,.018,2.163,.012,copper)
    for(const y of [.207,.877,1.584,2.236])f.disk(u,y,v-.049,.012,.014,brass,metal,6)
  }
  for(const y of [.204,.879,1.582,2.237]){
    h.box(x,y,z,2.395,.055,.604,oil)
    h.box(x,y,z-.31,2.386,.024,.021,brass)
  }
  for(let j=0;j<2;j++)for(const s of either){
    const u=x+(j-.5)*1.133
    h.trim([u-s*.534,.232,z+.273],[u+s*.534,2.192,z+.273],.021,pewter)
  }
  h.box(x,2.222,z-.252,2.23,.024,.116,navy)
  h.lamp(x,2.20,1.48,2.093,.025,.107,0x91efff,1.11)
  for(const s of either)h.box(x+s*.544,2.195,1.477,.043,.036,.132,copper)
  for(let j=0;j<4;j++){
    const a=x+(j-1.5)*.575
    h.box(a,.445,z,.463,.422,.501,j===0?leather:oil)
    h.box(a,.659,z,.483,.042,.523,pewter)
    for(const s of either)f.box(a+s*.136,.439,z-.258,.025,.409,.019,brass)
    f.box(a,.538,z-.263,.137,.037,.024,graphite)
  }
  for(const [a,y,r] of [[-1.891,1.196,.263],[-1.629,1.853,.191],[-2.169,1.865,.203]]){
    h.box(a,y-r-.024,z,.462,.058,.318,graphite)
    for(const s of either)h.box(a+s*r*.742,y-r*.809,z,.064,.122,.214,brass)
    h.disk(a,y,z,r,.101,navy)
    h.ring(a,y,z-.052,r-.01,.015,brass,metal,24,5)
    optic(f,a,y,z-.055,r*.884,false)
  }
  for(let j=0;j<5;j++){
    const u=-1.089+.173*j,d=.291+.146*cos(1.731*j)
    h.box(u,.91+d*.5,z,.158,d,.304,[turquoise,walnut,pewter,oil,bottle][j])
    f.box(u,.942+d*.289,z-.161,.119,.043,.018,cream)
    h.box(u,1.651,z-.02,.161,.073,.426,copper)
    h.cylinder(u,1.806,z,.066,.29,navy,metal,10)
    f.cylinder(u,1.949,z,.068,.018,brass,metal,10)
  }
}

function tray(h,f){
  // A leather-lined bin, separated washers, three indexed replacement
  // seals and a depth caliper left open on the cutting board.
  const x=-1.24,z=.052
  h.box(x,.997,z,.714,.036,.356,oil)
  f.box(x,1.017,z,.687,.013,.318,leather,matte)
  for(const s of either){
    h.box(x+s*.342,1.041,z,.021,.086,.354,brass)
    h.box(x,1.037,z+s*.163,.691,.078,.022,copper)
    f.box(x+s*.117,1.04,z,.011,.057,.32,pewter)
  }
  for(let j=-1;j<=1;j++){
    const u=x+j*.224
    for(let i=0;i<3-j;i++)f.ring(u,1.03+i*.016,z+.026,.089,.0079,j===1?pewter:brass,metal,20,5,'y')
    for(let i=-1;i<=1;i++){
      f.cylinder(u+i*.049,1.034,z-.105,.016,.018,j?pewter:brass,metal,6)
      f.cylinder(u+i*.049,1.047,z-.105,.007,.013,dark,metal,8)
    }
  }
  f.place(-1.097,.984,-.238,.191,()=>{
    f.box(0,.001,0,.401,.011,.033,pewter)
    for(let j=0;j<19;j++)f.box(.172-.018*j,.007,0,.003,.002,j%4?.014:.024,dark)
    for(const u of [-.163,-.078]){
      f.box(u,.004,-.024,.041,.023,.106,silver)
      f.box(u+Math.sign(-.128-u)*.019,.003,-.071,.025,.021,.021,pewter)
      f.cylinder(u,.022,0,.014,.013,brass,metal,8)
    }
  })
  // Soft tea tin and a ceramic cup with its last centimetre of amber tea.
  h.cylinder(-1.706,1.112,.079,.063,.264,turquoise)
  f.cylinder(-1.706,1.241,.079,.066,.043,copper)
  f.cylinder(-1.706,1.11,.079,.064,.069,chalk,matte)
  const u=-1.674,v=-.214
  h.turn(u,.978,v,[[.037,0],[.048,.011],[.049,.098],[.044,.099],[.043,.017]],chalk,matte,16,'y')
  f.cylinder(u,1.049,v,.044,.009,0x723018,8,16)
  f.ring(u,1.076,v,.047,.0035,turquoise,metal,16,4,'y')
  f.arc(u+.051,1.031,v,.029,.0062,-1.72,1.72,chalk,matte,11)
}
function tools(h,f){
  h.box(.729,.981,-.123,.438,.005,.307,leather,matte)
  // A screwdriver set, ferrules and fluted shafts, resting in a felt roll.
  for(let j=0;j<4;j++){
    const z=-.221+j*.061
    f.cylinder(.804,.998,z,.016,.143,j===2?red:bottle,metal,9,'x')
    f.cylinder(.734,.998,z,.0167,.021,brass,metal,9,'x')
    f.cylinder(.657,.998,z,.0048,.138,pewter,metal,8,'x')
    f.box(.578,.998,z,.024,.006,.009,silver)
    f.box(.61,.989,z,.013,.011,.028,copper)
  }
  // Spare shade on two felt v-blocks. A small engraved diamond is punched
  // alongside the side handle on the carrying case.
  h.box(1.417,1.004,.055,.592,.048,.308,navy)
  h.disk(1.417,1.248,.062,.207,.089,oil)
  for(const s of either){
    h.segment([1.417+s*.146,1.024],[1.417+s*.094,1.112],-.004,.053,.154,copper)
    h.band(1.417,1.248,.062+s*.043,.193,.216,.013,brass,metal,28)
  }
  optic(f,1.417,1.248,.012,.185,false)
  f.place(1.422,.978,-.251,-.074,()=>{
    f.box(0,.014,0,.464,.025,.148,cream,matte)
    f.box(0,.028,0,.465,.007,.15,leather,matte)
    for(let j=0;j<8;j++)f.box(-.187+.022*j,.033,0,.008,.007,.157,brass)
    f.cylinder(.112,.045,.019,.012,.212,bottle,metal,8,'x')
    f.cylinder(.034,.045,.019,.013,.011,brass,metal,8,'x')
  })
}

function trolley(h,f){
  // Removable power cart. A cable reel sits on an axle over the rear wheels.
  const x=2.222,z=.574
  h.box(x,.213,z,.713,.069,.884,graphite)
  for(const s of either)for(const j of either){
    const u=x+s*.308,v=z+j*.331
    h.cylinder(u,.099,v,.099,.072,dark,metal,12,'x')
    f.cylinder(u,.099,v,.057,.082,brass,metal,12,'x')
  }
  h.box(x,.421,z,.682,.374,.813,oil)
  h.box(x,.617,z,.697,.032,.849,pewter)
  h.box(x,.426,z-.417,.603,.29,.028,navy)
  h.lamp(x-.12,.483,z-.435,.179,.024,.01,mint,.689)
  for(let j=0;j<7;j++)f.box(x-.238,.283+.018*j,z-.439,.107,.007,.017,dark)
  for(let j=0;j<2;j++){
    h.disk(x+.082+.123*j,.421,z-.447,.044,.036,copper,metal,12)
    f.disk(x+.082+.123*j,.421,z-.469,.029,.021,dark,metal,10)
  }
  for(const s of either){
    h.box(x+s*.279,.906,z+.348,.034,.61,.036,pewter)
    h.segment([x+s*.172,.634],[x,.906],z+s*.226,.039,.043,oil)
    h.disk(x,.919,z+s*.172,.264,.026,turquoise,metal,24)
    f.ring(x,.919,z+s*.189,.243,.0125,brass,metal,24,4)
  }
  h.cylinder(x,1.203,z+.348,.026,.588,leather,matte,10,'x')
  h.disk(x,.919,z,.203,.312,dark,metal,20)
  h.disk(x,.919,z,.047,.539,copper,metal,16)
  for(let j=0;j<9;j++)f.ring(x,.919,z-.139+j*.034,.202,.016,walnut,matte,18,4)
  f.pipe([[x+.191,.92,z-.112],[x+.279,.671,z-.233],[x+.309,.457,z-.43],[x+.169,.342,z-.494],[x+.082,.421,z-.486]],.012,walnut,matte,17)
}

export function furniture(h,f){
  worktop(h,f);lamp(h,f);rack(h,f);tray(h,f);tools(h,f);trolley(h,f)
  slab(h,0,.001,.388,3.63,1.42,.007,.108,dark,navy,matte)
}
