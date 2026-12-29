# WO-09 · 窗边的空位

**玛戈的门，楼上的灯**　从旧港桥望过去，靠水的二层多了一段木凸窗。柳岸 27 号北侧露台能看见同一盏褶罩灯。树和旧雨棚都还在，街灯沿路挪了几块铺石的位置。临近午夜，厨房、吊灯、客房依次暗下去，空桌的灯留到天亮。

## 走法

按 M 选择河畔旅店，进入玛戈，向左转上木梯。到第一个平台向右穿过门框，绕过钥匙柜，从茶室往河边走。第三张桌的椅子一直空着。靠近按 E 翻面，再按 E 或 Esc 放回。回到平台，走另一段楼梯到三楼，03 室的写字台上放着一本留言簿。按 M 也能直接离开。

- [旧港桥](inn-ferry-1438.jpg) · [27 号露台](inn-terrace-1438.jpg) · [茶室](inn-tea-blue.jpg) · [窗边](inn-third-1380.jpg) · [明信片背面](inn-letter-blue.jpg) · [客房](inn-room-blue.jpg)
- 从 [旧版的信纸](../../../legacy/src/aurora-letter.js) 移入原文、手写排版和邮戳。新画了旧港小幅印刷面，正反两面绕同一根轴翻转。五行字在测试时与旧版逐字比较。
- 开放厨房前六张餐桌，午间使用三张，晚间六张。23:10 后只留里侧的一位客人和收拾的店员，23:45 撤最后一桌。人物沿用同一套喝茶动作，分开头饰、眼镜、衣服和动作起点。未加入点菜或消费。
- 茶室六张桌独立于一楼，凸窗座没有坐下提示。寄放的船箱、钥匙柜、比本地时间快两分钟的钟和客房留言簿，都在楼梯沿线。读信会让留言簿翻到另一页，效果保留在本次走访中。
- 屋顶、沿街店名和楼宽保留。六扇楼上住宅窗改成实景开口，余下 657 扇住宅窗在 19:29 亮 268 扇，23:00 亮 70 扇。沿街卧室、楼梯、茶室和餐桌灯按各自的时间表点亮。

## 检查

`node current/experiments/riverday/inn.test.mjs` 从街上开始，来回走约 110 米，检查两段共 46 级台阶、菜单、箱子、时钟、横竖屏读信、留言簿、离场、上下楼的落脚点与四个时刻的客人数量。`node current/experiments/riverday/windows.test.mjs` 检查余下的窗户和远景切换。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 689 | 6.52 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [pier=fair](pier-fair.jpg) | 877 | 6.52 | [774 / 5.64](../../../design/evidence/baseline/pier-fair.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 850 | 8.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 756 | 6.33 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [pier=blue](pier-blue.jpg) | 734 | 5.90 | 新增机位 |
| [bridge=1380](bridge-1380.jpg) | 795 | 8.35 | 新增机位 |
| [inn-front=fair](inn-front-fair.jpg) | 582 | 4.83 | 新增机位 |
| [inn-front=blue](inn-front-blue.jpg) | 525 | 4.14 | 新增机位 |
| [inn-front=1438](inn-front-1438.jpg) | 167 | 1.44 | 新增机位 |
| [inn-door=fair](inn-door-fair.jpg) | 656 | 5.02 | 新增机位 |
| [inn-ferry=1380](inn-ferry-1380.jpg) | 443 | 4.50 | 新增机位 |
| [inn-ferry=1438](inn-ferry-1438.jpg) | 150 | 1.71 | 新增机位 |
| [inn-lamp=1380](inn-lamp-1380.jpg) | 362 | 3.46 | 新增机位 |
| [inn-terrace=1380](inn-terrace-1380.jpg) | 527 | 4.44 | 新增机位 |
| [inn-terrace=1438](inn-terrace-1438.jpg) | 283 | 2.06 | 新增机位 |
| [inn-supper=blue](inn-supper-blue.jpg) | 433 | 4.34 | 新增机位 |
| [inn-kitchen=fair](inn-kitchen-fair.jpg) | 573 | 4.91 | 新增机位 |
| [inn-late=1401](inn-late-1401.jpg) | 643 | 4.84 | 新增机位 |
| [inn-flight=fair](inn-flight-fair.jpg) | 608 | 4.90 | 新增机位 |
| [inn-tea=fair](inn-tea-fair.jpg) | 434 | 4.59 | 新增机位 |
| [inn-tea=blue](inn-tea-blue.jpg) | 460 | 4.38 | 新增机位 |
| [inn-tea=1380](inn-tea-1380.jpg) | 143 | 1.98 | 新增机位 |
| [inn-keys=blue](inn-keys-blue.jpg) | 220 | 2.49 | 新增机位 |
| [inn-window=fair](inn-window-fair.jpg) | 540 | 5.04 | 新增机位 |
| [inn-window=blue](inn-window-blue.jpg) | 436 | 4.24 | 新增机位 |
| [inn-third=1380](inn-third-1380.jpg) | 152 | 2.26 | 新增机位 |
| [inn-desk=fair](inn-desk-fair.jpg) | 559 | 5.21 | 新增机位 |
| [inn-room=blue](inn-room-blue.jpg) | 544 | 4.94 | 新增机位 |
| [inn-letter=blue](inn-letter-blue.jpg) | 310 | 3.32 | 新增机位 |
