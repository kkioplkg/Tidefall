# WO-03 · 从桥头辨认金塔

桥头的画面仍然先看到塔，接着能分出高处亮着的环景厅、四道分段铜肋和楼下的办公室。柱头改回金属，在雨篷格栅里嵌筒灯。收掉周围楼的整圈灯带和覆盖整个商业区的橙色补光。

[广场入夜](plaza-blue.jpg) 和 [夜里十一点](plaza-1380.jpg) 可以比较同一立面的变化。每间办公室按四格窗固定分组。傍晚办公室、住宅、基座的目标亮窗概率分别约为 20%、40%、30%，夜深为 3%、10%、10%，办公楼偶尔留一层夜班。比例针对塔群的幕墙着色器，按位置抽样，单幅截图不必恰好等于概率。老街独立的木窗留到 WO-07。

几何也做了少量调整。把原来无边界的泛光改成每段最长 36 米的实物灯槽，环景厅下沿加了一道会在夜间减光的檐板。机位、层高和通路均保持原样。

蓝塔前两束冷光的功率各降低一半。保留局部蓝色作为方位提示，让河里的长倒影仍以金塔的暖光为主。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 679 | 6.48 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [plaza=blue](plaza-blue.jpg) | 569 | 5.02 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [door=blue](door-blue.jpg) | 536 | 4.84 | [536 / 4.83](../../../design/evidence/baseline/door-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 845 | 8.18 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-pier=blue](lake-pier-blue.jpg) | 565 | 5.24 | [565 / 5.24](../../../design/evidence/baseline/lake-pier-blue.jpg) |
| [south-window=fair](south-window-fair.jpg) | 283 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 736 | 6.38 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [wide=blue](wide-blue.jpg) | 525 | 4.49 | [525 / 4.48](../../../design/evidence/baseline/wide-blue.jpg) |
| [bridge=1380](bridge-1380.jpg) | 910 | 8.93 | 新增机位 |
| [plaza=1380](plaza-1380.jpg) | 619 | 6.68 | 新增机位 |
