# WO-08c · 听桨尖入水，让返航和换乘都能随时停下

在[镜湖栈台](../../../play/current.html?seed=331&at=852#skiff-launch)按 O 打开声音，按 E 解缆。等船滑出栈台再按住 W，头两下是从船尾听见的。按 V 到船头试试。左右转头时，稍远的那支桨也会跟着换到另一侧。

[听八秒钟的镜湖](minnow.mp3) · 前四秒跟船，后四秒在船头。试听文件把两段整体提高了 16 dB，保留游戏里两个位置的音量差。声音来自场景本身，用浏览器离线混音。

## 桨尖掠过水面

用船和桨的实际朝向计算两个桨尖。抬桨离开水面至少 5 厘米后，下一次入水才会有声音。轻划和用力划的音量随入水速度变化。桨停在水里没有循环音。水声由一次推开的水浪和后面一串大小不一的气泡合成，八种变化只在用船时准备，合计约 338 KiB 单声道采样。天气与脚步的随机序列各自保持原状。

离岸、可以划桨、手动返航和必须收桨时打开指南，看到的提示各不相同。自动返航时按 E 立即靠岸。手动返航途中，松开方向键再按 WASD 可以接着划。

## 在过场中离开

从两个渡口坐船或在金塔环景厅和星台之间换乘，黑场时按 / 回标题，之前遮罩会留在标题画面上。现在每帧绘制后同步过场，回标题立即清掉遮罩。四次中断后实测标题可见、遮罩透明度为零，可以从桥上重新出发。

## 怎样复核

- [声音控制测试](../../../current/experiments/riverday/oar-water.test.mjs)涵盖不同观察方向、雨天、手动还艇、暂停和水下恢复。无需浏览器。
- [换乘与指南测试](../../../current/experiments/riverday/transfer-title.test.mjs)从四种过场返回，另在六个划船阶段打开指南。运行前先构建当前版。
- 在本地另以 48 kHz 双声道复核两段共 240 帧的离线声场。实测 8 次入水，跟船和船头的独立桨声最大 25 毫秒均方根电平分别约为 −51.9 和 −47.9 dBFS。加进当时的风声和湖边底声，整段均方根电平只提高约 0.08 dB。九种静音、返航、雨天和离船场景里，停止 20 毫秒后，输出与相同条件下无桨声的对照逐样本一致。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 681 | 6.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 311 | 4.10 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 430 | 6.19 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [skiff-launch=852](skiff-launch-852.jpg) | 650 | 5.52 | 新增机位 |
| [skiff-tie=gold](skiff-tie-gold.jpg) | 474 | 4.82 | 新增机位 |
| [skiff-city=blue](skiff-city-blue.jpg) | 674 | 6.15 | 新增机位 |
| [dune-ride=gold](dune-ride-gold.jpg) | 508 | 4.72 | 新增机位 |
| [summit-approach=fair](summit-approach-fair.jpg) | 360 | 3.64 | 新增机位 |
