# WO-12b · 走到水面上

[从第三道石阶看塔](steps-spire-blue.jpg) ｜ [同一个机位，日落前](steps-spire-gold.jpg) ｜ [桥下看石阶](quay-view-fair.jpg) ｜ [新城水边入夜](dune-promenade-blue.jpg)

沿旧港桥往东走，出桥左转，沿着栏杆走到第三只救生圈。向河面走两步再右转，能顺着扶手走下十七级石阶。水面就在脚下半米。沿岸继续向北，到 WILLOW 渡口乘船。出了新城渡口往上游走，靠水一侧有上下两层步道。

## 林恩河的两边

- 近处三段石阶沿码头原有的铁栏柱网开口，相隔约 18 米。最低一级离水 0.486 米。木护舷、救生圈、系船桩和可以读的三组铁环各在自己的位置。石面越接近水，苔痕越密。旧港桥的尖头栏杆没有改。
- DUNE 除了原来的船闸，多了一个离水 0.60 米的木台。上层石铺、下层木铺，两侧各十六级台阶，走哪边都能绕回街上。上午晚些时候到傍晚，天气允许时会有人带着杯子来。茶架旁的长椅空着半边，另一头的长椅也能坐。木台上的水尺和旧港第二组铁环讲的是同一件事。只在檐下与踏步边缘加灯。
- 西岸沿用[河湾的卵石草坡与低路](bank-walk-fair.jpg)。[湖岸](lake-pier-fair.jpg)沿用直接入水的草和芦苇。渡船仍从闸门处乘坐。水尺是历史标记，月潮与浅洲没有加入本轮。

## 复走

`node current/experiments/riverday/banks.test.mjs` 用玩家控制器走约 313 米，读三组系船环，坐过两层的长椅，读水尺，乘船往返。沿上下两层与岸边护栏测 613 个边界点，最大单帧高度变化约 2.52 厘米。船线采样间隔 0.125 米，航迹中心与新平台平面最近距离约 12.69 米。

在 30 个基线机位重拍，调用与面数都在预算内。与 [WO-12](../WO-12/notes.md) 对照，旧港桥正面的白天和蓝调 JPEG 各通道平均绝对差取两位小数均是 0.00。从[桥上斜看旅店](inn-ferry-blue.jpg)时能看到新码头。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=fair](bridge-fair.jpg) | 747 | 6.93 | [913 / 8.97](../../../design/evidence/baseline/bridge-fair.jpg) |
| [bridge=blue](bridge-blue.jpg) | 765 | 7.05 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 665 | 5.79 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-pier=blue](lake-pier-blue.jpg) | 621 | 5.48 | [565 / 5.24](../../../design/evidence/baseline/lake-pier-blue.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.96 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 760 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [inn-ferry=blue](inn-ferry-blue.jpg) | 305 | 4.19 | 新增机位 |
| [willow-quay=fair](willow-quay-fair.jpg) | 872 | 6.72 | 新增机位 |
| [steps-bend=fair](steps-bend-fair.jpg) | 461 | 4.82 | 新增机位 |
| [steps-town=fair](steps-town-fair.jpg) | 400 | 4.95 | 新增机位 |
| [steps-descent=fair](steps-descent-fair.jpg) | 635 | 4.53 | 新增机位 |
| [steps-down=blue](steps-down-blue.jpg) | 795 | 6.36 | 新增机位 |
| [steps-leaf=fair](steps-leaf-fair.jpg) | 507 | 4.65 | 新增机位 |
| [steps-spire=fair](steps-spire-fair.jpg) | 772 | 6.29 | 新增机位 |
| [steps-latch=fair](steps-latch-fair.jpg) | 253 | 3.77 | 新增机位 |
| [bank-walk=fair](bank-walk-fair.jpg) | 488 | 4.83 | 新增机位 |
| [dune-glass=fair](dune-glass-fair.jpg) | 400 | 3.98 | 新增机位 |
| [dune-down=fair](dune-down-fair.jpg) | 207 | 2.98 | 新增机位 |
| [dune-promenade=fair](dune-promenade-fair.jpg) | 374 | 4.21 | 新增机位 |
| [dune-promenade=blue](dune-promenade-blue.jpg) | 509 | 4.83 | 新增机位 |
| [dune-salon=blue](dune-salon-blue.jpg) | 532 | 4.83 | 新增机位 |
| [dune-repair=fair](dune-repair-fair.jpg) | 628 | 4.78 | 新增机位 |
| [dune-river=fair](dune-river-fair.jpg) | 603 | 5.04 | 新增机位 |
| [dune-bow=gold](dune-bow-gold.jpg) | 379 | 3.82 | 新增机位 |
| [dune-ride=fair](dune-ride-fair.jpg) | 469 | 4.41 | 新增机位 |
| [steps-spire=blue](steps-spire-blue.jpg) | 882 | 6.81 | 新增机位 |
| [steps-spire=gold](steps-spire-gold.jpg) | 901 | 6.98 | 新增机位 |
| [quay-rings=fair](quay-rings-fair.jpg) | 526 | 4.34 | 新增机位 |
| [quay-mouth=fair](quay-mouth-fair.jpg) | 465 | 4.71 | 新增机位 |
| [quay-view=fair](quay-view-fair.jpg) | 481 | 4.80 | 新增机位 |
| [dune-tea=fair](dune-tea-fair.jpg) | 399 | 4.11 | 新增机位 |
| [dune-tea=blue](dune-tea-blue.jpg) | 533 | 4.73 | 新增机位 |
| [dune-gate=fair](dune-gate-fair.jpg) | 465 | 4.35 | 新增机位 |
| [dune-planks=fair](dune-planks-fair.jpg) | 475 | 4.42 | 新增机位 |
