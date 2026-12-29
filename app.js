/* ==========================================================================
   High-Craft Distill-Style Scientific Companion — Asymmetric Electrolysis
   Synchronized HiDPI canvases, smooth preset tweening, electrode radar,
   interactive break-even cost curve, and exact SI accounting equations.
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
    toc_h: 'Contents', toc_abs: 'Abstract', toc_story: 'Story Walkthrough', toc_sim: '1. Asymmetric Mechanism', toc_fig: '2. Main Figures (1–6)',
    toc_mv: '3. Experimental Data &amp; Window', toc_pilot: '4. 2 kW Pilot &amp; TEA', toc_si: '5. Supplementary &amp; SEM', toc_meth: 'Methods &amp; Citation',
    abs_h: 'Abstract',
    story_h: 'Guided Story: From Chloride Competition to 2 kW Pilot',
    story_p: 'Scroll naturally through the four mechanistic milestones below (or click any step) — the figure on the left transitions automatically to match each stage of the discovery.',
    pl_h: 'Interactive Experimental Data Explorer (Exact Table S8, Plotly.js)',
    pl_p: 'Select any of the 7 experimental series below to inspect real triplicate-mean measurements (hover, box-zoom, toggle traces, or export CSV).',
    sem_h: 'Before / After 60 h Electrolysis SEM Comparison (Drag Curtain)',
    sem_p: 'Drag the vertical divider left or right to directly inspect electrode surface integrity before and after five 12 h cycles.',
    sim_h: '1. Geometric Transport–Ohmic Balance',
    sim_p: 'Retaining Cl<sup>&minus;</sup> in the anolyte preserves low ohmic resistance and drives indirect organic mineralization, while tuning macroscopic electrode asymmetry (S<sub>a/c</sub>) and 3D mesh architecture governs cathodic OCl<sup>&minus;</sup> accessibility. Click a regime preset below, drag any parameter, or scrub directly across the COMSOL trade-off plot (Figs. 4–5).',
    preset_lbl: 'Regime presets:',
    c_sac: 'Area ratio (S<sub>a/c</sub>)', c_j: 'Current density (j)', c_mesh: 'Cathode geometry', c_nacl: 'Salinity regime',
    m_fe: 'Simulated FE<sub>HER</sub>', m_rohm: 'Total resistance R<sub>ohm,total</sub>', m_rcath: 'Catholyte resistance R<sub>catholyte</sub>', m_efield: 'Peak electric field |E|',
    fig_h: '2. Main Manuscript Figures',
    fig_p: 'Inspect Figures 1–6 at full resolution. Toggle the 2.5&times; optical magnifier to read fine axis scales and spectra inline, click any figure for fullscreen zoom, or select individual panels below.',
    btn_full: 'Fullscreen', panel_lbl: 'Panel breakdown:',
    mv_h: '3. Operating Window, Multivariate &amp; Electrode Screening',
    mv_p: 'Principal component analysis across 69 run-level records captures 93.49% of total variance (PC1 = 73.29%, PC2 = 20.19%). Drag directly on the 2D contour surface, click Ridge drivers to animate their effect, or compare all four stable electrode pairs on the interactive radar chart (Figs. 2–3, Table S7).',
    surf_h: 'Interactive PC1 Response Surface (Cl<sup>&minus;</sup> &times; Phenol, Fig. 3c)',
    surf_p: 'Click or drag directly on the contour map to probe salinity and organic loading.',
    ridge_h: 'Standardized Ridge Regression Drivers (Fig. 3d)',
    ridge_p: '&alpha; = 2.69, in-sample R&sup2; = 0.9942. Click any driver to inspect its role and demonstrate its shift on the contour map above.',
    radar_h: 'Interactive Electrode Pair Radar (Table S7 · Fig. S5)',
    radar_p: 'Toggle electrode pairs on/off or hover vertices to compare exact 120 min performance across 6 normalized metrics.',
    pilot_h: '4. 8 L / 2 kW Pilot Validation &amp; Economic Sensitivity',
    pilot_p: 'Validated over 100 h of repeated-batch electrolysis on conditioned Qinghai oilfield produced water (80 &deg;C, S<sub>a/c</sub> = 2.0, 10-mesh SS) within an electrolysis-only accounting boundary (Fig. 6).',
    scen_j: 'Current density:', scen_p: 'Scenario preset:',
    be_h: 'Live Break-Even Cost Curve (Drag to Scrub Power Price)',
    be_p: 'Shaded zone marks net-negative-cost H<sub>2</sub> production where H<sub>2</sub> credit exceeds electricity cost.',
    bench_h: 'Interactive Literature Benchmark (Fig. 6f, Table S10)',
    bench_p: 'Hover any marker for citation, wastewater matrix, electricity demand, and cost.',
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
    toc_h: '目录', toc_abs: '摘要', toc_story: '故事线导读', toc_sim: '1. 非对称传质机理', toc_fig: '2. 主文图集 (1–6)',
    toc_mv: '3. 真实实验图与操作窗口', toc_pilot: '4. 2 kW 中试与经济性', toc_si: '5. 补充材料与 SEM 对比', toc_meth: '方法与引用',
    abs_h: '摘要 (Abstract)',
    story_h: '滚动叙事导读：从活性氯竞争到 2 kW 中试验证',
    story_p: '顺着右侧四步研究主线自然向下滚动（或直接点击任意步骤），左侧主图将自动切换并对应每一阶段的核心发现。',
    pl_h: '真实实验曲线交互浏览器（Table S8 原数据 · Plotly.js）',
    pl_p: '切换全部 7 组实验条件，支持悬停读数、框选局部放大、开关单条曲线及一键导出 CSV 原始数据表。',
    sem_h: '电解前后 60 h 电极 SEM 形貌对比滑帘（左右拖动）',
    sem_p: '按住中间竖线左右拖动，直观对比 2205 不锈钢阴极与 Ti/Ti₄O₇ 阳极在 5 轮 12 h 循环前后的表面完整性。',
    sim_h: '1. 几何调控的传质—欧姆平衡',
    sim_p: '点击下方典型工况预设即可平滑过渡演示，或自由拖动滑块与右侧 COMSOL 权衡曲线，直观观察宏观面积比 (S<sub>a/c</sub>) 与 3D 网孔如何平衡 OCl<sup>&minus;</sup> 抑制与欧姆电阻（Figs. 4–5）。',
    preset_lbl: '工况预设（平滑动画切换）：',
    c_sac: '面积比 (S<sub>a/c</sub>)', c_j: '电流密度 (j)', c_mesh: '阴极结构', c_nacl: '盐度区间',
    m_fe: '模拟 FE<sub>HER</sub>', m_rohm: '总溶液电阻 R<sub>ohm,total</sub>', m_rcath: '阴极室电阻 R<sub>catholyte</sub>', m_efield: '峰值电场强度 |E|',
    fig_h: '2. 论文主图 (Figures 1–6)',
    fig_p: '浏览全部 6 张高清主图。可开启 2.5&times; 光学放大镜悬停细查坐标轴与谱峰，点击全屏缩放，或在下方切换分图解读。',
    btn_full: '全屏查看', panel_lbl: '分图导读：',
    mv_h: '3. 操作窗口响应面、岭回归与电极雷达对比',
    mv_p: '基于 69 组实验记录的主成分分析解释了 93.49% 总方差。可直接在 2D 等高线图上拖动探索、点击岭回归因子联动演示其效应，并在右侧雷达图上自由勾选对比 4 组电极对（Figs. 2–3, Table S7）。',
    surf_h: '交互式 PC1 响应面等高线 (Cl<sup>&minus;</sup> &times; Phenol, Fig. 3c)',
    surf_p: '直接在等高线图上点击或拖动准星，实时观察盐度、苯酚浓度与温度的影响。',
    ridge_h: '标准化岭回归特征重要性 (Fig. 3d)',
    ridge_p: '&alpha; = 2.69，R&sup2; = 0.9942。点击任意驱动项可自动联动上方等高线图演示其方向性效应。',
    radar_h: '交互式电极对多维性能雷达图 (Table S7 · Fig. S5)',
    radar_p: '点击按钮开关任意电极对，悬停顶点查看 120 min 电解的精确数值对比。',
    pilot_h: '4. 8 L / 2 kW 中试验证与技术经济盈亏曲线',
    pilot_p: '80 &deg;C 下对青海油田采出水连续运行 100 h 验证（S<sub>a/c</sub> = 2.0, 10-mesh SS），在纯电解系统边界内核算能耗、成本与碳排（Fig. 6）。',
    scen_j: '电流密度：', scen_p: '情景预设：',
    be_h: '实时盈亏平衡成本曲线（直接在图上拖动调节电价）',
    be_p: '下方淡绿阴影区代表副产绿氢收益超过电费支出的“负成本盈利区”。',
    bench_h: '交互式文献对标散点图 (Fig. 6f, Table S10)',
    bench_p: '悬停任意数据点查看文献来源、废水类型、电耗与成本。',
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

function prepHiDPI(canvas, logicalW, logicalH) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  const tw = Math.round(logicalW * dpr), th = Math.round(logicalH * dpr);
  if (canvas.width !== tw || canvas.height !== th) { canvas.width = tw; canvas.height = th; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

function showTooltip(x, y, html) {
  const tt = document.getElementById('chart-tooltip');
  tt.innerHTML = html;
  tt.style.display = 'block';
  tt.style.left = `${Math.min(window.innerWidth - 290, x + 14)}px`;
  tt.style.top = `${Math.max(10, y - 14)}px`;
}
function hideTooltip() { document.getElementById('chart-tooltip').style.display = 'none'; }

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

const FIG_SI_LINKS = {
  1: [{ id: 'Fig. S34', label: '2 kW Pilot Unit Photos (Fig. S34)', img: 'assets/si/figS34.png' }],
  2: [
    { id: 'Fig. S2', label: 'Counter-Electrode LSV (Fig. S2)', img: 'assets/si/figS2.png' },
    { id: 'Fig. S5', label: '8-Metric Radar (Fig. S5)', img: 'assets/si/figS5.png' },
    { id: 'Fig. S7', label: 'Ni₃O₂(OH)₄ Corrosion XRD (Fig. S7)', img: 'assets/si/figS7.png' },
    { id: 'Fig. S9', label: 'Post-60 h SS Cathode SEM (Fig. S9)', img: 'assets/si/figS9.png' }
  ],
  3: [
    { id: 'Fig. S20', label: 'PCA & Correlation Diagnostics (Fig. S20)', img: 'assets/si/figS20.png' },
    { id: 'Fig. S21', label: 'Ridge CV Diagnostics (Fig. S21)', img: 'assets/si/figS21.png' }
  ],
  4: [{ id: 'Fig. S22', label: 'LC-MS Phenol Pathways (Fig. S22)', img: 'assets/si/figS22.png' }],
  5: [
    { id: 'Fig. S23', label: '3D COMSOL Geometries (Fig. S23)', img: 'assets/si/figS23.png' },
    { id: 'Fig. S26', label: 'Cathodic OCl⁻ Normal Flux (Fig. S26)', img: 'assets/si/figS26.png' },
    { id: 'Fig. S32', label: 'Mesh Gap OCl⁻ Map (Fig. S32)', img: 'assets/si/figS32.png' }
  ],
  6: [
    { id: 'Fig. S34', label: 'Containerized 2 kW Pilot (Fig. S34)', img: 'assets/si/figS34.png' },
    { id: 'Fig. S36', label: 'Salt-Boundary Perturbation (Fig. S36)', img: 'assets/si/figS36.png' }
  ]
};

function renderFigure(figId) {
  activeFig = figId;
  const f = FIGURES[figId];
  document.querySelectorAll('#fig-tabs .tab-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.fig) === figId));
  const img = document.getElementById('fig-img');
  img.src = f.img; img.alt = f.heading;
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

  // Linked SI Evidence Hotspots
  const bar = document.getElementById('si-links-bar');
  bar.innerHTML = '';
  const links = FIG_SI_LINKS[figId] || [];
  if (links.length) {
    const lbl = document.createElement('span');
    lbl.className = 'panel-strip-lbl';
    lbl.textContent = currentLang === 'zh' ? '关联补充证据：' : 'Linked SI Evidence:';
    bar.appendChild(lbl);
    links.forEach((lk) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'si-link-chip';
      chip.textContent = `${lk.label} ↗`;
      chip.addEventListener('click', () => openLightboxWith(lk.img, lk.label));
      bar.appendChild(chip);
    });
  }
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
    const rect = img.getBoundingClientRect(), sRect = stage.getBoundingClientRect();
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

// --- 2. Synchronized HiDPI Reactor + Dual-Axis COMSOL Trade-Off Plot ---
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

function computeSimAt(sac, j, mesh, nacl) {
  const mod = MESH_MOD[mesh];
  const rohm = Math.max(0.20, lerpCurve(sac, PLATE_ROHM) + mod.rohm);
  const rcath = Math.max(0.09, lerpCurve(sac, PLATE_RCATH) + mod.rcath);
  const efield = lerpCurve(sac, EFIELD) * mod.eScale * (0.65 + (j / 50) * 0.35);
  const jPenalty = nacl === 'high' ? Math.max(0, (j - 50) * 0.032) : Math.max(0, (j - 50) * 0.012);
  const fe = Math.max(85, Math.min(99.2, (nacl === 'high' ? lerpCurve(sac, FE_HIGH) : lerpCurve(sac, FE_LOW)) + mod.fe - jPenalty));
  return { rohm, rcath, efield, fe, mod };
}

function drawTradeoffCanvas() {
  const canvas = document.getElementById('tradeoff-canvas');
  if (!canvas) return;
  const W = 400, H = 195;
  const ctx = prepHiDPI(canvas, W, H);
  const pad = { l: 42, r: 44, t: 24, b: 36 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);

  // Shaded balanced window (S_a/c = 1.75 to 2.25)
  const xWin0 = pad.l + ((1.75 - 0.75) / 2.25) * pw;
  const xWin1 = pad.l + ((2.25 - 0.75) / 2.25) * pw;
  ctx.fillStyle = 'rgba(19, 60, 104, 0.065)';
  ctx.fillRect(xWin0, pad.t, xWin1 - xWin0, ph);
  ctx.font = '700 9.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#133c68';
  ctx.textAlign = 'center';
  ctx.fillText('Optimal Sₐ/c ≈ 2', (xWin0 + xWin1) / 2, pad.t - 6);

  // Grid & axes
  ctx.strokeStyle = '#e6e2dc';
  ctx.lineWidth = 1;
  [0.25, 0.5, 0.75].forEach((f) => {
    const y = pad.t + ph * f;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
  });
  ctx.strokeStyle = '#a8a29e';
  ctx.strokeRect(pad.l, pad.t, pw, ph);

  const mapX = (s) => pad.l + ((s - 0.75) / 2.25) * pw;
  const mapFeY = (fe) => pad.t + ph - ((fe - 90) / 10) * ph;
  const mapRY = (r) => pad.t + ph - ((r - 0.20) / 0.24) * ph;

  // Plot FE_HER curve (teal, left axis 90-100%)
  ctx.strokeStyle = '#0d766e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 45; i++) {
    const s = 0.75 + (i / 45) * 2.25;
    const { fe } = computeSimAt(s, simState.j, simState.mesh, simState.nacl);
    const x = mapX(s), y = Math.max(pad.t, Math.min(pad.t + ph, mapFeY(fe)));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Plot R_ohm,total curve (navy, right axis 0.20-0.44 Ohm)
  ctx.strokeStyle = '#133c68';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 45; i++) {
    const s = 0.75 + (i / 45) * 2.25;
    const { rohm } = computeSimAt(s, simState.j, simState.mesh, simState.nacl);
    const x = mapX(s), y = Math.max(pad.t, Math.min(pad.t + ph, mapRY(rohm)));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Active vertical scrub cursor + dots
  const cur = computeSimAt(simState.sac, simState.j, simState.mesh, simState.nacl);
  const cx = mapX(simState.sac);
  ctx.save();
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = '#1a1918';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx, pad.t); ctx.lineTo(cx, pad.t + ph); ctx.stroke();
  ctx.restore();

  const feY = Math.max(pad.t, Math.min(pad.t + ph, mapFeY(cur.fe)));
  const rY = Math.max(pad.t, Math.min(pad.t + ph, mapRY(cur.rohm)));
  [[feY, '#0d766e'], [rY, '#133c68']].forEach(([y, col]) => {
    ctx.fillStyle = col;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(cx, y, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });

  // Axis labels
  ctx.font = '400 10px "Times New Roman", Times, serif';
  ctx.fillStyle = '#0d766e'; ctx.textAlign = 'right';
  [90, 95, 100].forEach((v) => ctx.fillText(`${v}%`, pad.l - 5, mapFeY(v) + 3));
  ctx.fillStyle = '#133c68'; ctx.textAlign = 'left';
  [0.20, 0.32, 0.44].forEach((v) => ctx.fillText(`${v.toFixed(2)}Ω`, pad.l + pw + 5, mapRY(v) + 3));

  ctx.fillStyle = '#57534e'; ctx.textAlign = 'center';
  [0.75, 1.0, 1.5, 2.0, 3.0].forEach((v) => ctx.fillText(String(v), mapX(v), pad.t + ph + 13));
  ctx.font = '700 10.5px "Times New Roman", Times, serif';
  ctx.fillText('Area ratio Sₐ/c (drag to scrub) · FE_HER (teal) vs R_ohm (navy)', pad.l + pw / 2, H - 6);
}

function updateSimulator() {
  const { sac, j, mesh, nacl } = simState;
  const { rohm, rcath, efield, fe, mod } = computeSimAt(sac, j, mesh, nacl);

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

  drawTradeoffCanvas();
}

// Smooth animated preset transition (Distill feel!)
function animateSimTo(targetSac, targetMesh) {
  simState.mesh = targetMesh;
  document.querySelectorAll('#mesh-pills .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.mesh === targetMesh));
  const startSac = simState.sac;
  const startTime = performance.now();
  const dur = 380;
  function step(now) {
    const t = Math.min(1, (now - startTime) / dur);
    const ease = 1 - Math.pow(1 - t, 3);
    simState.sac = Math.round((startSac + (targetSac - startSac) * ease) * 20) / 20;
    document.getElementById('sac-slider').value = simState.sac.toFixed(2);
    updateSimulator();
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Reactor Particle Animation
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
  const W = 560, H = 278;
  const ctx = prepHiDPI(canvas, W, H);
  const { sac, j, mesh, nacl } = simState;
  const { fe } = computeSimAt(sac, j, mesh, nacl);
  if (simState.running) animTick += 0.04;

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(20, 24, 520, 214);
  ctx.fillStyle = '#fbfaf8'; ctx.fillRect(21, 25, 259, 212);
  ctx.strokeStyle = '#d4cfc7'; ctx.lineWidth = 1.1; ctx.strokeRect(20, 24, 520, 214);

  ctx.save(); ctx.setLineDash([5, 3]); ctx.strokeStyle = '#78716c'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(280, 24); ctx.lineTo(280, 238); ctx.stroke(); ctx.restore();

  const anodeTop = 58, anodeH = 148, midY = anodeTop + anodeH / 2;
  const cathH = Math.max(44, Math.min(168, anodeH / sac));
  const cathY = midY - cathH / 2;
  const cathX = 468, cathW = mesh === 'plate' ? 14 : 18;

  const depR = 18 + sac * 18;
  const grad = ctx.createRadialGradient(cathX, midY, 4, cathX, midY, depR + 30);
  grad.addColorStop(0, 'rgba(13, 118, 110, 0.09)');
  grad.addColorStop(1, 'rgba(13, 118, 110, 0)');
  ctx.fillStyle = grad; ctx.fillRect(284, 26, 254, 210);

  for (let i = 0; i < 7; i++) {
    const f = i / 6, y1 = anodeTop + 8 + f * (anodeH - 16), y2 = cathY + 5 + f * (cathH - 10);
    const isEdge = sac > 2.25 && (i === 0 || i === 6);
    ctx.save(); ctx.setLineDash([3, 3]);
    ctx.strokeStyle = isEdge ? '#9f1239' : '#a8a29e';
    ctx.lineWidth = isEdge ? 1.5 : 1;
    ctx.beginPath(); ctx.moveTo(78, y1); ctx.bezierCurveTo(215, y1, 345, y2, cathX, y2); ctx.stroke();
    ctx.restore();
  }

  const activeOcl = nacl === 'low' ? 4 : Math.round(7 + (3.2 - sac) * 5.5);
  const stopX = cathX - (sac >= 1.9 ? 38 + (sac - 1.9) * 26 : 6);
  for (let i = 0; i < Math.min(oclParticles.length, activeOcl); i++) {
    const p = oclParticles[i];
    if (simState.running) {
      p.x += p.vx * (0.45 + j / 120);
      p.y -= 0.22;
      if (p.y < 52 || p.x > stopX) { p.x = 286 + Math.random() * 60; p.y = 195 + Math.random() * 20; }
    }
    const alpha = Math.max(0.22, 1 - (p.x - 284) / (cathX - 280));
    ctx.fillStyle = `rgba(184, 81, 26, ${alpha.toFixed(2)})`;
    ctx.beginPath(); ctx.arc(p.x, p.y, 2.3, 0, Math.PI * 2); ctx.fill();
  }

  ctx.fillStyle = '#133c68'; ctx.fillRect(64, anodeTop, 14, anodeH);
  ctx.fillStyle = mesh === 'plate' ? '#1a1918' : '#f4f2ee';
  ctx.fillRect(cathX, cathY, cathW, cathH);
  ctx.strokeStyle = '#1a1918'; ctx.lineWidth = 1.5; ctx.strokeRect(cathX, cathY, cathW, cathH);
  if (mesh !== 'plate') {
    const step = mesh === '4' ? 16 : mesh === '10' ? 9 : 5;
    ctx.strokeStyle = '#44403c'; ctx.lineWidth = 0.9;
    for (let y = cathY + step; y < cathY + cathH - 2; y += step) {
      ctx.beginPath(); ctx.moveTo(cathX, y); ctx.lineTo(cathX + cathW, y); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(cathX + cathW / 2, cathY); ctx.lineTo(cathX + cathW / 2, cathY + cathH); ctx.stroke();
  }

  const activeH2 = Math.max(8, Math.min(h2Bubbles.length, Math.round(6 + (j / 100) * 18 + (fe - 90) * 0.5)));
  const topCutoff = 52;
  const meshVentFactor = mesh === 'plate' ? 0.82 : mesh === '10' ? 1.18 : mesh === '4' ? 1.08 : 0.95;

  for (let i = 0; i < activeH2; i++) {
    const b = h2Bubbles[i];
    const isBackVented = mesh !== 'plate' && b.side === 'back';
    if (simState.running) {
      b.y -= (0.28 + 0.19 * Math.pow(b.r, 1.35)) * (0.75 + j / 160) * meshVentFactor;
      b.x += (isBackVented ? 0.14 : -0.10) + Math.sin(animTick * 1.4 + b.phase) * 0.12;
      if (b.y < topCutoff || b.x < cathX - 38 || b.x > cathX + cathW + 34) {
        b.y = cathY + 4 + Math.random() * Math.max(10, cathH - 8);
        b.r = 1.3 + Math.random() * (mesh === 'plate' ? 2.1 : 1.6);
        b.x = isBackVented ? cathX + cathW + 2 + Math.random() * 5 : cathX - 2 - Math.random() * 4;
      }
    }
    const fadeTop = Math.max(0, Math.min(1, (b.y - topCutoff) / 22));
    ctx.strokeStyle = `rgba(13, 118, 110, ${(0.88 * fadeTop).toFixed(2)})`;
    ctx.fillStyle = `rgba(240, 253, 250, ${(0.5 * fadeTop).toFixed(2)})`;
    ctx.lineWidth = 1.05;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#1a1918'; ctx.textAlign = 'center';
  ctx.fillText('Ti/Ti₄O₇ anode (+)', 71, 42);
  ctx.fillText(`${MESH_MOD[mesh].label} (−)`, 476, 42);

  ctx.font = '400 10.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#78716c';
  ctx.fillText('18.0 cm²', 71, 228);
  ctx.fillText(`${(18 / sac).toFixed(1)} cm²`, 476, 228);
  ctx.fillText('Nafion 117 membrane (10 mm gap) · Qualitative schematic (COMSOL trends)', 280, 258);
  ctx.fillStyle = '#57534e';
  ctx.fillText('Anolyte ↑ (15 mL/min)', 180, 228);
  ctx.fillText('Catholyte ↑ (OCl⁻ ● · H₂ ○)', 364, 228);

  requestAnimationFrame(drawReactorFrame);
}

function initTradeoffScrub() {
  const canvas = document.getElementById('tradeoff-canvas');
  let dragging = false;
  function scrub(e) {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 400;
    const t = Math.max(0, Math.min(1, (x - 42) / (400 - 42 - 44)));
    simState.sac = Math.round((0.75 + t * 2.25) * 20) / 20;
    document.getElementById('sac-slider').value = simState.sac.toFixed(2);
    updateSimulator();
  }
  canvas.addEventListener('mousedown', (e) => { dragging = true; scrub(e); });
  window.addEventListener('mousemove', (e) => { if (dragging) scrub(e); });
  window.addEventListener('mouseup', () => { dragging = false; });
}

// --- 3. 2D Contour Surface + Linked Ridge Drivers + Interactive Electrode Radar ---
const owState = { cl: 2.0, ph: 800, t: 80, j: 50 };

function evalOperatingModel(cl, ph, temp, j) {
  const nCl = (cl - 0.25) / 1.75, nPh = (ph - 50) / 750, nT = (temp - 20) / 60, nJ = (j - 30) / 70;
  const pc1 = -0.65 + 2.75 * nCl + 1.55 * nCl * nPh + 0.95 * nPh * nT + 0.92 * nT + 0.45 * nPh - 0.38 * nJ * nCl;
  const volt = Math.max(3.10, 10.07 - 4.92 * Math.pow(nCl, 0.58) - 1.39 * nT + 1.40 * (nJ - 0.2857));
  const toc = Math.max(58, Math.min(99.2, 79.2 + 5.8 * nCl - 5.4 * nPh + 15.0 * nT + 2.6 * (nJ - 0.2857)));
  return { pc1, volt, toc };
}

function colormapDistill(norm) {
  const t = Math.max(0, Math.min(1, norm));
  return `rgb(${Math.round(251 - 232 * Math.pow(t, 0.85))},${Math.round(249 - 189 * Math.pow(t, 1.05))},${Math.round(244 - 140 * Math.pow(t, 1.15))})`;
}

function drawSurfaceCanvas() {
  const canvas = document.getElementById('surface-canvas');
  if (!canvas) return;
  const W = 460, H = 285;
  const ctx = prepHiDPI(canvas, W, H);
  const pad = { l: 54, r: 54, t: 18, b: 42 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);
  const cols = 64, rows = 44, cw = pw / cols, ch = ph / rows, grid = [];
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

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)'; ctx.lineWidth = 0.9;
  [0, 1, 2, 3, 4, 5].forEach((lv) => {
    ctx.beginPath();
    for (let i = 0; i < cols - 1; i++) {
      for (let k = 0; k < rows - 1; k++) {
        const v00 = grid[i][k], v10 = grid[i + 1][k], v01 = grid[i][k + 1];
        if ((v00 < lv && v10 >= lv) || (v00 >= lv && v10 < lv)) {
          const x = pad.l + (i + (lv - v00) / (v10 - v00)) * cw, y = pad.t + ph - (k + 0.5) * ch;
          ctx.moveTo(x, y - ch * 0.45); ctx.lineTo(x, y + ch * 0.45);
        }
        if ((v00 < lv && v01 >= lv) || (v00 >= lv && v01 < lv)) {
          const x = pad.l + (i + 0.5) * cw, y = pad.t + ph - (k + (lv - v00) / (v01 - v00)) * ch;
          ctx.moveTo(x - cw * 0.45, y); ctx.lineTo(x + cw * 0.45, y);
        }
      }
    }
    ctx.stroke();
  });

  ctx.strokeStyle = '#a8a29e'; ctx.strokeRect(pad.l, pad.t, pw, ph);
  ctx.fillStyle = '#57534e'; ctx.font = '400 11px "Times New Roman", Times, serif'; ctx.textAlign = 'center';
  [0.25, 0.75, 1.25, 1.75, 2.0].forEach((v) => ctx.fillText(v.toFixed(2), pad.l + ((v - 0.25) / 1.75) * pw, pad.t + ph + 15));
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillText('Initial Cl⁻ (mol L⁻¹)', pad.l + pw / 2, H - 8);

  ctx.font = '400 11px "Times New Roman", Times, serif'; ctx.textAlign = 'right';
  [50, 250, 450, 650, 800].forEach((v) => ctx.fillText(String(v), pad.l - 7, pad.t + ph - ((v - 50) / 750) * ph + 3));
  ctx.save(); ctx.translate(15, pad.t + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center';
  ctx.font = '700 11.5px "Times New Roman", Times, serif'; ctx.fillText('Initial Phenol (mg L⁻¹)', 0, 0); ctx.restore();

  const cbX = pad.l + pw + 12, cbW = 10;
  for (let y = 0; y < ph; y++) { ctx.fillStyle = colormapDistill(1 - y / ph); ctx.fillRect(cbX, pad.t + y, cbW, 1.5); }
  ctx.strokeStyle = '#a8a29e'; ctx.strokeRect(cbX, pad.t, cbW, ph);
  ctx.textAlign = 'left'; ctx.font = '400 10.5px "Times New Roman", Times, serif'; ctx.fillStyle = '#57534e';
  ctx.fillText('6', cbX + 14, pad.t + 6); ctx.fillText('2.5', cbX + 14, pad.t + ph / 2 + 3); ctx.fillText('-1', cbX + 14, pad.t + ph);

  const px = pad.l + ((owState.cl - 0.25) / 1.75) * pw;
  const py = pad.t + ph - ((owState.ph - 50) / 750) * ph;
  ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = '#1a1918';
  ctx.beginPath(); ctx.moveTo(px, pad.t); ctx.lineTo(px, pad.t + ph); ctx.moveTo(pad.l, py); ctx.lineTo(pad.l + pw, py); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#1a1918'; ctx.lineWidth = 2;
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

function animateOperatingTo(cl, ph, t, j) {
  const s0 = { ...owState }, t0 = performance.now(), dur = 360;
  function step(now) {
    const u = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - u, 3);
    owState.cl = Math.round((s0.cl + (cl - s0.cl) * e) * 20) / 20;
    owState.ph = Math.round((s0.ph + (ph - s0.ph) * e) / 25) * 25;
    owState.t = Math.round((s0.t + (t - s0.t) * e) / 5) * 5;
    owState.j = Math.round((s0.j + (j - s0.j) * e) / 5) * 5;
    document.getElementById('ow-cl').value = owState.cl;
    document.getElementById('ow-ph').value = owState.ph;
    document.getElementById('ow-t').value = owState.t;
    document.getElementById('ow-j').value = owState.j;
    updateOperatingWindow();
    if (u < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initSurfaceInteraction() {
  const canvas = document.getElementById('surface-canvas');
  let dragging = false;
  function pick(e) {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 460;
    const y = ((e.clientY - rect.top) / rect.height) * 285;
    const pad = { l: 54, r: 54, t: 18, b: 42 }, pw = 460 - pad.l - pad.r, ph = 285 - pad.t - pad.b;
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

const RIDGE = [
  { name: 'Cl⁻', val: 0.67, demo: [2.0, 200, 60, 50], desc: 'Strongest positive association (+0.67): elevated chloride boosts bulk conductivity, sharply lowering cell voltage and lifting PC1.' },
  { name: 'Cl⁻ × Phenol', val: 0.40, demo: [2.0, 800, 80, 50], desc: 'High organic loading consumes anodically generated RCS in the anolyte, channeling active chlorine into mineralization rather than cathodic crossover.' },
  { name: 'Phenol × T', val: 0.23, demo: [1.5, 800, 80, 50], desc: 'Higher temperature accelerates phenol mineralization kinetics at elevated organic loads.' },
  { name: 'T', val: 0.22, demo: [2.0, 800, 80, 50], desc: 'Heating from 20 °C to 80 °C drops cell voltage from 5.15 V to 3.76 V and raises TOC removal from 79.6% to 94.6%.' },
  { name: 'Sₐ/c × Cl⁻', val: 0.17, demo: [2.0, 400, 60, 50], desc: 'Positive geometric-salinity interaction (+0.17): confirms reactor asymmetry protects cathodic H₂ selectivity under chloride-rich conditions.' },
  { name: 'j × Cl⁻', val: -0.17, demo: [1.5, 200, 40, 100], desc: 'Negative rate-salinity penalty (−0.17): high current density (100 mA cm⁻²) in concentrated brines amplifies anodic chlorine generation and cathodic electron diversion.' },
  { name: 'Cl⁻ × T', val: 0.15, demo: [2.0, 400, 80, 50], desc: 'Combined salinity and temperature maximize ionic mobility and minimize IR drop.' },
  { name: 'Phenol', val: 0.14, demo: [1.0, 800, 60, 50], desc: 'Higher organic concentration increases anodic oxidant demand and mineralization current efficiency (MCE).' },
  { name: 'Mesh_10', val: 0.13, demo: [2.0, 800, 80, 50], desc: 'Open 10-mesh 2205 SS relieves current crowding without creating stagnant near-wire OCl⁻ reduction zones.' }
];

function initRidge() {
  const list = document.getElementById('ridge-list'), exp = document.getElementById('ridge-explain');
  function select(idx, doDemo) {
    const r = RIDGE[idx];
    list.querySelectorAll('.ridge-row').forEach((el, i) => el.classList.toggle('active', i === idx));
    exp.innerHTML = `<strong>${r.name} (${r.val > 0 ? '+' : ''}${r.val.toFixed(2)}):</strong> ${r.desc}`;
    if (doDemo && r.demo) animateOperatingTo(...r.demo);
  }
  RIDGE.forEach((r, idx) => {
    const row = document.createElement('div');
    row.className = 'ridge-row';
    const pos = r.val >= 0;
    const w = pos ? Math.min(72, (r.val / 0.70) * 70) : Math.min(24, (Math.abs(r.val) / 0.25) * 22);
    row.innerHTML = `<div class="ridge-name">${r.name}</div><div class="ridge-track"><div class="ridge-zero"></div><div class="ridge-bar ${pos ? 'pos' : 'neg'}" style="width:${w.toFixed(1)}%"></div></div><div class="ridge-val">${pos ? '+' : ''}${r.val.toFixed(2)}</div>`;
    row.addEventListener('click', () => select(idx, true));
    list.appendChild(row);
  });
  select(4, false);
}

// --- Interactive 6-Metric Electrode Radar (Exact Table S7 Data) ---
const RADAR_AXES = [
  { key: 'fe', label: 'FE_HER (%)', min: 78, max: 100 },
  { key: 'kh2', label: 'κ_H2 (mL/min)', min: 5.0, max: 7.0 },
  { key: 'eta', label: 'η_TOC (%)', min: 55, max: 72 },
  { key: 'mce', label: 'MCE (%)', min: 4.5, max: 6.5 },
  { key: 'ee', label: 'EE_total (%)', min: 9, max: 16.5 },
  { key: 'invEc', label: 'EC_TOC⁻¹', min: 0.3, max: 0.8 }
];

const ELECTRODE_PAIRS = [
  { id: 'tiss', name: 'Ti/Ti₄O₇ | SS', color: '#133c68', fill: 'rgba(19, 60, 104, 0.16)', on: true,
    vals: { fe: 96.64, kh2: 6.70, eta: 68.15, mce: 6.01, ee: 14.78, invEc: 1 / 1.50 }, rawEc: '1.50 kWh/g' },
  { id: 'titi', name: 'Ti/Ti₄O₇ | Ti', color: '#0d766e', fill: 'rgba(13, 118, 110, 0.12)', on: true,
    vals: { fe: 95.21, kh2: 6.67, eta: 61.85, mce: 5.24, ee: 10.40, invEc: 1 / 2.53 }, rawEc: '2.53 kWh/g' },
  { id: 'russ', name: 'Ti/RuO₂-IrO₂ | SS', color: '#b8511a', fill: 'rgba(184, 81, 26, 0.12)', on: true,
    vals: { fe: 82.56, kh2: 5.94, eta: 61.00, mce: 5.33, ee: 15.23, invEc: 1 / 1.40 }, rawEc: '1.40 kWh/g' },
  { id: 'ruti', name: 'Ti/RuO₂-IrO₂ | Ti', color: '#78716c', fill: 'rgba(120, 113, 108, 0.10)', on: false,
    vals: { fe: 86.61, kh2: 5.68, eta: 61.26, mce: 5.39, ee: 14.20, invEc: 1 / 1.57 }, rawEc: '1.57 kWh/g' }
];
let radarHitPoints = [];

function drawRadarCanvas() {
  const canvas = document.getElementById('radar-canvas');
  if (!canvas) return;
  const W = 420, H = 305;
  const ctx = prepHiDPI(canvas, W, H);
  const cx = W / 2, cy = H / 2 + 4, R = 104, N = RADAR_AXES.length;

  ctx.clearRect(0, 0, W, H);
  radarHitPoints = [];

  // Concentric hex grid
  [0.25, 0.5, 0.75, 1.0].forEach((f) => {
    ctx.strokeStyle = f === 1 ? '#a8a29e' : '#e6e2dc';
    ctx.lineWidth = f === 1 ? 1.1 : 0.9;
    ctx.beginPath();
    for (let i = 0; i <= N; i++) {
      const a = -Math.PI / 2 + (i % N) * (Math.PI * 2 / N);
      const x = cx + Math.cos(a) * R * f, y = cy + Math.sin(a) * R * f;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });

  // Spokes & Axis labels
  ctx.font = '700 10.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#44403c';
  RADAR_AXES.forEach((ax, i) => {
    const a = -Math.PI / 2 + i * (Math.PI * 2 / N);
    ctx.strokeStyle = '#e6e2dc'; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke();
    const lx = cx + Math.cos(a) * (R + 22), ly = cy + Math.sin(a) * (R + 18);
    ctx.textAlign = Math.abs(Math.cos(a)) < 0.2 ? 'center' : Math.cos(a) > 0 ? 'left' : 'right';
    ctx.fillText(ax.label, lx, ly + 3);
  });

  // Polygons
  ELECTRODE_PAIRS.forEach((pair) => {
    if (!pair.on) return;
    ctx.beginPath();
    const pts = [];
    RADAR_AXES.forEach((ax, i) => {
      const norm = Math.max(0.1, Math.min(1, (pair.vals[ax.key] - ax.min) / (ax.max - ax.min)));
      const a = -Math.PI / 2 + i * (Math.PI * 2 / N);
      const x = cx + Math.cos(a) * R * norm, y = cy + Math.sin(a) * R * norm;
      pts.push({ x, y, ax, pair });
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = pair.fill; ctx.fill();
    ctx.strokeStyle = pair.color; ctx.lineWidth = 2; ctx.stroke();

    pts.forEach((pt) => {
      ctx.fillStyle = pair.color; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      radarHitPoints.push(pt);
    });
  });
}

function initRadar() {
  const legend = document.getElementById('radar-legend');
  ELECTRODE_PAIRS.forEach((pair) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'radar-toggle' + (pair.on ? ' active' : '');
    btn.innerHTML = `<span class="radar-dot" style="background:${pair.color};"></span>${pair.name}`;
    btn.addEventListener('click', () => {
      pair.on = !pair.on;
      btn.classList.toggle('active', pair.on);
      drawRadarCanvas();
    });
    legend.appendChild(btn);
  });

  const canvas = document.getElementById('radar-canvas');
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 420;
    const my = ((e.clientY - rect.top) / rect.height) * 305;
    let hit = null;
    for (const pt of radarHitPoints) {
      if (Math.hypot(mx - pt.x, my - pt.y) <= 9) { hit = pt; break; }
    }
    if (hit) {
      canvas.style.cursor = 'pointer';
      const v = hit.ax.key === 'invEc' ? hit.pair.rawEc : hit.pair.vals[hit.ax.key];
      showTooltip(e.clientX, e.clientY, `<strong>${hit.pair.name}</strong><br/>${hit.ax.label}: <strong>${v}</strong>`);
    } else {
      canvas.style.cursor = 'default';
      hideTooltip();
    }
  });
  canvas.addEventListener('mouseleave', hideTooltip);
  drawRadarCanvas();
}

// --- 4. Pilot TEA + Live Break-Even Cost Curve + Literature Benchmark Scatter ---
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

function drawBreakevenCanvas() {
  const canvas = document.getElementById('breakeven-canvas');
  if (!canvas) return;
  const W = 460, H = 290;
  const ctx = prepHiDPI(canvas, W, H);
  const pad = { l: 54, r: 22, t: 22, b: 42 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);
  const minY = -15, maxY = 35;
  const mapX = (ep) => pad.l + ep * pw;
  const mapY = (c) => pad.t + ph - ((c - minY) / (maxY - minY)) * ph;

  // Shaded Net-Negative-Cost (Profit) Zone (< 0 RMB)
  const yZero = mapY(0);
  ctx.fillStyle = 'rgba(13, 118, 110, 0.08)';
  ctx.fillRect(pad.l, yZero, pw, pad.t + ph - yZero);
  ctx.font = '700 9.5px "Times New Roman", Times, serif';
  ctx.fillStyle = '#0d766e'; ctx.textAlign = 'right';
  ctx.fillText('Net-negative-cost (profit) zone', pad.l + pw - 6, pad.t + ph - 7);

  // Horizontal gridlines & Zero line
  ctx.strokeStyle = '#f4f2ee'; ctx.lineWidth = 1;
  [-10, 10, 20, 30].forEach((v) => {
    const y = mapY(v); ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
  });
  ctx.strokeStyle = '#0d766e'; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(pad.l, yZero); ctx.lineTo(pad.l + pw, yZero); ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = '#a8a29e'; ctx.strokeRect(pad.l, pad.t, pw, ph);

  // Plot 10 mA cm-2 (navy) and 50 mA cm-2 (sienna) lines
  [['10', '#133c68', '10 mA cm⁻²'], ['50', '#b8511a', '50 mA cm⁻²']].forEach(([key, col, lbl]) => {
    const d = PILOT[key];
    const y0 = mapY(d.grossKwh * 0 - d.h2KgPerKgToc * pilotState.h2p);
    const y1 = mapY(d.grossKwh * 1.0 - d.h2KgPerKgToc * pilotState.h2p);
    const isActive = pilotState.j === key;
    ctx.strokeStyle = col;
    ctx.lineWidth = isActive ? 2.4 : 1.4;
    ctx.beginPath(); ctx.moveTo(mapX(0), Math.max(pad.t, Math.min(pad.t + ph, y0))); ctx.lineTo(mapX(1), Math.max(pad.t, Math.min(pad.t + ph, y1))); ctx.stroke();

    // Break-even intersection dot on y=0
    const be = (d.h2KgPerKgToc * pilotState.h2p) / d.grossKwh;
    if (be >= 0 && be <= 1) {
      ctx.fillStyle = '#ffffff'; ctx.strokeStyle = col; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(mapX(be), yZero, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Current electricity price marker
    const curCost = d.grossKwh * pilotState.ep - d.h2KgPerKgToc * pilotState.h2p;
    const cy = Math.max(pad.t, Math.min(pad.t + ph, mapY(curCost)));
    ctx.fillStyle = col; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(mapX(pilotState.ep), cy, isActive ? 5 : 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  });

  // Draggable vertical cursor for current electricity price
  const cx = mapX(pilotState.ep);
  ctx.save(); ctx.setLineDash([2, 2]); ctx.strokeStyle = '#1a1918'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(cx, pad.t); ctx.lineTo(cx, pad.t + ph); ctx.stroke(); ctx.restore();

  // Axes & Legend
  ctx.font = '400 11px "Times New Roman", Times, serif'; ctx.fillStyle = '#57534e'; ctx.textAlign = 'center';
  [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1.0].forEach((v) => ctx.fillText(v.toFixed(1), mapX(v), pad.t + ph + 15));
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillText('Electricity price (RMB kWh⁻¹)', pad.l + pw / 2, H - 7);

  ctx.textAlign = 'right'; ctx.font = '400 11px "Times New Roman", Times, serif';
  [-10, 0, 10, 20, 30].forEach((v) => ctx.fillText(String(v), pad.l - 7, mapY(v) + 3));
  ctx.save(); ctx.translate(15, pad.t + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center';
  ctx.font = '700 11.5px "Times New Roman", Times, serif'; ctx.fillText('Net cost (RMB kg⁻¹ TOC)', 0, 0); ctx.restore();

  ctx.font = '700 10px "Times New Roman", Times, serif'; ctx.textAlign = 'left';
  ctx.fillStyle = '#133c68'; ctx.fillText('— 10 mA cm⁻²', pad.l + 8, pad.t + 14);
  ctx.fillStyle = '#b8511a'; ctx.fillText('— 50 mA cm⁻²', pad.l + 92, pad.t + 14);
}

function initBreakevenScrub() {
  const canvas = document.getElementById('breakeven-canvas');
  let dragging = false;
  function scrub(e) {
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 460;
    const ep = Math.max(0, Math.min(1, (x - 54) / (460 - 54 - 22)));
    pilotState.ep = Math.round(ep * 50) / 50;
    document.getElementById('tea-ep').value = pilotState.ep.toFixed(2);
    updatePilotAndTEA();
  }
  canvas.addEventListener('mousedown', (e) => { dragging = true; scrub(e); });
  window.addEventListener('mousemove', (e) => { if (dragging) scrub(e); });
  window.addEventListener('mouseup', () => { dragging = false; });
}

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
  document.getElementById('tea-calc-cost').innerHTML = `${netCost < 0 ? '&minus;' : ''}${Math.abs(netCost).toFixed(2)} RMB kg<sup>&minus;1</sup> TOC`;
  document.getElementById('tea-breakeven').innerHTML = `${breakEven.toFixed(2)} RMB kWh<sup>&minus;1</sup>`;

  drawBreakevenCanvas();
  drawBenchmarkPlot();
}

function drawBenchmarkPlot() {
  const canvas = document.getElementById('bench-canvas');
  if (!canvas) return;
  const W = 460, H = 290;
  const ctx = prepHiDPI(canvas, W, H);
  const pad = { l: 54, r: 20, t: 22, b: 42 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);
  benchHitPoints = [];

  ctx.strokeStyle = '#f4f2ee'; ctx.lineWidth = 1;
  [100, 200, 300].forEach((v) => {
    const y = pad.t + ph - (v / 350) * ph;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
  });
  ctx.strokeStyle = '#a8a29e'; ctx.strokeRect(pad.l, pad.t, pw, ph);

  ctx.fillStyle = '#57534e'; ctx.font = '400 11px "Times New Roman", Times, serif'; ctx.textAlign = 'center';
  [0, 40, 80, 120, 160, 180].forEach((v) => ctx.fillText(String(v), pad.l + (v / 180) * pw, pad.t + ph + 15));
  ctx.font = '700 11.5px "Times New Roman", Times, serif';
  ctx.fillText('Representative current density (mA cm⁻²)', pad.l + pw / 2, H - 7);

  ctx.textAlign = 'right'; ctx.font = '400 11px "Times New Roman", Times, serif';
  [0, 100, 200, 300, 350].forEach((v) => ctx.fillText(String(v), pad.l - 7, pad.t + ph - (v / 350) * ph + 3));
  ctx.save(); ctx.translate(15, pad.t + ph / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center';
  ctx.font = '700 11.5px "Times New Roman", Times, serif'; ctx.fillText('Electricity demand (kWh kg⁻¹ TOC)', 0, 0); ctx.restore();

  S10_ROWS.forEach((row) => {
    const x = pad.l + (row.j / 180) * pw, y = pad.t + ph - (row.ec / 350) * ph;
    const r = row.ours ? 6.8 : Math.max(4, Math.min(10, 3.4 + row.cost / 22));
    const isSel = row.ours && String(row.j) === pilotState.j;

    ctx.beginPath();
    if (row.ours) {
      ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath();
      ctx.fillStyle = isSel ? '#133c68' : '#1a1918'; ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.font = '700 10px "Times New Roman", Times, serif'; ctx.fillStyle = isSel ? '#133c68' : '#1a1918'; ctx.textAlign = 'left';
      ctx.fillText(row.tag, x + 9, y + 3);
    } else {
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(120, 113, 108, 0.28)'; ctx.fill();
      ctx.strokeStyle = '#57534e'; ctx.lineWidth = 1; ctx.stroke();
      if (row.tag) {
        ctx.font = '400 9.8px "Times New Roman", Times, serif'; ctx.fillStyle = '#78716c';
        ctx.textAlign = row.j > 125 ? 'right' : 'left';
        ctx.fillText(row.tag, row.j > 125 ? x - r - 4 : x + r + 4, y + 3);
      }
    }
    benchHitPoints.push({ x, y, r: r + 5, row });
  });
}

function initBenchmarkHover() {
  const canvas = document.getElementById('bench-canvas');
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 460;
    const my = ((e.clientY - rect.top) / rect.height) * 290;
    let hit = null;
    for (const pt of benchHitPoints) { if (Math.hypot(mx - pt.x, my - pt.y) <= pt.r) { hit = pt.row; break; } }
    if (hit) {
      canvas.style.cursor = 'pointer';
      showTooltip(e.clientX, e.clientY, `<strong>${hit.src}</strong><br/>${hit.ww} · ${hit.proc}<br/>j = ${hit.j} mA cm⁻² · EC = ${hit.ecTxt} kWh kg⁻¹ TOC<br/>Grid cost: ${hit.costTxt} RMB kg⁻¹ · CO₂: ${hit.co2Txt} kg kg⁻¹`);
    } else { canvas.style.cursor = 'default'; hideTooltip(); }
  });
  canvas.addEventListener('mouseleave', hideTooltip);
}

let s10Sort = { key: 'ec', asc: true };
function renderTableS10() {
  const tbody = document.getElementById('s10-tbody');
  const sorted = [...S10_ROWS].sort((a, b) => s10Sort.asc ? a[s10Sort.key] - b[s10Sort.key] : b[s10Sort.key] - a[s10Sort.key]);
  tbody.innerHTML = sorted.map((r) => `<tr class="${r.ours ? 'is-best' : ''}"><td>${r.src}</td><td>${r.ww}</td><td>${r.proc}</td><td class="num">${r.j}</td><td class="num">${r.ecTxt}</td><td class="num">${r.costTxt}</td><td class="num">${r.co2Txt}</td></tr>`).join('');
}

// --- 5. Supplementary Gallery + Lightbox + Scroll-Spy ---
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
    card.innerHTML = `<div class="si-thumb"><img src="${item.img}" alt="${item.id}" loading="lazy" /></div><div class="si-id">${item.id}</div><div class="si-title">${item.title}</div>`;
    card.addEventListener('click', () => openLightboxWith(item.img, `${item.id} | ${item.title}`));
    grid.appendChild(card);
  });
}

let lbZoom = 1;
function openLightboxWith(src, title) {
  lbZoom = 1;
  const img = document.getElementById('lb-img');
  img.src = src; img.style.transform = 'scale(1)';
  document.getElementById('lightbox-title').textContent = title;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); document.body.style.overflow = ''; }
function setZoom(z) { lbZoom = Math.max(0.75, Math.min(3, z)); document.getElementById('lb-img').style.transform = `scale(${lbZoom})`; }

function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('.art-section'));
  const tocLinks = Array.from(document.querySelectorAll('#toc-list a'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        tocLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-20% 0px -65% 0px' });
  sections.forEach((s) => observer.observe(s));
}

// --- 6. Scrollytelling, Exact Table S8 Plotly Explorer & SEM Curtain Slider ---
const STORY_STEPS = [
  { img: 'assets/figures/fig4.png', label: '<strong>Fig. 4</strong> · Salinity shifts oxidation from •OH (0.25 M) to mobile OCl⁻ (1.0 M NaCl), creating cathodic electron competition.' },
  { img: 'assets/figures/fig5.png', label: '<strong>Fig. 5</strong> · 3D COMSOL resolves the geometric trade-off between OCl⁻ exclusion and catholyte ohmic loss, peaking near Sₐ/c ≈ 2.' },
  { img: 'assets/si/figS32.png',    label: '<strong>Fig. S32</strong> · Open 10-mesh 2205 SS relieves edge current crowding while flushing H₂ bubbles without confined stagnant zones.' },
  { img: 'assets/figures/fig6.png', label: '<strong>Fig. 6</strong> · 8 L, 2 kW pilot sustains 95.55% / 90.23% FE_HER and 95.70%–99.17% TOC removal over 100 h on real Qinghai oilfield brine.' }
];

function initScrollytelling() {
  const steps = Array.from(document.querySelectorAll('#scrolly-steps .story-step'));
  const imgEl = document.getElementById('scrolly-img');
  const lblEl = document.getElementById('scrolly-label');
  let activeStep = 0;

  function setStep(idx) {
    activeStep = idx;
    const s = STORY_STEPS[idx];
    steps.forEach((el, i) => el.classList.toggle('active', i === idx));
    imgEl.style.opacity = '0.35';
    setTimeout(() => {
      imgEl.src = s.img;
      lblEl.innerHTML = s.label;
      imgEl.style.opacity = '1';
    }, 110);
  }

  steps.forEach((el, idx) => el.addEventListener('click', () => setStep(idx)));
  document.getElementById('scrolly-sticky').addEventListener('click', () => {
    const s = STORY_STEPS[activeStep];
    openLightboxWith(s.img, s.label.replace(/<[^>]+>/g, ''));
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setStep(Number(entry.target.dataset.step));
    });
  }, { rootMargin: '-32% 0px -48% 0px' });
  steps.forEach((el) => obs.observe(el));
}

// Verbatim Supplementary Table S8 Experimental Data (27 rows across 7 series)
const TABLE_S8 = {
  sac: {
    xTitle: 'Anode-to-Cathode Area Ratio (Sₐ/c)',
    x: ['0.75', '1.00', '1.50', '2.00', '3.00'],
    v: [9.59, 10.07, 10.94, 11.31, 12.63],
    eta: [67.81, 68.15, 73.09, 78.79, 76.67],
    fe: [96.71, 96.64, 97.00, 98.02, 97.86],
    ee: [15.52, 14.78, 13.69, 13.43, 11.98]
  },
  j: {
    xTitle: 'Current Density (mA cm⁻²)',
    x: ['30', '50', '70', '100'],
    v: [10.13, 11.31, 13.86, 15.99],
    eta: [71.29, 78.79, 82.35, 86.12],
    fe: [98.79, 98.02, 96.98, 97.72],
    ee: [15.48, 13.43, 10.70, 9.25]
  },
  ph: {
    xTitle: 'Initial pH',
    x: ['pH 3', 'pH ~6', 'pH 9', 'pH 11'],
    v: [11.23, 11.31, 11.41, 11.99],
    eta: [77.97, 78.79, 68.88, 68.63],
    fe: [98.14, 98.02, 98.18, 98.16],
    ee: [13.52, 13.43, 13.22, 12.59]
  },
  phenol: {
    xTitle: 'Initial Phenol Concentration (mg L⁻¹)',
    x: ['50', '100', '150', '200'],
    v: [12.59, 11.31, 11.26, 11.19],
    eta: [78.79, 67.99, 74.27, 76.34],
    fe: [97.34, 98.02, 98.08, 98.95],
    ee: [11.68, 13.43, 13.68, 14.09]
  },
  cl: {
    xTitle: 'Initial Cl⁻ Concentration (mol L⁻¹)',
    x: ['0.25', '0.50', '0.75', '1.00'],
    v: [11.31, 8.73, 7.18, 6.55],
    eta: [82.83, 78.79, 67.90, 64.39],
    fe: [98.02, 97.02, 91.66, 90.51],
    ee: [13.43, 17.11, 19.80, 21.48]
  },
  mesh: {
    xTitle: '2205 SS Mesh Architecture (Sₐ/c = 2)',
    x: ['4-Mesh', '10-Mesh', '20-Mesh'],
    v: [10.67, 9.70, 9.54],
    eta: [70.14, 72.03, 69.35],
    fe: [97.46, 97.14, 96.83],
    ee: [14.08, 15.46, 15.64]
  },
  temp: {
    xTitle: 'Temperature (2.0 M Cl⁻, 800 mg L⁻¹ phenol)',
    x: ['20 °C', '60 °C', '80 °C'],
    v: [5.15, 4.01, 3.76],
    eta: [79.56, 92.04, 94.58],
    fe: [85.82, 84.40, 79.08],
    ee: [36.85, 49.30, 51.04]
  }
};

function renderPlotlyS8(seriesKey = 'sac') {
  const el = document.getElementById('plotly-s8');
  if (!el || typeof Plotly === 'undefined') return;
  const s = TABLE_S8[seriesKey];
  const traces = [
    { x: s.x, y: s.fe, name: 'FE_HER (%)', type: 'scatter', mode: 'lines+markers', line: { color: '#0d766e', width: 2.2 }, marker: { size: 7 } },
    { x: s.x, y: s.eta, name: 'η_TOC (%)', type: 'scatter', mode: 'lines+markers', line: { color: '#133c68', width: 2.2 }, marker: { size: 7, symbol: 'square' } },
    { x: s.x, y: s.ee, name: 'EE_total (%)', type: 'scatter', mode: 'lines+markers', line: { color: '#78716c', width: 1.8, dash: 'dot' }, marker: { size: 6, symbol: 'diamond' } },
    { x: s.x, y: s.v, name: 'Cell Voltage (V)', yaxis: 'y2', type: 'scatter', mode: 'lines+markers', line: { color: '#b8511a', width: 2.2, dash: 'dash' }, marker: { size: 7, symbol: 'triangle-up' } }
  ];
  const layout = {
    font: { family: '"Times New Roman", Times, serif', size: 12.5, color: '#1a1918' },
    paper_bgcolor: '#ffffff', plot_bgcolor: '#ffffff',
    margin: { l: 56, r: 58, t: 22, b: 52 },
    hovermode: 'x unified',
    legend: { orientation: 'h', y: 1.14, x: 0 },
    xaxis: { title: s.xTitle, showgrid: false, linecolor: '#a8a29e' },
    yaxis: { title: 'Efficiency / Selectivity (%)', range: [0, 105], gridcolor: '#f4f2ee', linecolor: '#a8a29e' },
    yaxis2: { title: 'Average Cell Voltage (V)', overlaying: 'y', side: 'right', range: [0, 18], showgrid: false, linecolor: '#b8511a', titlefont: { color: '#b8511a' }, tickfont: { color: '#b8511a' } }
  };
  Plotly.newPlot(el, traces, layout, { responsive: true, displaylogo: false, modeBarButtonsToRemove: ['lasso2d', 'select2d'] });
}

function downloadTableS8CSV() {
  const rows = [['Series', 'Condition', 'Cell_Voltage_V', 'eta_TOC_pct', 'FE_HER_pct', 'EE_total_pct']];
  Object.entries(TABLE_S8).forEach(([k, s]) => {
    s.x.forEach((cond, i) => rows.push([k, cond, s.v[i], s.eta[i], s.fe[i], s.ee[i]]));
  });
  const csv = rows.map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Table_S8_Experimental_Metrics.csv';
  a.click();
}

function initCompareSlider() {
  const stage = document.getElementById('compare-stage');
  const overlay = document.getElementById('compare-overlay');
  const divider = document.getElementById('compare-divider');
  const handle = document.getElementById('compare-handle');
  let dragging = false;

  function setPct(pct) {
    const p = Math.max(4, Math.min(96, pct));
    overlay.style.width = `${p}%`;
    divider.style.left = `${p}%`;
    handle.style.left = `${p}%`;
  }
  function updateFromClientX(clientX) {
    const rect = stage.getBoundingClientRect();
    setPct(((clientX - rect.left) / rect.width) * 100);
  }
  stage.addEventListener('pointerdown', (e) => { dragging = true; stage.setPointerCapture(e.pointerId); updateFromClientX(e.clientX); });
  stage.addEventListener('pointermove', (e) => { if (dragging) updateFromClientX(e.clientX); });
  stage.addEventListener('pointerup', () => { dragging = false; });

  const SEM_PAIRS = {
    ss: {
      before: 'assets/si/figS8.png', after: 'assets/si/figS9.png',
      l: 'Before (Fresh · Fig. S8)', r: 'After 60 h (5 cycles · Fig. S9)',
      note: '2205 duplex SS cathode remains corrosion-free and structurally intact after five consecutive 12 h cycles (60 h total, 1.0 M NaCl, 400 mg L⁻¹ phenol, 50 mA cm⁻²).'
    },
    anode: {
      before: 'assets/si/figS10.png', after: 'assets/si/figS11.png',
      l: 'Before (Fresh · Fig. S10)', r: 'After 60 h (5 cycles · Fig. S11)',
      note: 'Ti/Ti₄O₇ anode exhibits only mild localized coating delamination above its conductive SnO₂-Sb interlayer after 60 h of continuous high-salinity cycling.'
    }
  };
  document.querySelectorAll('#sem-pair-pills .seg-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#sem-pair-pills .seg-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    const p = SEM_PAIRS[b.dataset.sem];
    document.getElementById('compare-before').src = p.before;
    document.getElementById('compare-after').src = p.after;
    document.getElementById('compare-tag-l').textContent = p.l;
    document.getElementById('compare-tag-r').textContent = p.r;
    document.getElementById('compare-note').textContent = p.note;
    setPct(50);
  }));
}

// --- Boot ---
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-en').addEventListener('click', () => applyLanguage('en'));
  document.getElementById('btn-zh').addEventListener('click', () => applyLanguage('zh'));

  // Presets with smooth tweening
  document.querySelectorAll('.preset-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.preset;
      if (p === 'low') animateSimTo(0.75, 'plate');
      if (p === 'opt') animateSimTo(2.00, '10');
      if (p === 'high') animateSimTo(3.00, 'plate');
      if (p === 'fine') animateSimTo(2.00, '20');
    });
  });

  document.querySelectorAll('#fig-tabs .tab-btn').forEach((b) => b.addEventListener('click', () => renderFigure(Number(b.dataset.fig))));
  document.getElementById('loupe-toggle').addEventListener('click', () => {
    loupeEnabled = !loupeEnabled; updateLoupeButtonText();
    if (!loupeEnabled) document.getElementById('loupe-lens').style.display = 'none';
  });
  document.getElementById('open-lb-btn').addEventListener('click', () => { const f = FIGURES[activeFig]; openLightboxWith(f.img, f.heading); });
  document.getElementById('fig-stage').addEventListener('click', () => { if (!loupeEnabled) { const f = FIGURES[activeFig]; openLightboxWith(f.img, f.heading); } });
  initLoupe();

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-zoom-in').addEventListener('click', () => setZoom(lbZoom + 0.35));
  document.getElementById('lb-zoom-out').addEventListener('click', () => setZoom(lbZoom - 0.35));
  document.getElementById('lb-zoom-reset').addEventListener('click', () => setZoom(1));
  document.getElementById('lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  document.getElementById('sac-slider').addEventListener('input', (e) => { simState.sac = parseFloat(e.target.value); updateSimulator(); });
  document.getElementById('sim-j-slider').addEventListener('input', (e) => { simState.j = parseInt(e.target.value, 10); updateSimulator(); });
  document.getElementById('sim-anim-btn').addEventListener('click', (e) => { simState.running = !simState.running; e.target.textContent = simState.running ? 'Pause' : 'Play'; });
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
  initBreakevenScrub();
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
    try { await navigator.clipboard.writeText(document.getElementById('bibtex-text').textContent); copyBtn.textContent = 'Copied'; setTimeout(() => (copyBtn.textContent = 'Copy'), 1500); }
    catch { copyBtn.textContent = 'Copy'; }
  });

  document.querySelectorAll('#plotly-var-pills .seg-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#plotly-var-pills .seg-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); renderPlotlyS8(b.dataset.series);
  }));
  document.getElementById('download-s8-csv').addEventListener('click', downloadTableS8CSV);

  const safe = (fn) => { try { fn(); } catch (err) { console.error(err); } };
  safe(() => renderFigure(1));
  safe(() => updateLoupeButtonText());
  safe(() => initScrollytelling());
  safe(() => updateSimulator());
  safe(() => requestAnimationFrame(drawReactorFrame));
  safe(() => updateOperatingWindow());
  safe(() => initRidge());
  safe(() => initRadar());
  safe(() => updatePilotAndTEA());
  safe(() => renderSIGrid('all'));
  safe(() => renderTableS10());
  safe(() => initCompareSlider());
  safe(() => initScrollSpy());
  safe(() => {
    if (typeof Plotly !== 'undefined') renderPlotlyS8('sac');
    else window.addEventListener('load', () => safe(() => renderPlotlyS8('sac')));
  });
});
