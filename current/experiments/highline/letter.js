import {glow,bronze,linear,colors as c} from './kit.js';
// Our own single-line lettering for the brass inlays, in millimetres
// relative to a ten-unit ascender. Pairs run left→right, bottom→top.
const strokes={
 A:'00 39 60|14 54',B:'00 09 49 68 66 55 05|55 64 61 50 00',C:'67 58 49 29 18 06 03 11 20 40 51 62',
 D:'00 09 39 58 67 62 51 30 00',E:'69 09 00 60|05 45',F:'00 09 69|05 55',G:'67 58 49 29 18 06 03 11 20 40 51 62 64 34',
 H:'00 09|60 69|05 65',I:'09 29|19 10|00 20',J:'09 59 52 41 30 20 11 02',K:'00 09|04 69|25 60',
 L:'09 00 50',M:'00 09 45 89 80',N:'00 09 60 69',O:'06 18 29 49 58 66 63 51 40 20 11 03 06',P:'00 09 49 58 67 66 55 44 04',
 Q:'06 18 29 49 58 66 63 51 40 20 11 03 06|33 60',R:'00 09 49 58 67 66 55 44 04|34 60',S:'67 58 49 29 18 07 06 15 54 63 62 51 40 20 11 02',
 T:'09 69|39 30',U:'09 02 11 20 40 51 62 69',V:'09 30 69',W:'09 20 45 60 89',X:'09 60|00 69',Y:'09 35 69|35 30',Z:'09 69 00 60',
 0:'13 16 28 39 49 58 66 63 51 40 30 21 13',1:'07 39 30|10 50',2:'07 18 29 49 58 67 66 55 01 00 60',3:'08 19 59 68 66 55 35 55 64 62 51 40 10 01',
 4:'69 50 59 04 03 73',5:'69 09 05 45 64 62 51 40 10 01',6:'59 39 28 16 13 21 30 40 51 62 63 54 45 35 24 13',7:'09 69 20',
 8:'15 06 07 18 29 49 58 67 66 55 15 04 02 11 20 40 51 62 64 55',9:'10 30 41 53 66 57 48 39 29 18 07 06 15 24 44 55 66',
 ' ':'','-':'05 55','/':'00 59','.':'00 01','+':'03 63|30 36','·':'05 06'
};
const glyphs=Object.fromEntries(Object.entries(strokes).map(([s,row])=>{
  const paths=row?row.split('|').map(p=>p.split(' ').map(n=>[+n[0],+n[1]])):[];
  const w=s===' '?5:Math.max(1,...paths.flat().map(a=>a[0]));return [s,{w,paths}]
}));
export function letters(g,origin,U,V,label,h,opts={}){
 const {color=linear(c.white,1.2),mat=glow,space=3.4,width=1,weight=.059,anchor=.5}=opts;
 const glyph=[...label].map(s=>glyphs[s]||glyphs[' ']);
 const size=glyph.reduce((n,e)=>n+e.w+space,-space);
 const f=h/9,d=f*width;
 const pos=(x,y)=>[0,1,2].map(i=>origin[i]+U[i]*x*d+V[i]*y*f);
 let a=-size*anchor;
 for(const {paths,w} of glyph){
    for(const path of paths){
       let A;
       for(const [x,y] of path){
          const B=pos(a+x,y);
          if(A)g.truss(A,B,h*weight,h*weight,color,mat);
          A=B
       }
    }
    a+=w+space
 }
 return size*d
}
export function plaque(g,x,y,z,yaw,title,h,opts={}){
 return letters(g,[x,y,z],[Math.cos(yaw),0,-Math.sin(yaw)],[0,1,0],title,h,opts)
}
export function starMark(g,x,y,z,yaw,r,color=c.brass,mat=bronze){
 const p=(u,v)=>[x+Math.cos(yaw)*u*r,y+v*r,z-Math.sin(yaw)*u*r];
 const layer=[[0,1.05],[.14,.18],[.74,0],[.14,-.161],[0,-1.05],[-.14,-.161],[-.74,0],[-.14,.18]];
 for(let k=0;k<8;k++){
  g.polygon([p(...layer[k]),p(...layer[(k+1)%8]),p(0,0)],color,mat);
 }
 for(const s of [-1,1])g.truss(p(.51*s,-.44),p(.118*s,-.164),r*.041,r*.043,color,mat)
}
