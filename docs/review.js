// Local review only. No backend, no analytics, no external fonts.
const views = [
  {
    "title": "旧港桥",
    "note": "看铁栏、左侧塔群、右侧行星和老街的前后关系。新版留出了河弯的纵深。",
    "legacy": "innquay-blue",
    "current": "origin-blue",
    "linkOld": "#go=port&light=blue",
    "linkNew": "?seed=331&at=1169#origin"
  },
  {
    "title": "晴天的塔群",
    "note": "新版主塔和配楼的轮廓更容易分辨。从远处看保留这种层次，近处需要单独评。",
    "legacy": "meridian-noon",
    "current": "wide-fair",
    "linkOld": "#view=meridian",
    "linkNew": "?seed=331&at=2174#plaza"
  },
  {
    "title": "蓝调的塔群",
    "note": "旧版外环是一次尝试。新版收分、退台和塔身发光骨架可独立选择。",
    "legacy": "meridian-blue",
    "current": "wide-blue",
    "linkOld": "#view=meridian",
    "linkNew": "?seed=331&at=1169#plaza"
  },
  {
    "title": "新城大道 · 午后",
    "note": "先看一楼。旧版有门、招牌和人。新版街面很宽，右边蓝窗后面的空间很难辨认。",
    "legacy": "north-noon",
    "current": "city-fair",
    "linkOld": "#view=north",
    "linkNew": "?seed=331&at=2174#city"
  },
  {
    "title": "新城大道 · 入夜",
    "note": "旧版近处能看出灯的用途。新版远处更清楚，但檐下亮线和楼上窗口的亮度关系值得再试。",
    "legacy": "north-blue",
    "current": "city-blue",
    "linkOld": "#view=north",
    "linkNew": "?seed=331&at=1169#city"
  },
  {
    "title": "金塔脚下",
    "note": "左边的树池提供坐下、相遇的地方。右边有完整入口轴线，可以把活动放在侧边。",
    "legacy": "willow-noon",
    "current": "plaza-fair",
    "linkOld": "#view=willow",
    "linkNew": "?seed=331&at=2174#plaza"
  },
  {
    "title": "金塔入夜",
    "note": "保住入口的明暗层次，楼上可选择性借用几间有工作内容的窗。",
    "legacy": "willow-blue",
    "current": "plaza-blue",
    "linkOld": "#view=willow",
    "linkNew": "?seed=331&at=1169#plaza"
  },
  {
    "title": "举头看窗",
    "note": "旧版悬挑空间里可以看出人、树和桌面。当前版高层留有很大的环景空间。",
    "legacy": "grove-blue",
    "current": "viewfloor-blue",
    "linkOld": "#view=grove",
    "linkNew": "?seed=331&at=1169#glass"
  },
  {
    "title": "旧街与店",
    "note": "左边能看见人怎样用这条街，右边保留了步行余地。建议把茶座集中在少数有厨房和门厅的地方。",
    "legacy": "inntea-honey",
    "current": "pier-fair",
    "linkOld": "#go=guestbook&light=honey",
    "linkNew": "?seed=331&at=2174#pier"
  },
  {
    "title": "有一张桌子",
    "note": "旅店是可以见面的地方，十四行诗适合安静停留。保留各自的用途。",
    "legacy": "inntable-blue",
    "current": "sonnet-blue",
    "linkOld": "#go=table&light=blue",
    "linkNew": "?seed=331&at=1169#sonnet"
  },
  {
    "title": "星见湖和镜湖",
    "note": "两片水面各自成立。先保护镜湖望塔的正面，再挑一段有树荫的侧岸。",
    "legacy": "lakeside-honey",
    "current": "park-gold",
    "linkOld": "#go=lakeside&light=honey",
    "linkNew": "?seed=331&at=1116#park"
  },
  {
    "title": "从岸边回望",
    "note": "旧版岸线更热闹，新版视野更完整。可以先借一个小设施。",
    "legacy": "gardenarc-blue",
    "current": "park-blue",
    "linkOld": "#go=gardenarc&light=blue",
    "linkNew": "?seed=331&at=1169#park"
  },
  {
    "title": "城外的生活",
    "note": "左边是旧版晴棚，右边是目前的平原。农场和花园独栋是提案。",
    "legacy": "bloom-honey",
    "current": "outbound-fair",
    "linkOld": "#go=bloom&light=honey",
    "linkNew": "?seed=331&at=2174#north"
  },
  {
    "title": "住处",
    "note": "旧版侧岸公寓街面和新版柳岸室内可以各自提供一个生活尺度。",
    "legacy": "haven-honey",
    "current": "willow-gold",
    "linkOld": "#go=haven&light=honey",
    "linkNew": "?seed=331&at=1116#willow"
  }
];
const select = id => document.getElementById(id);
const choices = ['待定', '留旧版', '留新版', '取两边', '另提'];
const key = 'tidefall-review-two-shores-1';
let notes = {};
try { notes = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch {}
const numbered = n => String(n + 1).padStart(2, '0');
let current = 0;
function save() {
  try { localStorage.setItem(key, JSON.stringify(notes)); }
  catch { select('saved').textContent = '仅本页有效，请导出后关闭'; }
  select('count').textContent = views.filter((v, i) => notes[i]?.pick || notes[i]?.text?.trim()).length + ' / ' + views.length;
}
function paintChoice() {
  const pick = notes[current]?.pick || 0;
  Array.from(select('picks').children).forEach((b,i) => b.setAttribute('aria-pressed', String(i === pick)));
}
function show(id) {
  current = (id + views.length) % views.length;
  const item = views[current];
  select('where').value = String(current);
  select('reason').textContent = item.note;
  for (const side of ['legacy','current']) {
    const image = select(side);
    image.src = 'docs/frames/' + side + '-' + item[side] + '.jpg';
    image.alt = (side === 'legacy' ? '旧港详细版' : '河口草甸版') + ' · ' + item.title;
    image.parentElement.href = image.src;
  }
  select('open-old').href = 'play/legacy.html' + item.linkOld;
  select('open-new').href = 'play/current.html' + item.linkNew;
  select('notes').value = notes[current]?.text || '';
  paintChoice();
}
views.forEach((view, i) => select('where').add(new Option(numbered(i) + '   ' + view.title, i)));
choices.forEach((label,i) => {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = () => { (notes[current] ??= {}).pick = i; paintChoice(); save(); };
  select('picks').append(b);
});
select('where').onchange = event => show(+event.target.value);
select('prev').onclick = () => show(current - 1);
select('next').onclick = () => show(current + 1);
select('notes').oninput = event => { (notes[current] ??= {}).text = event.target.value; save(); };
select('download').onclick = () => {
  const lines = ['# 潮落城 · 两版取舍', ''];
  for (const [i, v] of views.entries()) {
    const step = notes[i] || {};
    lines.push('## ' + numbered(i) + ' ' + v.title + ' ／ ' + choices[step.pick || 0], '',
      '对照图　legacy-' + v.legacy + '.jpg　／　current-' + v.current + '.jpg', '', step.text || '', '');
  }
  const blob = new Blob([lines.join('\n')], {type:'text/markdown;charset=utf-8'});
  const a = Object.assign(document.createElement('a'), {href:URL.createObjectURL(blob), download:'潮落城-两版取舍.md'});
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
};
show(0);
save();
