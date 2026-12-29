/* ==========================================================================
   Minimalist Academic Project Page (Nerfies Style)
   Clean figure switcher, 2.5x magnifier, fullscreen lightbox, SI gallery & tables.
   ========================================================================== */

const I18N = {
  en: {
    nav_top: 'Home', nav_abs: 'Abstract', nav_fig: 'Main Figures', nav_hl: 'Key Results', nav_si: 'Supplementary', nav_bib: 'BibTeX',
    affil: 'Manuscript Companion Page · Interactive High-Resolution Figure &amp; Data Viewer',
    b_fig: 'Figures (1–6)', b_si: 'Supplementary (SI)', b_tbl: 'Data Tables', b_bib: 'BibTeX',
    h_abs: 'Abstract', h_fig: 'Main Figures', b_full: 'Fullscreen', panel_lbl: 'Panels:',
    h_hl: 'Key Mechanistic &amp; Pilot Findings',
    f1_h: '1. Corrosion-Resistant Ti/Ti<sub>4</sub>O<sub>7</sub>|2205 SS Platform (Fig. 2)',
    f2_h: '2. Operating Window &amp; Multivariate Decomposition (Fig. 3)',
    f3_h: '3. Chlorine-Mediated Shift &amp; 3D COMSOL Transport–Ohmic Balance (Figs. 4–5)',
    f4_h: '4. 100 h, 2 kW Pilot Validation on Real Oilfield Produced Water (Fig. 6)',
    h_si: 'Supplementary Figures &amp; Tables', h_bib: 'BibTeX'
  },
  zh: {
    nav_top: '首页', nav_abs: '摘要', nav_fig: '论文主图', nav_hl: '核心结论', nav_si: '补充材料', nav_bib: '引用',
    affil: '论文伴随主页 · 高清图集与定量数据导读',
    b_fig: '主图 (1–6)', b_si: '补充材料 (SI)', b_tbl: '核心数据表', b_bib: 'BibTeX 引用',
    h_abs: '摘要 (Abstract)', h_fig: '论文主图 (Figures 1–6)', b_full: '全屏查看', panel_lbl: '分图：',
    h_hl: '核心机理与中试发现',
    f1_h: '1. 耐腐蚀高选择性 Ti/Ti<sub>4</sub>O<sub>7</sub>|2205 SS 电极平台（Fig. 2）',
    f2_h: '2. 操作窗口与多变量统计分解（Fig. 3）',
    f3_h: '3. 盐度驱动的活性氯转变与 3D COMSOL 传质—欧姆平衡（Figs. 4–5）',
    f4_h: '4. 真实油田采出水 100 h / 2 kW 中试验证（Fig. 6）',
    h_si: '补充材料图集与数据表 (Supplementary Information)', h_bib: '引用格式 (BibTeX)'
  }
};

let currentLang = 'en';
function applyLanguage(lang) {
  currentLang = lang;
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-zh').classList.toggle('active', lang === 'zh');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (I18N[lang][k]) el.innerHTML = I18N[lang][k];
  });
  updateLoupeBtn();
}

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

let activeFig = 1;
let loupeEnabled = false;
let lbZoom = 1;

function updateLoupeBtn() {
  const btn = document.getElementById('loupe-toggle');
  btn.classList.toggle('active', loupeEnabled);
  btn.textContent = currentLang === 'zh'
    ? `2.5× 放大镜: ${loupeEnabled ? '开' : '关'}`
    : `2.5× Magnifier: ${loupeEnabled ? 'On' : 'Off'}`;
}

function renderFigure(id) {
  activeFig = id;
  const f = FIGURES[id];
  document.querySelectorAll('#fig-tabs .tab-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.fig) === id));
  const img = document.getElementById('fig-img');
  img.src = f.img; img.alt = f.heading;
  document.getElementById('fig-heading').textContent = f.heading;
  document.getElementById('fig-caption').textContent = f.caption;

  const pills = document.getElementById('panel-pills');
  pills.innerHTML = '';
  f.panels.forEach((p, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mini-btn' + (idx === 0 ? ' active' : '');
    btn.textContent = p.id;
    btn.addEventListener('click', () => selectPanel(idx));
    pills.appendChild(btn);
  });
  selectPanel(0);
}

function selectPanel(idx) {
  const p = FIGURES[activeFig].panels[idx];
  document.querySelectorAll('#panel-pills .mini-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
  document.getElementById('panel-title').textContent = p.title;
  document.getElementById('panel-desc').textContent = p.desc;
}

function renderSIGrid(cat = 'all') {
  const grid = document.getElementById('si-grid');
  grid.innerHTML = '';
  const items = cat === 'all' ? SI_FIGURES : SI_FIGURES.filter((x) => x.cat === cat);
  items.forEach((item) => {
    const el = document.createElement('div');
    el.className = 'si-item';
    el.innerHTML = `<div class="si-thumb"><img src="${item.img}" alt="${item.id}" loading="lazy" /></div><div class="si-id">${item.id}</div><div class="si-cap">${item.title}</div>`;
    el.addEventListener('click', () => openLightbox(item.img, `${item.id} | ${item.title}`));
    grid.appendChild(el);
  });
}

function openLightbox(src, title) {
  lbZoom = 1;
  const img = document.getElementById('lb-img');
  img.src = src; img.style.transform = 'scale(1)';
  document.getElementById('lightbox-title').textContent = title;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); document.body.style.overflow = ''; }
function setZoom(z) { lbZoom = Math.max(0.75, Math.min(3, z)); document.getElementById('lb-img').style.transform = `scale(${lbZoom})`; }

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btn-en').addEventListener('click', () => applyLanguage('en'));
  document.getElementById('btn-zh').addEventListener('click', () => applyLanguage('zh'));

  document.getElementById('teaser-img-wrap').addEventListener('click', () => openLightbox(FIGURES[1].img, FIGURES[1].heading));
  document.querySelectorAll('#fig-tabs .tab-btn').forEach((b) => b.addEventListener('click', () => renderFigure(Number(b.dataset.fig))));
  document.getElementById('loupe-toggle').addEventListener('click', () => {
    loupeEnabled = !loupeEnabled; updateLoupeBtn();
    if (!loupeEnabled) document.getElementById('loupe-lens').style.display = 'none';
  });
  document.getElementById('open-lb-btn').addEventListener('click', () => openLightbox(FIGURES[activeFig].img, FIGURES[activeFig].heading));
  document.getElementById('fig-stage').addEventListener('click', () => { if (!loupeEnabled) openLightbox(FIGURES[activeFig].img, FIGURES[activeFig].heading); });

  const stage = document.getElementById('fig-stage'), img = document.getElementById('fig-img'), lens = document.getElementById('loupe-lens');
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
    lens.style.backgroundSize = `${rect.width * 2.5}px ${rect.height * 2.5}px`;
    lens.style.backgroundPosition = `${-(x * 2.5 - r)}px ${-(y * 2.5 - r)}px`;
  });
  stage.addEventListener('mouseleave', () => { lens.style.display = 'none'; });

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-zoom-in').addEventListener('click', () => setZoom(lbZoom + 0.35));
  document.getElementById('lb-zoom-out').addEventListener('click', () => setZoom(lbZoom - 0.35));
  document.getElementById('lb-zoom-reset').addEventListener('click', () => setZoom(1));
  document.getElementById('lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  document.querySelectorAll('#si-filter-pills .mini-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#si-filter-pills .mini-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active'); renderSIGrid(b.dataset.cat);
  }));
  document.querySelectorAll('#si-table-tabs .tab-btn').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#si-table-tabs .tab-btn').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    document.querySelectorAll('.table-pane').forEach((p) => p.classList.remove('active'));
    document.getElementById(`sitbl-${b.dataset.sitbl}`).classList.add('active');
  }));

  const copyBtn = document.getElementById('copy-bib-btn');
  copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(document.getElementById('bibtex-text').textContent); copyBtn.textContent = 'Copied'; setTimeout(() => (copyBtn.textContent = 'Copy'), 1500); }
    catch { copyBtn.textContent = 'Copy'; }
  });

  renderFigure(1);
  updateLoupeBtn();
  renderSIGrid('all');
});
