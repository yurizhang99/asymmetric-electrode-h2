# Asymmetric Electrode Strategy for Chloride-Rich Wastewater Electrolysis — Interactive Companion

Interactive GitHub Pages companion website for the manuscript:

> **Asymmetric Electrode Strategy Enables Efficient Hydrogen Evolution and Organic Mineralization in Chloride-Rich Wastewater Electrolysis: Mechanistic Insights and Pilot-Scale Validation**

## Features for Reviewers & Readers
- **Interactive $S_{a/c}$ & 3D Mesh Mechanism Simulator**: Drag the anode-to-cathode area ratio ($S_{a/c} = 0.75\text{–}3.0$) and switch cathode architectures (Flat Plate, 4-, 10-, 20-mesh SS) to visualize electric-field crowding, $\text{OCl}^-$ crossover suppression, catholyte resistance, and $\text{FE}_{\text{HER}}$ trade-offs.
- **Guided Figure Explorer (Figs. 1–6)**: High-resolution manuscript figures with click-to-zoom fullscreen lightbox and panel-by-panel (`a–g`) quantitative breakdowns.
- **Multivariate & Electrode Screening Explorer**: Interactive Ridge regression driver chart ($\alpha = 2.69, R^2 = 0.9942$) and electrode-pair comparison table.
- **8 L / 2 kW Pilot-Scale & TEA Scenario Calculator**: Toggle between `10` vs. `50 mA cm⁻²` and `Grid` vs. `Surplus Renewable Electricity` to inspect real Qinghai oilfield brine performance and literature benchmarks.
- **EN / 中文 Bilingual Switcher**: Seamless reading for both international reviewers and Chinese readers.

## 如何 2 分钟发布到 GitHub Pages（获取可分享的交互链接）

本项目是**纯静态网页**（零编译、零依赖），直接上传到 GitHub 即可生效：

1. 在 GitHub 上新建一个仓库（例如 `asymmetric-electrode-h2`），设为 **Public**（如果是双盲审稿，可使用匿名 GitHub 账号或仅包含论文标题的仓库）。
2. 将本文件夹内的全部文件（`index.html`、`styles.css`、`app.js`、`README.md` 和 `assets/` 文件夹）上传到仓库根目录：
   - **网页上传**：在新建的仓库页面点击 `uploading an existing file`，把本目录内所有文件拖进去并点击 `Commit changes`。
   - **命令行上传**：
     ```bash
     cd E:\Antigravity\asymmetric-electrode-paper-site
     git init
     git add .
     git commit -m "Add interactive paper companion site"
     git branch -M main
     git remote add origin https://github.com/<你的用户名>/<仓库名>.git
     git push -u origin main
     ```
3. 打开仓库的 **Settings → Pages**：
   - **Source** 选择 `Deploy from a branch`
   - **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待约 1 分钟，页面顶部就会生成可交互的公开链接：
   `https://<你的用户名>.github.io/<仓库名>/`
   将该链接写入投稿信（Cover Letter）、手稿 Data/Code Availability 或回复审稿意见中即可！

## 替换最终版图片说明
如后续您修改了 **Fig. 1**（原稿备注“待改 制氢前置”）或 **Fig. 6f**（原稿备注“图有错误”），只需将最终定稿的高清 PNG 直接替换 `assets/figures/fig1.png` ~ `fig6.png` 同名文件并推送到 GitHub 即可自动更新。
