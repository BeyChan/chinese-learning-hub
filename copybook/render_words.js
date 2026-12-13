/**
 * 同步习字帖 · 模式二渲染器（看拼音写词语 · 描红/空白默写卷）
 * 独立职责模块，复用 BeiyunCore 与共享 A4 页壳模板。
 */
(function (global) {
  "use strict";

  const { escapeHtml } = global.BeiyunCore;

  function parseCustomWords(text) {
    return String(text || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const parts = line.split(/\s+/);
        return { word: parts[0], pinyin: parts.slice(1).join(" ") };
      });
  }

  function getGroupTerm(wg) {
    if (wg.term === 1 || wg.term === 2) return wg.term;
    if (String(wg.groupName || "").includes("下册") || /-[34]$/.test(wg.id) || wg.id === "w1-1") return 2;
    return 1;
  }

  function filterGroups(groups, activeGrade, activeTerm, activeUnit) {
    const u = Number(activeUnit) || 0;
    return groups.filter((wg) => {
      if (activeGrade > 0 && wg.grade !== activeGrade) return false;
      if (activeGrade > 0 && (activeTerm === 1 || activeTerm === 2)) {
        const gt = getGroupTerm(wg);
        if (gt !== activeTerm) return false;
      }
      if (u >= 1 && u <= 8 && wg.unit != null && Number(wg.unit) !== u) return false;
      return true;
    });
  }

  function renderTree(container, { groups, activeGrade, activeTerm, activeUnit, selectedGroups, onToggle }) {
    if (!container) return;
    const visible = filterGroups(groups, activeGrade, activeTerm, activeUnit);

    container.innerHTML = visible.map((wg) => {
      const checked = selectedGroups.has(wg.id);
      const cleanName = String(wg.groupName || "").replace(/（\s*\d+\s*组\s*）$/, "");
      return `
        <label class="unit-header" style="border-radius:10px;border:1px solid var(--border-subtle);margin-bottom:6px;cursor:pointer;">
          <span class="unit-header-left">
            <input type="checkbox" data-wgroup="${wg.id}" ${checked ? "checked" : ""} />
            <span>${escapeHtml(cleanName)}</span>
          </span>
          <span class="unit-count">${wg.items.length} 组</span>
        </label>
      `;
    }).join("") || `<p class="helper-text">当前学段/单元暂无预设词库，可在下方自定义输入听写词。</p>`;

    container.querySelectorAll("[data-wgroup]").forEach((cb) => {
      cb.addEventListener("change", () => onToggle(cb.dataset.wgroup, cb.checked));
    });
  }

  function renderPages({ groups, activeGrade, activeTerm, activeUnit, selectedGroups, customWordsText, wordStyle, wordShowAnswers, meta, buildA4Page }) {
    const visible = filterGroups(groups, activeGrade, activeTerm, activeUnit);
    const items = [];
    visible.forEach((wg) => {
      if (selectedGroups.has(wg.id)) {
        wg.items.forEach((it) => items.push(it));
      }
    });
    parseCustomWords(customWordsText).forEach((it) => items.push(it));

    if (!items.length) {
      return {
        summary: "请选择词语分组或输入自定义听写词",
        html: `<div class="empty-state"><h3>还没有选中词语</h3><p>请在左侧勾选本年级「双字词 / 四字成语」分组，或在下方输入自定义听写词。</p></div>`,
        pages: [],
        meta
      };
    }

    const perPage = 24;
    const pages = [];
    for (let i = 0; i < items.length; i += perPage) pages.push(items.slice(i, i + perPage));

    const modeLabel = wordStyle === "trace" ? "描红练字版" : "空白默写卷";
    const html = pages.map((pageItems, idx) => {
      const blocksHtml = pageItems.map((it) => {
        const chars = Array.from(it.word);
        const pys = (it.pinyin || "").trim().split(/\s+/);
        return `
          <div class="word-block">
            ${chars.map((ch, cIdx) => `
              <div class="word-char-col">
                <span class="word-py">${escapeHtml(pys[cIdx] || "")}</span>
                <div class="word-box">
                  ${wordStyle === "trace" ? `<span class="word-box-char">${escapeHtml(ch)}</span>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        `;
      }).join("");

      const answerHtml = wordShowAnswers
        ? `<div class="word-answer-footer"><strong>本页参考答案：</strong>${pageItems.map((it, i) => `${i + 1}.${escapeHtml(it.word)}`).join("　")}</div>`
        : "";

      return buildA4Page({
        title: meta.wordTitle,
        subtitle: meta.wordSubtitle || modeLabel,
        scoreField: "得分",
        bodyStyle: "display:flex;flex-direction:column;height:100%;",
        bodyHtml: `<div class="word-sheet-grid">${blocksHtml}</div>${answerHtml}`,
        footerLeft: `${modeLabel} · 书写工整、不写错别字`,
        pageIndex: idx,
        totalPages: pages.length
      });
    }).join("");

    return {
      summary: `${items.length}词 · ${pages.length}页`,
      html,
      pages,
      meta
    };
  }

  global.CopybookWordsRenderer = { parseCustomWords, filterGroups, renderTree, renderPages };
})(window);
