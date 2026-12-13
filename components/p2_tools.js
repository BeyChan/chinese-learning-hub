/**
 * 北云学堂 · P2 家长赋能与闭环工具集（独立组件）
 *   1. renderPaperGenerator: 一键组卷 & A4 纯白试卷打印（周末综合卷 / 错题重练卷 / 看拼音写词语卷）
 *   2. renderAnalytics:      家长学情诊断（四大能力维度薄弱项分析 + 一键提分直达）
 *   3. exportBackup / importBackup: 多孩学习档案 JSON 跨设备备份与恢复
 */
window.BeiyunP2Tools = (function () {
  "use strict";

  const PRINT_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`;
  const SHARE_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4"></path><path d="m7 9 5-5 5 5"></path><path d="M5 14v5h14v-5"></path></svg>`;
  const HELP_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.6 9a2.6 2.6 0 1 1 4.1 2.1c-.9.6-1.7 1.1-1.7 2.4"></path><path d="M12 17h.01"></path></svg>`;
  const PHONE_SVG = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"></rect><path d="M9 6h6M10 18h4"></path></svg>`;
  const REFRESH_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>`;

  const paperState = {
    kind: "weekly",     // "weekly" | "mistakes" | "dictation"
    showAnswers: true,
    seed: 1,
    cacheKey: "",
    paperData: null
  };

  function esc(str) {
    return window.BeiyunCore ? window.BeiyunCore.escapeHtml(str) : String(str == null ? "" : str);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function collectGradeWords(grade, count) {
    const groups = Array.isArray(window.COPYBOOK_WORDS) ? window.COPYBOOK_WORDS : [];
    const matched = grade ? groups.filter((g) => Number(g.grade) === grade) : groups;
    const src = matched.length ? matched : groups;
    const pool = [];
    const seen = new Set();
    src.forEach((g) => {
      (g.items || []).forEach((it) => {
        if (it && it.word && !seen.has(it.word)) {
          seen.add(it.word);
          pool.push(it);
        }
      });
    });
    return shuffle(pool).slice(0, count);
  }

  function buildPaperData(kind, grade, child) {
    const quizzes = (window.CHINESE_DATA && window.CHINESE_DATA.quizzes) || [];
    const gradeQuizzes = grade ? quizzes.filter((q) => Number(q.grade) === grade) : quizzes;
    const qPool = gradeQuizzes.length >= 6 ? gradeQuizzes : quizzes;

    if (kind === "dictation") {
      return {
        title: `看拼音写词语专项听写卷`,
        words: collectGradeWords(grade, 16),
        questions: []
      };
    }

    if (kind === "mistakes") {
      const mIds = (child && Array.isArray(child.mistakes)) ? child.mistakes : [];
      const mList = quizzes.filter((q) => mIds.includes(q.id));
      return {
        title: `专属错题清零重练卷`,
        words: [],
        questions: mList
      };
    }

    // weekly: 8 words + 6 choices + 4 interactive (match/fill/order)
    const choices = shuffle(qPool.filter((q) => !q.type || q.type === "choice")).slice(0, 6);
    const interactive = shuffle(qPool.filter((q) => q.type && q.type !== "choice")).slice(0, 4);
    return {
      title: `周末语文综合小测卷`,
      words: collectGradeWords(grade, 8),
      questions: choices.concat(interactive)
    };
  }

  function renderPrintableQuestion(q, idx) {
    const type = q.type || "choice";
    const stem = esc(q.question).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    if (type === "match") {
      const pairs = q.pairs || [];
      const rightShuffled = pairs.map((p) => p.right).slice().reverse();
      return `
        <div class="paper-q">
          <div class="paper-q-title">${idx + 1}. 【连线配对】${stem}</div>
          <div class="paper-match-grid">
            <div>${pairs.map((p, i) => `<div>(${i + 1}) ${esc(p.left)}</div>`).join("")}</div>
            <div>${rightShuffled.map((r, i) => `<div>${String.fromCharCode(65 + i)}. ${esc(r)}</div>`).join("")}</div>
          </div>
        </div>
      `;
    }

    if (type === "order") {
      const items = (q.items || []).slice().reverse();
      return `
        <div class="paper-q">
          <div class="paper-q-title">${idx + 1}. 【句子排序】${stem}（在括号里填序号 1–${items.length}）</div>
          <div class="paper-order-lines">
            ${items.map((t) => `<div>（　　）${esc(t)}</div>`).join("")}
          </div>
        </div>
      `;
    }

    if (type === "fill") {
      const pool = (q.pool || q.blanks || []).join("　　");
      return `
        <div class="paper-q">
          <div class="paper-q-title">${idx + 1}. 【选词填空】${stem}</div>
          <div class="paper-pool-line">备选词：${esc(pool)}</div>
        </div>
      `;
    }

    return `
      <div class="paper-q">
        <div class="paper-q-title">${idx + 1}. ${stem}</div>
        <div class="paper-opts">
          ${(q.options || []).map((o, i) => `<span>${String.fromCharCode(65 + i)}. ${esc(o)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    const lines = [];
    let cur = "";
    for (const ch of String(text || "")) {
      if (ch === "\n") {
        lines.push(cur);
        cur = "";
        continue;
      }
      if (cur && ctx.measureText(cur + ch).width > maxWidth) {
        lines.push(cur);
        cur = ch;
      } else {
        cur += ch;
      }
    }
    if (cur || !lines.length) lines.push(cur);
    return lines;
  }

  function renderExamToCanvases(data, gradeLabel, childName, showAnswers, Engine) {
    if (typeof document === "undefined" || typeof document.createElement !== "function") return [];
    const W = 1240;
    const H = 1754;
    const MM = W / 210;
    const PT = MM * (25.4 / 72);
    const padX = 14 * MM;
    const padTop = 14 * MM;
    const padBottom = 13 * MM;
    const contentW = W - padX * 2;
    const bodyBottomY = H - padBottom - 8 * MM;
    const FONT_UI = '"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, sans-serif';
    const FONT_SERIF = '"Songti SC", "STSong", "Kaiti SC", "STKaiti", serif';

    const canvases = [];
    let ctx = null;
    let y = padTop;

    function startPage(isFirst) {
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvases.push(canvas);

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, W, H);
      ctx.textBaseline = "top";

      if (isFirst) {
        ctx.fillStyle = "#111827";
        ctx.font = `700 ${Math.round(16 * PT)}px ${FONT_SERIF}`;
        ctx.textAlign = "center";
        ctx.fillText(`北云学堂 · ${gradeLabel}${data.title}`, W / 2, padTop);

        ctx.font = `${Math.round(10 * PT)}px ${FONT_UI}`;
        ctx.fillStyle = "#475467";
        ctx.fillText(
          `姓名：${childName}    日期：____ 年 __ 月 __ 日    用时：____ 分钟    得分：______`,
          W / 2,
          padTop + 9.5 * MM
        );

        const lineY = padTop + 16.5 * MM;
        ctx.strokeStyle = "#1b438a";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padX, lineY);
        ctx.lineTo(padX + contentW, lineY);
        ctx.stroke();
        y = lineY + 6 * MM;
      } else {
        ctx.fillStyle = "#667085";
        ctx.font = `${Math.round(9 * PT)}px ${FONT_UI}`;
        ctx.textAlign = "left";
        ctx.fillText(`北云学堂 · ${gradeLabel}${data.title}（续页）`, padX, padTop);
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padX, padTop + 6 * MM);
        ctx.lineTo(padX + contentW, padTop + 6 * MM);
        ctx.stroke();
        y = padTop + 10 * MM;
      }
      ctx.textAlign = "left";
    }

    function ensureSpace(needH) {
      if (!ctx) startPage(true);
      else if (y + needH > bodyBottomY) startPage(false);
    }

    startPage(true);

    if (data.words.length > 0) {
      ensureSpace(12 * MM);
      ctx.fillStyle = "#1b438a";
      ctx.font = `700 ${Math.round(11.5 * PT)}px ${FONT_UI}`;
      ctx.fillText(`一、看拼音，写词语（共 ${data.words.length} 词）`, padX, y);
      y += 7.5 * MM;

      const cols = 4;
      const colW = contentW / cols;
      const boxSize = 9.5 * MM;
      const boxGap = 1.1 * MM;
      const rowH = 19 * MM;

      for (let i = 0; i < data.words.length; i += cols) {
        ensureSpace(rowH);
        for (let c = 0; c < cols && i + c < data.words.length; c++) {
          const item = data.words[i + c];
          const cx = padX + c * colW;
          ctx.fillStyle = "#475467";
          ctx.font = `${Math.round(9.2 * PT)}px ${FONT_UI}`;
          ctx.textAlign = "center";
          ctx.fillText(String(item.pinyin || ""), cx + colW / 2, y);

          const chars = Array.from(String(item.word || ""));
          const totalBoxW = chars.length * boxSize + Math.max(0, chars.length - 1) * boxGap;
          let bx = cx + (colW - totalBoxW) / 2;
          const by = y + 5 * MM;
          chars.forEach(() => {
            ctx.save();
            ctx.strokeStyle = "#475467";
            ctx.lineWidth = 1.2;
            ctx.strokeRect(bx, by, boxSize, boxSize);
            ctx.strokeStyle = "#cbd5e1";
            ctx.lineWidth = 0.9;
            ctx.setLineDash([3, 3]);
            ctx.beginPath();
            ctx.moveTo(bx + boxSize / 2, by);
            ctx.lineTo(bx + boxSize / 2, by + boxSize);
            ctx.moveTo(bx, by + boxSize / 2);
            ctx.lineTo(bx + boxSize, by + boxSize / 2);
            ctx.stroke();
            ctx.restore();
            bx += boxSize + boxGap;
          });
        }
        ctx.textAlign = "left";
        y += rowH;
      }
      y += 4 * MM;
    }

    if (data.questions.length > 0) {
      ensureSpace(14 * MM);
      ctx.fillStyle = "#1b438a";
      ctx.font = `700 ${Math.round(11.5 * PT)}px ${FONT_UI}`;
      ctx.fillText(`${data.words.length > 0 ? "二" : "一"}、综合积累与运用（共 ${data.questions.length} 题）`, padX, y);
      y += 8 * MM;

      const lineH = 5.6 * MM;
      data.questions.forEach((q, idx) => {
        const type = q.type || "choice";
        const cleanStem = String(q.question || "").replace(/\*\*(.+?)\*\*/g, "$1");
        let prefix = "";
        if (type === "match") prefix = "【连线配对】";
        else if (type === "order") prefix = "【句子排序】";
        else if (type === "fill") prefix = "【选词填空】";
        const titleText = `${idx + 1}. ${prefix}${cleanStem}${type === "order" ? `（在括号里填序号 1–${(q.items || []).length}）` : ""}`;

        ctx.font = `${Math.round(10.5 * PT)}px ${FONT_UI}`;
        const stemLines = wrapCanvasLines(ctx, titleText, contentW);
        const subLines = [];
        if (type === "match") {
          const pairs = q.pairs || [];
          const rightShuffled = pairs.map((p) => p.right).slice().reverse();
          pairs.forEach((p, i) => {
            subLines.push(`(${i + 1}) ${p.left}        ${String.fromCharCode(65 + i)}. ${rightShuffled[i] || ""}`);
          });
        } else if (type === "order") {
          (q.items || []).slice().reverse().forEach((t) => subLines.push(`（　　）${t}`));
        } else if (type === "fill") {
          const pool = (q.pool || q.blanks || []).join("　　");
          wrapCanvasLines(ctx, `备选词：${pool}`, contentW - 6 * MM).forEach((l) => subLines.push(l));
        } else {
          const optsText = (q.options || []).map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join("    ");
          wrapCanvasLines(ctx, optsText, contentW - 6 * MM).forEach((l) => subLines.push(l));
        }

        const blockH = (stemLines.length + subLines.length) * lineH + 4.5 * MM;
        ensureSpace(blockH);

        ctx.fillStyle = "#111827";
        ctx.font = `${Math.round(10.5 * PT)}px ${FONT_UI}`;
        stemLines.forEach((l) => {
          ctx.fillText(l, padX, y);
          y += lineH;
        });

        ctx.fillStyle = "#475467";
        ctx.font = `${Math.round(10 * PT)}px ${FONT_UI}`;
        subLines.forEach((l) => {
          ctx.fillText(l, padX + 5 * MM, y);
          y += lineH;
        });
        y += 3.5 * MM;
      });
    }

    if (showAnswers && (data.words.length > 0 || data.questions.length > 0)) {
      startPage(false);
      ctx.fillStyle = "#1b438a";
      ctx.font = `700 ${Math.round(11.5 * PT)}px ${FONT_UI}`;
      ctx.fillText("参考答案（家长核对用）", padX, y);
      y += 8 * MM;

      const ansLineH = 5.5 * MM;
      ctx.fillStyle = "#111827";
      ctx.font = `${Math.round(10 * PT)}px ${FONT_UI}`;
      if (data.words.length > 0) {
        const wAns = `看拼音写词语：${data.words.map((w, i) => `${i + 1}.${w.word}`).join("　")}`;
        wrapCanvasLines(ctx, wAns, contentW).forEach((l) => {
          ensureSpace(ansLineH);
          ctx.fillText(l, padX, y);
          y += ansLineH;
        });
        y += 3 * MM;
      }

      data.questions.forEach((q, i) => {
        const ans = Engine ? Engine.formatCorrectAnswer(q) : ((q.options && q.options[q.answer]) || "");
        wrapCanvasLines(ctx, `${i + 1}. ${ans}`, contentW).forEach((l) => {
          ensureSpace(ansLineH);
          ctx.fillText(l, padX, y);
          y += ansLineH;
        });
      });
    }

    // 统一补绘页脚页码
    const totalPages = canvases.length;
    canvases.forEach((canvas, idx) => {
      const pCtx = canvas.getContext("2d");
      if (!pCtx) return;
      pCtx.strokeStyle = "rgba(0,0,0,0.14)";
      pCtx.lineWidth = 1;
      pCtx.beginPath();
      pCtx.moveTo(padX, H - padBottom - 4 * MM);
      pCtx.lineTo(padX + contentW, H - padBottom - 4 * MM);
      pCtx.stroke();
      pCtx.fillStyle = "#667085";
      pCtx.font = `${Math.round(8.2 * PT)}px ${FONT_UI}`;
      pCtx.textBaseline = "top";
      pCtx.textAlign = "left";
      pCtx.fillText("北云学堂 · 语文组卷打印", padX, H - padBottom - 2 * MM);
      pCtx.textAlign = "right";
      pCtx.fillText(`第 ${idx + 1} 页 / 共 ${totalPages} 页`, padX + contentW, H - padBottom - 2 * MM);
    });

    return canvases;
  }

  function renderPaperGenerator(container, ctx) {
    if (!container) return;
    const grade = Number(ctx && ctx.grade) || 0;
    const child = (ctx && ctx.child) || { name: "同学", mistakes: [] };
    const gradeLabel = (window.BeiyunCore && window.BeiyunCore.GRADE_NAMES[grade]) || "全年级";
    const key = `${paperState.kind}_${grade}_${paperState.seed}_${(child.mistakes || []).length}`;

    if (paperState.cacheKey !== key || !paperState.paperData) {
      paperState.cacheKey = key;
      paperState.paperData = buildPaperData(paperState.kind, grade, child);
    }

    const data = paperState.paperData;
    const Engine = window.BeiyunQuizEngine;

    container.innerHTML = `
      <div class="card-surface no-print" style="padding:18px;margin-bottom:16px;">
        <div class="practice-type-strip" style="margin-bottom:12px;">
          <span class="meta-line" style="font-weight:600;color:var(--ink-2);">试卷类型：</span>
          <button type="button" class="practice-type-pill ${paperState.kind === "weekly" ? "active" : ""}" data-paper-kind="weekly">周末综合小测卷</button>
          <button type="button" class="practice-type-pill ${paperState.kind === "dictation" ? "active" : ""}" data-paper-kind="dictation">看拼音写词语听写卷</button>
          <button type="button" class="practice-type-pill ${paperState.kind === "mistakes" ? "active" : ""}" data-paper-kind="mistakes">错题清零重练卷 (${(child.mistakes || []).length})</button>
        </div>

        <div class="dict-start-bar">
          <div class="paper-action-group">
            <button type="button" class="btn-quiet" id="paperExportBtn">${SHARE_SVG} 导出 / 隔空打印</button>
            <button type="button" class="btn-primary" id="paperPrintBtn">${PRINT_SVG} 系统打印</button>
            <button type="button" class="btn-quiet paper-help-btn" id="paperHelpBtn" aria-expanded="false" aria-controls="paperHelpPanel" aria-label="手机打印帮助" title="手机打印帮助">${HELP_SVG}</button>
          </div>
          <button type="button" class="btn-quiet" id="paperRegenBtn">${REFRESH_SVG} 换一组新题</button>
          <label class="paper-toggle-label">
            <input type="checkbox" id="paperAnsToggle" ${paperState.showAnswers ? "checked" : ""} />
            <span>附带参考答案区</span>
          </label>
        </div>

        <div class="paper-help-panel" id="paperHelpPanel" hidden>
          ${PHONE_SVG}
          <div>
            <strong>手机打印小贴士</strong>
            <span id="paperHelpText">连接与设备相同的 Wi-Fi；iPhone 可在 Safari 直接使用「系统打印 (AirPrint)」。微信或 App 内请选择「导出 / 隔空打印」，再在系统分享菜单中点“打印”。</span>
          </div>
        </div>

        <div class="paper-print-notice" id="paperPrintNotice" role="status" aria-live="polite" hidden></div>
      </div>

      ${(paperState.kind === "mistakes" && data.questions.length === 0) ? `
        <div class="exam-sheet" style="text-align:center;">
          <h2>${esc(child.name)}目前没有错题</h2>
          <p class="section-sub" style="margin:0 auto;">错题本已清零，可切换「周末综合小测卷」或「看拼音写词语听写卷」打印练习！</p>
        </div>
      ` : `
        <section class="a4-paper-sheet" id="printableExamSheet">
          <header class="paper-header">
            <h2>北云学堂 · ${esc(gradeLabel)}${esc(data.title)}</h2>
            <div class="paper-student-bar">
              <span>姓名：${esc(child.name)}</span>
              <span>日期：____ 年 __ 月 __ 日</span>
              <span>用时：____ 分钟</span>
              <span>得分：______</span>
            </div>
          </header>

          ${data.words.length > 0 ? `
            <div class="paper-section">
              <h3>一、看拼音，写词语（共 ${data.words.length} 词）</h3>
              <div class="paper-words-grid">
                ${data.words.map((w) => `
                  <div class="paper-word-item">
                    <div class="paper-word-py">${esc(w.pinyin)}</div>
                    <div class="paper-word-boxes">
                      ${Array.from(w.word).map(() => `<span class="paper-tianzige"></span>`).join("")}
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          ` : ""}

          ${data.questions.length > 0 ? `
            <div class="paper-section">
              <h3>${data.words.length > 0 ? "二" : "一"}、综合积累与运用（共 ${data.questions.length} 题）</h3>
              ${data.questions.map((q, i) => renderPrintableQuestion(q, i)).join("")}
            </div>
          ` : ""}

          ${paperState.showAnswers ? `
            <div class="paper-section paper-answer-key">
              <h3>参考答案（家长核对用）</h3>
              ${data.words.length > 0 ? `
                <p><strong>看拼音写词语：</strong>${data.words.map((w, i) => `${i + 1}.${esc(w.word)}`).join("　")}</p>
              ` : ""}
              ${data.questions.length > 0 ? `
                <div class="paper-ans-list">
                  ${data.questions.map((q, i) => `
                    <div><strong>${i + 1}.</strong> ${esc(Engine ? Engine.formatCorrectAnswer(q) : ((q.options && q.options[q.answer]) || ""))}</div>
                  `).join("")}
                </div>
              ` : ""}
            </div>
          ` : ""}
        </section>
      `}
    `;

    container.querySelectorAll("[data-paper-kind]").forEach((btn) => {
      btn.addEventListener("click", () => {
        paperState.kind = btn.dataset.paperKind;
        renderPaperGenerator(container, ctx);
      });
    });

    const regen = container.querySelector("#paperRegenBtn");
    if (regen) {
      regen.addEventListener("click", () => {
        paperState.seed += 1;
        renderPaperGenerator(container, ctx);
      });
    }

    const ansToggle = container.querySelector("#paperAnsToggle");
    if (ansToggle) {
      ansToggle.addEventListener("change", () => {
        paperState.showAnswers = ansToggle.checked;
        renderPaperGenerator(container, ctx);
      });
    }

    const noticeEl = container.querySelector("#paperPrintNotice");
    const setPaperNotice = (msg) => {
      if (!noticeEl) return;
      const text = String(msg || "");
      noticeEl.textContent = text;
      noticeEl.hidden = !text;
    };

    const helpBtn = container.querySelector("#paperHelpBtn");
    const helpPanel = container.querySelector("#paperHelpPanel");
    const helpText = container.querySelector("#paperHelpText");
    if (helpText && window.BeiyunPrint && window.BeiyunPrint.MOBILE_PRINT_TIP) {
      helpText.textContent = window.BeiyunPrint.MOBILE_PRINT_TIP;
    }
    if (helpBtn && helpPanel) {
      helpBtn.addEventListener("click", () => {
        const nextOpen = helpPanel.hidden;
        helpPanel.hidden = !nextOpen;
        helpBtn.setAttribute("aria-expanded", String(nextOpen));
      });
    }

    const hasPrintableContent = !(paperState.kind === "mistakes" && data.questions.length === 0) &&
      (data.words.length > 0 || data.questions.length > 0);
    let cachedCanvases = null;
    const getCanvases = () => {
      if (!hasPrintableContent) return [];
      if (!cachedCanvases) {
        cachedCanvases = renderExamToCanvases(data, gradeLabel, child.name, paperState.showAnswers, Engine);
      }
      return cachedCanvases;
    };

    const buildPaperPrintOpts = () => {
      const canvases = getCanvases();
      const sheetEl = container.querySelector("#printableExamSheet");
      return {
        title: `${gradeLabel}${data.title}`,
        pageCount: hasPrintableContent ? Math.max(1, canvases.length) : 0,
        renderCanvas: (idx) => getCanvases()[idx] || null,
        buildStandaloneHtml: () => {
          if (!window.BeiyunPrint || !sheetEl) return "";
          let cssText = "";
          try {
            cssText = Array.from(document.styleSheets)
              .map((sheet) => Array.from(sheet.cssRules || []).map((r) => r.cssText).join("\n"))
              .join("\n");
          } catch (_) {}
          return window.BeiyunPrint.buildStandaloneHtml({
            title: `${gradeLabel}${data.title}`,
            pagesHtml: `<div class="a4-paper-sheet" style="width:210mm;min-height:297mm;background:#fff;padding:12mm 14mm;border-radius:0;">${sheetEl.innerHTML}</div>`,
            cssText
          });
        },
        onNotice: setPaperNotice
      };
    };

    const printBtn = container.querySelector("#paperPrintBtn");
    if (printBtn) {
      printBtn.disabled = !hasPrintableContent;
      printBtn.addEventListener("click", () => {
        if (window.BeiyunPrint) {
          window.BeiyunPrint.systemPrint(buildPaperPrintOpts());
        } else {
          window.print();
        }
      });
    }

    const exportBtn = container.querySelector("#paperExportBtn");
    if (exportBtn) {
      exportBtn.disabled = !hasPrintableContent;
      exportBtn.addEventListener("click", () => {
        if (window.BeiyunPrint) {
          window.BeiyunPrint.exportOrSharePrint(buildPaperPrintOpts());
        }
      });
    }
  }

  // ==================== 家长学情诊断 ====================
  function classifyDimension(category) {
    const c = String(category || "");
    if (/拼音|多音|形近|同音|查字|笔顺|字词|偏旁/.test(c)) return "字音与字形";
    if (/古诗|古文|日积月累|名言|节气|谚语/.test(c)) return "古诗文积累";
    if (/阅读|说明|名著|神话|寓言|看图/.test(c)) return "阅读与名著";
    return "词语与句子";
  }

  function renderAnalytics(container, ctx) {
    if (!container) return;
    const child = (ctx && ctx.child) || { name: "同学", stars: 0, streak: 0, bestCombo: 0, clearedCount: 0, mistakes: [] };
    const quizzes = (window.CHINESE_DATA && window.CHINESE_DATA.quizzes) || [];
    const mistakeObjs = quizzes.filter((q) => (child.mistakes || []).includes(q.id));

    const dims = ["字音与字形", "词语与句子", "古诗文积累", "阅读与名著"];
    const dimStats = dims.map((name) => {
      const mCount = mistakeObjs.filter((q) => classifyDimension(q.category) === name).length;
      // 初始掌握度按错题数和已通关数估算，直觉清晰
      const base = child.clearedCount > 0 ? 92 : 80;
      const score = Math.max(35, Math.min(100, base - mCount * 14));
      return { name, mCount, score };
    });

    const weakest = dimStats.slice().sort((a, b) => a.score - b.score)[0];

    container.innerHTML = `
      <div class="hall-lower-grid">
        <section class="card-surface" style="padding:20px;">
          <div class="card-head">
            <h2>${esc(child.name)}的四大维度掌握度</h2>
            <span class="meta-line">基于错题本与闯关记录</span>
          </div>
          <div class="nc-bars" style="margin-top:12px;">
            ${dimStats.map((d) => `
              <div class="nc-bar-row">
                <span class="nc-bar-label">${esc(d.name)}</span>
                <div class="nc-bar-track">
                  <div class="nc-bar-fill ${d.mCount >= 2 ? "warn" : ""}" style="width:${d.score}%"></div>
                </div>
                <strong class="nc-bar-val">${d.score}%</strong>
              </div>
              <div class="meta-line" style="margin:-4px 0 8px;">待清零错题：${d.mCount} 道</div>
            `).join("")}
          </div>
        </section>

        <section class="card-surface" style="padding:20px;">
          <div class="card-head">
            <h2>家长复盘建议</h2>
            <span class="q-type-tag">学习诊断</span>
          </div>
          <div class="report-kpi-grid">
            <div class="report-kpi"><strong>${child.clearedCount || 0}</strong><span>累计闯关</span></div>
            <div class="report-kpi"><strong>${child.streak || 0} 天</strong><span>连续打卡</span></div>
            <div class="report-kpi"><strong>${mistakeObjs.length} 道</strong><span>待清错题</span></div>
          </div>
          <p style="font-size:14.5px;line-height:1.65;color:var(--ink-2);margin:14px 0 18px;">
            ${mistakeObjs.length > 0
              ? `当前最需要优先巩固的是<strong>「${esc(weakest.name)}」</strong>（待清错题 ${weakest.mCount} 道）。建议先重练错题本，再打印一份错题重练卷纸笔过一遍，提分最快。`
              : `目前错题本已全部清零！建议保持每天 10 分钟「智能听写 + 专项闯关」，周末打印 1 份综合小测卷保持考场手感。`}
          </p>
          <div class="dict-start-bar">
            ${mistakeObjs.length > 0 ? `<button type="button" class="btn-primary" id="repRetryMistakesBtn">立即消灭错题</button>` : `<button type="button" class="btn-primary" id="repGoDictationBtn">去做每日听写</button>`}
            <button type="button" class="btn-quiet" id="repGoPaperBtn">${PRINT_SVG} 去打印 A4 小测卷</button>
          </div>
        </section>
      </div>
    `;

    const retryBtn = container.querySelector("#repRetryMistakesBtn");
    if (retryBtn && ctx && ctx.onRetryMistakes) retryBtn.addEventListener("click", ctx.onRetryMistakes);

    const dictBtn = container.querySelector("#repGoDictationBtn");
    if (dictBtn && ctx && ctx.onGoDictation) dictBtn.addEventListener("click", ctx.onGoDictation);

    const paperBtn = container.querySelector("#repGoPaperBtn");
    if (paperBtn && ctx && ctx.onGoPaper) paperBtn.addEventListener("click", ctx.onGoPaper);
  }

  // ==================== 多孩档案 JSON 导出 / 导入 ====================
  function exportBackup(stateObj) {
    const payload = {
      app: "beiyun-chinese-learning-hub",
      version: 1,
      exportedAt: new Date().toISOString(),
      data: {
        profiles: stateObj.profiles || [],
        activeChildId: stateObj.activeChildId || "",
        theme: stateObj.theme || "light",
        soundOn: stateObj.soundOn !== false
      }
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `北云学堂档案备份_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function importBackup(file, onSuccess, onError) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ""));
        const data = parsed && parsed.data ? parsed.data : parsed;
        if (!data || !Array.isArray(data.profiles)) {
          throw new Error("文件格式不正确，请选择北云学堂导出的 JSON 备份文件");
        }
        if (onSuccess) onSuccess(data);
      } catch (err) {
        if (onError) onError(err.message || "备份文件解析失败");
      }
    };
    reader.onerror = () => {
      if (onError) onError("读取文件失败");
    };
    reader.readAsText(file, "utf-8");
  }

  return {
    renderPaperGenerator,
    renderAnalytics,
    exportBackup,
    importBackup
  };
})();
