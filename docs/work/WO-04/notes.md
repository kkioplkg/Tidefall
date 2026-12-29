# WO-04 · 柳岸 27 号 · 在回家路上借一本书

在旧港桥上往家看，靠河的红砖山墙下有一排绿灯。沿 [转角的檐廊](willow-tea-blue.jpg) 走到 [蓝色借阅门](foglight-entry-blue.jpg)，按 E 可以读今天天气、翻登记簿、借书、看投信口、坐在临河的长桌旁。出门在还书箱交还。沿门牌指示穿过 [右侧那道拱门](willow-step-blue.jpg) 就是回二楼的楼梯。

- 拆除实心的西翼首层，留住屋顶、原有家和楼梯。借阅室 6.5 × 9 米，四张椅子、四盏绿罩灯，书架、梯子、邮票和窗台上的猫都是几何体。木廊进深约 3.2 米，檐下设四张圆桌和两把红伞。另有一处只能从窗外看的小茶铺。
- 西面净长只有 12.6 米，檐廊沿西面转到北面。两面贴楼共约 20 米。蓝色的 27 号门保留在能真正上楼的拱门内，靠左一端设指向牌。山墙侧增加有窗台、帘子、屋内灯光的邻居窗。玩家家的正窗仍在原来的北立面，完整的家居变化留到 WO-14。
- 黑板按同一个天气种子、日期和旧港分区读取游戏预报。两株垂柳使用原有风和树木分级绘制。河邮车以 96 秒为周期沿河送信。

**从桥上回头**　[19:29](bridge-home-blue.jpg) 和 [23:00](bridge-home-1380.jpg) 看到的是同一段廊。把最靠近住家的几盏桥灯换成磨砂灯罩，檐下反射灯把光投到街面。22 点借阅处熄灯，22 点半茶铺关灯。还书箱继续可用，[窗边的一盏灯](foglight-room-1380.jpg) 给夜归的人留着。公寓楼下原有的白窗换成 [版画工作室](willow-shop-blue.jpg)，屋内有木版、压纸机和正在装框的画，可隔窗看。

**斜穿广场**　从桥上 (40, 3) 直接走向 (75.19, 26.19)，在旧提交 `a2a34e5` 可以复现卡在 (69.99, 22.74) 的问题。拆掉直线上的柱脚，保留两侧斜撑和双横梁，12 个方向试走均可抵达。复现路线纳入以下测试。

**操作回归**　仓库根目录执行 `node current/experiments/riverday/frontage.test.mjs`。三次起点放置后用真实移动控制走过约 163 米，包括 Sapphire 研究所和借阅至回家。触发 8 次交互，确认借还状态和到家标志，单步最大高度变化约 0.061 米。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 679 | 6.48 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [home-gable=gold](home-gable-gold.jpg) | 459 | 4.03 | [421 / 3.75](../../../design/evidence/baseline/home-gable-gold.jpg) |
| [home-gable=blue](home-gable-blue.jpg) | 437 | 3.82 | [401 / 3.54](../../../design/evidence/baseline/home-gable-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 845 | 8.18 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 283 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 736 | 6.38 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [home-gable=fair](home-gable-fair.jpg) | 439 | 3.87 | 新增机位 |
| [willow-back=blue](willow-back-blue.jpg) | 430 | 4.83 | 新增机位 |
| [willow-tea=blue](willow-tea-blue.jpg) | 294 | 2.82 | 新增机位 |
| [willow-tea=fair](willow-tea-fair.jpg) | 433 | 3.53 | 新增机位 |
| [foglight-entry=blue](foglight-entry-blue.jpg) | 380 | 3.45 | 新增机位 |
| [foglight-entry=fair](foglight-entry-fair.jpg) | 384 | 3.50 | 新增机位 |
| [foglight-room=fair](foglight-room-fair.jpg) | 240 | 3.07 | 新增机位 |
| [foglight-room=blue](foglight-room-blue.jpg) | 373 | 3.68 | 新增机位 |
| [foglight-desk=blue](foglight-desk-blue.jpg) | 111 | 1.46 | 新增机位 |
| [willow-step=blue](willow-step-blue.jpg) | 218 | 2.31 | 新增机位 |
| [bridge-home=blue](bridge-home-blue.jpg) | 339 | 3.97 | 新增机位 |
| [home-gable=1380](home-gable-1380.jpg) | 278 | 3.06 | 新增机位 |
| [foglight-room=1380](foglight-room-1380.jpg) | 191 | 2.66 | 新增机位 |
| [willow-shop=blue](willow-shop-blue.jpg) | 248 | 2.66 | 新增机位 |
| [willow-shop=fair](willow-shop-fair.jpg) | 385 | 3.36 | 新增机位 |
| [bridge-home=1380](bridge-home-1380.jpg) | 415 | 3.94 | 新增机位 |
| [willow-tea=1380](willow-tea-1380.jpg) | 258 | 2.58 | 新增机位 |
| [willow-back=gold](willow-back-gold.jpg) | 449 | 5.04 | 新增机位 |
