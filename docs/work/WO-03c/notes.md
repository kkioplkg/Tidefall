# WO-03c · 绕过塔背，沿东廊回前庭

可以从[西侧步道](../../../play/current.html?seed=331&at=1116#podium-garden)一直往北走，沿北巷往东拐。到了[转角](../../../play/current.html?seed=331&at=1169#podium-reverse)，认一认东廊的招牌。在这里用 M 标记前庭、渡口、星航展厅或环景厅。

[改动前](before/podium-joint-fair.jpg) · [同一处檐口](podium-joint-fair.jpg) · [夜色下的转弯](podium-reverse-blue.jpg)

![从巷口回望](podium-reverse-blue.jpg)

## 两处建筑相遇的地方

- 东北角一栋办公楼的背面缩短 3.27 米，临街正面和其他地块保持原位。最初测到檐口与邻楼有 141 对三角面相交，调整后复测为 0。沿檐口法线的净距约 1.54 米。通过调整邻楼后墙，保留了东廊立柱和悬挑雨棚。
- 西面和北面补上 43 处柱脚、39 处石槛和 4 处百叶的步行碰撞。和街树分开登记，避免树木、灯杆和行人跟着换位置。
- 东廊的人行路线现在继续向北，转弯后沿巷走到西口。沿巷取 82 个站位分别规划去前庭、渡口、星航展厅、环景厅，四组都从 52 处有路线增至 82 处。新增 13 个导航点。在 4 个位置按实际导航走到前庭，未出现中断。
- 这是金塔背面的步行和建筑修整。西面临街窗内部和北巷入夜后的照明留到后续布置。

## 旧书签

试读时先按现有地面检查。只有旧位置落在新增的裙楼边缘内，临时忽略这组边缘仍能站在原位置时，才尝试在同种路面、同一高度向外挪动。每步 4 厘米，最多 1.6 米。碰上别的障碍就停。预览标出“在原位旁落脚”，不会写回原书签。无合适落点时仍会拒绝载入。

拿 04d 真实导出的 5 份贴墙书签和一份空地对照，通过界面逐一试读、导出、回到前庭、再读。5 份分别避让 0.56、0.32、0.32、0.36、0.36 米，空地原位。再次保存、读入后位置稳定，方向、时间和进度不变。另以 52 份异常输入检查拒绝行为。

## 重跑

- `node current/experiments/riverday/podium-clearance.test.mjs` 检查 86 处实体、654 个檐口采样点，连续走过西北转角和北巷约 215 米。包括转角和巷内的 18 次导航。
- `HTML=play/current.html node current/experiments/riverday/keepsake.test.mjs` 验证 34 个地点、381 个散步入口、18 次交互和 5 个旧落点。Windows PowerShell 下先执行 `$env:HTML='play/current.html'`，再执行 node 命令。
- `node current/experiments/riverday/door-routes.test.mjs` 复查步行连接。设置 `TF_STEPS=all` 加入快走、正反向及低帧率测试。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 771 | 7.21 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 682 | 6.20 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 4.09 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 423 | 6.18 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 763 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [podium-joint=fair](podium-joint-fair.jpg) | 402 | 4.11 | 新增机位 |
| [podium-joint=blue](podium-joint-blue.jpg) | 421 | 4.26 | 新增机位 |
| [podium-jointlow=fair](podium-jointlow-fair.jpg) | 485 | 4.32 | 新增机位 |
| [podium-jointlow=blue](podium-jointlow-blue.jpg) | 510 | 4.48 | 新增机位 |
| [podium-reverse=fair](podium-reverse-fair.jpg) | 453 | 4.66 | 新增机位 |
| [podium-reverse=blue](podium-reverse-blue.jpg) | 468 | 4.79 | 新增机位 |
| [podium-east=fair](podium-east-fair.jpg) | 696 | 4.85 | 新增机位 |
| [podium-lane=blue](podium-lane-blue.jpg) | 587 | 4.52 | 新增机位 |
| [podium-backlane=fair](podium-backlane-fair.jpg) | 440 | 4.48 | 新增机位 |
| [podium-garden=gold](podium-garden-gold.jpg) | 536 | 4.66 | 新增机位 |
| [podium-court=blue](podium-court-blue.jpg) | 391 | 4.20 | 新增机位 |
| [podium-w2=fair](podium-w2-fair.jpg) | 480 | 4.43 | 新增机位 |
| [podium-n2=blue](podium-n2-blue.jpg) | 659 | 5.20 | 新增机位 |
