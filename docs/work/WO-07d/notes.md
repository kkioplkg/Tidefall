# WO-07d · 一条街的窗不必同时亮

在[橙树下](../../../play/current.html?seed=331&at=1169#west-mews)按 E 坐下。对街原来是连在一起的几块亮色。现在，树后和中间的两扇窗亮着，转角又有一扇。走近能看见柜子、桌灯和窗帘。夜里十一点，再到这里看看。

[同一视角原先的亮窗](before/west-mews-blue.jpg) · [清晨](west-mews-406.jpg) · [中午](west-mews-fair.jpg) · [入夜](west-mews-blue.jpg) · [十一点](west-mews-1380.jpg)

![西街的灯](west-mews-blue.jpg)

## 窗的编号

旧的商业窗用地块序号乘以 51.763，再加上窗格的序号。当数字大到一定程度，着色器就会把它当作已经排好的房型和作息。西庭对街连续三栋、12 个窗格全被分到同一种合拢的纱帘，蓝调时全亮。生成的 866 扇窗里还有 261 扇超出了已定义的六种室内布置。

- 每排窗现在按临街地址和各自的位置取用已有的房型及时间表。读游戏实际送给显卡的窗格数据检查，173 栋共有 866 扇，这批窗按作息在 19:29 亮 344 扇，23:00 亮 86 扇。橙树对街三栋入夜时分别亮 2、2、1 扇。统计按窗格计数，树和遮蔽物会挡住其中一部分。
- 临街面的玻璃、窗槛和窗框收回原来的 72 厘米边界以内。窗框的最外缘原本会比贴墙站立的角色中心突出约 7 厘米。原有路宽、栽树位置和步行边界都保留。灯具补上支臂，金属字贴回楣板。
- 普通窗内用分层透视表现近远，靠近时有视差。这些住户的室内暂时不能进。可以比较[原来的四扇窗](before/west-frame-blue.jpg)、[同一机位](west-frame-blue.jpg)和[背街的窗](west-panes-blue.jpg)。

## 从北街折回金塔

北街的一扇窗前可以落脚，也可以读档，但从那里到电梯和前庭都没有路线。补上通往北环路的两段巷道。按每秒 20、30、60 次更新各自步行和跑步，12 个站位分别去附近地标和前庭，144 次抵达。按 30 次更新步行时，原先那两条断路现在分别是约 586 和 595 米。没有改站位或削减障碍物。另外在机位两侧取 150 个点，去这两个目的地的可规划位置都从 99 个增至 150 个。更新后的离线游戏中，全部 423 个散步入口都有可走到附近地标的路线。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 771 | 7.21 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 682 | 6.20 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 4.09 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 423 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 763 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [west-mews=blue](west-mews-blue.jpg) | 243 | 3.47 | 新增机位 |
| [west-cross=blue](west-cross-blue.jpg) | 251 | 3.68 | 新增机位 |
| [west-atelier=blue](west-atelier-blue.jpg) | 241 | 3.50 | 新增机位 |
| [west-junction=blue](west-junction-blue.jpg) | 352 | 3.90 | 新增机位 |
| [west-desk=blue](west-desk-blue.jpg) | 310 | 4.07 | 新增机位 |
| [west-frame=blue](west-frame-blue.jpg) | 305 | 3.89 | 新增机位 |
| [west-stop=blue](west-stop-blue.jpg) | 303 | 3.75 | 新增机位 |
| [west-far=blue](west-far-blue.jpg) | 295 | 3.74 | 新增机位 |
| [west-panes=blue](west-panes-blue.jpg) | 262 | 3.16 | 新增机位 |
| [west-night=blue](west-night-blue.jpg) | 237 | 2.60 | 新增机位 |
| [west-one=blue](west-one-blue.jpg) | 296 | 3.09 | 新增机位 |
| [west-step=blue](west-step-blue.jpg) | 477 | 5.71 | 新增机位 |
| [west-mews=fair](west-mews-fair.jpg) | 362 | 4.05 | 新增机位 |
| [west-mews=1380](west-mews-1380.jpg) | 378 | 4.10 | 新增机位 |
| [west-mews=406](west-mews-406.jpg) | 434 | 4.41 | 新增机位 |
| [west-cross=rain](west-cross-rain.jpg) | 400 | 4.46 | 新增机位 |
| [west-atelier=fair](west-atelier-fair.jpg) | 369 | 4.15 | 新增机位 |
| [west-atelier=1380](west-atelier-1380.jpg) | 376 | 4.14 | 新增机位 |
| [west-frame=fair](west-frame-fair.jpg) | 428 | 4.50 | 新增机位 |
| [west-frame=1380](west-frame-1380.jpg) | 440 | 4.52 | 新增机位 |
| [west-step=rain](west-step-rain.jpg) | 598 | 5.89 | 新增机位 |
| [west-night=1380](west-night-1380.jpg) | 372 | 3.23 | 新增机位 |
| [west-panes=fair](west-panes-fair.jpg) | 385 | 3.75 | 新增机位 |
| [west-stop=gold](west-stop-gold.jpg) | 493 | 4.88 | 新增机位 |
