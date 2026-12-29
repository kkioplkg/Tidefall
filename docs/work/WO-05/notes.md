# WO-05 · 金塔的第一层

雨后沿铜线进门，先听一听接待员怎么说，再去坐电梯。中间一樘上 148 层，左右的住户梯和议会梯只作陈设。四十七夜石刻边的小门通向信箱厅，报纸露出一角。试试走到柜前读一下，有一条关于楼上的消息。

- 门厅和电梯都在前庭轴线上。塔身、上层平台、原来的广场铺装与刻度仍在。局部 12 米石材基座托住原裙楼，门头由三组敞开的平开门、双层采光和两翼 5.4 米高柱廊组成。压低柱灯，保留门前人员的暗色轮廓。
- 进门右边是有低台面的接待长桌和石刻。左边有旧港的锚、两张能坐的木椅和寄衣处。中间的钟随游戏时间走动。访客簿的落款只在本次游玩里记住。信箱厅有侧门，这一轮先通到室外，接下来的东廊单独验收。
- 观光梯底层门洞约 3 × 3.2 米。门板横移收进门套，外部轿厢、上层站台仍走原来的线路。按 E 可提前到站。
- `node current/experiments/riverday/civic.test.mjs` 只在广场放置一次，之后使用游戏行走、坐下和乘梯逻辑。220.3 米，三组门往返，15 个动作，最大步差 7.4 厘米。门全开时两片门板内沿相距 3.088 米。完整上行、跳过下行、跳过上行、完整下行后，门都已闭合。
- 试玩文件可以直接加 `?seed=331&at=1169#meridian-door`、`#meridian-lobby` 或 `#meridian-post`。手记中的近景有些从一旁取景，实际落脚点都在可走的地面。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 687 | 6.44 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [plaza=fair](plaza-fair.jpg) | 756 | 7.44 | [751 / 7.34](../../../design/evidence/baseline/plaza-fair.jpg) |
| [plaza=blue](plaza-blue.jpg) | 573 | 5.13 | [569 / 5.03](../../../design/evidence/baseline/plaza-blue.jpg) |
| [door=fair](door-fair.jpg) | 759 | 7.51 | [708 / 7.05](../../../design/evidence/baseline/door-fair.jpg) |
| [door=blue](door-blue.jpg) | 584 | 5.27 | [536 / 4.83](../../../design/evidence/baseline/door-blue.jpg) |
| [lobby=fair](lobby-fair.jpg) | 603 | 5.60 | [525 / 4.76](../../../design/evidence/baseline/lobby-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 849 | 8.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 756 | 6.33 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [lobby=blue](lobby-blue.jpg) | 467 | 4.92 | 新增机位 |
| [lobby=rain](lobby-rain.jpg) | 624 | 5.70 | 新增机位 |
| [meridian-bell=blue](meridian-bell-blue.jpg) | 497 | 3.86 | 新增机位 |
| [meridian-anchor=blue](meridian-anchor-blue.jpg) | 425 | 4.87 | 新增机位 |
| [meridian-stone=fair](meridian-stone-fair.jpg) | 495 | 3.94 | 新增机位 |
| [meridian-map=blue](meridian-map-blue.jpg) | 524 | 3.97 | 新增机位 |
| [meridian-side=fair](meridian-side-fair.jpg) | 517 | 3.92 | 新增机位 |
| [meridian-stoop=fair](meridian-stoop-fair.jpg) | 479 | 4.31 | 新增机位 |
| [meridian-view=blue](meridian-view-blue.jpg) | 609 | 4.68 | 新增机位 |
| [meridian-out=rain](meridian-out-rain.jpg) | 483 | 4.36 | 新增机位 |
| [meridian-walk=blue](meridian-walk-blue.jpg) | 420 | 4.11 | 新增机位 |
| [door=rain](door-rain.jpg) | 771 | 7.54 | 新增机位 |
| [lobby=1380](lobby-1380.jpg) | 544 | 4.99 | 新增机位 |
| [meridian-post=blue](meridian-post-blue.jpg) | 369 | 3.34 | 新增机位 |
| [meridian-return=blue](meridian-return-blue.jpg) | 285 | 3.46 | 新增机位 |
