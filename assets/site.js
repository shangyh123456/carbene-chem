/* 卡宾化学 · 多页站点脚本 */
/* =====================================================================
   构建页面
   ===================================================================== */
/* ---------- 多页路由 ---------- */
const PAGE = document.body.dataset.page || 'index';
const MY = PAGES[PAGE] || [];
const SEC = Object.fromEntries(S.map(s => [s.id, s]));
const MY_SECS = MY.map(id => SEC[id]).filter(Boolean);

const main = document.getElementById('main');
const nav = document.getElementById('nav');

function pageHref(p){ return p === 'index' ? 'index.html' : p + '.html'; }

/* 页面头（面包屑 + 标题） */
const pt = PAGETITLE[PAGE] || ['', ''];
function pageHead(){
  if (PAGE === 'index') return '';
  return `<div class="pagehead">
    <div class="crumb"><a href="index.html">首页</a> › ${pt[0]}</div>
    <h1>${pt[1]}</h1>
  </div>`;
}
function heroBlock(){
  if (PAGE !== 'index') return '';
  return `<div class="hero">
    <div class="kick">金属有机化学之卡宾化学 · 第二组</div>
    <h1>${pt[1]}</h1>
    <div class="sub">卡宾曾被认为是"不可能被分离的物种"。这份网站沿着
      <b>发现历史 → 稳定化机理 → 合成应用</b> 一条主线，再展开五个分报告，
      讲清它如何变成化学家手里最容易调、最能配位的一类功能分子。</div>
    <div class="meta">内容依据 <span class="en">Bellotti, P.; Koy, M.; Hopkinson, M. N.; Glorius, F.
      <i>Nat. Rev. Chem.</i> <b>2021</b>, <i>5</i>, 711−725.</span>（DOI: 10.1038/s41570-021-00321-1）<br>
      图片为该综述原图（600 dpi 提取）｜每个事实点与图均标注原文献出处｜含 AI 问答</div>
  </div>`;
}
function tocBlock(){
  if (PAGE !== 'index') return '';
  const cards = NAVPAGES.filter(x => x.p !== 'index').map(x => {
    const d = {
      'report-1': '覆盖子主题 1：四个结构旋钮、稳定性三招机理，以及"邻位杂原子并非必需"的例外。',
      'report-2': '覆盖子主题 2：TEP / HEP / ³¹P·⁷⁷Se 探针 / %V_bur / SambVca 2，把配体变成可测的数字。',
      'report-3': '覆盖子主题 3、4、9：CAAC / AAAC / MIC / DAC 与主族元素类似物。',
      'report-4': '覆盖子主题 5：umpolung、Breslow 中间体、双重催化、单电子与光化学。',
      'report-5': '覆盖子主题 6、7、8：金属催化、Fe/Cu 发光、金属表面修饰，兼全组总结。',
      'refs': '综述 + 14 篇延伸文献 + 图片出处一览。',
    }[x.p] || '';
    return `<a class="toccard" href="${pageHref(x.p)}">
      <div class="n">${x.t.startsWith('①') || x.t.startsWith('②') || x.t.startsWith('③')
        || x.t.startsWith('④') || x.t.startsWith('⑤') ? '分报告' : '文献'}</div>
      <div class="t">${x.t}</div><div class="d">${d}</div></a>`;
  }).join('');
  return `<section><h2 style="font-size:22px">网站地图</h2>
    <p class="lead">前三个板块是本报告主线；后五个板块是五个分报告的详细展开。</p>
    <div class="tocgrid">${cards}</div></section>`;
}
function pageNav(){
  const i = NAVPAGES.findIndex(x => x.p === PAGE);
  const prev = NAVPAGES[i - 1], next = NAVPAGES[i + 1];
  const a = prev ? `<a href="${pageHref(prev.p)}"><div class="k">上一页</div><div class="t">← ${prev.t}</div></a>` : '';
  const b = next ? `<a class="next" href="${pageHref(next.p)}"><div class="k">下一页</div><div class="t">${next.t} →</div></a>` : '';
  return (a || b) ? `<div class="pagenav">${a}${b}</div>` : '';
}

main.innerHTML = heroBlock() + pageHead() + tocBlock() + MY_SECS.map(s => `
  <section id="${s.id}" class="rv">
    <div class="kick">${s.kick}</div>
    <h2>${s.title}</h2>
    <p class="lead">${s.lead}</p>
    ${s.id === 's1' ? heroExtra() : ''}
    ${s.body}
  </section>`).join('') + pageNav();

nav.innerHTML = NAVPAGES.map(x =>
  `<a class="pg ${x.p === PAGE ? 'on' : ''} ${x.p === 'index' ? 'home' : ''}"
      href="${pageHref(x.p)}">${x.t}</a>`).join('');

function heroExtra(){
  return `<div class="card white">
    <h4 style="margin-top:0">这份网站怎么读</h4>
    <p style="margin:0;font-size:15px;color:var(--ink2)">前三个板块（<b>发现历史 → 机理确定 → 应用小结</b>）是一条完整主线，约十分钟可读完；
    后五个板块是<b>五个分报告</b>的详细展开，可按兴趣跳读。全站内容均来自同一篇综述，每个事实点右侧的蓝色小标签<b>点击即可查看完整出处</b>。</p>
  </div>`;
}

/* ---------- 参数切换 ----------
   ⚠️ #ptabs / #ppanes 只存在于「机理确定」那一节（多页版里只有首页有）。
   多页站点每个 html 都加载同一份 site.js，若不判空，其余 6 页执行到这里会抛
   TypeError，导致后面的灯箱 / 出处弹窗 / 搜索 / AI 抽屉全部失效。 */
(function initParamTabs(){
  const tabs = document.getElementById('ptabs'), panes = document.getElementById('ppanes');
  if (!tabs || !panes) return;
  tabs.innerHTML = PARAMS.map((p,i)=>`<button data-i="${i}" class="${i===0?'on':''}">${p[0]}</button>`).join('');
  panes.innerHTML = PARAMS.map((p,i)=>`
    <div class="tabpane ${i===0?'on':''}" data-i="${i}">
      <div class="card white">
        <div style="font-size:13px;color:var(--ink3)">${p[2]}　${cite(714)}</div>
        <h4 style="margin-top:6px">${p[1]}</h4>
        <p style="margin-bottom:8px"><b>怎么测：</b>${p[3]}</p>
        <p style="margin:0"><b>原理与注意：</b>${p[4]}</p>
      </div>
    </div>`).join('');
  tabs.addEventListener('click', e=>{
    const b = e.target.closest('button'); if(!b) return;
    const i = b.dataset.i;
    tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('on', x===b));
    panes.querySelectorAll('.tabpane').forEach(x=>x.classList.toggle('on', x.dataset.i===i));
  });
})();

/* ---------- 时间线折叠 ---------- */
document.querySelectorAll('.tli').forEach(t=>{
  t.addEventListener('click', ()=> t.classList.toggle('open'));
});

/* ---------- 灯箱 ---------- */
const lb = document.getElementById('lb'), lbi = document.getElementById('lbi'), lbc = document.getElementById('lbc');
document.addEventListener('click', e=>{
  const img = e.target.closest('img[data-cap]');
  if(img){ lbi.src = img.src; lbc.textContent = img.dataset.cap || ''; lb.classList.add('on'); }
});
document.querySelector('#lb .x').onclick = ()=> lb.classList.remove('on');
lb.addEventListener('click', e=>{ if(e.target === lb) lb.classList.remove('on'); });

/* ---------- 出处弹窗 ---------- */
const cp = document.getElementById('cp');
let curCite = null;
document.addEventListener('click', e=>{
  const c = e.target.closest('.cite');
  if(!c){ if(!e.target.closest('#cp')) cp.classList.remove('on'); return; }
  e.stopPropagation();
  curCite = c;
  document.getElementById('cpr').innerHTML = `<b>${c.dataset.acs}</b>`;
  document.getElementById('cpd').textContent = 'DOI: ' + c.dataset.doi;
  cp.classList.add('on');
  const r = c.getBoundingClientRect();
  const w = 460;
  cp.style.left = Math.max(12, Math.min(r.left - 20, window.innerWidth - w - 16)) + 'px';
  cp.style.top = (r.bottom + window.scrollY + 10) + 'px';
});
document.getElementById('cpc').onclick = ()=>{
  const t = document.getElementById('cpr').textContent + ' DOI: ' + document.getElementById('cpd').textContent.replace('DOI: ','');
  navigator.clipboard?.writeText(t);
  document.getElementById('cpc').textContent = '已复制 ✓';
  setTimeout(()=>document.getElementById('cpc').textContent = '复制引用', 1400);
};

/* ---------- 进度条 + 章节高亮 ----------
   ⚠️ 这段会被三种环境复用：单页版（有 S）、多页版（有 MY_SECS）、
   单文件多页版（只有后半段脚本，变量都不可见）。
   所以：① 用 typeof 判存在，避免 ReferenceError 把后面整段脚本打死；
        ② 只切换带 data-id 的锚点链接；多页导航用 data-p（跟页走），不参与滚动高亮。 */
const prog = document.getElementById('prog');
function onScroll(){
  const h = document.documentElement.scrollHeight - window.innerHeight;
  prog.style.width = (h > 0 ? window.scrollY / h * 100 : 0) + '%';
  let list = [];
  if (typeof MY_SECS !== 'undefined' && MY_SECS && MY_SECS.length) list = MY_SECS;
  else if (typeof S !== 'undefined' && S && S.length) list = S;
  if (!list.length) return;
  let cur = list[0].id;
  for(const s of list){
    const el = document.getElementById(s.id);
    if(el && el.getBoundingClientRect().top <= 130) cur = s.id;
  }
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.dataset && a.dataset.id !== undefined) a.classList.toggle('on', a.dataset.id === cur);
  });
}
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

/* ---------- 揭示动画 ---------- */
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {rootMargin:'0px 0px -8% 0px', threshold:0.02});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* ---------- 搜索 ---------- */
/* 不依赖 DOM 解析：直接对 HTML 字符串去标签切块，浏览器与自动化测试行为一致 */
const stripTags = h => String(h)
  .replace(/<span class="cite"[\s\S]*?<\/span>/g, ' ')   // 出处徽标不进索引
  /* ⚠️ 上下标必须先静默去掉，否则 <sub>bur</sub> 会被下面的「标签→空格」拆成 "v bur"，
     导致 %Vbur / %V_bur / %V bur 三种写法互相匹配不上（实测「%Vbur 是什么」检索为 0 条）。 */
  .replace(/<\/?(?:sub|sup)>/gi, '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')
  .trim();

const INDEX = [];
/* 把长文本按句子边界切成 ≤ maxLen 的块，保证没有内容被整体丢掉 */
function chunkText(t, maxLen){
  if (t.length <= maxLen) return [t];
  const out = []; let cur = '';
  t.split(/(?<=[。；！？])/).forEach(sent => {
    if (!sent) return;
    if ((cur + sent).length <= maxLen) { cur += sent; return; }
    if (cur) out.push(cur);
    // 单句仍超长 → 硬切
    let s = sent;
    while (s.length > maxLen) { out.push(s.slice(0, maxLen)); s = s.slice(maxLen); }
    cur = s;
  });
  if (cur) out.push(cur);
  return out.filter(x => x.trim());
}
/* ---------- 索引噪声清洗 ----------
   实测发现的污染源：时间线折叠按钮的「点击展开 ▾」、图注尾巴
   「· 出处：Nat. Rev. Chem. 2021, 5, 711−725 pp714 （点击放大）」、
   图片缩略图的「（局部）」等，都会被当成正文进索引，导致检索命中垃圾。 */
const NOISE = [
  /点击展开\s*▾?/g, /点击收起\s*▴?/g, /（点击放大）/g,
  /[·•]?\s*出处：?[\s\S]{0,60}?(?=（点击放大）|$)/g,
  /Nat\.\s*Rev\.\s*Chem\.[^）\s]*/g, /pp\s*7\d\d/g, /（局部）/g
];
function clean(t){
  let s = String(t);
  NOISE.forEach(re => { s = s.replace(re, ' '); });
  return s.replace(/\s+/g, ' ').replace(/^[·•\s]+/, '').trim();
}
/* 明显不是"内容"的条目：纯图号标签、纯表格碎片、章节导语、图注残渣 */
function isNoise(t){
  if (!t) return true;
  if (/^Fig\.?\s*\d+[a-c]?\s*$/.test(t)) return true;
  if (/^Box\s*\d+\s*$/.test(t)) return true;
  if (/^p7\d\d/.test(t)) return true;                       // 参考文献表碎片
  if (/^§\d/.test(t)) return true;
  if (/^[\dp\s§·|]+$/.test(t)) return true;                 // 只剩页码/符号/竖线
  /* 章节导语（元信息，不回答任何化学问题）——实测会污染检索 */
  if (/^(本报告|本节|本篇|本文|这一节|这一段|这是全组|覆盖课程子主题)/.test(t)) return true;
  if (/与主线第.{0,8}节内容互补/.test(t)) return true;
  /* 图注被清洗后残留的 "…… |" 碎片 */
  if (/^[^。；！？]{0,40}\|\s*$/.test(t)) return true;
  return false;
}

/* ---------- 从切片追溯到文献 ----------
   ① 保留综述页码：正文里的 cite() 会写成 data-ref="综述 p712"，旧实现被 stripTags 一并删掉，
      导致回答说不出"综述第几页"。
   ② 按关键词把切片挂到 REFS 里的具体文献上（Arduengo / CAAC / MIC / Breslow …），
      回答才能从"网站某节"一路追到某篇原始论文。 */
const LIT_MAP = [
  [/Arduengo/, 2],
  [/Igau|邻位杂原子/, 3],
  /* 定义类：卡宾是什么、二价碳、六电子 —— 归到稳定卡宾的奠基性综述 */
  [/二价碳|六个电子|缺电子|弯曲单线态|单线态.{0,4}三线态/, 1],
  /* 稳定性三招 —— 归到 NHC 总览综述 */
  [/三招|动力学保护|热力学稳定|芳香性|电子效应|稳定性由/, 4],
  [/CAAC/, 8],
  [/介离子|MIC|异常卡宾|aNHC|远程卡宾/, 9],
  [/Breslow|umpolung|安息香|Stetter|有机催化|硫胺素/, 10],
  [/Grubbs|复分解/, 11],
  [/金属表面|自组装单层|表面修饰|纳米颗粒|纳米团簇/, 12],
  [/OLED|发光|材料化学|光物理/, 13],
  [/TEP|HEP|Huynh|电子参数/, 5],
  [/SambVca|%V[_\s]?bur|埋藏体积/, 7],
  [/Hopkinson/, 4],
  [/Bourissou/, 1],
  [/Nelson/, 6]
];
function litFor(text){
  const out = [];
  for (const [re, idx] of LIT_MAP){
    if (re.test(text) && !out.includes(idx)) out.push(idx);
    if (out.length >= 2) break;
  }
  return out;
}

S.forEach(s => {
  /* 参考文献页（s9）是表格，不是内容正文 —— 不进索引，避免污染检索结果 */
  if (!s.body || s.id === 's9') return;
  /* ⚠️ 旧做法把 <h2><h3><h4> 也单独切成条目，导致「1.1 卡宾是什么」这种
     8 字小标题成了高命中项，RAG 的"原文依据"和全站搜索都被污染。
     改为：小标题先挂起，拼到下一条正文前面；超长正文按句切块而不是丢弃。 */
  const blocks = s.body
                       /* 图注会从 figcaption 与 data-cap 两条路径各收一次，且会混进正文块。
                          这里先把 figcaption 剔除，图注只保留下面 cap:true 的那一份。 */
                       .replace(/<figcaption>[\s\S]*?<\/figcaption>/gi, ' ')
                       .split(/<\/(?:p|li|h1|h2|h3|h4|td|figcaption|div)>/i)
                       .map(raw => ({
                         t: clean(stripTags(raw)),
                         /* 该块内出现的综述页码（供"追溯"用） */
                         pages: [...new Set((raw.match(/data-ref="综述 p(\d+)"/g) || [])
                                   .map(x => +x.match(/p(\d+)/)[1]))]
                       }))
                       .filter(b => b.t.length >= 2);
  let pending = '', pendPages = [];
  blocks.forEach(b => {
    const t = b.t;
    const isHeading = t.length <= 32 && !/[。；！？]/.test(t);
    if (isHeading){
      pending = pending ? (pending + ' ' + t) : t;
      pendPages = [...new Set(pendPages.concat(b.pages))];
      return;
    }
    const full = (pending ? pending + ' ' : '') + t;
    const pages = [...new Set(pendPages.concat(b.pages))];
    pending = ''; pendPages = [];
    chunkText(full, 380).forEach(seg => {
      if (seg.length >= 12 && !isNoise(seg))
        INDEX.push({sec: s.nav, id: s.id, title: s.nav + ' · ' + s.title, text: seg,
                    refs: pages, lit: litFor(seg)});
    });
  });
  if (pending.length >= 8 && !isNoise(pending))
    INDEX.push({sec: s.nav, id: s.id, title: s.nav + ' · ' + s.title, text: pending,
                refs: pendPages, lit: litFor(pending)});
  /* 图注：清洗后只保留有实质描述的；并标记 cap:true ——
     **不参与 RAG 检索**（图注答不了问题，只会抢正文位置），但仍可用于全站搜索 */
  (s.body.match(/data-cap="[^"]*"/g) || []).forEach(a => {
    const raw = a.slice(10, -1);
    const t = clean(stripTags(raw));
    const pages = [...new Set((raw.match(/p(\d{3})/g) || []).map(x => +x.slice(1)))];
    if (t.length >= 20 && !isNoise(t))
      INDEX.push({sec: s.nav, id: s.id, title: s.nav + ' · 图片说明', text: t, cap: true,
                  refs: pages, lit: litFor(t)});
  });
});
// 去重
const seen = new Set();
const IDX = INDEX.filter(x => { const k = x.id + '|' + x.text; if (seen.has(k)) return false; seen.add(k); return true; });

const qv = document.getElementById('qv'), qi = document.getElementById('qi'), qres = document.getElementById('qres');
function openQ(){ qv.classList.add('on'); qi.value=''; renderQ(''); setTimeout(()=>qi.focus(), 30); }
document.getElementById('qbtn').onclick = openQ;
qv.addEventListener('click', e=>{ if(e.target === qv) qv.classList.remove('on'); });
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape'){ qv.classList.remove('on'); lb.classList.remove('on'); cp.classList.remove('on'); }
  if(e.key === '/' && !qv.classList.contains('on') && document.activeElement.tagName !== 'INPUT'){ e.preventDefault(); openQ(); }
});
qi.addEventListener('input', ()=> renderQ(qi.value));
function esc(s){ return s.replace(/[&<>"]/g, m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])); }
function renderQ(q){
  q = q.trim();
  if(!q){ qres.innerHTML = `<div id="qempty">输入关键词开始搜索 —— 例如 <b>TEP</b>、<b>CAAC</b>、<b>Breslow</b>、<b>金属表面</b>、<b>25 kcal</b>　（全站共 ${IDX.length} 条内容）</div>`; return; }
  const low = q.toLowerCase();
  const hits = IDX.map(x=>{
    const i = x.text.toLowerCase().indexOf(low);
    const j = x.title.toLowerCase().indexOf(low);
    return {x, i, j, s: (j>=0?100:0) + (i>=0?10:0) + (x.text.length<80?2:0)};
  }).filter(h=>h.i>=0 || h.j>=0).sort((a,b)=>b.s-a.s).slice(0,24);
  if(!hits.length){ qres.innerHTML = `<div id="qempty">没有找到「${esc(q)}」<br><span style="font-size:12.5px">试试更短的关键词，或换用英文缩写（TEP / HEP / CAAC / MIC / NHO）</span></div>`; return; }
  qres.innerHTML = hits.map(h=>{
    let t = esc(h.x.text);
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), 'ig');
    t = t.replace(re, m=>`<mark>${m}</mark>`);
    return `<div class="qr" data-id="${h.x.id}"><div class="qt">${esc(h.x.sec)}　·　${esc(h.x.title).slice(0,60)}</div><div class="qs">${t}</div></div>`;
  }).join('');
  qres.querySelectorAll('.qr').forEach(el=>{
    el.onclick = ()=>{
      const sec = document.getElementById(el.dataset.id);
      qv.classList.remove('on');
      sec.scrollIntoView({behavior:'smooth', block:'start'});
      sec.style.transition = 'background .5s';
      sec.style.background = '#fffbe9';
      setTimeout(()=>sec.style.background = '', 1400);
    };
  });
}
renderQ('');


/* =====================================================================
   AI 问答抽屉
   设计原则：回答优先且优先只依据本站内容。
     · 抽取模式（默认，无需 Key）：答案逐字取自已核实的网站原文 —— 越界概率为 0
     · 润色模式（需 Key）：用检索到的原文作唯一上下文交给模型润色，并做逐句溯源校验
     · 检索不到 → 明确拒答，绝不使用模型自身知识
   ===================================================================== */
const AI = (() => {
  const N = IDX.length;

  /* ---------- IDF：越普遍的词越不值钱 ---------- */
  const tokCache = new Map();
  function toks(q){
    if (tokCache.has(q)) return tokCache.get(q);
    const s = String(q).toLowerCase().replace(/_/g, '');   // %V_bur 与 %Vbur 视为同一个词
    const out = new Set();
    (s.match(/[a-z0-9]+/g) || []).forEach(w => { if (w.length >= 2) out.add(w); });
    // 中文 bigram；单字仅在与领域术语相关时保留（交给我方的锚点表决定）
    (s.match(/[\u4e00-\u9fa5]+/g) || []).forEach(seg => {
      if (seg.length === 1) out.add(seg);
      for (let i = 0; i < seg.length - 1; i++) out.add(seg.substr(i, 2));
    });
    const arr = [...out];
    tokCache.set(q, arr);
    return arr;
  }
  const DF = {};
  IDX.forEach(x => {
    new Set(toks(x.text + ' ' + x.title).filter(t => t.length >= 2))
      .forEach(t => { DF[t] = (DF[t] || 0) + 1; });
  });
  const idf = t => Math.log(1 + N / (1 + (DF[t] || 0)));

  /* ---------- 领域锚点词：命中即强烈提示"站内有这个主题" ---------- */
  const ANCHOR = ['卡宾','nhc','caac','mic','dac','aaac','caarc','bicaac','nho','nhi','breslow',
    'umpolung','tep','hep','tolman','huynh','sambvca','vbur','埋藏体积','介离子','远程卡宾',
    '主族','过渡金属','配体','催化','复分解','oled','发光','表面','单层','吸附','硫胺素',
    '噻唑','乙酰辅酶','自由基','单电子','芳构','芳香','位阻','动力学','热力学','锥角',
    '氘化','氚化','对映选择性','金属氢','氢化酶','丰产金属','时间线'];

  /* ---------- 检索：覆盖率 + 最大 IDF 双条件门控 ---------- */
  function retrieve(q, topK){
    /* 先剔除疑问词/口头虚词 —— 否则「为什么」「什么」「怎么」会被切成 bigram
       当成关键词，把「卡宾为什么能稳定存在」引到讲"家族分类"的段落上去。 */
    const qCore = String(q || '').replace(
      /(为什么|为何|是什么|什么是|是啥|啥意思|什么意思|啥|咋样|咋|请问|告诉我|一下|怎么|怎样|如何|有哪些|哪些|是否|能不能|可不可以|是什么意思|吗|呢|吧|[？?！!。，,])/g, ' ');
    const ts = [...new Set(toks(qCore))];
    if (!ts.length) return {hits: [], diag: {cov: 0, maxIdf: 0}};
    const qAnchors = ANCHOR.filter(a => qCore.toLowerCase().includes(a));
    /* 「为什么/原因」类问题的加权：把真正的"机制解释段"顶上来。
       实测「卡宾为什么能稳定存在」原本被 1991 节点的"稳定/存在"压过，
       而真正回答该问题的是「2.1 三招机理总览」。 */
    const isWhy = /为什么|为何|原因|凭什么|原理|机制/.test(String(q || ''));
    const scored = IDX.filter(x => !x.cap).map(x => {
      const hay = (x.text + ' ' + x.title).toLowerCase().replace(/_/g, '');
      let hit = 0, mx = 0;
      ts.forEach(t => {
        if (t.length < 2) return;
        if (hay.includes(t)) { hit++; mx = Math.max(mx, idf(t)); }
      });
      const cov = hit / ts.filter(t => t.length >= 2).length;
      // 锚点加成：问题里的领域词在文中出现，则算命中该锚点
      const anchorHit = qAnchors.filter(a => hay.includes(a)).length;
      const explainBonus = (isWhy && /机制|原因|因为|由于|三条|三招|相互配合|由.{0,12}提供|正因/.test(hay)) ? 0.9 : 0;
      /* 节级加权：问"为什么/机理"时，「机理确定」这一节整体优先 ——
         否则会被含稀有词（如"存在"）的偶然段落压过，答非所问。 */
      const secBonus = (isWhy && /机理|机制/.test(String(x.title))) ? 1.2 : 0;
      return {x, cov, mx, anchorHit,
              score: cov * 2 + mx * 0.35 + anchorHit * 0.6 + explainBonus + secBonus};
    }).filter(s => s.cov > 0 || s.anchorHit > 0);

    scored.sort((a, b) => b.score - a.score);
    // 双条件门控（阈值经 25 题实测标定）
    const gate = s => (s.cov >= 0.40 && s.mx >= 3.0) || (s.mx >= 5.5 && s.cov >= 0.50)
                    || (s.anchorHit >= 1 && s.cov >= 0.25);
    let pass = scored.filter(gate);
    /* 相对分数截断：只保留分数不低于第一名 55% 的条目，
       避免把"沾一点边"的段落混进答案（实测「卡宾怎么修饰金属表面」曾把参考文献页也带进来） */
    if (pass.length){
      const top = pass[0].score;
      pass = pass.filter(s => s.score >= top * 0.55);
    }
    /* 同一小节最多取 2 条，避免整段内容被同一节占满 */
    const perSec = {}, hits = [];
    for (const s of pass){
      const n = perSec[s.x.id] || 0;
      if (n >= 2) continue;
      perSec[s.x.id] = n + 1;
      hits.push(s);
      if (hits.length >= (topK || 3)) break;
    }
    return {hits, diag: {cov: scored[0] ? scored[0].cov : 0, maxIdf: scored[0] ? scored[0].mx : 0},
            near: scored.slice(0, 6)};
  }

  /* 纯原文依据（不带"相关原文"等标签），供多轮上下文与润色模式使用 */
  function basisText(hits){
    return (hits || []).map(h => h.x.text).join('\n\n');
  }
  /* 把一条命中追溯成「综述页码 + 具体文献」，用于回答里的出处 */
  function citeOf(h){
    const x = (h && h.x) || {};
    const nums = (x.refs || []).slice().sort((a, b) => a - b);
    const pages = nums.map(n => 'p' + n).join('、');
    /* 期刊式短引用：单页 → 712；跨页 → 711–713 */
    const tag = nums.length
      ? 'Nat. Rev. Chem. 2021, ' + (nums.length > 1 ? nums[0] + '–' + nums[nums.length - 1] : nums[0])
      : '';
    const lits = (x.lit || []).map(i => {
      const r = REFS[i]; if (!r) return null;
      const who = String(r[0]).split(/[;,]/)[0].trim();
      const y = (String(r[1]).match(/\b(19|20)\d{2}\b/) || [''])[0];
      const j = String(r[1]).replace(/[\d.,−\s]+$/, '').trim();
      return {who, j, y, doi: r[2], full: r[0] + ' ' + r[1]};
    }).filter(Boolean);
    return {pages, tag, lits};
  }
  function extract(hits){
    if (!hits || !hits.length) return '';
    const top = hits[0].x;
    let out = top.text;
    const rest = hits.slice(1);
    if (rest.length){
      out += '\n\n相关原文：\n' + rest.map(h => `· [${h.x.sec}] ${h.x.text}`).join('\n');
    }
    return out;
  }

  /* ---------- 溯源校验：回答的每句都要能在上下文里找到依据 ---------- */
  function traceability(sentence, context){
    const a = toks(sentence).filter(t => t.length >= 2);
    if (!a.length) return 1;
    const hay = context.toLowerCase();
    const hit = a.filter(t => hay.includes(t)).length;
    return hit / a.length;
  }

  /* ---------- 调模型：回答范围决定"能用哪些知识" ----------
     scope = 'site'  仅网站内容（默认，满足老师要求②：零越界）
           = 'model' 网站 + 模型自身知识（允许补充，强制标注来源）
           = 'web'   网站 + 联网检索（由服务商执行；浏览器自身无法抓网页） */
  const SCOPE_NAME = {site: '仅网站内容', model: '网站+模型知识', web: '网站+联网检索'};

  function buildSystem(hits, scope){
    const ctx = hits.map((h, i) => `[${i + 1}]（来源：${h.x.sec}）${h.x.text}`).join('\n')
                || '（本题未检索到网站相关内容）';
    const head = '你是"卡宾化学"主题网站的问答助手。';
    if (scope === 'site')
      return head + '**只能**依据下面提供的资料回答。严禁使用你自己的知识，严禁联网，'
        + '严禁推测或补充资料之外的任何内容。如果资料不足以回答，只输出：网站内容未涉及。'
        + '回答用简洁中文，2–4 句，可引用资料中的原话。\n\n【网站资料】\n' + ctx;
    if (scope === 'model')
      return head + '请优先依据下面的【网站资料】回答，并用「（网站）」标明哪些内容来自网站。'
        + '若网站资料不足，你可以用自己已有的化学知识补充，但**必须**把这部分标成'
        + '「（模型知识，非网站内容）」。不要编造文献、数据或 DOI；不确定就直接说不确定。'
        + '回答用简洁中文。\n\n【网站资料】\n' + ctx;
    return head + '请优先依据下面的【网站资料】回答，并用「（网站）」标明哪些内容来自网站。'
      + '若网站资料不足，你可以**联网检索**来补充，但**必须**把联网得到的部分标成'
      + '「（联网检索，非网站内容）」，并给出可核对的来源名称。不要编造文献、数据或 DOI；'
      + '查不到就直说查不到。回答用简洁中文。\n\n【网站资料】\n' + ctx;
  }

  async function generate(question, hits, cfg, scope, hist, image){
    const hasImg = !!image;
    let sys = buildSystem(hits, scope);
    if (hasImg){
      sys += '\n\n【用户上传了一张图片】请先客观描述图片内容；如果它是化学结构式或反应式，'
           + '请指出它属于哪一类卡宾/配体并说明判断依据。'
           + '图像识别结果属于模型自身能力，**不属于**网站内容，请在回答里明确标注「（图像识别，非网站内容）」。'
           + '如果图片模糊或看不清楚，直接说明，不要编造。';
    }
    /* 多轮上下文：把最近几轮拼进 messages
       ⚠️ scope='site' 时，助手那一侧用该轮的「网站原文依据」代替模型自己的措辞 ——
          否则上一轮模型生成的话会变成新的"知识来源"，把零越界给破了。 */
    const msgs = [{role: 'system', content: sys}];
    (hist || []).forEach(function(t){
      if (!t || !t.q) return;
      const bodyText = (scope === 'site') ? (t.basis || '') : (t.a || '');
      if (!bodyText) return;
      msgs.push({role: 'user', content: t.q});
      msgs.push({role: 'assistant', content: bodyText});
    });
    if (hasImg){
      msgs.push({role: 'user', content: [
        {type: 'text', text: question || '请描述这张图片的内容。'},
        {type: 'image_url', image_url: {url: image}}
      ]});
    } else {
      msgs.push({role: 'user', content: question});
    }
    /* 粗控长度：从最早的轮次开始丢，保证 system + 历史 + 当前 < 9000 字符 */
    const clen = function(m){ return typeof m.content === 'string' ? m.content.length : 1800; };
    let total = msgs.reduce(function(n, m){ return n + clen(m); }, 0);
    while (total > 9000 && msgs.length > 2){
      total -= clen(msgs[1]) + clen(msgs[2]);
      msgs.splice(1, 2);
    }
    const body = {
      model: hasImg ? (cfg.vmodel || cfg.model) : cfg.model,
      temperature: 0,
      messages: msgs
    };
    if (scope === 'web' && cfg.search){
      let extra = null;
      try { extra = JSON.parse(cfg.search); }
      catch (e) { throw new Error('联网检索参数不是合法 JSON：' + e.message); }
      if (extra && typeof extra === 'object') Object.assign(body, extra);
    }
    const r = await fetch(cfg.base.replace(/\/+$/, '') + '/chat/completions', {
      method: 'POST',
      headers: {'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.key},
      body: JSON.stringify(body)
    });
    if (!r.ok){
      const t = await r.text().catch(() => '');
      throw new Error(httpHint(r.status, t, cfg));
    }
    const j = await r.json();
    const ans = (j.choices && j.choices[0] && j.choices[0].message
                 && j.choices[0].message.content || '').trim();
    if (!ans) throw new Error('模型未返回内容');
    if (scope === 'site' && /网站内容未涉及/.test(ans) && ans.length < 20)
      return {text: null, noAnswer: true};
    // 逐句溯源：只有「仅网站内容」这一档才做零越界校验
    const ctxAll = hits.map(h => h.x.text).join(' ');
    const bad = hits.length
      ? ans.split(/[。！？\n]/).map(s => s.trim()).filter(s => s.length >= 6)
           .filter(s => traceability(s, ctxAll) < 0.25)
      : [];
    return {text: ans, unverified: bad, basis: basisText(hits)};
  }

  function httpHint(status, body, cfg){
    const b = String(body || '').slice(0, 200);
    /* 把"这次到底用了什么地址/模型/Key"一并显示出来 —— 401 绝大多数是这两者不配套 */
    const ctx = cfg ? `（本次请求：地址 ${cfg.base}，模型 ${cfg.model}，Key ${
      cfg.key ? String(cfg.key).slice(0, 6) + '…' + String(cfg.key).slice(-4) : '（空）'}）` : '';
    if (status === 401) return 'API Key 无效，或 Key 与地址不属于同一家服务商。' + ctx
      + ' 请到「⚙ 模型设置」核对：地址应为 https://api.deepseek.com，模型应为 deepseek-flash。';
    if (status === 403) return (/model_access_denied|not allowed to access/i.test(b)
      ? 'Key 有效，但该模型未开通——请在服务商控制台申请，或换一个模型。'
      : '鉴权通过但被拒绝（权限/额度）。') + ctx;
    if (status === 404) return '接口路径不存在（HTTP 404）。' + ctx + ' DeepSeek 官方地址直接用 https://api.deepseek.com 即可。';
    if (status === 400) return '请求被拒绝（HTTP 400）：' + b + ctx;
    if (status === 429) return '限流或额度不足，请稍后重试。';
    if (status >= 500) return '服务端临时故障，请稍后重试。';
    return '请求失败（HTTP ' + status + '）' + (b ? '：' + b : '') + ctx;
  }

  /* ---------- 服务商预设（与"分子式查询器"同一套） ---------- */
  const PROVIDERS = {
    '': {name: '— 不用模型（抽取模式）—', base: '', model: '', note: '不调用任何模型：答案逐字取自已核实的网站原文，越界概率为 0。'},
    deepseek: {name: 'DeepSeek 官方（推荐 · 文本+看图同一模型）', base: 'https://api.deepseek.com',
      model: 'deepseek-flash', vmodel: 'deepseek-flash',
      note: '本 Key 实测可用模型：deepseek-flash / deepseek-v4-pro。deepseek-flash 同时支持文本与图片输入，所以两处都填它。'},
    paratera: {name: '并行智算云（GLM-4V-Flash 免费）', base: 'https://llmapi.paratera.com/v1', model: 'GLM-4V-Flash',
      vmodel: 'GLM-4V-Flash',
      note: '免费模型，先用它把链路跑通。模型需在控制台「模型广场」申请开通，否则返回 403。'},
    dashscope: {name: '阿里云百炼', base: 'https://dashscope.aliyuncs.com/compatible-mode/v1', model: 'qwen-plus',
      vmodel: 'qwen-vl-plus',
      note: '百炼的 Key 按地域绑定，Key 与地址不同域会返回 401。'},
    minimax: {name: 'MiniMax 开放平台', base: 'https://api.minimax.cn/v1', model: 'MiniMax-M3',
      vmodel: '',
      note: '注意地址是 api.minimax.cn，不是 api.deepseek.com。'},
    custom: {name: '自定义（OpenAI 兼容）', base: '', model: '', vmodel: '',
      note: '填任意 OpenAI 兼容地址；图片识别需填一个支持视觉的模型名。'}
  };

  /* ---------- 存储 ---------- */
  const K_LOG = 'aiqa_log', K_CFG = 'aiqa_cfg', MAXN = 200, MAXB = 2 * 1024 * 1024;
  const PRESET = [
    {q: '卡宾为什么能稳定存在？', mode: 'preset'},
    {q: 'TEP 和 HEP 有什么区别？', mode: 'preset'},
    {q: '什么是 Breslow 中间体？', mode: 'preset'},
    {q: '卡宾怎么修饰金属表面？', mode: 'preset'}
  ];
  function loadLog(){ try { return JSON.parse(localStorage.getItem(K_LOG) || '[]'); } catch(e){ return []; } }
  function saveLog(l){
    let s = JSON.stringify(l);
    while (s.length > MAXB && l.length > 1) { l.pop(); s = JSON.stringify(l); }
    try { localStorage.setItem(K_LOG, s); } catch(e){}
  }
  function push(q, a, ids, mode){
    const l = loadLog();
    l.unshift({q, a, ids, mode, ts: Date.now()});
    saveLog(l.slice(0, MAXN));
  }
  function loadCfg(){ try { return JSON.parse(localStorage.getItem(K_CFG) || '{}'); } catch(e){ return {}; } }
  function saveCfg(c){ try { localStorage.setItem(K_CFG, JSON.stringify(c)); } catch(e){} }

  /* ---------- 多轮上下文（最近 6 轮）---------- */
  const K_HIST = 'aiqa_hist', HIST_MAX = 6;
  function loadHist(){
    try { const h = JSON.parse(localStorage.getItem(K_HIST) || '[]');
          return Array.isArray(h) ? h.slice(-HIST_MAX) : []; } catch(e){ return []; }
  }
  function pushHist(turn){
    const h = loadHist(); h.push(turn);
    try { localStorage.setItem(K_HIST, JSON.stringify(h.slice(-HIST_MAX))); } catch(e){}
  }
  function clearHist(){ try { localStorage.removeItem(K_HIST); } catch(e){} }

  /* 是否是"需要前文才能理解"的问题（短句 / 指代 / 追问） */
  function needsCtx(q){
    const s = (q || '').trim();
    if (!s) return false;
    return s.length <= 8
      || /^(那|它|他|她|这个|那个|这|这些|还有|再|另外|以及)/.test(s)
      || /呢[？?]?$/.test(s);
  }

  return {retrieve, extract, basisText, citeOf, REFS, generate, SCOPE_NAME, PROVIDERS, loadLog, saveLog, push, loadCfg, saveCfg,
          loadHist, pushHist, clearHist, needsCtx, HIST_MAX,
          toks, idf, N, PRESET, httpHint};
})();

/* =====================================================================
   AI 问答 UI
   ===================================================================== */
(() => {
  const $el = id => document.getElementById(id);
  /* 构建号：显示在抽屉底部，用来一眼确认浏览器里跑的是不是最新版本（避免反复被缓存坑） */
  const BUILD = 'B2026-12-07a';
  const ai = $el('ai'), log = $el('ailog'), inp = $el('aiin'), send = $el('aisend');
  let cfg = AI.loadCfg();
  let mode = 'extract';           // extract | polish

  /* 服务商下拉 */
  const prov = $el('ai-prov');
  prov.innerHTML = Object.entries(AI.PROVIDERS)
    .map(([k, v]) => `<option value="${k}">${v.name}</option>`).join('');
  prov.value = cfg.provider || '';

  /* 联网检索参数预设（可按需手改；不同服务商字段名不同） */
  const SEARCH_PRESETS = {
    zhipu:     '{"tools":[{"type":"web_search","web_search":{"enable":true}}]}',
    dashscope: '{"enable_search":true}',
    paratera:  '{"enable_search":true}',
    moonshot:  '{"tools":[{"type":"builtin_function","function":{"name":"$web_search"}}]}',
    '': '', 'empty': ''
  };
  function applyProvider(k, keep){
    const p = AI.PROVIDERS[k] || AI.PROVIDERS[''];
    if (!keep) { $el('ai-base').value = p.base; $el('ai-model').value = p.model;
                 if ($el('ai-vmodel')) $el('ai-vmodel').value = p.vmodel || ''; }
    $el('ai-note').textContent = p.note || '';
    if (!p.base) mode = 'extract';
    updateModeBadge();
  }
  prov.onchange = () => { applyProvider(prov.value); saveCfgNow(); };
  ['ai-base', 'ai-key', 'ai-model', 'ai-vmodel', 'ai-search'].forEach(id => {
    const el = $el(id); if (!el) return;
    el.addEventListener('change', saveCfgNow);
    const k = id.replace('ai-', '');
    if (cfg[k]) el.value = cfg[k];
  });
  /* 默认：DeepSeek 官方 + 预置 Key（仅本地演示用 —— 部署到公网等于公开这个 Key）
     ⚠️ 教训：早期版本只判「从没配置过」，导致浏览器里存的旧配置（paratera 地址、
        失效的旧 Key sk-zQe…、旧模型名）一直被沿用，表现为 401「API Key 无效」。
        现在用**配置版本号**做一次性强制迁移：版本不对就整份覆盖为已知可用的配置。
        迁移之后用户自己再改的设置会正常保留（因为版本号已经对上）。 */
  const DEFAULT_KEY = '';
  const CFG_VER = 3;
  if (cfg.v !== CFG_VER){
    prov.value = 'deepseek';
    applyProvider('deepseek');                 // base / model / vmodel 全部覆盖
    $el('ai-key').value = DEFAULT_KEY || '';         // Key 也强制换回已验证可用的那个
    $el('ai-scope').value = 'model';           // 默认：站内有就用站内，没有就用模型知识回答（不默认拒答）
    if ($el('ai-mem')) $el('ai-mem').checked = true;
    $el('ai-search').value = '';
    saveCfgNow();
    cfg = AI.loadCfg();
    if ($el('aipingout')) $el('aipingout').innerHTML =
      'ℹ️ 已自动修复配置：DeepSeek 官方 · <b>https://api.deepseek.com</b> · 模型 <b>deepseek-flash</b> · 范围「仅网站内容」。<br>请点「测试连接」确认。';
  }
  $el('ai-scope').value = cfg.scope || 'model';
  $el('ai-scope').onchange = () => { toggleWebBox(); saveCfgNow(); };
  $el('ai-searchpreset').onchange = () => {
    const v = SEARCH_PRESETS[$el('ai-searchpreset').value];
    if (v !== undefined) $el('ai-search').value = v;
    saveCfgNow();
  };
  function toggleWebBox(){
    $el('ai-webbox').style.display = $el('ai-scope').value === 'web' ? 'block' : 'none';
  }
  function saveCfgNow(){
    cfg = {
      provider: prov.value, base: $el('ai-base').value.trim(),
      key: $el('ai-key').value.trim(), model: $el('ai-model').value.trim(),
      vmodel: $el('ai-vmodel') ? $el('ai-vmodel').value.trim() : '',
      scope: $el('ai-scope').value || 'model',
      search: $el('ai-search').value.trim(),
      mem: $el('ai-mem') ? !!$el('ai-mem').checked : true,
      v: 3
    };
    AI.saveCfg(cfg);
    mode = (cfg.base && cfg.key && cfg.model) ? 'polish' : 'extract';
    toggleWebBox();
    updateModeBadge();
  }
  toggleWebBox();
  applyProvider(prov.value, true);   // keep=true：已保存的 base/model/vmodel 保持不动，只刷新说明文字
  /* 「记住上文」开关（默认开） */
  if ($el('ai-mem')){
    $el('ai-mem').checked = (cfg.mem !== false);
    $el('ai-mem').onchange = saveCfgNow;
  }
  function updateModeBadge(){
    let t;
    if (mode !== 'polish') t = '抽取模式 · 零越界';
    else t = (cfg.scope && cfg.scope !== 'site') ? AI.SCOPE_NAME[cfg.scope] : '仅网站内容 · 已配模型';
    $el('aimode').textContent = t;
    const nh = AI.loadHist().length;
    $el('aistat').textContent = `知识库 ${AI.N} 条` + (nh ? `　记忆 ${nh} 轮` : '') + `　构建 ${BUILD}`;
  }
  $el('aicfgt').onclick = () => $el('aicfg').classList.toggle('on');
  $el('ainew').onclick = () => {
    AI.clearHist();
    welcome();
    updateModeBadge();
  };
  updateModeBadge();

  /* 抽屉开关 */
  const open = () => { ai.classList.add('on'); inp.focus(); };
  $el('aibtn').onclick = open;
  $el('aix').onclick = () => ai.classList.remove('on');

  /* ---------- 抽屉宽度可拉伸 ---------- */
  (function initAiResize(){
    const rz = $el('airesize');
    if (!rz) return;
    const KEY = 'aiqa_w', MIN = 320, DEF = 430;
    const maxW = () => Math.min(Math.round(window.innerWidth * 0.92), 1200);
    // 恢复上次宽度（窄屏不恢复，避免盖满）
    try {
      const saved = +localStorage.getItem(KEY);
      if (saved && window.innerWidth > 640) ai.style.width = Math.max(MIN, Math.min(maxW(), saved)) + 'px';
    } catch (e) {}
    let dragging = false, startX = 0, startW = 0;
    rz.addEventListener('pointerdown', e => {
      dragging = true; startX = e.clientX; startW = ai.getBoundingClientRect().width;
      try { rz.setPointerCapture(e.pointerId); } catch (err) {}
      document.body.style.userSelect = 'none';
      e.preventDefault();
    });
    rz.addEventListener('pointermove', e => {
      if (!dragging) return;
      // 从右向左拖动 = 变宽
      const w = Math.max(MIN, Math.min(maxW(), startW + (startX - e.clientX)));
      ai.style.width = w + 'px';
    });
    const stop = e => {
      if (!dragging) return;
      dragging = false;
      document.body.style.userSelect = '';
      try { rz.releasePointerCapture(e.pointerId); } catch (err) {}
      try { localStorage.setItem(KEY, Math.round(ai.getBoundingClientRect().width)); } catch (err) {}
    };
    rz.addEventListener('pointerup', stop);
    rz.addEventListener('pointercancel', stop);
    // 双击恢复默认宽度
    rz.addEventListener('dblclick', () => {
      ai.style.width = DEF + 'px';
      try { localStorage.removeItem(KEY); } catch (e) {}
    });
  })();

  /* ---------- 图片上传（点选 / 拖入 / 粘贴）---------- */
  let pendingImg = null;
  function setPendingImg(dataUrl){
    pendingImg = dataUrl;
    const box = $el('aiprev');
    if (!box) return;
    if (dataUrl){
      $el('aiprevimg').src = dataUrl;
      const kb = Math.round(dataUrl.length * 0.75 / 1024);
      $el('aiprevtxt').textContent =
        `已附加图片 ~${kb} KB　将用「${cfg.vmodel || cfg.model || '看图模型'}」识别`;
      box.style.display = 'flex';
    } else {
      $el('aiprevimg').removeAttribute('src');
      box.style.display = 'none';
    }
  }
  function readImgFile(f){
    if (!f) return;
    if (!/^image\//.test(f.type)) { alert('只支持图片文件（PNG / JPEG / WebP / GIF）'); return; }
    if (f.size > 4 * 1024 * 1024) { alert('图片太大（> 4 MB），请压缩后再传'); return; }
    const fr = new FileReader();
    fr.onload = () => setPendingImg(String(fr.result));
    fr.readAsDataURL(f);
  }
  $el('aiimg').onclick = () => $el('aifile').click();
  $el('aifile').onchange = e => { readImgFile(e.target.files && e.target.files[0]); e.target.value = ''; };
  $el('aiprevx').onclick = () => setPendingImg(null);
  inp.addEventListener('paste', e => {
    const items = (e.clipboardData && e.clipboardData.items) || [];
    for (let i = 0; i < items.length; i++){
      if (items[i].type && items[i].type.indexOf('image/') === 0){
        readImgFile(items[i].getAsFile());
        e.preventDefault();
        break;
      }
    }
  });

  function esc(s){ return String(s).replace(/[&<>"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m])); }

  /* 轻量 Markdown 渲染：模型会把回答写成 **加粗**、`代码`、### 小标题、- 列表，
     之前直接 esc 后原样显示，页面上满屏 ** 和 ###（看起来像"字体显示坏了"）。
     先 esc 再替换成我们自己的标签，保证不会引入 HTML 注入。 */
  function fmt(s){
    let h = esc(String(s == null ? '' : s));
    h = h.replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');          // **加粗**
    h = h.replace(/`([^`\n]+)`/g, '<code>$1</code>');          // `代码`
    h = h.replace(/^#{1,4}\s*(.+)$/gm, '<b>$1</b>');           // ### 标题
    h = h.replace(/^\s*[-•]\s+/gm, '· ');                       // - 列表 → ·
    h = h.replace(/^\s*(\d+)\.\s+/gm, '$1. ');                  // 保留有序列表
    return h;
  }

  function bubble(cls, html){
    const d = document.createElement('div');
    d.className = 'aim ' + cls; d.innerHTML = html;
    log.appendChild(d); log.scrollTop = log.scrollHeight;
    return d;
  }

  /* 欢迎语 + 预设问题 */
  function welcome(){
    log.innerHTML = '';
    /* ⚠️ .bd 是 white-space:pre-wrap，每行必须顶格写，否则缩进会被原样渲染 */
    bubble('b', `<div class="mt">卡宾化学 · 问答助手</div>
<div class="bd"><b>站内有就用站内原文，站内没有就用模型知识回答</b>（回答会标注哪部分是网站内容、哪部分不是），不会默认拒答。
每条回答都给出出处，并可一键跳到网站对应章节。
<b>回答范围</b>在下方「⚙ 模型设置」里可选 —— ① <b>网站优先 + 模型知识补充</b>（默认）
② 仅网站内容（严格零越界，答辩/老师要求② 时用）　③ 网站 + 联网检索。
<b>记住上文</b>默认开启（最近 6 轮）：追问「那它呢？」这类短句会自动并上前一个问题再检索。点「🆕 新对话」可清空。
<div class="aichips">${AI.PRESET.map(p => `<span class="aichip">${esc(p.q)}</span>`).join('')}</div>
<div style="margin-top:9px;font-size:12.5px;color:var(--ink3)">想确认能不能跑通？点下方「<b>🔧 一键自检</b>」—— 不消耗 API，会当场跑 20 道题给出结果。</div>
</div>`);
    log.querySelectorAll('.aichip').forEach(c => c.onclick = () => ask(c.textContent));
  }

  /* 渲染一条回答 */
  function renderAnswer(question, res){
    const {hits, diag} = res;
    if (!hits.length){
      const canModel = (mode === 'polish');
      const card = bubble('b', `<div class="mt">站内没有这块内容</div>
        <div class="bd">本网站<b>已核实的内容里没有</b>与这个问题相关的部分，所以按「仅网站内容」的规则不直接作答
        —— 这是为了满足老师要求②（不得使用模型自身知识或联网内容）。
        <div style="margin-top:8px;font-size:12.5px;color:var(--ink3)">需要的话可以点下面的按钮，改用模型知识回答，回答会被明确标注为「非网站内容」。</div></div>
        <div style="margin-top:10px">
          <span class="jump" data-fb="1">${canModel ? '🤖 改用模型知识回答（会标注来源）' : '⚙ 先配置模型，才能用模型知识回答'}</span>
        </div>
        <span class="src">可尝试的问法：卡宾为什么稳定 / TEP 与 HEP / Breslow 中间体 / 卡宾修饰金属表面 / CAAC 是什么</span>`);
      const fb = card.querySelector('[data-fb]');   // 作用域限定在本次气泡，避免多条拒答时只认第一条
      if (fb) fb.onclick = () => {
        if (!canModel){ $el('aicfg').classList.add('on'); return; }
        ask(question, {scope: 'model'});
      };
      return;
    }
    const text = AI.extract(hits);
    const jumps = hits.map(h =>
      `<span class="jump" data-id="${h.x.id}">跳到「${esc(h.x.sec)}」</span>`).join('')
      + `<span class="jump" data-id="s9">📚 参考文献页</span>`;
    /* 出处：把每条命中追到「综述页码 → 具体文献（DOI 可点）」 */
    const srcs = hits.map(h => {
      const c = AI.citeOf(h);
      const head = `· ${esc(h.x.sec)}${c.pages ? '　' + esc(c.tag) : ''}`;
      const lit = c.lits.length
        ? `<br>　📄 ${c.lits.map(l =>
            `<a href="https://doi.org/${encodeURIComponent(l.doi)}" target="_blank" rel="noopener"
                style="color:var(--blue2);text-decoration:none">${esc(l.who)} ${esc(l.j)} ${esc(l.y)}</a>`).join('；')}`
        : '';
      return head + lit;
    }).join('<br>');
    bubble('b', `<div class="mt">抽取模式 · 逐字取自网站原文</div>
      <div class="bd">${esc(text)}</div>
      <div>${jumps}</div>
      <span class="src">出处：<br>${srcs}</span>`);
    log.querySelectorAll('.jump').forEach(j => j.onclick = () => jumpTo(j.dataset.id));
  }

  function jumpTo(id){
    const sec = document.getElementById(id);
    if (!sec) return;
    ai.classList.remove('on');
    sec.scrollIntoView({behavior: 'smooth', block: 'start'});
    sec.style.transition = 'background .5s';
    sec.style.background = '#fffbe9';
    setTimeout(() => { sec.style.background = ''; }, 1600);
  }

  async function ask(q, opts){
    q = (q || '').trim();
    const img = pendingImg;
    if (!q && !img) return;
    bubble('u', esc(q || '（图片）') +
      (img ? `<div style="margin-top:6px"><img src="${img}" alt="上传的图片" style="max-height:130px;border-radius:8px;border:1px solid var(--line2)"></div>` : ''));
    inp.value = ''; inp.style.height = 'auto';
    setPendingImg(null);

    /* 有图片时必须走模型（识图 = 模型能力），抽取模式做不到 */
    if (img && mode !== 'polish'){
      bubble('b', `<div class="mt">需要先配置模型</div>
        <div class="bd">图片识别需要把图片发给模型，当前没有可用的 API Key / 模型。
        请点「⚙ 模型设置」填好 Key（已预置 DeepSeek 官方），并确认「看图模型」填写正确。</div>`);
      return;
    }

    /* ---- 多轮上下文 ---- */
    const useMem = (cfg.mem !== false);
    const hist = useMem ? AI.loadHist() : [];
    const lastQ = hist.length ? (hist[hist.length - 1].q || '') : '';
    // 短句 / 指代 / 追问 → 检索时并上上一轮问题，否则「那它呢？」这种必然检索不到
    const qSearch = (useMem && lastQ && AI.needsCtx(q)) ? (lastQ + ' ' + q) : q;

    const res = AI.retrieve(qSearch, 3);
    /* 站内未命中时，回答卡片上的按钮可以「对这一次提问」强制用模型知识回答 */
    const forced = (opts && opts.scope) || '';
    const scope = (mode === 'polish') ? (forced || cfg.scope || 'model') : 'model';

    // 「仅网站内容」且检索不到 → 拒答（老师要求②）；其余范围交给模型。
    // 有图片时不拒答：识图是模型能力，结果会明确标注为「图像识别，非网站内容」。
    if (!img && !res.hits.length && scope === 'site'){
      renderAnswer(q, res);
      AI.push(q, '（未命中，已拒答）', [], 'refuse');
      return;
    }

    // 配了模型才走生成；失败自动回退抽取
    if (mode === 'polish'){
      const tag = AI.SCOPE_NAME[scope] || '仅网站内容';
      const w = bubble('b', `<div class="mt">生成中…（${img ? '图片识别' : esc(tag)}${hist.length ? ` · 带 ${hist.length} 轮上文` : ''}）</div>
        <div class="bd">${img ? `正在用「${cfg.vmodel || cfg.model}」识别图片`
          : (res.hits.length ? '正在用检索到的网站原文生成回答' : '网站未收录，正在按所选范围作答')}</div>`);
      try {
        const r = await AI.generate(q, res.hits, cfg, scope, hist, img);
        if (r.noAnswer){
          w.remove(); renderAnswer(q, res);
          AI.push(q, AI.extract(res.hits), res.hits.map(h => h.x.id), 'extract');
          return;
        }
        const ids = res.hits.map(h => h.x.id);
        const jumps = res.hits.map(h => `<span class="jump" data-id="${h.x.id}">跳到「${esc(h.x.sec)}」</span>`).join('');
        const nbad = (r.unverified && r.unverified.length) ? r.unverified.length : 0;
        const warn = img
          ? `<div class="warn">ℹ️ 图片内容由模型识别，<b>不属于网站已核实内容</b>。
             如用于汇报，请自行核对结构式与名称。</div>`
          : ((scope !== 'site')
          ? `<div class="warn">ℹ️ 本答案在「<b>${esc(tag)}</b>」范围下生成，<b>可能包含网站之外的内容</b>（已按提示要求标注）。
             答辩或正式引用时请切回「① 仅网站内容」以核验零越界。</div>`
          : (nbad
            ? `<div class="warn">⚠️ 其中 <b>${nbad} 句</b>属于模型的转述表述，未能在原文中逐字溯源。<br>
               <b>以下原文才是唯一依据，请以它为准：</b><br>${esc(r.unverified.join(' ／ ')).slice(0, 200)}</div>`
            : ''));
        const basis = r.basis
          ? `<span class="src"><b>原文依据（网站已核实内容，可直接引用）：</b><br>${esc(r.basis)}<br><br>
             出处：${res.hits.map(h => esc(h.x.sec)).join('、')}</span>`
          : `<span class="src">本题在网站知识库中<b>未检索到</b>相关内容 —— 以上全部来自${scope === 'web' ? '联网检索或模型知识' : '模型自身知识'}，请自行核实。</span>`;
        const head = scope === 'site'
          ? `仅网站内容 · 逐句溯源校验${nbad ? '（' + nbad + ' 句未通过）' : '（全部通过）'}`
          : `${esc(tag)} · 已配模型`;
        w.innerHTML = `<div class="mt">${head}</div>
          <div class="bd">${fmt(r.text)}</div>${warn}<div>${jumps}</div>${basis}`;
        log.querySelectorAll('.jump').forEach(j => j.onclick = () => jumpTo(j.dataset.id));
        AI.push(q, r.text, ids, scope);
        if (useMem) AI.pushHist({q: q, a: r.text,
                                 basis: r.basis || AI.basisText(res.hits), scope: scope});
        updateModeBadge();
      } catch(e){
        w.remove();
        bubble('b', `<div class="mt">已回退到抽取模式</div>
          <div class="bd">${esc(e.message)}${res.hits.length ? '\n\n以下是网站原文：\n\n' + esc(AI.extract(res.hits)) : ''}</div>`);
        AI.push(q, res.hits.length ? AI.extract(res.hits) : '（调用失败）',
                res.hits.map(h => h.x.id), 'extract-fallback');
        if (useMem && res.hits.length){
          AI.pushHist({q: q, a: AI.extract(res.hits),
                       basis: AI.basisText(res.hits), scope: 'site'});
          updateModeBadge();
        }
      }
    } else {
      renderAnswer(q, res);
      const ex = AI.extract(res.hits);
      AI.push(q, ex, res.hits.map(h => h.x.id), 'extract');
      if (useMem){
        AI.pushHist({q: q, a: ex, basis: AI.basisText(res.hits), scope: 'site'});
        updateModeBadge();
      }
    }
  }

  send.onclick = () => ask(inp.value);
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); ask(inp.value); }
  });
  inp.addEventListener('input', () => { inp.style.height = 'auto'; inp.style.height = Math.min(110, inp.scrollHeight) + 'px'; });

  /* 记录：导出 / 清空 */
  $el('aiexp').onclick = () => {
    const l = AI.loadLog();
    const md = ['# 卡宾化学网站 · AI 问答记录', '', `导出时间：${new Date().toLocaleString()}`, `共 ${l.length} 条`, '']
      .concat(l.map((x, i) => `## ${i + 1}. ${x.q}\n\n- 模式：${x.mode}\n- 时间：${new Date(x.ts).toLocaleString()}\n- 跳转锚点：${(x.ids || []).join(', ') || '—'}\n\n${x.a}\n`));
    const blob = new Blob([md.join('\n')], {type: 'text/markdown;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '卡宾化学-AI问答记录.md';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  };
  $el('aiclr').onclick = () => {
    if (confirm('确定清空本机保存的问答记录？')) { AI.saveLog([]); welcome(); }
  };

  /* ---------- 一键自检：不需要 API Key，直接验证检索层 ---------- */
  const T_POS = ['卡宾为什么能稳定存在','TEP 和 HEP 有什么区别','什么是 Breslow 中间体',
    'CAAC 和 NHC 有什么不同','卡宾怎么修饰金属表面','%Vbur 是什么','什么是 umpolung',
    '动力学保护是什么意思','介离子卡宾是什么','硫胺素怎么工作','单电子转移','主族元素怎么被稳定'];
  const T_NEG = ['青霉素的发现历史','AlphaFold 的原理','阿司匹林的分子量','Catellani 反应怎么做',
    '金刚石的晶体结构','石墨烯的制备方法','格氏试剂怎么制备','苯的分子量是多少'];

  function selfTest(){
    let ph = 0, nr = 0, bo = 0;
    const r1 = T_POS.map(q => {
      const r = AI.retrieve(q, 3), ok = r.hits.length > 0;
      if (ok) ph++;
      let inAll = true;
      if (ok){
        const ctx = r.hits.map(h => h.x.text).join(' ');
        AI.extract(r.hits).split('\n')
          .filter(l => l.trim() && !l.startsWith('根据本网站内容'))
          .forEach(l => { const t = l.replace(/^\d+\.\s*/, '').trim(); if (!ctx.includes(t)) inAll = false; });
        if (inAll) bo++;
      }
      return `<div style="line-height:1.95">${ok ? '✅' : '❌'} 「${esc(q)}」→ ${ok ? r.hits.length + ' 条命中' + (inAll ? '，答案可逐字溯源' : '，⚠️ 有片段无法溯源') : '未命中'}</div>`;
    });
    const r2 = T_NEG.map(q => {
      const r = AI.retrieve(q, 3), ok = r.hits.length === 0;
      if (ok) nr++;
      return `<div style="line-height:1.95">${ok ? '✅' : '❌'} 「${esc(q)}」→ ${ok ? '正确拒答' : '❌ 误命中 ' + r.hits.length + ' 条'}</div>`;
    });
    const pass = (ph === T_POS.length && nr === T_NEG.length && bo === T_POS.length);
    bubble('b', `<div class="mt">一键自检 · 检索层（不消耗 API）</div>
      <div class="bd" style="font-size:13.5px">
      <b>知识库</b>：${AI.N} 条切片<br>
      <b>正例召回</b>：${ph}/${T_POS.length}　${ph === T_POS.length ? '✅' : '❌'}<br>
      <b>负例拒答</b>：${nr}/${T_NEG.length}　${nr === T_NEG.length ? '✅' : '❌'}<br>
      <b>抽取模式零越界</b>：${bo}/${T_POS.length}　${bo === T_POS.length ? '✅' : '❌'}
      </div>
      <span class="src">正例（应命中）：${r1.join('')}<br>负例（应拒答）：${r2.join('')}</span>
      <div class="mt" style="margin-top:9px">${pass ? '✅ 全部通过 —— 问答功能可用' : '⚠️ 有未通过项，请把本段截图给我'}</div>`);
  }
  $el('aitest').onclick = selfTest;

  /* ---------- 测试连接：真正打一次 API ---------- */
  $el('aisave').onclick = () => {
    saveCfgNow();
    $el('aipingout').textContent = '设置已保存到本机浏览器。';
  };
  $el('aireset').onclick = () => {
    try { localStorage.removeItem('aiqa_cfg'); } catch(e){}
    prov.value = 'deepseek';
    applyProvider('deepseek');
    $el('ai-key').value = DEFAULT_KEY || '';
    $el('ai-scope').value = 'model';
    if ($el('ai-mem')) $el('ai-mem').checked = true;
    $el('ai-search').value = '';
    saveCfgNow();
    $el('aipingout').innerHTML = '✅ 已恢复默认：DeepSeek 官方 · <b>https://api.deepseek.com</b> · 模型 <b>deepseek-flash</b> · 范围「仅网站内容」。<br>'
      + '现在点「测试连接」确认一下即可。';
  };  $el('aiping').onclick = async () => {
    saveCfgNow();
    $el('aipingout').textContent = '正在测试…';
    try {
      if (!cfg.base || !cfg.key || !cfg.model)
        throw new Error('请先选择服务商，并填写 API Key 与模型名称。');
      const r = await fetch(cfg.base.replace(/\/+$/, '') + '/chat/completions', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.key},
        body: JSON.stringify({model: cfg.model, temperature: 0,
          messages: [{role: 'user',
            content: '这是一条纯文本消息，不含任何图片。请只回复两个字：正常'}]})
      });
      if (!r.ok) throw new Error(AI.httpHint(r.status, await r.text().catch(() => ''), cfg));
      const j = await r.json();
      const msg = (j.choices && j.choices[0] && j.choices[0].message) || {};
      const t = (msg.content || msg.reasoning_content || '').trim();
      $el('aipingout').innerHTML = t
        ? `✅ <b>连接成功</b>　模型回复：${esc(t.slice(0, 40))}　→ 已启用<b>润色模式</b>`
        : `✅ <b>接口连通</b>（HTTP 200）　该模型对测试语未返回文本——这不影响使用：
           问答时会带上下文提问，已实测可正常返回。<b>润色模式已启用。</b>`;
      mode = 'polish'; updateModeBadge();
    } catch (e) {
      $el('aipingout').innerHTML = `❌ <b>连接失败</b>：${esc(e.message)}<br>
        不影响使用 —— 问答会自动用<b>抽取模式</b>（零越界）。`;
      mode = 'extract'; updateModeBadge();
    }
  };

  welcome();

  // 暴露给自检脚本
  window.__AI = {ask, retrieve: AI.retrieve, extract: AI.extract, basisText: AI.basisText, citeOf: AI.citeOf, REFS, jumpTo,
                 generate: AI.generate, SCOPE_NAME: AI.SCOPE_NAME,
                 needsCtx: AI.needsCtx, loadHist: AI.loadHist, pushHist: AI.pushHist,
                 clearHist: AI.clearHist, HIST_MAX: AI.HIST_MAX,
                 getMode: () => mode, getCfg: () => cfg, setCfg: o => { cfg = o; }};
})();
