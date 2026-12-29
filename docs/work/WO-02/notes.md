# WO-02 · Sapphire · 一段可以停下来的街角

站在新城大道，可以先看到拐角的咖啡馆和屋檐下的两张桌子。向前依次经过花铺、研究所、潮位仪橱窗和打烊的店。主门廊宽 8.32 米，檐底约 4.5 米，里面的通行门净宽 1.79 米，双扇门高 2.39 米。可以步行入厅，在接待台看今晚的安排。两樘电梯门是室内陈设。二楼两间分别是会议室和阅览角，街上能看到书架、沙发、窗台植物和桌椅，二层没有开放游览。

[会客厅](sapphire-lobby-fair.jpg) · [雨停后的街角](sapphire-cafe-wet.jpg) · [街灯下](sapphire-cafe-blue.jpg) · [夜里十一点](sapphire-door-1380.jpg)

原结构开口 26.4 米，其中原本可通行的中段约 5.82 米。开口留在结构里，街面用两个店面和一个独立门厅重新分隔，未拉伸塔身。东侧保留后勤口。两棵行道树配篦子，路灯、长椅与车架沿街设置。咖啡馆营业至 23 点，花店 20 点半关门，临街研究室傍晚先熄灯。晴午 11 名站立或行走者和两位坐客，之后逐步离开。模拟人群复用行人骨架。

**步行检查**　按门厅中线从外侧 8 米走入，每 0.25 米采样，至内侧 5.75 米处全部可达，6 米处碰到后墙。坐下、店内陈设和低处街灯用近距细节，远处仍是原塔群构图。

## 实机验收

Chrome 离线试玩文件，960 × 600，天气种子 331。按 [基线](../../../design/evidence/baseline/stats.txt) 的顺序重拍，保留本项涉及的图片。新增机位排在最后。

| 机位与时间 | 绘制调用 | 三角面（百万） | 基线调用 / 面数（百万） |
|---|---:|---:|---:|
| [bridge=blue](bridge-blue.jpg) | 670 | 6.40 | [670 / 6.40](../../../design/evidence/baseline/bridge-blue.jpg) |
| [sapphire=fair](sapphire-fair.jpg) | 684 | 7.09 | [639 / 6.75](../../../design/evidence/baseline/sapphire-fair.jpg) |
| [sapphire=wet](sapphire-wet.jpg) | 647 | 5.52 | [602 / 5.18](../../../design/evidence/baseline/sapphire-wet.jpg) |
| [sapphire=blue](sapphire-blue.jpg) | 604 | 5.21 | [573 / 4.96](../../../design/evidence/baseline/sapphire-blue.jpg) |
| [sapphire-door=fair](sapphire-door-fair.jpg) | 604 | 4.72 | [559 / 4.36](../../../design/evidence/baseline/sapphire-door-fair.jpg) |
| [sapphire-door=blue](sapphire-door-blue.jpg) | 477 | 3.42 | [446 / 3.16](../../../design/evidence/baseline/sapphire-door-blue.jpg) |
| [lake-pier=fair](lake-pier-fair.jpg) | 845 | 8.18 | [845 / 8.18](../../../design/evidence/baseline/lake-pier-fair.jpg) |
| [south-window=fair](south-window-fair.jpg) | 279 | 3.98 | [279 / 3.98](../../../design/evidence/baseline/south-window-fair.jpg) |
| [north-window=fair](north-window-fair.jpg) | 404 | 5.97 | [404 / 5.96](../../../design/evidence/baseline/north-window-fair.jpg) |
| [meadow-back=gold](meadow-back-gold.jpg) | 736 | 6.38 | [736 / 6.38](../../../design/evidence/baseline/meadow-back-gold.jpg) |
| [sapphire-reading=fair](sapphire-reading-fair.jpg) | 571 | 4.44 | 新增机位 |
| [sapphire-reading=blue](sapphire-reading-blue.jpg) | 455 | 3.21 | 新增机位 |
| [sapphire-lobby=fair](sapphire-lobby-fair.jpg) | 629 | 4.88 | 新增机位 |
| [sapphire-lobby=blue](sapphire-lobby-blue.jpg) | 519 | 3.78 | 新增机位 |
| [sapphire-door=1380](sapphire-door-1380.jpg) | 425 | 3.86 | 新增机位 |
| [sapphire-door=wet](sapphire-door-wet.jpg) | 512 | 3.75 | 新增机位 |
| [sapphire-cafe=wet](sapphire-cafe-wet.jpg) | 512 | 4.53 | 新增机位 |
| [sapphire-cafe=blue](sapphire-cafe-blue.jpg) | 482 | 3.54 | 新增机位 |
