# WO-04c · 沿着水阶，走回亮灯的街上

从[旧港石阶](../index.html#watersteps)下到水边，按 M 选「旧港桥」再按「指路」。扶手旁能回到桥头，水边的刻字仍可阅读。也可以在[新城渡口](../index.html#dunetea)坐到靠水的一侧，起身后回到渡船。按 N 收起指路。

| 在水边看向桥头 | 从 148 层回前庭 |
|---|---|
| [![水阶](guide-steps-down.jpg)](guide-steps-down.jpg) | [![北窗的长桌](sitting-glass-office-seat.jpg)](sitting-glass-office-seat.jpg) |
| [回旧港桥约 112 米](map-steps-down.jpg) | [约 164 米，另乘梯一次](map-glass-office-seat.jpg) |

## 门后的折角

指路原先只挑少数几个看起来最近的街口。新添的露台和房间在同一处地面上叠了好几层，有时楼下的点把唯一能走出去的门口挤出了候选。现在会在近处多查同高度的门口。旅店桌椅、借阅处窄道、公寓门厅和塔厅长桌都留有回到街上的转角。北缝门廊沿用每栋房子的实际柱位，旧港三道石阶和 DUNE 两道阶道按护栏的真实开口找落脚处。

人在扶手边，直接向下走四分之一米可能跨过栏角。指路会在迈出的前 4.7 厘米先试一下身体是否能通过。通行中继续使用原有台阶高度、人物碰撞和楼梯。公寓内另封了书桌背后的封闭窄缝，防止从文件读回一个四面都出不去的位置。

## 怎样复核

从仓库根目录用 Node 运行 [door-routes.test.mjs](../../../current/experiments/riverday/door-routes.test.mjs)。设置环境变量 `TF_STEPS=all` 才会跑下面的完整组合。每条路径仅在起始时定位一次，按实际指路改变朝向、前进，必要时使用游戏电梯。

- 从 371 个散步入口各找同一层的附近地标，累计步行 30.41 公里。另选 75 个店门和房间，在每秒 20、30、60 次更新下分别走和跑，共 450 次。
- 旧港贴栏起步和北窗长桌后起步各走两次。后者要乘一次观光梯才能到地面。电梯高度单独计算。
- 先找能实际走近的座位。用游戏里的互动坐下、起身，再从刚刚站立的位置走去地标。192 个公共席、4 个家中座位，584 个起身角度，共走过 63.09 公里。阅读椅能从三个方向回旧港桥。
- 另按五道水阶的两侧和中间复核上下行与走跑，90 组通过。近岸 371 个采样位置分别以三种更新频率步行，1,113 次全部到达。水阶和岸边的补充采样为本地独立检查。
- 上面的数字是重复走过的测试里程。手动走到任意角度仍可能遇到尚未覆盖的地方。

蓝塔研究所的问路提示也补回了地点。现在能看出问的是谁、要去看什么。原有临街测试检查地点，新增断言检查小卫星的指引。

## 实机验收

独立目录重建的试玩文件通过 43 个散步、建筑与水岸测试文件。另跑了 `npm run test:walk` 的四组路线与控制检查，连续飞览抽取 841 帧，没有检测到亮度突变。

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 775 | 7.18 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 681 | 6.16 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 311 | 4.10 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 430 | 6.19 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 762 | 6.46 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [steps-descent=fair](steps-descent-fair.jpg) | 948 | 6.91 | 新增机位 |
| [steps-down=blue](steps-down-blue.jpg) | 799 | 6.40 | 新增机位 |
| [dune-tea=fair](dune-tea-fair.jpg) | 555 | 4.92 | 新增机位 |
| [dune-promenade=blue](dune-promenade-blue.jpg) | 508 | 4.92 | 新增机位 |
| [home27-lemon=fair](home27-lemon-fair.jpg) | 440 | 3.43 | 新增机位 |
| [inn-tea=blue](inn-tea-blue.jpg) | 619 | 6.16 | 新增机位 |
| [inn-room=fair](inn-room-fair.jpg) | 600 | 5.31 | 新增机位 |
| [east-homeward=fair](east-homeward-fair.jpg) | 435 | 4.62 | 新增机位 |
| [glass-office-seat=blue](glass-office-seat-blue.jpg) | 439 | 3.92 | 新增机位 |
| [portside-rim=fair](portside-rim-fair.jpg) | 392 | 3.11 | 新增机位 |
