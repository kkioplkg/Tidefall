import {fromCity,westwalk,beyond,beachwalk,inlandwalk} from './path.js';
import {banks,route} from '../layout.js';
import {bankHeight,trails,lakeBoundary} from '../reserve.js';
import {voyage} from '../channelrun.js';
const {abs,sin,max,min,floor,round,hypot}=Math;
const step=6,W=894,H=1004,X=-4716,Z=-5070;
const points=a=>a.map(([x,z])=>round(x)+','+round(z)).join(' ');
const pen=(p,c,w,other='')=>'<polyline points="'+points(p)+'" fill="none" stroke="'+c+'" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+w+'" '+other+'/>';
// Hypsometry of the *rendered* triangles. The soft relief and soundings
// are computed once when unfolding this map. No dependency on map tiles.
function sheet(g){
 const im=document.createElement('canvas');im.width=W;im.height=H;
 const t=im.getContext('2d'),art=t.createImageData(W,H);
 const root=art.data,all=new Float32Array(W*H),land=0;
 for(let j=0;j<H;j++){
    const z=Z+(j+.5)*step,[l,r]=banks(z);
    for(let i=0;i<W;i++){
       const x=X+(i+.5)*step;
       let h=g.groundAt(x,z)??-7;
       if(z>=-1827&&z<374){
          if(x>=l&&x<=r)h=-8;
          else if(z>-471&&z<36&&x<-209&&x>-780)h=bankHeight(x,z)
       }
       all[i+j*W]=h
    }
 }
 for(let i=0;i<all.length;i++){
    const k=i*4,h=all[i],a=all[i-1]??h,b=all[i-W]??h,l=all[i+1]??h,r=all[i+W]??h;
    const delta=(a-l)*.727+(b-r)*.551;
    const edge=h>0?min(a,b,l,r)<=0:max(a,b,l,r)>0;
    const contour=h>8&&floor(h/12)!==floor(min(a,b,l,r)/12);
    if(h>0){
       const v=.515*min(60,h)+min(21,max(-17,-3.1*delta));
       root[k]=edge?132:43+1.17*v+(contour?11:0);
       root[k+1]=edge?159:77+v+(contour?10:0);
       root[k+2]=edge?141:72+.525*v+(contour?5:0)
    }else{
       const v=max(0,11+h)*1.193;
       root[k]=22+.46*v;root[k+1]=64+1.51*v;root[k+2]=85+1.24*v;
       if(edge){root[k]+=26;root[k+1]+=37;root[k+2]+=36}
    }
    root[k+3]=255
 }
 t.putImageData(art,0,0);t.setTransform(1/step,0,0,1/step,-X/step,-Z/step);
 t.fillStyle='#82908e63';
 for(let a of g.blocks){
   if(a.floor>=4)continue;
   t.save();t.translate(a.x,a.z);t.rotate(-(a.a||0));
   t.fillRect(-a.w/2,-a.d/2,a.w,a.d);t.restore()
 }
 for(let {P,low} of g.solids){
   if(low>=4)continue;
   t.beginPath();for(let [x,z] of P)t.lineTo(x,z);
   t.closePath();t.fill()
 }
 for(let {x,z,m} of g.elm.data){
    if(m<.42)continue;
    t.fillStyle='#1038304c';t.beginPath();t.arc(x,z,7.3*m,0,6.2832);t.fill()
 }
 return im.toDataURL('image/png')
}
const ids=[
 ['lantern',141,-128,'西岬航标'],['wester',-225,205,'长风岬'],['strand',-227,-366,'浅滩'],['cape',233,-186],['inland',-233,313],
 ['bend',288,-16],['braids',-260,-131],['lyre',-279,181],['glass',-697,133,'金塔'],['park',-290,-79,'镜湖'],
 ['school',-328,166,'学校街'],['seam',173,234,'花园路'],['halt',-247,-378,'北缝小站'],
 ['farm',-340,256,'晴棚'],['origin',135,303,'旧港'],['bridge',191,-166,'白榆桥']
];
const title=(x,y,f,s=84)=>'<text x="'+x+'" y="'+y+'" class="minor" style="font-size:'+s+'px">'+f+'</text>';
export function regionSheet(g,markers){
 let b='<svg class="wideSheet" viewBox="-4550 -4770 5190 5520" xmlns="http://www.w3.org/2000/svg" aria-label="从旧港到长风岬的步行地图"><image x="'+X+'" y="'+Z+'" width="'+W*step+'" height="'+H*step+'" href="'+sheet(g)+'"/>';
 b+='<path d="';
 for(let i=-4500;i<=500;i+=500)b+='M'+i+' -5020V820M-4700 '+i+'H650';
 b+='" fill="none" stroke="#ade7d7" opacity=".071" stroke-width="4"/>';
 b+=title(-2652,-4539,'THE   SOUND',97)+title(-4325,-2440,'LOWLANDS',94)+title(-3540,-810,'WEST   FIELDS',101)+title(-869,-3631,'DELTA');
 const north=[...g.riverwalk.pts,...fromCity,...westwalk];
 for(let q of [...trails,beachwalk,inlandwalk])b+=pen(q,'#b1cdb2',12);
 for(let q of [route,north,beyond,[[-72,9],[99,9]],[[-393,-101],[-394,-121]]])b+=pen(q,'#173030',34)+pen(q,'#f1be72',17);
 if(g.seam){
    for(let pts of g.seam.paths.slice(0,5))b+=pen(pts,'#163535',27)+pen(pts,'#e5cd98',13)
 }
 b+=pen(voyage.pts,'#8fdee3',11,'stroke-dasharray="31 36"');
 b+='<polyline id="previewLine" stroke="#fff8ce" pointer-events="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="32" fill="none" stroke-dasharray="49 49"/>';
 for(let [id,u,v,txt] of ids){
    const {pose:{x,z},name}=markers[id],text=txt||name;
    b+='<g data-mark="'+id+'" role="button" tabindex="0" aria-label="'+text+'">'+pen([[x,z],[x+u-Math.sign(u)*49,z+v-33]],'#f3e9cf',8)+
       '<circle cx="'+x+'" cy="'+z+'" r="45"/><circle cx="'+x+'" cy="'+z+'" r="91" opacity="0"/><text x="'+(x+u)+'" y="'+(z+v)+'" text-anchor="'+(u<0?'end':'start')+'">'+text+'</text></g>'
 }
 b+='<g fill="none" stroke="#e7e9ce" stroke-width="10"><path d="M291 -4040v-302m-63 165 63-165 63 165 M-4246 221h1000m0 -29v58m-500 -58v58m-500 -58v58"/></g>';
 b+='<text x="291" y="-4390" text-anchor="middle">N</text>'+title(-4246,148,'1 KM',106);
 return b+'<g id="you"><g transform="scale(3.45)"><path fill="#94fff9" fill-opacity=".41" d="M0 0 -39 -71Q0 -96 39 -71Z"/><circle r="16" fill="#a9fffc" stroke="#103e4e" stroke-width="6"/><path fill="#dbffff" d="M0 -44 11 -23H-11Z"/></g></g></svg>'
}
