// The map uses the same physical markers as the walk. Heights at ground
// destinations are re-sampled by the solver before placing the resident.
export const crossings=[
 ['lyre','风弦桥','引桥 · 沿河向北出城',-1105,-2108,12.796,1.927,-.004,61],
 ['braids','银汊原','银色水道与草滩',-1644,-2644,58.149,-1.034,-.135,48],
 ['bend','回流湖','湖畔长坡 · 望向河湾',-2256,-3513,28.843,-2.711,-.041,52],
 ['wester','长风岬','从草坡眺望群岛',-3546.74,-4038.05,61.216,.742,-.082,48],
 ['lantern','西岬航标','灯塔下 · 远眺海岸',-3995,-4326,51.3743,-.364,.307,58]
].map(([id,name,caption,x,z,y,a,b,fov])=>({id,name,caption,level:'street',pose:{x,z,y,a,b,fov,shift:.16}}));
export const northernIds=['lyre','braids','bend','inland','cape','strand','wester','lantern'];
