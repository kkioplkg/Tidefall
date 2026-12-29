import * as T from 'three'

// The press, the indexing crank and the optician follow the same clock.
// Coordinates in the drawing are metres relative to the front of the plinth.
export const datum={x:-218.55,y:16.316,z:-609.55}
export const axis=1.253,rim=.196,roller=.035,knob=.045,crankDepth=.182
const {sin,cos,PI,min,max,floor}=Math
const ease=(x,a,b)=>{
  x=min(1,max(0,(x-a)/(b-a)))
  return x*x*(3-2*x)
}
const span=11.6
export function action(t){
  const pair=floor(t/span),phase=t-pair*span,second=phase>=4.73
  const u=phase-(second?4.73:0)
  const inspect=ease(phase,9.02,9.44)-ease(phase,11.07,11.55)
  const light=(ease(phase,9.35,9.59)-ease(phase,10.86,11.32))*(.989+.011*cos(t*15))
  // Release before changing sectors. The return stroke is free of the ratchet.
  const feed=ease(u,2.61,3.58),reset=ease(u,3.78,4.58)
  const travel=ease(u,.17,1.17)-ease(u,1.36,2.34)
  const pressure=ease(u,.01,.214)-ease(u,2.302,2.56)
  const angle=.064+PI*.25*travel
  const gap=.024*(1-pressure)+.012*inspect
  const r=rim+roller+gap,c=cos(angle),s=sin(angle)
  const ballX=-r-.119,ballY=-.09
  const lever=.639-PI*.5*(feed-reset)
  const pivot=.285
  return {
    inspect,light,pressure,angle,gap,travel,lever,
    // A 2:1 reduction advances the eight jaws by exactly one notch.
    spin:(2*(pair%4)+Number(second)+feed)*PI*.25,
    shoe:[-r*c,axis+r*s,0],
    press:[ballX*c+ballY*s,axis-ballX*s+ballY*c,.101],
    crank:[pivot+.101*cos(lever),axis+.101*sin(lever),crankDepth],
    winding:ease(u,2.34,2.89)-ease(u,4.08,4.63),
  }
}
export function keeper(){
  const frame=new T.Matrix4(),step=new T.Matrix4(),e=new T.Euler(),pin=new T.Vector3()
  const {x,y,z}=datum
  let time=-Infinity,position
  const cycle=t=>{
    if(t!==time){time=t;position=action(t)}
    return position
  }
  return {
    x,y:y+.008,z:z+.549,yaw:PI,style:3,name:'Ivor',role:'灯罩修复师',
    private:true,noBlock:true,fixed:true,
    sample(t){
      const id=this.id||0,q=cycle(t),seed=id*1.715+.5
      // Watch the roller nip, the index dog, then the illuminated centre.
      // Preserve the resident's small saccades but suppress the idle gaze.
      const glance=sin(seed*.7+t*.77+1.36*cos(.71*t+seed))
      const h=1.023+.045*sin(id*2.27+.78)
      const feed=q.winding*(1-q.inspect),press=(1-q.winding)*(1-q.inspect)
      const targetX=-rim*cos(q.angle)*press+.285*feed
      const targetY=axis+rim*sin(q.angle)*press+(q.crank[1]-axis)*.551*feed
      const height=.008+1.535*h-targetY,range=Math.hypot(.544,targetX)
      this.lookYaw=Math.atan2(-targetX,.544)-.292*glance+.021*sin(.87*t)
      this.lookPitch=Math.atan2(height,range)+Math.asin(.11*h/Math.hypot(height,range))+.012*cos(t*1.71)
      this.speed=this.stride=0;this.act='idle'
      return this
    },
    work(t,s){
      const q=cycle(t),target=s>0?q.press:q.crank
      // Match pilots.js work wrists. The handle is supported by the pads
      // just below the knuckles, never skewered through the centre of a palm.
      const id=this.id||0,h=1.023+.045*sin(id*2.27+.78)
      const idle=.45+.52*sin(id*1.715+.5+t*.45)
      const grip=s>0?.234+.255*q.travel:.294+.126*q.winding
      frame.makeScale(-.001*(h+.031+.022*cos(id*4.02)),.001*h,-.001*h)
      frame.multiply(step.makeRotationFromEuler(e.set(.017*idle,.05*idle,-.036*idle,'YXZ')))
      frame.multiply(step.makeRotationFromEuler(e.set(-1.56+.037*sin(3*t+s),-s*.184,0,'YXZ')))
      frame.multiply(step.makeRotationY(-s*(1.467-.48*grip)))
      pin.set(-s*(16.46+knob*1000/h),-75,6).applyMatrix4(frame)
      return [x+target[0]-pin.x,y+target[1]-pin.y,z+target[2]-pin.z,grip,[s*.609,-1.29,-.239]]
    }
  }
}
