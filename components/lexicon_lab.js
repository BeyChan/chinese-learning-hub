/**
 * 北云学堂 · 词海积累与交互式查字典专项组件（基础 → 词海查字）
 * 涵盖：近反义词速查、叠词构词规律、二十四节气与农谚歇后语、音序/部首查字法随堂演练。
 */
window.BeiyunLexiconLab = (function () {
  "use strict";

  const st = {
    sub: "dict", // "dict" | "syn" | "patterns" | "proverbs"
    drillIdx: 0,
    selected: null
  };

  function esc(str) {
    return window.BeiyunCore ? window.BeiyunCore.escapeHtml(str) : String(str == null ? "" : str);
  }

  function render(container, ctx) {
    const data = window.CHINESE_DATA && window.CHINESE_DATA.lexiconExt;
    if (!container || !data) return;
    const grade = Number(ctx && ctx.grade) || 0;

    const tabsHtml = `
      <div class="practice-type-strip" role="tablist" aria-label="词海与查字典专题">
        <button type="button" class="practice-type-pill ${st.sub === "dict" ? "active" : ""}" data-lex-sub="dict">查字典专项练</button>
        <button type="button" class="practice-type-pill ${st.sub === "syn" ? "active" : ""}" data-lex-sub="syn">高频近反义词</button>
        <button type="button" class="practice-type-pill ${st.sub === "patterns" ? "active" : ""}" data-lex-sub="patterns">叠词构词库</button>
        <button type="button" class="practice-type-pill ${st.sub === "proverbs" ? "active" : ""}" data-lex-sub="proverbs">节气 · 农谚 · 歇后语</button>
      </div>
    `;

    let body = "";
    if (st.sub === "dict") {
      const drills = data.dictDrills || [];
      const cur = drills[st.drillIdx % drills.length];
      const answered = st.selected !== null;
      const isOk = answered && st.selected === cur.answer;

      body = `
        <div class="exam-sheet">
          <div class="game-hud">
            <span class="q-type-tag">${esc(cur.method)}</span>
            <span class="meta-line">第 ${(st.drillIdx % drills.length) + 1} / ${drills.length} 题</span>
          </div>
          <div class="dict-char-showcase">
            <div class="dict-big-tianzige">${esc(cur.char)}</div>
            <div>
              <div class="dict-big-py">${esc(cur.pinyin)}</div>
              <p class="exam-question" style="margin:6px 0 0;">${esc(cur.q)}</p>
            </div>
          </div>
          <div class="exam-options">
            ${cur.options.map((opt, idx) => {
              let cls = "exam-opt";
              if (answered) {
                if (idx === cur.answer) cls += " correct";
                else if (idx === st.selected) cls += " wrong";
              }
              return `<button type="button" class="${cls}" data-lex-opt="${idx}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${esc(opt)}</button>`;
            }).join("")}
          </div>
          ${answered ? `
            <div class="exam-explain">
              <strong style="color:${isOk ? "var(--pine)" : "var(--red-pen)"};">${isOk ? "掌握得很准：" : "再看一遍规律："}</strong>
              ${esc(cur.explain)}
            </div>
          ` : ""}
          <div class="q-action-row">
            <button type="button" class="btn-quiet" id="lexPrevDrillBtn">上一题</button>
            <button type="button" class="btn-primary" id="lexNextDrillBtn">下一题</button>
          </div>
        </div>
      `;
    } else if (st.sub === "syn") {
      const all = data.synAnt || [];
      const matched = grade ? all.filter((x) => x.grades.includes(grade)) : all;
      const list = matched.length >= 4 ? matched : all;
      body = `
        <div class="cards-two-col">
          ${list.map((item) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:10px;">
                <strong style="font-size:18px;color:var(--ink);">${esc(item.word)}</strong>
                <span class="meta-line">${item.grades.join("–")}年级高频</span>
              </div>
              <div class="lex-pair-row"><span class="lex-badge syn">近义词</span><span>${esc(item.syn)}</span></div>
              <div class="lex-pair-row"><span class="lex-badge ant">反义词</span><span>${esc(item.ant)}</span></div>
            </article>
          `).join("")}
        </div>
      `;
    } else if (st.sub === "patterns") {
      body = `
        <div class="cards-two-col">
          ${(data.wordPatterns || []).map((p) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:8px;">
                <strong style="font-size:17px;color:var(--pine);">${esc(p.type)}</strong>
                <span class="meta-line">${esc(p.desc)}</span>
              </div>
              <div class="lex-chip-wrap">
                ${p.examples.map((w) => `<span class="lex-word-chip">${esc(w)}</span>`).join("")}
              </div>
            </article>
          `).join("")}
        </div>
      `;
    } else {
      body = `
        <div class="cards-two-col">
          ${(data.solarAndProverbs || []).map((grp) => `
            <article class="info-card">
              <h3 style="margin:0 0 10px;font-size:16px;color:var(--pine);">${esc(grp.group)}</h3>
              <ul class="lex-proverb-list">
                ${grp.items.map((line) => `<li>${esc(line)}</li>`).join("")}
              </ul>
            </article>
          `).join("")}
        </div>
      `;
    }

    container.innerHTML = tabsHtml + body;

    container.querySelectorAll("[data-lex-sub]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.sub = btn.dataset.lexSub;
        render(container, ctx);
      });
    });

    container.querySelectorAll("[data-lex-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.selected = Number(btn.dataset.lexOpt);
        render(container, ctx);
      });
    });

    const prev = container.querySelector("#lexPrevDrillBtn");
    if (prev) {
      prev.addEventListener("click", () => {
        const len = (data.dictDrills || []).length || 1;
        st.drillIdx = (st.drillIdx - 1 + len) % len;
        st.selected = null;
        render(container, ctx);
      });
    }

    const next = container.querySelector("#lexNextDrillBtn");
    if (next) {
      next.addEventListener("click", () => {
        const len = (data.dictDrills || []).length || 1;
        st.drillIdx = (st.drillIdx + 1) % len;
        st.selected = null;
        render(container, ctx);
      });
    }
  }

  return { render };
})();
