# WO-14c · 让散步跨过今天

[使用说明和界面实拍](../bookmarks/README.md) · [在柜台前开始](../index.html#inkbook) · [读回书签](../bookmarks/restored.jpg)

如果已经借了书，记住家在哪个窗后，或在金塔认出了镜湖，下次不必再从零开始。按 `/` 在指南顶部手动导出文件。载入前显示地点、日期、时间和文件名，确认后才替换进度。画质设置和声音仍以当前设备为准。

![从镜湖打开午后的书签](../bookmarks/preview.jpg)

## 存取范围

- 兼容标识以 WO-14b 的地图、地面和物件为起点。当前格式版本 1。文件只在兼容的世界和相同的天气种子下使用。日期包含经过的整天，跳过半天再打开不会把第二天的正午当作第一天。
- 已经坐下或开启望远镜时，记录落座前的合法站姿。不会在下一次散步直接坐进椅子或载具。靠岸、落地、到站后才能使用。
- 保留公寓、柠檬树、书与回信、沿途到访、果酱、BRIO 留画的时间。倒茶、浇水、正在播放的声音与指路在恢复时结束。只在玩家手动选取文件时读取。没有后台自动存档。
- 文件限定为单行 JSON，检查字段、时刻、世界、天气种子、内容一致性和站位。文件校验用于发现损坏。打开、预览和取消都不改当前散步。

## 复核

用新版离线试玩核对 34 个地图地标和 353 个可落脚机位，另试房间开关、还书再借、星台与沿途互动。界面测试关闭原页面，从独立的夜景页面选取文件，在确认后回到第二天 12:14 的借阅处。书仍在身上，登记簿翻到第二次，当前模式为步行。

[文件与状态测试](../../../current/experiments/riverday/keepsake.test.mjs) · [浏览器下载、取消、恢复](../../../current/experiments/riverday/bookmark-panel.test.mjs)。对准同样的时刻把 30 个基线机位与 WO-07c 逐一核对。五条视线保留在下面。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 681 | 6.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 311 | 4.10 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 430 | 6.19 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
