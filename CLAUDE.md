# 潮落城 · 两版评审

本轮希望你先独立看完两版，提出取舍，等创作者一起确认后再改场景。

1. 从 [world/README.md](world/README.md) 阅读设定，尤其是 [决定与分歧](world/decisions.md)。旧版剧情和当前版数字都允许重新判断。
2. 看[实机对照](docs/comparison.md)及 [67 张画面](docs/frames/)，原始机位见 [views.json](docs/views.json)。可运行时按根目录说明打开两版。没有实际运行时，请说明依据是截图、代码还是文档。
3. 新版从 [main.js](current/experiments/riverday/main.js)、[地点与互动](current/experiments/riverday/resident.js)、[塔群](current/experiments/riverday/spires.js) 和 [金塔](current/experiments/riverday/meridian.js) 开始。旧版从 [game.js](legacy/src/game.js)、[河岸店铺](legacy/src/aurora-shops.js)、[星见湖周边](legacy/src/landmark-sites.js) 和 [地图落点](legacy/src/north-plan.js) 开始。两版各有一套坐标和楼层。
4. 按[评审提纲](world/review.md)给出偏好。请特别留意晴天建筑的尺度、金塔入口和灯光、侧岸活动、农场与花园住宅。可以建议只取旧版的一项体验，也可以推翻当前建议。

先看源码和图片。`play/` 是自包含的构建产物，直接塞进语言模型上下文会浪费大量篇幅。模型清单位于 [docs/asset-inventory.json](docs/asset-inventory.json)，独立 Blender 工作文件不在本仓库。
