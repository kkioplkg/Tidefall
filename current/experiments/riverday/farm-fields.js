import {Draw,frame,rng,wood,plant,bronze,linear,mix} from './mesh.js';
import {picking} from './farm-pick.js';
import {ripening} from './farm-crops.js';
import {road,meridian as T} from './layout.js';
import {loam,plots,paths} from './farm-plan.js';
import {thread,strip} from './boulevard.js';
import {building,part} from './streetkit.js';
import {leaf,pear,fruit} from './tender.js';
const {PI,atan2,abs,cos,sin,floor,ceil,min,max}=Math;

// Keep the actual cadastral shapes. The furrows form sight lines to the
// tower from the head of each field rather than following the map grid.
export function rows(plot,spacing=1.67){
 const [x,z,w,d,a]=plot;
 const rot=atan2(x-T.x,z-T.z),delta=rot-a,u=cos(delta),v=sin(delta);
 const h=w*.5-1.54,l=d*.5-1.68;
 const range=floor((h*abs(u)+l*abs(v))/spacing),lines=[];
 for(let j=-range;j<=range;j++){
    const s=j*spacing,C=s*u,D=-s*v;
    let p=-Infinity,q=Infinity;
    for(const [b,r,g] of [[C,h,v],[D,l,u]]){
       if(abs(g)<1e-8){if(abs(b)>r)q=-Infinity;continue}
       const i=(-r-b)/g,k=(r-b)/g;
       p=max(p,min(i,k));q=min(q,max(i,k))
    }
    if(q-p>2.3)lines.push([s,p,q])
 }
 return {F:frame(x,z,rot),lines}
}


// A dark, clipped interior with fresh growth beyond the hedge shears.
function tuft(q,g,x,y,z,w,h,d,col,R,n=7){
 const a=R()*PI,lo=[],hi=[],mid=[];
 for(let i=0;i<n;i++){
    const t=a+2*PI*i/n,r=.842+.219*R();
    const at=(s,l)=>q.pt(x+cos(t)*w*r*s,y+h*l,z+sin(t)*d*r*s);
    lo.push(at(.651+.198*R(),-.709-.213*R()));
    mid.push(at(1,-.159+.339*R()));hi.push(at(.538+.227*R(),.526+.31*R()))
 }
 const top=q.pt(x-.087*w,y+h*.952,z+.146*d);
 const base=q.pt(x+.121*w,y-h,z-.128*d);
 for(let i=0;i<n;i++){
    const j=(i+1)%n,c=.87+.163*R();
    g.polygon([top,hi[j],hi[i]],linear(col,c+.19),plant);
    g.polygon([hi[i],hi[j],mid[j],mid[i]],linear(col,c),plant);
    g.polygon([mid[i],mid[j],lo[j],lo[i]],linear(col,c*.84),plant);
    g.polygon([base,lo[i],lo[j]],linear(col,c*.681),plant)
 }
}

export function hedgerow(q,length,h,seed,solid=true){
 const R=rng(seed),n=ceil(length/.62);
 // Dark compact interior, tufts on the sunward edge, glints between leaves.
 q.box(0,h*.478,0,length,h*.54,.412,0x405634,plant);
 if(solid)q.stop(0,0,length,.6,'树篱');
 for(let i=0;i<n;i++){
    const x=length*((i+.5)/n-.5),top=h*(.85+.25*R());
    const c=R()<.5?0x566e37:0x6c803f;
    tuft(q,q.detail,x,top*.55,.018,length/n*.986,top*.541,.462,c,R);
    tuft(q,q.tiny,x+.07,top*.837,.191,.29,.294,.251,0x75843b,R,5);
    for(let j=0;j<12;j++){
       const s=j%2?1:-1;
       leaf(q,x+.32-R()*.64,top*(.75+.13*R()),s*.297,s*(.59+2.12*R()),.14+.13*R(),.078,.079+R()*.147,0x85934c)
    }
 }
}

export const crops=[
 // Bed, upper growth, blades, flowering tips, height, spacing.
 [0x795f3e,0x658038,0x95a856,0xe8d06c,.46,1.63],
 [0x866b48,0xa39042,0xc6b35a,0xead589,.76,1.11],
 [0x745839,0x4e733e,0x8caa59,0xc1c972,.34,1.58],
 [0x755f3d,0x657443,0x939c65,0xa288aa,.54,1.67]
];
// Sloping green lips with slightly wandering edges for the distant
// channel. At walking distance the separate stalks grow along the bank.
function uncut(g,F,w,d,i){
 const R=rng(7623+i*31);
 for(let side of [-1,1]){
    for(let cross of [false,true]){
       const extent=(cross?w:d)*.5,segments=ceil(2*extent/.842);
       const axis=(cross?d:w)/2;
       let last;
       for(let j=0;j<=segments;j++){
          const s=j/segments,r=.137*sin(19*s+i)+.106*cos(44*s)+.18*R();
          const u=(2*s-1)*(extent-(cross?.899:1.175));
          const at=(v,h)=>cross?F.p(u,road+h,side*(axis+v)):F.p(side*(axis+v),road+h,u);
          const section=[at(cross?-1.784+r:-.706,.048),at(cross?-.286+r:.146+r*.18,.159+.103*R()),
             at(.318+r,.123+.118*R()),at(.979+2.8*r,-.004)];
          if(!cross)section[0]=at(-.078,.102);
          const c=i%2?0x88964c:0x759452;
          if(last)for(let k=0;k<3;k++){
             const p=[last[k],section[k],section[k+1],last[k+1]];
             g.polygon(cross===(side>0)?p.reverse():p,linear(c,.833+.192*R()),28)
          }
          last=section
       }
    }
 }
}
export function beds(far,plot,id){
 const [x,z,w,d,a,k]=plot;
 const R=rng(31051+id);
 const [earth,green,tip,,H,space]=crops[k];
 const {F,lines}=rows(plot,space);
 const soil=frame(x,z,a);
 uncut(far,soil,w,d,id);
 soil.box(far,0,road+.021,0,w-1.72,.034,d-1.72,earth,loam);
 // The shallow channel runs inside the field edge. Breaks at the
 // headlands leave crossing places for people on the footpaths.
 for(let side of [-1,1]){
    const u=(w*.5-.44)*side;
    soil.box(far,u,road+.044,0,.61,.008,d-4,0x625539,loam);
    soil.box(far,u,road+.053,0,.32,.016,d-4,0x445345,1);
    for(let s of [-1,1])soil.box(far,u+.267*s,road+.089,0,.133,.104,d-4,0x78844e,28)
 }
 for(let [s,t0,t1] of lines){
    const w=space*(k===1?.461:.396),m=.86+.23*R();
    const n=ceil((t1-t0)/3.879),height=H*m*.485;
    const top=mix(green,tip,.44+.17*R());
    let last;
    for(let i=0;i<=n;i++){
       const z=t0+(t1-t0)*i/n;
       const h=road+height*(.785+R()*.346);
       const row=[[-w,.035],[-w*.51,h-road-.058],[w*.41,h-road],[w,.034]].map(([x,y])=>F.p(s+x,road+y,z));
       if(last)for(let j=0;j<3;j++){
          far.polygon([last[j],row[j],row[j+1],last[j+1]],j===1?top:linear(green,j?.783:.841),63)
       }
       if(i===0||i===n)far.polygon(row,green,63);
       last=row
    }
 }
 return lines.length
}
function pathsOnPlain(g){
 const roads=[];
 for(let [j,line] of paths.entries()){
    const path=thread(line,false),r=j===0?2.741:j===4?1.764:1.103;
    const Y=road+.044+(j%6)*.003;
    strip(g,path,-r-.25,r+.25,Y-.015,0xa79b69,loam);
    strip(g,path,-r,r,Y,j===0?0xbfa67c:0xbaa174,loam);
    if(j===0||j===4)for(let s of [-1,1]){
       strip(g,path,s*.711-.162,s*.711+.162,Y+.007,0xa7906a,loam)
    }
    roads.push(path)
 }
 return roads
}

// Pears trained against wire. Low, alternating boughs draw an aisle, leaving
// gaps at head height to see the tower through the trees from the lane.
function orchard(p){
 const set=building(p,frame(-1017,-112,-.131),'pears','old',road+.039);
 const q=part(set),R=rng(7088);
 const woodTone=0x64472e;
 let trees=0;
 for(let i=0;i<9;i++){
    const x=i*5;
    q.box(x,.003,14,2.274,.012,32,0x778442,28);
    for(let z of [-2,30]){
       q.post(x,0,z,2.509,.062,0x78563b,0,7,.05);
       q.post(x,2.509,z,.034,.052,0xbb8b5c,0,7,.049);
       for(let h of [.76,1.61,2.39])q.post(x,h-.023,z,.046,.065,0x514539,bronze,8);
       q.stop(x,z,.17,.17,'梨架')
    }
    for(let y of [.76,1.61,2.39])q.line([x,y,-2],[x,y,30],.011,0x81745c,bronze,4);
    for(let j=0;j<8;j++){
       let z=j*4;
       const t=q.sub(x+.17*R()-.1,z);
       // Use the same wind, shade, branch shadows and distant foliage as
       // the street trees. The fruit is set on short, trained side spurs.
       const m=.251+R()*.043;
       p.elm.add(t.F.x,t.F.z,m,0,t.Y,1.184,i===5&&j===0?.523:.706);
       if(m<=.27)t.stop(0,0,.337,.31,'梨树');
       for(let k=0;k<9;k++){
          const a=2.39996*k+R()*.573,v=.716*cos(a),u=1.033*sin(a);
          const y=1.286+k*.119+.284*R();
          t.line([0,y-.369,0],[v*.77,y+.098,u*.77],.029,woodTone,0,5,.009);
          t.line([v*.77,y+.098,u*.77],[v,y+.013,u],.012,woodTone,0,5,.006,t.tiny);
          for(let r of [-1,1])leaf(t,v,y+.081,u,a+.78*r,.197,.062,.079,0x74903b);
          fruit(t,v,y-.063,u,.067,R()<.918?pear:0xd48a39,6,t.tiny,true);
          if(R()>.66)fruit(t,v+.129,y-.086,u+.043,.059,pear,6,t.tiny,true)
       }
       trees++
    }
 }
 picking(q);
 set.finish(410);
 return trees
}

export function fields(p){
 const g=new Draw('Sunnybank · ridges, headlands and pear trees');
 const plan=p.farm={paths:pathsOnPlain(g)};
 ripening(p,crops);
 plan.rows=plots.map((plot,id)=>beds(g,plot,id));
 plan.pears=orchard(p);
 p.add(g,{role:'sunnybank',layer:false,cast:false,cut:2640});
 // The poplars begin well beyond the public path. Leave generous breaks
 // for the road to the shed, the public gate and the view from the field.
 const R=rng(3467);
 for(let [x,z,n,dx,dz] of [
    [-923,-170,5,-1.1,-9.7],[-963,-147,3,-7.64,.17],
    [-1003,-161,8,-11.739,1.28],[-1099,-181,6,.17,-12.7]
 ]){
    for(let i=0;i<n;i++){
       const scale=1.277+.552*R();
       p.elm.add(x+i*dx+R(),z+i*dz+.67*R(),scale,1,road+.013,1.086,.69+R()*.163)
    }
 }
 for(let [x,z,m] of [[-905,-147,1.01],[-1004,-128,1.16],[-970,-127,.88],[-918,-132,.86],[-964,-250,.717],[-1008,-244,1.12]]){
    p.elm.add(x,z,m,0,road+.013,1.09)
 }
 const set=building(p,frame(-980,-160),'hedges','old',road+.032),root=part(set);
 for(let [x,z,l,a] of [
    [-1040,-163,61,.103],[-902,-143,32,-.06],
    [-902,-178,29,0],[-953,-233,28,-.12],
    [-963,-211.48,38,0],[-961,-136,19,PI/2],[-925,-253,39,0],
    [-1084,-125,34,PI/2],[-1001,-211,35,PI/2]
 ]){
    hedgerow(root.sub(x+980,z+160,a),l,.876+.19*R(),floor(R()*21399))
 }
 set.finish(677)
}
