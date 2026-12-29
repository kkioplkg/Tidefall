# WO-06 · 东廊的二十个开间

从金塔南门进去，在石刻右边转入信箱厅，出东侧沿着有顶的路走，经过一排窗和长椅，前面就是 Opal。沿街走到北门，路过花店、风扇修理铺、报架、潮议会的公告、诊所、托儿所和寄信的地方。报上提到的小学也是信箱里那一期的主角。

- 直墙分 16 个开间，净立面 99.418 米。南北斜面各借两间，每间 5.962 米，共 123.266 米。廊宽约 5 米，檐底约 5.4 米。连廊接入处的两根落地柱改作高位斜撑，直行不会碰柱。通向北端的路在转角顺墙拐弯。
- 20 处有门的店面或展示窗里，7 处可以进门，其他从街上看。进门区域是小店前厅。五金、帘框、柜台、花筒、风扇、课桌、信格与咖啡机都有实体。Opal、Vale、Cobalt、Lantern、Aeromail 等名称取自[旧版街区](../../../legacy/src/auric-print.js)。
- 20:00 和 20:37 均有 10 个开间在营业或保留公共照明。歇业会撤掉店员、收灯，门口的公共前厅仍能避雨。店铺里没有交易。树下有坐席，雨中这排街树和步行廊之间的行人减少。
- `node current/experiments/riverday/east.test.mjs` 用游戏控制器从金塔大厅走 287.1 米到北门，逐个进入七处前厅，并在托儿所窗外读画。沿途共 8 个互动。检查各入口玻璃和后墙没有穿透。南门到 148 层另用 `civic.test.mjs` 回归。
- 东廊对应新机位和 `east-flank` 原机位。近景按可走位置入场，部分照片站在路沿边，试玩会离开路沿半步。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 687 | 6.44 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [east-flank=fair](east-flank-fair.jpg) | 598 | 6.76 | [546 / 6.22](../../../design/evidence/baseline/east-flank-fair.jpg) |
| [east-flank=blue](east-flank-blue.jpg) | 554 | 5.15 | [514 / 4.67](../../../design/evidence/baseline/east-flank-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 849 | 8.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 756 | 6.33 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [east-length=fair](east-length-fair.jpg) | 726 | 6.95 | 新增机位 |
| [east-length=blue](east-length-blue.jpg) | 553 | 4.91 | 新增机位 |
| [east-opal=fair](east-opal-fair.jpg) | 723 | 7.66 | 新增机位 |
| [east-opal=blue](east-opal-blue.jpg) | 550 | 5.33 | 新增机位 |
| [east-vale=blue](east-vale-blue.jpg) | 620 | 6.81 | 新增机位 |
| [east-repair=fair](east-repair-fair.jpg) | 698 | 7.40 | 新增机位 |
| [east-lantern=blue](east-lantern-blue.jpg) | 711 | 7.52 | 新增机位 |
| [east-clinic=fair](east-clinic-fair.jpg) | 714 | 7.38 | 新增机位 |
| [east-small=fair](east-small-fair.jpg) | 526 | 6.73 | 新增机位 |
| [east-mail=blue](east-mail-blue.jpg) | 440 | 4.56 | 新增机位 |
| [east-cross=blue](east-cross-blue.jpg) | 605 | 6.67 | 新增机位 |
| [east-late=1257](east-late-1257.jpg) | 477 | 4.63 | 新增机位 |
| [east-north=blue](east-north-blue.jpg) | 504 | 4.63 | 新增机位 |
| [east-join=rain](east-join-rain.jpg) | 640 | 4.91 | 新增机位 |
| [east-bend=blue](east-bend-blue.jpg) | 590 | 4.64 | 新增机位 |
| [east-sign=blue](east-sign-blue.jpg) | 582 | 5.81 | 新增机位 |
| [east-length=1380](east-length-1380.jpg) | 557 | 6.12 | 新增机位 |
| [east-board=blue](east-board-blue.jpg) | 474 | 6.55 | 新增机位 |
| [east-counter=blue](east-counter-blue.jpg) | 590 | 6.89 | 新增机位 |
| [east-garden=blue](east-garden-blue.jpg) | 457 | 4.02 | 新增机位 |
| [east-arcade=rain](east-arcade-rain.jpg) | 615 | 4.55 | 新增机位 |
