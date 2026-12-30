# 潮落城 · 两版评审

本轮希望你先独立看完两版，提出取舍，等创作者一起确认后再改场景。

[第一轮实机对照](docs/work/review-01/)保留了同一位置的昼夜画面、[名字与事件](docs/work/review-01/register.md)和[绘制次数](docs/work/review-01/performance.md)。

首轮的新旧两版保留在 `main`。后续街区与试玩更新在 `codex/riverfront-life`。请先记下你实际打开的分支和提交号。如果从 `main` 启动评审，可以按分支名读取新版。

[两岸初灯](docs/work/) 含分批实机图和各批的 `notes.md`。先按地点找最新一批，同批的 `before/` 是修改前的对照。下方 67 张图是首轮材料。现有意见在 [design](design/README.md)，创作者的设想在 [world](world/README.md)。有冲突时，请标明差异，保留创作者的选择。

能运行时，先打开 [本分支试玩](play/current.html)，也可以用 [固定机位](design/tools/shots.mjs) 复查晴午、雨中和亮灯后的同一处。建议给出地点、时刻和能复现问题的动作，区分亲手操作、读图和引用测试记录。

1. 从 [world/README.md](world/README.md) 阅读设定，尤其是 [决定与分歧](world/decisions.md)。旧版剧情和当前版数字都允许重新判断。
2. 看[实机对照](docs/comparison.md)及 [67 张画面](docs/frames/)，原始机位见 [views.json](docs/views.json)。可运行时按根目录说明打开两版。没有实际运行时，请说明依据是截图、代码还是文档。
3. 新版从 [main.js](current/experiments/riverday/main.js)、[地点与互动](current/experiments/riverday/resident.js)、[塔群](current/experiments/riverday/spires.js) 和 [金塔](current/experiments/riverday/meridian.js) 开始。旧版从 [game.js](legacy/src/game.js)、[河岸店铺](legacy/src/aurora-shops.js)、[星见湖周边](legacy/src/landmark-sites.js) 和 [地图落点](legacy/src/north-plan.js) 开始。两版各有一套坐标和楼层。
4. 按[评审提纲](world/review.md)给出偏好。请特别留意晴天建筑的尺度、金塔入口和灯光、侧岸活动、农场与花园住宅。可以建议只取旧版的一项体验，也可以推翻当前建议。

先看源码和图片。`play/` 是自包含的构建产物，直接塞进语言模型上下文会浪费大量篇幅。模型清单位于 [docs/asset-inventory.json](docs/asset-inventory.json)，独立 Blender 工作文件不在本仓库。
