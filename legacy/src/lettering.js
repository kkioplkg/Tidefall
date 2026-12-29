import outlines from './letters.json';
const cache=new Map();
export function ink(g,face,str,x,y,height,colour,width=null,tracking=0,options={}){
 const data=outlines[face];
 const s=Array.from(str,c=>data[c]||data[c.toUpperCase()]||data[' ']);
 const n=s.reduce((a,v)=>a+v[0]+tracking,0)-tracking;
 const sy=height/72,sx=width?width/n:sy;
 g.save();g.translate(x,y);g.transform(sx,0,-(options.slant||0)*sy,sy,0,0);
 g.translate((options.align==='left'?0:options.align==='right'?-n:-n*.5),35);
 g.fillStyle=colour;g.strokeStyle=colour;g.lineWidth=options.stroke||1;
 for(let item of s){
  if(!cache.has(item))cache.set(item,new Path2D(item[1]));
  const path=cache.get(item);if(options.stroke)g.stroke(path);else g.fill(path);
  g.translate(item[0]+tracking,0)
 }
 g.restore();
}
