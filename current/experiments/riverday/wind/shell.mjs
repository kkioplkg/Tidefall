// Applied before bundling, so translations are limited to visible controls.
export function meadowShell(html,cover){
 const tool=`<button id="daylight" title="下一段天光  L　·　回看六种天光  Shift + L" aria-label="下一段天光  L　·　回看六种天光  Shift + L"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"><path d="M2 16h20M6 20h12M6 16a6 6 0 0 1 12 0M12 3v3M4 7l2 2M20 7l-2 2"/></svg><span>天光</span></button>`;
 return html.replaceAll('河畔新居','河口草甸')
    .replace('正在抵达旧港','正在抵达河口草甸')
    .replace('今日起，旧港桥东边的柳岸公寓就是你的家。','回过头来，能望见远处的金塔。')
    .replace('<button id="atlasBtn"',tool+'<button id="atlasBtn"')
    .replace('<b>M</b> 地图　 <b>T</b> 天气','<b>M</b> 地图　 <b>L</b> 下一段天光')
    .replace('<dt>8</dt><dd>白崖湾　·　城外观海台</dd>','<dt>8　·　9　·　0</dt><dd>坡顶　·　水边　·　回望金塔</dd><dt>L</dt><dd>原地等到下一段天光</dd><dt>Shift + L</dt><dd>回看六种天光，会切换日期</dd>')
    .replaceAll('入住指南','散步指南')
    .replace('欢迎搬来潮落城。向右过桥，街角的柳岸公寓给你留了一把钥匙。沿右岸穿过旧书店旁的拱廊，顺着河湾走过钟楼，就能看见通向金塔南门的大道。','从坡顶迎着水面走，脚下的草会渐渐变成细沙。身后有两张长椅，一张朝向浅滩，一张朝向金塔。')
    .replace('观光梯停在 148 层。穿过悬挂的星仪，另一部电梯通往露天星台。绕到北窗，那片草原一直铺到天边。','按 L 可以停在同一处看天气变化。按 1 去旧港，按 4 上金塔。草甸和城区之间可以用地图切换。')
    .replace('进度自动保存在本机。','不会自动存档。书签需使用相同的世界版本和天气种子。')
    .replace('</head>',()=>`<style>
    #waiting{background:#244770 linear-gradient(0deg,rgba(7,22,37,.85),rgba(8,19,38,.44) 26%,rgba(6,24,39,.04) 68%) center/cover;align-content:end;padding:0 5vw min(8vh,100px);gap:12px;justify-content:start;justify-items:start;text-shadow:0 2px 22px #06152075}
    #waiting:before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(0deg,rgba(7,22,37,.84),rgba(8,19,38,.35) 31%,rgba(6,24,39,.037) 78%),url(data:image/jpeg;base64,${cover}) center center / cover}
    #waiting .tiny{font-size:clamp(25px,3.3vw,57px);margin-left:0;line-height:1.06;letter-spacing:.21em}
    #waiting span{font-size:13px;color:#f3f4f6}
    #waiting .bar{background:#fff4dd52;width:100%;margin-block:4px}
    #waiting svg{width:38px;margin-bottom:3px}
    @media (max-width:610px){#tools{gap:0}#hud #tools button{min-width:28px;padding-inline:5px}#waiting{gap:8px}}
    @media (prefers-reduced-motion:reduce){#waiting .bar:after{animation:none;width:42%}}
    </style></head>`)
}
