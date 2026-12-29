# WO-07 · 隔着窗子看老街

沿码头走过绿雨篷，抬头看 [Rosewater 的二楼](upper-old-blue.jpg)。窗内有放着绿灯的写字台、钢琴、裁缝桌、书架和养花的房间。晴午沿着墙侧看得到窗框与内墙的距离。[改动前的同一扇窗](before/upper-old-blue.jpg) 与 [晴午](upper-old-fair.jpg) 都能在散步手记对照。新增近景的对照文件使用同一批机位在 `a4771bd` 上重拍。

- 河岸主线和沿街转角二层共放置 168 间有家具的浅房间。进深约 3 米，玻璃退进 15.2 厘米，使用 8 种陈设。原有底层 149 处非门橱窗按街段加入读物、烤盘、花或茶桌，橱窗和邻居住宅均只供观看。楼上实体房间共约 17 万三角面，按街段在 87 米附近切换远景，和底层共用的小物件另计。
- 远处住宅由 6 种随视角变化的房间组成，幕墙近处可辨认工位、长会议桌与走廊。写字楼用视差模拟约 15 厘米窗洞，省去逐窗建模。行走靠近老街时按街段切换，时间与灯光状态连续。远景简化了家具和窗帘，远近不是逐件相同。
- `node current/experiments/riverday/windows.test.mjs` 核对了住户时刻表、模板、相邻房间、远近切换与跳时返回。老街排屋上层的 663 个窗位，19:29 有 270 个计划亮灯（40.72%），23:00 有 71 个（10.71%）。有家具的 168 间分别为 69 和 20。按日程计数，画面中能看到的窗还受遮挡、反光与距离影响。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 686 | 6.48 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 809 | 5.92 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 688 | 7.13 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 847 | 8.18 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 758 | 6.38 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [wide=blue](wide-blue.jpg) | 526 | 4.49 | [525 / 4.48](../../../design/evidence/baseline/wide-blue.jpg) |
| [pier=blue](pier-blue.jpg) | 668 | 5.14 | 新增机位 |
| [upper-old=fair](upper-old-fair.jpg) | 522 | 4.33 | 新增机位 |
| [upper-old=blue](upper-old-blue.jpg) | 456 | 3.50 | 新增机位 |
| [upper-side=blue](upper-side-blue.jpg) | 472 | 3.52 | 新增机位 |
| [upper-side=fair](upper-side-fair.jpg) | 634 | 4.46 | 新增机位 |
| [old-row=blue](old-row-blue.jpg) | 715 | 4.76 | 新增机位 |
| [old-row=1380](old-row-1380.jpg) | 284 | 1.75 | 新增机位 |
| [old-high=blue](old-high-blue.jpg) | 432 | 3.53 | 新增机位 |
| [old-high=fair](old-high-fair.jpg) | 503 | 3.51 | 新增机位 |
| [study-walk=blue](study-walk-blue.jpg) | 879 | 5.92 | 新增机位 |
| [upper-cafe=blue](upper-cafe-blue.jpg) | 440 | 3.63 | 新增机位 |
| [upper-cafe=fair](upper-cafe-fair.jpg) | 466 | 3.30 | 新增机位 |
