import {Press,lit,metal,light,timber,either,tau} from './north-engine.js'
import {axis,rim,roller,knob,crankDepth} from './dial-bench-motion.js'

export const graphite=0x162631,navy=0x24394b,oil=0x23515a,turquoise=0x368383,
  brass=0xe7a354,pewter=0x748794,silver=0xc2d4ce,copper=0xb3653d,
  chalk=0xffe6b3,walnut=0x91412a,mint=0x87eced,red=0xda5137
export const lens=21,filament=22,matte=5
const {sin,cos,PI}=Math

// Concentric, stepped prisms. The machined land between every pair of
// facets is real geometry so the travelling glint follows the sight line.
export function optic(h,x,y,z,r,detailed=true){
  const prism=[[.001,-.422],[.127,-.414],[.194,-.37]]
  for(let i=0;i<6;i++){
    const a=.194+i*.13,b=.039*i
    prism.push([a+.005,b-.411],[a+.126,b-.324])
  }
  prism.push([.995,-.049],[.995,.012],[.001,.012])
  h.turn(x,y,z,prism.map(([a,b])=>[a*r,b*r]),0x52bfd0,detailed?lens:8,detailed?48:24)
  h.disk(x,y,z-.024*r,.17*r,.809*r,detailed?0xffdaad:0x4e9cb4,detailed?filament:8,18)
  h.band(x,y,z-.046*r,.976*r,1.028*r,.119*r,brass,metal,detailed?48:24)
}
export function mount(h,f){
  // Dovetail base fixed to a slate bed. Opposed jack screws and copper
  // coolant line are below the lens face, out of the moving carriage.
  h.box(.052,1.007,.033,.753,.048,.318,graphite)
  h.box(.052,1.027,.033,.723,.025,.308,pewter)
  h.box(.052,1.042,.037,.637,.012,.234,oil)
  h.box(.054,1.132,.153,.213,.19,.067,navy)
  h.disk(0,axis,.142,.074,.093,turquoise)
  h.disk(.285,axis,.038,.051,.088,oil)
  h.segment([.159,1.049],[.237,1.222],.06,.068,.065,navy)
  for(const s of either){
    h.segment([.041+s*.181,1.048],[.034+s*.052,1.245],.154,.056,.055,oil,metal,.039)
    f.disk(.026+s*.046,axis,.188,.013,.011,brass,metal,8)
    h.box(.052+s*.306,1.033,.033,.077,.014,.283,brass)
    for(const a of either)f.cylinder(.052+s*.307,1.049,.033+a*.117,.014,.017,pewter,metal,6)
  }
  // Back cover for the two-to-one radial pinion. The moving copper dogs
  // are on the front indexing flange, clear of the burnishing wheel.
  h.disk(0,axis,.069,.191,.031,graphite,metal,32)
  h.disk(.285,axis,.069,.095,.031,graphite,metal,24)
  h.disk(.285,axis,.009,.078,.051,oil,metal,24)
  f.band(.285,axis,-.021,.064,.077,.013,pewter,metal,24)
  f.disk(.285,axis,-.024,.053,.011,graphite,metal,24)
  for(let j=0;j<14;j++)f.radial(.285,axis,-.032,j*tau/14,.035,.049,.0045,.006,j?brass:red)
  h.disk(0,axis,.092,.079,.029,pewter)
  h.disk(0,axis,.114,.042,.028,copper)
  f.pipe([[-.143,1.077,.115],[-.204,1.069,.13],[-.301,1.083,.131],[-.353,1.051,.101],[-.452,1.007,.088]],.007,copper)
  f.box(.231,1.007,-.13,.207,.017,.007,graphite)
  for(let j=0;j<8;j++)f.box(.147+.024*j,1.007,-.134,.012,.005,.002,j>5?mint:brass,filament)

  // A bourdon gauge on the operator's right. Its needle reads the actual
  // shoe pressure. Port is behind the dial, under the two pipe unions.
  const x=-.594,y=1.229,z=-.095
  h.cylinder(x,1.046,z,.038,.124,oil)
  h.disk(x,y,z,.132,.075,graphite,metal,32)
  h.disk(x,y,z-.041,.121,.016,chalk,matte,32)
  f.ring(x,y,z-.049,.12,.0092,brass,metal,32)
  f.arc(x,y,z-.051,.094,.004,.237,.826,red,metal,6)
  f.arc(x,y,z-.051,.094,.004,.894,1.901,turquoise,metal,7)
  for(let i=0;i<25;i++)f.radial(x,y,z-.056,PI*1.15-i*PI*1.30/24,i%4?.088:.073,.099,i%4?.0024:.006,.002,navy)
  f.disk(x,y,z-.071,.012,.021,brass,metal,12)
  f.box(x,y-.046,z-.051,.056,.008,.002,navy)
  f.pipe([[x,1.071,z],[-.534,1.056,-.073],[-.47,1.047,-.061],[-.377,1.03,-.094],[-.327,1.013,-.098]],.0064,copper)
  for(const u of [-.056,.056])f.disk(x+u,y-.069,z-.054,.0051,.004,brass,metal,6)
}

function spindle(){
  const h=new Press()
  h.turn(0,0,0,[[.144,-.029],[.164,-.035],[.179,-.035],[.18,.037],[.144,.034],[.144,-.029]],oil,metal,40)
  h.turn(0,0,0,[[.178,-.03],[.191,-.028],[rim,-.022],[rim,.023],[.19,.028],[.178,.028]],copper,metal,64)
  h.band(0,0,0,.187,rim,.017,brass,metal,64)
  optic(h,0,0,-.043,.157)
  h.ring(0,0,-.046,.17,.0048,brass,metal,48)
  for(let j=0;j<8;j++){
    const a=j*tau/8,x=.17*cos(a),y=.17*sin(a)
    h.radial(0,0,-.041,a,.151,.189,.022,.019,j?pewter:red,metal,.034)
    h.disk(x,y,-.056,.009,.013,j?brass:chalk,metal,8)
    h.radial(0,0,-.063,a,.163,.177,.0028,.002,graphite)
  }
  return h
}
function handle(h,x,y,depth=.101){
  // Underslung, no steel through the fingers when the crank points down.
  h.box(x,y-.071,(depth-.085)*.5,.022,.022,depth+.103,brass)
  h.cylinder(x,y-.055,depth,.012,.05,brass)
  h.cylinder(x,y-.042,depth,.019,.018,copper)
  h.sphere(x,y,depth,knob,walnut,timber,20)
}
function carriage(){
  const h=new Press()
  // Forked yoke around the roller. One arm runs to a bearing behind the lens.
  h.disk(0,0,0,.011,.199,pewter,metal,12)
  h.segment([-.119,-.161],[0,0],-.077,.032,.025,turquoise,metal,.038)
  h.segment([-.119,-.161],[0,0],-.092,.014,.005,brass,metal,.022)
  h.disk(0,0,-.078,.028,.024,navy,metal,18)
  h.disk(0,0,-.099,.016,.022,brass,metal,8)
  h.segment([0,0],[.238,0],.094,.024,.016,pewter,metal,.022)
  h.box(.136,0,.096,.119,.033,.019,brass)
  h.disk(0,0,.094,.018,.018,navy,metal,12)
  handle(h,-.119,-.09)
  return h
}
function wheel(){
  const h=new Press()
  h.disk(0,0,0,roller,.073,pewter,metal,32)
  for(const s of either)h.band(0,0,s*.033,.018,.0345,.013,brass,metal,24)
  for(let j=0;j<4;j++)h.radial(0,0,-.041,j*PI*.5,.013,.03,.006,.003,j?navy:chalk)
  return h
}
function crank(){
  const h=new Press()
  h.disk(0,0,-.057,.028,.05,brass,metal,16)
  h.segment([0,0],[.101,-.071],-.077,.033,.024,oil,metal,.029)
  h.segment([0,0],[.101,-.071],-.091,.014,.004,brass)
  h.disk(0,0,-.099,.013,.02,pewter,metal,6)
  h.disk(.101,-.071,-.078,.019,.03,copper,metal,12)
  handle(h,.101,0,crankDepth)
  return h
}
export function machine(add){
  const spinner=add(spindle(),'pressed glass',40)
  const yoke=add(carriage(),'fork',33),burnish=add(wheel(),'roller',33)
  const index=add(crank(),'ratchet',33)
  const gauge=new Press()
  gauge.radial(0,0,0,0,-.029,.091,.011,.002,red,metal,.004)
  const needle=add(gauge,'needle',15)
  needle.position.set(-.594,1.229,-.156)
  index.position.set(.285,axis,0)
  spinner.position.y=axis
  return (q,t)=>{
    spinner.rotation.z=q.spin
    index.rotation.z=q.lever
    yoke.position.fromArray(q.shoe)
    yoke.rotation.z=-q.angle
    burnish.position.copy(yoke.position)
    burnish.rotation.z=-q.angle*(rim+roller)/roller
    needle.rotation.z=PI*(1.093-.697*q.pressure*(.95+.04*cos(28*t)))
  }
}
