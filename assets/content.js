/* 卡宾化学 · 全站内容数据（自动抽取自单页版） */
const REVIEW = {
  acs: 'Bellotti, P.; Koy, M.; Hopkinson, M. N.; Glorius, F. Nat. Rev. Chem. 2021, 5, 711−725.',
  short: 'Nat. Rev. Chem. 2021, 5, 711−725',
  doi: '10.1038/s41570-021-00321-1'
};

const REFS = [
  ['Bellotti, P.; Koy, M.; Hopkinson, M. N.; Glorius, F.','Nat. Rev. Chem. 2021, 5, 711−725.','10.1038/s41570-021-00321-1','本网站唯一内容来源'],
  ['Bourissou, D.; Guerret, O.; Gabbaï, F. P.; Bertrand, G.','Chem. Rev. 2000, 100, 39−92.','10.1021/cr940472u','稳定卡宾的奠基性综述'],
  ['Arduengo, A. J., III; Harlow, R. L.; Kline, M.','J. Am. Chem. Soc. 1991, 113, 361−363.','10.1021/ja00001a054','第一例晶态稳定 NHC（原始文献）'],
  ['Igau, A.; Grutzmacher, H.; Baceiredo, A.; Bertrand, G.','J. Am. Chem. Soc. 1988, 110, 6463−6466.','10.1021/ja00227a028','杂原子稳定卡宾（原始文献）'],
  ['Hopkinson, M. N.; Richter, C.; Schedler, M.; Glorius, F.','Nature 2014, 510, 485−496.','10.1038/nature13384','NHC 总览综述'],
  ['Huynh, H. V.','Chem. Rev. 2018, 118, 9457−9492.','10.1021/acs.chemrev.8b00067','电子效应参数（TEP/HEP）权威总结'],
  ['Nelson, D. J.; Nolan, S. P.','Chem. Soc. Rev. 2013, 42, 6723.','10.1039/c3cs60146c','电子效应的量化框架'],
  ['Falivene, L. et al.','Organometallics 2016, 35, 2286−2293.','10.1021/acs.organomet.6b00371','%V_bur 计算工具 SambVca 2'],
  ['Melaimi, M.; Jazzar, R.; Soleilhavoup, M.; Bertrand, G.','Angew. Chem. Int. Ed. 2017, 56, 10046−10068.','10.1002/anie.201702148','CAAC 领域综述'],
  ['Vivancos, Á.; Segarra, C.; Albrecht, M.','Chem. Rev. 2018, 118, 9493−9586.','10.1021/acs.chemrev.8b00148','介离子/缺杂原子稳定 NHC 综述'],
  ['Flanigan, D. M.; Romanov-Michailidis, F.; White, N. A.; Rovis, T.','Chem. Rev. 2015, 115, 9307−9387.','10.1021/acs.chemrev.5b00060','NHC 有机催化权威综述'],
  ['Díez-González, S.; Marion, N.; Nolan, S. P.','Chem. Rev. 2009, 109, 3612−3676.','10.1021/cr900074m','NHC 作为配体的经典综述'],
  ['Koy, M.; Bellotti, P.; Das, M.; Glorius, F.','Nat. Catal. 2021, 4, 352−363.','10.1038/s41929-021-00607-z','NHC 修饰金属表面催化'],
  ['Smith, C. A. et al.','Chem. Rev. 2019, 119, 4986−5056.','10.1021/acs.chemrev.8b00514','NHC 在材料化学中的综述']
];

const TIMELINE = [
 ['1988','邻位杂原子能大幅提高卡宾稳定性','Bertrand 等发现：碳中心邻位的杂原子（磷、硅）显著提升卡宾物种的稳定性。这是"卡宾可以被关起来"的第一个关键认识。','p712',''],
 ['1991','分离出第一例晶态稳定 NHC','Arduengo 等把卡宾碳放入带大位阻取代基的氮杂环，得到<b>固态可稳定存在</b>的 NHC，并用 X 射线单晶衍射确证结构。卡宾化学由此正式起步。','p712','key'],
 ['2005','CAAC 诞生','Bertrand 组发展环状(烷基)(氨基)卡宾（CAAC）：碳中心更富电子，同时靠邻位季碳的大位阻获得足够稳定性。','p714',''],
 ['2007','H₂ 与 NH₃ 的裂解','AAAC 像过渡金属一样对 H–H、N–H 键发生氧化加成，"卡宾模仿金属"由此成为一条独立研究路线。','p718',''],
 ['2015','CAArC：把亲电性再推高','把芳基并到吡咯烷体系上压缩单-三线态能隙，得到环状(氨基)(芳基)卡宾；环大小也开始成为可调变量。','p714',''],
 ['2016','丰产金属时代开启','Chirik 的 Fe–NHC 钳形配合物催化 sp² C–H 的氘化/氚化；Hoveyda 的 Cu–NHC 实现远程对映选择性 1,6-加成。','p716',''],
 ['2019','CAAC–Cu(I) 让 OLED 量子效率 &gt;99%','给体-受体取代基对的共平面构型既促进电荷转移，又避免非辐射衰减，使廉价 3d 金属取得与贵金属相当的性能。','p716','key'],
 ['2020–2021','单电子与光化学新前沿','Breslow 中间体的开壳层化学、ketyl 自由基阴离子等价物、双自由基光化学——卡宾催化从"两电子"走向"单电子"。','p722','']
];

const PARAMS = [
 ['TEP','Tolman Electronic Parameter（托尔曼电子参数）','整体给体−受体性质',
  '在 <code>(NHC)Ni(CO)₃</code>、<code>cis-(NHC)IrCl(CO)₂</code> 或 <code>cis-(NHC)RhCl(CO)₂</code>（Crabtree 改进版）中测 CO 的 A₁ 伸缩频率。',
  'σ→d 给电子增强、d→π* 反馈减弱，会使 π*<sub>CO</sub> 上的反馈增加，导致 CO 伸缩频率<b>下降</b>。测的是"整体"给体-受体性质。'],
 ['HEP','Huynh Electronic Parameter（黄氏电子参数）','单独评估 σ-给电子',
  '测 <code>trans-[PdBr₂(iPr₂-bimy)(L)]</code> 配合物中配体碳的 ¹³C NMR 化学位移。',
  'Pd(II) 亲电性很强、反馈可忽略，因此它<b>只反映 σ-给电子能力</b>。这正是它与 TEP 的关键分工。'],
 ['NMR','³¹P / ⁷⁷Se NMR 探针','π-反馈能力',
  '分别测 NHC–<b>膦宾</b>加合物的 ³¹P NMR 与 NHC–<b>硒</b>加合物的 ⁷⁷Se NMR（Bertrand 与 Ganter 各自提出）。',
  '反馈越强 → 探针原子电子密度越低 → 共振<b>向低场移动</b>。这是把 π-反馈"单独拎出来"的办法。'],
 ['Vbur','%V<sub>bur</sub>（埋藏体积）','空间位阻',
  '把金属固定在定半径球的中心；埋藏体积 = 配体占据体积 ÷ 球总体积。',
  '与配体的空间需求相关。三点注意：① 需靠 XRD 或理论计算；② <b>忽略体系动力学</b>；③ <b>不同金属配合物之间不可直接比较</b>。'],
 ['SambVca','SambVca 2 拓扑立体图','空间位阻（更精细）',
  'Cavallo 组发展的拓扑立体图，用来描述配合物的催化口袋。',
  '能刻画 NHC 大位阻固有的<b>各向异性</b>——这是锥角做不到的。也正因这种伞形配位，NHC <b>无法定义 Tolman 锥角</b>。']
];

/* ---------- 图片出处一览（必须先于章节 body 的模板求值） ----------
   收录口径：**图题级**（整图 + 子图都列），共 22 条，对应 figures/ 里 26 个文件
   （Fig. 2b 的左右两个局部、Box 1 的两行局部，归在各自图题下，不单列）*/
const FIGLIST = [
 ['Fig. 1','NHC 合成与应用时间线（整图）','712','§1 发现历史'],
 ['Fig. 2','近年关键进展 / 结构特征 / 家族分类（整图 = 2a + 2b + 2c）','713','§1 §2 §4'],
 ['Fig. 2a','近七年（约 2014–2021）关键进展与未来展望','713','§1'],
 ['Fig. 2b','四个核心结构特征与电子效应示意（含左右两个局部）','713','§1 §2 §4'],
 ['Fig. 2c','五类卡宾家族谱系','713','§4 §6'],
 ['Box 1','表征参数：TEP / HEP / NMR 探针 / %V_bur / SambVca 2（整框，含两行局部）','714','§2 §5'],
 ['Fig. 3','过渡金属催化应用（整图 = 3a + 3b + 3c）','715','§3 §8'],
 ['Fig. 3a','从贵金属到丰产金属的均相催化体系','715','§3 §8'],
 ['Fig. 3b','NHC–金属配合物实现的新转化','716','§3 §8'],
 ['Fig. 3c','CAAC–Cu(I) 用于 OLED','716','§3 §8'],
 ['Fig. 4','表面应用（整图 = 4a + 4b）','717','§3 §8'],
 ['Fig. 4a','表面修饰的研究框架','717','§3 §8'],
 ['Fig. 4b','表面 / 纳米颗粒 / 纳米簇真实表征图','717','§8'],
 ['Fig. 5','主族化学（整图 = 5a + 5b + 5c）','718','§1 §6'],
 ['Fig. 5a','稳定高活性主族物种','718','§1 §6'],
 ['Fig. 5b','模拟过渡金属行为与惰性键活化','718','§6'],
 ['Fig. 5c','NHC–主族加合物作为配体','718','§6'],
 ['Box 2','自然界的卡宾：硫胺素脱羧机理','720','§7'],
 ['Fig. 6','有机催化（整图 = 6a + 6b + 6c）','721','§3 §7'],
 ['Fig. 6a','NHC umpolung 有机催化策略','721','§3 §7'],
 ['Fig. 6b','双重催化（NHC + 过渡金属）','721','§7'],
 ['Fig. 6c','从两电子过程到单电子过程','721','§7']
];

/* ---------- 本地文献库（37 篇 PDF，随部署包一起分发） ----------
   部署包里这些 PDF 放在 `文献/` 子目录，点「打开 PDF」直接本地打开，
   不依赖联网、也不依赖 DOI 解析。 */
const LITFILES = [
 ['01','Arduengo','1991','JACS','第一例晶态NHC','01-Arduengo-1991-JACS-第一例晶态NHC.pdf'],
 ['01','Hu','2022','Chem','单金属取代卡宾','01-Hu-2022-Chem-单金属取代卡宾.pdf'],
 ['01','Raubenheimer','2014','Dalton','Fischer与Schrock卡宾展望','01-Raubenheimer-2014-Dalton-Fischer与Schrock卡宾展望.pdf'],
 ['01','Skell','1956','JACS','卡宾CH2结构(历史)','01-Skell-1956-JACS-卡宾CH2结构(历史).pdf'],
 ['01','deFremont','2009','CoordChemRev','卡宾合成性质与有机金属化学(综述)','01-deFremont-2009-CoordChemRev-卡宾合成性质与有机金属化学(综述).pdf'],
 ['02','Back','2013','Angew','31P探针','02-Back-2013-Angew-31P探针.pdf'],
 ['02','Falivene','2016','Organometallics','SambVca2','02-Falivene-2016-Organometallics-SambVca2.pdf'],
 ['02','GomezSuarez','2017','ChemCommun','空间效应','02-GomezSuarez-2017-ChemCommun-空间效应.pdf'],
 ['02','Huynh','2018','ChemRev','电子效应','02-Huynh-2018-ChemRev-电子效应.pdf'],
 ['02','Nelson','2013','ChemSocRev','电子效应','02-Nelson-2013-ChemSocRev-电子效应.pdf'],
 ['03','Frey','2007','Science','AAAC裂解H2NH3','03-Frey-2007-Science-AAAC裂解H2NH3.pdf'],
 ['03','Melaimi','2017','Angew','CAAC综述','03-Melaimi-2017-Angew-CAAC综述.pdf'],
 ['03','Roy','2016','AccChemRes','CAAC低价金属','03-Roy-2016-AccChemRes-CAAC低价金属.pdf'],
 ['03','Tolentino','2019','JACS','碳上还原消除','03-Tolentino-2019-JACS-碳上还原消除.pdf'],
 ['04','AldecoPerez','2009','Science','晶态aNHC','04-AldecoPerez-2009-Science-晶态aNHC.pdf'],
 ['04','GuisadoBarrios','2010','Angew','第一例晶态MIC(补充)','04-GuisadoBarrios-2010-Angew-第一例晶态MIC(补充).pdf'],
 ['04','Maity','2022','JACSAu','MIC化学','04-Maity-2022-JACSAu-MIC化学.pdf'],
 ['04','Mathew','2008','JACS','第一例MIC配合物','04-Mathew-2008-JACS-第一例MIC配合物.pdf'],
 ['04','Sau','2020','ChemSocRev','aNHC综述','04-Sau-2020-ChemSocRev-aNHC综述.pdf'],
 ['05','Liu','2019','Chem','MIC催化HD交换','05-Liu-2019-Chem-MIC催化HD交换.pdf'],
 ['05','Liu','2021','ChemCatal','MIC-Breslow','05-Liu-2021-ChemCatal-MIC-Breslow.pdf'],
 ['05','Raynaud','2008','Angew','NHC催化聚合','05-Raynaud-2008-Angew-NHC催化聚合.pdf'],
 ['05','Vermersch','2021','Angew','卡宾超碱','05-Vermersch-2021-Angew-卡宾超碱.pdf'],
 ['05','Zhang','2012','Angew','NHC催化聚合','05-Zhang-2012-Angew-NHC催化聚合.pdf'],
 ['06','JanssenMuller','2017','ChemSocRev','手性NHC','06-JanssenMuller-2017-ChemSocRev-手性NHC.pdf'],
 ['06','Ruan','2023','Science','动态动力学拆分','06-Ruan-2023-Science-动态动力学拆分.pdf'],
 ['06','Vougioukalakis','2010','ChemRev','Grubbs催化剂','06-Vougioukalakis-2010-ChemRev-Grubbs催化剂.pdf'],
 ['07','Chabera','2017','Nature','FeIII-100ps','07-Chabera-2017-Nature-FeIII-100ps.pdf'],
 ['07','Hamze','2019','Science','CuI-OLED','07-Hamze-2019-Science-CuI-OLED.pdf'],
 ['07','Kjaer','2019','Science','FeIII-ns','07-Kjaer-2019-Science-FeIII-ns.pdf'],
 ['08','Kaur','2022','ChemCommun','NHC金表面','08-Kaur-2022-ChemCommun-NHC金表面.pdf'],
 ['08','Koy','2021','NatCatal','金属表面催化','08-Koy-2021-NatCatal-金属表面催化.pdf'],
 ['08','Rendon','2009','CoordChemRev','二氧化硅负载金属卡宾','08-Rendon-2009-CoordChemRev-二氧化硅负载金属卡宾.pdf'],
 ['09','Pang','2022','ChemRxiv','铋宾预印本','09-Pang-2022-ChemRxiv-铋宾预印本.pdf'],
 ['09','Queen','2020','JACS','单配位铝宾','09-Queen-2020-JACS-单配位铝宾.pdf'],
 ['09','Soleilhavoup','2020','Chem','主族类似物展望','09-Soleilhavoup-2020-Chem-主族类似物展望.pdf'],
 ['09','Zhang','2012','ChinSciBull','氮宾CH胺化','09-Zhang-2012-ChinSciBull-氮宾CH胺化.pdf']
];
const LIT_GROUPS = {
 '01':'发现与稳定性','02':'电子 / 空间效应定量','03':'CAAC 与新型卡宾',
 '04':'介离子与异常卡宾','05':'催化与反应','06':'手性 / 不对称',
 '07':'丰产金属与发光','08':'表面与负载','09':'主族类似物'
};
const pdfHref = f => `文献/${encodeURIComponent(f)}`;
/* 把参考文献里的一篇，按「作者姓 + 年份」对到本地 PDF；对不上就返回空 */
function pdfForRef(r){
  const year = (String(r[1]).match(/\b(19|20)\d{2}\b/) || [''])[0];
  const sur = String(r[0]).split(/[;,]/)[0].trim().split(/\s+/)[0];
  const hit = LITFILES.find(f => f[2] === year && f[1].toLowerCase() === sur.toLowerCase());
  return hit ? hit[5] : '';
}
function litlib(){
  const g = {};
  LITFILES.forEach(f => { (g[f[0]] = g[f[0]] || []).push(f); });
  return Object.keys(g).sort().map(k => `
   <h4 style="margin-top:20px">${k} · ${LIT_GROUPS[k] || ''}　<span style="font-weight:400;font-size:12.5px;color:var(--ink3)">${g[k].length} 篇</span></h4>
   <table>
    <thead><tr><th style="width:56px">编号</th><th style="width:158px">作者 / 年份</th><th style="width:118px">期刊</th><th>要点</th><th style="width:104px">原文</th></tr></thead>
    <tbody>${g[k].map(f => `<tr><td><b>${f[0]}</b></td><td>${f[1]}　${f[2]}</td><td>${f[3]}</td><td>${f[4]}</td>
      <td><a class="pdflink" href="${pdfHref(f[5])}" target="_blank" rel="noopener">打开 PDF ↗</a></td></tr>`).join('')}</tbody>
   </table>`).join('');
}

/* ---------- 章节内容 ---------- */
const S = [];
/* 页码归一化：数据里页码写成 'p712' / 'pp712' / '712' 都有，统一成 '712'，
   避免出现 "综述 pp716" 这种重复前缀。 */
const pgNum = p => String(p == null ? '' : p).replace(/^\s*pp?\.?\s*/i, '').trim();
/* 页面上的引用标记：用期刊式短引用，而不是"综述 p数字"这种内部记号。
   点开仍显示完整 ACS 引用 + DOI（data-acs / data-doi）。 */
const citeTag = p => { const n = pgNum(p); return 'Nat. Rev. Chem. 2021' + (n ? ', ' + n : ''); };
const cite = (p) => {
  const tag = citeTag(p);
  return `<span class="cite" data-ref="${tag}" data-acs="${REVIEW.acs}" data-doi="${REVIEW.doi}">${tag}</span>`;
};

S.push({
 id:'s1', nav:'发现历史', num:'01', kick:'老师要求 · 主线一',
 title:'卡宾的发现历史',
 lead:'卡宾曾被认为是"不可能被分离的物种"。这一段回答：它是<b>什么</b>，为什么<b>活不下来</b>，以及<b>1988 与 1991 两步</b>如何改变了这一切。',
 body:`
 <h3>1.1 卡宾是什么</h3>
 <p>N-杂环卡宾（NHC）是一类在<b>氮杂环</b>内、拥有<b>二价碳</b>且价层只有<b>六个电子</b>的有机物种 —— 也就是说，它们就是卡宾。${cite(711)}</p>
 <p>正因为价层缺两个电子，卡宾天生"缺电子"：大多数卡宾体系如果没有额外的稳定化因素，只能作为有机反应（环丙烷化、C–H 插入等）中的<b>瞬态中间体</b>存在。而 NHC 是<b>可以分离、可以保存</b>的稳定化合物。${cite(711)}</p>
 ${fig('Fig2b_right_p3.png','电子结构示意：NHC 的 σ-吸电子与 π-给电子','Fig. 2b（局部）','p713')}
 <div class="card">
   <h4 style="margin-top:0">本章一句话</h4>
   <p style="margin:0">卡宾的核心矛盾是<b>价层缺两个电子 → 极度活泼</b>；而 NHC 用"环 + 杂原子 + 大位阻"把它压住了。</p>
 </div>

 <h3>1.2 为什么大多数卡宾活不下来</h3>
 <p>缺电子的碳中心极易发生<b>二聚</b>或其他分解途径。所以在卡宾化学的早期，真正的问题不是"能不能做出来"，而是"<b>怎么让它别分解</b>"。${cite(712)}</p>
 <p>这个问题有两层：<b>动力学</b>（别让它撞上另一个分子）与<b>热力学</b>（让这个物种本身足够稳定）。后面第 2 节的三招机理，正是分别回应这两层。</p>

 <h3>1.3 1988 · 邻位杂原子能稳定卡宾</h3>
 <p>Bertrand 等首先认识到：碳中心<b>邻位的杂原子</b>（例如磷、硅）能极大提高卡宾物种的稳定性。${cite(712)}</p>
 <p>这是"卡宾可以被关起来"的<b>第一个证据</b>，也定下了此后三十年的思路 —— 今天的 CAAC 正是这条思路的直系后代。${cite(714)}</p>
 ${fig('Fig5a_p8.png','NHC 稳定高活性主族物种——"把活泼物种关起来"的思路延续至今','Fig. 5a','p718')}

 <h3>1.4 1991 · 第一例晶态稳定 NHC ★</h3>
 <p>Arduengo 等把卡宾碳放进一个<b>带大位阻取代基的氮杂环</b>中，发现氮杂环上的大取代基赋予了它惊人的稳定性，从而实现了 NHC 在<b>固态下的分离</b>，并用 X 射线单晶衍射确证结构。${cite(712)}</p>
 <div class="card white">
   <h4 style="margin-top:0">为什么这是里程碑</h4>
   <p style="margin:0">在 1991 年之前，卡宾只以"瞬态中间体"的身份存在；1991 年之后，卡宾成了<b>可以装进试剂瓶、称量、表征的化合物</b>。整个卡宾化学（以及后来的 NHC 配体化学）都以此为起点。</p>
 </div>

 <h3>1.5 发展时间线 <span style="font-size:13.5px;color:var(--ink3);font-weight:400">（点击任一节点展开）</span></h3>
 ${tl()}
 ${fig('Fig1_p2.png','NHC 合成与应用时间线：1988 → 2021 的关键节点','Fig. 1','p712')}
 ${fig('Fig2a_p3.png','近七年（约 2014–2021）的关键进展与未来展望：每个方框是这段时间里出现的一个新方向','Fig. 2a','p713')}
 `
});

S.push({
 id:'s2', nav:'机理确定', num:'02', kick:'老师要求 · 主线二',
 title:'稳定化机理的确定',
 lead:'发现了"它能存在"，接下来只问一件事：<b>凭什么稳定</b>？这一节给出三招机理，以及把"稳定"变成"可设计"的定量语言。',
 body:`
 <h3>2.1 三招机理总览</h3>
 <p>NHC 的稳定性由三条相互配合的机制共同提供：<b>动力学保护</b>（挡住反应中心）、<b>热力学稳定</b>（让环系本身更稳定）、<b>电子效应</b>（让卡宾碳处于有利的电子构型）。${cite(712)}</p>
 ${fig('Fig2_p3.png','Fig. 2 全图（本节的骨架）：a 近年关键进展与展望｜b 四个核心结构特征｜c 卡宾家族示例','Fig. 2','p713')}

 <h3>2.2 机理① 动力学保护：把碳中心"挡住"</h3>
 <p>邻位取代基的大位阻（例如 Arduengo 最初报道的 NHC 中的<b>金刚烷基</b>）为活泼的卡宾碳提供空间屏蔽，<b>阻止二聚</b>与其他分解途径。${cite(712)}</p>
 <p>同时，取代基本身的身份还会<b>调节环系的电子性质</b>——所以邻位取代基是"一物两用"的设计变量。${cite(712)}</p>
 ${fig('Fig2b_left_p3.png','决定 NHC 性质的四个结构位点：骨架 / 环大小 / 取代基 / 杂原子','Fig. 2b（局部）','p713')}

 <h3>2.3 机理② 热力学稳定：让环系"变香"</h3>
 <p>骨架的<b>不饱和</b>能赋予杂环<b>芳香性</b>，从而提升热力学稳定性。这个效应有多大？综述给了一个直接的数字：</p>
 <div class="card white" style="text-align:center">
   <div style="font-size:15px;color:var(--ink2)">咪唑-2-亚基 比 相应的咪唑啉-2-亚基 稳定约</div>
   <div style="font-size:38px;font-weight:800;color:var(--blue);line-height:1.5">25 <span style="font-size:20px">kcal mol⁻¹</span></div>
   <div style="font-size:13px;color:var(--ink3)">${cite(712)}</div>
 </div>

 <h3>2.4 机理③ 电子效应：邻位氮同时"抽"和"给"</h3>
 <p>邻位氮原子扮演了两个方向相反、却互相配合的角色：</p>
 <div class="grid g2">
   <div class="mini"><div class="t">σ-吸电子（降低 HOMO）</div><div class="d">氮的高电负性从卡宾碳的<b>非键孤对电子</b>中抽走电子密度（即 HOMO 上的 σ-吸电子）。</div></div>
   <div class="mini"><div class="t">π-给电子（抬高 LUMO）</div><div class="d">氮的孤对电子与卡宾碳的<b>空 p 轨道</b>重叠（即 LUMO 上的 π-给电子）。</div></div>
 </div>
 <p>两者共同的结果是：NHC 偏好<b>弯曲单线态</b>基态，并且卡宾碳的<b>亲核性非常高</b>——这正是它区别于大多数其他卡宾、并倾向与金属中心结合的原因。${cite(712)}</p>

 <h3>2.5 四个可"拧"的结构旋钮</h3>
 <p>把三招机理落到结构上，就是四个可以独立调节的变量：<span class="tag">杂原子的有无与位置</span><span class="tag">邻位取代基</span><span class="tag">骨架是否不饱和</span><span class="tag">环大小</span>${cite(712)}</p>
 ${fig('Fig2b_p3.png','四个核心结构特征，以及 σ-吸电子 / π-给电子 / 空间屏蔽的示意','Fig. 2b','p713')}
 <div class="card">
   <h4 style="margin-top:0">一个重要例外</h4>
   <p style="margin:0">上述规律并非绝对：缺少邻位杂原子的<b>远程卡宾</b>，以及核心体系中没有两个杂原子的 <b>CAAC</b>，同样能生成可分离的物种——说明"邻位杂原子"并不是稳定卡宾的必要条件。${cite(712,'')}</p>
 </div>

 <h3>2.6 把"稳定"变成"可设计"：五套定量参数 <span style="font-size:13.5px;color:var(--ink3);font-weight:400">（点击切换）</span></h3>
 <p>随着 NHC 配体库不断扩张，必须对<b>电子效应</b>与<b>空间效应</b>做定量评价，否则"这个配体更给电子"就只是感觉。综述用整个 Box 1 梳理了这套体系。${cite(714)}</p>
 <div class="tabs" id="ptabs"></div>
 <div id="ppanes"></div>
 ${fig('Box1_p4.png','综述 Box 1：表征卡宾的五套参数（含 Key issues）','Box 1','p714')}
 `
});

S.push({
 id:'s3', nav:'应用小结', num:'03', kick:'老师要求 · 主线三',
 title:'合成应用小结',
 lead:'稳定的最终价值在于"能用"。这一节按<b>五个方向</b>给一份简明小结——每个方向只留最关键的一句话与一张原图。',
 body:`
 ${fig('Fig3_p5.png','Fig. 3 全图（本节的骨架）：a 从贵金属到丰产金属｜b 实现新合成转化的 NHC–金属配合物｜c 用于 OLED 的丰产金属–NHC 配合物','Fig. 3','p715')}
 <div class="grid g2">
   ${mini('① 烯烃复分解','Grubbs–Hoveyda 催化剂中引入 NHC 配体，显著提升 Ru 催化烯烃复分解的稳定性与效率。NHC 配位到 Mo 亚胺基烷叉体系上，还能克服其空气不稳定性，得到可耐受质子性底物的催化剂。','p715','Fig3a_p5.png')}
   ${mini('② 丰产金属催化','转向储量丰富、低毒的 3d 金属（Cu、Fe、Ni）是可持续催化的大趋势。Cu–NHC 可实现远程对映选择性 1,6-加成；Fe–NHC 钳形配合物可催化 sp² C–H 的氘化/氚化，并给出与 Crabtree 催化剂正交的区域选择性。','p716','Fig3b_p5.png')}
   ${mini('③ 有机催化：Breslow 中间体','NHC 把羰基碳由亲电翻转为形式亲核（umpolung），核心中间体是 Breslow 中间体；据此实现安息香缩合、Stetter 反应与环化反应，并以扁平中间体提供的两个非对映异位面实现不对称催化。','p719','Fig6a_p11.png')}
   ${mini('④ 功能材料：3d 金属发光','CAAC 配位的 Cu(I) 配合物凭给体-受体取代基对的共平面构型，同时实现有效电荷转移与避免非辐射衰减，量子效率突破 <b>&gt;99%</b>，成功用于 OLED。','p716','Fig3c_p5.png')}
   ${mini('⑤ 界面化学：修饰金属表面','NHC 能在平坦金属表面形成超稳定自组装单层；近年更从"稳定表面"走向"调控活性与选择性"——例如开启钯催化的 Buchwald–Hartwig 偶联、提高 CO₂ 还原的法拉第效率。','p717','Fig4a_p7.png')}
 </div>
 <div class="card">
   <h4 style="margin-top:0">一句话总结</h4>
   <p style="margin:0">稳定性不是终点，而是<b>入场券</b>：正因为 NHC 足够稳定又足够可调，它才能同时充当<b>配体</b>、<b>催化剂</b>和<b>界面功能层</b>。更详细的展开见下面五个分报告。</p>
 </div>
 `
});

S.push({
 id:'s4', nav:'① 简史与稳定性', num:'04', kick:'分报告 ①',
 title:'卡宾为什么"活不下来"又为什么能活下来',
 lead:'覆盖课程子主题 1：卡宾的历史、结构类型与稳定性机制。这是全组的开场报告，也为后面四份建立"共同语言"。',
 body:`
 <p>本报告与主线第 1、2 节内容互补，这里补充<b>结构类型</b>与<b>例外情形</b>两块。</p>
 <h3>结构类型：从"一个家族"到"一片森林"</h3>
 <p>综述在 Fig. 2c 中给出了一张"家族谱系图"。经典 Arduengo 型（咪唑/咪唑啉/苯并咪唑亚基）是最稳的一类；此后沿着<b>减少杂原子稳定化 → 提高反应性</b>的方向，陆续出现了介离子卡宾、远程卡宾、CAAC 与 DAC。${cite(713)}</p>
 ${fig('Fig2c_p3.png','五类卡宾家族谱系：Arduengo 型 / 介离子 / 远程 / CAAC / 酰胺基卡宾','Fig. 2c','p713')}
 <h3>四个核心结构特征（全组共同语言）</h3>
 ${fig('Fig2b_p3.png','Fig. 2b 完整条：四个结构位点画在同一个 NHC 上 —— 杂原子 / 邻位取代基 / 骨架 / 环大小','Fig. 2b','p713')}
 ${fig('Fig2b_left_p3.png','四个结构位点：骨架结构与环大小、取代基、杂原子、空间屏蔽','Fig. 2b（局部）','p713')}
 <table>
   <thead><tr><th style="width:56px">编号</th><th>结构特征</th><th>作用</th></tr></thead>
   <tbody>
     <tr><td><b>1</b></td><td>杂原子的有无与位置</td><td>氮（及其他杂原子）带来稳定性与独特的给体-受体能力</td></tr>
     <tr><td><b>2</b></td><td>邻位取代基</td><td>提供动力学保护，并调节环系电子性质</td></tr>
     <tr><td><b>3</b></td><td>骨架是否不饱和及其取代基</td><td>不饱和 → 芳香性 → 热力学稳定；骨架吸电子基 → 提高亲电性</td></tr>
     <tr><td><b>4</b></td><td>环大小</td><td>影响对弯曲单线态基态的偏好，对空间与电子性质影响都很深</td></tr>
   </tbody>
 </table>
 <h3>为什么"邻位杂原子"不是必需的</h3>
 <p>远程卡宾（卡宾碳不与氮相邻）与 CAAC（核心体系中没有两个杂原子）都能被分离，说明稳定化有多条路径。这也解释了为什么后来会出现那么多种"非经典"的卡宾骨架。${cite(712)}</p>
 `
});

S.push({
 id:'s5', nav:'② 定量语言', num:'05', kick:'分报告 ②',
 title:'给配体"量体温"：电子与空间效应的定量语言',
 lead:'覆盖课程子主题 2。这是全组最能体现"化学深度"的一份报告——它把前面讲的所有"新家族"和后面讲的"新功能"，都变成<b>可以被测量和预测</b>的东西。',
 body:`
 <h3>为什么需要这套"语言"</h3>
 <p>随着 NHC 配体库不断扩张，化学家必须对卡宾的电子效应与空间效应做定量评价 —— 否则"这个配体更给电子"就只是感觉，无法比较、无法设计。这套参数借鉴了膦化学的经验，但针对 NHC 的特点做了改造。${cite(714)}</p>
 ${fig('Box1_p4.png','Box 1 全图（本节的骨架）：电子参数（TEP / HEP / NMR 探针）与空间参数（%V_bur / 拓扑立体图），以及三条尚未解决的 Key issues','Box 1','p714')}
 <h3>三组图示：参数各自怎么测</h3>
 ${fig('Box1_row1_p4.png','电子效应参数的三组测量对象：TEP / HEP / ³¹P·⁷⁷Se NMR 探针','Box 1（局部）','p714')}
 ${fig('Box1_row2_p4.png','空间效应参数与 Key issues：埋藏体积、SambVca 2 立体图、三条待解决问题','Box 1（局部）','p714')}
 <h3>三个必须记住的要点</h3>
 <div class="grid g3">
   <div class="mini"><div class="t">① 整体 vs 局部</div><div class="d"><b>TEP</b> 反映整体给体-受体性质；<b>HEP</b> 因用了亲电的 Pd(II)（反馈可忽略），只反映 <b>σ-给电子</b>。要拆开看 σ 与 π，就得用 HEP 加 ³¹P / ⁷⁷Se 探针。</div></div>
   <div class="mini"><div class="t">② 为什么没有"卡宾锥角"</div><div class="d">NHC 的配位环境是<b>伞形</b>而非圆锥形，取代基朝邻位杂原子一侧偏，因此无法定义 Tolman 锥角。这是 NHC 与膦的一个本质差别。${cite(715)}</div></div>
   <div class="mini"><div class="t">③ 各向异性与可比性</div><div class="d">NHC 的大位阻是<b>各向异性</b>的，%V<sub>bur</sub> 只给一个数，所以要靠 <b>SambVca 2 拓扑立体图</b>补充；而且 %V<sub>bur</sub> 依赖 XRD/理论数据、忽略动力学，<b>不同金属配合物之间不可直接比较</b>。</div></div>
 </div>
 <h3>Box 1 自己列出的"Key issues"</h3>
 <p>综述在 Box 1 中明确列出三个尚未完全解决的问题，很适合作为报告的"展望"：</p>
 <ol style="margin-left:22px">
   <li>需要能够直接比较的、<b>分离的</b>评价标度；</li>
   <li>要处理 NHC 大位阻固有的<b>各向异性</b>；</li>
   <li>需要建立<b>统一标度</b>。${cite(714)}</li>
 </ol>
 <div class="card">
   <h4 style="margin-top:0">把参数连成一条逻辑链</h4>
   <p style="margin:0">结构特征（杂原子／邻位取代基／骨架／环大小）→ 电子效应（σ 给电子、π-反馈）与空间效应（埋藏体积、立体图）→ 反应性与催化性能。这就是<b>构效关系</b>；有了这把尺子，"设计一个新配体"才从试错变成有方向的搜索。</p>
 </div>
 `
});

S.push({
 id:'s6', nav:'③ 家族扩张', num:'06', kick:'分报告 ③',
 title:'卡宾家族扩张：从 NHC 到主族元素',
 lead:'覆盖课程子主题 3、4、9。主线是<b>减少杂原子稳定化 → 提高反应性</b>：牺牲一点稳定性，换来更强的给电子能力或亲电性。',
 body:`
 <h3>五类主要家族</h3>
 <div class="grid g2">
   ${fam('','Arduengo 型（1–3）','最经典、研究最透。饱和（咪唑啉）与苯并稠合变体可通过骨架调节电子性质；骨架不饱和带来的芳香性使其热力学稳定。')}
   ${fam('','介离子卡宾 MIC（4, 5）与远程卡宾（6）','MIC 不能用单一中性共价结构表示，同时带正负离域电荷（旧称 abnormal NHC）；远程卡宾的卡宾碳不与氮相邻，说明邻位杂原子并非必需。')}
   ${fam('c','环状(烷基)(氨基)卡宾 CAAC（7–10）','碳中心更富电子（更强亲核性），同时因邻位季碳大位阻而稳定；又因 π-给电子贡献降低而<b>亲电性也增强</b> → 单-三线态能隙压缩。变体包括 CAArC、BICAAC、6 元环 CAAC。')}
   ${fam('m','N,N′-二酰胺基卡宾 DAC（11–13）','骨架引入羰基等吸电子基，影响 π-酸性从而提高亲电性；活性接近瞬时亲电卡宾，可发生 [2+1] 环加成、生成异腈与 CO 加合物。')}
 </div>
 ${fig('Fig2c_p3.png','五类卡宾家族谱系与各自的结构特征','Fig. 2c','p713')}
 <h3>为什么"越来越活泼"反而有用</h3>
 <p>研究反应性越来越高的卡宾类物种，远不只是化学好奇心。它们无与伦比的给电子能力可以促成原本困难的转化 —— 值得注意的是，像<b>氨</b>（化学计量）和<b>一氧化碳</b>（催化量）这样惰性的分子都能被 NHC 活化。${cite(713)}</p>

 <h3>另一条扩张路径：主族元素</h3>
 <p>周期表中许多 p 区元素同样能形成与卡宾结构类似、具有两亲性的物种。NHC 在其中扮演"稳定剂"的角色：</p>
 ${fig('Fig5_p8.png','Fig. 5 全图（下文分三部分展开）：a 稳定高活性主族物种｜b 模仿过渡金属、活化惰性键｜c 加合物本身作配体','Fig. 5','p718')}
 ${fig('Fig5a_p8.png','NHC 稳定高活性主族物种：开壳层自由基与闭壳层"奇异"分子','Fig. 5a','p718')}
 <div class="grid g3">
   <div class="mini"><div class="t">开壳层物种</div><div class="d">硼中心自由基阴/阳离子对、三氮烯基自由基、锗自由基、碳自由基。已有用于电池、电化学开关与光化学还原剂的初步证据。${cite(718)}</div></div>
   <div class="mini"><div class="t">闭壳层"奇异"物种</div><div class="d">heteroallene、<b>分子态氧化硅</b>（结构长期存疑）、铝烯 Al=Al（可与烯烃/炔烃发生 [2+2] 环加成）、以及 s 区的<b>均配铍(0)</b>化合物（发现极短 C–Be 键）。${cite(718)}</div></div>
   <div class="mini"><div class="t">模仿金属、活化惰性键</div><div class="d">亲电 NHC 可活化多种 X–H 键且<b>可逆</b>；游离 CAAC 能活化 CO；CAAC–硼加合物能活化 <b>N₂</b>，并在室温下经多步还原-质子化把 N₂ 转化为 <b>NH₄Cl</b>。${cite(718)}</div></div>
 </div>
 ${fig('Fig5b_p8.png','NHC 模仿过渡金属的基元步骤，活化惰性键（含 N₂ 活化）','Fig. 5b','p718')}
 <h3>加合物本身也成了配体</h3>
 <p>NHC 稳定的主族元素已发展为<b>独立的一类配体</b>：本质上是把给电子能力从卡宾碳<b>形式转移</b>到主族元素上，使其极度亲核，给电子能力甚至可以超过 NHC 本身。${cite(719)}</p>
 ${fig('Fig5c_p8.png','NHC–主族加合物作为独立配体：NHO 与 NHI','Fig. 5c','p718')}
 <div class="grid g2">
   <div class="mini"><div class="t">NHO · 氮杂环烯烃</div><div class="d">最早由 Kuhn 于 <b>1993</b> 年分离（紧随 Arduengo 之后）。因双键强极化而呈端向结合，价层已满 → π-反馈几乎可忽略。可活化 CO 并催化羧化，也活化 Si–H、B–H；作有机催化剂可实现<b>无金属聚合</b>。${cite(719)}</div></div>
   <div class="mini"><div class="t">NHI · 氮杂环亚胺</div><div class="d">可经形式去质子化得到 iminato 配体，调节给电子能力与位阻，特别适合<b>后过渡金属</b>。Dielmann 等用 NHI 稳定了<b>磷双阳离子</b>——配体的高 p-给电子能力稳定了极强 Lewis 酸性的磷中心，从而实现 <b>C–F 键</b>断裂。${cite(719)}</div></div>
 </div>
 `
});

S.push({
 id:'s7', nav:'④ 当催化剂', num:'07', kick:'分报告 ④',
 title:'卡宾当催化剂：Breslow 中间体、双重催化与单电子化学',
 lead:'覆盖课程子主题 5。核心只有一件事：NHC 能把羰基碳从<b>亲电</b>翻转为<b>亲核</b>——这就是 umpolung。',
 body:`
 ${fig('Fig6_p11.png','Fig. 6 全图（本节的骨架）：a NHC umpolung 有机催化策略｜b NHC–过渡金属双重催化｜c 从两电子过程走向单电子过程','Fig. 6','p721')}
 <h3>起点：umpolung（极性反转）</h3>
 <p>umpolung 概念由 Wittig 提出、Seebach 与 Corey 加以发展，而它与 NHC 天生契合。这条思路可以追溯到 <b>1832 年的安息香缩合</b>：Ukai 首先认识到噻唑鎓盐能催化安息香反应，随后 <b>Breslow</b> 阐明了其机理。${cite(719)}</p>
 <h3>两个核心中间体</h3>
 <div class="grid g2">
   <div class="mini"><div class="t">Breslow 中间体（41）</div><div class="d">NHC 亲核进攻羰基后经质子转移生成的<b>烯胺醇（enaminol）</b>型中间体，使原本亲电的羰基碳具备亲核性。典型基元步骤：对亲电羰基的亲核进攻（安息香反应），或对 Michael 受体的共轭加成（Stetter 反应）。${cite(720)}</div></div>
   <div class="mini"><div class="t">扩展／homo-Breslow 中间体（42）</div><div class="d">可由 α,β-不饱和醛或脂肪族酯生成。它的亲核位点在<b>远端的 β-碳</b>而不是近端，因此给出<b>环化产物</b>——这是 NHC 催化能构建更复杂骨架的关键。${cite(720)}</div></div>
 </div>
 ${fig('Fig6a_p11.png','NHC umpolung 有机催化策略：Breslow 与扩展 Breslow 中间体','Fig. 6a','p721')}
 <div class="card">
   <h4 style="margin-top:0">为什么能不对称催化？</h4>
   <p style="margin:0">这两个中间体都是<b>扁平结构</b>。当 NHC 带手性取代基时，就形成<b>两个高度非对映异位的面</b>——这正是 NHC 在有机催化上的独特吸引力：有实现高附加值产物对映选择性合成的清晰潜力。${cite(720)}</p>
 </div>
 <h3>新兴概念① 双重催化</h3>
 <p>传统 NHC 有机催化存在内在局限：极性模式受限、对偶联伙伴的活化常常不足。把 umpolung 体系与另一种活化模式结合，可以同时扩大底物范围、弥补反应性缺陷。</p>
 <p><b>主要难点</b>是体系间的<b>相互兼容性</b>（NHC 的强 Lewis 碱性与金属亲和力常造成冲突）；但有意思的是，<b>Lewis 酸往往是被耐受的</b>——它既能活化亲电体，又能同时配位双方使中间体<b>预组织</b>，从而提高刚性、给出高对映选择性。${cite(720)}</p>
 ${fig('Fig6b_p11.png','双重催化：NHC 与过渡金属协同的成环与偶联路线','Fig. 6b','p721')}
 <h3>新兴概念② 超越两电子化学</h3>
 <ul style="margin-left:22px">
   <li><b>单电子氧化</b>早在 <b>2008 年</b>由 Studer 等报道，后续发展出对映选择性版本；${cite(722)}</li>
   <li><b>单电子还原</b>生成 <b>ketyl 自由基阴离子等价物</b>，它是溶液中的<b>持久物种</b>，因此可实现平时动力学上不利的<b>自由基-自由基偶联</b>；${cite(722)}</li>
   <li>纯光化学过程（涉及双自由基中间体）仍处萌芽期，但有望把羰基光化学拓展到通常不适用的<b>羧酸骨架</b>上。${cite(722)}</li>
 </ul>
 ${fig('Fig6c_p11.png','从两电子走向单电子：氧化/还原路径与自由基-自由基偶联','Fig. 6c','p721')}
 <h3>收尾：自然界的卡宾</h3>
 <p>NHC 乍看像是人造物种，但<b>自然界早已在重要生物通路中利用了它们的独特化学行为</b>：维生素 B₁（硫胺素）正是通过一个噻唑鎓型 NHC 完成丙酮酸的脱羧，最终生成乙酰辅酶 A —— 与化学家设计的机理高度一致。${cite(720)}</p>
 ${fig('Box2_p10.png','综述 Box 2：硫胺素（维生素 B₁）如何用 NHC 完成丙酮酸脱羧','Box 2','p720')}
 `
});

S.push({
 id:'s8', nav:'⑤ 当配体与功能', num:'08', kick:'分报告 ⑤ · 兼全组总结',
 title:'卡宾当配体与功能分子',
 lead:'覆盖课程子主题 6、7、8。从"分子内的催化剂"走向"界面上的功能层"——这是卡宾跨出有机金属化学的关键一步。',
 body:`
 <h3>为什么卡宾是优秀的配体</h3>
 <p>由于<b>强 σ-给电子</b>能力，NHC 是过渡金属中心最广泛使用的配体之一；而且它们的配合物稳定性在<b>游离卡宾被分离出来之前</b>就已经被认识。${cite(715)}</p>
 <div class="grid g3">
   <div class="mini"><div class="t">主干是 σ-给电子</div><div class="d">NHC 以强 σ-给电子为主、π-酸性很弱——这正是它与 <b>Schrock 卡宾、Fischer 卡宾</b>的根本区别。${cite(715)}</div></div>
   <div class="mini"><div class="t">但反馈不可忽略</div><div class="d">反馈到空 p 轨道<b>并非可忽略</b>，尤其在亲电性强的金属中心（如 Pd(II)）上。${cite(715)}</div></div>
   <div class="mini"><div class="t">比膦更强</div><div class="d">与膦相比，NHC 整体 σ-给电子更强 → 表现为<b>更低的 TEP 值</b>；活性配合物更稳定，常带来更高催化效率。${cite(715)}</div></div>
 </div>
 <h3>从贵金属到丰产金属</h3>
 ${fig('Fig3a_p5.png','均相催化体系：从成熟的 Ru/Mo 体系到丰产金属与耐空气催化剂','Fig. 3a','p715')}
 <p>4d/5d 贵金属（Pd、Ru、Ir）固然重要（2005 年烯烃复分解、2010 年交叉偶联两项诺奖），但<b>稀缺、价格波动、毒性受控</b>。转向 3d 金属是可持续催化的大趋势——但综述明确指出，<b>主要挑战仍未解决</b>：在底物范围、可构建的键以及温和反应条件上，3d 金属仍难以匹配其重同族元素。${cite(716)}</p>
 ${fig('Fig3b_p5.png','NHC–金属配合物实现的新转化：1,6-加成、氘化/氚化等','Fig. 3b','p716')}
 <h3>案例：CAAC–Cu(I) 让 OLED 量子效率突破 99%</h3>
 <p>具有发光活性的金属配合物大多依赖 Pt、Ir、Ru 等贵金属，而廉价 3d 金属要获得优异发光性质挑战很大。CAAC 配位的 Cu(I) 配合物取得了可与钯、铱相比拟的性能：</p>
 <ul style="margin-left:22px">
   <li>成功关键是给体-受体取代基对的<b>共平面构型</b>；</li>
   <li>该构型既实现<b>有效的电荷转移</b>，又通过调节配体<b>避免非辐射衰减</b>；</li>
   <li>最终得到量子效率<b>高于 99%</b> 的有机材料，并成功用于 OLED 发光。${cite(716)}</li>
 </ul>
 ${fig('Fig3c_p5.png','CAAC–Cu(I) 配合物的 HOMO/LUMO 与不同主体中的 OLED 发光曲线','Fig. 3c','p716')}
 <h3>把卡宾"铺"到金属表面</h3>
 <p>NHC 不仅影响了有机金属化学，也启发了<b>表面修饰</b>的新思路。在平坦金属表面上，NHC 能形成<b>超稳定自组装单层</b>；键合模式由 STM、XPS、红外与固体 NMR 联合推断——除经典的<b>垂直</b>结合外，还提出<b>平躺</b>与<b>倾斜</b>排布，也能与吸附原子成键形成二聚/三聚体。${cite(717)}</p>
 ${fig('Fig4_p7.png','Fig. 4 全图（下面分两部分展开）：a 用 NHC 修饰表面｜b 表面、纳米颗粒与纳米团簇上的 NHC','Fig. 4','p717')}
 ${fig('Fig4a_p7.png','NHC 表面修饰的研究框架：理解键合模式 → 应用 → 新的分析手段','Fig. 4a','p717')}
 <div class="grid g2">
   <div class="mini"><div class="t">从"稳定"走向"调活性与选择性"</div><div class="d">NHC 修饰可<b>开启</b>钯催化的 Buchwald–Hartwig 偶联；也能提高 CO₂ 还原的<b>法拉第效率与电流密度</b>。${cite(716)}</div></div>
   <div class="mini"><div class="t">性质可调，甚至可逆</div><div class="d">接触电阻、导电性、功函数、润湿性都可调，甚至允许<b>可逆切换</b>；微接触印刷可实现图案化；NHC 也可用于<b>硅等非金属表面</b>。${cite(717)}</div></div>
   <div class="mini"><div class="t">生物传感优于硫醇</div><div class="d">NHC 修饰的表面作生物传感器<b>优于硫醇修饰</b>——而硫醇是最经典、最成熟的表面修饰基团之一。${cite(717)}</div></div>
   <div class="mini"><div class="t">纳米结构</div><div class="d">除平坦表面外，NHC 也用于（负载型）纳米颗粒、纳米棒与纳米簇；通过表面原子抽取还能生成<b>原子级精确</b>的金纳米棒。${cite(717)}</div></div>
 </div>
 ${fig('Fig4b_p7.png','表面、纳米棒与纳米簇的真实表征图（STM / TEM / 单晶）','Fig. 4b','p717')}
 <h3>全组总结</h3>
 ${fig('Fig1_p2.png','回到时间线：从 1988 到 2021','Fig. 1','p712')}
 <div class="card white">
   <h4 style="margin-top:0">四个关键特征（综述结论）</h4>
   <div class="grid g2" style="margin:12px 0 0">
     <div class="mini"><div class="t">① 强给电子能力</div><div class="d">强 σ-给电子、弱 π-酸性 → 优秀配体与亲核催化剂。</div></div>
     <div class="mini"><div class="t">② 电子与空间性质可调</div><div class="d">四个结构旋钮 + 一套定量参数 → 可设计。</div></div>
     <div class="mini"><div class="t">③ 合成简便</div><div class="d">模块化路线意味着可以用标准化方法制备<b>配体库</b>。</div></div>
     <div class="mini"><div class="t">④ 对金属与非金属都有高亲和力</div><div class="d">既能配位金属中心，也能稳定主族物种——跨领域应用的根源。</div></div>
   </div>
   <p style="margin:14px 0 0;font-size:14.5px;color:var(--ink2)">四个展望方向：新 NHC 骨架、缓解<b>多相催化</b>中应用匮乏的现状、有机催化走向<b>双重催化</b>、以及稳定<b>尚未被探索的碳基中间体</b>。${cite(722)}</p>
 </div>
 <div class="card" style="text-align:center;background:var(--soft2);border-color:var(--blue2)">
   <p style="margin:0;font-size:19px;font-weight:700;color:var(--blue)">从"不可能存在的物种"，到"可设计的功能配体"。</p>
 </div>
 `
});

S.push({
 id:'s9', nav:'参考文献', num:'09', kick:'文献',
 title:'参考文献与图片出处',
 lead:'网站全部内容来自下面这篇综述；每张图片均为该综述原图（600 dpi 提取），点击可放大。',
 body:`
 <h3>资源下载</h3>
 <div class="grid g2">
   <div class="mini">
     <div class="t">完整版汇报 PPT</div>
     <div class="d">64 页 · 16:9 · 13.8 MB<br>
       Part 1 发现与发展 / Part 2 种类 / Part 3 稳定机理 / Part 4 研究进展<br>
       <a class="pdflink" href="课件/卡宾化学-完整版-64页.pptx" download>下载 PPTX ↓</a></div>
   </div>
   <div class="mini">
     <div class="t">综述原文</div>
     <div class="d">Bellotti, Koy, Hopkinson, Glorius. <i>Nat. Rev. Chem.</i> <b>2021</b>, <i>5</i>, 711−725.<br>
       15 页，含 6 张 Figure 与 2 个 Box<br>
       <a class="pdflink" href="课件/综述原文-NatRevChem2021.pdf" target="_blank" rel="noopener">打开 PDF ↗</a></div>
   </div>
 </div>
 <h3>唯一内容来源</h3>
 <div class="card white">
   <p style="margin:0 0 8px"><b>${REVIEW.acs}</b></p>
   <p style="margin:0;font-size:13.5px;color:var(--ink3)">
     DOI: <code>${REVIEW.doi}</code>　·　全文 15 页，含 6 张 Figure 与 2 个 Box　·　期刊页 = PDF 页 + 710
   </p>
 </div>
 <h3>延伸阅读（均已在 Crossref 核实）</h3>
 <table>
   <thead><tr><th style="width:34%">文献</th><th style="width:22%">出处</th><th>DOI / 说明</th><th style="width:96px">原文</th></tr></thead>
   <tbody>
     ${REFS.map(r=>{const pf=pdfForRef(r);return `<tr><td>${r[0]}</td><td>${r[1]}</td><td><code>${r[2]}</code><br><span style="font-size:12.5px;color:var(--ink3)">${r[3]}</span></td><td>${pf?`<a class="pdflink" href="${pdfHref(pf)}" target="_blank" rel="noopener">本地 PDF ↗</a>`:`<a class="pdflink ghost" href="https://doi.org/${r[2]}" target="_blank" rel="noopener">DOI ↗</a>`}</td></tr>`}).join('')}
   </tbody>
 </table>
 <h3>本地文献库（37 篇 PDF，随本站一起分发）</h3>
 <p>这是我们为这个课题<b>实际下载并归档的 37 篇原文</b>，按课程子主题分组。点「打开 PDF」直接阅读本地文件，
    不依赖联网；与上面 14 条「延伸阅读」互为补充 —— 其中 ${LITFILES.filter(f=>REFS.some(r=>pdfForRef(r)===f[5])).length} 篇被正文直接引用，其余作为背景文献。</p>
 ${litlib()}
 <h3>图片出处一览（22 类图题 · 对应 26 张原图文件）</h3>
 <p>全部图片由综述 PDF 以 <b>600 dpi</b> 提取、去除白边后使用；编号与原刊一致（<code>Fig. n</code> / <code>Box n</code>），子图按图内标签拆分。</p>
 <table>
   <thead><tr><th style="width:60px">编号</th><th>图题</th><th style="width:70px">期刊页</th><th style="width:130px">本站用途</th></tr></thead>
   <tbody>
     ${FIGLIST.map(f=>`<tr><td><b>${f[0]}</b></td><td>${f[1]}</td><td>p.${String(f[2]).replace(/^\s*pp?\.?\s*/i,'')}</td><td>${f[3]}</td></tr>`).join('')}
   </tbody>
 </table>
 `
});

/* =====================================================================
   渲染辅助
   ===================================================================== */
function fig(file, cap, num, page){
  return `<figure class="rv"><img src="figures/${file}" alt="${cap}" loading="lazy"
    data-cap="${num}　${cap}　|　出处：${citeTag(page)}">
    <figcaption><b>${num}</b>　${cap}　·　出处：${citeTag(page)}　<span style="color:var(--blue3)">（点击放大）</span></figcaption></figure>`;
}
function mini(t,d,page,img){
  return `<div class="mini rv">${img?`<img src="figures/${img}" alt="${t}" loading="lazy"
    style="width:100%;border:1px solid var(--line2);border-radius:8px;margin-bottom:10px;cursor:zoom-in"
    data-cap="${t}　|　出处：${citeTag(page)}">`:''}
    <div class="t">${t}</div><div class="d">${d}${cite(page)}</div></div>`;
}
function fam(c,t,d){ return `<div class="mini rv" style="border-left:4px solid var(--${c==='c'?'teal':c==='m'?'red':'blue2'})"><div class="t">${t}</div><div class="d">${d}</div></div>`; }
function tl(){
  return `<div class="tl">${TIMELINE.map(([y,h,d,p,k])=>`
    <div class="tli ${k} rv"><div class="yr">${y}</div>
      <div class="bd"><div class="h">${h}</div><div class="s">${d} ${cite(p)}</div>
      <div class="more">点击展开 ▾</div></div></div>`).join('')}</div>`;
}


/* =====================================================================
   多页结构：每个 html 文件渲染哪些 section
   ===================================================================== */
const PAGES = {
  'index':    ['s1', 's2', 's3'],
  'report-1': ['s4'],
  'report-2': ['s5'],
  'report-3': ['s6'],
  'report-4': ['s7'],
  'report-5': ['s8'],
  'refs':     ['s9'],
};
const NAVPAGES = [
  {p: 'index',    t: '首页 · 三主线'},
  {p: 'report-1', t: '① 简史与稳定性'},
  {p: 'report-2', t: '② 定量语言'},
  {p: 'report-3', t: '③ 家族扩张'},
  {p: 'report-4', t: '④ 当催化剂'},
  {p: 'report-5', t: '⑤ 当配体与功能'},
  {p: 'refs',     t: '参考文献'},
];
const PAGETITLE = {
  'index':    ['卡宾化学', '从"不可能存在的物种"到可设计的功能配体'],
  'report-1': ['分报告① · 简史与稳定性', '卡宾为什么"活不下来"又为什么能活下来'],
  'report-2': ['分报告② · 定量语言', '给配体"量体温"：电子与空间效应的定量方法'],
  'report-3': ['分报告③ · 家族扩张', '从 NHC 到 CAAC / MIC / DAC，再到主族元素'],
  'report-4': ['分报告④ · 当催化剂', 'Breslow 中间体、双重催化与单电子化学'],
  'report-5': ['分报告⑤ · 当配体与功能', '金属催化、Cu(I) 发光与金属表面'],
  'refs':     ['参考文献与图片出处', '全部内容与图片的出处一览'],
};
