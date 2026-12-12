/**
 * 北云学堂 · 阅读理解扩展组件（阅读 → 非连续性文本 / 快乐读书吧）
 * 独立渲染图文表格类非连续性文本真题 + 1–6 年级必读整本书导读与随堂快测。
 */
window.BeiyunReadingExt = (function () {
  "use strict";

  const st = {
    activeNcId: "",
    ncAnswers: {},       // { `${ncId}_${qIdx}`: optIdx }
    bookQuizAnswers: {}  // { [bookId]: optIdx }
  };

  function esc(str) {
    return window.BeiyunCore ? window.BeiyunCore.escapeHtml(str) : String(str == null ? "" : str);
  }

  function rich(str) {
    return window.BeiyunCore ? window.BeiyunCore.formatRichText(str) : esc(str);
  }

  function renderMaterialBlock(mat) {
    if (mat.kind === "table") {
      return `
        <div class="nc-mat-card">
          <div class="nc-mat-head">${esc(mat.heading)}</div>
          <div class="nc-table-scroll">
            <table class="nc-table">
              <thead><tr>${(mat.headers || []).map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${(mat.rows || []).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (mat.kind === "bars") {
      return `
        <div class="nc-mat-card">
          <div class="nc-mat-head">${esc(mat.heading)}</div>
          <div class="nc-bars">
            ${(mat.bars || []).map((b) => `
              <div class="nc-bar-row">
                <span class="nc-bar-label">${esc(b.label)}</span>
                <div class="nc-bar-track"><div class="nc-bar-fill" style="width:${b.pct}%"></div></div>
                <strong class="nc-bar-val">${b.pct}%</strong>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
    if (mat.kind === "note") {
      return `
        <div class="nc-mat-card">
          <div class="nc-mat-head">${esc(mat.heading)}</div>
          <ul class="lex-proverb-list">
            ${(mat.bullets || []).map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>
      `;
    }
    return `
      <div class="nc-mat-card">
        <div class="nc-mat-head">${esc(mat.heading)}</div>
        <div class="nc-kv-list">
          ${(mat.rows || []).map(([k, v]) => `
            <div class="nc-kv-row">
              <strong>${esc(k)}</strong>
              <span>${esc(v)}</span>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderNonContinuous(container, ctx) {
    const list = (window.CHINESE_DATA && window.CHINESE_DATA.nonContinuousTexts) || [];
    if (!container || list.length === 0) return;

    const current = list.find((x) => x.id === st.activeNcId) || list[0];
    st.activeNcId = current.id;

    container.innerHTML = `
      <div class="controls-bar">
        <div class="article-pager">
          <button type="button" class="btn-quiet" id="ncPrevBtn" style="padding:7px 11px;">上一篇</button>
          <select class="article-select" id="ncSelect" aria-label="选择非连续性文本篇目">
            ${list.map((item, idx) => `
              <option value="${esc(item.id)}" ${item.id === current.id ? "selected" : ""}>
                ${idx + 1}/${list.length} · [${esc(item.tag)}] ${esc(item.title)} (${item.grade}年级)
              </option>
            `).join("")}
          </select>
          <button type="button" class="btn-quiet" id="ncNextBtn" style="padding:7px 11px;">下一篇</button>
        </div>
        <span class="meta-line">中高年级必考：提取图表信息、排除无中生有干扰项</span>
      </div>

      <article class="card-surface" style="padding:22px;margin-bottom:16px;">
        <div class="q-type-bar">
          <span class="q-type-tag">${esc(current.tag)}</span>
          <span class="meta-line">建议 ${current.grade} 年级及以上精练</span>
        </div>
        <h2 style="margin:0 0 14px;font-size:20px;">${esc(current.title)}</h2>
        <div class="nc-materials-stack">
          ${(current.materials || []).map(renderMaterialBlock).join("")}
        </div>
      </article>

      <div class="nc-questions-stack">
        ${(current.questions || []).map((qItem, qIdx) => {
          const key = `${current.id}_${qIdx}`;
          const picked = st.ncAnswers[key];
          const answered = picked !== undefined;
          const ok = answered && picked === qItem.answer;
          return `
            <section class="exam-sheet" style="margin-bottom:14px;">
              <p class="exam-question" style="margin-top:0;">${qIdx + 1}. ${rich(qItem.q)}</p>
              <div class="exam-options">
                ${qItem.options.map((opt, oIdx) => {
                  let cls = "exam-opt";
                  if (answered) {
                    if (oIdx === qItem.answer) cls += " correct";
                    else if (oIdx === picked) cls += " wrong";
                  }
                  return `<button type="button" class="${cls}" data-nc-key="${key}" data-nc-opt="${oIdx}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`;
                }).join("")}
              </div>
              ${answered ? `
                <div class="exam-explain">
                  <strong style="color:${ok ? "var(--pine)" : "var(--red-pen)"};">${ok ? "提取准确：" : "定位解析："}</strong>
                  ${esc(qItem.explain)}
                </div>
              ` : ""}
            </section>
          `;
        }).join("")}
      </div>
    `;

    const sel = container.querySelector("#ncSelect");
    if (sel) sel.addEventListener("change", () => { st.activeNcId = sel.value; renderNonContinuous(container, ctx); });

    const prev = container.querySelector("#ncPrevBtn");
    if (prev) prev.addEventListener("click", () => {
      const i = list.findIndex((x) => x.id === current.id);
      st.activeNcId = list[(i - 1 + list.length) % list.length].id;
      renderNonContinuous(container, ctx);
    });

    const next = container.querySelector("#ncNextBtn");
    if (next) next.addEventListener("click", () => {
      const i = list.findIndex((x) => x.id === current.id);
      st.activeNcId = list[(i + 1) % list.length].id;
      renderNonContinuous(container, ctx);
    });

    container.querySelectorAll("[data-nc-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.ncAnswers[btn.dataset.ncKey] = Number(btn.dataset.ncOpt);
        renderNonContinuous(container, ctx);
      });
    });
  }

  function renderClassics(container, ctx) {
    const all = (window.CHINESE_DATA && window.CHINESE_DATA.classicsBooks) || [];
    if (!container || all.length === 0) return;

    const grade = Number(ctx && ctx.grade) || 0;
    const showAll = Boolean(ctx && ctx.showAll);
    const filtered = (grade && !showAll) ? all.filter((b) => b.grade === grade) : all;
    const list = filtered.length ? filtered : all;

    container.innerHTML = `
      <div class="controls-bar">
        <div class="meta-line">统编版“快乐读书吧”整本书阅读导读与必考快测（当前显示 ${list.length} 部）</div>
      </div>
      <div class="cards-two-col">
        ${list.map((book) => {
          const picked = st.bookQuizAnswers[book.id];
          const answered = picked !== undefined;
          const ok = answered && picked === book.quiz.answer;
          return `
            <article class="info-card classics-card">
              <div class="card-head" style="margin-bottom:8px;">
                <span class="q-type-tag">${book.grade}年级必读</span>
                <span class="meta-line">${esc(book.author)}</span>
              </div>
              <h3 style="margin:0 0 6px;font-size:17.5px;color:var(--ink);">${esc(book.title)}</h3>
              <div class="meta-line" style="margin-bottom:10px;color:var(--pine);font-weight:600;">主题：${esc(book.theme)}</div>
              <div class="lex-chip-wrap" style="margin-bottom:10px;">
                ${book.characters.map((c) => `<span class="lex-word-chip">${esc(c)}</span>`).join("")}
              </div>
              <ul class="lex-proverb-list" style="margin-bottom:10px;">
                ${book.keyPlots.map((p) => `<li>${esc(p)}</li>`).join("")}
              </ul>
              <div class="classics-tip"><strong>高频考点：</strong>${esc(book.examPoint)}</div>
              <div class="classics-quiz">
                <p style="margin:0 0 8px;font-weight:600;font-size:14px;color:var(--ink);">随堂快测：${rich(book.quiz.q)}</p>
                <div class="exam-options" style="gap:6px;">
                  ${book.quiz.options.map((opt, oIdx) => {
                    let cls = "exam-opt";
                    if (answered) {
                      if (oIdx === book.quiz.answer) cls += " correct";
                      else if (oIdx === picked) cls += " wrong";
                    }
                    return `<button type="button" class="${cls}" style="padding:8px 12px;font-size:13.5px;" data-cb-id="${esc(book.id)}" data-cb-opt="${oIdx}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`;
                  }).join("")}
                </div>
                ${answered ? `
                  <div class="exam-explain" style="margin-top:8px;font-size:13px;">
                    <strong style="color:${ok ? "var(--pine)" : "var(--red-pen)"};">${ok ? "答对了：" : "名著解析："}</strong>
                    ${esc(book.quiz.explain)}
                  </div>
                ` : ""}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    container.querySelectorAll("[data-cb-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.bookQuizAnswers[btn.dataset.cbId] = Number(btn.dataset.cbOpt);
        renderClassics(container, ctx);
      });
    });
  }

  return {
    renderNonContinuous,
    renderClassics
  };
})();
