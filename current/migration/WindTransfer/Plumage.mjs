// Tidefall, adapted from src/lake-birds.js. Two meshes share a six-joint rig.
// The old Starmere bounding box would cull both of the new habitats.
import * as T from 'three';
const {sin,cos,PI,min}=Math;
export const bones=6;
const body=0,neck=1,head=2,tail=3,left=4,right=5;
const tau=PI*2;
const plumage=0xd5e8ec,navy=0x1c3549,sea=0x29737b,ink=0x101526,
      amber=0xffa351,pearl=0xfff2ce,edge=0x85e7da,mist=0x9eb9d1,indigo=0x536897;

export function pennant(close,count){
   const pos=[],nrm=[],color=[],parts=[],idx=[];
   const inkCache=new Map();
   const euler=new T.Euler(),rot=new T.Matrix3(),mx=new T.Matrix4(),normal=new T.Vector3();
   function oval(k,x,y,z,w,h,d,tone,rx=0,ry=0,rz=0,N=10,V=6,glow=0){
     if(!close){N=min(N,6);V=min(V,4)}
     else if(N>=10){N+=6;V+=3}
     if(!inkCache.has(tone))inkCache.set(tone,new T.Color(tone));
     const col=inkCache.get(tone),base=parts.length;
     euler.set(rx,ry,rz,'YXZ');rot.setFromMatrix4(mx.makeRotationFromEuler(euler));
     for(let i=0;i<=V;i++){
       const a=PI*i/V;
       for(let j=0;j<N;j++){
         const b=tau*j/N,X=sin(a)*cos(b),Y=cos(a),Z=sin(a)*sin(b);
         normal.set(X*w,Y*h,Z*d).applyMatrix3(rot);
         pos.push(x+normal.x,y+normal.y,z+normal.z);
         normal.set(X/w,Y/h,Z/d).normalize().applyMatrix3(rot);
         nrm.push(normal.x,normal.y,normal.z);color.push(col.r,col.g,col.b,glow);parts.push(k);
         if(i===V)continue;
         const q=base+i*N+j,r=base+i*N+(j+1)%N;
         if(i)idx.push(q,r,q+N);
         if(i+1<V)idx.push(q+N,r,r+N)
       }
     }
   }
   oval(body,0,-.014,0,.194,.164,.356,plumage,.089,0,0,16,10);
   oval(body,0,.034,-.092,.196,.156,.327,navy,.121,0,0,14,8);
   oval(body,0,.085,.202,.147,.163,.191,pearl,-.068,0,0,10,7);
   oval(body,0,.131,.166,.143,.12,.174,sea,-.068);
   oval(neck,0,.123,.029,.092,.185,.089,plumage,.196,0,0,12,7);
   oval(neck,0,.147,-.004,.078,.179,.078,navy,.247);
   oval(head,0,0,0,.116,.111,.138,navy,-.075,0,0,14,9);
   oval(head,0,-.024,.039,.111,.081,.118,plumage,-.082);
   oval(head,0,.04,.036,.114,.082,.135,sea,-.067);
   oval(head,0,-.013,.169,.052,.026,.116,amber,.058,0,0,10,5,.14);
   oval(head,0,-.032,.171,.044,.014,.101,0xca6841,.054,0,0,8,4);
   for(const s of [-1,1]){
     oval(head,s*.036,.091,-.078,.033,.033,.144,navy,.383,-s*.132,0,7,4);
     oval(head,s*.104,.012,.064,.015,.018,.024,0xeaa25a,.048,-s*.27,0,10,6,.18);
     oval(head,s*.113,.011,.068,.009,.014,.017,ink,0,-s*.345,0,10,5);
     if(close){
        oval(head,s*.121,.017,.073,.002,.003,.004,pearl,0,0,0,6,4,1.1);
        oval(head,s*.105,.041,.031,.014,.008,.089,edge,-.193,-s*.12,0,10,4,.24);
        oval(head,s*.078,.074,-.055,.021,.016,.125,pearl,.233,-s*.136,0,9,4);
        oval(head,s*.094,-.027,-.057,.017,.015,.103,sea,.179,-s*.097,0,9,4);
        oval(head,s*.039,-.003,.216,.006,.004,.013,0x7a4021,.048,-s*.184,0,8,4);
        oval(head,s*.044,-.025,.205,.005,.002,.039,0x9a4c31,.103,-s*.17,0,8,4);
        for(let j=0;j<3;j++){
           oval(head,s*(.048+.014*j),.104-.014*j,-.109,.011,.009,.119-.014*j,
             j===0?sea:navy,.422,-s*.107,0,8,5);
        }
        // Pale bars catch light where the folded wing meets the breast.
        for(let j=0;j<4;j++){
           oval(body,s*(.177-.005*j),.056+.011*j,.104-.052*j,.014,.009,.053,
             j%2?mist:sea,-.212,-s*(.16-.05*j),.057,8,5);
        }
        oval(body,s*.114,-.013,.145,.071,.09,.183,plumage,-.171,-s*.17);
     }
     oval(tail,s*.047,.009,-.119,.067,.037,.225,sea,.162,-s*.054,0,7,4);
     oval(tail,s*.035,.04,-.274,.032,.017,.315,navy,.158,s*.075,0,7,4);
     oval(tail,s*.067,.084,-.493,.021,.012,.12,edge,.185,s*.075,0,7,4,.517);
     const k=s<0?left:right;
     oval(k,s*.256,0,.003,.347,.083,.199,navy,0,s*.084,s*.071,12,6);
     oval(k,s*.655,.026,-.096,.404,.038,.132,indigo,0,s*.235,-s*.045,10,6);
     if(close){
       for(let j=0;j<7;j++){
         const b=.435+j*.094;
         oval(k,s*b,.014-.004*j,-.147-.011*j,.229-.013*j,.026,.047,j%2?navy:0x354c70,
              .032,s*(.889-.071*j),s*(.05-.02*j),7,4)
       }
       for(let j=0;j<6;j++){
         oval(k,s*(.154+.065*j),.072-.002*j,-.068,.113,.017,.043,j%2?sea:0x477f89,.025,s*.986,0,6,4)
       }
       // The outer coverts overlap the flank in the folded pose.
       for(let j=0;j<7;j++){
         const a=.167+.076*j;
         oval(k,s*a,.038-.009*j,.174-.023*j,.14,.017,.042,
           j%3===1?0x284b61:0x1e3c54,.062,s*.624,-s*.052,9,5);
         oval(k,s*(a+.073),.048-.009*j,.122-.023*j,.056,.005,.013,
           j%3===1?0x89abb9:0x537e86,.062,s*.624,-s*.052,8,4)
       }
     }
     oval(k,s*.324,.056,.088,.303,.024,.045,sea,.041,s*.088,s*.062,10,5);
     oval(k,s*.608,.046,-.005,.191,.015,.028,edge,.031,s*.236,-s*.064,9,4,.204)
   }
   const geo=new T.InstancedBufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
   geo.setAttribute('feather',new T.Float32BufferAttribute(color,4));
   geo.setAttribute('part',new T.Float32BufferAttribute(parts,1));
   geo.setAttribute('row',new T.InstancedBufferAttribute(new Float32Array(count*2),2));
   geo.setIndex(idx);
   geo.instanceCount=0;
   return geo
}

export function rig(data){
 const frame=new T.Matrix4(),upright=new T.Matrix4(),temp=new T.Matrix4();
 const angle=new T.Euler(),scale=new T.Vector3();
 const pose=(i,v)=>{
    const {x,y,z,yaw,pitch,roll,phase:s,size,flap,spread:k,flight,dip}=v;
    const first=i*bones*16;
    frame.makeRotationFromEuler(angle.set(pitch,yaw,roll,'YXZ'));
    frame.scale(scale.setScalar(size));frame.setPosition(x,y,z);
    frame.toArray(data,first);
    function part(id,target,x,y,z,a,b,r,w=1,h=1,d=1){
      temp.makeRotationFromEuler(angle.set(a,b,r,'YXZ'));
      temp.scale(scale.set(w,h,d));
      temp.setPosition(x,y,z);temp.premultiply(target);
      temp.toArray(data,first+id*16)
    }
    const extend=flight*.862,shy=.221*cos(1.523*s)+.133*sin(.91*s);
    const headTilt=.049*sin(5.4*s)+1.984*dip+extend+.038;
    part(neck,frame,0,.153,.201,headTilt,shy*.73,.061*sin(.974*s),1,v.hue===3?.682:1,1);
    upright.copy(temp);
    part(head,upright,0,.272,.055,.1-.67*headTilt+dip*.657,shy,-.069*cos(1.31*s));
    part(tail,frame,0,.057,-.288,.139*cos(s*1.37)-.21*flight,.085*sin(3.127*s),0,1,1,v.hue===3?.59:1);
    for(let j=0;j<2;j++){
      const r=j===0?-1:1;
      part(j?right:left,frame,r*.126,.051,.141-.091*k,
        .137+.184*k*flap,r*(1.533-1.371*k),r*(.173*(1-k)+k*(.187+flap*.985)),
        .489+.535*k,.84+.16*k,.426+.574*k)
    }
 };
 return pose
}
