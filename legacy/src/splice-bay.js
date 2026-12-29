import * as T from 'three'
import {Press,metal,either} from './north-engine.js'
import {origin,level,front,surface,deck,gun,tin,iron,leather,hide,brass,coal,ivory,paint,steel,teal,copper,wire,hawser,copperHi,amber} from './splice-bay-stock.js'
import {works} from './splice-bay-works.js'
import {personal,lockTag} from './splice-bay-tools.js'

// West end of the fourth-floor gallery. A locked-out swaging bench.
// The only movement is a witness tag affected by air from the outer vent.
export function spliceBay(kit){
  const {x,y,z}=origin,group=new T.Group(),coat=surface()
  group.name='Arc Works · splice bench'
  group.position.set(x,y,z)
  kit.group.add(group)
  function fit(h,label,glass=false){
    return kit.add(h,'West splice · '+label,Infinity,glass,{parent:group,moving:true,shader:glass?surface(true):coat})
  }
  const h=new Press(),d=new Press(),f=new Press(),g=new Press(),tie=new Press()
  works(h,d,f);personal(h,d,f,g);lockTag(tie)
  seatLay(f);mountings(h,d,f,tie);sample(d,f)
  fit(h,'main frame')
  fit(g,'bottle')
  const medium=fit(d,'guards and props'),close=fit(f,'wire lay and hand tools')
  const tag=fit(tie,'isolation seal')
  tag.position.set(.323,level+.202,front-.175)
  kit.changes.push((t,p,camera)=>{
    const distance=Math.hypot(x-p.x,y+1.53-p.y,z-p.z)*(camera.userData.lodScale||1)
    group.visible=distance<96
    if(!group.visible)return
    medium.visible=distance<42
    tag.visible=close.visible=distance<23
    if(tag.visible){
      tag.rotation.z=.083+.063*Math.sin(t*1.68+.517*Math.sin(t*.57))+.028*Math.sin(t*2.568)
      tag.rotation.x=.123+.065*Math.cos(1.517*t)
    }
  })
}


// Light compression under each porcelain guide. Ramp back to full lay
// before the free bend. This keeps even the facets of the low-sided
// guide clear of the outermost helical wires.
function seatLay(f){
  for(let i=0;i<f.v.length;i+=3){
    if(f.attr[i/3*4+3]!==wire)continue
    const u=Math.abs(Math.abs(f.v[i])-1.159)
    const y=f.v[i+1]-level,z=f.v[i+2]-front
    if(u>.204||y*y+z*z>.009)continue
    const k=.031*(1-T.MathUtils.smoothstep(u,.113,.204))
    f.v[i+1]-=y*k;f.v[i+2]-=z*k
  }
}

// Thin hardware at the interfaces. The insulators sit on actual shoulders
// rather than floating in front of the cowl. Keep these with the medium LOD.
function mountings(h,d,f,tie){
  for(const s of either){
    h.box(1.159*s,deck+.001,front,.23,.006,.223,coal,hide)
    h.disk(1.604*s,2.778,-.46,.038,.005,gun,metal,8)
    for(const sign of either) d.disk(s*1.789+sign*.033,1.126,-.755,.017,.006,tin,metal,8)
    for(const y of [1.311,2.223])d.disk(s*1.608,y,.464,.025,.02,gun,metal,8)
    const x=s<0?-.956:.913,y=s<0?1.963:1.947,r=s<0?.492:.41
    h.disk(x,y,.076,.083,.104,coal,metal,12)
    for(let j=0;j<9;j++){
      if(j===4)continue
      const a=.154+j*(Math.PI-.308)/8
      d.disk(x+r*Math.cos(a),y+r*Math.sin(a),-.061,.02,.022,tin,metal,9)
    }
    d.disk(.321+s*.057,level+.081,front-.138,.023,.014,iron,metal,8)
    f.place(-1.803+s*.074,1.49,-.504+s*.018,.17*s,()=>{
      f.box(s*.005,-.146,-.031,.092,.019,.01,leather,hide)
    })
  }
  d.disk(.323,level+.271,front-.092,.033,.023,gun,metal,10)
  tie.ring(0,.004,.009,.012,.0026,brass,metal,12,5,'x')
  // Pads protect the enamel bed. The discarded ends rest on a sliver
  // of leather next to the rag. Both rolls have a folded paper core.
  h.box(-1.804,deck+.001,-.252,.317,.006,.333,coal,hide)
  h.cylinder(1.813,deck+.001,-.394,.068,.008,coal,hide,18)
  f.box(-.641,deck+.001,-.616,.338,.004,.181,0x795543,hide)
  d.turn(1.559,deck+.044,-.574,[[.036,-.046],[.043,-.046],[.043,.041],[.036,.041],[.036,-.046]],ivory,paint,17,'y')
  // Read the meniscus over dark glazing. Raised moulding marks are on
  // the side of the bottle nearest the gallery.
  d.turn(1.813,deck,-.394,[[.0647,.05],[.0647,.087],[.0619,.091],[.0619,.102],[.0647,.106],[.0647,.183]],0x30768a,paint,20,'y')
  d.ring(1.813,deck+.184,-.394,.063,.0027,steel,metal,18,5,'y')
  for(let i=0;i<6;i++)f.box(1.832,deck+.121+.023*i,-.455,i%2?.009:.018,.0025,.004,ivory)
}

// Kept above the die is a finished eye splice. A curved steel thimble
// protects the inside of the loop from the hoist pin. The paired ends
// terminate inside the same crimp sleeve used on the sample in the vise.
function sample(d,f){
  const x=-.133,z=.194
  d.box(x,2.604,.529,.073,.255,.074,gun)
  d.disk(x,2.484,.328,.045,.364,brass,metal,14)
  d.disk(x,2.484,.191,.054,.068,brass,metal,14)
  d.disk(x,2.484,.137,.069,.026,teal,metal,18)
  d.disk(x,2.484,.114,.026,.021,brass,metal,8)
  const path=[
    [-.033,2.079],[-.033,2.159],[-.078,2.257],[-.139,2.347],[-.156,2.417],[-.117,2.512],
    [0,2.574],[.117,2.512],[.156,2.417],[.139,2.347],[.078,2.257],[.033,2.159],[.033,2.079]
  ].map(([u,y])=>[x+u,y,z])
  const inner=path.slice(2,-2).map(([u,y])=>[x+(u-x)*.755,2.417+(y-2.417)*.77,z])
  d.pipe(path,.019,copper,wire,38,6)
  d.pipe(inner,.012,tin,metal,26,7)
  d.box(x,2.556,z+.009,.032,.031,.042,leather,hide)
  hawser(f,path,.031,65,5.79,[brass,copperHi,copper,amber])
  d.turn(x,2.119,z,[[.013,-.071],[.062,-.071],[.068,-.059],[.068,.041],[.058,.052],[.034,.052]],steel,metal,12,'y')
  d.cylinder(x,2.109,z,.07,.039,gun,metal,12)
  d.cylinder(x,2.056,z,.071,.018,brass,metal,12)
  d.cylinder(x,2.044,z,.041,.032,copper,metal,12)
}
