# WO-06b · 檐灯下的南门与两户人家

从广场往金塔走，先看到檐下八个铜字，再看到门后亮着的钟。沿东廊出门，过了花店，街对面的 24 号门还给晚归的人留着灯。

## 这一轮的三处改动

1. [东廊上方](east-flank-blue.jpg) 的裙楼金属反光从檐口以上逐渐转冷。上层办公室仍按各自的作息亮灯。区域限制在金塔近处，保留从桥上看城市的暖带。
2. [广场](plaza-fair.jpg) 远望南门时，约 55 米宽的石廊在水池后展开。两侧各加三个有窗的开间，梁柱对齐下一层柱网。MERIDIAN 是离开底板的铜字，五盏外灯照字面。走近才看到 SOUTH HALL 的小门牌。
3. [东廊对街](east-cross-blue.jpg) 沿五栋楼原有转角收窗槛和上楣，玻璃后分组落帘。两道有灯、门禁和双层玻璃的住宅入口相隔约 53 米。门内是住户的私人空间，不开放参观。保留从东廊到两处门口的步行距离。

## 走路和对图

- `node current/experiments/riverday/east.test.mjs` 沿廊与对街两段走了 398.4 米，触发 8 项互动。第一次直走到 24 号时撞到花箱，移开树池和花箱后重走，两处门前都能到，门禁和橱窗仍有碰撞。
- `node current/experiments/riverday/civic.test.mjs` 进出门厅 220.3 米，15 次互动。观光梯全程和跳过都能上下，最高一步 7.4 厘米。
- 以 WO-06 同批次参数为准。两次 [桥头](bridge-blue.jpg) 截图解码后逐像素相同。在 960 × 600 的东侧街角截图中，抽取矩形 (252,103) 至 (668,248) 的裙楼，平均 RGB 由 (86,64,49) 降至 (52,46,44)。仅为截图取样，非现场照度。
- [调整前](before/plaza-blue.jpg) · [调整后](plaza-blue.jpg) · [近看字面与檐灯](steps-sign-blue.jpg) · [回家的人](courtyard-16-blue.jpg)
- 对完全被金塔实体挡住的东廊批次，先投影包围盒的八个角再决定是否跳过绘制。白天大厅由 634 次、593 万面回到 624 次、569 万面，剔除前后 JPG 文件哈希相同。任一角露出基座就保留整组。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 687 | 6.45 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [plaza=fair](plaza-fair.jpg) | 784 | 7.67 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [plaza=blue](plaza-blue.jpg) | 596 | 5.35 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [door=fair](door-fair.jpg) | 786 | 7.73 | [708 / 7.05](../../../design/evidence/baseline/door-fair.jpg) |
| [door=blue](door-blue.jpg) | 606 | 5.48 | [536 / 4.83](../../../design/evidence/baseline/door-blue.jpg) |
| [lobby=fair](lobby-fair.jpg) | 624 | 5.69 | [525 / 4.76](../../../design/evidence/baseline/lobby-fair.jpg) |
| [east-flank=fair](east-flank-fair.jpg) | 605 | 6.79 | [546 / 6.22](../../../design/evidence/baseline/east-flank-fair.jpg) |
| [east-flank=blue](east-flank-blue.jpg) | 560 | 5.18 | [514 / 4.67](../../../design/evidence/baseline/east-flank-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 849 | 8.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 756 | 6.33 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [wide=blue](wide-blue.jpg) | 527 | 4.46 | [525 / 4.48](../../../design/evidence/baseline/wide-blue.jpg) |
| [east-length=fair](east-length-fair.jpg) | 733 | 6.98 | 新增机位 |
| [east-length=blue](east-length-blue.jpg) | 559 | 4.93 | 新增机位 |
| [east-cross=blue](east-cross-blue.jpg) | 612 | 6.70 | 新增机位 |
| [east-opal=blue](east-opal-blue.jpg) | 586 | 6.97 | 新增机位 |
| [road-south=blue](road-south-blue.jpg) | 455 | 4.13 | 新增机位 |
| [road-north=blue](road-north-blue.jpg) | 442 | 3.96 | 新增机位 |
| [road-mid=fair](road-mid-fair.jpg) | 577 | 4.44 | 新增机位 |
| [south-band=blue](south-band-blue.jpg) | 748 | 7.35 | 新增机位 |
| [steps-sign=fair](steps-sign-fair.jpg) | 745 | 7.44 | 新增机位 |
| [steps-sign=blue](steps-sign-blue.jpg) | 574 | 5.24 | 新增机位 |
| [courtyard-24=fair](courtyard-24-fair.jpg) | 595 | 4.40 | 新增机位 |
| [courtyard-24=blue](courtyard-24-blue.jpg) | 491 | 3.46 | 新增机位 |
| [courtyard-16=blue](courtyard-16-blue.jpg) | 415 | 3.45 | 新增机位 |
