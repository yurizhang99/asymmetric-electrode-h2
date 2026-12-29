/* ==========================================================================
   Distill-Style Interactive Scientific Companion — Asymmetric Electrolysis
   HiDPI Canvas rendering, contour isolines, scroll-spy TOC, exact SI TEA math
   ========================================================================== */

const I18N = {
  en: {
    nav_sim: 'Mechanism', nav_fig: 'Figures', nav_mv: 'Operating Window',
    nav_pilot: 'Pilot &amp; TEA', nav_si: 'Supplementary', nav_meth: 'Methods',
    kicker: 'Interactive Research Companion',
    hero_lead: 'Mechanistic insights and 100 h, 2 kW pilot-scale validation showing how macroscopic anode-to-cathode asymmetry (S<sub>a/c</sub> &approx; 2) and 3D stainless-steel mesh cathodes decouple anodic organic mineralization from cathodic OCl<sup>&minus;</sup> competition in real saline brines.',
    by_authors: 'Authors', by_scope: 'System &amp; Validation', by_nav: 'Quick Access',
    ql_sim: 'Interactive Model', ql_fig: 'Figures 1–6', ql_si: 'SI Figures &amp; Tables', ql_bib: 'BibTeX',
    k1_l: 'Pilot FE<sub>HER</sub>', k1_s: '10 &amp; 50 mA cm<sup>&minus;2</sup> across 100 h',
    k2_l: 'TOC Mineralization', k2_s: 'Conditioned real oilfield brine',
    k3_l: 'Net Electricity', k3_s: 'After H<sub>2</sub> credit (per kg TOC)',
    k4_l: 'Net Cost (RMB kg<sup>&minus;1</sup> TOC)', k4_s: 'Net profit under surplus RE (H<sub>2</sub> credit &gt; power)',
    toc_h: 'Contents', toc_abs: 'Abstract', toc_sim: '1. Asymmetric Mechanism', toc_fig: '2. Main Figures (1–6)',
    toc_mv: '3. Operating Window', toc_pilot: '4. 2 kW Pilot &amp; TEA', toc_si: '5. Supplementary (SI)', toc_meth: 'Methods &amp; Citation',
    abs_h: 'Abstract',
    sim_h: '1. Geometric Transport–Ohmic Balance',
    sim_p: 'Retaining Cl<sup>&minus;</sup> in the anolyte preserves low ohmic resistance and drives indirect organic mineralization, while tuning macroscopic electrode asymmetry (S<sub>a/c</sub>) and 3D mesh architecture governs cathodic OCl<sup>&minus;</sup> accessibility. Vary the parameters below—or drag directly across the trade-off curve—to explore the underlying physical balance (Figs. 4–5).',
    c_sac: 'Area ratio (S<sub>a/c</sub>)', c_j: 'Current density (j)', c_mesh: 'Cathode geometry', c_nacl: 'Salinity regime',
    m_fe: 'Simulated FE<sub>HER</sub>', m_rohm: 'Total resistance R<sub>ohm,total</sub>', m_rcath: 'Catholyte resistance R<sub>catholyte</sub>', m_efield: 'Peak electric field |E|',
    fig_h: '2. Main Manuscript Figures',
    fig_p: 'Inspect Figures 1–6 at full resolution. Toggle the 2.5&times; optical magnifier to read fine axis scales and spectra inline, click any figure for fullscreen zoom, or select individual panels below.',
    btn_full: 'Fullscreen', panel_lbl: 'Panel breakdown:',
    mv_h: '3. Operating Window &amp; Multivariate Decomposition',
    mv_p: 'Principal component analysis across 69 run-level records (23 conditions in triplicate) captures 93.49% of total variance, separating an efficiency–selectivity axis (PC1 = 73.29%) from throughput–kinetics (PC2 = 20.19%). Explore the 2D response surface and Ridge regression drivers below (Figs. 2–3).',
    surf_h: 'Interactive PC1 Response Surface (Cl<sup>&minus;</sup> &times; Phenol, Fig. 3c)',
    surf_p: 'Click or drag directly on the contour map to probe salinity and organic loading.',
    ridge_h: 'Standardized Ridge Regression Drivers (Fig. 3d)',
    ridge_p: '&alpha; = 2.69, in-sample R&sup2; = 0.9942. Click any predictor or interaction to inspect its role.',
    pair_h: 'Stable Electrode Pairs (120 min, Fig. 2c–d)',
    pair_p: 'Ti/Ti<sub>4</sub>O<sub>7</sub>|2205 SS sustains &gt;95% FE<sub>HER</sub> across five 12 h cycles (60 h).',
    shift_h: 'Salinity-Driven Oxidant Shift (Fig. 4)',
    pilot_h: '4. 8 L / 2 kW Pilot Validation &amp; Economic Sensitivity',
    pilot_p: 'Validated over 100 h of repeated-batch electrolysis on conditioned Qinghai oilfield produced water (80 &deg;C, S<sub>a/c</sub> = 2.0, 10-mesh SS) within an electrolysis-only accounting boundary (Fig. 6).',
    scen_j: 'Current density:', scen_p: 'Scenario preset:',
    bench_h: 'Interactive Literature Benchmark (Fig. 6f, Table S10)',
    bench_p: 'Hover any marker for citation, wastewater matrix, electricity demand, and cost.',
    tea_sens_h: 'Sensitivity Calculator (SI Equations)',
    tea_sens_p: 'Test electricity price, H<sub>2</sub> credit, and emission factor to find the net-negative-cost threshold.',
    si_h: '5. Selected Supplementary Information',
    si_p: 'Curated supporting figures (Figs. S1–S37) and sortable quantitative tables (Tables S7, S9, S10) from the Electronic Supplementary Information. Click any figure for fullscreen inspection.',
    si_tbl_title: 'Key Supplementary Data Tables',
    si_tbl_desc: 'Switch tabs to inspect Tables S7, S9, and S10 (click numeric headers in Table S10 to sort).',
    si_tables_h: 'Complete Index of Supplementary Tables (Tables S1–S10)',
    meth_h: 'Methods &amp; Citation'
  },
  zh: {
    nav_sim: '机理模拟', nav_fig: '论文主图', nav_mv: '操作窗口',
    nav_pilot: '中试与经济性', nav_si: '补充材料', nav_meth: '方法与引用',
    kicker: '论文交互式伴随导读',
    hero_lead: '结合三维多物理场机理研究与 100 h、2 kW 集装箱式中试验证，揭示宏观非对称电极几何 (S<sub>a/c</sub> &approx; 2) 与三维不锈钢网阴极如何在高盐有机废水中解耦阳极深度矿化与阴极 OCl<sup>&minus;</sup> 竞争副反应。',
    by_authors: '作者', by_scope: '体系与验证规模', by_nav: '快速跳转',
    ql_sim: '交互机理模型', ql_fig: '主图 1–6', ql_si: '补充图集与数据表', ql_bib: 'BibTeX 引用',
    k1_l: '中试平均 FE<sub>HER</sub>', k1_s: '10 / 50 mA cm<sup>&minus;2</sup>（连续 100 h）',
    k2_l: 'TOC 去除率', k2_s: '青海油田采出水实测',
    k3_l: '扣除产氢后净电耗', k3_s: '每 kg TOC 净耗电',
    k4_l: '净处理成本 (元/kg TOC)', k4_s: '绿电情景净盈利（产氢收益 &gt; 电费）',
    toc_h: '目录', toc_abs: '摘要', toc_sim: '1. 非对称传质机理', toc_fig: '2. 主文图集 (1–6)',
    toc_mv: '3. 操作窗口与统计', toc_pilot: '4. 2 kW 中试与经济性', toc_si: '5. 补充材料 (SI)', toc_meth: '方法与引用',
    abs_h: '摘要 (Abstract)',
    sim_h: '1. 几何调控的传质—欧姆平衡',
    sim_p: '在阳极室保留高浓度 Cl<sup>&minus;</sup> 可显著降低溶液欧姆电阻并驱动间接有机矿化，而通过宏观面积比 (S<sub>a/c</sub>) 与 3D 网孔结构可定向限制阴极 OCl<sup>&minus;</sup> 副反应。拖动下方参数或直接拖动权衡曲线体验动态平衡（Figs. 4–5）。',
    c_sac: '面积比 (S<sub>a/c</sub>)', c_j: '电流密度 (j)', c_mesh: '阴极结构', c_nacl: '盐度区间',
    m_fe: '模拟 FE<sub>HER</sub>', m_rohm: '总溶液电阻 R<sub>ohm,total</sub>', m_rcath: '阴极室电阻 R<sub>catholyte</sub>', m_efield: '峰值电场强度 |E|',
    fig_h: '2. 论文主图 (Figures 1–6)',
    fig_p: '浏览全部 6 张高清主图。可开启 2.5&times; 光学放大镜悬停细查坐标轴与谱峰，点击全屏缩放，或在下方切换分图解读。',
    btn_full: '全屏查看', panel_lbl: '分图导读：',
    mv_h: '3. 操作窗口响应面与多变量统计分解',
    mv_p: '基于 69 组实验记录的主成分分析解释了 93.49% 的总方差（PC1 = 73.29%，PC2 = 20.19%）。直接在下方 2D 等高线响应面上点击/拖动探索操作区间（Figs. 2–3）。',
    surf_h: '交互式 PC1 响应面等高线 (Cl<sup>&minus;</sup> &times; Phenol, Fig. 3c)',
    surf_p: '直接在等高线图上点击或拖动准星，实时观察盐度、苯酚浓度与温度的影响。',
    ridge_h: '标准化岭回归特征重要性 (Fig. 3d)',
    ridge_p: '&alpha; = 2.69，样本内 R&sup2; = 0.9942。点击任意自变量或交互项查看物理解读。',
    pair_h: '稳定电极对 120 min 性能对比 (Fig. 2c–d)',
    pair_p: 'Ti/Ti<sub>4</sub>O<sub>7</sub>|2205 SS 在 60 h（5 &times; 12 h）循环中保持 &gt;95% FE<sub>HER</sub>。',
    shift_h: '盐度驱动的氧化剂转变 (Fig. 4)',
    pilot_h: '4. 8 L / 2 kW 中试验证与技术经济敏感性',
    pilot_p: '80 &deg;C 下对青海油田采出水连续运行 100 h 验证（S<sub>a/c</sub> = 2.0, 10-mesh SS），在纯电解系统边界内核算能耗、成本与碳排（Fig. 6）。',
    scen_j: '电流密度：', scen_p: '情景预设：',
    bench_h: '交互式文献对标散点图 (Fig. 6f, Table S10)',
    bench_p: '悬停任意数据点查看文献来源、废水类型、电耗与成本。',
    tea_sens_h: '技术经济敏感性计算器（SI 原始方程）',
    tea_sens_p: '自由调节电价、副产氢收益与排放因子，实时测算负成本盈亏平衡电价。',
    si_h: '5. 精选补充材料图集与数据表',
    si_p: '精选自补充材料（Figs. S1–S37, Tables S7, S9, S10）的核心支撑图与可排序数据表。点击图片可全屏缩放。',
    si_tbl_title: '核心补充数据表 (Tables S7, S9, S10)',
    si_tbl_desc: '点击标签切换数据表；Table S10 支持点击数值表头动态排序。',
    si_tables_h: '补充数据表完整目录 (Tables S1–S10)',
    meth_h: '方法学摘要与引用'
  }
};

let currentLang = 'en';
function applyLanguage(lang) {
  currentLang = lang;
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-zh').classList.toggle('active', lang === 'zh');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) el.innerHTML = I18N[lang][key];
  });
  updateLoupeButtonText();
}

// --- HiDPI Canvas Setup Helper ---
function prepHiDPI(canvas, logicalW, logicalH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const targetW = Math.round(logicalW * dpr);
  const targetH = Math.round(logicalH * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

// --- Tooltip ---
function showTooltip(x, y, html) {
  const tt = document.getElementById('chart-tooltip');
  tt.innerHTML = html;
  tt.style.display = 'block';
  tt.style.left = `${Math.min(window.innerWidth - 285, x + 14)}px`;
  tt.style.top = `${Math.max(10, y - 14)}px`;
}
function hideTooltip() {
  document.getElementById('chart-tooltip').style.display = 'none';
}

// --- 1. Main Figures + 2.5x Loupe ---
const FIGURES = {
  1: {
    img: 'assets/figures/fig1.png',
    heading: 'Fig. 1 | Spatially Asymmetric Divided Ti/Ti₄O₇|SS Electrolyzer Concept',
    caption: 'Conceptual architecture coupling anodic organic mineralization in chloride-rich wastewater with selective cathodic H₂ evolution via macroscopic geometric asymmetry (Sₐ/c > 1) and 3D stainless-steel mesh cathodes, powered by curtailed renewable energy.',
    panels: [
      { id: 'Overview', title: 'Coupled System Architecture', desc: 'Connects chloride-rich organic wastewater (~16 billion m³ yr⁻¹ oilfield produced water globally) and curtailed renewable power into a divided Ti/Ti₄O₇|SS electrolyzer.' },
      { id: 'Anode', title: 'Anodic Mineralization (Ti/Ti₄O₇)', desc: 'Generates •OH and reactive chlorine species (RCS) that mineralize organics to CO₂/H₂O while bulk salinity lowers ohmic resistance.' },
      { id: 'Cathode', title: 'Asymmetric Cathode (Sₐ/c > 1, 3D SS)', desc: 'Restricts OCl⁻ delivery to the cathodic boundary layer via geometry rather than fragile Cl⁻-exclusion membranes, sustaining >95% FE_HER.' },
      { id: 'KPIs', title: 'Evaluated KPIs', desc: 'Simultaneously evaluates η_TOC, MCE, κ_H2, FE_HER, net EC_TOC, and EE_total across high-T, high-Cl⁻, high-organic-load windows.' }
    ]
  },
  2: {
    img: 'assets/figures/fig2.png',
    heading: 'Fig. 2 | Establishing Ti/Ti₄O₇|SS as a Selective, Corrosion-Resistant Platform',
    caption: '(a, b) Anode and cathode LSV curves in 0.25 mol L⁻¹ NaCl with/without 100 mg L⁻¹ phenol (2 mV s⁻¹). (c) Cumulative H₂ production and FE_HER (inset) across the four stable pairs. (d) Simultaneous TOC concentration and normalized decay (T/T₀). (e) Five-cycle (60 h) durability of Ti/Ti₄O₇|SS.',
    panels: [
      { id: 'a', title: 'Panel a (Anodic LSV)', desc: 'BDD exhibits highest OEP (2.52 V) and CEP (2.62 V vs. RHE) but severely passivates in 100 mg L⁻¹ phenol; Ti/Ti₄O₇ (2.34 / 2.10 V) and Ti/RuO₂-IrO₂ (1.76 / 1.59 V) sustain strong anodic currents.' },
      { id: 'b', title: 'Panel b (Cathodic LSV)', desc: 'Apparent HER activity follows Ni > 2205 SS > Ti, but metallic Ni corrodes rapidly into Ni₃O₂(OH)₄ (Fig. S7); 2205 SS and Ti remain corrosion-resistant.' },
      { id: 'c', title: 'Panel c (H₂ & FE_HER)', desc: 'Replacing Ti/RuO₂-IrO₂ with Ti/Ti₄O₇ lifts κ_H2 from 5.94 to 6.70 mL min⁻¹ on SS and FE_HER from 82.56% to 96.64%.' },
      { id: 'd', title: 'Panel d (TOC Mineralization)', desc: 'All four stable pairs achieve comparable pseudo-first-order TOC decay (κ_TOC = 0.0087–0.0110 min⁻¹).' },
      { id: 'e', title: 'Panel e (60 h Durability)', desc: 'Sustains FE_HER > 95% and >90% TOC removal across five consecutive 12 h cycles, leaving the 2205 SS cathode intact.' }
    ]
  },
  3: {
    img: 'assets/figures/fig3.png',
    heading: 'Fig. 3 | Operating Window and Multivariate Decomposition',
    caption: '(a) Normalized heatmap across seven operating and structural variables. (b) PCA biplot resolving efficiency–selectivity (PC1 = 73.29%) and throughput–kinetics (PC2 = 20.19%). (c) PC1 response surface vs. initial phenol and Cl⁻. (d) Standardized ridge regression coefficients (α = 2.69, R² = 0.9942).',
    panels: [
      { id: 'a', title: 'Panel a (Operating Heatmap)', desc: 'Maps Sₐ/c, j, pH, phenol, Cl⁻, SS mesh, and temperature across 8 metrics; reaches 3.76 V and 94.59% TOC removal at 2.0 M NaCl, 800 mg L⁻¹ phenol, 80 °C.' },
      { id: 'b', title: 'Panel b (PCA Biplot)', desc: 'PC1 (73.29%) separates efficiency (MCE, EE_total, EC_TOC⁻¹) from FE_HER; PC2 (20.19%) captures kinetics (κ_H2, η_TOC).' },
      { id: 'c', title: 'Panel c (PC1 Surface)', desc: 'High Cl⁻ and phenol drive PC1 upward via lower ohmic voltage, motivating geometric protection of cathodic selectivity.' },
      { id: 'd', title: 'Panel d (Ridge Coefficients)', desc: 'Top positive associations: Cl⁻ (+0.67), Cl⁻×Phenol (+0.40), Phenol×T (+0.23), T (+0.22), and Sₐ/c×Cl⁻ (+0.17); opposing penalty: j×Cl⁻ (−0.17).' }
    ]
  },
  4: {
    img: 'assets/figures/fig4.png',
    heading: 'Fig. 4 | Salinity-Driven Oxidant Transition and Cathodic Competition',
    caption: '(a, b) Time-resolved DMPO EPR spectra at 0.25 mol L⁻¹ (a) and 1.0 mol L⁻¹ (b) NaCl with 100 mg L⁻¹ phenol. (c–e) Relative fractions and concentrations of Cl⁻, OCl⁻, ClO₃⁻, and ClO₄⁻ over 120 min. (f, g) Scheme of limiting cathodic RCS accessibility.',
    panels: [
      { id: 'a–b', title: 'Panels a–b (DMPO EPR)', desc: '0.25 M NaCl yields a 1:2:2:1 DMPO-OH quartet (•OH dominated); 1.0 M NaCl shifts to a 7-line DMPOX signature indicative of active-chlorine-mediated oxidation.' },
      { id: 'c–e', title: 'Panels c–e (Ion Chromatography)', desc: 'At 1.0 M NaCl, aqueous OCl⁻ and ClO₃⁻ accumulate substantially (ClO₂⁻ undetected), supplying mobile OCl⁻ that reduces at cathodic potentials positive of HER.' },
      { id: 'f–g', title: 'Panels f–g (Competition Scheme)', desc: 'Retaining Cl⁻ in the anolyte preserves low ohmic resistance while restricting OCl⁻ transport into the cathodic boundary layer prevents parasitic electron diversion.' }
    ]
  },
  5: {
    img: 'assets/figures/fig5.png',
    heading: 'Fig. 5 | Sₐ/c-Driven Field Reconfiguration Links Ohmic Cost to Selectivity',
    caption: '(a) Trade-off between cathodic OCl⁻ crossover and ohmic loss across Sₐ/c. (b) 3D COMSOL electric-field streamlines and |E| (Sₐ/c = 0.75–3). (c, d) Ohmic resistance R_ohm,total, R_catholyte, and P_ohm,total for plate vs. mesh cathodes. (e) Simulated FE_HER vs. time. (f, g) Centerline and cross-sectional OCl⁻ maps.',
    panels: [
      { id: 'a', title: 'Panel a (Trade-off Map)', desc: 'Crossover between falling cathodic OCl⁻ uptake and rising catholyte ohmic resistance physically defines Sₐ/c ≈ 2 as the optimal window.' },
      { id: 'b', title: 'Panel b (Electric Field |E|)', desc: 'Increasing Sₐ/c from 0.75 to 3.0 focuses streamlines onto the membrane-facing cathode edges, raising peak |E| from 63.5 to 148 V m⁻¹.' },
      { id: 'c–d', title: 'Panels c–d (Ohmic Decomposition)', desc: 'R_ohm,total rises from 0.243 to 0.404 Ω (ohmic drop 0.219 → 0.364 V), dominated by R_catholyte (0.11 → 0.26 Ω). Open 10-mesh lowers R_ohm,total to 0.261 Ω.' },
      { id: 'e', title: 'Panel e (Simulated FE_HER)', desc: 'Higher Sₐ/c preserves simulated FE_HER at 94%–97% over 120 min compared with 92.90% at Sₐ/c = 0.75.' },
      { id: 'f–g', title: 'Panels f–g (OCl⁻ Transport Maps)', desc: 'Increasing Sₐ/c sharply localizes the near-cathode OCl⁻ depletion zone and suppresses normal cathodic OCl⁻ flux.' }
    ]
  },
  6: {
    img: 'assets/figures/fig6.png',
    heading: 'Fig. 6 | Pilot-Scale Validation (8 L, 2 kW) and System-Level Implications',
    caption: '(a) Time-resolved cell voltage, normalized TOC (T/T₀), and FE_HER over ten 8 h cycles at 10 mA cm⁻² and ten 2 h cycles at 50 mA cm⁻² (80 °C, Sₐ/c = 2.0). (b–e) Cycle means ± SD for net EC_TOC, EE_HER/EE_total, cost, and carbon intensity. (f) System-level benchmark vs. literature.',
    panels: [
      { id: 'a', title: 'Panel a (100 h Cycling)', desc: 'Stable voltages (~3.5–3.6 V at 10 mA cm⁻²; ~4.6–4.7 V at 50 mA cm⁻²) and reproducible TOC mineralization over 20 consecutive batches.' },
      { id: 'b–c', title: 'Panels b–c (Energy & Efficiency)', desc: '10 mA cm⁻²: 95.55% FE_HER, 95.70% TOC, 84.64% EE_total, 15.81 kWh kg⁻¹ TOC. 50 mA cm⁻²: 90.23% FE_HER, 99.17% TOC, 65.33% EE_total, 24.32 kWh kg⁻¹ TOC.' },
      { id: 'd–e', title: 'Panels d–e (Cost & Carbon)', desc: 'Grid: 10.47 / 15.08 RMB kg⁻¹ TOC and 6.13 / 10.38 kg CO₂ kg⁻¹ TOC. Surplus RE with H₂ credit: −5.30 to −6.03 RMB kg⁻¹ TOC and 0.10–0.17 kg CO₂ kg⁻¹ TOC.' },
      { id: 'f', title: 'Panel f (Literature Benchmark)', desc: 'Net electricity demand (15.81–24.32 kWh kg⁻¹ TOC) falls well below literature electrochemical oxidation routes (55.83–321.27 kWh kg⁻¹ TOC).' }
    ]
  }
};

let activeFig = 1;
let loupeEnabled = false;

function updateLoupeButtonText() {
  const btn = document.getElementById('loupe-toggle');
  btn.classList.toggle('active', loupeEnabled);
  btn.textContent = currentLang === 'zh'
    ? `2.5× 放大镜: ${loupeEnabled ? '开' : '关'}`
    : `2.5× Magnifier: ${loupeEnabled ? 'On' : 'Off'}`;
}

function renderFigure(figId) {
  activeFig = figId;
  const f = FIGURES[figId];
  document.querySelectorAll('#fig-tabs .tab-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.fig) === figId));
  const img = document.getElementById('fig-img');
  img.src = f.img;
  img.alt = f.heading;
  document.getElementById('fig-heading').textContent = f.heading;
  document.getElementById('fig-caption').textContent = f.caption;

  const pills = document.getElementById('panel-pills');
  pills.innerHTML = '';
  f.panels.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'seg-btn' + (idx === 0 ? ' active' : '');
    btn.textContent = p.id;
    btn.addEventListener('click', () => selectPanel(idx));
    pills.appendChild(btn);
  });
  selectPanel(0);
}

function selectPanel(idx) {
  const p = FIGURES[activeFig].panels[idx];
  document.querySelectorAll('#panel-pills .seg-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
  document.getElementById('panel-title').textContent = p.title;
  document.getElementById('panel-desc').textContent = p.desc;
}

function initLoupe() {
  const stage = document.getElementById('fig-stage');
  const img = document.getElementById('fig-img');
  const lens = document.getElementById('loupe-lens');
  const ZOOM = 2.5;
  stage.addEventListener('mousemove', (e) => {
    if (!loupeEnabled) { lens.style.display = 'none'; return; }
    const rect = img.getBoundingClientRect();
    const sRect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) { lens.style.display = 'none'; return; }
    lens.style.display = 'block';
    const r = lens.offsetWidth / 2;
    lens.style.left = `${e.clientX - sRect.left - r}px`;
    lens.style.top = `${e.clientY - sRect.top - r}px`;
    lens.style.backgroundImage = `url('${img.src}')`;
    lens.style.backgroundSize = `${rect.width * ZOOM}px ${rect.height * ZOOM}px`;
    lens.style.backgroundPosition = `${-(x * ZOOM - r)}px ${-(y * ZOOM - r)}px`;
  });
  stage.addEventListener('mouseleave', () => { lens.style.display = 'none'; });
}

// --- 2. HiDPI Animated Reactor Mechanism Simulator ---
const simState = { sac: 2.0, j: 50, mesh: '10', nacl: 'high', running: true };

function lerpCurve(x, pts) {
  if (x <= pts[0][0]) return pts[0][1];
  if (x >= pts[pts.length - 1][0]) return pts[pts.length - 1][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return pts[0][1];
}

const PLATE_ROHM = [[0.75, 0.243], [1.0, 0.252], [1.5, 0.263], [2.0, 0.274], [3.0, 0.404]];
const PLATE_RCATH = [[0.75, 0.110], [1.0, 0.125], [1.5, 0.148], [2.0, 0.172], [3.0, 0.260]];
const EFIELD = [[0.75, 63.5], [1.0, 74.0], [1.5, 91.0], [2.0, 112.0], [3.0, 148.0]];
const FE_HIGH = [[0.75, 92.90], [1.0, 93.80], [1.5, 95.10], [2.0, 96.40], [3.0, 96.95]];
const FE_LOW = [[0.75, 95.80], [1.0, 96.60], [1.5, 97.45], [2.0, 98.02], [3.0, 98.25]];
const MESH_MOD = {
  plate: { rohm: 0.0, rcath: 0.0, eScale: 1.0, fe: 0.0, label: 'Flat plate SS' },
  '4':   { rohm: -0.008, rcath: -0.009, eScale: 0.94, fe: -0.25, label: '4-mesh SS' },
  '10':  { rohm: -0.013, rcath: -0.014, eScale: 0.91, fe: 0.15, label: '10-mesh SS' },
  '20':  { rohm: -0.015, rcath: -0.016, eScale: 0.89, fe: -1.15, label: '20-mesh SS' }
};

function computeSimMetrics() {
  const { sac, j, mesh, nacl } = simState;
  const mod = MESH_MOD[mesh];
  const rohm = Math.max(0.20, lerpCurve(sac, PLATE_ROHM) + mod.rohm);
  const rcath = Math.max(0.09, lerpCurve(sac, PLATE_RCATH) + mod.rcath);
  const efield = lerpCurve(sac, EFIELD) * mod.eScale * (0.65 + (j / 50) * 0.35);
  const jPenalty = nacl === 'high' ? Math.max(0, (j - 50) * 0.032) : Math.max(0, (j - 50) * 0.012);
  const fe = Math.max(85, Math.min(99.2, (nacl === 'high' ? lerpCurve(sac, FE_HIGH) : lerpCurve(sac, FE_LOW)) + mod.fe - jPenalty));
  return { rohm, rcath, efield, fe, mod };
}

function updateSimulator() {
  const { sac, j, mesh } = simState;
  const { rohm, rcath, efield, fe, mod } = computeSimMetrics();

  document.getElementById('sac-val').textContent = sac.toFixed(2);
  document.getElementById('sim-j-val').innerHTML = `${j} mA cm<sup>&minus;2</sup>`;
  document.getElementById('val-fe').textContent = `${fe.toFixed(2)}%`;
  document.getElementById('val-rohm').textContent = `${rohm.toFixed(3)} Ω`;
  document.getElementById('val-rcath').textContent = `${rcath.toFixed(3)} Ω`;
  document.getElementById('val-efield').textContent = `${Math.round(efield)} V m⁻¹`;

  const titleEl = document.getElementById('regime-title');
  const descEl = document.getElementById('regime-desc');
  if (sac < 1.35) {
    titleEl.textContent = `OCl⁻ crossover dominated (Sₐ/c = ${sac.toFixed(2)}, ${mod.label}, j = ${j} mA cm⁻²)`;
    descEl.textContent = `Wide cathode area exposes a large boundary to recirculating OCl⁻, reducing FE_HER to ${fe.toFixed(2)}% despite low solution resistance (${rohm.toFixed(3)} Ω).`;
  } else if (sac > 2.35) {
    titleEl.textContent = `Catholyte ohmic loss dominated (Sₐ/c = ${sac.toFixed(2)}, ${mod.label}, j = ${j} mA cm⁻²)`;
    descEl.textContent = `Edge current crowding raises peak |E| to ${Math.round(efield)} V m⁻¹ and total resistance to ${rohm.toFixed(3)} Ω (catholyte ${rcath.toFixed(3)} Ω), penalizing net energy efficiency.`;
  } else if (mesh === '20') {
    titleEl.textContent = `Balanced Sₐ/c, but 20-mesh confines near-wire zones`;
    descEl.textContent = `Fine 20-mesh slightly lowers R_ohm,total (${rohm.toFixed(3)} Ω) but expands stagnant near-wire interfacial area for parasitic OCl⁻ reduction (FE_HER ${fe.toFixed(2)}%).`;
  } else {
    titleEl.textContent = `Balanced design window (Sₐ/c = ${sac.toFixed(2)}, ${mod.label}, j = ${j} mA cm⁻²)`;
    descEl.textContent = `Localizes the near-cathode OCl⁻ depletion zone (FE_HER ${fe.toFixed(2)}%) while containing catholyte ohmic resistance (${rcath.toFixed(3)} Ω; total ${rohm.toFixed(3)} Ω).`;
  }

  const t = (sac - 0.75) / (3.0 - 0.75);
  const cx = 42 + t * (368 - 42);
  const normPeak = Math.abs((sac - 2.0) / 1.25);
  const cy = Math.min(138, 40 + 70 * normPeak * normPeak);
  document.getElementById('tradeoff-cursor').setAttribute('x1', cx.toFixed(1));
  document.getElementById('tradeoff-cursor').setAttribute('x2', cx.toFixed(1));
  document.getElementById('tradeoff-dot').setAttribute('cx', cx.toFixed(1));
  document.getElementById('tradeoff-dot').setAttribute('cy', cy.toFixed(1));
}

const oclParticles = Array.from({ length: 24 }, (_, i) => ({
  x: 288 + (i * 19) % 160, y: 60 + (i * 29) % 150, vx: 0.34 + (i % 4) * 0.10
}));
const h2Bubbles = Array.from({ length: 28 }, (_, i) => ({
  x: 462, y: 70 + (i * 11) % 130, r: 1.4 + (i % 4) * 0.65, phase: i * 1.1, side: i % 3 === 0 ? 'back' : 'front'
}));
let animTick = 0;

function drawReactorFrame() {
  const canvas = document.getElementById('reactor-canvas');
  if (!canvas) return;
  const W = 560, H = 276;
  const ctx = prepHiDPI(canvas, W, H);
  const { sac, j, mesh, nacl } = simState;
  const { fe } = computeSimMetrics();
  if (simState.running) animTick += 0.04;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(20, 24, 520, 214);
  ctx.fillStyle = '#fafaf9';
  ctx.fillRect(21, 25, 259, 212);
  ctx.strokeStyle = '#d6d3d1';
  ctx.lineWidth = 1.1;
  ctx.strokeRect(20, 24, 520, 214);

  // Membrane
  ctx.save();
  ctx.setLineDash([5, 3]);
  ctx.strokeStyle = '#78716c';
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(280, 24); ctx.lineTo(280, 238); ctx.stroke();
  ctx.restore();

  const anodeTop = 58, anodeH = 148, midY = anodeTop + anodeH / 2;
  const cathH = Math.max(44, Math.min(168, anodeH / sac));
  const cathY = midY - cathH / 2;
  const cathX = 468, cathW = mesh === 'plate' ? 14 : 18;

  // Depletion zone halo
  const depR = 18 + sac * 18;
  const grad = ctx.createRadialGradient(cathX, midY, 4, cathX, midY, depR + 30);
  grad.addColorStop(0, 'rgba(15, 118, 110, 0.09)');
  grad.addColorStop(1, 'rgba(15, 118, 110, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(284, 26, 254, 210);

  // Electric field streamlines
  const nLines = 7;
  for (let i = 0; i < nLines; i++) {
    const f = i / (nLines - 1);
    const y1 = anodeTop + 8 + f * (anodeH - 16);
    const y2 = cathY + 5 + f * (cathH - 10);
    const isEdge = sac > 2.25 && (i === 0 || i === nLines - 1);
    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = isEdge ? '#9f1239' : '#a8a29e';
    ctx.lineWidth = isEdge ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(78, y1);
    ctx.bezierCurveTo(215, y1, 345, y2, cathX, y2);
    ctx.stroke();
    ctx.restore();
  }

  // OCl- particles (bottom-to-top convective recirculation)
  const activeOcl = nacl === 'low' ? 4 : Math.round(7 + (3.2 - sac) * 5.5);
  const stopX = cathX - (sac >= 1.9 ? 38 + (sac - 1.9) * 26 : 6);
  for (let i = 0; i < Math.min(oclParticles.length, activeOcl); i++) {
    const p = oclParticles[i];
    if (simState.running) {
      p.x += p.vx * (0.45 + j / 120);
      p.y -= 0.22;
      if (p.y < 52 || p.x > stopX) {
        p.x = 286 + Math.random() * 60;
        p.y = 195 + Math.random() * 20;
      }
    }
    const alpha = Math.max(0.22, 1 - (p.x - 284) / (cathX - 280));
    ctx.fillStyle = `rgba(180, 83, 9, ${alpha.toFixed(2)})`;
    ctx.beginPath(); ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2); ctx.fill();
  }

  // Anode
  ctx.fillStyle = '#0f4c81';
  ctx.fillRect(64, anodeTop, 14, anodeH);

  // Cathode
  ctx.fillStyle = mesh === 'plate' ? '#1c1917' : '#f5f5f4';
  ctx.fillRect(cathX, cathY, cathW, cathH);
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cathX, cathY, cathW, cathH);
  if (mesh !== 'plate') {
    const step = mesh === '4' ? 16 : mesh === '10' ? 9 : 5;
    ctx.strokeStyle = '#44403c';
    ctx.lineWidth = 0.9;
    for (let y = cathY + step; y < cathY + cathH - 2; y += step) {
      ctx.beginPath(); ctx.moveTo(cathX, y); ctx.lineTo(cathX + cathW, y); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(cathX + cathW / 2, cathY); ctx.lineTo(cathX + cathW / 2, cathY + cathH); ctx.stroke();
  }

  // H2 bubbles (membrane-facing active surface; mesh venting downstream; Stokes-like buoyancy)
  const activeH2 = Math.max(8, Math.min(h2Bubbles.length, Math.round(6 + (j / 100) * 18 + (fe - 90) * 0.5)));
  const topCutoff = 52;
  const meshVentFactor = mesh === 'plate' ? 0.82 : mesh === '10' ? 1.18 : mesh === '4' ? 1.08 : 0.95;

  for (let i = 0; i < activeH2; i++) {
    const b = h2Bubbles[i];
    const isBackVented = mesh !== 'plate' && b.side === 'back';
    if (simState.running) {
      const buoyancyVy = (0.28 + 0.19 * Math.pow(b.r, 1.35)) * (0.75 + j / 160) * meshVentFactor;
      b.y -= buoyancyVy;
      b.x += (isBackVented ? 0.14 : -0.10) + Math.sin(animTick * 1.4 + b.phase) * 0.12;
      if (b.y < topCutoff || b.x < cathX - 38 || b.x > cathX + cathW + 34) {
        b.y = cathY + 4 + Math.random() * Math.max(10, cathH - 8);
        b.r = 1.3 + Math.random() * (mesh === 'plate' ? 2.1 : 1.6);
        b.x = isBackVented ? cathX + cathW + 2 + Math.random() * 5 : cathX - 2 - Math.random() * 4;
      }
    }
    const fadeTop = Math.max(0, Math.min(1, (b.y - topCutoff) / 22));
    ctx.strokeStyle = `rgba(15, 118, 110, ${(0.88 * fadeTop).toFixed(2)})`;
    ctx.fillStyle = `rgba(240, 253, 250, ${(0.5 * fadeTop).toFixed(2)})`;
    ctx.lineWidth = 1.05;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Crisp Times New Roman labels
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#1c1917';
  ctx.textAlign = 'center';
  ctx.fillText('Ti/Ti₄O₇ anode (+)', 71, 42);
  ctx.fillText(`${MESH_MOD[mesh].label} (−)`, 476, 42);

  ctx.font = '400 10.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#78716c';
  ctx.fillText('18.0 cm²', 71, 228);
  ctx.fillText(`${(18 / sac).toFixed(1)} cm²`, 476, 228);
  ctx.fillText('Nafion 117 membrane (10 mm gap) · Qualitative schematic (COMSOL trends)', 280, 257);

  ctx.fillStyle = '#57534e';
  ctx.fillText('Anolyte ↑ (15 mL/min)', 180, 228);
  ctx.fillText('Catholyte ↑ (OCl⁻ ● · H₂ ○)', 364, 228);

  requestAnimationFrame(drawReactorFrame);
}

function initTradeoffScrub() {
  const svg = document.getElementById('tradeoff-svg');
  let dragging = false;
  function updateFromEvent(e) {
    const rect = svg.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 400;
    const t = Math.max(0, Math.min(1, (relX - 42) / (368 - 42)));
    const newSac = Math.round((0.75 + t * 2.25) * 20) / 20;
    simState.sac = newSac;
    document.getElementById('sac-slider').value = newSac.toFixed(2);
    updateSimulator();
  }
  svg.style.cursor = 'ew-resize';
  svg.addEventListener('mousedown', (e) => { dragging = true; updateFromEvent(e); });
  window.addEventListener('mousemove', (e) => { if (dragging) updateFromEvent(e); });
  window.addEventListener('mouseup', () => { dragging = false; });
}

// --- 3. HiDPI 2D PC1 Response Surface with Contour Isolines ---
const owState = { cl: 2.0, ph: 800, t: 80, j: 50 };

function evalOperatingModel(cl, ph, temp, j) {
  const nCl = (cl - 0.25) / 1.75;
  const nPh = (ph - 50) / 750;
  const nT = (temp - 20) / 60;
  const nJ = (j - 30) / 70;
  const pc1 = -0.65 + 2.75 * nCl + 1.55 * nCl * nPh + 0.95 * nPh * nT + 0.92 * nT + 0.45 * nPh - 0.38 * nJ * nCl;
  const volt = Math.max(3.10, 10.07 - 4.92 * Math.pow(nCl, 0.58) - 1.39 * nT + 1.40 * (nJ - 0.2857));
  const toc = Math.max(58, Math.min(99.2, 79.2 + 5.8 * nCl - 5.4 * nPh + 15.0 * nT + 2.6 * (nJ - 0.2857)));
  return { pc1, volt, toc };
}

function colormapDistill(norm) {
  // Muted warm-cream -> soft-teal -> deep Distill slate-blue
  const t = Math.max(0, Math.min(1, norm));
  const r = Math.round(250 - 235 * Math.pow(t, 0.85));
  const g = Math.round(248 - 172 * Math.pow(t, 1.05));
  const b = Math.round(242 - 113 * Math.pow(t, 1.15));
  return `rgb(${r},${g},${b})`;
}

function drawSurfaceCanvas() {
  const canvas = document.getElementById('surface-canvas');
  if (!canvas) return;
  const W = 460, H = 285;
  const ctx = prepHiDPI(canvas, W, H);
  const pad = { l: 54, r: 54, t: 18, b: 42 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);

  const cols = 64, rows = 44;
  const cw = pw / cols, ch = ph / rows;
  const grid = [];
  for (let i = 0; i < cols; i++) {
    grid[i] = [];
    const cl = 0.25 + (i / (cols - 1)) * 1.75;
    for (let k = 0; k < rows; k++) {
      const phenol = 50 + (k / (rows - 1)) * 750;
      const val = evalOperatingModel(cl, phenol, owState.t, owState.j).pc1;
      grid[i][k] = val;
      ctx.fillStyle = colormapDistill((val + 1) / 7);
      ctx.fillRect(pad.l + i * cw, pad.t + ph - (k + 1) * ch, cw + 0.6, ch + 0.6);
    }
  }

  // Subtle contour isolines (PC1 = 0, 1, 2, 3, 4, 5)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.lineWidth = 0.9;
  const levels = [0, 1, 2, 3, 4, 5];
  levels.forEach((lv) => {
    ctx.beginPath();
    for (let i = 0; i < cols - 1; i++) {
      for (let k = 0; k < rows - 1; k++) {
        const v00 = grid[i][k], v10 = grid[i + 1][k], v01 = grid[i][k + 1];
        if ((v00 < lv && v10 >= lv) || (v00 >= lv && v10 < lv)) {
          const x = pad.l + (i + (lv - v00) / (v10 - v00)) * cw;
          const y = pad.t + ph - (k + 0.5) * ch;
          ctx.moveTo(x, y - ch * 0.45); ctx.lineTo(x, y + ch * 0.45);
        }
        if ((v00 < lv && v01 >= lv) || (v00 >= lv && v01 < lv)) {
          const x = pad.l + (i + 0.5) * cw;
          const y = pad.t + ph - (k + (lv - v00) / (v01 - v00)) * ch;
          ctx.moveTo(x - cw * 0.45, y); ctx.lineTo(x + cw * 0.45, y);
        }
      }
    }
    ctx.stroke();
  });

  // Frame & axes
  ctx.strokeStyle = '#a8a29e';
  ctx.lineWidth = 1;
  ctx.strokeRect(pad.l, pad.t, pw, ph);

  ctx.fillStyle = '#57534e';
  ctx.font = '400 11px "Times New Roman", Times, serif';
  ctx.textAlign = 'center';
  [0.25, 0.75, 1.25, 1.75, 2.0].forEach((v) => {
    const x = pad.l + ((v - 0.25) / 1.75) * pw;
    ctx.fillText(v.toFixed(2), x, pad.t + ph + 15);
  });
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillText('Initial Cl⁻ (mol L⁻¹)', pad.l + pw / 2, H - 8);

  ctx.font = '400 11px "Times New Roman", Times, serif';
  ctx.textAlign = 'right';
  [50, 250, 450, 650, 800].forEach((v) => {
    const y = pad.t + ph - ((v - 50) / 750) * ph;
    ctx.fillText(String(v), pad.l - 7, y + 3);
  });
  ctx.save();
  ctx.translate(15, pad.t + ph / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillText('Initial Phenol (mg L⁻¹)', 0, 0);
  ctx.restore();

  // Colorbar
  const cbX = pad.l + pw + 12, cbW = 10;
  for (let y = 0; y < ph; y++) {
    ctx.fillStyle = colormapDistill(1 - y / ph);
    ctx.fillRect(cbX, pad.t + y, cbW, 1.5);
  }
  ctx.strokeStyle = '#a8a29e';
  ctx.strokeRect(cbX, pad.t, cbW, ph);
  ctx.textAlign = 'left';
  ctx.font = '400 10.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#57534e';
  ctx.fillText('6', cbX + 14, pad.t + 6);
  ctx.fillText('2.5', cbX + 14, pad.t + ph / 2 + 3);
  ctx.fillText('-1', cbX + 14, pad.t + ph);

  // Active Crosshair
  const px = pad.l + ((owState.cl - 0.25) / 1.75) * pw;
  const py = pad.t + ph - ((owState.ph - 50) / 750) * ph;
  ctx.save();
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = '#1c1917';
  ctx.beginPath();
  ctx.moveTo(px, pad.t); ctx.lineTo(px, pad.t + ph);
  ctx.moveTo(pad.l, py); ctx.lineTo(pad.l + pw, py);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#1c1917';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(px, py, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
}

function updateOperatingWindow() {
  document.getElementById('ow-cl-val').innerHTML = `${owState.cl.toFixed(2)} mol L<sup>&minus;1</sup>`;
  document.getElementById('ow-ph-val').innerHTML = `${owState.ph} mg L<sup>&minus;1</sup>`;
  document.getElementById('ow-t-val').innerHTML = `${owState.t} &deg;C`;
  document.getElementById('ow-j-val').innerHTML = `${owState.j} mA cm<sup>&minus;2</sup>`;
  const { pc1, volt, toc } = evalOperatingModel(owState.cl, owState.ph, owState.t, owState.j);
  document.getElementById('ow-pc1').textContent = pc1.toFixed(2);
  document.getElementById('ow-volt').textContent = `${volt.toFixed(2)} V`;
  document.getElementById('ow-toc').textContent = `${toc.toFixed(1)}%`;
  drawSurfaceCanvas();
}

function initSurfaceInteraction() {
  const canvas = document.getElementById('surface-canvas');
  let dragging = false;
  function pick(e) {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 460;
    const y = ((e.clientY - rect.top) / rect.height) * 285;
    const pad = { l: 54, r: 54, t: 18, b: 42 };
    const pw = 460 - pad.l - pad.r, ph = 285 - pad.t - pad.b;
    owState.cl = Math.round((0.25 + Math.max(0, Math.min(1, (x - pad.l) / pw)) * 1.75) * 20) / 20;
    owState.ph = Math.round((50 + Math.max(0, Math.min(1, 1 - (y - pad.t) / ph)) * 750) / 25) * 25;
    document.getElementById('ow-cl').value = owState.cl;
    document.getElementById('ow-ph').value = owState.ph;
    updateOperatingWindow();
  }
  canvas.addEventListener('mousedown', (e) => { dragging = true; pick(e); });
  window.addEventListener('mousemove', (e) => { if (dragging) pick(e); });
  window.addEventListener('mouseup', () => { dragging = false; });
}

// --- 4. Ridge Regression ---
const RIDGE = [
  { name: 'Cl⁻', val: 0.67, desc: 'Strongest positive association (+0.67): elevated chloride boosts bulk conductivity, sharply lowering cell voltage and improving overall energy efficiency.' },
  { name: 'Cl⁻ × Phenol', val: 0.40, desc: 'High organic loading consumes anodically generated RCS in the anolyte, channeling active chlorine into mineralization rather than cathodic crossover.' },
  { name: 'Phenol × T', val: 0.23, desc: 'Higher temperature accelerates phenol mineralization kinetics at elevated organic loads.' },
  { name: 'T', val: 0.22, desc: 'Heating to 80 °C reduces electrolyte viscosity and ohmic resistance, lowering operating cell voltage to 3.76 V.' },
  { name: 'Sₐ/c × Cl⁻', val: 0.17, desc: 'Positive geometric-salinity interaction (+0.17): confirms that reactor asymmetry specifically protects cathodic H₂ selectivity under chloride-rich conditions.' },
  { name: 'j × Cl⁻', val: -0.17, desc: 'Negative rate-salinity penalty (−0.17): high current density in concentrated brines amplifies anodic chlorine generation and cathodic electron diversion.' },
  { name: 'Cl⁻ × T', val: 0.15, desc: 'Combined salinity and temperature maximize ionic mobility and minimize IR drop.' },
  { name: 'Phenol', val: 0.14, desc: 'Higher organic concentration increases anodic oxidant demand and mineralization current efficiency.' },
  { name: 'Mesh_10', val: 0.13, desc: 'Open 10-mesh 2205 SS relieves current crowding without creating stagnant near-wire OCl⁻ reduction zones.' }
];

function initRidge() {
  const list = document.getElementById('ridge-list');
  const exp = document.getElementById('ridge-explain');
  function select(idx) {
    const r = RIDGE[idx];
    list.querySelectorAll('.ridge-row').forEach((el, i) => el.classList.toggle('active', i === idx));
    exp.innerHTML = `<strong>${r.name} (${r.val > 0 ? '+' : ''}${r.val.toFixed(2)}):</strong> ${r.desc}`;
  }
  RIDGE.forEach((r, idx) => {
    const row = document.createElement('div');
    row.className = 'ridge-row';
    const pos = r.val >= 0;
    const w = pos ? Math.min(72, (r.val / 0.70) * 70) : Math.min(24, (Math.abs(r.val) / 0.25) * 22);
    row.innerHTML = `
      <div class="ridge-name">${r.name}</div>
      <div class="ridge-track"><div class="ridge-zero"></div><div class="ridge-bar ${pos ? 'pos' : 'neg'}" style="width:${w.toFixed(1)}%"></div></div>
      <div class="ridge-val">${pos ? '+' : ''}${r.val.toFixed(2)}</div>
    `;
    row.addEventListener('click', () => select(idx));
    list.appendChild(row);
  });
  select(4);
}

// --- 5. Exact SI Pilot TEA + HiDPI Benchmark Scatter + Sortable Table S10 ---
const S10_ROWS = [
  { src: 'Ukundimana et al. (2018)', tag: '', ww: 'UF landfill leachate', proc: 'BDD-EO', j: 6, ec: 61.41, cost: 30.71, co2: 32.95, ecTxt: '61.41', costTxt: '30.71', co2Txt: '32.95' },
  { src: 'Ukundimana et al. (2018)', tag: '', ww: 'UF landfill leachate', proc: 'BDD-EO', j: 12, ec: 106.90, cost: 53.45, co2: 57.36, ecTxt: '106.90', costTxt: '53.45', co2Txt: '57.36' },
  { src: 'Ukundimana et al. (2018)', tag: 'Uk-BDD-36', ww: 'UF landfill leachate', proc: 'BDD-EO', j: 36, ec: 321.27, cost: 160.64, co2: 172.43, ecTxt: '321.27', costTxt: '160.64', co2Txt: '172.43' },
  { src: 'Faria et al. (2021)', tag: '', ww: 'Model organic wastewater', proc: 'EO (MC+CC, MTP)', j: 30, ec: 72, cost: 36.0, co2: 38.64, ecTxt: '72 ± 6', costTxt: '36.0 ± 3.0', co2Txt: '38.64 ± 3.22' },
  { src: 'Faria et al. (2021)', tag: '', ww: 'Model organic wastewater', proc: 'EO (CC, MTP)', j: 30, ec: 168, cost: 84.0, co2: 90.15, ecTxt: '168 ± 31', costTxt: '84.0 ± 15.5', co2Txt: '90.15 ± 16.63' },
  { src: 'Li et al. (2022)', tag: 'Li (2022)', ww: 'Landfill leachate', proc: 'EC-MF', j: 20, ec: 172.55, cost: 86.28, co2: 92.59, ecTxt: '172.55', costTxt: '86.28', co2Txt: '92.59' },
  { src: 'Verzola et al. (2022)', tag: '', ww: 'Model organic wastewater', proc: 'BDD-EO (MC+CC)', j: 48, ec: 73.10, cost: 36.55, co2: 39.23, ecTxt: '73.10', costTxt: '36.55', co2Txt: '39.23' },
  { src: 'Verzola et al. (2022)', tag: 'Verzola', ww: 'Polyaniline wastewater', proc: 'BDD-EO (MC+CC+TP)', j: 103, ec: 166.00, cost: 83.00, co2: 89.10, ecTxt: '166.00', costTxt: '83.00', co2Txt: '89.10' },
  { src: 'Melis et al. (2024)', tag: '', ww: 'Tar-containing wastewater', proc: 'Treatment–H₂ coupled', j: 16, ec: 55.83, cost: 27.92, co2: 29.96, ecTxt: '55.83', costTxt: '27.92', co2Txt: '29.96' },
  { src: 'Melis et al. (2024)', tag: 'Melis', ww: 'Tar-containing wastewater', proc: 'Treatment–H₂ coupled', j: 160, ec: 102.83, cost: 51.42, co2: 55.18, ecTxt: '102.83', costTxt: '51.42', co2Txt: '55.18' },
  { src: 'This work (Ti/Ti₄O₇|SS)', tag: 'This work (10)', ww: 'Conditioned oilfield brine', proc: 'Asymmetric H₂-coupled', j: 10, ec: 15.81, cost: 10.47, co2: 6.13, ecTxt: '15.81*', costTxt: '10.47*', co2Txt: '6.13*', ours: true },
  { src: 'This work (Ti/Ti₄O₇|SS)', tag: 'This work (50)', ww: 'Conditioned oilfield brine', proc: 'Asymmetric H₂-coupled', j: 50, ec: 24.32, cost: 15.08, co2: 10.38, ecTxt: '24.32*', costTxt: '15.08*', co2Txt: '10.38*', ours: true }
];

const PILOT = {
  '10': { volt: '3.5–3.6 V', fe: '95.55%', toc: '95.70%', ee: '84.64%', ec: 15.81, grossKwh: 26.24, h2KgPerKgToc: 0.2650 },
  '50': { volt: '4.6–4.7 V', fe: '90.23%', toc: '99.17%', ee: '65.33%', ec: 24.32, grossKwh: 36.19, h2KgPerKgToc: 0.3015 }
};
const pilotState = { j: '10', power: 're', ep: 0.00, h2p: 20, cf: 0.008 };
let benchHitPoints = [];

function updatePilotAndTEA() {
  const d = PILOT[pilotState.j];
  const h2CarbonOffset = pilotState.power === 're' ? 0.4 : 30.0;
  const netCost = d.grossKwh * pilotState.ep - d.h2KgPerKgToc * pilotState.h2p;
  const breakEven = (d.h2KgPerKgToc * pilotState.h2p) / d.grossKwh;
  const carbon = Math.max(0, d.grossKwh * pilotState.cf - d.h2KgPerKgToc * h2CarbonOffset);

  document.getElementById('tea-volt').textContent = d.volt;
  document.getElementById('tea-fe').textContent = d.fe;
  document.getElementById('tea-toc').textContent = d.toc;
  document.getElementById('tea-ee').textContent = d.ee;
  document.getElementById('tea-ec').textContent = `${d.ec.toFixed(2)} kWh kg⁻¹`;
  document.getElementById('tea-cost').textContent = `${netCost < 0 ? '−' : ''}${Math.abs(netCost).toFixed(2)} RMB kg⁻¹`;
  document.getElementById('tea-co2').textContent = `${carbon.toFixed(2)} kg CO₂ kg⁻¹`;

  document.getElementById('tea-ep-val').innerHTML = `${pilotState.ep.toFixed(2)} RMB kWh<sup>&minus;1</sup>`;
  document.getElementById('tea-h2p-val').innerHTML = `${pilotState.h2p} RMB kg<sup>&minus;1</sup> H<sub>2</sub>`;
  document.getElementById('tea-cf-val').innerHTML = `${pilotState.cf.toFixed(3)} kg CO<sub>2</sub> kWh<sup>&minus;1</sup>`;
  document.getElementById('tea-calc-cost').innerHTML = `${netCost < 0 ? '&minus;' : ''}${Math.abs(netCost).toFixed(2)} RMB kg<sup>&minus;1</sup>`;
  document.getElementById('tea-breakeven').innerHTML = `${breakEven.toFixed(2)} RMB kWh<sup>&minus;1</sup>`;

  drawBenchmarkPlot();
}

function drawBenchmarkPlot() {
  const canvas = document.getElementById('bench-canvas');
  if (!canvas) return;
  const W = 520, H = 315;
  const ctx = prepHiDPI(canvas, W, H);
  const pad = { l: 58, r: 22, t: 20, b: 44 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);
  benchHitPoints = [];

  // Gridlines
  ctx.strokeStyle = '#f5f5f4';
  ctx.lineWidth = 1;
  [50, 100, 150, 200, 250, 300].forEach((v) => {
    const y = pad.t + ph - (v / 350) * ph;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
  });

  // Axes
  ctx.strokeStyle = '#a8a29e';
  ctx.strokeRect(pad.l, pad.t, pw, ph);

  ctx.fillStyle = '#57534e';
  ctx.font = '400 11px "Times New Roman", Times, serif';
  ctx.textAlign = 'center';
  [0, 40, 80, 120, 160, 180].forEach((v) => {
    const x = pad.l + (v / 180) * pw;
    ctx.fillText(String(v), x, pad.t + ph + 15);
  });
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillText('Representative current density (mA cm⁻²)', pad.l + pw / 2, H - 8);

  ctx.textAlign = 'right';
  ctx.font = '400 11px "Times New Roman", Times, serif';
  [0, 100, 200, 300, 350].forEach((v) => {
    const y = pad.t + ph - (v / 350) * ph;
    ctx.fillText(String(v), pad.l - 7, y + 3);
  });
  ctx.save();
  ctx.translate(15, pad.t + ph / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillText('Electricity demand (kWh kg⁻¹ TOC)', 0, 0);
  ctx.restore();

  S10_ROWS.forEach((row) => {
    const x = pad.l + (row.j / 180) * pw;
    const y = pad.t + ph - (row.ec / 350) * ph;
    const r = row.ours ? 7 : Math.max(4.2, Math.min(10.5, 3.6 + row.cost / 22));
    const isSel = row.ours && String(row.j) === pilotState.j;

    ctx.beginPath();
    if (row.ours) {
      ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath();
      ctx.fillStyle = isSel ? '#0f4c81' : '#1c1917';
      ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke();

      ctx.font = '700 10.5px "Times New Roman", Times, serif';
      ctx.fillStyle = isSel ? '#0f4c81' : '#1c1917';
      ctx.textAlign = 'left';
      ctx.fillText(row.tag, x + 10, y + 3.5);
    } else {
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120, 113, 108, 0.28)';
      ctx.fill();
      ctx.strokeStyle = '#57534e'; ctx.lineWidth = 1; ctx.stroke();
      if (row.tag) {
        ctx.font = '400 10px "Times New Roman", Times, serif';
        ctx.fillStyle = '#78716c';
        ctx.textAlign = row.j > 130 ? 'right' : 'left';
        ctx.fillText(row.tag, row.j > 130 ? x - r - 4 : x + r + 4, y + 3);
      }
    }
    benchHitPoints.push({ x, y, r: r + 5, row });
  });
}

function initBenchmarkHover() {
  const canvas = document.getElementById('bench-canvas');
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 520;
    const my = ((e.clientY - rect.top) / rect.height) * 315;
    let hit = null;
    for (const pt of benchHitPoints) {
      if (Math.hypot(mx - pt.x, my - pt.y) <= pt.r) { hit = pt.row; break; }
    }
    if (hit) {
      canvas.style.cursor = 'pointer';
      showTooltip(e.clientX, e.clientY, `
        <strong>${hit.src}</strong><br/>
        ${hit.ww} · ${hit.proc}<br/>
        j = ${hit.j} mA cm⁻² · EC = ${hit.ecTxt} kWh kg⁻¹ TOC<br/>
        Grid cost: ${hit.costTxt} RMB kg⁻¹ · CO₂: ${hit.co2Txt} kg kg⁻¹
      `);
    } else {
      canvas.style.cursor = 'default';
      hideTooltip();
    }
  });
  canvas.addEventListener('mouseleave', hideTooltip);
}

let s10Sort = { key: 'ec', asc: true };
function renderTableS10() {
  const tbody = document.getElementById('s10-tbody');
  const sorted = [...S10_ROWS].sort((a, b) => s10Sort.asc ? a[s10Sort.key] - b[s10Sort.key] : b[s10Sort.key] - a[s10Sort.key]);
  tbody.innerHTML = sorted.map((r) => `
    <tr class="${r.ours ? 'is-best' : ''}">
      <td>${r.src}</td><td>${r.ww}</td><td>${r.proc}</td>
      <td class="num">${r.j}</td><td class="num">${r.ecTxt}</td><td class="num">${r.costTxt}</td><td class="num">${r.co2Txt}</td>
    </tr>
  `).join('');
}

// --- 6. Supplementary Gallery ---
const SI_FIGURES = [
  { id: 'Fig. S2',  cat: 'electrode', img: 'assets/si/figS2.png',  title: 'Counter-electrode-dependent cathodic LSV curves showing cross-electrode oxidant competition.' },
  { id: 'Fig. S5',  cat: 'electrode', img: 'assets/si/figS5.png',  title: 'Eight-metric radar comparison across stable anode–cathode pairs.' },
  { id: 'Fig. S7',  cat: 'electrode', img: 'assets/si/figS7.png',  title: 'XRD spectrum identifying Ni₃O₂(OH)₄ corrosion product on metallic Ni cathode.' },
  { id: 'Fig. S9',  cat: 'electrode', img: 'assets/si/figS9.png',  title: 'Post-electrolysis SEM & EDS maps of 2205 SS cathode after five 12 h cycles (60 h).' },
  { id: 'Fig. S20', cat: 'mechanism', img: 'assets/si/figS20.png', title: 'Multivariate correlation matrix and PCA diagnostics across 69 run-level records.' },
  { id: 'Fig. S21', cat: 'mechanism', img: 'assets/si/figS21.png', title: 'Ridge regression cross-validation diagnostics and variable importance (α = 2.69).' },
  { id: 'Fig. S22', cat: 'mechanism', img: 'assets/si/figS22.png', title: 'Tentative LC-MS phenol transformation pathways: chlorinated substitution vs. ring-cleavage.' },
  { id: 'Fig. S23', cat: 'comsol',    img: 'assets/si/figS23.png', title: '3D COMSOL Multiphysics model geometries for asymmetric plate and mesh cathode screening.' },
  { id: 'Fig. S26', cat: 'comsol',    img: 'assets/si/figS26.png', title: 'Cathodic OCl⁻ normal flux quantifying RCS short-circuiting vs. Sₐ/c.' },
  { id: 'Fig. S32', cat: 'comsol',    img: 'assets/si/figS32.png', title: 'Mesh-dependent OCl⁻ distribution in the membrane–cathode gap and simulated FE_HER.' },
  { id: 'Fig. S34', cat: 'pilot',     img: 'assets/si/figS34.png', title: 'Photographs of the 8 L, 2 kW containerized pilot-scale electrolysis–H₂ recovery unit.' },
  { id: 'Fig. S36', cat: 'pilot',     img: 'assets/si/figS36.png', title: 'Salt-boundary perturbation tests comparing Ti/Ti₄O₇ anode, SS cathode, and post-reaction brine.' }
];

function renderSIGrid(cat = 'all') {
  const grid = document.getElementById('si-grid');
  grid.innerHTML = '';
  const items = cat === 'all' ? SI_FIGURES : SI_FIGURES.filter((x) => x.cat === cat);
  items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'si-card';
    card.innerHTML = `
      <div class="si-thumb"><img src="${item.img}" alt="${item.id}" loading="lazy" /></div>
      <div class="si-id">${item.id}</div>
      <div class="si-title">${item.title}</div>
    `;
    card.addEventListener('click', () => openLightboxWith(item.img, `${item.id} | ${item.title}`));
    grid.appendChild(card);
  });
}

// --- 7. Lightbox & Scroll-Spy TOC ---
let lbZoom = 1;
function openLightboxWith(src, title) {
  lbZoom = 1;
  const img = document.getElementById('lb-img');
  img.src = src;
  img.style.transform = 'scale(1)';
  document.getElementById('lightbox-title').textContent = title;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function setZoom(z) {
  lbZoom = Math.max(0.75, Math.min(3, z));
  document.getElementById('lb-img').style.transform = `scale(${lbZoom})`;
}

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('.art-section'));
  const tocLinks = Array.from(document.querySelectorAll('#toc-list a'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        tocLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  sections.forEach((s) => observer.observe(s));
}

// --- Boot ---
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-en').addEventListener('click', () => applyLanguage('en'));
  document.getElementById('btn-zh').addEventListener('click', () => applyLanguage('zh'));

  document.querySelectorAll('#fig-tabs .tab-btn').forEach((b) => b.addEventListener('click', () => renderFigure(Number(b.dataset.fig))));
  document.getElementById('loupe-toggle').addEventListener('click', () => {
    loupeEnabled = !loupeEnabled;
    updateLoupeButtonText();
    if (!loupeEnabled) document.getElementById('loupe-lens').style.display = 'none';
  });
  document.getElementById('open-lb-btn').addEventListener('click', () => {
    const f = FIGURES[activeFig]; openLightboxWith(f.img, f.heading);
  });
  document.getElementById('fig-stage').addEventListener('click', () => {
    if (!loupeEnabled) { const f = FIGURES[activeFig]; openLightboxWith(f.img, f.heading); }
  });
  initLoupe();

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-zoom-in').addEventListener('click', () => setZoom(lbZoom + 0.35));
  document.getElementById('lb-zoom-out').addEventListener('click', () => setZoom(lbZoom - 0.35));
  document.getElementById('lb-zoom-reset').addEventListener('click', () => setZoom(1));
  document.getElementById('lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  document.getElementById('sac-slider').addEventListener('input', (e) => { simState.sac = parseFloat(e.target.value); updateSimulator(); });
  document.getElementById('sim-j-slider').addEventListener('input', (e) => { simState.j = parseInt(e.target.value, 10); updateSimulator(); });
  document.getElementById('sim-anim-btn').addEventListener('click', (e) => {
    simState.running = !simState.running;
    e.target.textContent = simState.running ? 'Pause' : 'Play';
  });
  document.querySelectorAll('#mesh-pills .seg-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#mesh-pills .seg-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); simState.mesh = b.dataset.mesh; updateSimulator();
  }));
  document.querySelectorAll('#salinity-pills .seg-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#salinity-pills .seg-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); simState.nacl = b.dataset.nacl; updateSimulator();
  }));
  initTradeoffScrub();

  ['ow-cl', 'ow-ph', 'ow-t', 'ow-j'].forEach((id) => {
    document.getElementById(id).addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      if (id === 'ow-cl') owState.cl = val;
      if (id === 'ow-ph') owState.ph = val;
      if (id === 'ow-t') owState.t = val;
      if (id === 'ow-j') owState.j = val;
      updateOperatingWindow();
    });
  });
  initSurfaceInteraction();

  document.querySelectorAll('#pilot-j-pills .seg-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#pilot-j-pills .seg-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); pilotState.j = b.dataset.j; updatePilotAndTEA();
  }));
  document.querySelectorAll('#pilot-power-pills .seg-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#pilot-power-pills .seg-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); pilotState.power = b.dataset.power;
    if (b.dataset.power === 're') { pilotState.ep = 0.00; pilotState.h2p = 20; pilotState.cf = 0.008; }
    else { pilotState.ep = 0.50; pilotState.h2p = 10; pilotState.cf = 0.5366; }
    document.getElementById('tea-ep').value = pilotState.ep;
    document.getElementById('tea-h2p').value = pilotState.h2p;
    document.getElementById('tea-cf').value = pilotState.cf;
    updatePilotAndTEA();
  }));
  document.getElementById('tea-ep').addEventListener('input', (e) => { pilotState.ep = parseFloat(e.target.value); updatePilotAndTEA(); });
  document.getElementById('tea-h2p').addEventListener('input', (e) => { pilotState.h2p = parseFloat(e.target.value); updatePilotAndTEA(); });
  document.getElementById('tea-cf').addEventListener('input', (e) => { pilotState.cf = parseFloat(e.target.value); updatePilotAndTEA(); });
  initBenchmarkHover();

  document.querySelectorAll('#si-filter-pills .seg-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#si-filter-pills .seg-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); renderSIGrid(b.dataset.cat);
  }));
  document.querySelectorAll('#si-table-tabs .tab-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#si-table-tabs .tab-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    document.querySelectorAll('.si-table-pane').forEach((p) => p.classList.remove('active'));
    document.getElementById(`sitbl-${b.dataset.sitbl}`).classList.add('active');
  }));
  document.querySelectorAll('#table-s10 .sortable-th').forEach((th) => th.addEventListener('click', () => {
    const key = th.dataset.sort;
    s10Sort = { key, asc: s10Sort.key === key ? !s10Sort.asc : true };
    renderTableS10();
  }));

  const copyBtn = document.getElementById('copy-bib-btn');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('bibtex-text').textContent);
      copyBtn.textContent = 'Copied';
      setTimeout(() => (copyBtn.textContent = 'Copy'), 1500);
    } catch { copyBtn.textContent = 'Copy'; }
  });

  renderFigure(1);
  updateLoupeButtonText();
  updateSimulator();
  requestAnimationFrame(drawReactorFrame);
  updateOperatingWindow();
  initRidge();
  updatePilotAndTEA();
  renderSIGrid('all');
  renderTableS10();
  initScrollSpy();
});
