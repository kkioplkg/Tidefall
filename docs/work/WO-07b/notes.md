# WO-07b · 从第一炉到歇业牌

这轮依据 TF-162156E 的三个意见。固定种子、同一机位比较，手记中有前后图可拖动。

- [近处亮窗](old-lamp-blue.jpg)里的墙和顶棚改用室内灰泥，五种低饱和色，木护墙板、踢脚线和挂画线围着房间走。168 间近景房间的地址和作息没变。
- 495 扇更高或更远的窗，家具的边缘和明暗差收小，遮挡关系按可见深度计算。65 米内另画帘褶、窗台玻璃、书和花盆，合在原街道的小物件批次里。[贴窗看](old-curtain-blue.jpg)仍会看到隔着纱的简化室内，不能进入。写字楼的近窗也减弱椅背、隔墙和屏幕的反差。无门店的裙楼窗在傍晚分组落帘，保留天光和路灯反射。
- BRIO 06:00 开门，面包分四批卖完。晴天早上排三四人。15:00 准时撤掉最后一批面包，换歇业牌。右边一盏灯照着留到明天的篮子。左边的黄油箱是西岸农场送来的。
- `node current/experiments/riverday/brio.test.mjs` 通过十次时间切换与柜台互动。14:59 还可问店主，15:00 以后只能读歇业牌，第二天 06:00 补货。歇业时读取牌子不会增加和店主交谈的次数。
- `node current/experiments/riverday/windows.test.mjs` 检查八类近景房间、六类远窗、远近切换与作息。663 扇住宅窗在 19:29 亮 270 扇，23:00 亮 71 扇。房间越过距离阈值再回来，地址与窗型保持不变。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 687 | 6.44 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 849 | 8.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 756 | 6.33 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [upper-old=blue](upper-old-blue.jpg) | 334 | 3.43 | 新增机位 |
| [upper-side=fair](upper-side-fair.jpg) | 783 | 5.70 | 新增机位 |
| [old-high=blue](old-high-blue.jpg) | 530 | 4.04 | 新增机位 |
| [old-high=fair](old-high-fair.jpg) | 503 | 3.49 | 新增机位 |
| [upper-cafe=blue](upper-cafe-blue.jpg) | 574 | 4.25 | 新增机位 |
| [old-row=1380](old-row-1380.jpg) | 500 | 3.87 | 新增机位 |
| [brio=2174](brio-2174.jpg) | 658 | 4.66 | 新增机位 |
| [brio=899](brio-899.jpg) | 568 | 3.86 | 新增机位 |
| [brio=900](brio-900.jpg) | 368 | 2.34 | 新增机位 |
| [brio=blue](brio-blue.jpg) | 493 | 3.61 | 新增机位 |
| [brio=1380](brio-1380.jpg) | 217 | 1.57 | 新增机位 |
| [old-lamp=blue](old-lamp-blue.jpg) | 342 | 3.33 | 新增机位 |
| [old-curtain=blue](old-curtain-blue.jpg) | 423 | 3.49 | 新增机位 |
| [podium-wall=fair](podium-wall-fair.jpg) | 603 | 4.54 | 新增机位 |
| [podium-wall=blue](podium-wall-blue.jpg) | 480 | 3.46 | 新增机位 |
| [podium-wall=1380](podium-wall-1380.jpg) | 256 | 1.85 | 新增机位 |
| [brio=466](brio-466.jpg) | 704 | 5.11 | 新增机位 |
| [brio=2200](brio-2200.jpg) | 564 | 3.84 | 新增机位 |
| [brio=360](brio-360.jpg) | 575 | 3.89 | 新增机位 |
