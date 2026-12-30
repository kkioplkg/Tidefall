# WO-13d · 窗边的柳枝与旧港的九秒

## 在门口停一下

[柳岸借阅处](../index.html#littleleaf)的窗台上多了只叫柳枝的橘猫。按 E 打声招呼，它会朝人转过头。晚一点再来看看[同一扇窗](willow-cat-close-1380.jpg)。

隔壁的 [Pip 正踮着脚还书](willow-pip-fair.jpg)，纸书从双手之间送进投口。Alva 会[给花箱浇水](willow-can-fair.jpg)，阵雨到来之前先收起水壶。往前走是 Willow Print，上午有人捧起刚烫好字的书脊对着灯细看，[下午来选图册的人](willow-folio-2380.jpg)坐在另一扇窗里。在橱窗前按 E 读旧册添页的约定。

[客栈二楼的两位客人](willow-map-2380.jpg)对着河道图商量明天去哪里。下午四点前后再来，[另一张桌子](willow-window-2380.jpg)也紧挨着河景窗。雨天有人上楼等雨停，留给你的座位也在。

## 旧港的九秒

![玻璃盘和黄铜刻度](pale-read-blue.jpg)

从[玻璃盘前](../index.html#dawnroll)进游戏，按 O 开声音，按 E 试听。桥头的车轮压过两道缝，早饭铺两只碗轻轻磕了一下，最后才是船铃。再按 E 可以停播。关着声音按 E，也能读到九秒里发生了什么。

朝右走到[洛温的笔记](pale-rowan-fair.jpg)旁，按 E 聊天。先打招呼也行，听到碗响后再回来问她。她在 08:30 至 12:54、14:07 至 20:45 值班。[午休](pale-rowan-812.jpg)时座位空出来，[回到桌前](pale-rowan-848.jpg)还会接着写。靠近中央黄铜管，原来的三张声音卡仍然能读到。

**在同一局里按 M 回柳岸公寓。** 走近书桌左手的台灯，在那里按 E 重听。墙边仍能拉窗帘，挪到椅子左后方可以坐下写字。如果也把花带了回来，站到椅背后就能看看它。散步手记的直达入口会另起一局，直接从那里看[未到访时的家](willow-nine-fair.jpg)，桌上还没有这张卡。

![试听后实际带到 27 号的小卡](at-home.jpg)

## 复查

- 上图来自游戏里先试听、再交谈、回家重听的按键测试，拍摄时按 H 隐藏界面。其余固定机位使用相同的天气和镜头。和 WO-11b 对比，桥头、镜湖码头、环景厅南北窗和草甸回望的 RGB 平均绝对差在两位小数内均为 0.00。
- `willow-life.test.mjs` 检查檐廊晴午、蓝调、阵雨和深夜的 6、8、7、1 位居民。另查还书动作、猫的回应、店内摆设、客栈座位与书店营业时间。
- `archive.test.mjs` 测了值班、午休、归来时玩家正站在柜台里、两种相遇顺序、静音、离开房间、自然播完和回家重听。声音在浏览器内合成立体声环境音，复用环境声开关，无需联网和麦克风。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 674 | 5.95 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 309 | 4.01 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 429 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [willow-tea=fair](willow-tea-fair.jpg) | 501 | 4.16 | 新增机位 |
| [willow-tea=blue](willow-tea-blue.jpg) | 525 | 4.29 | 新增机位 |
| [willow-tea=rain](willow-tea-rain.jpg) | 526 | 4.26 | 新增机位 |
| [willow-shop=fair](willow-shop-fair.jpg) | 401 | 3.46 | 新增机位 |
| [willow-shop=blue](willow-shop-blue.jpg) | 415 | 3.51 | 新增机位 |
| [willow-print=fair](willow-print-fair.jpg) | 374 | 3.22 | 新增机位 |
| [willow-cat-close=fair](willow-cat-close-fair.jpg) | 407 | 5.16 | 新增机位 |
| [willow-bell=fair](willow-bell-fair.jpg) | 349 | 3.40 | 新增机位 |
| [willow-pip=fair](willow-pip-fair.jpg) | 269 | 3.06 | 新增机位 |
| [willow-can=fair](willow-can-fair.jpg) | 279 | 3.23 | 新增机位 |
| [willow-together=fair](willow-together-fair.jpg) | 281 | 2.58 | 新增机位 |
| [willow-view=blue](willow-view-blue.jpg) | 455 | 4.20 | 新增机位 |
| [willow-shelter=rain](willow-shelter-rain.jpg) | 511 | 4.30 | 新增机位 |
| [willow-folio=2380](willow-folio-2380.jpg) | 396 | 3.66 | 新增机位 |
| [inn-tea=fair](inn-tea-fair.jpg) | 654 | 5.89 | 新增机位 |
| [inn-tea=rain](inn-tea-rain.jpg) | 622 | 6.01 | 新增机位 |
| [willow-map=2380](willow-map-2380.jpg) | 660 | 6.32 | 新增机位 |
| [willow-window=2380](willow-window-2380.jpg) | 542 | 5.85 | 新增机位 |
| [sonnet-ir=fair](sonnet-ir-fair.jpg) | 531 | 4.89 | 新增机位 |
| [pale-hall=fair](pale-hall-fair.jpg) | 513 | 4.77 | 新增机位 |
| [pale-hall=blue](pale-hall-blue.jpg) | 664 | 5.50 | 新增机位 |
| [pale-rowan=fair](pale-rowan-fair.jpg) | 563 | 4.85 | 新增机位 |
| [pale-desk=blue](pale-desk-blue.jpg) | 594 | 5.08 | 新增机位 |
| [pale-read=blue](pale-read-blue.jpg) | 315 | 3.12 | 新增机位 |
| [pale-shelves=fair](pale-shelves-fair.jpg) | 591 | 5.16 | 新增机位 |
| [willow-folio=fair](willow-folio-fair.jpg) | 249 | 2.93 | 新增机位 |
| [willow-proofs=fair](willow-proofs-fair.jpg) | 127 | 1.45 | 新增机位 |
| [willow-shelter=fair](willow-shelter-fair.jpg) | 336 | 3.37 | 新增机位 |
| [willow-view=fair](willow-view-fair.jpg) | 146 | 1.72 | 新增机位 |
| [willow-window=fair](willow-window-fair.jpg) | 591 | 5.97 | 新增机位 |
| [willow-ione=fair](willow-ione-fair.jpg) | 484 | 4.13 | 新增机位 |
| [willow-map=fair](willow-map-fair.jpg) | 571 | 5.79 | 新增机位 |
| [willow-quay=blue](willow-quay-blue.jpg) | 884 | 6.88 | 新增机位 |
| [willow-print=blue](willow-print-blue.jpg) | 254 | 2.63 | 新增机位 |
| [willow-cat-close=blue](willow-cat-close-blue.jpg) | 435 | 5.38 | 新增机位 |
| [willow-window=rain](willow-window-rain.jpg) | 669 | 6.54 | 新增机位 |
| [inn-tea=blue](inn-tea-blue.jpg) | 604 | 5.99 | 新增机位 |
| [inn-terrace=rain](inn-terrace-rain.jpg) | 668 | 5.33 | 新增机位 |
| [inn-third=blue](inn-third-blue.jpg) | 540 | 5.20 | 新增机位 |
| [willow-back=blue](willow-back-blue.jpg) | 318 | 4.54 | 新增机位 |
| [bridge-home=blue](bridge-home-blue.jpg) | 375 | 4.41 | 新增机位 |
| [foglight-room=blue](foglight-room-blue.jpg) | 317 | 3.76 | 新增机位 |
| [willow-folio=blue](willow-folio-blue.jpg) | 265 | 2.97 | 新增机位 |
| [willow-view=rain](willow-view-rain.jpg) | 463 | 4.28 | 新增机位 |
| [willow-shelter=blue](willow-shelter-blue.jpg) | 506 | 4.28 | 新增机位 |
| [willow-cat-close=1380](willow-cat-close-1380.jpg) | 366 | 4.70 | 新增机位 |
| [pale-plaza=fair](pale-plaza-fair.jpg) | 648 | 5.32 | 新增机位 |
| [pale-inside=fair](pale-inside-fair.jpg) | 520 | 4.82 | 新增机位 |
| [pale-case=fair](pale-case-fair.jpg) | 342 | 3.62 | 新增机位 |
| [pale-booth=fair](pale-booth-fair.jpg) | 350 | 3.58 | 新增机位 |
| [pale-shelves=blue](pale-shelves-blue.jpg) | 602 | 5.18 | 新增机位 |
| [pale-rowan=blue](pale-rowan-blue.jpg) | 441 | 4.33 | 新增机位 |
| [pale-rowan=812](pale-rowan-812.jpg) | 549 | 4.77 | 新增机位 |
| [pale-rowan=848](pale-rowan-848.jpg) | 568 | 4.95 | 新增机位 |
| [pale-rowan=1380](pale-rowan-1380.jpg) | 553 | 4.77 | 新增机位 |
| [pale-music=fair](pale-music-fair.jpg) | 589 | 5.01 | 新增机位 |
| [pale-music=blue](pale-music-blue.jpg) | 600 | 5.10 | 新增机位 |
| [pale-writing=fair](pale-writing-fair.jpg) | 505 | 3.82 | 新增机位 |
| [pale-side=fair](pale-side-fair.jpg) | 263 | 3.27 | 新增机位 |
| [pale-pen=fair](pale-pen-fair.jpg) | 218 | 1.69 | 新增机位 |
| [pale-pen=blue](pale-pen-blue.jpg) | 436 | 3.35 | 新增机位 |
| [pale-desk=fair](pale-desk-fair.jpg) | 582 | 4.98 | 新增机位 |
| [pale-read=fair](pale-read-fair.jpg) | 307 | 3.12 | 新增机位 |
| [willow-nine=fair](willow-nine-fair.jpg) | 284 | 2.80 | 新增机位 |
| [willow-nine=blue](willow-nine-blue.jpg) | 432 | 3.46 | 新增机位 |
| [pale-read=1380](pale-read-1380.jpg) | 379 | 3.98 | 新增机位 |
| [pale-hall=rain](pale-hall-rain.jpg) | 656 | 5.45 | 新增机位 |
