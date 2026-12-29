// Only directions. Markers never write a pose or supply locomotion.
const path=['origin','park','garden','plaza','north','lyre','braids','bend','inland','cape','wester','lantern'];
const {max,min,abs,hypot}=Math;
export function coastWalk(stops,p,toward){
 const outward=toward==='sea';
 const order=outward?path:path.slice().reverse();
 const nodes=order.map(id=>stops[id]);
 let begin=0,best=Infinity;
 if(p.level==='glass'||p.level==='summit')begin=order.indexOf('north');
 else{
    // When joining halfway, look for the next place in the chosen
    // direction. The two floors of Meridian count as separate visits.
    for(let i=0;i<nodes.length-1;i++){
       const a=nodes[i].pose,b=nodes[i+1].pose;
       const u=b.x-a.x,w=b.z-a.z;
       if([nodes[i].level,nodes[i+1].level].includes('glass')&&hypot(u,w)<250)continue;
       const t=max(0,min(1,((p.x-a.x)*u+(p.z-a.z)*w)/(u*u+w*w)));
       const d=hypot(p.x-a.x-t*u,p.z-a.z-t*w);
       if(d>=best)continue;
       best=d;begin=t<.018?i:i+1;
    }
    // Come out of the old quarter via the bridge or start in the
    // meadow already, even when standing on the other side of its bank.
    if(p.z> -330&&p.x> -111)begin=order.indexOf('origin');
    if(hypot(p.x+2679.4,p.z+3801.75)<54)begin=order.indexOf('cape');
    if(hypot(p.x+350,p.z+1180)<91)begin=order.indexOf('north')
 }
 let i=begin;
 const here=nodes[i];
 if(p.level===here.level&&hypot(p.x-here.pose.x,p.z-here.pose.z)<7.55)i++;
 if(!nodes[i])return null;
 return {toward,nodes,
    get current(){return nodes[i]},
    get following(){return nodes[i+1]},
    get left(){return nodes.length-i},
    next(){return nodes[++i]},
    within(q){
       if(!q||q.link||p.level!==this.current.level)return false;
       const {pose:b,id}=this.current;
       const radius=id==='lantern'||id==='origin'||id==='north'?3.23:id==='lyre'||id==='plaza'?8.69:5.73;
       return q.done||q.total<radius+1&&abs(p.y-b.y)<3.67&&hypot(p.x-b.x,p.z-b.z)<radius
    }
 }
}
