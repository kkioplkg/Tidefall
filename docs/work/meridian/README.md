# 金塔的落地窗

![同一座塔，入夜后看见不同人家的灯](frames/brass-house-blue.jpg)

**[打开对照页](index.html)**　下载本分支后双击 `docs/work/meridian/index.html`。拖动分界线，按 C 看单张，按 Z 看局部。八处停留，二十七组画面。点击图旁的入口就能回到游戏。

先顺着右边那道窗框往上看。原先金属边框每隔几层就被一排露台打断，身后几间有灯的客厅看上去像临时架在楼外。现在住户、相邻的办公室和上层观景厅共用同一套窗框。白天看得见天光，晚饭后才慢慢看清谁家亮了灯。

| 同一机位 | 改造前 | 现在 |
| --- | --- | --- |
| 住户层 · 12:03 | ![外挑住户层](frames/first-brass-house-723.jpg) | ![住户层的整面落地窗](frames/brass-house-723.jpg) |
| 夜读 · 19:29 | ![灯光落在阳台隔板上](frames/first-brass-peel-blue.jpg) | ![书架旁的小桌](frames/brass-peel-blue.jpg) |
| 河心上空 · 12:03 | ![金色竖带](frames/first-from-islet-723.jpg) | ![塔冠和河岸](frames/from-islet-723.jpg) |
| 公寓 · 次日 12:14 | ![东边的旧外墙](frames/first-formia-bays-fair.jpg) | ![阳台、绒布和遮阳篷](frames/formia-bays-fair.jpg) |

## 从街上走到树下

1. [旧港桥](../../../play/current.html?seed=331&at=1169&entry=origin#origin)望向金塔，再到[临街书廊](../../../play/current.html?seed=331&at=1169&entry=street-bay#street-bay)。从 DAYBREAK 雨棚下抬头，能看见两面窗里的书桌和架子。
2. 从[前庭](../../../play/current.html?seed=331&at=1169&entry=plaza#plaza)穿过正门，按 E 搭观光梯去 148 层。到大厅中央，在星台梯旁边找[有两片叶子的绿门](../../../play/current.html?seed=331&at=1169&entry=garden-change#garden-change)。再按 E 到 112 层。
3. [花园里](../../../play/current.html?seed=331&at=723&entry=garden112#garden112)有两张长椅。出电梯看向窗户，右边朝镜湖，左边望旧港。走到椅子旁按 E 坐下，按 T 选时间。按 E 起身，原路回到 148 层。
4. [到东边的 Formia 公寓](../../../play/current.html?seed=331&at=1169&entry=formia-walk#formia-walk)沿人行道绕过楼角。按 F 起飞，空格升起，Ctrl 降低，F 回地面。去看[条纹遮篷](../../../play/current.html?seed=331&at=2174&entry=plaza&perch=formia-bays#plaza)或[半杯茶](../../../play/current.html?seed=331&at=1169&entry=plaza&perch=formia-tea#plaza)。

![112 层的橄榄树](frames/garden-tilt-blue.jpg)

| 镜湖 · 12:03 | 旧港 · 19:29 |
| --- | --- |
| ![从花园西边看镜湖](frames/west-chair-723.jpg) | ![从花园东边看旧港](frames/east-chair-blue.jpg) |

## 哪些窗后有房间

- 金塔仍高 640 米。南北两面的住家以约 4 米为一层，每个开间有三块高约 3.57 米的通透玻璃。148 层下的发光圈由 2.57 米收至约 16 厘米，暖金色留在塔冠和入口。外墙仍保留四处公共种植露台。
- [临河面](../../../play/current.html?seed=331&at=1169&entry=plaza&perch=brass-house#plaza)有 24 套立体房间，[北面](../../../play/current.html?seed=331&at=1169&entry=plaza&perch=brass-north#plaza)还有 6 套。19:29 时其中 12 套亮灯，到 23:00 还剩 3 套。街边另外有 11 组书廊空间，横跨 33 格窗。
- 其他常规窗格用两层室内图像模拟进深。横移时，桌椅和后墙的书柜有不同的位移。远看时按距离简化，所有窗格沿用相同的楼板位置和天空反射。
- 东侧约 108 米高的 Formia 有三段退台、28 处外挑阳台。门厅和公共起居室可从街上看。住户室内、私人阳台、书廊及室外种植台暂不开放进入。112 层的花园、148 层环景厅和星台可到达。

![回到街上，两座楼同时入画](frames/block7-blue.jpg)

## 同机位复看

画面取自[这版游戏](https://github.com/kkioplkg/Tidefall/tree/ec34f4fa3a4d6241c5d884cdbc7101e4ba45d7c1)，尺寸 1440 × 900，天气种子 331。改造前的画面来自 [b7e0ff2](https://github.com/kkioplkg/Tidefall/tree/b7e0ff22c6de9c4b06cc82916ce722edf5258c6e)。花园内部新增的五个机位对照白天和入夜。实机入口会继续走时，起点选在可活动的落脚处。

[窗户检查](../../../current/experiments/riverday/meridian-glass.test.mjs)从不同位置向 30 户投出 180 条视线，检查窗前有没有多余的墙面。另测了 33 格临街书廊、28 处阳台、花园的座位视线和 148 层的灯带宽度。[花园检查](../../../current/experiments/riverday/garden-lift.test.mjs)覆盖换乘、两张长椅、门禁、回程和原来的星台电梯。

街角多了能看进屋的窗。靠近塔脚时，支持反向深度的设备会先用原有的大块实墙判断遮挡，减少对墙后景物的计算。玻璃、房间和家具仍照常绘制。[画面对照测试](../../../current/experiments/riverday/interior-depth.test.mjs)在 26 个视角分别开关这一步，逐像素比较画面。走到西巷背对金塔时，测试还会确认没有额外的绘制。

[窗格与楼层](../../../current/experiments/riverday/meridian-grid.js) · [室内和反射](../../../current/experiments/riverday/meridian-glass.js) · [花园](../../../current/experiments/riverday/meridian-conservatory.js) · [换乘梯](../../../current/experiments/riverday/garden-lift.js) · [Formia](../../../current/experiments/riverday/formia.js) · [迁移试验](../../migration.md) · [回沿河画册](../)
