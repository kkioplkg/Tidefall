import * as T from 'three';
import {linnStreet,junction} from './paved-streets.js';
import {road as Y,link,banks,gauge,route,meridian as M} from './layout.js';
import {Draw,frame,chord,oct,solid,grass,linear,rng,slate,pave,street,wood,bronze,glow,edgeLoop} from './mesh.js';
import {centre,lineDist,nearWalk} from './fabric.js';
const {sin,cos,abs,atan2,hypot,floor,ceil,max,min,round,PI}=Math;
const paving=0xa59a88,sand=0xc8ae89,iron=0x363d3b,stone=0x887769,bitumen=0x4c4e53;
const paints=[0xe6d1a4,0xa2947e,0x9c8a64];
export const causeway=[
 [96.9,16.7],[96,-11.26],[95.34,-81.08],[94.2,-131.86],[92.8,-180.46],[93.11,-223.89],
 [92.18,-258.26],[87,-300],[79,-352],[64,-406],[38.36,-466],[5,-517],[-24.94,-555.21],
 [-64.52,-603.2],[-97.21,-645.75],[-142.2,-691.52],[-176.2,-726.17],[-221.5,-776.4],
 [-258.67,-816.58],[-288.28,-863.64],[-303.26,-903.18],[-305.22,-947.28],[-310.11,-986.43],
 [-320.96,-1013.24],[-337.47,-1025.93],[-380.812,-1027.15]
];
export const rim=[
 [-418.65,-970.91],[-399.39,-977.38],[-386.77,-1014.4],[-359.11,-1043.91],
 [-321.5,-1068.17],[-305.88,-1108.4],[-301.19,-1149.1]
];
export function thread(P,smooth=true){
 const T0=P.map(([x,z])=>new T.Vector3(x,0,z)),curve=new T.CatmullRomCurve3(T0,false,'centripetal');
 const length=curve.getLength(),N=max(2,ceil(length/5.884));
 const D=smooth?Array.from({length:N+1},(_,j)=>{const t=curve.getPointAt(j/N);return [t.x,t.z]}):P;
 const sections=[],values=[];
 let s=0;
 for(let [i,[x,z]]of D.entries()){
    let u=D[max(0,i-1)],v=D[min(i+1,D.length-1)];
    let L=hypot(v[0]-u[0],v[1]-u[1]);
    if(i)s+=hypot(x-D[i-1][0],z-D[i-1][1]);
    const angle=atan2(-(v[1]-u[1]),v[0]-u[0]);
    sections.push({...frame(x,z,angle),s});values.push(s)
 }
 function at(t){
    let j=1;
    while(j<values.length-1&&values[j]<t)j++;
    const a=sections[j-1],b=sections[j],k=(t-a.s)/max(.00001,b.s-a.s);
    const turn=atan2(sin(b.a-a.a),cos(b.a-a.a));
    return frame(a.x+(b.x-a.x)*k,a.z+(b.z-a.z)*k,a.a+turn*k)
 }
 return {sections,at,len:s,values,pts:D}
}
export function strip(g,path,minW,maxW,y,c,k,span=0,end=path.len){
 let {sections:s,at}=path;
 let a=at(span),p=span;
 const lay=(b,q)=>{
    const i=[a.p(0,y,minW),a.p(0,y,maxW),b.p(0,y,maxW),b.p(0,y,minW)];
    if(path.clip)for(let j=0;j<4;j++)path.clip(i[j],j<2?p:q);
    g.polygon(i,c,k,0,[[minW,p],[maxW,p],[maxW,q],[minW,q]]);
    a=b;p=q
 };
 for(let j=1;j<s.length-1;j++)if(s[j].s>span&&s[j].s<end)lay(s[j],s[j].s);
 lay(at(end),end)
}
export function avenues(p){
 const R=rng(8156),V=p.urban,clear=(x,z,r)=>V.circle(x,z,r,false);
 const g=new Draw('Quayside · cross streets'),d=new Draw('Linn · swept kerbs and drains'),edges=new Draw('Embankment · slab walk');
 const spots=[],links=[],transit=[];
 // Maintain a clear walkway against both rails. The edge bands terminate at
 // actual quays; the material axes rotate along with the normal of the bend.
 for(let sign of [1,-1]){
    const side=gauge.filter(a=>a[0]>=-374&&a[0]<=1827).map(q=>[q[sign===1?2:1],-q[0]]);
    for(let prior of [0,1]){
       const run=thread(side.filter(([x,z])=>prior===0?z<=.1:z>=17.99),false);
       const a=sign>0?[.032,.558,.671,1.11,3.919,4.049,4.821,5.13]:[-6.12,-5.814,-5.12,-4.973,-1.367,-1.126,-.625,-.061];
       const tint=[stone,0x564e4a,0xada091,0xb09e85,0x776659,0x9d9483,0x635848];
       const strips=(start,end)=>{
          for(let j=1;j<a.length;j++)strip(edges,run,a[j-1],a[j],Y+.032,tint[j-1],j===4?24:4,start,end)
       };
       // The lower garden path replaces the raised esplanade in the bend.
       if(sign<0&&prior===0){
          const first=run.sections.find(q=>-q.z>=123.72);
          const last=run.sections.find(q=>-q.z>=447.61);
          strips(0,first.s);strips(last.s,run.len)
       }else strips(0,run.len)
    }
 }
 // Short bands on the old iron bridge. They lead toward the apartment entrance.
 const [west,east]=banks(0),spanMid=(west+east)*.5;
 for(let z of [1.117,4.312,13.721,16.486]){
    for(let k of [-.18,.18])edges.box(spanMid,Y+.021,z+k,east-west,.037,.088,0x745e4c,bronze)
 }
 for(let i=0;i<3;i++)edges.box(spanMid,Y+.017,8.93+(i-1)*.331,east-west,.047,i===1?.318:.124,i===1?0x725942:0x51423a,slate);
 const exposed=(x,z,w)=>{
    const [l,r]=banks(z);
    if(x-w<r&&x+w>l)return false;
    const [s,h]=link.uv(x,z);
    return s< -w||s>link.len+w||abs(h)>link.half+w
 };
 function road(pts,h=3.721,kind=0,radius=1,opt={}){
    let path=thread(pts,radius>0);
    const old=kind===0,main=kind===1,tram=kind===2,shared=kind===3;
    const A=Y+.067+(links.length%7)*.0051;
    links.push({path,pts:pts,half:h,kind});
    const f=shared?0x868075:old?0x716d67:main?0x484e55:0x5b5d5e;
    const avenue=pts===causeway;
    // Clipping belongs to the surface only. Keep the network and
    // vehicle trajectories on their original metric paths.
    const surface=avenue?path:junction(links[0].path,path,links.length-1);
    if(avenue)linnStreet(g,d,path,A,strip);
    else{
       strip(g,surface,-h-.194,h+.194,A-.008,0x736b60,4);
       strip(g,surface,-h,h,A,f,old||shared?24:51)
    }
    for(let s of [-1,1]){
       if(!avenue)for(let [w,k,col]of [[h+.043,.29,0xb39f82],[h-.246,.194,0x5b534c],[h-.693,.088,0xd9caa8]]){
          strip(g,surface,w*s-k*.5,w*s+k*.5,A+.0081,col,4)
       }
       if(!shared)for(let q=1.413;q<path.len-1.13;q+=11.147){
          const F=path.at(q);
          for(let j=0;j<6;j++)F.box(d,j*.0588,A+.035,s*(h-.229),.037,.019,.196,iron,bronze)
       }
    }
    if(main||tram){
       for(let t=2;t<path.len-3;t+=8.82)strip(d,surface,-.049,.049,A+.0096,0xddd6c2,0,t,t+2.791)
    }else if(!shared&&!avenue){
       strip(g,surface,-.629,.629,A+.006,0x8b8174,4);
       for(let s of [-1,1])strip(g,surface,s*.532-.044,s*.532+.044,A+.014,0xddbd8f,3)
    }
    if(!shared)for(let j=0;j<(opt.cross||[]).length;j++){
       let at=opt.cross[j];if(at<0)at=path.len+at;
       const F=path.at(at);
       for(let i=-floor((h-.83)/.781);i<=floor((h-.83)/.781);i++)F.box(d,0,A+.021,i*.781,3.163,.021,.402,old?0xbeae95:0xe2d5b9,4);
       for(let i of [-1,1])F.box(d,i*2.863,A+.018,i*.45*h,.153,.022,h*.867,0xcdbfa4,4)
    }
    const step=opt.step||19.73;
    for(let s of [-1,1]){
       for(let t=8+(s+1)*2.19;t<=path.len-7;t+=step+R()*3.912){
          const F=path.at(t);
          const [x,z]=F.at(0,s*(h+(old?1.742:2.282)));
          if(!exposed(x,z,2.4)||!clear(x,z,1.376)||nearWalk(x,z,2.19))continue;
          spots.push({x,z,F:frame(x,z,F.a+(s>0?PI:0)),s,type:old?0:shared?2:1,angle:F.a,step:t});
       }
    }
    if(opt.traffic)transit.push({...path,h,kind});
    return path
 }
 const drive=road(causeway,3.418,0,1,{cross:[26.4,145.73,207.061,358.1,568.173,712.84,923.5,-52.1],traffic:true});
 // The old shore lies outside the business district. Its side streets never
 // require a walking player to cross the river to reach the tower.
 road([[96.77,17.516],[130.1,17.419],[163.8,17.74],[191.4,17.686],[207,11.91]],3.112,0,1,{step:23.51,cross:[12]});
 for(let [x,z,w,L] of [[94.1,-132.417,1.521,52.24],[93.1,-187.96,2.28,62.3],[92.231,-272.64,2.544,82],[85,-342.8,2.112,96.84],[61,-421,2.781,128.14]]){
    road([[x,z],[x+L,z-1.389]],w,3,0,{step:18.63})
 }
 road([[185.718,17.66],[180.233,-124.548],[182.226,-249.84],[176.81,-367.81],[194.11,-491.121],[194.62,-599.01],[173.41,-703.66],[158.89,-781.4]],4.543,1,1,{cross:[76,149,204,287,439,504,604,731],traffic:true});
 road([[173.15,-703.68],[126.87,-638.926],[92.479,-602.61],[46.13,-554.69],[18.94,-550.33],[-4.154,-528.17]],3.531,0,1,{cross:[48.1,177.6],traffic:true});
 road([[-68,-608],[1.553,-663.44],[40.813,-705.53],[91.38,-743.88],[139.468,-758.35],[165.17,-759]],4.38,1,1,{traffic:true});
 road([[-274.31,-849.82],[-223.34,-858.78],[-150.45,-845.16],[-116.89,-827],[-88.736,-785.182],[-60.739,-734.76],[-21.711,-690.21],[-4.63,-661.2]],4.143,1,1,{cross:[63,133,229],traffic:true});
 road([[-305,-929],[-285.638,-961.27],[-271.961,-977.614],[-219.23,-980.1],[-183.131,-984.453]],3.836,1,1);
 road([[-308.94,-999.88],[-307.987,-1042.13],[-306.917,-1086.114],[-277.104,-1100.317],[-185.799,-1092.114],[-142.17,-1091.52]],4.64,1,1,{cross:[37,84,131],traffic:true});
 road([[-307.722,-1076.731],[-339.193,-1069.271],[-380,-1069.78],[-405.427,-1092.174],[-412.65,-1101.212]],3.184,3,1);
 road([[-375.112,-1071.63],[-386.291,-1033.48],[-391.28,-981],[-382.123,-940.051],[-354.645,-898.544],[-304.3,-883.114]],3.844,1,1,{cross:[29.4,77.21,112.67],traffic:true});
 road([[-414.23,-947.773],[-388.128,-964.14]],1.59,3,1);
 road([[-415.38,-1048.14],[-463.28,-1035.342],[-466.61,-1005.74]],2.66,3,1);
 road([[-432.536,-1126.14],[-458.33,-1126.416],[-486.43,-1127.61],[-522.684,-1133.98]],3.09,1,1);
 road([[-432.52,-1126.43],[-435.115,-1173.029],[-437.713,-1230.96],[-397.514,-1267.244],[-265.615,-1268.56],[-242.71,-1233.565],[-227.54,-1133.33],[-263.117,-1100.76]],4.144,1,1,{cross:[64.74,128.968,209.714,279],traffic:true});
 for(let l of links)V.keep(l.path.pts,l.half+.381);
 // The outer grid is only retained where the street serves a developed plot.
 const streets=new Map();
 for(let t of p.wards){
    let {i,j}=t;
    for(let k of [-1,1]){
       let x=i+.5*k,z=j+.5*k;
       streets.set(x+'/'+j,[centre(x,j-.5),centre(x,j+.5)]);
       streets.set(i+'/'+z,[centre(i-.5,z),centre(i+.5,z)])
    }
 }
 const sorted=[];
 for(let [a,b]of streets.values()){
    const l=chord(a,b);
    let valid=true;
    for(let j of [.112,.319,.51,.771,.922]){
       const [x,z]=l.at(l.len*j);
       if(!exposed(x,z,6.57)||!clear(x,z,2.638)){valid=false;break}
    }
    if(!valid)continue;
    let k=R()<.282?4.68:3.257;
    g.beam(a,b,Y+.029,.067,k*2+.583,0x706b67,slate);
    g.beam(a,b,Y+.036,.065,k*2,0x555457,51);
    if(k>4)g.beam(a,b,Y+.059,.034,.132,0xc2b596,4);
    sorted.push([a,b,k]);
    if(R()>.154)for(let i=1;i<=4;i++){
       const u=l.len*(i-.61)/4;
       const s=i%2?1:-1;
       let [x,z]=l.at(u,s*(k+1.86));
       if(!exposed(x,z,3.3)||nearWalk(x,z,7.11))continue;
       if(clear(x,z,1.99))p.starts.push([x,z,5.886+R()*6.565]);
       if(i===1||i===4){
          const q=l.p(u+5,Y+5.313,s*(k+.9));
          p.streetLights.push([...q,i===1?0xffbc71:0xffd79a,11.82,7.153,0,.096]);
          g.box(...q,.432,.153,.214,linear(0xffcd74,2.691),glow,l.a);
          const B=l.at(u+5,s*(k+.9));g.box(B[0],Y+2.66,B[1],.161,5.34,.161,iron)
       }
    }
 }
 for(let [a,b,w]of sorted)V.keep([a,b],w+.224);
 p.add(g,{role:'streets',cast:false,layer:false});p.add(d,{role:'ironwork',cut:215,cast:false,layer:false});
 p.add(edges,{role:'kerb',cast:false,layer:false});
 p.boulevard={drive,spots,links,transit,sorted}
}

