import {axis} from './observatory-layout.js'
import {seat} from './civic-seats.js'
import {CX,CZ} from './civic-room.js'

// The letters index the same transfer points as the native travel guide.
// In particular, E is in front of the door, not at the centre of the rug.
export const forumLift='潮议厅换乘梯'
const ledger=[
  ['forum',forumLift,forumLift,'ELEVATOR'],
  ['seat','十二席','第十二席','SEAT 12'],
  ['brass','铸图','两岸铸图','TWO BANKS'],
  ['hours','工时簿','工时簿与印机','LOCAL 7B'],
  ['room','17 室','17 室样板间','ROOM 17'],
  ['glass','长窗','行星长窗','PLANET WINDOW'],
  ['dial','音乐角','长窗音乐角','NIGHT WATCH'],
  ['voice','录音间','金塔录音间','WIRE ROOM']
]
const ids=ledger.map(t=>t[0])
export const forumStops=ids.join(' ')
export const forumKey=id=>'ABCDEFGH'[ids.indexOf(id)]
export const forumTarget=nav=>nav&&(ids.includes(nav.id)?nav.id:'forum')

const {PI,sin,cos,min,max,ceil,hypot,abs}=Math
const tau=2*PI
const clamp=(n,a,b)=>max(a,min(n,b))
const gold='#e6bb7b',pale='#ffdfab',teal='#76e4d8',sky='#83c7da'
const navy='#0b1928',deep='#07121f',white='#edf3eb',cold='#afcad5',tinBlue='#759cb1',darkOak='#453330'
const margin=w=>w>=690?163:w>=567?146:w>=472?96:w>=400?79:62
export function forumBounds({loop}){
  const xs=loop.map(p=>p[0]),zs=loop.map(p=>p[1])
  return [min(...xs),min(...zs),max(...xs),max(...zs)]
}
export function forumFit(w,h,[x,z,r,t]){
  const inset=w<438?93:h<344?54:72
  return max(.5,min((w-margin(w)*2)/(r-x),(h-inset)/(t-z)))
}

function pen(c,k){
  function trace(list,closed=false){
    c.beginPath();c.moveTo(...list[0])
    for(let i=1;i<list.length;i++)c.lineTo(...list[i])
    if(closed)c.closePath()
  }
  function stroke(col,width=1){
    if(col&&width){c.lineWidth=width/k;c.strokeStyle=col;c.stroke()}
  }
  function fill(col){if(col){c.fillStyle=col;c.fill()}}
  function line(list,col,width=1){trace(list);stroke(col,width)}
  function poly(list,color,edge=null,width=1){trace(list,true);fill(color);stroke(edge,width)}
  function dot(x,z,r,color,edge=null,width=1){
    c.beginPath();c.arc(x,z,r,0,tau);fill(color);stroke(edge,width)
  }
  function arc(x,z,r,a,b,col,width=1){
    c.beginPath();c.arc(x,z,r,a,b);stroke(col,width)
  }
  function rect(x,z,w,d,color,edge=null,width=1,a=0){
    c.save();c.translate(x,z);if(a)c.rotate(a)
    c.beginPath();c.rect(-w*.5,-d*.5,w,d);fill(color);stroke(edge,width)
    c.restore()
  }
  function halo(x,z,r,color){
    const g=c.createRadialGradient(x,z,0,x,z,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');dot(x,z,r,g)
  }
  return {trace,line,poly,dot,arc,rect,halo}
}

// Diagram of the actual furniture at walking height. Survey axes and
// structural cuts follow civic-room, civic-home, repair-gallery and wire-room.
function interior(c,k,obs){
  const loop=obs.halls.forum.loop
  const {trace,line,poly,dot,arc,rect,halo}=pen(c,k)
  const fine=k>=12,detail=k>=19
  const timber='#9a684c',rim='#b88654',wall='#dec293',azure='#568da4',pine='#276270'
  const stroke=clamp(.069*k,.7,1.4)
  const inFrame=(f,fn)=>{
    c.save();c.translate(f.x,f.z);c.rotate(-(f.angle??f.a??0))
    fn();c.restore()
  }
  function unit(x,z,w,d,color,edge=rim){
    rect(x+.058,z+.114,w+.04,d+.053,'#020b15ac')
    rect(x,z,w,d,color,edge,stroke)
    if(fine)line([[x-w*.5+.083,z-d*.5+.088],[x+w*.5-.083,z-d*.5+.088]],'#fff0c184',.76)
  }
  function fern(x,z,r){
    dot(x+.035,z+.054,r*.69,navy)
    dot(x,z,r*.667,'#203845','#b9976e',.88)
    for(let i=0;i<7;i++){
      const a=i*tau/7,b=a+PI/2,t=r*(.733+.251*sin(i*23.11+x))
      poly([[x,z],[x+t*.5*cos(a)+t*.19*cos(b),z+t*.5*sin(a)+t*.19*sin(b)],
        [x+t*cos(a),z+t*sin(a)],[x+t*.5*cos(a)-t*.19*cos(b),z+t*.5*sin(a)-t*.19*sin(b)]],i%2?'#5eae95':'#39877a')
    }
  }
  function couch(f,x,z,w,d){
    const n=Math.round(w/1.073)
    inFrame(f,()=>{
      unit(x,z,w,d,'#315362',azure)
      for(let i=0;i<n;i++)rect(x-w/2+w/n*(i+.5),z+.049,w/n-.095,d-.268,'#507786','#88afaa',.48)
    })
  }

  // A shallow cut through the masonry, with a continuous glazed return on
  // the north and southern bays. The gold lift opens only between the jambs.
  const fill=c.createLinearGradient(CX-11,CZ-13,CX+9,CZ+14)
  fill.addColorStop(0,'#25445a');fill.addColorStop(.56,'#19374c');fill.addColorStop(1,'#224459')
  c.save();c.translate(.116,.31);poly(loop,'#040e1c','#06101f',clamp(.61*k,4,14));c.restore()
  poly(loop,fill,'#b38d61',clamp(.37*k,3,10))
  c.save()
  trace(loop,true);c.clip()
  for(let i=-8;i<=8;i++){
    const a=CX+i*2.045,b=CZ+i*2.045
    line([[a,CZ-16],[a,CZ+16]],'#cdeaff11',.73)
    line([[CX-16,b],[CX+16,b]],'#cdeaff11',.73)
  }
  for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){
    dot(CX+i*2.045,CZ+j*2.045,.038,'#c4effe34')
  }
  for(let index of [2,5,8,11,19,20,21])halo(...loop[index],5.46,'#75c9ea3a')
  // Light from the writing lamps, north bay and the warm elevator landing.
  for(const [x,z,r,col]of [[CX,CZ,8.87,'#edb17528'],[-184.09,-545.208,3.71,'#ffbd6931'],
    [-174.64,-542.68,3.13,'#ffae6336'],[-181.23,-552.47,4.83,'#67bdff2b'],
    [-168.384,-539.27,3.11,'#9fddff2b'],[-170.81,-532.85,3.86,'#ffba7539'],[-183.31,-531.47,4.07,'#76bdff26']]){
    halo(x,z,r,col)
  }
  c.restore()
  for(let i=0;i<loop.length;i++){
    const f=axis(loop[i],loop[(i+1)%loop.length])
    const window=i>=2&&i<12||i>=19&&i<22
    inFrame(f,()=>{
      const edge=window?sky:wall
      const band=(u,v)=>{
        rect((u+v)/2,0,v-u,.308,window?'#155a76':'#604e41',edge,stroke)
        line([[u,-.179],[v,-.179]],window?'#c4f2ff':pale,clamp(.064*k,.8,1.629))
      }
      if(i===14){
        rect(0,-.969,3.733,1.743,'#0f2330b0','#d5a96494',stroke)
        if(fine)for(let j=-6;j<=6;j++)rect(j*.249,-.969,.028,1.635,'#ce9f595c')
        band(-f.w*.5,-1.211);band(1.211,f.w*.5)
        rect(0,.017,2.39,.37,'#102132')
        rect(0,-.018,2.413,.153,gold)
        for(const s of [-1,1]){
          unit(2.44*s,-.4,.53,.77,'#674934')
          const u=s*.414
          line([[u-.224,-.711],[u,-.711+s*.258],[u+.224,-.711]],pale,1.4)
        }
      }else{
        band(-f.w*.5,f.w*.5)
        const n=ceil(f.w/(window?1.397:2.098))
        for(let j=0;j<n;j++)rect((j/n-.5)*f.w,0,window?.13:.218,.382,window?sky:gold)
        if(!window&&fine)line([[-f.w/2,-.411],[f.w/2,-.411]],'#eecc9679',.7)
      }
    })
  }

  // The room is open along the east wall between two real door returns.
  const X=-191.207,Z=-548.396,W=5.618,D=6.024,x=X+W/2
  rect(X,Z,W,D,'#6e5246')
  for(let j=0;j<23;j++)rect(X-2.713+j*.246,Z,.029,D,'#d8b1734c')
  rect(X+.279,Z-.123,2.861,2.216,'#8d4d40','#e9b975',stroke)
  rect(X+.279,Z-.123,2.546,1.95,null,'#ffd7959a',.773)
  if(detail)for(const s of [-1,1])rect(X+.279,Z-.123+s*1.033,2.79,.043,'#a1bd9c')
  for(let s of [-1,1])rect(X,Z+s*D*.5,W+.144,.213,wall,navy,.7)
  rect(X-W*.5,Z,.158,D,wall)
  for(let [z,d] of [[-550.749,1.33],[-545.988,1.209]])rect(x,z,.213,d,wall,navy,.739)
  rect(x,-548.337,.105,3.474,'#dab77699')
  for(let z of [-550.09,-546.593])rect(x,z,.301,.213,gold)
  unit(-192.209,-550.202,2.541,1.69,'#c6b999')
  rect(-191.948,-550.198,1.761,1.491,'#449198')
  for(let dz of [-.34,.34]){
    rect(-193.029,-550.2+dz,.492,.572,'#fff0d1',timber,.65)
    if(fine)rect(-192.883,-550.2+dz,.312,.433,dz>0?'#37736f':'#a75c48',null,0,dz*.314)
  }
  if(fine)for(const s of [-1,1])for(let i=0;i<2;i++){
    rect(-191.932+s*(.743-i*.098),-550.198,.052,1.482,i?'#eed8b0':'#9d4938')
  }
  unit(-190.522,-550.412,.748,.742,timber)
  halo(-190.522,-550.412,1.512,'#ffc95e84');dot(-190.522,-550.412,.181,pale)
  unit(-189.397,-550.694,1.376,.72,timber)
  unit(-193.55,-547.385,.86,2.899,'#364657')
  for(let z of [-548.401,-547.88])dot(-193.55,z,.163,deep,'#dbc08d',.62)
  rect(-193.55,-546.68,.467,.657,'#6b8e99')
  unit(-191.13,-545.914,2.56,.85,timber)
  rect(-191.029,-546.013,.57,.356,'#e4c89a',null,0,.183)
  halo(-192.049,-545.801,1.276,'#ffc95e79');dot(-192.049,-545.801,.179,pale)
  if(detail){
    dot(-191.791,-546.135,.086,darkOak,pale,1)
    for(let i=0;i<3;i++)rect(-191.031,-546.112+i*.079,.298+i*.043,.018,navy,null,0,.183)
  }
  unit(-191.003,-546.9,.684,.639,'#915347')

  unit(-191.485,-544.444,3.96,1.32,'#725542')
  rect(-191.564,-544.42,1.38,.805,'#37475a','#cca264',.92)
  rect(-191.564,-544.42,.636,.52,'#e5d6af')
  for(const s of [-1,1])dot(-191.564+.543*s,-544.42,.154,navy,gold,.8)
  unit(-193.742,-540.978,.687,4.291,'#67493b')
  for(let i=0;i<17;i++)rect(-193.742,-542.865+i*.233,.541,.141,[azure,'#cd8d58','#bca780','#996457'][i%4])
  const archive=axis(loop[0],loop[1])
  couch(archive,.423,-1.018,3.695,.933)
  const table=archive.at(.171,-2.447)
  dot(...table,.588,'#704533',gold,stroke)

  // The tape reels are shown face-on as an emblem of the listening bay,
  // apart from the gramophone and loudspeakers at the north window.
  const studio=axis([-167.392,-545.461],[-167.392,-537.279])
  inFrame(studio,()=>{
    for(let s of [-1,1]){
      unit(4.091*s,.267,.254,2.953,'#354b60')
      unit(2.821*s,-.297,1.721,1.215,'#3e6271',azure)
      for(let i=0;i<3;i++)rect(2.821*s-.43+i*.431,-.297,.162,.911,'#7192a2')
    }
    unit(0,.071,3.847,1.857,'#503e3c')
    for(let s of [-1,1]){
      const u=.699*s
      dot(u,-.083,.596,deep,gold,stroke)
      dot(u,-.083,.46,null,tinBlue,.76)
      if(fine)for(let j=0;j<3;j++){
        const a=tau*j/3+s*.381
        line([[u,-.083],[u+cos(a)*.434,-.083+sin(a)*.434]],'#bdc0ad',stroke)
      }
      dot(u,-.083,.123,gold)
      rect(s*1.529,-.061,.489,.983,navy)
      for(let dz of [-.31,.145])dot(s*1.529,dz,.165,deep,tinBlue,.79)
    }
    rect(0,.697,2.116,.414,'#253547',rim,.747)
    if(fine)for(let j=0;j<11;j++)rect(j*.19-.95,.698,.064,.238,(j%4===1?teal:j>8?'#da725b':'#d6c0a2'))
    if(detail)dot(-1.311,.584,.104,'#4b3531',white,1)
  })
  const booth=axis(loop[19],loop[18]),back=axis(loop[18],loop[17])
  inFrame(booth,()=>{
    unit(0,.641,5.92,1.051,'#644938')
    for(let j=-1;j<=1;j++)rect(.823*j,.631,.678,.706,j?'#b68f67':darkOak,wall,.64)
    for(let s of [-1,1]){
      dot(2.351*s,.632,.398,deep,sky,.84)
      dot(2.351*s,.632,.182,azure)
    }
  })
  couch(back,.298,1.064,4.216,.936)
  dot(...back.at(.562,2.713),.662,'#744943',gold,.91)
  for(let [x,z,s] of [[-188.7,-532.31,.95],[-167.11,-545.19,1.26],[-193.11,-536.04,1.26],[-173.81,-530.31,1.035],[-189.13,-554.41,1.176]])fern(x,z,.41*s)

  // Brass marquetry in the walkable marble is deliberately fainter than
  // the twelve solid writing desks. The lower-right lectern faces the lift.
  for(let [r,col,d] of [[7.22,'#ebc08781',1.211],[6.97,'#e9c58c6d',.824],[4.024,'#edc58b75',.819],[2.398,'#f0ca9383',.96]]){
    dot(CX,CZ,r,null,col,d)
  }
  if(detail)dot(CX,CZ,7.132,null,'#c7ae887d',.863)
  for(let i=0;i<120;i++){
    const a=i*tau/120,at=r=>[CX+cos(a)*r,CZ+sin(a)*r]
    if(fine||i%5===0)line([at(7.21),at(i%5?7.082:6.94)],'#edcc99aa',i%5?.7:1.078)
  }
  for(let i=0;i<12;i++){
    const f=seat(i)
    inFrame(f,()=>{
      const box=i<5?'#276577':i<10?'#904d40':i===10?'#52617b':'#217562'
      unit(0,4.408,1.502,.814,box)
      rect(0,4.408,1.178,.508,box,'#e1ca9f91',.57)
      rect(0,5.422,.655,.621,box,'#cfac78',stroke)
      rect(0,5.734,.699,.137,gold)
      const s=i%3===0?-1:1,shade=i<5?'#a9ecff':pale
      if(detail){
        for(const u of [-.325,.325])rect(u,5.321,.086,.431,'#bc8857')
        rect(.0,4.265,.544,.201,deep)
        rect(.0,4.214,.48,.035,shade)
        rect(-.092,4.571,.273,.334,'#f6e3b9',null,0,-.17)
        line([[.081,4.436],[.128,4.681]],gold,.973)
        dot(-s*.486,4.304,.069,deep)
      }else rect(0,4.369,.54,.329,'#d9c092')
      if(fine)halo(.508*s,4.278,.537,shade+'61')
      dot(.508*s,4.278,.104,shade)
    })
  }
  const {clerk}=obs
  inFrame(clerk,()=>{
    unit(0,0,1.743,.779,'#845944')
    rect(-.374,0,.621,.454,pine)
    rect(.374,0,.621,.454,'#974245')
    rect(0,-.297,1.664,.078,teal)
  })
  dot(CX+.087,CZ+.149,2.015,deep)
  dot(CX,CZ,1.973,'#72482b',gold,clamp(k*.121,1.343,3.489))
  dot(CX,CZ,1.727,'#217080',pale,stroke)
  for(let i=0;i<24;i++){
    const a=tau*i/24
    line([[CX+1.792*cos(a),CZ+1.792*sin(a)],[CX+1.89*cos(a),CZ+1.89*sin(a)]],pale,.8)
  }
  c.save();c.translate(CX,CZ)
  c.beginPath();c.arc(0,0,1.585,0,tau);c.clip()
  poly([[-2,-2],[-.256,-2],[-.39,-.936],[-.024,-.301],[-.493,.506],[-.411,2],[-2,2]],'#af7242','#edc083',.818)
  poly([[.184,-2],[2,-2],[2,2],[-.064,2],[-.149,.471],[.355,-.246],[.001,-.976]],'#c49254','#eccd8f',.867)
  for(const s of [-1,1])for(let i=0;i<3;i++)for(let j=0;j<5;j++){
    const x=s*(.647+.312*i)+.067*cos(j*2+i),z=-1.101+.521*j
    rect(x,z,.198,.305,i?'#855737':'#684f39')
    rect(x-.039,z-.052,.174,.212,'#eed197')
  }
  line([[-.387,-.081],[.472,-.081]],white,1.1)
  c.restore()
}

function stationery(c,w,h,k){
  const {line,rect,halo}=pen(c,1)
  const gradient=c.createLinearGradient(0,0,w*.63,h)
  gradient.addColorStop(0,'#122b40');gradient.addColorStop(.58,'#0b1c2c');gradient.addColorStop(1,'#10293b')
  c.fillStyle=gradient;c.fillRect(0,0,w,h)
  halo(w*.48,h*.457,h*.75,'#3565826b')
  for(let i=-h;i<w;i+=10)line([[i,0],[i+h,h]],'#88bad609',.672)
  const step=k*([.25,.5,1,2,5,10].find(n=>n*k>=29)||10)
  for(let x=w*.5%step;x<w;x+=step)line([[x,0],[x,h]],'#aad1e211',.765)
  for(let z=h*.5%step;z<h;z+=step)line([[0,z],[w,z]],'#aad1e211',.765)
  rect(w/2,h/2,w-13,h-13,null,'#8fa7b329',.839)
  for(let s of [-1,1])for(let t of [-1,1]){
    let x=s<0?6.7:w-6.7,y=t<0?6.7:h-6.7
    line([[x,y-t*12],[x,y],[x-s*12,y]],'#d7ba7f99',1)
  }
}

function display(c,w,h,k,write,chart,north,scale){
  const {line,poly,dot}=pen(c,1)
  const mini=w<500||h<308||!chart,detailed=chart&&w>=660&&h>=399
  const u=mini?21:29,v=mini?28:37,s=mini?.73:1
  if(north){
    c.save();c.translate(u,v);c.scale(s,s)
    write('N',0,-16,pale,11,'center',700,true)
    poly([[0,-8],[6.6,11],[0,7],[-6.6,11]],'#102637',gold,1)
    poly([[0,-8],[0,7],[-6.6,11]],gold)
    c.restore()
    if(detailed){
      write('60',53,30,pale,22,'left',600,true)
      line([[86,18],[86,43]],'#cea87477',1)
      write('潮议厅',96,29,white,15,'left',500)
      write('M E R I D I A N',53,50,'#aec6d6',9.4,'left',500,true)
    }else if(chart&&w>=413)write('60 F',u+17,v-2,pale,13,'left',600,true)
  }
  if(scale){
    const limit=mini?47:72
    const dist=[10,5,2,1,.5,.2].find(t=>t*k<=limit)||.1
    const L=dist*k,x=mini?14:21,y=h-(mini?13:18)
    write(dist+' m',x,y-10,cold,mini?10:11.6,'left',500,true)
    line([[x,y-4],[x,y],[x+L,y],[x+L,y-4]],cold,1.12)
    line([[x+L/2,y],[x+L/2,y-3]],cold,1.12)
  }
  if(detailed){
    const z=h-24
    dot(w-123,z,8,navy,teal,1)
    poly([[w-123,z-5],[w-120,z+4],[w-123,z+2],[w-126,z+4]],teal)
    write('你在这里',w-108,z,white,11.2,'left',500)
    line([[w-54,z-5],[w-54,z+5]],'#7990a288',1)
    write('60 F',w-18,z,gold,11,'right',600,true)
  }
}

export function floorChart(c,w,h,state){
  const {player,nav,model,cx,cz,focus,hover,points,zoom:k}=state
  const obs=model.scene.userData.observatory
  const pos=(x,z)=>[w*.5+(x-cx)*k,h*.5+(z-cz)*k]
  const pin=q=>pos(q.x,q.z)
  const [px,py]=pin(player)
  const {line,rect,dot,poly,halo}=pen(c,1)
  const hits=[],labels=[],target=forumTarget(nav)
  const block=(x,y,a,b)=>[x-a/2,y-b/2,x+a/2,y+b/2]
  const write=(text,x,y,col,size,align='center',weight=500,latin=false)=>{
    c.fillStyle=col;c.textAlign=align;c.textBaseline='middle'
    c.font=weight+' '+size+'px '+(latin?'Bahnschrift, "Segoe UI", sans-serif':'"Microsoft YaHei UI", "Microsoft YaHei", sans-serif')
    c.fillText(text,x,y)
  }
  c.save()
  c.lineJoin='round';c.lineCap='round'
  stationery(c,w,h,k)
  c.save()
  c.translate(w*.5,h*.5);c.scale(k,k);c.translate(-cx,-cz)
  interior(c,k,obs)
  c.restore()

  const route=nav?.step?.path?.length?[player,...nav.step.path].map(pin):[]
  const onMap=px>=11&&px<w-11&&py>=11&&py<h-11
  const t=onMap?1:min((w/2-21)/max(.01,abs(px-w/2)),(h/2-21)/max(.01,abs(py-h/2)))
  const ix=w/2+(px-w/2)*t,iy=h/2+(py-h/2)*t
  const compact=w<567,mini=w<400
  const sides=[['glass','room','hours','brass'],['dial','voice','seat','forum']]
  const paint=[]
  for(const [i,side]of sides.entries())for(const id of side){
    const q=points.find(point=>point.id===id)
    if(!q)continue
    const [u,v]=pin(q)
    if(u<4||u>w-4||v<4||v>h-4)continue
    const code=forumKey(id),item=ledger[ids.indexOf(id)]
    const active=id===focus,aim=id===target,hovered=id===hover
    const col=aim?teal:active?pale:hovered?white:gold
    const name=compact?item[1]:item[2]
    paint.push({id,u,v,left:i===0,code,item,name,active,aim,hovered,col})
  }
  // A true overview references destinations in the margins. The hall
  // remains readable even on a phone, with no labels over the doorways.
  const hall=obs.halls.forum
  const chart=hall.loop.every(([x,z])=>{
    const [a,b]=pos(x,z)
    return a>=margin(w)-.7&&a<=w-margin(w)+.7&&b>=24&&b<h-23
  })
  const subtitles=chart&&w>751&&h>436
  const bandHeight=subtitles?45:compact?26:chart?32:27
  const reserved=[block(ix,iy,29,29),...paint.map(({u,v})=>block(u,v,compact?20:27,compact?20:27))]
  const overlap=(a,b,gap=2)=>a[0]<b[2]+gap&&a[2]>b[0]-gap&&a[1]<b[3]+gap&&a[3]>b[1]-gap
  const space=r=>!reserved.some(b=>overlap(r,b))
  const title=chart&&w>=660&&h>=399
  const north=[0,0,title?156:chart&&w>=413?89:38,title?59:w<500||h<308?40:50]
  const scale=[0,h-39,chart?96:67,h]
  const showNorth=space(north),showScale=space(scale)
  if(showNorth)reserved.push(north)
  if(showScale)reserved.push(scale)
  reserved.push([w-161,0,w,50])
  if(title)reserved.push([w-147,h-40,w,h])
  if(chart){
    const gap=compact?10:18
    const width=mini?47:compact?61:subtitles?137:w>=690?124:120
    const spacing=bandHeight+(subtitles?9:5)
    for(const left of [true,false]){
      const visible=paint.filter(o=>o.left===left)
      const top=left&&title?86:left&&h<308?57:68
      const bottom=h-(subtitles?73:compact?39:50)
      const ys=visible.map(o=>clamp(o.v,top,bottom))
      for(let i=1;i<ys.length;i++)ys[i]=max(ys[i],ys[i-1]+spacing)
      for(let i=ys.length-1;i>=0;i--)ys[i]=min(ys[i],i===ys.length-1?bottom:ys[i+1]-spacing)
      for(const [i,o]of visible.entries()){
        const {u,v}=o,y=ys[i],x=left?gap+width*.5:w-gap-width*.5
        const r=block(x,y,width,bandHeight)
        const at=left?r[2]:r[0],s=left?1:-1
        const bend=at+s*clamp(abs(u-at)*.25,4,29)
        const stem=[[u,v],[bend+s*min(abs(y-v),abs(u-bend)*.39),v],[bend,y],[at,y]]
        if(space(r)){
          Object.assign(o,{x,y,r,stem,width})
          reserved.push(r)
        }
      }
    }
  }
  // At higher zoom, slide each label next to its own pin. Prefer the
  // exterior and non-walkable furniture; keep the route, user and keys clear.
  // Leave the eastern doorway of the model flat and the two lift jambs
  // open even when the player is just outside the home or facing the lift.
  reserved.push(block(...pos(-188.395,-548.339),.953*k,3.79*k))
  const lift=axis(hall.loop[14],hall.loop[15])
  reserved.push(block(...pos(lift.x,lift.z),2.66*k,1.83*k))
  reserved.push(block(...pos(-167.463,-541.37),1.92*k,3.86*k))
  const crosses=r=>{
    for(let i=1;i<route.length;i++){
      const [a,b]=route[i-1],[x,y]=route[i]
      if(max(a,x)<r[0]-4||min(a,x)>r[2]+4||max(b,y)<r[1]-4||min(b,y)>r[3]+4)continue
      const nx=b-y,ny=x-a
      if(abs(nx*((r[0]+r[2])*.5-a)+ny*((r[1]+r[3])*.5-b))<=abs(nx)*((r[2]-r[0])*.5+4)+abs(ny)*((r[3]-r[1])*.5+4))return true
    }
    return false
  }
  for(const o of paint){
    if(o.r)continue
    const {u,v,left,name}=o
    const dir=left?-1:1
    const width=compact?mini?47:59:max(66,name.length*13+17)
    let best=Infinity
    for(const [i,[dx,dy]]of [[dir,0],[-dir,0],[0,-1],[0,1],[dir,-1],[dir,1],[-dir,-1],[-dir,1]].entries()){
      const x=u+dx*(width/2+(dy?8:18)),y=v+dy*(bandHeight/2+(dx?17:18))
      const r=block(x,y,width,bandHeight)
      if(r[0]<7||r[2]>w-7||r[1]<7||r[3]>h-7||!space(r)||crosses(r))continue
      const walk=hall.allowed(cx+(x-w*.5)/k,cz+(y-h*.5)/k)
      const score=i+(walk?5.5:0)
      if(score>=best)continue
      best=score
      const stem=[[u,v],[x-dx*width/2,y-dy*bandHeight/2]]
      Object.assign(o,{x,y,r,stem,width,small:true})
    }
    if(o.r)reserved.push(o.r)
  }
  for(const {stem,active,aim,col}of paint){
    if(!stem)continue
    line(stem,navy+'98',2.31)
    line(stem,col+(active||aim?'e4':'83'),active||aim?1.312:.862)
  }
  if(route.length){
    line(route,'#081925',6.1);line(route,teal,2.84)
    for(const [x,y]of route.slice(1)){
      if(!paint.some(o=>o.aim&&hypot(o.u-x,o.v-y)<16))dot(x,y,2.96,navy,teal,1.61)
    }
  }
  for(const {id,x,y,u,v,code,item,active,hovered,aim,col,width,name,r,small}of paint){
    labels.push({id,name,cover:r||block(u,v,17,17),x:u,y:v})
    if(!r)continue
    const fill=active?col:hovered?'#294254':'#0b1c2c'
    rect(x,y,width,bandHeight,fill,active?col:hovered||aim?col:'#516676',active?1.051:.78)
    if(!compact&&!small){
      const x0=r[0]+16,tone=active?navy:col
      write(code,x0,y,tone,subtitles?16:13,'center',600,true)
      line([[x0+12,y-8],[x0+12,y+8]],tone+'77',.946)
      write(name,x0+21,y+(subtitles?-7:0),active?navy:white,subtitles?13.3:12.2,'left',active?600:500)
      if(subtitles)write(item[3],x0+21,y+10,active?'#564830':'#a0b8cb',9.41,'left',500,true)
    }else if(compact&&id==='forum'){
      for(let i=0;i<2;i++)write(name.slice(i*3,i*3+3),x,y-5.73+i*11.85,active?navy:white,11,'center',active?600:500)
    }else{
      write(name,x,y+.21,active?navy:white,mini?11.2:compact?11.8:12.5,'center',active?600:500)
    }
    hits.push({id,r})
  }
  for(const {id,u,v,active,hovered,aim,col,code}of paint){
    const near=hypot(u-px,v-py)
    const r=compact?7.62:active||aim?10.04:8.67
    if(active||aim){
      halo(u,v,r+13,col+'3e')
      dot(u,v,r+3.91,null,col+'aa',1.173)
    }
    if(near>r+4||!onMap){
      dot(u,v,r+.806,deep)
      dot(u,v,r,active||aim||hovered?col:'#132a3e',col,1.352)
      write(code,u,v+.545,active||aim||hovered?deep:white,compact?10.2:11.56,'center',700,true)
    }
    hits.push({id,r:block(u,v,compact?21:25,compact?21:25)})
  }

  if(onMap){
    c.save();c.translate(px,py);c.rotate(-player.a)
    const cone=c.createRadialGradient(0,0,1,0,0,42)
    cone.addColorStop(0,'#adfff6c2');cone.addColorStop(1,'#81f6f600')
    poly([[0,0],[-21,-38],[21,-38]],cone)
    dot(0,0,compact?9.67:11.87,'#062538',teal,1.44)
    const l=compact?.835:1
    c.scale(l,l)
    poly([[0,-10],[6.8,7],[0,4.7],[-6.8,7]],'#f2fff9',deep,1.02)
    c.restore()
  }else{
    const x=ix,y=iy
    dot(x,y,10.31,deep,teal,1.19)
    c.save();c.translate(x,y);c.rotate(Math.atan2(px-w*.5,h*.5-py))
    poly([[0,-6],[4,3],[0,1],[-4,3]],teal);c.restore()
    hits.push({id:'locate',r:block(x,y,22,22)})
  }
  display(c,w,h,k,write,chart,showNorth,showScale)
  c.restore()
  return {hits,labels,onMap,k,px,py}
}
