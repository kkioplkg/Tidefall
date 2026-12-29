import {Press,optic,safety,lit,metal,timber,paving,clear,light,grate,ink,slate,iron,tin,ivory,brass,copper,pearl,blue,either} from './north-engine.js';
import {sign} from './north-type.js';
import {summit,skyPier} from './waterfront-plan.js';
const {PI,hypot,cos,sin,abs,max}=Math;
const gold=0xffca76,wood=0x884d36;
const mix=(a,b,k)=>a+(b-a)*k;
const link=([x,z],[u,v],k)=>[mix(x,u,k),mix(z,v,k)];
export function highPier(kit){
  const H=summit.y,{x,base,bend,tip,w,edge}=skyPier;
  const h=new Press(),g=new Press(),d=new Press();
  const top=(A,B,C,D,c,k,y=H-.004,mesh=h)=>mesh.plane(...[A,B,C,D].map(([x,z])=>[x,y,z]),c,k);
  // The outward walk is one level. Two glulam side decks flank a slit
  // of glass over the train and the lower gallery. Cables are below foot.
  const panels=16,len=(base-bend)/panels,bevel=.848;
  for(let i=0;i<panels;i++){
    const z=base-len*(i+.5);
    for(const s of either){
       const u=x+s*(w+bevel)*.5;
       h.box(u,H-.255,z,w-bevel,.502,len+.004,i%3?0x654138:0x744a38,timber);
       h.box(x+s*(bevel+.089),H-.122,z,.178,.25,len-.062,brass);
       d.lamp(x+s*(bevel+.19),H+.011,z,.036,.021,len-.343,i%2?gold:pearl,.924);
       d.box(u,H+.007,z+len*.5-.046,w-bevel,.026,.072,tin);
       for(let j=0;j<4;j++)d.box(u+(j-1.5)*.396,H+.006,z,.016,.011,len-.136,ink);
       d.box(x+s*1.77,H+.023,z+len*.5-.047,.208,.016,.08,brass)
    }
    h.box(x,H-.256,z+len*.5,2.24,.432,.184,iron);
    h.box(x,H-.09,z+len*.5,1.824,.181,.127,brass);
    const Z=z-len*.5;
    top([x-bevel,Z],[x+bevel,Z],[x+bevel,Z+len],[x-bevel,Z+len],0x65a0c4,clear,H-.016,g);
    if(i%4===0)for(const s of either){
       d.strip([x+s*.284,z+.168],[x,z-.116],H+.02,.016,.045,lit(gold,.986),light)
    }
  }
  for(let i=1;i<=3;i++){
    const A=edge[i],B=edge[i+1],C=edge[8-i],D=edge[9-i];
    if(i!==3)top(A,B,C,D,0x484354,paving);
    else{
      // A single vision panel at the prow: stand above the void and
      // look down through both the deck and its bonded vertical return.
      const half=2.614,front=tip,rear=A[1];
      const W=[x-half,rear],U=[x-half,front],V=[x+half,front],E=[x+half,rear];
      top(A,B,U,W,0x484354,paving);top(E,V,C,D,0x484354,paving);
      const pane=[W,U,V,E];
      g.plane(...pane.map(([x,z])=>[x,H-.004,z]),0x40637c,safety,pane.map(([u,v])=>[u-x,v-front]));
      for(const s of either){
         for(let i=0;i<5;i++){
            const z=front+.036+(rear-front-.072)*i/4;
            d.box(x+s*(half-.107),H+.013,z,.36,.031,.113,ink);
            d.box(x+s*(half-.213),H+.018,z,.103,.036,.061,brass)
         }
         for(let j=0;j<10;j++){
            const u=x+s*(.993+.158*j);
            d.box(u,H+.004,front+.058,.064,.008,.019,lit(pearl,.174),light)
         }
      }
      for(const [P,Q] of [[W,U],[V,E],[E,W]]){
         h.strip(P,Q,H-.115,.238,.152,brass);
         d.strip(P,Q,H+.004,.012,.042,wood,timber)
      }
      for(let k=0;k<21;k++)for(const s of either){
         const z=front+.234+k*.246;
         d.box(x+s*(half-.105),H+.003,z,k%5?.074:.159,.009,.022,k%5?brass:lit(gold,.781),k%5?metal:light)
      }
    }
    h.face(A,B,H-.822,H-.007,slate,grate);h.face(C,D,H-.822,H-.007,slate,grate);
    for(let j=0;j<3&&i<3;j++){
       const t=.136+.321*j;
       d.strip(link(A,B,t),link(D,C,t),H+.005,.021,.042,j===1?brass:iron,metal)
    }
  }
  // A narrow observation bow, with the long ribs visibly anchored on the
  // return spine. Keep its high glass free of horizontal eye-level bars.
  for(let i=1;i<edge.length;i++){
    const A=edge[i-1],B=edge[i];
    const n=Math.ceil(hypot(A[0]-B[0],A[1]-B[1])/2.461);
    if(i===5){
       // At this edge the posts and rail stop at the side beams.
       g.face(A,B,H-.058,H+1.214,0x416784,optic);
       for(const s of either){
          const M=s<0?A:B,N=[x+s*2.559,tip];
          h.strip(M,N,H-.416,.859,.213,iron,grate);
          h.strip(M,N,H+.049,.081,.122,brass);
          h.box(N[0],H+.304,tip,.092,.617,.124,brass);
          d.lamp(N[0],H+.527,tip,.114,.077,.143,gold,1.063);
          h.strip([x+s*2.582,tip+.032],[x+s*2.14,tip+1.699],H-.342,.583,.204,iron)
       }
       continue
    }
    h.strip(A,B,H-.561,.829,.271,iron,grate);
    h.strip(A,B,H-.735,.156,.377,brass);
    d.strip(A,B,H-.111,.208,.201,wood,timber);
    h.strip(A,B,H+.049,.111,.196,brass);
    h.strip(A,B,H+.092,.054,.222,lit(pearl,1.178),light);
    g.face(A,B,H+.086,H+1.174,0x587798,i>=3&&i<=7?optic:clear);
    for(let j=0;j<n;j++){
      const [u,v]=link(A,B,j/n);
      h.box(u,H+.286,v,.108,.548,.111,brass);
      d.lamp(u,H+.49,v,.132,.057,.132,gold,1.23);
      if(i===1||i===9){
        h.box(u,H+.811,v,.062,.919,.051,tin);
        d.box(u,H+1.213,v,.113,.116,.113,copper)
      }
    }
    if(i===1||i===9){
       h.strip(A,B,H+1.121,.087,.109,wood,timber);
       h.strip(A,B,H+1.067,.026,.081,lit(gold,.809),light)
    }
  }
  const chord=(s,i,t)=>[x+s*(i>8?2.146:2.587),H-(t?mix(12.927,1.627,i/12):.514),mix(base+4.776,tip+1.69,i/12)];
  for(let i=0;i<12;i++){
    for(const s of either){
      h.trim(chord(s,i,1),chord(s,i+1,1),.476,brass);
      h.trim(chord(s,i,0),chord(s,i+1,0),.477,copper);
      h.trim(chord(s,i,1),chord(s,i+1,0),.254,slate);
      h.trim(chord(s,i+1,1),chord(s,i,0),.185,tin);
      if(i%3===2)h.trim(chord(s,i,1),chord(s,i,0),.314,iron)
    }
    h.trim(chord(-1,i,1),chord(1,i,1),.358,iron);
    if(!(i%2))h.trim(chord(-1,i,0),chord(1,i,0),.12,slate)
  }
  const rZ=tip+7.638;
  for(let i=0;i<96;i++){
     const a=i*PI/48;
     const point=r=>[x+r*sin(a),rZ-r*cos(a)];
     const m=i%12===0;
     d.strip(point(m?2.814:3.533),point(i%3?3.842:4.033),H+.028,.016,m?.104:.036,m?lit(gold,1.141):brass,m?light:metal);
     if(i<28||i>68){
        d.strip(point(4.63),point(i%3?4.79:5.12),H+.02,.019,.061,lit(i%8?blue:ivory,1.191),light)
     }
  }
  // Low floor portals flank the transparent centre. The handrail is part
  // of the walk boundary, so nobody needs to step around a sign support.
  for(const s of either){
    const u=x+s*(w-.123);
    h.box(u,H+1.706,base,.194,3.423,.361,iron);
    h.lamp(u-s*.101,H+1.617,base,.026,2.993,.291,pearl,1.113);
    for(let p=0;p<3;p++){
      const z=bend+p*13.39;
      h.box(u,H+.587,z,.207,1.21,.318,tin);
      h.lamp(u,H+1.212,z,.202,.093,.303,gold,1.638)
    }
  }
  h.box(x,H+3.528,base,w*2.122,.83,.38,ink);
  h.lamp(x,H+3.031,base,w*2,.063,.301,pearl,1.132);
  sign(h,'pier',x,H+3.528,base+.216,3.076,0,1.671);
  sign(h,'cap',x,H+3.528,base-.219,3.076,PI,1.671);
  for(const mesh of [kit.add(h,'Zenith · lake cantilever'),kit.add(g,'Zenith · glass span',192,true),kit.add(d,'Zenith · compass and pins',138)])mesh.userData.bridgeVolume=true
}
