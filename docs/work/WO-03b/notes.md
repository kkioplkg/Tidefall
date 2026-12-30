# WO-03b · 金塔树下的阅览角，与三十户人家的灯

从新城大道上空往金塔看，两条铜肋之间能看到一小片绿。近看是[两张桌子和一架书](../../../play/current.html?seed=331&at=1169&perch=brass-table#plaza)，朝另一侧绕过去可以看到[西面的画和盆栽](../../../play/current.html?seed=331&at=1169&perch=brass-silk#plaza)。沿塔身升高，停在[临河的家](../../../play/current.html?seed=331&at=1169&perch=brass-house#plaza)，再看一眼[夜里的同一排窗](../../../play/current.html?seed=331&at=1380&perch=brass-house#plaza)。

## 书架为什么放在这里

学校街、码头和北缝都有可以停一会儿的地方。金塔的一百多米处也留出四小块阴凉。白桦和阔叶树交错种在树池里，树底有坐凳。单侧雨棚下，矮柜、共用书架、吊灯和桌上的一页纸都能从侧面看见。傍晚树池脚灯陆续亮起，22:30 暗下来。四座花园各自到墙边为止，正面留出观光梯的通道。

更高处有三组错层住宅，南面二十四户、北面六户。窗内后墙、吊灯、折帘、书、画框和窗外的椅子都有深度。灯光按各家的作息落在墙、桌面和窗帘上。19:29 有十二家亮着灯，到 23:00 剩三家。这里的花园和住宅可绕飞观察，尚未开放步行或入户。塔顶和 148 层照常开放，塔高与占地不变。

## 从画册飞进去

打开[两岸初灯](../index.html#skyshade)，点「从这里起飞」。拖动环顾，WASD 平移，空格上升，Ctrl 或 C 下降。开阔地出现落地提示后按 E 步行，F 回前庭。触屏用摇杆和升降箭头，右下角可以返回。进入地图选「北窗」，空中会标出相对高度和水平距离，按 F 返回地面后，再沿原来的指引去乘梯。

机位只接受列表中的十四个名字，且只从金塔前庭起飞。手记链接使用固定天气种子 331，保留原来的本机存档。在手记里按 C 比较照片时显示 [7aecc6a](https://github.com/kkioplkg/Tidefall/commit/7aecc6af58faae345b623f8824e30e889d47d99a) 同一镜头的旧立面。

## 飞行和绘制

塔外壳不规则。启动时把塔身、窗肋、露台、树冠与升降轿厢经过的空间投影到半米一格的高度表，约 220.5 KiB。靠近建筑时分步沿墙滑动。各级退台上方可以悬停。悬挑结构下方的空间保守封闭。

- 从仓库根目录运行 `node current/experiments/riverday/tower-flight.test.mjs`。塔身抽检 1,011,644 个顶点和面心，观光梯 5,112 个采样点。还覆盖五档更新频率下的 45 次正面接近、1,440 次斜向飞行、六个下降点与屋顶往返。
- `perches.test.mjs` 打开十四个入口并返回，检查无效名字和错误起点不会起飞。另在 Chrome 模拟 390 × 844、844 × 390 的触屏，验证长按、松开、取消、落地和返回。
- 超过 236 米不再提交花园栏杆等细件，书脊等小件只留近景。对主视图和倒影分别检查静态物件的包围盒，画外投影仍保留。用 `view-boxes.test.mjs` 在 18 个视角的三档质量下开关包围盒检查，Radeon 和 RTX 5070 Ti Laptop 各 54 对画面，分别在同一设备逐字节比较，全都相同。每组累计绘制从 23,262 次到 22,665 次，三角面从 270,250,084 个到 263,712,512 个。这项对比固定细节距离，只衡量包围盒检查，未测帧率。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 771 | 7.20 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 682 | 6.18 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 4.07 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 423 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 763 | 6.45 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [brass-sill=fair](brass-sill-fair.jpg) | 467 | 4.76 | 新增机位 |
| [brass-canopy=blue](brass-canopy-blue.jpg) | 474 | 4.69 | 新增机位 |
| [brass-table=fair](brass-table-fair.jpg) | 476 | 4.42 | 新增机位 |
| [brass-table=blue](brass-table-blue.jpg) | 497 | 4.46 | 新增机位 |
| [brass-silk=blue](brass-silk-blue.jpg) | 326 | 3.46 | 新增机位 |
| [brass-reading=fair](brass-reading-fair.jpg) | 446 | 4.21 | 新增机位 |
| [brass-corner=gold](brass-corner-gold.jpg) | 341 | 3.71 | 新增机位 |
| [brass-house=blue](brass-house-blue.jpg) | 586 | 6.95 | 新增机位 |
| [brass-house=1380](brass-house-1380.jpg) | 419 | 5.69 | 新增机位 |
| [brass-peel=fair](brass-peel-fair.jpg) | 569 | 6.81 | 新增机位 |
| [brass-north=blue](brass-north-blue.jpg) | 242 | 3.65 | 新增机位 |
| [brass-window=blue](brass-window-blue.jpg) | 316 | 5.88 | 新增机位 |
| [brass-tram=fair](brass-tram-fair.jpg) | 447 | 3.82 | 新增机位 |
| [brass-pass=blue](brass-pass-blue.jpg) | 490 | 4.38 | 新增机位 |
| [brass-shadow=blue](brass-shadow-blue.jpg) | 337 | 4.09 | 新增机位 |
| [brass-descent=fair](brass-descent-fair.jpg) | 487 | 4.50 | 新增机位 |
