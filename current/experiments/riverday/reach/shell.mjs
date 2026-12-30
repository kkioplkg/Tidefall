export function continualShell(source){
 return source.replace('草甸和城区之间可以用地图切换。','按 M 打开全境地图，选好目的地后点「指路」，可以沿河走回旧港。')
   .replace('<dt>V</dt>', '<dt>J</dt><dd>全境飞览　·　暂停或继续</dd><dt>E　·　F</dt><dd>接管飞览　·　回到出发处</dd><dt>V</dt>')
   .replace('飞行相机　·　上升 / 下降</dd>','飞行相机　·　上升 / 下降</dd><dt>E　·　F</dt><dd>在开阔处落地　·　回到起飞处</dd>')
   .replace('<b>E</b> 互动　 <b>M</b>', '<b>E</b> 互动　 <span id="keyFlight"><b>F</b> 飞行　 </span><b>J</b> 飞览　 <b>M</b>')
   .replace('沿河而行</h2></div>','沿河而行</h2></div><button id="flyAlong" title="从旧港桥飞到西岬，J 暂停或继续">全境飞览</button><div class="scales"><button data-scale="all">全境</button><button data-scale="town">城区</button></div>')
   .replace('<div id="links">','<div class="longWalk"><span>沿途指路</span><button id="towardSea" title="沿镜湖、金塔、草甸向西岬走">往西岬</button><button id="towardHome" title="沿草甸、金塔、镜湖走回旧港">往旧港</button></div><div id="links">')
   .replace('按 M 打开全境地图，选好目的地后点「指路」，可以沿河走回旧港。','按 M 打开地图，选「往旧港」或「往西岬」会沿途更换目的地。按 N 随时收起。')
   .replace('</head>',`<style>
   .longWalk{display:flex;gap:5px;align-items:center;flex:0 0 auto;margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:9px}
   .longWalk span{font:13px var(--sans);color:#adccca;margin-right:auto;letter-spacing:.065em;padding-left:4px}
   #atlas .longWalk button{font:13px var(--sans);color:#eaddc3;border-radius:5px;padding:5px 13px;background:#91b4b411;border:1px solid #c2dad32a}
   #atlas .longWalk button[aria-pressed=true],#atlas .longWalk button:hover{background:#f6c57f26;color:#ffdea8}
   #links{min-height:50px}
   #links button[data-onward] small{color:var(--gold)}
   @media(max-width:610px),(max-height:630px){#atlas .longWalk{padding-bottom:6px;margin-bottom:1px}.longWalk span,#atlas .longWalk button{font-size:12px}#atlas .longWalk button{min-height:29px;padding:4px 8px}}
   #atlas #flyAlong{margin-left:auto;margin-right:12px;padding:6px 15px;align-self:center;color:var(--gold);background:#f8c6770c;border:1px solid #f6c57f42;border-radius:5px}
   #atlas #flyAlong:hover{background:#f8c67724}
   @media(max-width:610px){#atlas header .tiny{display:none}#atlas #flyAlong{padding-inline:8px;font-size:12px;margin-right:5px}#atlas .scales{margin-left:0;margin-right:4px}#atlas .scales button{padding-inline:7px}#atlas header{align-items:center}}
   @media(max-width:370px){#atlas h2{font-size:15px;letter-spacing:0}#atlas .scales button{padding-inline:5px}#atlas #flyAlong{padding-inline:5px}}
   .scales{align-self:center;margin-right:18px;display:flex;border-radius:6px;background:#07152384;padding:3px;gap:3px}
   .scales button{color:#cee2e2bc;min-height:31px;font:14px var(--sans);border:0;padding:6px 15px}
   .scales button[aria-pressed=true]{background:#aecfaf28;color:#f1d6a9;border-radius:4px}
   #plan .wideSheet text{font-size:132px;letter-spacing:.035em;stroke-width:31px}
   #plan .wideSheet [data-mark] circle{stroke-width:14px}
   #plan .wideSheet .minor{fill:#b4d4cc;letter-spacing:.112em;opacity:.8}
   #plan .wideSheet [data-mark] text{user-select:none}
   #plan .wideSheet [aria-current=true] circle{stroke-width:21px}
   @media(max-width:610px){.scales{margin-right:9px}.scales button{font-size:12px;padding-inline:9px}#atlas header .tiny{letter-spacing:.11em;font-size:10px}}
   @media(min-width:611px) and (max-height:540px){
      #atlas{padding:10px 16px;height:auto;max-height:96dvh}#atlas header{align-items:center;margin-bottom:6px}
      #atlas .mapBody{height:max(218px,calc(96dvh - 68px));grid-template-columns:1.08fr 1fr;gap:14px}
      #atlas header .tiny,.legend{display:none}#atlas h2{margin:0;font-size:20px}
      #atlas #journey{padding-top:5px}#point{font-size:15px}#description{font-size:12px;margin:1px 0 5px}
      #atlas .buttons button{min-height:34px;height:34px;padding:4px 10px}
      #links button{min-height:33px;font-size:13px;padding:5px 8px}
   }
   </style></head>`)
}
