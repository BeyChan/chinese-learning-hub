/**
 * 北云学堂 · 多题型互动答题引擎（独立组件）
 * 支持四种题型：
 *   - choice: 单选题
 *   - match:  连线配对题（左右点选配对）
 *   - order:  句子排序题（点选排序 + 上下微调）
 *   - fill:   点选填空/默写题（字词块点选填入空位）
 * 零构建依赖，兼容 file:// 与静态 HTTP。
 */
window.BeiyunQuizEngine = (function () {
  "use strict";

  const UP_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>`;
  const DOWN_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
  const RESET_SVG = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>`;

  function esc(str) {
    if (window.BeiyunCore && window.BeiyunCore.escapeHtml) {
      return window.BeiyunCore.escapeHtml(str);
    }
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function rich(str) {
    if (window.BeiyunCore && window.BeiyunCore.formatRichText) {
      return window.BeiyunCore.formatRichText(str);
    }
    return esc(str).replace(/\*\*(.+?)\*\*/g, '<strong class="q-em">$1</strong>');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getType(q) {
    return (q && q.type) ? q.type : "choice";
  }

  function getTypeMeta(type) {
    switch (type) {
      case "match": return { id: "match", label: "连线配对", hint: "先点左侧一项，再点右侧对应项完成配对" };
      case "order": return { id: "order", label: "句子排序", hint: "用上下箭头调整顺序，排成通顺的一段话" };
      case "fill":  return { id: "fill",  label: "点选填空", hint: "点击下方字词块按顺序填入空位，点空位可撤回" };
      default:      return { id: "choice", label: "单项选择", hint: "选出最恰当的一项" };
    }
  }

  // 为当前题目初始化交互态
  function createQuestionState(q) {
    const type = getType(q);
    if (type === "match") {
      const pairs = Array.isArray(q.pairs) ? q.pairs : [];
      let rightOrder = shuffle(pairs.map((p, idx) => ({ idx, text: p.right })));
      // 尽量避免初始就完全对齐
      if (pairs.length > 1 && rightOrder.every((r, i) => r.idx === i)) {
        rightOrder.push(rightOrder.shift());
      }
      return {
        type: "match",
        rightOrder,
        activeLeft: null,
        // links[leftIdx] = rightOriginalIdx
        links: {},
        submitted: false,
        isCorrect: false
      };
    }

    if (type === "order") {
      const items = Array.isArray(q.items) ? q.items : [];
      let currentOrder = shuffle(items.map((text, idx) => ({ idx, text })));
      if (items.length > 1 && currentOrder.every((it, i) => it.idx === i)) {
        currentOrder.push(currentOrder.shift());
      }
      return {
        type: "order",
        currentOrder,
        submitted: false,
        isCorrect: false
      };
    }

    if (type === "fill") {
      const blanks = Array.isArray(q.blanks) ? q.blanks : [];
      const poolSource = Array.isArray(q.pool) && q.pool.length > 0 ? q.pool : blanks;
      const pool = shuffle(poolSource.map((text, idx) => ({ id: idx, text })));
      return {
        type: "fill",
        filled: blanks.map(() => null), // 存 pool 中的 item.id
        pool,
        submitted: false,
        isCorrect: false
      };
    }

    return {
      type: "choice",
      selected: null,
      submitted: false,
      isCorrect: false
    };
  }

  // 渲染题干 + 交互作答区
  function renderQuestionBody(q, qState) {
    const type = getType(q);
    const meta = getTypeMeta(type);
    const answered = Boolean(qState && qState.submitted);

    if (type === "match") {
      const pairs = q.pairs || [];
      const linkKeys = Object.keys(qState.links || {});
      const allPaired = linkKeys.length === pairs.length && pairs.length > 0;

      // 建立 rightIdx -> leftIdx 反查表，便于显示配对编号
      const rightToLeft = {};
      Object.entries(qState.links || {}).forEach(([lIdx, rIdx]) => {
        rightToLeft[rIdx] = Number(lIdx);
      });

      return `
        <div class="q-type-bar">
          <span class="q-type-tag">${meta.label}</span>
          <span class="meta-line">${meta.hint}</span>
        </div>
        <p class="exam-question">${rich(q.question)}</p>
        <div class="match-board">
          <div class="match-col">
            ${pairs.map((p, lIdx) => {
              const linkedRight = qState.links[lIdx];
              const hasLink = linkedRight !== undefined;
              const isSelected = qState.activeLeft === lIdx;
              let cls = "match-item";
              if (isSelected) cls += " active";
              if (hasLink) cls += " paired";
              if (answered) {
                cls += (linkedRight === lIdx) ? " correct" : " wrong";
              }
              return `
                <button type="button" class="${cls}" data-match-left="${lIdx}" ${answered ? "disabled" : ""}>
                  <span class="match-num">${lIdx + 1}</span>
                  <span class="match-text">${esc(p.left)}</span>
                  ${hasLink ? `<span class="match-badge">已配</span>` : ""}
                </button>
              `;
            }).join("")}
          </div>
          <div class="match-col">
            ${qState.rightOrder.map((rItem) => {
              const linkedLeft = rightToLeft[rItem.idx];
              const hasLink = linkedLeft !== undefined;
              let cls = "match-item right";
              if (hasLink) cls += " paired";
              if (answered) {
                cls += (linkedLeft === rItem.idx) ? " correct" : " wrong";
              }
              return `
                <button type="button" class="${cls}" data-match-right="${rItem.idx}" ${answered ? "disabled" : ""}>
                  ${hasLink ? `<span class="match-num paired-num">${linkedLeft + 1}</span>` : `<span class="match-num ghost">?</span>`}
                  <span class="match-text">${esc(rItem.text)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
        ${!answered ? `
          <div class="q-action-row">
            <button type="button" class="btn-quiet" data-q-reset="1">${RESET_SVG} 重置连线</button>
            <button type="button" class="btn-primary" data-q-submit="1" ${allPaired ? "" : "disabled"}>
              提交配对（${linkKeys.length}/${pairs.length}）
            </button>
          </div>
        ` : ""}
      `;
    }

    if (type === "order") {
      const list = qState.currentOrder || [];
      return `
        <div class="q-type-bar">
          <span class="q-type-tag">${meta.label}</span>
          <span class="meta-line">${meta.hint}</span>
        </div>
        <p class="exam-question">${rich(q.question)}</p>
        <div class="order-list">
          ${list.map((item, pos) => {
            let cls = "order-row";
            if (answered) {
              cls += (item.idx === pos) ? " correct" : " wrong";
            }
            return `
              <div class="${cls}">
                <span class="order-pos">${pos + 1}</span>
                <div class="order-text">${esc(item.text)}</div>
                ${!answered ? `
                  <div class="order-controls">
                    <button type="button" class="order-move-btn" data-order-up="${pos}" aria-label="上移" ${pos === 0 ? "disabled" : ""}>${UP_SVG}</button>
                    <button type="button" class="order-move-btn" data-order-down="${pos}" aria-label="下移" ${pos === list.length - 1 ? "disabled" : ""}>${DOWN_SVG}</button>
                  </div>
                ` : `
                  <span class="order-check-tag">${item.idx === pos ? "顺序正确" : `应排第 ${item.idx + 1}`}</span>
                `}
              </div>
            `;
          }).join("")}
        </div>
        ${!answered ? `
          <div class="q-action-row">
            <button type="button" class="btn-quiet" data-q-reset="1">${RESET_SVG} 重新打乱</button>
            <button type="button" class="btn-primary" data-q-submit="1">提交排序</button>
          </div>
        ` : ""}
      `;
    }

    if (type === "fill") {
      const blanks = q.blanks || [];
      const poolById = {};
      (qState.pool || []).forEach((it) => { poolById[it.id] = it; });
      const usedIds = new Set(qState.filled.filter((id) => id !== null));
      const allFilled = qState.filled.every((id) => id !== null);

      // 将题干中的 (___) 或（___）替换为交互空位按钮
      let blankCounter = 0;
      const stemHtml = rich(q.question).replace(/[（(]_{2,}[）)]/g, () => {
        const bIdx = blankCounter++;
        const chipId = qState.filled[bIdx];
        const chip = chipId !== null ? poolById[chipId] : null;
        let cls = "fill-slot";
        if (chip) cls += " filled";
        if (answered) {
          const ok = chip && chip.text === blanks[bIdx];
          cls += ok ? " correct" : " wrong";
        }
        const label = chip ? esc(chip.text) : `空 ${bIdx + 1}`;
        return `<button type="button" class="${cls}" data-fill-slot="${bIdx}" ${answered ? "disabled" : ""}>${label}</button>`;
      });

      return `
        <div class="q-type-bar">
          <span class="q-type-tag">${meta.label}</span>
          <span class="meta-line">${meta.hint}</span>
        </div>
        <p class="exam-question fill-stem">${stemHtml}</p>
        <div class="fill-pool" aria-label="候选字词块">
          ${qState.pool.map((item) => {
            const isUsed = usedIds.has(item.id);
            return `
              <button type="button" class="fill-chip ${isUsed ? "used" : ""}" data-fill-chip="${item.id}" ${(isUsed || answered) ? "disabled" : ""}>
                ${esc(item.text)}
              </button>
            `;
          }).join("")}
        </div>
        ${!answered ? `
          <div class="q-action-row">
            <button type="button" class="btn-quiet" data-q-reset="1">${RESET_SVG} 清空重填</button>
            <button type="button" class="btn-primary" data-q-submit="1" ${allFilled ? "" : "disabled"}>
              提交填空（${usedIds.size}/${blanks.length}）
            </button>
          </div>
        ` : ""}
      `;
    }

    // 默认 choice 单选题
    return `
      <p class="exam-question">${rich(q.question)}</p>
      <div class="exam-options">
        ${(q.options || []).map((opt, idx) => {
          let cls = "exam-opt";
          if (answered) {
            if (idx === q.answer) cls += " correct";
            else if (idx === qState.selected) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-opt="${idx}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${esc(opt)}</button>`;
        }).join("")}
      </div>
    `;
  }

  // 绑定交互事件
  function bindQuestionEvents(container, q, qState, callbacks) {
    if (!container || !q || !qState) return;
    const type = getType(q);
    const onMutate = callbacks && callbacks.onMutate ? callbacks.onMutate : () => {};
    const onSubmit = callbacks && callbacks.onSubmit ? callbacks.onSubmit : () => {};

    if (type === "choice") {
      container.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (qState.submitted) return;
          const idx = Number(btn.dataset.opt);
          qState.selected = idx;
          qState.submitted = true;
          qState.isCorrect = (idx === q.answer);
          onSubmit(qState.isCorrect);
        });
      });
      return;
    }

    if (type === "match") {
      container.querySelectorAll("[data-match-left]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (qState.submitted) return;
          const lIdx = Number(btn.dataset.matchLeft);
          if (qState.activeLeft === lIdx) {
            qState.activeLeft = null;
          } else {
            qState.activeLeft = lIdx;
          }
          onMutate();
        });
      });

      container.querySelectorAll("[data-match-right]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (qState.submitted) return;
          const rIdx = Number(btn.dataset.matchRight);
          if (qState.activeLeft === null) {
            // 若未选中左侧，但该右侧已配对，则取消配对
            Object.keys(qState.links).forEach((k) => {
              if (qState.links[k] === rIdx) delete qState.links[k];
            });
            onMutate();
            return;
          }
          // 先解除该右侧项原有的配对
          Object.keys(qState.links).forEach((k) => {
            if (qState.links[k] === rIdx) delete qState.links[k];
          });
          qState.links[qState.activeLeft] = rIdx;
          // 自动跳到下一个未配对的左侧项
          const nextUnpaired = (q.pairs || []).findIndex((_, i) => qState.links[i] === undefined);
          qState.activeLeft = nextUnpaired >= 0 ? nextUnpaired : null;
          onMutate();
        });
      });

      const resetBtn = container.querySelector("[data-q-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          qState.links = {};
          qState.activeLeft = null;
          onMutate();
        });
      }

      const submitBtn = container.querySelector("[data-q-submit]");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          if (qState.submitted) return;
          const pairs = q.pairs || [];
          const ok = pairs.length > 0 && pairs.every((_, idx) => qState.links[idx] === idx);
          qState.submitted = true;
          qState.isCorrect = ok;
          onSubmit(ok);
        });
      }
      return;
    }

    if (type === "order") {
      container.querySelectorAll("[data-order-up]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (qState.submitted) return;
          const pos = Number(btn.dataset.orderUp);
          if (pos > 0) {
            const arr = qState.currentOrder;
            [arr[pos - 1], arr[pos]] = [arr[pos], arr[pos - 1]];
            onMutate();
          }
        });
      });

      container.querySelectorAll("[data-order-down]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (qState.submitted) return;
          const pos = Number(btn.dataset.orderDown);
          const arr = qState.currentOrder;
          if (pos < arr.length - 1) {
            [arr[pos], arr[pos + 1]] = [arr[pos + 1], arr[pos]];
            onMutate();
          }
        });
      });

      const resetBtn = container.querySelector("[data-q-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          qState.currentOrder = shuffle(qState.currentOrder);
          onMutate();
        });
      }

      const submitBtn = container.querySelector("[data-q-submit]");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          if (qState.submitted) return;
          const ok = qState.currentOrder.every((item, pos) => item.idx === pos);
          qState.submitted = true;
          qState.isCorrect = ok;
          onSubmit(ok);
        });
      }
      return;
    }

    if (type === "fill") {
      container.querySelectorAll("[data-fill-chip]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (qState.submitted) return;
          const chipId = Number(btn.dataset.fillChip);
          const emptySlot = qState.filled.findIndex((v) => v === null);
          if (emptySlot >= 0) {
            qState.filled[emptySlot] = chipId;
            onMutate();
          }
        });
      });

      container.querySelectorAll("[data-fill-slot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (qState.submitted) return;
          const slotIdx = Number(btn.dataset.fillSlot);
          if (qState.filled[slotIdx] !== null) {
            qState.filled[slotIdx] = null;
            onMutate();
          }
        });
      });

      const resetBtn = container.querySelector("[data-q-reset]");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          qState.filled = qState.filled.map(() => null);
          onMutate();
        });
      }

      const submitBtn = container.querySelector("[data-q-submit]");
      if (submitBtn) {
        submitBtn.addEventListener("click", () => {
          if (qState.submitted) return;
          const poolById = {};
          qState.pool.forEach((it) => { poolById[it.id] = it.text; });
          const ok = (q.blanks || []).every((ans, i) => poolById[qState.filled[i]] === ans);
          qState.submitted = true;
          qState.isCorrect = ok;
          onSubmit(ok);
        });
      }
    }
  }

  // 错题本中统一格式化正确答案
  function formatCorrectAnswer(q) {
    const type = getType(q);
    if (type === "match") {
      return (q.pairs || []).map((p) => `${p.left} → ${p.right}`).join("；");
    }
    if (type === "order") {
      return (q.items || []).map((t, i) => `(${i + 1}) ${t}`).join(" ");
    }
    if (type === "fill") {
      return (q.blanks || []).join(" / ");
    }
    return (q.options && q.options[q.answer]) || "";
  }

  return {
    getType,
    getTypeMeta,
    createQuestionState,
    renderQuestionBody,
    bindQuestionEvents,
    formatCorrectAnswer
  };
})();
