import {pi,tau,S,cs,sn,ease,mix,mul,blend,path,cycle,glaze,lacquer,wood,loaf,patty,produce,
 berry,waffle,matte,porcelain,teal,leaf} from './supper-craft.js';
import {signs} from './supper-print.js';

// Food profiles have individual colours and a closed, shared seam. The
// cross-sections are deformed in three dimensions, including their edges.
function loft(h,n,profile,material,shape,colour){
 const rows=profile.length,base=h.v.length/3;
 for(let j=0;j<n;j++){
   const t=tau*j/n;
   for(let i=0;i<rows;i++){
     const [r,y,c]=profile[i];
     const p=shape(r,y,t,i);
     const k=colour?colour(c,i,j,p):c;
     const a=h.point(p,k,material),b=base+((j+1)%n)*rows+i;
     if(i!==0)h.f.push(a-1,b-1,b,a-1,b,a);
   }
 }
}
function brioche(h,rng){
 const profile=[
  [.0001,.062,0xaa4818],[.018,.0617,0xbf531b],[.035,.0597,0xcf5b19],
  [.051,.0547,0xd56e24],[.065,.0477,0xde7422],[.073,.0399,0xe98324],
  [.078,.03,0xf09e3f],[.0806,.0237,0xfbb24f],[.081,.0154,0xffbb5b],
  [.0798,.0064,0xfec26c],[.075,.0014,0xe49f4f],[.068,0,0xd7994d],[.0001,0,0xb76a28]
 ];
 const side=(t,r)=>1+.013*sn(t*3.1)+.012*cs(t*7)+.006*sn(t*13.736+42*r);
 const crown=(r,t,y)=>y+r*(.017*sn(3*t+.544)+.013*sn(11*t-1.644)+.006*sn(19*t-37*r));
 loft(h,63,profile,loaf,(r,y,t)=>{
   const u=r*side(t,r);return [u*cs(t),crown(r,t,y),u*sn(t)];
 },(c,i,j)=>mul(c,.909+.079*sn(j*.721+i*.423)+rng()*.144));
 // Sesame kernels sit tangent to the bun at the sampled profile radius.
 const points=[];
 for(let j=0;j<162;j++){
   const t=tau*rng(),r=.074*Math.sqrt(rng());
   const x=r*cs(t),z=r*sn(t);
   if(points.some(([u,v])=>(x-u)**2+(z-v)**2<.0000157))continue;
   points.push([x,z]);
   let k=0;
   while(k<profile.length-2&&profile[k+1][0]<r)k++;
   const [r0,y0]=profile[k],[r1,y1]=profile[k+1];
   const slope=(y1-y0)/(r1-r0),y=crown(r,t,y0+(r-r0)*slope);
   const orient=rng()*pi;
   const W=.00061+rng()*.00037,L=.00141+.00088*rng();
   const col=blend(0xffd185,0xffedbe,rng());
   const make=(u,v,height)=>{
     const a=u*cs(orient)+v*sn(orient),b=-u*sn(orient)+v*cs(orient);
     return [x*side(t,r)+a,y+height+slope*(a*cs(t)+b*sn(t))+.00038,z*side(t,r)+b];
   };
   const outline=cycle(6,a=>make(cs(a)*L,sn(a)*W*(1-.289*cs(a)),0));
   const top=make(-.0004,0,.00061),bottom=make(0,0,-.00056);
   for(let i=1;i<outline.length;i++){
     h.tri(top,outline[i],outline[i-1],col,matte);
     h.tri(bottom,outline[i],outline[i-1],mul(col,.7),matte);
   }
 }
}
function lettuce(h,rng,r,y,phase){
 for(let j=0;j<8;j++){
   const v=tau*j/8+phase,a=v-.632,b=v+.621;
   const w=.943+.099*rng();
   const pt=(u,t)=>{
     const angle=mix(a,b,t)+.176*(1-u),u0=.36+.64*u;
     const leaf=.76+.251*sn(t*pi);
     const edge=u0*u0;
     const radius=r*w*u0*leaf+.00241*sn(t*34+v)*edge;
     const raised=.00211*sn(4*v+8*t)+.00373*sn(26*t+v)*edge+.00182*sn(57*t-5*v);
     const drop=u>.7?.00413*cs(v*5.319+t*18)*(u-.7)/.3:0;
     return [radius*cs(angle),y+raised+drop-.0036*u+.0049*sn(pi*u),radius*sn(angle)];
   };
   const colour=j%3?0x7ba529:0x65962d;
   const range=[0,.25,.519,.727,.832,.928,.97,1];
   const start=h.v.length/3;
   for(let k=0;k<=24;k++){
     const t=k/24;
     for(let n=0;n<range.length;n++){
       const u=range[n];
       const edge=ease((u-.6)*2.46);
       const c=blend(mul(colour,.659+.137*sn(t*31+v)),0xbecd47,edge*.841);
       const p=pt(u,t);
       const i=h.point(p,c,produce);
       if(k>0&&n>0){
         const back=i-range.length;h.f.push(i,i-1,back-1,i,back-1,back);
       }
     }
   }
   for(const t of [.29,.537,.79]){
     const a=pt(.551,t),b=pt(.951,t),c=pt(.55,t+.057);
     a[1]+=.0009;b[1]+=.0009;c[1]+=.0009;
     h.tri(a,b,c,0xb6cb61,produce);
   }
 }
}
function beef(h,rng,y,phase){
 const profile=[[.051,-.001,0x4b2416],[.071,0,0x632d12],[.077,.0023,0x6f2c12],[.081,.006,0xaa4c23],
 [.0814,.011,0x582312],[.0804,.017,0x83421d],[.077,.022,0x9b5228],[.051,.021,0x592413],[.003,.02,0x371808]];
 loft(h,79,profile,patty,(r,v,t,j)=>{
   const radius=r+.00214*sn(t*9+phase)+.0014*cs(t*16+j*.73)+.00173*(rng()-.5);
   return [radius*cs(t),y+v+.00148*sn(t*6.41+phase*5)+.00266*(rng()-.5),radius*sn(t)];
 },c=>mul(c,.47+.821*rng()));
 // Crispy edge fragments catch the light only on the outer rim.
 for(let k=0;k<53;k++){
   const a=rng()*tau,r=.0805+.00256*sn(phase+9*a),h1=y+.0025+rng()*.017;
   const x=r*cs(a),z=r*sn(a),v=.00159+rng()*.00214;
   const out=[x+v*cs(a),h1,z+v*sn(a)];
   const c=mul(k%3?0x814021:0xb05921,.516+.852*rng());
   const edge=cycle(5,t=>[x+v*sn(a)*cs(t),h1+v*sn(t),z-v*cs(a)*cs(t)]);
   for(let i=0;i<5;i++)h.tri(edge[i],edge[i+1],out,c,patty);
 }
}
function cheddar(h,y,angle,c){
 // A soft, square slice with four unequal overhanging corners. The edge
 // curls down around the meat and thickens below the melting point.
 const section=(t,u)=>{
   const norm=Math.pow(Math.pow(Math.abs(cs(t)),22)+Math.pow(Math.abs(sn(t)),22),-1/22);
   const r=.076*norm*u,drop=ease((r-.075)/.031);
   const rr=r-Math.max(0,r-.083)*.789;
   const a=t+angle,height=y+.0025*sn(4*t)-drop*(.0241+.0063*sn(3.34*t+angle));
   return [rr*cs(a),height,rr*sn(a)];
 };
 const outline=cycle(76,t=>[0,.527,.713,.851,.937,.995,1].map(u=>section(t,u)));
 h.skin(outline,c,glaze);
 h.skin(outline.map(pts=>{
   const [x,v,z]=pts.at(-1);
   return [[x,v,z],[x,v-.0022,z],[x*.993,v-.0024,z*.993]];
 }),mul(c,.83),glaze);
}
function tomato(h,x,y,z,r){
 const colors=[0xad2013,0xfc2e13,0xc91e11,0xf75028];
 h.turn(x,y,z,[[r*.8,-.004],[r*.97,-.004],[r,-.002],[r,.002],[r*.961,.004],[.001,.004]],colors[1],berry,29);
 h.ring(x,y+.004,z,r*.82,.00221,colors[0],berry,21,5);
 for(let j=0;j<6;j++){
   const a=tau*j/6;
   h.orb(x+.57*r*cs(a),y+.004,z+.57*r*sn(a),.0062,colors[3],berry,8,.21,1.336);
 }
}
export function melt(h,rng){
 // Layers overlap slightly, as compressed by the weight of the crown.
 h.turn(0,0,0,[[.002,.001],[.068,.001],[.075,.004],[.079,.012],[.079,.018],[.074,.024],[0,.024]],
  0xe89543,loaf,41);
 h.turn(0,0,0,[[.073,.02],[.075,.023],[.071,.025],[.001,.026]],0xe4a95f,loaf,41);
 lettuce(h,rng,.096,.025,-.45);
 beef(h,rng,.028,.737);
 cheddar(h,.05,.37,0xe98115);
 beef(h,rng,.0526,1.63);
 cheddar(h,.075,.958,0xffb71f);
 for(let j=0;j<3;j++){
   const a=.416+j*tau/3;tomato(h,.038*cs(a),.079+j*.0015,.038*sn(a),.044);
 }
 for(let j=0;j<4;j++){
   const a=1.313+j*tau/4,x=.043*cs(a),z=.043*sn(a);
   h.ring(x,.088+j*.00039,z,.033,.00375,0x9f5276,produce,20,6);
   h.ring(x,.088+j*.00039,z,.029,.0024,0xefd6db,produce,20,5);
 }
 lettuce(h,rng,.086,.093,.152);
 h.at(-.002,.094,.001,.247,()=>brioche(h,rng));
 h.at(.009,.139,-.006,.243,()=>{
   h.cylinder(0,.036,0,.0014,.103,0xcd9958,wood,8);
   h.cushion(.0181,.065,0,.036,.032,.003,.005,.0007,teal,lacquer,3,'z');
   h.label(.0177,.065,.0016,.031,.031,signs.brand,1.26);
 },1,0,-.133);
}
function griddle(h,rng,r,y,j){
 const profile=[
   [.0001,.0,0x955522],[r*.839,.001,0xa06125],[r*.978,.004,0xd98f42],
   [r,.009,0xeeb667],[r*.994,.014,0xf2c77c],[r*.96,.018,0xeeb66e],
   [r*.883,.02,0xc37532],[r*.769,.0205,0xc47127],[r*.489,.0206,0xbe681f],[.0001,.0204,0xce7626]
 ];
 loft(h,49,profile,waffle,(d,dy,t,i)=>{
   const rr=d*(.984+.014*sn(t*4+.753*j)+.0071*cs(11*t+.488*j)+.01*rng());
   return [rr*cs(t),y+dy+.0017*sn(t*2.864+3.17*j)*d/r,rr*sn(t)];
 },c=>mul(c,.921+.171*rng()));
}
function syrup(h){
 const pool=cycle(71,t=>{
   const radius=.064+.0061*sn(4*t+.366)+.0034*sn(11*t);
   return [0,.66,.931,.985,1].map((u,j)=>{
     const r=radius*u;
     return [r*cs(t),.0787-.0022*u**6-(j===4?.002:0),r*sn(t)];
   });
 });
 h.skin(pool,0xac3910,glaze);
 // Every stream crosses the top edge before falling. Follow the outer
 // profile of the stack instead of using the radius of the top pancake.
 for(const [i,a] of [.377,1.101,1.876,3.182,4.417,5.287].entries()){
    const tail=[.033,.071,.031,.047,.019,.064][i],bottom=.074-tail;
    const r=.0814+.0045*tail/.071;
    const section=[[.051,.0788,.149],[.066,.0786,.138],[.076,.0771,.117],
      [.0803,.074,.096],[.0819,.069,.088],[.0825,.064,.069],
      [r-.0004,.063+(bottom-.063)*.61,.048],[r,bottom+.003,.038],[r,bottom,.045]];
    h.skin(section.map(([radius,y,width],j)=>path(8,t=>{
      const w=t*2-1,b=a+w*width+.017*sn(j*.836+i),f=1-w*w;
      const rr=radius+f*(j>2?.0028:.0001)-.005*w*w*ease((j-2)/2);
      return [rr*cs(b),y+f*(j>2?.0003:.0016),rr*sn(b)];
    })),i%2?0x9a320a:0xb64512,glaze);
    h.orb(r*cs(a),bottom,r*sn(a),.0041,0x9f370d,glaze,12,1.277,1);
 }
 h.orb(.039,.003,.081,.026,0xad3d0a,glaze,17,.09,.681);
}
function strawberry(h,x,y,z,a,scale=1){
 h.at(x,y,z,a,()=>{
   // Halved fruit with a pale heart, inset rim and seed dimples on the skin.
   const layers=[[-.024,.001],[-.015,.008],[-.002,.014],[.009,.0175],[.017,.016],[.022,.011],[.023,.002]];
   h.skin(path(15,t=>layers.map(([v,r])=>[r*cs(t*pi),v,-r*sn(t*pi)])),0xe5271c,berry);
   h.skin(layers.map(([v,r])=>[[-r,v,.0003],[r,v,.0003]]),0xff5031,berry);
   h.skin(layers.map(([v,r])=>[[-r*.792,v,.00051],[r*.792,v,.00051]]),0xfa7953,produce);
   h.skin(layers.map(([v,r])=>[[-r*.309,v,.00065],[r*.309,v,.00065]]),0xffdaac,produce);
   for(let j=1;j<6;j++)for(let s of S){
     const [v,r]=layers[j],q=r*.877*s;
     h.tri([q-.0008,v,.00069],[q+.0008,v,.00069],[q,v-.002,.00078],0xffbd62,produce);
   }
   for(let j=0;j<5;j++){
     const q=j*tau/5;
     h.tri([-.004,.02,0],[.004,.02,0],[.013*cs(q),.024,.012*sn(q)],0x6a9433,produce);
   }
 },scale,-.47,.449);
}
function blueberry(h,x,y,z,r){
 h.orb(x,y,z,r,0x423466,berry,12,.978,1.027);
 h.cylinder(x,y+r*.937,z,r*.39,r*.136,0x19192d,berry,7);
 h.ring(x,y+r*.948,z,r*.381,r*.09,0x68486e,produce,9,4);
}
export function stack(h,rng){
 for(let j=0;j<4;j++){
   const x=.0021*sn(j*2.46),z=.0027*cs(j*3.197);
   h.at(x,0,z,.81*j,()=>griddle(h,rng,.083-.0018*j,.01855*j,j));
 }
 syrup(h);
 h.at(-.034,.082,.018,-.19,()=>h.cushion(0,0,0,.038,.011,.031,.006,.004,0xffca68,glaze,4));
 // Piped cream spirals upward and narrows at the tip.
 const spiral=t=>{
   const r=.024*(1-t)**.78;
   return [.013+r*cs(t*17.81+.73),.085+.044*t+.013*t**7,-.018+r*sn(t*17.81+.73)];
 };
 const rows=path(62,t=>{
   const p=spiral(t),r=.0143*(1-.46*t)*(1-ease((t-.841)/.168));
   return cycle(13,a=>{
     const b=t*17.81+.73+.19,rr=r*(1+.132*cs(a*6+1.19*t));
     return [p[0]+rr*cs(b)*cs(a),p[1]+rr*sn(a),p[2]+rr*sn(b)*cs(a)];
   });
 });
 h.skin(rows,0xffefca,glaze);
 for(const [x,y,z,a,s] of [[.042,.096,.012,-.652,.932],[-.04,.096,-.021,.576,1.01],
   [.092,.021,.027,.187,.937],[-.087,.018,.07,1.527,1.11],[-.06,.018,.091,.517,.838]]){
   strawberry(h,x,y,z,a,s);
 }
 for(const [x,y,z,r] of [[.013,.09,.042,.012],[.032,.09,.04,.011],[.049,.091,-.023,.011],
   [.041,.103,-.013,.009],[.029,.093,-.043,.009],[-.018,.089,-.042,.011],
   [.084,.011,.057,.009],[-.092,.012,.019,.012],[-.08,.014,.03,.009],[.063,.011,.074,.011]])blueberry(h,x,y,z,r);
 for(let j=0;j<170;j++){
   const a=tau*rng(),r=.088+.031*rng(),x=r*cs(a),z=r*sn(a);
   const y=.002+Math.max(.0,r-.099)*.231,d=.00038+.00091*rng();
   h.tri([x-d,y,z-d],[x,y+.00063,z+d],[x+d,y,z],porcelain,matte);
 }
}
