# WO-09b · 再晚一点还艇

地图里选镜湖船屋，走到最前端的栈台。晴天 06:00 至 19:45 都能按 E 借艇。试试 19:29 离岸，停桨等一会儿。按 V 能看到星球和金塔的倒影在船头慢慢合拢。时钟走到 19:45，或者遇上雷雨，会结束这趟航行。

## 回看 TF-1AD88F9 的三个细节

- [玛戈改前](before/inn-supper-blue.jpg) · [晚餐](inn-supper-blue.jpg) · [两张双人桌](inn-pair-blue.jpg)。晚间六张桌坐八人。桌边两人的喝茶动作错开，临睡前仍然只剩一位。长廊中段有[两位朋友](skiff-friends-fair.jpg)和一只放着杯子的托盘。可以在旁边的长椅坐下。
- [蓝调出船](ride-astern-blue.jpg) · [船头视野](ride-bow-blue.jpg) · [岸上改前](before/lake-pier-blue.jpg) · [岸上改后](lake-pier-blue.jpg)。没有给船加灯。两张船上照片来自实际下水路径。
- [旅店门前改前](before/inn-front-blue.jpg) · [改后](inn-front-blue.jpg) · [茶室改前](before/inn-tea-blue.jpg) · [改后](inn-tea-blue.jpg)。三楼亮度降低，茶室的石外墙沿窗收进木框，室内贴合一层灰泥。凸窗座仍然空着。

上一轮为露台和桥上的视线收了一棵柳树的冠幅，也把幼树的尺寸系数由 0.75 调到 0.376，街灯沿路挪了约 2.77 米。两棵树都还在。明信片的 AURORA 和 OROS 可以回查 [旧版第 22 至 35 行](../../../legacy/src/aurora-letter.js#L22-L35)，沿用了旧版的印字。星球与城市的正式命名仍由创作者决定。

## 背后的水面

旧的连续拍摄有时会沿用上一个时段的倒影。现在相机没有移动但游戏时钟大幅跳跃，也会更新水面。为便于比较，before 取自 1ad88f9，相同视角的不同时间分开拍，让水面每次完整刷新。原始的基线图片和数字保留。

从城里望向几公里外的海岸时，远处土坡使用简化后的地形。沿四条边保留每个顶点、颜色、法线和纹理坐标。近处地面、碰撞、海边步道和高层观景台都保留原网格。行人在城里朝陆地看，视野内最近的水面超过一公里后，平面倒影逐步退到天空采样。全景、岸边和高空保留原有倒影。

在 960 × 600 的蓝调时段，完整刷新时旧港桥由 938 次绘制降至 748 次，蓝塔门口由 605 次降至 458 次。在这次复测中，栈桥和旧港桥蓝调前后的 JPEG 解码图像没有可见差异。绘制调用和三角面只说明提交给 GPU 的工作量，不能直接换算为帧率。

## 复测

在 current/experiments/riverday 下运行各个 .test.mjs。inn 检查约 110 米楼梯往返和四个时段。skiff 检查约 202 米步行、14 次互动、436 个水上采样点，以及蓝调跳时和收桨边界。rowing 完成 100 次返航。distant-fields 覆盖 150 组地形和边缘，water-visibility 检查横竖屏、视角偏移、距离和高度。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 748 | 6.99 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 652 | 5.88 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [lake-pier=blue](lake-pier-blue.jpg) | 597 | 5.46 | [565 / 5.24](../../../design/evidence/baseline/lake-pier-blue.jpg) |
| [south-window=fair](south-window-fair.jpg) | 305 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 760 | 6.44 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [inn-front=blue](inn-front-blue.jpg) | 470 | 4.57 | 新增机位 |
| [inn-front=1438](inn-front-1438.jpg) | 224 | 2.32 | 新增机位 |
| [inn-supper=blue](inn-supper-blue.jpg) | 461 | 4.70 | 新增机位 |
| [inn-pair=blue](inn-pair-blue.jpg) | 246 | 2.78 | 新增机位 |
| [inn-tea=blue](inn-tea-blue.jpg) | 202 | 3.06 | 新增机位 |
| [inn-tea=fair](inn-tea-fair.jpg) | 574 | 5.41 | 新增机位 |
| [inn-late=1401](inn-late-1401.jpg) | 601 | 5.06 | 新增机位 |
| [inn-terrace=1380](inn-terrace-1380.jpg) | 468 | 4.37 | 新增机位 |
| [inn-room=blue](inn-room-blue.jpg) | 433 | 4.68 | 新增机位 |
| [inn-ferry=1438](inn-ferry-1438.jpg) | 292 | 4.10 | 新增机位 |
| [skiff-wait=fair](skiff-wait-fair.jpg) | 394 | 4.96 | 新增机位 |
| [skiff-wait=rain](skiff-wait-rain.jpg) | 389 | 4.90 | 新增机位 |
| [skiff-friends=fair](skiff-friends-fair.jpg) | 274 | 3.57 | 新增机位 |
| [skiff-lantern=blue](skiff-lantern-blue.jpg) | 285 | 3.89 | 新增机位 |
| [skiff-dusk=blue](skiff-dusk-blue.jpg) | 376 | 4.13 | 新增机位 |
| [skiff-papers=blue](skiff-papers-blue.jpg) | 123 | 3.01 | 新增机位 |
| [skiff-launch=blue](skiff-launch-blue.jpg) | 491 | 4.62 | 新增机位 |
| [ride-astern=blue](ride-astern-blue.jpg) | 697 | 5.76 | 新增机位 |
| [ride-bow=blue](ride-bow-blue.jpg) | 546 | 4.92 | 新增机位 |
