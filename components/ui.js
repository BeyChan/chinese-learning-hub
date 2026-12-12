// 北云学堂 · 统一 UI 组件库（导航栏 / 返回键 / 页面头）
// 后续升级返回键样式、面包屑或工具栏时，只需修改此组件文件即可全站同步生效
window.BeiyunUI = (function () {
  const BACK_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`;

  function backButton({ id = "", action = "data-go-back=\"1\"", label = "返回上一页" } = {}) {
    const idAttr = id ? `id="${id}"` : "";
    return `<button type="button" class="icon-back-btn" ${idAttr} ${action} aria-label="${label}" title="${label}">${BACK_SVG}</button>`;
  }

  // 一级功能页统一页头（基础 / 阅读 / 作文 / 字帖 / 闯关大厅）
  function pageHeader({ title, subtitle = "", showBack = true, backId = "", rightHtml = "" }) {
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

  return {
    BACK_SVG,
    backButton,
    pageHeader,
    subpageBar
  };
})();
