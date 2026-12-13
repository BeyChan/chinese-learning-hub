/**
 * 同步习字帖 · 模式三渲染器（古诗文整篇硬笔临摹 / 挖空 / 空白默写纸）
 * 直接复用主站 114 首古诗词 + 14 篇小古文，统一使用共享 A4 页壳模板。
 */
(function (global) {
  "use strict";

  const { escapeHtml, matchCurriculum } = global.BeiyunCore;

  // 年级统一使用汉字数字，如 4 → 四年级
  const CN_NUM = ["零", "一", "二", "三", "四", "五", "六"];
  function gradeLabel(g) {
    const n = Number(g);
    return `${CN_NUM[n] || n}年级`;
  }

  function buildCatalog() {
    const data = global.CHINESE_DATA || {};
    return [
      ...(data.poems || []).map((p) => ({
        id: `poem_${p.id}`,
        kind: "poem",
        grade: p.grade || 1,
        term: p.term || 0,
        unit: p.unit || 0,
        title: p.title,
        author: `${p.dynasty || ""} · ${p.author || ""}`.replace(/^\s*·\s*/, ""),
        lines: (p.lines || []).map((l) => l.text)
      })),
      ...(data.classicalTexts || []).map((c) => ({
        id: `ct_${c.id}`,
        kind: "classical",
        grade: c.grade || 3,
        term: c.term || 0,
        unit: c.unit || 0,
        title: c.title,
        author: c.source || "课内小古文",
        lines: [c.text]
      }))
    ];
  }

  function filterCatalog(catalog, { poetryKind, query, activeGrade, activeTerm, activeUnit }) {
    const q = String(query || "").trim().toLowerCase();
    return catalog
      .filter((it) => matchCurriculum(it, { grade: activeGrade, term: activeTerm, unit: activeUnit }))
      .filter((it) => poetryKind === "all" || it.kind === poetryKind)
      .filter((it) => !q || `${it.title} ${it.author}`.toLowerCase().includes(q));
  }

  function renderList(container, { catalog, poetryKind, query, activeGrade, activeTerm, activeUnit, selectedId, onPick }) {
    if (!container) return;
    const filtered = filterCatalog(catalog, { poetryKind, query, activeGrade, activeTerm, activeUnit });

    container.innerHTML = filtered.map((it) => `
      <button type="button" class="poetry-pick-item ${it.id === selectedId ? "active" : ""}" data-pick-poetry="${it.id}">
        <span>${escapeHtml(it.title)}</span>
        <span class="poetry-pick-tag">${it.unit ? `第${it.unit}单元 · ` : ""}${it.kind === "classical" ? "小古文" : "古诗"}</span>
      </button>
    `).join("") || `<p class="helper-text">当前学段/单元暂无匹配古诗文。</p>`;

    container.querySelectorAll("[data-pick-poetry]").forEach((btn) => {
      btn.addEventListener("click", () => onPick(btn.dataset.pickPoetry));
    });
    return filtered;
  }

  function buildCells(item, poetryStyle) {
    const cells = [];
    if (item.kind === "classical") {
      cells.push({ ch: "", cls: "blank" }, { ch: "", cls: "blank" });
      let isSentenceStart = true;
      Array.from(item.lines.join("")).forEach((ch) => {
        const isPunct = /[，。？！；：“”‘’、]/.test(ch);
        let cls = poetryStyle === "blank" ? "blank" : "trace";
        if (poetryStyle === "cloze") cls = (isPunct || isSentenceStart) ? "hint" : "blank";
        cells.push({ ch, cls });
        isSentenceStart = /[。？！；]/.test(ch);
      });
    } else {
      item.lines.forEach((line) => {
        Array.from(line).forEach((ch, idx) => {
          const isPunct = /[，。？！；：“”‘’、]/.test(ch);
          let cls = poetryStyle === "blank" ? "blank" : "trace";
          if (poetryStyle === "cloze") cls = (idx === 0 || isPunct) ? "hint" : "blank";
          cells.push({ ch, cls });
        });
        const rem = cells.length % 14;
        if (rem !== 0) {
          for (let k = 0; k < 14 - rem; k++) cells.push({ ch: "", cls: "blank" });
        }
      });
    }
    while (cells.length < 112) cells.push({ ch: "", cls: "blank" });
    return cells;
  }

  function renderPages({ catalog, selectedId, poetryStyle, buildA4Page }) {
    const item = catalog.find((it) => it.id === selectedId) || catalog[0];
    if (!item) return { summary: "暂无古诗文", html: "", pages: [], item: null, title: "", subtitle: "" };

    const cells = buildCells(item, poetryStyle);
    const perPage = 168;
    const pages = [];
    for (let i = 0; i < cells.length; i += perPage) pages.push(cells.slice(i, i + perPage));

    const modeMap = { trace: "整篇描红临摹", cloze: "首字挖空默写", blank: "全空白默写卷" };
    const sheetTitle = `${gradeLabel(item.grade)}古诗文硬笔${poetryStyle === "trace" ? "临摹" : "默写"}纸`;
    const subtitle = modeMap[poetryStyle];
    const html = pages.map((pageCells, idx) => {
      const headHtml = idx === 0
        ? `<div class="calligraphy-head"><h3 class="calligraphy-title">${escapeHtml(item.title)}</h3><p class="calligraphy-author">${escapeHtml(item.author)}</p></div>`
        : "";
      const gridHtml = `
        <div class="calligraphy-grid">
          ${pageCells.map((c) => `<div class="cal-cell">${c.ch ? `<span class="cal-char ${c.cls}">${escapeHtml(c.ch)}</span>` : ""}</div>`).join("")}
        </div>
      `;
      return buildA4Page({
        title: sheetTitle,
        subtitle,
        bodyHtml: headHtml + gridHtml,
        footerLeft: "字距均匀 · 行气贯通 · 标点占格 · 卷面整洁",
        pageIndex: idx,
        totalPages: pages.length
      });
    }).join("");

    return {
      summary: `《${item.title}》· ${pages.length}页`,
      html,
      pages,
      item,
      title: sheetTitle,
      subtitle
    };
  }

  global.CopybookPoetryRenderer = { buildCatalog, filterCatalog, renderList, renderPages };
})(window);
