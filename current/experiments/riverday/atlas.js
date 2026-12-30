import {paths as farmTracks,plots as fields,houses as glasshouses} from './farm-plan.js';
import {voyage} from './channelrun.js';
import {lakeBoundary,trails,pavilion,landing} from './reserve.js';
import {timber,shore,launch} from './slipway.js';
import {marks,stopsById,coastStop} from './resident.js';
import {byTouch} from './flight-buttons.js';
import {airVector,navigator} from './directions.js';
import {dist} from './walk.js';
import {route,link,gauge,meridian as M,home as H,iris as I,road,banks} from './layout.js';
const {hypot,min,max,abs,cos,sin,round,atan2,PI}=Math;
const $=id=>document.getElementById(id);
const points=a=>a.map(v=>v.map(t=>Math.round(t)).join(',')).join(' ');
const line=(a,s,c,extra='')=>'<polyline points="'+points(a)+'" stroke="'+c+'" stroke-width="'+s+'" fill="none" '+extra+'/>';
const patch=(a,c,e='')=>'<polygon points="'+points(a)+'" fill="'+c+'" '+e+'/>';
const block=t=>'<rect x="'+(-.5*t.w).toFixed(1)+'" y="'+(-.5*t.d).toFixed(1)+'" width="'+t.w.toFixed(1)+'" height="'+t.d.toFixed(1)+'" transform="translate('+round(t.x)+' '+round(t.z)+') rotate('+round(-(t.a||0)*57.296)+')"/>';
import {coastWalk} from './reach/pilgrim.js';
import {regionSheet} from './reach/sheet.js';
import {bankName,bywater,reachStudy} from './wind/edition.js';
export function plan(g){
 let b='';
 b+='<svg viewBox="-1207 -1458 1694 1775" xmlns="http://www.w3.org/2000/svg" aria-label="潮落城河岸导览"><defs><pattern id="squares" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M0 200V0H200" fill="none" stroke="#53777b" stroke-width="2"/></pattern></defs>';
 const river=gauge.filter(v=>v[0]>=-1780&&v[0]<=3361);
 const l=river.map(([q,x])=>[x,-q]),r=river.map(([q,x,y])=>[y,-q]);
 b+='<rect x="-2500" y="-2900" width="4600" height="5300" fill="#2c4947"/>';
 b+=patch(r.concat([[1906,-3260],[1906,1750]]),'#2a3d46');
 b+='<rect x="-2400" y="-2600" width="4300" height="4900" fill="url(#squares)" opacity=".41"/>';
 b+='<g fill="#667372" opacity=".54">'+g.blocks.filter(o=>o.floor<4&&o.x> -1149&&o.z<526&&o.z> -1699&&o.x<722).map(block).join('')+'</g>';
 b+='<g opacity=".72">'+g.solids.filter(o=>o.low<4).map(o=>patch(o.P,o.id.startsWith('Meridian')?'#b08754':'#777c78')).join('')+'</g>';
 b+=patch(l.concat([...r].reverse()),'#1e5062','stroke="#739c9e" stroke-width="3"');
 b+=patch(lakeBoundary,'#205567','stroke="#7ea9a2" stroke-width="2.5"');
 b+='<ellipse cx="-535" cy="-254" rx="24" ry="16" fill="#456654"/>';
 b+='<g opacity=".67">'+trails.map((v,k)=>line(v,k<3?5:3,k<3?'#aec38c':'#83a287','stroke-linecap="round" stroke-linejoin="round"')).join('')+'</g>';
 b+='<g fill="#d3b788">'+block({...pavilion,w:47,d:21})+block(landing)+block({...timber,w:63,d:5.23})+line([shore(launch.u,2.6),shore(launch.u,launch.end)],4,'#efc78d')+'</g>';
 b+='<g fill="#9a985e" opacity=".78">'+fields.map(([x,z,w,d,a])=>block({x,z,w,d,a})).join('')+'</g>';
 b+='<g fill="#d3e8dd">'+glasshouses.map(t=>block({...t,x:t.x-15})).join('')+'</g>';
 for(let [i,path] of farmTracks.entries())b+=line(path,i?2:4,'#ecce8b');
 const sides=a=>line(a,23,'#a69d83')+line(a,13,'#675f56');
 b+=sides([link.at(-4),link.at(link.len+6)])+sides([[banks(9)[0]-7,9],[banks(9)[1]+8,9]]);
 b+=line(voyage.pts,4,'#8fdee3','stroke-dasharray="10 11" stroke-linecap="round"');
 b+=line(route,7,'#f6c880','stroke-linecap="round" stroke-linejoin="round"');
 b+=line([[66,5],[97,9],[97,35],[87,35]],5,'#f6c880');
 b+=line([[-350,-1110],[-350,-1176]],5,'#ffe2ae','stroke-dasharray="7,7"');
 b+='<polyline id="previewLine" fill="none" stroke="#f7f4cb" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="18 18" opacity=".93" pointer-events="none"/>';
 const ids=[['origin',-65,79],['willow',69,157],['margot',84,-169],['iris',92,31],['clock',85,58],['bridge',-68,-38],['forum',95,-69],['city',71,3],['lift',91,84],['glass',111,-20],['summit',56,-87],['park',-47,76],['farm',-51,-173],['boathouse',-44,-62],['garden',-81,-49],['ship',-81,72],['sound',-91,-29],['quay',-75,40],['ferry',-136,13]];
 ids.forEach(([id,u,v])=>{
    const a=stopsById[id],x=a.pose.x,z=id==='summit'?-1207:a.pose.z;
    const cap=id==='lift'?'金塔南门':id==='glass'?'环景厅':a.name;
    const t=u>0?'start':'end',X=x+u,Z=z+v;
    b+='<g data-mark="'+id+'" tabindex="0" role="button" aria-label="'+cap+'">'+line([[x,z],[X-Math.sign(u)*21,Z-8]],3,'#c2bc9b')+'<circle cx="'+x+'" cy="'+z+'" r="14"/><circle cx="'+x+'" cy="'+z+'" r="32" opacity="0"/><text text-anchor="'+t+'" x="'+X+'" y="'+Z+'">'+cap+'</text></g>';
 });
 b+='<g text-anchor="middle"><text class="minor" x="-771" y="-799">THE LINN</text><text class="minor" x="-476" y="-224">MIRROR LAKE</text><text class="minor" x="77" y="-1201">DOWNTOWN</text><text class="minor" x="233" y="-380">OLD QUAY</text></g>';
 b+='<path d="M-799 -1351v105m-21-33 21-78 21 78M-828 76V56m0 10h200m0-10v20" fill="none" stroke="#eee0c8" stroke-width="4"/><text x="-810" y="-1370">N</text><text x="-824" y="32" class="minor">200 m</text>';
 // The cape is beyond this city-scale sheet. An outbound arrow, not a
 // misplaced city pin, links the two scales.
 b+='<g data-mark="cape" role="button" tabindex="0" aria-label="西北方向，城外'+bankName+'"><rect x="-942" y="-912" width="222" height="79" fill="#132d38" stroke="#669491" stroke-width="2" rx="9"/><text x="-928" y="-860">↖ '+bankName+'</text></g>';
 b+='<g id="you"><path fill="#b6ffff" opacity=".35" d="M0 0 -39 -71Q0 -96 39 -71Z"/><circle r="16" fill="#a9fffc" stroke="#103e4e" stroke-width="6"/><path fill="#dbffff" d="M0 -44 11 -23H-11Z"/></g></svg>';
 return b
}
export function atlas(g,r,travel,close,notice){
 const container=$('atlas'),links=$('links'),chart=$('plan');
 let focus='origin',pin=null,walk=null;const guidePath=navigator(g,r);
 let wide=false,localMap=null,countryMap=null;
 function showMap(next){
    if(chart.firstChild&&wide===next)return;
    wide=next;
    if(!wide&&!localMap){chart.innerHTML=plan(g);localMap=chart.firstElementChild}
    if(wide&&!countryMap){chart.innerHTML=regionSheet(g,stopsById);countryMap=chart.firstElementChild}
    chart.replaceChildren(wide?countryMap:localMap);
    if(reachStudy)for(const el of document.querySelectorAll('[data-scale]'))el.setAttribute('aria-pressed',String(wide===(el.dataset.scale==='all')));
    position()
 }
 function position(){
    const p=r.p;
    $('you').setAttribute('transform',p.level==='cape'?'translate(-721 -918) scale(.75)':'translate('+p.x+' '+p.z+') rotate('+(-p.a*180/PI)+')')
 }
 if(reachStudy){
    for(let el of document.querySelectorAll('[data-scale]'))el.onclick=()=>{
       showMap(el.dataset.scale==='all');select(focus,false,true)
    }
 }
 links.innerHTML=(reachStudy?marks:[...marks,coastStop]).map(({id,name,caption},i)=>'<button data-mark="'+id+'"><small>'+String(i+1).padStart(2,'0')+'</small><span>'+name+'</span><span>'+caption.split(' · ')[0]+'</span></button>').join('');
 function select(id,scroll=false,fixed=false){
    const m=stopsById[id];if(!m)return;
    if(reachStudy&&!fixed&&(!wide&&m.pose.z< -1458))showMap(true);
    const outside=!reachStudy&&(m===coastStop||r.p.level==='cape');
    $('pin').hidden=outside;
    const path=r.voyage||r.rowing||outside?null:guidePath.itinerary(r.p,m);
    const walk=r.airborne?airVector(r.p,m).range:path?path.d<2.3&&!path.k?'就在这里':'步行约 '+round(path.d)+' m'+(path.k?'，乘梯 '+path.k+' 次':''):'直线 '+round(dist(r.p,m.pose.x,m.pose.z))+' m';
    focus=id;$('point').textContent=m.name;$('description').textContent=m.caption+'　·　'+walk;
    $('previewLine').setAttribute('points',points(path?.legs?.flat()||[]));
    container.querySelectorAll('[data-mark]').forEach(el=>{
       const on=el.dataset.mark===id;
       el.setAttribute(el.closest('#plan')?'aria-current':'aria-pressed',on);
       if(on&&scroll&&el.tagName==='BUTTON')el.scrollIntoView({block:'nearest'})
    })
 }
 function pick(e){const a=e.target.closest('[data-mark]');if(a)select(a.dataset.mark,a.closest('#plan'))}
 container.addEventListener('click',pick);
 chart.addEventListener('keydown',e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();pick(e)}});
 $('travel').onclick=()=>travel(focus);
 function lead(id){
    if(!Object.hasOwn(stopsById,id))return false;
    walk=null;pin=stopsById[id];return true
 }
 function trace(way,menu=false){
    if(!reachStudy||!['home','sea'].includes(way))return;
    if(menu)close();
    if(menu&&walk?.toward===way){cancel();notice('已收起沿途指路。');return}
    const series=coastWalk(stopsById,r.p,way);
    if(!series){cancel();notice(way==='sea'?'已到西岬。可以在灯塔东边坐下看海。':'你已经回到旧港了。');return}
    walk=series;pin=series.current;
    if(menu)notice('先往'+pin.name+'走。到站后会指向下一处。按 N 可以收起。',4600)
 }
 if(reachStudy){
    $('towardSea').onclick=()=>trace('sea',true);
    $('towardHome').onclick=()=>trace('home',true)
 }
 $('pin').onclick=()=>{
    lead(focus);close();
    notice(byTouch()?'方向提示已打开。点 × 可以收起。':r.airborne?'空中显示方位和高差。按 M 可直接前往，按 N 收起。':'方向提示已打开。按 N 可以收起。')
 };
 function toggle(){if(walk){cancel();return}if(reachStudy&&r.p.z< -1500){
    pin=pin?null:stopsById[r.p.z< -3670?'lyre':'cape'];return
 }if(r.p.level==='cape'){notice(bywater+'在市区以外。按 M 选择城内目的地，按 1 回旧港。');return}pin=pin?null:stopsById[(r.p.level==='glass'?'summit':r.p.z> -138?'iris':r.p.z> -914?'plaza':'glass')]}
 function cancel(){pin=null;walk=null;$('heading').hidden=true}
 $('unpin').onclick=cancel;
 function open(){
    const p=r.p;
    if(reachStudy){
       $('towardSea').setAttribute('aria-pressed',String(walk?.toward==='sea'));
       $('towardHome').setAttribute('aria-pressed',String(walk?.toward==='home'));
       for(const el of links.querySelectorAll('button'))el.toggleAttribute('data-onward',
          !!walk&&walk.nodes.slice(-walk.left).some(q=>q.id===el.dataset.mark))
    }
    const outside=pos=>pos.z< -1458||pos.x< -1207||pos.x>490||pos.z>320;
    showMap(reachStudy&&(outside(p)||!!pin&&outside(pin.pose)));
    const near=p.level==='cape'?coastStop:marks.reduce((a,b)=>hypot(a.pose.x-p.x,a.pose.z-p.z,a.pose.y-p.y)<hypot(b.pose.x-p.x,b.pose.z-p.z,b.pose.y-p.y)?a:b);
    container.hidden=false;select(pin?.id||near.id,true);position()
 }
 function tick(){
    const guide=$('heading'),q=r.p.level==='cape'||r.voyage||r.rowing||r.ride||r.mode==='transfer'?null:guidePath.get(r.p,pin);
    guide.hidden=!q;if(!q)return;
    if(walk&&!r.airborne&&walk.within(q)){
       const previous=pin.name;pin=walk.next();
       if(!pin){
          cancel();notice('已到'+previous+'。沿途指路已收起。',3400);return
       }
       notice('到达'+previous+'　·　下一处　'+pin.name,3190);
       return tick()
    }
    const arrow=guide.querySelector('i'),face=q.arrow||'↑';
    if(arrow.textContent!==face)arrow.textContent=face;
    arrow.style.transform='rotate('+q.bearing+'rad)';
    guide.querySelector('span').textContent=q.txt
 }
 return {open,toggle,cancel,tick,guidePath,lead,trace,get route(){return walk?.toward},hide(){container.hidden=true},get pin(){return pin?.id}}
}

