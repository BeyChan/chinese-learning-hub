# AGENTS.md — 北云学堂（chinese-learning-hub）

> 小学 1–6 年级统编语文学习馆 · 零构建依赖的纯原生 Web App（同时兼容 `file://` 双击与静态 HTTP 部署）。

## 1. 本地运行与验证命令
- 启动本地预览：`python3 -m http.server 8766`（在 `chinese-learning-hub/` 目录执行，访问 `http://localhost:8766/`）。
- 修改任何静态资源后，**必须**同步递增 `index.html` 与 `copybook/index.html` 中对应的 `?v=` 版本号。
- 每次改动交付前，至少在 **桌面端（1440×900）** 与 **手机端（375×812）** 实测确认：
  - `0` Console 报错、`0` 网络失败请求、`0px` 页面级横向溢出；
  - Light（蔚蓝晴空）/ Warm（暖纸护眼）/ Dark（静夜护眼）三模式对比度清晰；
  - 若改动涉及习字帖，需确认 `单字描红` / `词语默写` / `古诗文临摹` 三模式及 `@media print` 纯白 A4 正常。

## 2. 目录架构与职责边界（严禁堆砌巨类）

| 路径 | 职责 | 约束 |
| :--- | :--- | :--- |
| `shared/core.js` | 跨端公共工具（`window.BeiyunCore`）：`escapeHtml`、`formatRichText`、`GRADE_NAMES`、三套主题配置、`applyThemeToDoc`、`bindSwipe`、`storage` | 主站与字帖共同复用；**禁止在业务文件重复实现同类工具** |
| `components/ui.js` | 主站可复用 UI 原语（`window.BeiyunUI`）：`pageHeader`、`subpageBar`、`progressBar`、`articlePager` | 跨 2 个及以上视图复用的 UI 必须抽入此文件 |
| `app.js` | 主站状态管理、路由与视图编排 | **禁止继续塞入大段独立工具、静态语料或重复模板** |
| `data/*.js` | 课程语料与题库（按专题拆分：`curriculum`、`pinyin`、`poems*`、`reading*`、`writing*`、`quizzes`、`grade6_pack`、`classical_texts`、`language_extras`） | 新增语料按专题新建文件并挂到 `window.CHINESE_DATA`，严格复用既有 Schema |
| `copybook/app.js` | 习字帖主控制器、年级/主题 `postMessage` 联动、单字描红与共享 `buildA4Page(...)` A4 页壳 | 所有打印模式统一调用 `buildA4Page(...)`，禁止复制页眉/学生栏/页脚 HTML |
| `copybook/render_*.js` | 独立打印模式渲染器（`render_words.js` 词语默写卷、`render_poetry.js` 古诗文临摹纸） | 新增打印模式必须独立新建 `render_<mode>.js`，保持单职责 |
| `copybook/data*.js` | 字帖字库与词库（`data.js` 一上、`data_grades.js` 1下–6年级单字、`data_words.js` 2–6年级双字词/成语） | 古诗与小古文直接复用 `../data/poems*.js` 与 `../data/classical_texts.js`，禁止拷贝冗余数据 |

## 3. 技术与工程红线
- **零构建与 `file://` 兼容**：禁止引入打包工具或会触发 `file://` CORS 报错的 ES Module `import/export`；统一采用 IIFE + 命名空间挂载。
- **富文本安全**：所有用户输入与题干经 `BeiyunCore.escapeHtml` 或 `BeiyunCore.formatRichText` 输出，禁止未转义拼接 `innerHTML`。
- **主站 ↔ 字帖通信契约**：
  - 主题同步：`postMessage({ type: "beiyun-theme", theme })` + `localStorage["beiyun_theme_v1"]`；
  - 年级同步：URL `?grade=<0..6>` + `postMessage({ type: "beiyun-grade", grade })`。

## 4. 产品、教学分层与 UI/UX 铁律
- **品牌与导航**：品牌固定为 **「北云学堂 · 语文」**（主品牌「北云学堂」，学科副标「· 语文」，禁止残留旧名「青禾语文」）；一级导航固定为 **5 项**：`课桌 · 基础 · 阅读 · 作文 · 闯关`；「同步习字帖」归属 `基础 → 同步习字帖` 并在课桌保留快捷入口。
- **1–6 年级教学分层**：
  - **1–2 年级**：重拼音、全注音阅读与看图写话；习字帖默认进入 `单字描红` 模式。
  - **3–6 年级**：重阅读公式、小古文、句式标点、非连续性文本与考场作文；习字帖默认进入 `词语默写`（看拼音写词语/四字成语）模式，并支持 `古诗文临摹`（整篇描红 / 首字挖空 / 空白默写）。
- **视觉与无障碍**：
  - 严禁使用 Emoji 充当 UI 图标，全站统一 `24×24` 线性 SVG；
  - 严禁在样式中硬编码深色文字十六进制值（必须使用 `--ink`、`--ink-2`、`--pine`、`--gold-ink`、`--red-ink`、`--surface`、`--bg-panel` 等语义变量），保障三模式 WCAG AA 对比度；
  - 手机端交互按钮热区 `>= 40px`，`<select>` 保持 `appearance: none !important` 单箭头，Grid 卡片统一 `min-width: 0` 防长文本撑破容器。

## 5. Git 提交红线
- **未经用户明确同意，严禁执行 `git commit` 或 `git push`**。
- 提交前必须确认工作区无临时调试文件，且变更已在本地实测通过。
