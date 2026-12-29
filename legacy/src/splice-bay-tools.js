import {metal,either,tau} from './north-engine.js'
import {deck,level,front,coal,iron,gun,teal,brass,amber,rust,wine,copper,copperHi,tin,steel,ivory,milk,leather,lime,wire,paint,cloth,hide,water,glazing,tape,bolt,plate} from './splice-bay-stock.js'

const {cos,sin,PI}=Math

// A flattened leather loft. Each ring records width, depth and the changing
// centre of a fold or joint in metres. The fingers curl away from the viewer.
function leatherwork(f,rows,c,n=9){
  const loops=rows.map(([x,y,z,w,d])=>Array.from({length:n+1},(_,j)=>{
    const a=tau*j/n
    return [x+w*cos(a),y,z+d*sin(a)]
  }))
  f.skin(loops,c,hide)
  const row=loops[loops.length-1]
  for(let j=2;j<n;j++)f.tri(row[0],row[j-1],row[j],c,hide)
}

function glove(d,f,side){
  // Wide open cuff that narrows to the wrist, then flares over the knuckles.
  const s=side,c=s<0?0xd09255:0xe9b773
  d.turn(0,-.048,0,[[.028,-.04],[.061,.032],[.057,.038],[.052,.038],[.053,.024],[.024,-.038]],leather,hide,10,'y')
  f.ring(0,-.014,0,.057,.0055,brass,hide,12,5,'y')
  f.ring(0,-.061,0,.038,.0065,coal,hide,12,5,'y')
  leatherwork(d,[
    [0,-.056,0,.032,.026],[0,-.079,-.003,.039,.027],
    [0,-.094,-.004,.052,.028],[s*.004,-.128,-.008,.058,.029],
    [s*.005,-.157,-.012,.054,.024],[s*.005,-.172,-.009,.041,.019]
  ],c)
  f.segment([-.034,-.077],[.035,-.077],-.031,.014,.009,leather,hide)
  for(let j=0;j<4;j++){
    const a=(j-1.5)*.025+s*.005,b=a*1.128
    const length=[.077,.091,.083,.068][s<0?3-j:j]
    const at=t=>-.156-t*length
    leatherwork(d,[
      [a,-.151,-.011,.014,.016],[a,at(.147),-.015,.014,.015],
      [b,at(.55),-.018,.012,.014],[b,at(.871),-.007,.011,.012],
      [b,at(1),.006,.008,.009],[b,at(1.023),.012,.003,.003]
    ],c,7)
    f.box(a,-.146,-.035,.016,.029,.007,leather,hide)
    f.box(b,at(.56),-.032,.017,.005,.004,rust,hide)
  }
  leatherwork(d,[
    [s*.031,-.097,0,.013,.018],[s*.051,-.117,.006,.021,.018],
    [s*.071,-.139,.015,.016,.016],[s*.084,-.165,.023,.013,.013],
    [s*.086,-.183,.027,.009,.009],[s*.085,-.186,.027,.003,.004]
  ],c,8)
  f.pipe([[-.034*s,-.089,-.019],[-.014*s,-.108,-.034],[.028*s,-.125,-.034],[.05*s,-.108,-.017]],.0024,milk,hide,8,4)
}

function caddy(h,d,f){
  // Hooks keep the cuffs above the work surface. A pocket of used ferrules
  // behind the hooks sits clear of the incoming cable.
  h.box(-1.804,1.326,-.252,.313,.258,.333,teal,paint)
  h.box(-1.804,1.456,-.252,.335,.027,.348,brass)
  h.box(-1.804,1.464,-.252,.303,.015,.314,coal)
  for(let j=0;j<3;j++){
    const x=-1.894+.089*j
    d.turn(x,1.486,-.284,[[.029,-.026],[.038,-.026],[.038,.051-j*.007],[.029,.051-j*.007],[.029,-.026]],copper,metal,12,'y')
  }
  for(const s of either){
    const x=-1.803+s*.074,z=-.504+s*.018
    d.trim([x,1.421,-.41],[x,1.421,z],.014,brass)
    d.trim([x,1.421,z],[x,1.523,z],.014,brass)
    d.sphere(x,1.523,z,.012,amber,metal,7)
    d.place(x,1.49,z,s*.17,()=>{
      f.place(x,1.49,z,s*.17,()=>glove(d,f,s))
    })
  }
}

function drape(d,f){
  // Form the rag around the actual table lip. Top folds taper into the
  // heavy hanging corner and continue into two narrow sewn selvedges.
  const profile=[[-.523,.002],[-.554,.024],[-.594,.062],[-.631,.045],[-.674,.019],
    [-.714,.029],[-.738,.024],[-.766,.011],[-.779,-.012],[-.78,-.047],[-.775,-.106],[-.788,-.163]]
  const point=(t,k)=>{
    const [z,y]=profile[k],u=t*2-1,v=k/(profile.length-1)
    const fold=.021*sin(u*11+v*4)+.011*cos(22*u-v*3.4)
    const width=.333+.024*sin(v*3.55)
    return [-1.186+u*width-.031*v,deck+y+(k===0?0:k<=7?Math.abs(fold):.021*cos(4*u)-.022*u),
      z+(k<=7?.012*cos(5*u+v):fold)]
  }
  const rows=Array.from({length:28},(_,i)=>profile.map((_,j)=>point(i/27,j)))
  d.skin(rows,0x74958e,cloth)
  for(const j of [1,3,24,26])f.pipe(rows[j],j===1||j===26?.0043:.0022,j===1||j===26?ivory:coal,cloth,11,4)
  f.pipe(rows.map(row=>row.at(-1)),.005,teal,cloth,23,4)
}

function flask(h,d,f,g){
  // Unlabelled screw-top, transparent shoulders and an opaque, half-full
  // water column. The lip and meniscus have separate highlights.
  const x=1.813,z=-.394
  h.cylinder(x,deck+.022,z,.068,.041,gun,metal,18)
  h.cylinder(x,deck+.111,z,.058,.153,0x2e8dad,water,18)
  d.cylinder(x,deck+.187,z,.0587,.004,0x8edff2,water,18)
  d.ring(x,deck+.19,z,.056,.0032,0xa8dfe2,water,18,4,'y')
  g.turn(x,deck,z,[[.061,.025],[.064,.052],[.064,.089],[.061,.091],[.061,.102],
    [.064,.105],[.064,.249],[.062,.275],[.057,.288],[.034,.305],[.032,.331]],0xb4dbe5,glazing,20,'y')
  d.ring(x,deck+.049,z,.0627,.003,steel,metal,18,4,'y')
  d.ring(x,deck+.277,z,.059,.0025,steel,metal,18,4,'y')
  h.cylinder(x,deck+.338,z,.038,.048,amber,paint,16)
  d.cylinder(x,deck+.316,z,.041,.009,coal,hide,16)
  d.cylinder(x,deck+.361,z,.036,.007,brass,metal,16)
  for(let j=0;j<13;j++){
    const a=j*tau/13
    f.cylinder(x+.038*cos(a),deck+.34,z+.038*sin(a),.002,.026,copper,metal,4)
  }
  f.pipe([[x-.035,deck+.315,z],[x-.078,deck+.319,z],[x-.091,deck+.381,z],[x-.032,deck+.398,z],[x,deck+.361,z]],.0052,gun,hide,14,6)
}

function pouch(h,d,f){
  // Sloping tool roll: a curved pair of hand cutters, thumb screw and two
  // marlinspikes. The raised back gives them a readable silhouette on approach.
  const x=.784,z=-.604
  h.box(x,deck+.012,z,.534,.024,.205,leather,hide)
  const up=p=>[x+p[0],deck+.075+p[1]+p[2]*.455,z+p[2]]
  const verts=[[-.267,0,-.101],[.267,0,-.101],[.267,0,.101],[-.267,0,.101]]
  const top=verts.map(up),low=verts.map(p=>[p[0]+x,deck+.018,p[2]+z])
  d.q(...top,0x97704d,cloth)
  for(let i=0;i<4;i++){
    let j=(i+1)%4
    d.q(low[i],low[j],top[j],top[i],leather,hide)
  }
  // Orient the blades in the slope of the roll using one shared rotation.
  const p=f.v.length
  for(const s of either){
    f.segment([-.097,0],[-.184,.034*s],.008,.033,.017,steel,metal,.018)
    f.segment([-.184,.034*s],[-.211,.007*s],.008,.018,.017,tin,metal,.006)
    f.segment([-.097,0],[.016,.033*s],.01,.024,.015,tin)
    f.segment([-.01,.026*s],[.186,.056*s],.01,.032,.025,wine,hide,.027)
    f.segment([.148,.05*s],[.164,.053*s],.011,.031,.027,amber)
    f.cylinder(-.097,0,.02,.021,.016,brass,metal,10,'z')
  }
  for(let i=p;i<f.v.length;i+=3){
    const [a,b,c]=up([f.v[i],f.v[i+2],f.v[i+1]])
    f.v[i]=a;f.v[i+1]=b;f.v[i+2]=c
  }
  for(let j=0;j<2;j++){
    const u=1.241,v=-.661+j*.049
    f.cylinder(u,1.211,v,.012,.271,j?gun:tin,metal,7,'x')
    f.cylinder(u+.112,1.212,v,.019,.114,j?leather:amber,hide,8,'x')
    f.turn(u-.135,1.211,v,[[.002,-.044],[.012,0]],steel,metal,7,'x')
  }
}
function consumables(d,f){
  for(let j=0;j<2;j++){
    const x=1.559,y=deck+.023+.044*j,z=-.574
    d.turn(x,y,z,[[.041,-.021],[.084,-.021],[.084,.021],[.041,.021],[.041,-.021]],j?coal:amber,tape,17,'y')
    f.turn(x,y,z,[[.038,-.021],[.042,-.021],[.042,.021],[.038,.021],[.038,-.021]],milk,paint,17,'y')
  }
  // A clipped copper tail left on the oilcloth-side steel ledge.
  f.pipe([[-.734,1.204,-.677],[-.671,1.204,-.584],[-.573,1.204,-.6],[-.648,1.204,-.662],[-.497,1.204,-.683]],.0063,copperHi,wire,17,5)
  f.pipe([[-.789,1.209,-.541],[-.703,1.21,-.614],[-.684,1.209,-.585]],.0042,brass,wire,10,5)
  for(let j=0;j<3;j++)f.cylinder(-.403+.061*j,1.209,-.644-.024*(j%2),.022,.026,j?tin:brass,metal,6)
}

export function personal(h,d,f,g){
  caddy(h,d,f);drape(d,f);flask(h,d,f,g);pouch(h,d,f);consumables(d,f)
}

export function lockTag(f){
  f.turn(0,0,0,[[.004,-.003],[.012,-.003],[.012,.003],[.004,.003],[.004,-.003]],brass,metal,12)
  f.segment([0,-.008],[0,-.031],0,.02,.005,wine,tape,.056)
  f.box(0,-.087,0,.056,.113,.005,wine,tape)
  f.box(0,-.091,-.003,.039,.089,.002,0xd64932,tape)
  for(let j=0;j<3;j++)f.segment([-.018,-.063-j*.022],[.018,-.051-j*.022],-.005,.008,.002,milk,tape)
}
