/**
 * 北云学堂 · 智能报听写 & 看拼音写词语自测工坊（独立组件）
 * 复用 window.COPYBOOK_WORDS（1–6 年级 360+ 高频同步双字词与四字成语），
 * 支持：
 *   1. 语音自动报听写（纸笔听写 + 间隔倒计时 + 核对卡 + 错词重听）
 *   2. 看拼音写词语（在线输入自测 + 语音提示 + 错词复练）
 * 零构建依赖，兼容 file:// 与静态 HTTP。
 */
window.BeiyunDictation = (function () {
  "use strict";

  const ICONS = {
    play: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    pause: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>`,
    volume: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    prev: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,
    next: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    cross: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    printer: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`
  };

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

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // 内部状态
  const st = {
    mode: "audio",          // "audio" | "pinyin"
    stage: "setup",         // "setup" | "running" | "review"
    groupId: "all",
    count: 8,               // 8 | 12 | 16 | 0(全部)
    repeats: 2,             // 2 | 3
    intervalSec: 8,         // 5 | 8 | 12
    showPinyinHint: false,
    words: [],              // [{ word, pinyin }]
    index: 0,
    paused: false,
    countdown: 0,
    marks: {},              // { [idx]: "ok" | "wrong" }
    inputs: {},             // { [idx]: string } 在线自测输入
    checkedOnline: false,
    rewarded: false,
    lastGrade: -1
  };

  let timerHandle = null;
  let speakRepeatTimer = null;
  let currentContainer = null;
  let currentCtx = null;

  function clearTimers() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    if (speakRepeatTimer) {
      clearTimeout(speakRepeatTimer);
      speakRepeatTimer = null;
    }
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function stop() {
    clearTimers();
    st.paused = true;
  }

  function speakOnce(text, onDone) {
    if (!("speechSynthesis" in window)) {
      if (onDone) onDone();
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.86;
      const voices = window.speechSynthesis.getVoices() || [];
      const zh = voices.find((v) => /zh[-_]?CN/i.test(v.lang) && /Ting|Meijia|Xiaoxiao|Google|Microsoft/i.test(v.name))
        || voices.find((v) => /zh/i.test(v.lang));
      if (zh) u.voice = zh;
      u.onend = () => { if (onDone) onDone(); };
      u.onerror = () => { if (onDone) onDone(); };
      window.speechSynthesis.speak(u);
    } catch (_) {
      if (onDone) onDone();
    }
  }

  function getGradeGroups(grade) {
    const all = Array.isArray(window.COPYBOOK_WORDS) ? window.COPYBOOK_WORDS : [];
    const g = Number(grade) || 0;
    if (g === 0) return all;
    const matched = all.filter((grp) => Number(grp.grade) === g);
    return matched.length > 0 ? matched : all;
  }

  function collectWords(grade, groupId, count) {
    const groups = getGradeGroups(grade);
    let pool = [];
    if (groupId === "all") {
      groups.forEach((g) => { pool = pool.concat(g.items || []); });
    } else {
      const target = groups.find((g) => g.id === groupId) || groups[0];
      pool = target ? (target.items || []).slice() : [];
    }
    // 去重
    const seen = new Set();
    const unique = pool.filter((item) => {
      if (!item || !item.word || seen.has(item.word)) return false;
      seen.add(item.word);
      return true;
    });
    const shuffled = shuffle(unique);
    return (count > 0 && shuffled.length > count) ? shuffled.slice(0, count) : shuffled;
  }

  function speakCurrentWordWithRepeats() {
    clearTimers();
    const item = st.words[st.index];
    if (!item) return;

    let spoken = 0;
    const totalRepeats = st.repeats;

    function runSpeak() {
      if (st.paused || st.stage !== "running" || st.mode !== "audio") return;
      spoken += 1;
      const prompt = spoken === 1 ? `第${st.index + 1}个，${item.word}` : item.word;
      speakOnce(prompt, () => {
        if (st.paused || st.stage !== "running" || st.mode !== "audio") return;
        if (spoken < totalRepeats) {
          speakRepeatTimer = setTimeout(runSpeak, 1100);
        } else {
          startCountdownForNext();
        }
      });
    }

    st.countdown = st.intervalSec;
    updateCountdownDom();
    runSpeak();
  }

  function updateCountdownDom() {
    const el = document.getElementById("dictCountdownLabel");
    if (el) {
      el.textContent = st.paused
        ? "已暂停"
        : (st.countdown > 0 ? `${st.countdown} 秒后播报下一个` : "正在播报中…");
    }
  }

  function startCountdownForNext() {
    if (timerHandle) clearInterval(timerHandle);
    st.countdown = st.intervalSec;
    updateCountdownDom();

    timerHandle = setInterval(() => {
      if (st.paused || st.stage !== "running") return;
      st.countdown -= 1;
      updateCountdownDom();
      if (st.countdown <= 0) {
        clearInterval(timerHandle);
        timerHandle = null;
        if (st.index + 1 < st.words.length) {
          st.index += 1;
          rerender();
          speakCurrentWordWithRepeats();
        } else {
          st.stage = "review";
          st.paused = false;
          rerender();
          if (currentCtx && currentCtx.showToast) {
            currentCtx.showToast("全部播报完毕，请对照田字格核对答案！");
          }
        }
      }
    }, 1000);
  }

  function startSession(customWords) {
    clearTimers();
    const grade = currentCtx ? currentCtx.grade : 0;
    const words = Array.isArray(customWords) && customWords.length > 0
      ? customWords.slice()
      : collectWords(grade, st.groupId, st.count);

    if (words.length === 0) {
      if (currentCtx && currentCtx.showToast) currentCtx.showToast("当前词库为空，请切换其他词组");
      return;
    }

    st.words = words;
    st.index = 0;
    st.paused = false;
    st.marks = {};
    st.inputs = {};
    st.checkedOnline = false;
    st.rewarded = false;
    st.stage = "running";
    rerender();

    if (st.mode === "audio") {
      speakCurrentWordWithRepeats();
    }
  }

  function renderSetup(grade) {
    const groups = getGradeGroups(grade);
    const totalCount = groups.reduce((acc, g) => acc + (g.items ? g.items.length : 0), 0);

    return `
      <div class="dict-panel card-surface">
        <div class="dict-mode-tabs" role="tablist" aria-label="听写模式">
          <button type="button" class="dict-mode-btn ${st.mode === "audio" ? "active" : ""}" data-dict-mode="audio">
            <span class="dict-mode-icon">${ICONS.volume}</span>
            <span>
              <strong>语音自动报听写</strong>
              <small>家长解放双手，孩子在纸上写，播完大字核对</small>
            </span>
          </button>
          <button type="button" class="dict-mode-btn ${st.mode === "pinyin" ? "active" : ""}" data-dict-mode="pinyin">
            <span class="dict-mode-icon">${ICONS.check}</span>
            <span>
              <strong>看拼音写词语（在线自测）</strong>
              <small>看声调拼音打字填写，实时红绿批改与错词复练</small>
            </span>
          </button>
        </div>

        <div class="dict-config-grid">
          <label class="dict-field">
            <span>选择听写词库</span>
            <select id="dictGroupSelect" class="article-select">
              <option value="all" ${st.groupId === "all" ? "selected" : ""}>本年级全部必考词（共 ${totalCount} 组）</option>
              ${groups.map((g) => `
                <option value="${esc(g.id)}" ${st.groupId === g.id ? "selected" : ""}>
                  ${esc(g.groupName)}（${(g.items || []).length} 词）
                </option>
              `).join("")}
            </select>
          </label>

          <label class="dict-field">
            <span>本次抽考词数</span>
            <div class="dict-pills">
              ${[8, 12, 16, 0].map((n) => `
                <button type="button" class="dict-pill ${st.count === n ? "active" : ""}" data-dict-count="${n}">
                  ${n === 0 ? "全部" : `${n} 词`}
                </button>
              `).join("")}
            </div>
          </label>

          ${st.mode === "audio" ? `
            <label class="dict-field">
              <span>每词播报次数</span>
              <div class="dict-pills">
                ${[2, 3].map((r) => `
                  <button type="button" class="dict-pill ${st.repeats === r ? "active" : ""}" data-dict-repeat="${r}">
                    读 ${r} 遍
                  </button>
                `).join("")}
              </div>
            </label>

            <label class="dict-field">
              <span>书写停顿时间</span>
              <div class="dict-pills">
                ${[5, 8, 12].map((sec) => `
                  <button type="button" class="dict-pill ${st.intervalSec === sec ? "active" : ""}" data-dict-interval="${sec}">
                    ${sec} 秒
                  </button>
                `).join("")}
              </div>
            </label>
          ` : ""}
        </div>

        <div class="dict-start-bar">
          <button type="button" class="btn-primary" id="dictStartBtn">
            ${ICONS.play} ${st.mode === "audio" ? "开始自动报听写" : "开始看拼音写词语"}
          </button>
          <button type="button" class="btn-quiet" id="dictJumpCopybookBtn">
            ${ICONS.printer} 去习字帖打印 A4 默写卷
          </button>
        </div>
      </div>
    `;
  }

  function renderAudioRunning() {
    const item = st.words[st.index] || { word: "", pinyin: "" };
    const pct = Math.round(((st.index + 1) / Math.max(1, st.words.length)) * 100);
    return `
      <div class="exam-sheet dict-stage">
        <div class="game-hud">
          <span class="meta-line" style="font-weight:600;color:var(--ink-2);">语音报听写 · 第 ${st.index + 1} / ${st.words.length} 词</span>
          <span class="meta-line" id="dictCountdownLabel">${st.paused ? "已暂停" : "正在播报中…"}</span>
        </div>

        <div class="task-progress-track" style="margin-bottom:22px;">
          <div class="task-progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="dict-hero-box">
          <div class="dict-index-badge">第 ${st.index + 1} 词</div>
          <div class="dict-pinyin-display">
            ${st.showPinyinHint ? esc(item.pinyin) : "请认真听读并在听写本上书写"}
          </div>
          <div class="dict-char-boxes" aria-hidden="true">
            ${Array.from(item.word).map(() => `<span class="dict-tianzige"></span>`).join("")}
          </div>
          <button type="button" class="btn-quiet" id="dictToggleHintBtn" style="margin-top:14px;font-size:13px;">
            ${st.showPinyinHint ? "隐藏拼音提示" : "卡壳了？偷看声调拼音"}
          </button>
        </div>

        <div class="dict-controls-row">
          <button type="button" class="btn-quiet" id="dictPrevBtn" ${st.index === 0 ? "disabled" : ""}>${ICONS.prev} 上一个</button>
          <button type="button" class="btn-quiet" id="dictReplayBtn">${ICONS.volume} 重读本词</button>
          <button type="button" class="btn-primary" id="dictPauseBtn">
            ${st.paused ? `${ICONS.play} 继续播报` : `${ICONS.pause} 暂停`}
          </button>
          <button type="button" class="btn-quiet" id="dictNextBtn">
            ${st.index + 1 < st.words.length ? `下一个 ${ICONS.next}` : "结束并核对"}
          </button>
        </div>

        <div style="margin-top:16px;text-align:center;">
          <button type="button" class="btn-quiet" id="dictFinishEarlyBtn" style="font-size:13px;">提前结束并核对答案</button>
        </div>
      </div>
    `;
  }

  function renderPinyinRunning() {
    const checked = st.checkedOnline;
    let okCount = 0;
    if (checked) {
      st.words.forEach((w, i) => {
        if ((st.inputs[i] || "").trim() === w.word) okCount += 1;
      });
    }

    return `
      <div class="exam-sheet dict-stage">
        <div class="game-hud">
          <span class="meta-line" style="font-weight:600;color:var(--ink-2);">看拼音写词语 · 共 ${st.words.length} 词</span>
          ${checked
            ? `<span class="meta-line" style="color:var(--pine);font-weight:700;">得分 ${okCount} / ${st.words.length}</span>`
            : `<span class="meta-line">点击喇叭可听读音，填完统一交卷</span>`}
        </div>

        <div class="dict-pinyin-grid">
          ${st.words.map((item, idx) => {
            const val = st.inputs[idx] || "";
            const isOk = checked && val.trim() === item.word;
            const isWrong = checked && val.trim() !== item.word;
            return `
              <div class="dict-pinyin-card ${isOk ? "correct" : ""} ${isWrong ? "wrong" : ""}">
                <div class="dict-pinyin-top">
                  <span class="dict-card-num">${idx + 1}</span>
                  <span class="dict-card-py">${esc(item.pinyin)}</span>
                  <button type="button" class="dict-speak-mini" data-dict-speak="${esc(item.word)}" aria-label="朗读词语">${ICONS.volume}</button>
                </div>
                <input
                  type="text"
                  class="dict-word-input"
                  data-dict-input="${idx}"
                  value="${esc(val)}"
                  placeholder="输入 ${item.word.length} 个汉字"
                  maxlength="${item.word.length + 2}"
                  autocomplete="off"
                  ${checked ? "disabled" : ""}
                />
                ${checked ? `
                  <div class="dict-check-foot">
                    ${isOk
                      ? `<span class="dict-ok-text">${ICONS.check} 正确</span>`
                      : `<span class="dict-wrong-text">${ICONS.cross} 正解：<strong>${esc(item.word)}</strong></span>`}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>

        <div class="dict-start-bar" style="margin-top:22px;">
          ${!checked ? `
            <button type="button" class="btn-primary" id="dictSubmitOnlineBtn">${ICONS.check} 交卷批改</button>
            <button type="button" class="btn-quiet" id="dictBackSetupBtn">返回重选词库</button>
          ` : `
            ${okCount < st.words.length ? `<button type="button" class="btn-primary" id="dictRetryWrongBtn">仅重练错词（${st.words.length - okCount} 词）</button>` : ""}
            <button type="button" class="btn-quiet" id="dictRestartBtn">换一组再测</button>
            <button type="button" class="btn-quiet" id="dictBackSetupBtn">返回设置</button>
          `}
        </div>
      </div>
    `;
  }

  function renderAudioReview() {
    const wrongWords = st.words.filter((_, i) => st.marks[i] === "wrong");
    const okCount = st.words.filter((_, i) => st.marks[i] === "ok").length;
    const markedCount = okCount + wrongWords.length;

    return `
      <div class="exam-sheet dict-stage">
        <div class="game-hud">
          <span class="meta-line" style="font-weight:600;color:var(--ink-2);">听写答案核对卡（共 ${st.words.length} 词）</span>
          <span class="meta-line">已核对 ${markedCount}/${st.words.length} · 写对 ${okCount} 词</span>
        </div>
        <p class="section-sub" style="margin:0 0 16px;">对照孩子听写本，点击下方「对 / 错」标记结果，写错的词可一键重新听写。</p>

        <div class="dict-review-grid">
          ${st.words.map((item, idx) => {
            const mark = st.marks[idx] || "";
            return `
              <div class="dict-review-card ${mark}">
                <div class="dict-review-head">
                  <span class="dict-card-num">${idx + 1}</span>
                  <span class="dict-review-py">${esc(item.pinyin)}</span>
                  <button type="button" class="dict-speak-mini" data-dict-speak="${esc(item.word)}" aria-label="朗读">${ICONS.volume}</button>
                </div>
                <div class="dict-review-word">${esc(item.word)}</div>
                <div class="dict-mark-btns">
                  <button type="button" class="dict-mark-btn ok ${mark === "ok" ? "active" : ""}" data-mark-idx="${idx}" data-mark-val="ok">${ICONS.check} 写对</button>
                  <button type="button" class="dict-mark-btn wrong ${mark === "wrong" ? "active" : ""}" data-mark-idx="${idx}" data-mark-val="wrong">${ICONS.cross} 写错</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="dict-start-bar" style="margin-top:22px;">
          ${wrongWords.length > 0 ? `
            <button type="button" class="btn-primary" id="dictRetryWrongBtn">仅重听错词（${wrongWords.length} 词）</button>
          ` : `
            <button type="button" class="btn-primary" id="dictClaimRewardBtn" ${st.rewarded ? "disabled" : ""}>
              ${st.rewarded ? "已领取听写学霸星" : "全部核对完成 · 领取学霸星"}
            </button>
          `}
          <button type="button" class="btn-quiet" id="dictJumpCopybookBtn">${ICONS.printer} 去习字帖练字</button>
          <button type="button" class="btn-quiet" id="dictBackSetupBtn">返回听写设置</button>
        </div>
      </div>
    `;
  }

  function rerender() {
    if (!currentContainer || !currentCtx) return;
    render(currentContainer, currentCtx);
  }

  function render(container, ctx) {
    currentContainer = container;
    currentCtx = ctx || {};
    const grade = Number(currentCtx.grade) || 0;

    // 切换孩子或年级时重置词组选择
    if (st.lastGrade !== grade) {
      st.lastGrade = grade;
      st.groupId = "all";
      if (st.stage !== "setup") {
        clearTimers();
        st.stage = "setup";
      }
    }

    let html = "";
    if (st.stage === "setup") {
      html = renderSetup(grade);
    } else if (st.stage === "running" && st.mode === "audio") {
      html = renderAudioRunning();
    } else if (st.stage === "running" && st.mode === "pinyin") {
      html = renderPinyinRunning();
    } else {
      html = renderAudioReview();
    }

    container.innerHTML = html;
    bindEvents(container);
  }

  function bindEvents(container) {
    container.querySelectorAll("[data-dict-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.mode = btn.dataset.dictMode;
        rerender();
      });
    });

    const groupSel = container.querySelector("#dictGroupSelect");
    if (groupSel) {
      groupSel.addEventListener("change", () => {
        st.groupId = groupSel.value;
      });
    }

    container.querySelectorAll("[data-dict-count]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.count = Number(btn.dataset.dictCount);
        rerender();
      });
    });

    container.querySelectorAll("[data-dict-repeat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.repeats = Number(btn.dataset.dictRepeat);
        rerender();
      });
    });

    container.querySelectorAll("[data-dict-interval]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.intervalSec = Number(btn.dataset.dictInterval);
        rerender();
      });
    });

    const startBtn = container.querySelector("#dictStartBtn");
    if (startBtn) {
      startBtn.addEventListener("click", () => startSession());
    }

    const jumpCopybook = container.querySelector("#dictJumpCopybookBtn");
    if (jumpCopybook) {
      jumpCopybook.addEventListener("click", () => {
        clearTimers();
        if (currentCtx && currentCtx.onJumpCopybook) currentCtx.onJumpCopybook();
      });
    }

    const toggleHint = container.querySelector("#dictToggleHintBtn");
    if (toggleHint) {
      toggleHint.addEventListener("click", () => {
        st.showPinyinHint = !st.showPinyinHint;
        rerender();
      });
    }

    const prevBtn = container.querySelector("#dictPrevBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (st.index > 0) {
          st.index -= 1;
          st.paused = false;
          rerender();
          speakCurrentWordWithRepeats();
        }
      });
    }

    const nextBtn = container.querySelector("#dictNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        clearTimers();
        if (st.index + 1 < st.words.length) {
          st.index += 1;
          st.paused = false;
          rerender();
          speakCurrentWordWithRepeats();
        } else {
          st.stage = "review";
          st.paused = false;
          rerender();
        }
      });
    }

    const replayBtn = container.querySelector("#dictReplayBtn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        st.paused = false;
        rerender();
        speakCurrentWordWithRepeats();
      });
    }

    const pauseBtn = container.querySelector("#dictPauseBtn");
    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        st.paused = !st.paused;
        if (st.paused) {
          clearTimers();
          rerender();
        } else {
          rerender();
          speakCurrentWordWithRepeats();
        }
      });
    }

    const finishEarlyBtn = container.querySelector("#dictFinishEarlyBtn");
    if (finishEarlyBtn) {
      finishEarlyBtn.addEventListener("click", () => {
        clearTimers();
        st.stage = "review";
        rerender();
      });
    }

    // 在线看拼音写词语输入绑定
    container.querySelectorAll("[data-dict-input]").forEach((inp) => {
      inp.addEventListener("input", () => {
        st.inputs[Number(inp.dataset.dictInput)] = inp.value;
      });
    });

    container.querySelectorAll("[data-dict-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        speakOnce(btn.dataset.dictSpeak);
      });
    });

    const submitOnlineBtn = container.querySelector("#dictSubmitOnlineBtn");
    if (submitOnlineBtn) {
      submitOnlineBtn.addEventListener("click", () => {
        st.checkedOnline = true;
        let okCount = 0;
        st.words.forEach((w, i) => {
          if ((st.inputs[i] || "").trim() === w.word) okCount += 1;
        });
        if (!st.rewarded && okCount > 0 && currentCtx && currentCtx.onRewardStars) {
          st.rewarded = true;
          currentCtx.onRewardStars(okCount * 5, `看拼音写词语答对 ${okCount}/${st.words.length} 词`);
        }
        rerender();
      });
    }

    const retryWrongBtn = container.querySelector("#dictRetryWrongBtn");
    if (retryWrongBtn) {
      retryWrongBtn.addEventListener("click", () => {
        const wrongList = st.mode === "pinyin"
          ? st.words.filter((w, i) => (st.inputs[i] || "").trim() !== w.word)
          : st.words.filter((_, i) => st.marks[i] === "wrong");
        startSession(wrongList);
      });
    }

    const restartBtn = container.querySelector("#dictRestartBtn");
    if (restartBtn) {
      restartBtn.addEventListener("click", () => startSession());
    }

    const backSetupBtn = container.querySelector("#dictBackSetupBtn");
    if (backSetupBtn) {
      backSetupBtn.addEventListener("click", () => {
        clearTimers();
        st.stage = "setup";
        rerender();
      });
    }

    container.querySelectorAll("[data-mark-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.markIdx);
        st.marks[idx] = btn.dataset.markVal;
        rerender();
      });
    });

    const claimBtn = container.querySelector("#dictClaimRewardBtn");
    if (claimBtn) {
      claimBtn.addEventListener("click", () => {
        if (st.rewarded) return;
        const okCount = st.words.filter((_, i) => st.marks[i] !== "wrong").length;
        st.rewarded = true;
        if (currentCtx && currentCtx.onRewardStars) {
          currentCtx.onRewardStars(Math.max(10, okCount * 5), `完成 ${st.words.length} 词听写核对`);
        }
        rerender();
      });
    }
  }

  return {
    render,
    stop
  };
})();
