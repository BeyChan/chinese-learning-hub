// 北云学堂 · 统一 UI 组件库（导航栏 / 返回键 / 页面头）
// 后续升级返回键样式、面包屑或工具栏时，只需修改此组件文件即可全站同步生效
window.BeiyunUI = (function () {
  const BACK_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`;

  function backButton({ id = "", action = "data-go-back=\"1\"", label = "返回上一页" } = {}) {
    const idAttr = id ? `id="${id}"` : "";
    return `<button type="button" class="icon-back-btn" ${idAttr} ${action} aria-label="${label}" title="${label}">${BACK_SVG}</button>`;
  }

  // 一级功能页统一页头（基础 / 阅读 / 作文 / 闯关大厅；一级平级 Tab 默认不显示返回键）
  function pageHeader({ title, subtitle = "", showBack = false, backId = "", rightHtml = "" }) {
    const backMarkup = showBack
      ? backButton({ id: backId, action: backId ? "" : "data-go-back=\"1\"", label: "返回上一页" })
      : "";
    return `
      <div class="section-head">
        <div>
          <div class="title-with-back">
            ${backMarkup}
            <h1>${title}</h1>
          </div>
          ${subtitle ? `<p class="section-sub">${subtitle}</p>` : ""}
        </div>
        ${rightHtml}
      </div>
    `;
  }

  // 二级沉浸页统一返回栏（闯关答题中 / 后续可扩展到专注精读、写作模式等）
  function subpageBar({ backId = "exitGameBtn", backLabel = "返回上一级", rightHtml = "" }) {
    return `
      <nav class="subpage-bar" aria-label="二级页面导航">
        ${backButton({ id: backId, action: "", label: backLabel })}
        <div class="subpage-right">${rightHtml}</div>
      </nav>
    `;
  }

  // 通用进度条组件（课桌今日任务 / 古诗词背诵进度统一复用）
  function progressBar({ done = 0, total = 1, label = "进度", trackClass = "task-progress-track", fillClass = "task-progress-fill" }) {
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const isComplete = total > 0 && done >= total;
    return `
      <div class="${trackClass}" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${label}">
        <div class="${fillClass} ${isComplete ? "complete" : ""}" style="width:${pct}%"></div>
      </div>
    `;
  }

  // 通用篇目切换栏组件（阅读理解精读 / 作文朱批范文统一复用）
  function articlePager({ prevId, selectId, nextId, ariaLabel = "选择篇目", items = [], activeId = "", formatOption }) {
    const disabled = items.length <= 1 ? "disabled" : "";
    return `
      <div class="article-pager">
        <button type="button" class="btn-quiet" id="${prevId}" style="padding:7px 11px;" ${disabled}>上一篇</button>
        <select class="article-select" id="${selectId}" aria-label="${ariaLabel}">
          ${items.map((item, idx) => `
            <option value="${item.id}" ${item.id === activeId ? "selected" : ""}>
              ${formatOption ? formatOption(item, idx, items.length) : `${idx + 1}/${items.length} · 《${item.title}》`}
            </option>
          `).join("")}
        </select>
        <button type="button" class="btn-quiet" id="${nextId}" style="padding:7px 11px;" ${disabled}>下一篇</button>
      </div>
    `;
  }

  // 通用 1–8 单元筛选条（主站基础 / 阅读 / 作文 / 闯关统一复用）
  function unitBar({ activeUnit = 0, gradeTermLabel = "" } = {}) {
    const cur = Number(activeUnit) || 0;
    const units = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    return `
      <div class="unit-filter-bar" role="tablist" aria-label="按单元筛选">
        ${gradeTermLabel ? `<span class="unit-filter-badge">${gradeTermLabel}</span>` : ""}
        <div class="unit-pills-scroll">
          ${units.map((u) => `
            <button type="button" class="unit-pill ${cur === u ? "active" : ""}" data-select-unit="${u}" role="tab" aria-selected="${cur === u}">
              ${u === 0 ? "本册全部" : `第${u}单元`}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  return {
    BACK_SVG,
    backButton,
    pageHeader,
    subpageBar,
    progressBar,
    articlePager,
    unitBar
  };
})();
