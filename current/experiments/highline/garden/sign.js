// The city's existing five type families (see FONT-LICENSES.txt). Cast the
// outlines as metal channels so a sign can be read from the side as well.
// Actual counterforms are cut from the face and the silhouette has depth.
import * as T from 'three';
import type from '../../../src/letters.json' with {type:'json'};
import {bronze,glow,linear} from '../kit.js';
import {colours as C} from './base.js';
const data=new Map();
export function glyph(font,character){
 const key=font+':'+character;
 if(data.has(key))return data.get(key);
 const [advance,run]=type[font][character]||type[font][' '];
 const item={advance,shapes:[]};
 const path=new T.ShapePath();
 const seq=run.match(/[MLQZ]|-?(?:\d+\.)?\d+/g)||[];
 let i=0;
 const n=()=>Number(seq[i++]);
 while(i<seq.length){
    let cmd=seq[i++];
    if(cmd==='Z')continue;
    if(cmd==='M')path.moveTo(n(),-n());
    if(cmd==='Q')path.quadraticCurveTo(n(),-n(),n(),-n());
    if(cmd==='L')path.lineTo(n(),-n())
 }
 for(let sub of path.toShapes(false)){
    const {shape,holes}=sub.extractPoints(3);
    const contours=[shape,...holes].map(a=>{
       const line=[];
       for(let q of a)if(!line.length||q.distanceToSquared(line.at(-1))>.001)line.push(q);
       if(line.length>2&&line.at(-1).distanceToSquared(line[0])<.001)line.pop();
       return line
    });
    const tri=T.ShapeUtils.triangulateShape(contours[0],contours.slice(1));
    item.shapes.push({contours,points:contours.flat(),tri})
 }
 data.set(key,item);return item
}
export function word(g,F,u,Y,v,title,h,opts={}){
 const {font='narrow',space=font==='brush'?0:9,cap=font==='brush'?66:70,maxWidth=Infinity,aspect=1,depth=.028,
   face=linear(0xffd497,1.54),edge=C.copper,mat=glow}=opts;
 const chars=[...title].map(s=>glyph(font,s));
 const width=chars.reduce((n,c)=>n+c.advance+space,-space);
 const sy=h/cap,sx=Math.min(aspect*sy,maxWidth/width);
 let dist=-width*.5;
 for(let {advance,shapes}of chars){
    const p=(q,a=v)=>F.p(u+(dist+q.x)*sx,Y+q.y*sy,a);
    for(let {tri,points,contours}of shapes){
       const faceAt=points.map(q=>p(q));
       for(let [a,b,c]of tri)g.polygon([faceAt[a],faceAt[b],faceAt[c]],face,mat);
       if(!depth)continue;
       for(let contour of contours){
          for(let j=0;j<contour.length;j++){
             const a=contour[j],b=contour[(j+1)%contour.length];
             g.polygon([p(a),p(b),p(b,v-depth),p(a,v-depth)],edge,bronze)
          }
       }
    }
    dist+=advance+space
 }
 return width*sx
}
