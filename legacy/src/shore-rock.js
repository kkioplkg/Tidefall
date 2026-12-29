// Normalised elliptic coordinates. Every waterline stays inside 1.221 of
// the island survey, the same conservative keep-out used by the Tern pilot.
import {isles} from './waterfront-plan.js';
import {datum} from './north-plan.js';
const {sin,cos,max,min,abs}=Math;
export function bankPoint(id,a,q){
  const [x,z,w,d]=isles[id],south=id===0;
  const θ=a+id*.849;
  const b=south?
   .84+.132*cos(2*a+.814)+.056*sin(4*a+.42)+.11*sin(3*a-1.121)+.041*sin(9*a):
   .955+.085*sin(3*θ+.311)+.067*cos(5*θ)+.052*sin(8*θ-.449);
  const r=min(1.182,max(.62,b))*q;
  const n=sin(6*θ+.969)+.361*cos(11*θ)+.64*sin(3*θ-1.1);
  const h=south?
    .85-q*.551+.172*sin(a*2-1.371)*q+.128*n*q:
    (id===1?2.879:1.958)*(1-.713*q)+.314*n*q+.278*q*cos(2*θ-.71);
  const cap=q>.88?min(h,.081+(.996-q)*(south?2.241:7.468)):h;
  return [x+w*r*cos(a),datum+max(-.4,cap),z+d*r*sin(a)]
}

// Instead of a second texture or a screen-space filter, let each ray
// of the shoreline fan interpolate its own depth from the actual survey.
export const lakeBedShader=`
 if(coord.y<-.5){
    vec2 bed=p.xz;
    float current=.75*noise(bed*.097+vec2(.0,time*.025))+.25*noise(bed*.273);
    float tide=coord.x;
    ${isles.map(([u,v,w,h])=>'tide=min(tide,(length((bed-vec2('+u+','+v+'))/vec2('+w+','+h+'))-1.)*'+h+');').join('\n    ')}
    float shoal=max(.0,tide+(current-.471)*min(7.31,1.+tide*.801));
    float reed=1.-smoothstep(.258,6.44,shoal);
    float shelf=1.-smoothstep(2.,18.3,shoal);
    float far=smoothstep(.13,.9,V.y);
    float top=far*(1.-wetGain*.766);
    float flicker=sin(bed.x*.815+bed.y*.348+current*7.+time*.37);
    float pearl=pow(clamp(1.-abs(flicker)*1.46,0.,1.),4.);
    vec3 channel=vec3(.0035,.017,.043)+vec3(.006,.016,.028)*current;
    vec3 reef=mix(vec3(.003,.066,.095),vec3(.018,.188,.197),reed);
    channel=mix(channel,reef*(.683+.68*current),shelf);
    channel+=vec3(.019,.064,.066)*shelf*pearl*(.35+current);
    float crescent=max(.0,1.-abs((p.x+196.)*.073+.3*sin(bed.y*.123)));
    channel+=vec3(.006,.009,.031)*crescent*(1.-reed);
    // The old inlet wound from the north rail pier to the launch.
    // Fine sediment spills *along* this curve on opposite banks.
    // The contours are submerged. Water-birds and the launch keep
    // their open passage between the leaning shelves.
    float chart=smoothstep(12.,83.,cameraPosition.y)*smoothstep(.21,.77,V.y);
    if(chart>.001){
       vec2 m=bed+vec2(179.50,750.769);
       float dune=noise(m*.064+vec2(.331,.117));
       float rock=noise(m*.162+vec2(1.72,-2.23));
       float bar=(dune-.516)*8.64+(current-.5)*3.76+(rock-.496)*2.89;
       vec2 willow=m-vec2(-18.86,-33.38);
       vec2 reedbar=m-vec2(15.99,34.71);
       float s=clamp(-willow.x*.035,0.,1.);
       float w=willow.y-15.8*s*s-3.33*s+2.6*sin(.096*willow.x);
       float left=length(vec2(willow.x*.32,w))+.28*max(0.,willow.x)-10.42+3.8*s+bar;
       float s2=clamp(reedbar.x*.0295,0.,1.);
       float r2=reedbar.y-9.6*sin(2.82*s2)+3.63*s2;
       float right=length(vec2(reedbar.x*.275,r2))+.242*max(0.,-reedbar.x)-11.81+7.59*s2+bar;
       float deep=m.x+13.61*sin(.049*m.y-.32)-4.17*sin(.107*m.y)+bar*.353;
       float floorDist=min(min(left,right),min(tide+bar,coord.x-.366*bar-2.51*sin(.11*m.y)));
       float shelf2=1.-smoothstep(-2.9,15.8,floorDist);
       float clay=1.-smoothstep(-4.1,5.613,floorDist);
       float inlet=1.-smoothstep(2.,26.6,abs(deep));
       float flow=sin(1.36*floorDist+current*2.114+time*.69);
       float edge=pow(max(0.,flow)*max(0.,rock),2.)*shelf2;
       // Blue channel, crushed jade along the shelf, tiny moving crests.
       vec3 sea=mix(vec3(.005,.050,.103),vec3(.003,.009,.038),inlet);
       sea=mix(sea,vec3(.009,.156,.162),shelf2);
       sea=mix(sea,vec3(.054,.305,.232),clay*.916);
       sea*=.527+.681*dune+.293*rock;
       sea+=vec3(.088,.196,.107)*clay*smoothstep(.53,.82,rock)*current;
       sea+=vec3(.109,.235,.177)*edge;
       channel=mix(channel,sea,chart);
    }
    // At a boat's eye height the actual city reflection remains dominant.
    c=mix(c,channel+c*vec3(.169,.182,.313),top*.936);
    c+=vec3(.016,.074,.061)*reed*(1.-top)*(.631+.367*current);
    c+=vec3(.008,.024,.033)*shelf*max(0.,q);
    c*=1.-.31*(1.-smoothstep(-1.,.96,tide));
 }
`;
