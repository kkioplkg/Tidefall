# WO-12 · 白榆合拢的地方

[新城大道](elm-arch-fair.jpg) ｜ [同一个路口，之前](before/elm-arch-fair.jpg) ｜ [老街](pier-fair.jpg) ｜ [走出城后](tread-fair.jpg)

从旧港桥出发，脚下是长条花岗岩。街角的红砖斜着铺，路面上两道磨平的银线能跟到旧街尽头。越过混合街区的浅色水泥砖，沿河的路渐渐转弯。到白榆树下，路边就有一条赭红色的自行车道了。

## 树与道路

- 旧港桥头与河弯留柳，老街添了 17 株小叶椴。新城大道种有 59 株白榆，长桥两端另有 3 株，树高实测约 19.8 到 21.9 米。在 27 处成对的树位上，两侧最远的枝叶都越过了车道中线。路口、换乘和通往店铺的地方留空。靠前庭的是 10 株方冠椴，脚下仍然是放射状的铺地。
- 从里程 680 到 1141 米，铺 7 米车行道，路边分出 1.5 米树池、深色小料石和一条 2.5 米宽的双向自行车道。原来沥青面约 6.84 米，显得空阔也和路边没分区有关。人行道改用 0.6 × 1.2 米浅色石板。这次可以沿自行车道走，尚不能骑车。
- 镜湖沿线有 53 株桦树，向水面过渡成疏柳和桤木。环路收为 2.5 米，碎石路面会积水。旅店前的柳和栈桥远处的桦树已调整过位置，二楼的茶座灯和远处钟楼都留在视野里。到草甸深处，土路随脚印收窄到约 0.6 米，两侧的草重新长到路边。
- 镜湖到晴棚之间的空地和麦田西面的地平线留空。林恩河、云层、行星和天气时间表沿用上一轮。河岸台阶单独验收。

## 沿路复走

在仓库根目录用 `node current/experiments/riverday/avenue.test.mjs` 验证三条骑行线，每隔 25 厘米检查一次，5,535 个位置无阻。沿车道往返、沿老街走向金塔、沿镜湖绕行整圈，合计 3,323 米。另跑过 `skiff.test.mjs` 和 `npm run test:walk`。

树叶会让靠近湖岸的机位多画一些物体。给两组原本在背后也整组绘制的人物补了保守的可见范围。`people-bounds.test.mjs` 在 20 个运动采样中检查了 1,933,200 个蒙皮顶点，最远约 1.63 米，采用的半径是 3.2 米。30 张基线机位都在原有的调用与面数预算内。[桥上](bridge-blue.jpg)、[栈桥](lake-pier-fair.jpg)、[南窗](south-window-fair.jpg)、[北窗](north-window-fair.jpg)、[草甸](meadow-back-gold.jpg) 对上轮 JPEG 的单通道平均绝对差最大为 1.40 / 255，树木与铺装有变化。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=fair](bridge-fair.jpg) | 745 | 6.91 | [913 / 8.97](../../../design/evidence/baseline/bridge-fair.jpg) |
| [bridge=blue](bridge-blue.jpg) | 763 | 7.03 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 805 | 6.36 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 518 | 5.15 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [sapphire=blue](sapphire-blue.jpg) | 635 | 5.65 | [573 / 4.96](../../../design/evidence/baseline/sapphire-blue.jpg) |
| [plaza=fair](plaza-fair.jpg) | 610 | 5.41 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 665 | 5.80 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-west=fair](lake-west-fair.jpg) | 315 | 3.90 | [347 / 5.11](../../../design/evidence/baseline/lake-west-fair.jpg) |
| [lake-sw=fair](lake-sw-fair.jpg) | 165 | 3.14 | [154 / 2.94](../../../design/evidence/baseline/lake-sw-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 3.99 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 760 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [wide=fair](wide-fair.jpg) | 536 | 4.57 | [740 / 7.00](../../../design/evidence/baseline/wide-fair.jpg) |
| [elm-arch=fair](elm-arch-fair.jpg) | 572 | 5.30 | 新增机位 |
| [elm-arch=blue](elm-arch-blue.jpg) | 575 | 5.30 | 新增机位 |
| [elm-road=wet](elm-road-wet.jpg) | 601 | 5.48 | 新增机位 |
| [elm-cycling=gold](elm-cycling-gold.jpg) | 638 | 5.78 | 新增机位 |
| [elm-sun=gold](elm-sun-gold.jpg) | 280 | 2.69 | 新增机位 |
| [elm-path=fair](elm-path-fair.jpg) | 605 | 5.52 | 新增机位 |
| [elm-mark=fair](elm-mark-fair.jpg) | 448 | 4.75 | 新增机位 |
| [elm-river=blue](elm-river-blue.jpg) | 537 | 5.30 | 新增机位 |
| [elm-end=fair](elm-end-fair.jpg) | 506 | 4.64 | 新增机位 |
| [walk-grate=fair](walk-grate-fair.jpg) | 662 | 5.84 | 新增机位 |
| [willow-quay=fair](willow-quay-fair.jpg) | 736 | 6.08 | 新增机位 |
| [silver-bark=fair](silver-bark-fair.jpg) | 349 | 4.27 | 新增机位 |
| [lime-court=fair](lime-court-fair.jpg) | 439 | 4.58 | 新增机位 |
| [elm-bricks=fair](elm-bricks-fair.jpg) | 502 | 4.68 | 新增机位 |
| [tread=fair](tread-fair.jpg) | 188 | 3.12 | 新增机位 |
| [tread-west=fair](tread-west-fair.jpg) | 163 | 3.59 | 新增机位 |
| [track-bridge=fair](track-bridge-fair.jpg) | 374 | 4.76 | 新增机位 |
| [pier=wet](pier-wet.jpg) | 747 | 6.12 | 新增机位 |
| [inn-ferry=blue](inn-ferry-blue.jpg) | 434 | 4.76 | 新增机位 |
