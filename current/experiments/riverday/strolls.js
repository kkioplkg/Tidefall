// Optional, walkable arrival points for the field guide. Do not turn every
// shop into a destination pin, and never accept an arbitrary map position.
import {aim} from './lens.js';
export const strolls={
 'brio':['旧港 · BRIO 面包亭',aim(83.3226,4.919,-59.7989,88.5062,4.825,-61.4411,55,0.601)],
 'meridian-lobby':['金塔 · 滨河门厅',aim(-350,4.98,-1099,-350,6.51,-1112,72,0.8)],
 'meridian-post':['金塔 · 住户信箱厅',aim(-333.1,4.95,-1110.65,-330.763,4.935,-1106.102,67,0.546)],
 'rosewater':['老街 · Rosewater',aim(99.67,4.91,-52.838,105.069,8.553,-48.091,63,0.623)],
 'pier-shop':['旧港码头的橱窗',aim(96,4.91,-56,106,5,-70,62,0.8)],
 'bridge-home':['桥上望柳岸',aim(30,4.91,3,75,7,26,62,.75)],
 'willow-shop':['柳岸版画室',aim(84.264,4.91,18.198,83.833,5.811,26.491,57,.659)],
 'willow-quay':['柳岸广场',aim(52,4.91,6,84,11,26,62,.8)],
 'willow-tea':['柳岸檐廊',aim(60.34,4.91,23.983,70.46,5.097,31.572,69,.637)],
 'willow-step':['柳岸 27 号',aim(95.769,4.91,20.411,97.548,5.46,26.5,61,.753)],
 'foglight':['FOGLIGHT 借阅处',aim(75.18,4.91,18.483,73.463,5.017,26.66,61,.671)],
 'foglight-room':['靠河的阅读桌',aim(75.013,4.97,27.336,71.767,4.391,31.862,76,.523)],
 'sapphire':['Sapphire 正门',aim(-296,4.91,-876,-272,6.5,-889,66,.8)],
 'sapphire-cafe':['Morrow 街角',aim(-286.4,4.91,-869.4,-277,4.73,-878.07,64,.62)],
 'sapphire-lobby':['Linn 研究所',aim(-281.462,4.91,-892.249,-269,5.089,-889.438,62,.623)],
 'meridian-door':['金塔南门',aim(-350,4.91,-1072,-350,9,-1097,66,.8)]
};
