// 青禾语文 · 多孩独立档案 + 语音朗读 + 今日一题主引擎
(function () {
  const DATA = window.CHINESE_DATA;
  const STORAGE_KEY = "qinghe_chinese_multichild_v4";
  const CIRCLE_NUMS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨", "⑩"];
  const GRADE_NAMES = ["全部年级", "一年级", "二年级", "三年级", "四年级", "五年级", "六年级"];
  const AVATAR_COLORS = [
    { hex: "#1B5E4E", name: "松绿" },
    { hex: "#D96B8C", name: "樱花粉" },
    { hex: "#E37C63", name: "蜜桃珊瑚" },
    { hex: "#8B6BB1", name: "丁香紫" },
    { hex: "#B84A78", name: "梅子玫红" },
    { hex: "#C4452C", name: "朱砂红" },
    { hex: "#C4831D", name: "琥珀金" },
    { hex: "#2E5C8A", name: "黛蓝" }
  ];

  const guestProfile = {
    id: "__guest__",
    name: "小朋友",
    grade: 0,
    color: "#1B5E4E",
    mistakes: [],
    streak: 0,
    lastCheckinDate: "",
    checkedTasks: {}
  };

  const defaultState = {
    view: "home",
    activeChildId: "",
    profiles: [],
    onboardingSkipped: false,
    foundationTab: "words",
    readingTab: "passages",
    activePassageId: "rp1",
    activeEssayId: "e1",
    writingTab: "essays",
    practiceTab: "quiz",
    maskMode: false,
    showPinyin: true,
    showPassagePinyin: true,
    showAllGradesContent: false,
    poemBlankMode: false,
    showZhipi: true,
    largeReading: false
  };

  let state = loadState();
  let miniQuizState = { quizId: null, selected: null };
  let speakingKey = null;
  let quizSession = {
    list: [],
    index: 0,
    selected: null,
    correctCount: 0,
    finished: false,
    isMistakeMode: false
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const merged = { ...defaultState, ...saved };
      if (!Array.isArray(merged.profiles)) merged.profiles = [];
      if (merged.profiles.length > 0 && !merged.profiles.some((p) => p.id === merged.activeChildId)) {
        merged.activeChildId = merged.profiles[0].id;
      }
      return merged;
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        activeChildId: state.activeChildId,
        profiles: state.profiles,
        onboardingSkipped: state.onboardingSkipped,
        showPinyin: state.showPinyin,
        showPassagePinyin: state.showPassagePinyin,
        showZhipi: state.showZhipi,
        largeReading: state.largeReading
      }));
    } catch {}
  }

  function activeChild() {
    if (state.profiles.length === 0) return guestProfile;
    return state.profiles.find((p) => p.id === state.activeChildId) || state.profiles[0];
  }

  function currentGrade() {
    return Number(activeChild().grade || 0);
  }

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function matchGrade(itemGrades) {
    const g = currentGrade();
    if (g === 0) return true;
    if (Array.isArray(itemGrades)) return itemGrades.includes(g);
    return itemGrades === g;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  /* ==================== 中文语音朗读 (Web Speech API) ==================== */
  function stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speakingKey = null;
    document.querySelectorAll("[data-speak-key]").forEach((btn) => {
      btn.classList.remove("speaking");
      btn.querySelector("span").textContent = "语音朗读";
    });
  }

  function toggleSpeak(key, text, btnEl) {
    if (!("speechSynthesis" in window)) {
      showToast("当前浏览器暂不支持语音朗读");
      return;
    }
    if (speakingKey === key) {
      stopSpeaking();
      return;
    }
    stopSpeaking();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = 0.92;
    speakingKey = key;
    if (btnEl) {
      btnEl.classList.add("speaking");
      btnEl.querySelector("span").textContent = "停止朗读";
    }
    utter.onend = () => stopSpeaking();
    utter.onerror = () => stopSpeaking();
    window.speechSynthesis.speak(utter);
  }

  const SPEAKER_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;

  /* ==================== 多孩切换与头部同步 ==================== */
  function updateHeader() {
    const hasProfiles = state.profiles.length > 0;
    const child = activeChild();
    const avatar = document.getElementById("activeChildAvatar");
    avatar.textContent = hasProfiles ? (child.name || "孩").slice(0, 1) : "+";
    avatar.style.background = hasProfiles ? (child.color || "#1B5E4E") : "#12352C";
    document.getElementById("activeChildName").textContent = hasProfiles ? child.name : "设置孩子档案";
    document.getElementById("activeChildGrade").textContent = hasProfiles ? (GRADE_NAMES[child.grade] || "全部年级") : "点击添加";

    const badge = document.getElementById("mistakeBadge");
    if (child.mistakes.length > 0) {
      badge.textContent = child.mistakes.length;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }

    renderChildPopover();
  }

  function renderChildPopover() {
    const list = document.getElementById("childPopoverList");
    if (state.profiles.length === 0) {
      list.innerHTML = `<div style="padding:10px 12px;font-size:13px;color:var(--ink-3);">还没有创建孩子档案，点击下方按钮添加。</div>`;
      return;
    }
    const cur = activeChild();
    list.innerHTML = state.profiles.map((p) => {
      const isActive = p.id === state.activeChildId;
      return `
        <button type="button" class="popover-child-btn ${isActive ? "active" : ""}" data-switch-child="${p.id}">
          <span class="child-avatar" style="background:${p.color || "#1B5E4E"}">${escapeHtml(p.name.slice(0, 1))}</span>
          <span class="popover-child-meta">
            <strong>${escapeHtml(p.name)} · ${GRADE_NAMES[p.grade] || "全部年级"}</strong>
            <span>打卡 ${p.streak || 0} 天 · 错题 ${p.mistakes.length} 道</span>
          </span>
          ${isActive ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12352C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ""}
        </button>
      `;
    }).join("") + `
      <div class="popover-quick-grade">
        <span>切换${escapeHtml(cur.name)}年级</span>
        <select id="popoverQuickGrade" aria-label="快捷切换当前孩子年级">
          ${GRADE_NAMES.map((gn, idx) => `<option value="${idx}" ${idx === cur.grade ? "selected" : ""}>${gn}</option>`).join("")}
        </select>
      </div>
    `;

    list.querySelectorAll("[data-switch-child]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchChild(btn.dataset.switchChild);
        document.getElementById("childPopover").hidden = true;
      });
    });

    const quickGradeSel = document.getElementById("popoverQuickGrade");
    if (quickGradeSel) {
      quickGradeSel.addEventListener("click", (e) => e.stopPropagation());
      quickGradeSel.addEventListener("change", () => {
        cur.grade = Number(quickGradeSel.value);
        saveState();
        switchChild(cur.id);
      });
    }
  }

  function renderRubyText(text, pinyinStr) {
    if (!pinyinStr) return escapeHtml(text);
    const pyList = pinyinStr.trim().split(/\s+/);
    let idx = 0;
    let html = "";
    for (const ch of text) {
      if (/[\u4e00-\u9fff]/.test(ch) && idx < pyList.length) {
        html += `<ruby>${ch}<rt>${escapeHtml(pyList[idx++])}</rt></ruby>`;
      } else {
        html += escapeHtml(ch);
      }
    }
    return html;
  }

  function switchChild(childId) {
    state.activeChildId = childId;
    const g = currentGrade();
    const matchedPassage = DATA.readingPassages.find((p) => p.grade === g);
    if (matchedPassage) state.activePassageId = matchedPassage.id;
    if (g >= 1 && g <= 2) {
      state.foundationTab = "pinyin";
      state.showPassagePinyin = true;
    } else if (state.foundationTab === "pinyin") {
      state.foundationTab = "words";
    }

    miniQuizState = { quizId: null, selected: null };
    quizSession.list = [];
    saveState();
    updateHeader();
    renderCurrentView();
    showToast(`已切换至「${activeChild().name}（${GRADE_NAMES[g]}）」的学习档案`);
  }

  function renderChildModal() {
    const list = document.getElementById("modalProfileList");
    if (state.profiles.length === 0) {
      list.innerHTML = `<div style="padding:14px;text-align:center;color:var(--ink-3);font-size:14px;">还没有孩子档案，请在下方添加第一位孩子。</div>`;
      return;
    }
    list.innerHTML = state.profiles.map((p) => {
      const isCurrent = p.id === state.activeChildId;
      return `
        <div class="profile-item ${isCurrent ? "active" : ""}">
          <div class="profile-top-row">
            <span class="child-avatar" style="background:${p.color || "#1B5E4E"}">${escapeHtml(p.name.slice(0, 1))}</span>
            <div class="profile-fields">
              <input type="text" class="profile-name-input" value="${escapeHtml(p.name)}" data-edit-name="${p.id}" maxlength="8" aria-label="修改孩子昵称" />
              <select class="profile-grade-select" data-edit-grade="${p.id}" aria-label="切换孩子年级">
                ${GRADE_NAMES.map((gn, idx) => `<option value="${idx}" ${idx === p.grade ? "selected" : ""}>${gn}</option>`).join("")}
              </select>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              ${isCurrent ? `<span class="meta-line" style="color:var(--pine);font-weight:600;">当前学习中</span>` : `<button type="button" class="btn-quiet" style="padding:5px 10px;font-size:12.5px;" data-use-child="${p.id}">切换</button>`}
              <button type="button" class="btn-quiet" style="padding:5px 9px;font-size:12.5px;color:var(--red-pen);" data-del-child="${p.id}">删除</button>
            </div>
          </div>
          <div class="profile-bottom-row">
            <div class="color-dots" role="group" aria-label="选择头像颜色">
              ${AVATAR_COLORS.map((c) => `
                <button type="button" class="color-dot ${p.color === c.hex ? "selected" : ""}" style="background:${c.hex}" title="${c.name}" data-edit-color="${p.id}" data-color-val="${c.hex}"></button>
              `).join("")}
            </div>
            <span class="meta-line">打卡 ${p.streak || 0} 天 · 错题 ${p.mistakes.length} 道</span>
          </div>
        </div>
      `;
    }).join("");

    list.querySelectorAll("[data-edit-name]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const target = state.profiles.find((p) => p.id === inp.dataset.editName);
        if (target && inp.value.trim()) {
          target.name = inp.value.trim();
          saveState();
          updateHeader();
          renderChildModal();
          renderCurrentView();
          showToast(`已更新昵称为「${target.name}」`);
        }
      });
    });

    list.querySelectorAll("[data-edit-grade]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const target = state.profiles.find((p) => p.id === sel.dataset.editGrade);
        if (target) {
          target.grade = Number(sel.value);
          saveState();
          if (target.id === state.activeChildId) {
            switchChild(target.id);
          } else {
            updateHeader();
            showToast(`已将「${target.name}」切换为${GRADE_NAMES[target.grade]}`);
          }
          renderChildModal();
        }
      });
    });

    list.querySelectorAll("[data-edit-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = state.profiles.find((p) => p.id === btn.dataset.editColor);
        if (target) {
          target.color = btn.dataset.colorVal;
          saveState();
          updateHeader();
          renderChildModal();
          showToast(`已更换「${target.name}」的头像色`);
        }
      });
    });

    list.querySelectorAll("[data-use-child]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchChild(btn.dataset.useChild);
        renderChildModal();
      });
    });

    list.querySelectorAll("[data-del-child]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const delId = btn.dataset.delChild;
        state.profiles = state.profiles.filter((p) => p.id !== delId);
        if (state.activeChildId === delId) {
          state.activeChildId = state.profiles[0] ? state.profiles[0].id : "";
        }
        saveState();
        updateHeader();
        renderChildModal();
        renderCurrentView();
        showToast("已删除该档案");
      });
    });
  }

  function handleCheckin(silent) {
    const child = activeChild();
    const today = todayStr();
    if (child.lastCheckinDate === today) {
      if (!silent) showToast(`${child.name}今天已经打卡，已连续坚持 ${child.streak} 天`);
      return;
    }
    child.streak = (child.streak || 0) + 1;
    child.lastCheckinDate = today;
    saveState();
    updateHeader();
    renderCurrentView();
    showToast(`${child.name}今日打卡成功！累计连续 ${child.streak} 天`);
  }

  function setView(viewName, subTab) {
    stopSpeaking();
    state.view = viewName;
    if (subTab) {
      if (viewName === "foundations") state.foundationTab = subTab;
      if (viewName === "reading") state.readingTab = subTab;
      if (viewName === "writing") state.writingTab = subTab;
      if (viewName === "practice") state.practiceTab = subTab;
    }

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderCurrentView() {
    if (state.view === "home") renderHome();
    else if (state.view === "foundations") renderFoundations();
    else if (state.view === "reading") renderReading();
    else if (state.view === "writing") renderWriting();
    else if (state.view === "practice") renderPractice();
  }

  /* ==================== 1. 课桌总览（深翠主视觉 + 今日一题 + 一键直达） ==================== */
  function pickMiniQuiz() {
    const pool = DATA.quizzes.filter((q) => matchGrade(q.grade));
    const list = pool.length ? pool : DATA.quizzes;
    let q = list.find((item) => item.id === miniQuizState.quizId);
    if (!q) {
      q = list[0];
      miniQuizState = { quizId: q.id, selected: null };
    }
    return { q, list };
  }

  function renderHome() {
    const root = document.getElementById("view-home");
    const child = activeChild();
    const gNum = currentGrade();
    const g = gNum === 0 ? null : DATA.grades.find((x) => x.id === gNum);
    const todayKey = todayStr();
    const checkedToday = child.lastCheckinDate === todayKey;

    const poemsForGrade = DATA.poems.filter((p) => matchGrade(p.grade));
    const dailyPoem = (poemsForGrade.length ? poemsForGrade : DATA.poems)[(new Date().getDate()) % (poemsForGrade.length || DATA.poems.length)];

    const tasks = g
      ? [
          { time: g.dailyPlan[0].time, task: g.dailyPlan[0].task, goView: "foundations", goSub: gNum <= 2 ? "pinyin" : "words", goText: gNum <= 2 ? "练拼音" : "去自测" },
          { time: g.dailyPlan[1].time, task: g.dailyPlan[1].task, goView: gNum <= 2 ? "foundations" : "reading", goSub: gNum <= 2 ? "poems" : "passages", goText: gNum <= 2 ? "去背诗" : "去精读" },
          { time: g.dailyPlan[2].time, task: g.dailyPlan[2].task, goView: gNum === 1 ? "copybook" : "writing", goSub: "essays", goText: gNum === 1 ? "去练字" : "去写作" }
        ]
      : [
          { time: "5 分钟", task: "在「基础」开启遮盖自测，抽查多音字或必背古诗", goView: "foundations", goSub: "words", goText: "去自测" },
          { time: "8 分钟", task: "在「阅读」精读 1 篇短文，红笔标出原文线索", goView: "reading", goSub: "passages", goText: "去精读" },
          { time: "7 分钟", task: "在「作文」拆解朱批范文，或在「字帖」打印描红", goView: "writing", goSub: "essays", goText: "去写作" }
        ];

    const doneCount = tasks.filter((_, idx) => child.checkedTasks[`${todayKey}_${gNum}_${idx}`]).length;
    const { q: miniQ, list: miniPool } = pickMiniQuiz();
    const miniAnswered = miniQuizState.selected !== null;

    const focusItems = g
      ? g.focus
      : [
          "1–2 年级重地基：拼音、笔顺识字、大声朗读习惯与看图写话六要素。",
          "3–4 年级破瓶颈：找中心句、概括段意、修辞入门，用五感法告别作文流水账。",
          "5–6 年级冲高分：说明方法、人物深度赏析、托物言志古诗与考场作文结构。"
        ];

    const parentTip = g
      ? g.parentTip
      : "两个孩子可以在右上角一键切换专属档案，各自的年级内容、打卡天数与错题本完全独立保存。";

    root.innerHTML = `
      <!-- 深翠艺术主视觉横幅 -->
      <section class="hero-banner">
        <div class="hero-main">
          <div class="hero-kicker">
            <span>${escapeHtml(child.name)}的专属档案</span>
            <span>·</span>
            <span>${g ? g.name : "全年级"}</span>
            <span>·</span>
            <span>今日任务 ${doneCount}/${tasks.length}</span>
            <span>·</span>
            <span>连续打卡 ${child.streak || 0} 天</span>
          </div>
          <h1>${g ? `${child.name}的${g.name}语文课桌` : `${child.name}的小学语文学习馆`}</h1>
          <p class="hero-desc">${g ? `${g.theme} · 建议每天专注 ${g.dailyMinutes} 分钟，轻松吃透字词、阅读与写作。` : "系统整合小学 1–6 年级字词、古诗、阅读理解公式、朱批范文与 A4 同步习字帖。"}</p>
          <div class="hero-actions">
            <button type="button" class="btn-hero-ivory" id="heroStartQuizBtn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              开始今日闯关
            </button>
            <button type="button" class="btn-hero-glass ${checkedToday ? "checked" : ""}" id="heroCheckinBtn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              ${checkedToday ? `今日已打卡 (${child.streak}天)` : "今日学习打卡"}
            </button>
          </div>
        </div>

        <div class="hero-verse-box">
          <div class="hero-verse-text">“${dailyPoem.lines[2].text}${dailyPoem.lines[3].text}”</div>
          <div class="hero-verse-author">${dailyPoem.dynasty} · ${dailyPoem.author}《${dailyPoem.title}》</div>
        </div>
      </section>

      <!-- 双栏 Bento 实用工作台 -->
      <div class="bento-grid">
        <div class="bento-col">
          <!-- 今日 3 步轻任务（每步可直接跳去练） -->
          <section class="card-surface">
            <div class="card-head">
              <h2>今日轻学习任务</h2>
              <span class="meta-line">已完成 ${doneCount} / ${tasks.length}</span>
            </div>
            <div class="task-list">
              ${tasks.map((t, idx) => {
                const tKey = `${todayKey}_${gNum}_${idx}`;
                const isDone = Boolean(child.checkedTasks[tKey]);
                return `
                  <div class="task-item ${isDone ? "done" : ""}">
                    <input type="checkbox" class="task-checkbox" data-tkey="${tKey}" ${isDone ? "checked" : ""} aria-label="标记完成" />
                    <div class="task-info">
                      <div class="task-time-label">${t.time}</div>
                      <div class="task-desc">${t.task}</div>
                    </div>
                    <button type="button" class="task-go-btn" data-go-view="${t.goView}" data-go-sub="${t.goSub}">${t.goText}</button>
                  </div>
                `;
              }).join("")}
            </div>
          </section>

          <!-- 首页即时「今日一题」 -->
          <section class="card-surface">
            <div class="card-head">
              <h2>今日一题 · 即时热身</h2>
              <button type="button" class="btn-quiet" style="padding:5px 11px;font-size:12.5px;" id="nextMiniQuizBtn">换一题</button>
            </div>
            <div class="meta-line" style="margin-bottom:8px;">${miniQ.grade}年级 · ${miniQ.category}</div>
            <p class="mini-quiz-q">${miniQ.question}</p>
            <div class="mini-quiz-opts">
              ${miniQ.options.map((opt, idx) => {
                let cls = "mini-opt";
                if (miniAnswered) {
                  if (idx === miniQ.answer) cls += " correct";
                  else if (idx === miniQuizState.selected) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-mini-opt="${idx}" ${miniAnswered ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${opt}</button>`;
              }).join("")}
            </div>
            ${miniAnswered ? `
              <div class="mini-explain">
                <strong style="color:${miniQuizState.selected === miniQ.answer ? "var(--pine)" : "var(--red-pen)"};">
                  ${miniQuizState.selected === miniQ.answer ? "答对了！" : "答错啦，已收入本孩错题本："}
                </strong>
                ${miniQ.explanation}
              </div>
            ` : ""}
          </section>
        </div>

        <div class="bento-col">
          <!-- 核心学习入口磁贴 -->
          <section class="card-surface">
            <div class="card-head">
              <h2>快速直达</h2>
              <span class="meta-line">错题本待清零 ${child.mistakes.length} 题</span>
            </div>
            <div class="quick-tiles">
              <button type="button" class="quick-tile" data-go-view="foundations" data-go-sub="words">
                <div class="tile-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
                </div>
                <div>
                  <strong>基础知识与古诗</strong>
                  <span>田字格多音字、修辞病句与语音背诗</span>
                </div>
              </button>

              <button type="button" class="quick-tile" data-go-view="reading" data-go-sub="passages">
                <div class="tile-icon red">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"></path><path d="M22 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8z"></path></svg>
                </div>
                <div>
                  <strong>阅读理解提分舱</strong>
                  <span>10 大答题公式与红笔线索高亮</span>
                </div>
              </button>

              <button type="button" class="quick-tile" data-go-view="writing" data-go-sub="essays">
                <div class="tile-icon gold">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"></path></svg>
                </div>
                <div>
                  <strong>作文与看图写话</strong>
                  <span>稿纸朱批范文、好词好句与提纲</span>
                </div>
              </button>

              <button type="button" class="quick-tile" data-go-view="copybook">
                <div class="tile-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="1"></rect><line x1="12" y1="3" x2="12" y2="21"></line><line x1="3" y1="12" x2="21" y2="12"></line></svg>
                </div>
                <div>
                  <strong>北云同步习字帖</strong>
                  <span>一年级写字表与自定义 A4 描红打印</span>
                </div>
              </button>
            </div>
          </section>

          <!-- 本年级提分要点与家长心法 -->
          <section class="card-surface">
            <h2>${g ? `${g.name}核心能力清单` : "小学三阶段提分重点"}</h2>
            <ul class="focus-list">
              ${focusItems.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            <div class="parent-callout">
              <strong>家长陪伴心法：</strong>${parentTip}
            </div>
          </section>
        </div>
      </div>
    `;

    document.getElementById("heroStartQuizBtn").addEventListener("click", () => setView("practice", "quiz"));
    document.getElementById("heroCheckinBtn").addEventListener("click", () => handleCheckin(false));

    root.querySelectorAll("[data-go-view]").forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.goView, btn.dataset.goSub));
    });

    root.querySelectorAll(".task-checkbox").forEach((chk) => {
      chk.addEventListener("change", () => {
        child.checkedTasks[chk.dataset.tkey] = chk.checked;
        saveState();
        const allDone = tasks.every((_, idx) => child.checkedTasks[`${todayKey}_${gNum}_${idx}`]);
        if (allDone) handleCheckin(true);
        else renderHome();
      });
    });

    root.querySelectorAll("[data-mini-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.miniOpt);
        miniQuizState.selected = idx;
        if (idx !== miniQ.answer && !child.mistakes.includes(miniQ.id)) {
          child.mistakes.push(miniQ.id);
          saveState();
          updateHeader();
        }
        renderHome();
      });
    });

    document.getElementById("nextMiniQuizBtn").addEventListener("click", () => {
      const curIdx = miniPool.findIndex((item) => item.id === miniQ.id);
      const nextQ = miniPool[(curIdx + 1) % miniPool.length];
      miniQuizState = { quizId: nextQ.id, selected: null };
      renderHome();
    });
  }

  /* ==================== 2. 基础知识库 ==================== */
  function renderFoundations() {
    const root = document.getElementById("view-foundations");
    const tab = state.foundationTab;
    let bodyHtml = "";

    if (tab === "pinyin" && DATA.pinyin) {
      const py = DATA.pinyin;
      bodyHtml = `
        <div class="controls-bar">
          <div class="meta-line">点击任意拼音卡片即可听标准中文读音，适合 1–2 年级跟读打牢拼音地基</div>
          <button type="button" class="btn-quiet" data-jump-copybook="1">去习字帖打印拼音描红</button>
        </div>

        <h2>声母表（23 个）</h2>
        <div class="pinyin-grid">
          ${py.initials.map((item) => `
            <button type="button" class="pinyin-tile" data-py-speak="${escapeHtml(item.speak)}">
              <span class="py-sym">${item.s}</span>
              <span class="py-hint">${item.hint}</span>
            </button>
          `).join("")}
        </div>

        ${py.finalsGroups.map((grp) => `
          <h2>${grp.name}</h2>
          <div class="pinyin-grid wide">
            ${grp.items.map((item) => `
              <button type="button" class="pinyin-tile" data-py-speak="${escapeHtml(item.speak)}">
                <span class="py-sym">${item.s}</span>
                <span class="py-tones">${item.tones}</span>
                <span class="py-hint">${item.hint}</span>
              </button>
            `).join("")}
          </div>
        `).join("")}

        <h2>整体认读音节（16 个 · 直接读不拼读）</h2>
        <div class="pinyin-grid">
          ${py.wholeSyllables.map((item) => `
            <button type="button" class="pinyin-tile" data-py-speak="${escapeHtml(item.speak)}">
              <span class="py-sym">${item.s}</span>
              <span class="py-hint">${item.hint}</span>
            </button>
          `).join("")}
        </div>

        <h2>一二年级必背拼读口诀与易错辨析</h2>
        <div class="cards-two-col">
          ${py.rules.map((r, rIdx) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:8px;">
                <strong style="font-size:17px;color:var(--pine);">${r.title}</strong>
                <button type="button" class="btn-quiet" style="padding:4px 10px;font-size:12px;" data-speak-key="pyrule-${rIdx}" data-speak-text="${escapeHtml(r.speak)}">
                  ${SPEAKER_SVG}
                  <span>朗读口诀</span>
                </button>
              </div>
              <p style="margin:0 0 8px;font-size:15px;font-weight:600;color:var(--ink);">${r.chant}</p>
              <div class="meta-line">${r.example}</div>
            </article>
          `).join("")}
        </div>
      `;
    } else if (tab === "words") {
      const polys = DATA.foundations.polyphones.filter((x) => matchGrade(x.grades));
      const confs = DATA.foundations.confusables.filter((x) => matchGrade(x.grades));
      const idioms = DATA.foundations.idioms.filter((x) => matchGrade(x.grades));

      bodyHtml = `
        <div class="controls-bar">
          <div class="meta-line">多音字 ${polys.length} 组 · 形近字 ${confs.length} 组 · 高频成语 ${idioms.length} 条</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-redpen ${state.maskMode ? "active" : ""}" id="toggleMaskBtn">
              ${state.maskMode ? "遮盖自测已开启（点击灰块揭晓）" : "开启遮盖自测"}
            </button>
            <button type="button" class="btn-quiet" data-jump-copybook="1">去习字帖练字</button>
          </div>
        </div>

        <h2>高频多音字</h2>
        <div class="tianzige-grid ${state.maskMode ? "mask-mode" : ""}">
          ${polys.map((p) => `
            <article class="poly-card">
              <div class="tianzige-box" aria-label="汉字 ${p.char}">${p.char}</div>
              <div style="flex:1;min-width:0;">
                ${p.readings.map((r) => `
                  <div class="reading-line">
                    <span class="pinyin-mark maskable" title="点击揭晓读音">${r.pinyin}</span>
                    <div><strong>${r.words}</strong> <span class="meta-line">(${r.meaning})</span></div>
                  </div>
                `).join("")}
                <div class="meta-line" style="margin-top:8px;">${p.grades.join("、")}年级 · ${p.tip}</div>
              </div>
            </article>
          `).join("") || `<p class="section-sub">当前年级暂无多音字，可在右上角切换孩子或年级。</p>`}
        </div>

        <h2>易错形近字与同音字</h2>
        <div class="cards-two-col ${state.maskMode ? "mask-mode" : ""}">
          ${confs.map((c) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:10px;">
                <strong style="font-family:var(--font-serif);font-size:20px;color:var(--red-pen);">${c.pair}</strong>
                <span class="meta-line">${c.grades.join("、")}年级</span>
              </div>
              <p style="margin:0 0 8px;font-size:14.5px;"><span class="maskable">${c.rule}</span></p>
              <div class="meta-line">组词示范：${c.examples}</div>
            </article>
          `).join("")}
        </div>

        <h2>高频成语积累</h2>
        <div class="cards-two-col ${state.maskMode ? "mask-mode" : ""}">
          ${idioms.map((id) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:10px;">
                <strong style="font-family:var(--font-serif);font-size:19px;color:var(--pine);">${id.word}</strong>
                <span class="meta-line">${id.type}</span>
              </div>
              <p style="margin:0 0 8px;font-size:14.5px;"><span class="maskable">${id.meaning}</span></p>
              <div class="meta-line">造句：${id.usage}</div>
            </article>
          `).join("")}
        </div>
      `;
    } else if (tab === "grammar") {
      const rhet = DATA.foundations.rhetoric.filter((x) => matchGrade(x.grades));
      const errs = DATA.foundations.grammarErrors.filter((x) => matchGrade(x.grades));
      const conjs = DATA.foundations.conjunctions;

      bodyHtml = `
        <h2>修辞手法与答题作用</h2>
        <div class="cards-two-col">
          ${rhet.map((r) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:10px;">
                <strong style="font-size:18px;color:var(--pine);">${r.name}</strong>
                <span class="meta-line">${r.grades[0]}–${r.grades[r.grades.length - 1]}年级</span>
              </div>
              <p style="margin:0 0 8px;font-size:14px;">${r.formula}</p>
              <p style="margin:0 0 8px;font-size:14px;color:var(--pine-mid);font-weight:600;">答题作用：${r.effect}</p>
              <p class="meta-line" style="margin:0 0 6px;">例句：${r.example}</p>
              <p class="meta-line" style="margin:0;color:var(--red-pen);">避坑：${r.pitfall}</p>
            </article>
          `).join("")}
        </div>

        <h2>病句修改六大病因</h2>
        <div class="cards-two-col">
          ${errs.map((e) => `
            <article class="info-card">
              <strong style="font-size:17px;color:var(--red-pen);">${e.type}</strong>
              <p style="margin:10px 0 6px;font-size:14px;color:#932B17;">原句：${e.wrong}</p>
              <p style="margin:0 0 8px;font-size:14px;color:var(--pine);">修改：${e.right}</p>
              <div class="meta-line">技巧：${e.method}</div>
            </article>
          `).join("")}
        </div>

        <h2>常用关联词速查</h2>
        <div class="cards-two-col">
          ${conjs.map((c) => `
            <article class="info-card">
              <strong style="font-size:16px;color:var(--pine);">${c.relation}</strong>
              <p style="margin:8px 0 6px;font-size:14.5px;font-weight:600;">${c.words}</p>
              <div class="meta-line">例句：${c.example}</div>
            </article>
          `).join("")}
        </div>
      `;
    } else if (tab === "poems") {
      const poems = DATA.poems.filter((p) => matchGrade(p.grade));
      bodyHtml = `
        <div class="poem-hero-strip">
          <div>
            <h2 style="margin:0 0 4px;font-family:var(--font-serif);font-size:21px;">必背古诗词 · 朗读与挖空背诵</h2>
            <div class="meta-line">当前年级共收录 ${poems.length} 首经典古诗，支持标准中文语音朗读</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-quiet" id="toggleFontSizeBtn">${state.largeReading ? "标准字号" : "大字护眼"}</button>
            <button type="button" class="btn-quiet" id="togglePinyinBtn">${state.showPinyin ? "隐藏拼音" : "显示拼音"}</button>
            <button type="button" class="btn-redpen ${state.poemBlankMode ? "active" : ""}" id="togglePoemBlankBtn">
              ${state.poemBlankMode ? "退出挖空" : "名句挖空自测"}
            </button>
          </div>
        </div>

        <div class="poem-sheets ${state.largeReading ? "large-reading" : ""}">
          ${poems.map((p) => {
            const fullText = `${p.title}，${p.dynasty}，${p.author}。${p.lines.map((l) => l.text).join("")}`;
            return `
              <article class="poem-sheet">
                <div class="poem-sheet-head">
                  <div>
                    <h3 class="poem-sheet-title">${p.title}</h3>
                    <div class="meta-line">${p.dynasty} · ${p.author} · ${p.grade}年级</div>
                  </div>
                  <button type="button" class="btn-quiet" style="padding:6px 11px;font-size:12.5px;" data-speak-key="poem-${p.id}" data-speak-text="${escapeHtml(fullText)}">
                    ${SPEAKER_SVG}
                    <span>语音朗读</span>
                  </button>
                </div>
                <div class="poem-verses">
                  ${p.lines.map((line, idx) => {
                    if (state.poemBlankMode && idx === p.blankLineIndex) {
                      return `<div class="poem-line"><button type="button" class="poem-blank-btn" data-reveal="${escapeHtml(line.text)}">点击核对名句</button></div>`;
                    }
                    return `
                      <div class="poem-line">
                        ${state.showPinyin ? `<div class="poem-pinyin">${line.pinyin}</div>` : ""}
                        <div class="poem-text">${line.text}</div>
                      </div>
                    `;
                  }).join("")}
                </div>
                <div class="poem-footnotes">
                  <p><strong>注释：</strong>${p.notes}</p>
                  <p><strong>主旨：</strong>${p.theme}</p>
                  <p style="color:var(--red-pen);"><strong>考点：</strong>${p.examPoint}</p>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="section-head">
        <div>
          <h1>基础知识库</h1>
          <p class="section-sub">当前已按「${escapeHtml(activeChild().name)} · ${GRADE_NAMES[currentGrade()]}」筛选高频核心考点。</p>
        </div>
        <div class="segmented-bar" role="tablist">
          <button type="button" class="seg-item ${tab === "pinyin" ? "active" : ""}" data-ftab="pinyin">拼音乐园</button>
          <button type="button" class="seg-item ${tab === "words" ? "active" : ""}" data-ftab="words">字词与多音字</button>
          <button type="button" class="seg-item ${tab === "grammar" ? "active" : ""}" data-ftab="grammar">修辞与病句</button>
          <button type="button" class="seg-item ${tab === "poems" ? "active" : ""}" data-ftab="poems">必背古诗词</button>
        </div>
      </div>

      ${bodyHtml}
    `;

    root.querySelectorAll("[data-ftab]").forEach((b) => {
      b.addEventListener("click", () => {
        stopSpeaking();
        state.foundationTab = b.dataset.ftab;
        renderFoundations();
      });
    });

    const maskBtn = document.getElementById("toggleMaskBtn");
    if (maskBtn) maskBtn.addEventListener("click", () => { state.maskMode = !state.maskMode; renderFoundations(); });

    root.querySelectorAll(".maskable").forEach((el) => {
      el.addEventListener("click", () => { if (state.maskMode) el.classList.toggle("revealed"); });
    });

    const jumpCopy = root.querySelector("[data-jump-copybook]");
    if (jumpCopy) jumpCopy.addEventListener("click", () => setView("copybook"));

    const fsBtn = document.getElementById("toggleFontSizeBtn");
    if (fsBtn) fsBtn.addEventListener("click", () => { state.largeReading = !state.largeReading; saveState(); renderFoundations(); });

    const pinyinBtn = document.getElementById("togglePinyinBtn");
    if (pinyinBtn) pinyinBtn.addEventListener("click", () => { state.showPinyin = !state.showPinyin; saveState(); renderFoundations(); });

    const blankBtn = document.getElementById("togglePoemBlankBtn");
    if (blankBtn) blankBtn.addEventListener("click", () => { state.poemBlankMode = !state.poemBlankMode; renderFoundations(); });

    root.querySelectorAll(".poem-blank-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.textContent = btn.dataset.reveal;
        btn.style.background = "var(--pine-soft)";
        btn.style.borderColor = "var(--pine-mid)";
        btn.style.color = "var(--pine)";
      });
    });

    root.querySelectorAll("[data-speak-key]").forEach((btn) => {
      btn.addEventListener("click", () => toggleSpeak(btn.dataset.speakKey, btn.dataset.speakText, btn));
    });

    root.querySelectorAll("[data-py-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!("speechSynthesis" in window)) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(btn.dataset.pySpeak);
        u.lang = "zh-CN";
        u.rate = 0.88;
        window.speechSynthesis.speak(u);
      });
    });
  }

  /* ==================== 3. 阅读理解精读 ==================== */
  function renderReading() {
    const root = document.getElementById("view-reading");
    const tab = state.readingTab;
    let bodyHtml = "";

    if (tab === "passages") {
      const gradePassages = DATA.readingPassages.filter((p) => matchGrade(p.grade));
      const passages = (state.showAllGradesContent || gradePassages.length === 0) ? DATA.readingPassages : gradePassages;
      const current = passages.find((p) => p.id === state.activePassageId) || passages[0];
      state.activePassageId = current.id;
      const fullPassageText = `${current.title}。${current.paragraphs.map((p) => p.sentences.map((s) => s.text).join("")).join("。")}`;

      const hasPinyin = current.paragraphs.some((para) => para.sentences.some((s) => s.pinyin));
      const useRuby = hasPinyin && state.showPassagePinyin;

      const pIndex = passages.findIndex((p) => p.id === current.id);

      bodyHtml = `
        <div class="controls-bar">
          <div class="article-pager">
            <button type="button" class="btn-quiet" id="prevPassageBtn" style="padding:7px 11px;" ${passages.length <= 1 ? "disabled" : ""}>上一篇</button>
            <select class="article-select" id="passageSelect" aria-label="选择阅读篇目">
              ${passages.map((p, idx) => `
                <option value="${p.id}" ${p.id === current.id ? "selected" : ""}>
                  ${idx + 1}/${passages.length} · 《${p.title}》(${p.grade}年级)
                </option>
              `).join("")}
            </select>
            <button type="button" class="btn-quiet" id="nextPassageBtn" style="padding:7px 11px;" ${passages.length <= 1 ? "disabled" : ""}>下一篇</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${currentGrade() !== 0 ? `<button type="button" class="btn-quiet" id="toggleAllPassagesBtn">${state.showAllGradesContent ? `只看${GRADE_NAMES[currentGrade()]}` : `全年级 (${DATA.readingPassages.length}篇)`}</button>` : ""}
            ${hasPinyin ? `<button type="button" class="btn-quiet" id="togglePassagePinyinBtn">${state.showPassagePinyin ? "隐藏拼音（练脱拐）" : "显示拼音辅助"}</button>` : ""}
            <button type="button" class="btn-quiet" id="toggleReadSizeBtn">${state.largeReading ? "标准字号" : "大字护眼"}</button>
            <button type="button" class="btn-quiet" data-speak-key="read-${current.id}" data-speak-text="${escapeHtml(fullPassageText)}">
              ${SPEAKER_SVG}
              <span>语音朗读</span>
            </button>
          </div>
        </div>

        <div class="reading-workspace ${state.largeReading ? "large-reading" : ""}">
          <article class="manuscript-paper">
            <div class="manuscript-head">
              <div>
                <h2 class="manuscript-title">${current.title}</h2>
                <div class="meta-line">${current.gradeRange} · ${current.source}</div>
              </div>
              <span class="meta-line">共 ${current.paragraphs.length} 自然段</span>
            </div>
            ${current.paragraphs.map((para, pIdx) => `
              <div class="passage-para">
                <span class="para-num">${CIRCLE_NUMS[pIdx] || (pIdx + 1)}</span>
                <p class="para-text ${useRuby ? "ruby-line" : ""}">
                  ${para.sentences.map((s) => `<span class="sentence" data-sid="${s.id}">${useRuby ? renderRubyText(s.text, s.pinyin) : escapeHtml(s.text)}</span>`).join("")}
                </p>
              </div>
            `).join("")}
          </article>

          <div class="question-stack">
            ${current.questions.map((q, idx) => `
              <div class="question-card">
                <div class="meta-line">第 ${idx + 1} 题 · ${q.type}</div>
                <div class="question-prompt">${q.question}</div>
                <textarea class="answer-input" placeholder="先自己写一写答题思路，再对照采分点核对"></textarea>
                <div class="q-toolbar">
                  <button type="button" class="btn-redpen" data-clues="${q.clueIds.join(",")}">红笔标出原文线索</button>
                  <button type="button" class="btn-quiet" data-reveal-ans="ans-${q.id}">核对答案与采分点</button>
                </div>
                <div class="redpen-reveal" id="ans-${q.id}" hidden>
                  <div><strong>参考答案：</strong>${q.answer}</div>
                  <ul>
                    ${q.scoringPoints.map((sp) => `<li>${sp}</li>`).join("")}
                  </ul>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      const formulas = DATA.readingFormulas.filter((f) => matchGrade(f.grades));
      bodyHtml = `
        <div class="cards-two-col">
          ${formulas.map((f) => `
            <article class="info-card">
              <div class="card-head" style="margin-bottom:8px;">
                <strong style="font-size:17px;color:var(--pine);">${f.title}</strong>
                <span class="meta-line">${f.tag}</span>
              </div>
              <p class="meta-line" style="margin:0 0 8px;">识别特征：${f.signal}</p>
              <p style="margin:0 0 8px;font-size:14.5px;font-weight:600;color:var(--pine-mid);">公式：${f.formula}</p>
              <p style="margin:0 0 8px;font-size:14px;">示范：${f.example}</p>
              <p class="meta-line" style="margin:0;color:var(--red-pen);">避坑：${f.pitfall}</p>
            </article>
          `).join("")}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="section-head">
        <div>
          <h1>阅读理解精读</h1>
          <p class="section-sub">先在原文用红笔划出依据，再套答题公式分点作答，稳拿阅卷采分点。</p>
        </div>
        <div class="segmented-bar" role="tablist">
          <button type="button" class="seg-item ${tab === "passages" ? "active" : ""}" data-rtab="passages">互动精读真题</button>
          <button type="button" class="seg-item ${tab === "formulas" ? "active" : ""}" data-rtab="formulas">10 大答题公式</button>
        </div>
      </div>

      ${bodyHtml}
    `;

    root.querySelectorAll("[data-rtab]").forEach((b) => {
      b.addEventListener("click", () => { stopSpeaking(); state.readingTab = b.dataset.rtab; renderReading(); });
    });

    const passageSel = document.getElementById("passageSelect");
    if (passageSel) {
      passageSel.addEventListener("change", () => {
        stopSpeaking();
        state.activePassageId = passageSel.value;
        renderReading();
      });
    }

    const prevPBtn = document.getElementById("prevPassageBtn");
    const nextPBtn = document.getElementById("nextPassageBtn");
    if (prevPBtn || nextPBtn) {
      const gradePassages = DATA.readingPassages.filter((p) => matchGrade(p.grade));
      const list = (state.showAllGradesContent || gradePassages.length === 0) ? DATA.readingPassages : gradePassages;
      const curIdx = Math.max(0, list.findIndex((p) => p.id === state.activePassageId));
      if (prevPBtn) prevPBtn.addEventListener("click", () => { stopSpeaking(); state.activePassageId = list[(curIdx - 1 + list.length) % list.length].id; renderReading(); });
      if (nextPBtn) nextPBtn.addEventListener("click", () => { stopSpeaking(); state.activePassageId = list[(curIdx + 1) % list.length].id; renderReading(); });
    }

    const allPBtn = document.getElementById("toggleAllPassagesBtn");
    if (allPBtn) allPBtn.addEventListener("click", () => { state.showAllGradesContent = !state.showAllGradesContent; renderReading(); });

    const ppBtn = document.getElementById("togglePassagePinyinBtn");
    if (ppBtn) ppBtn.addEventListener("click", () => { state.showPassagePinyin = !state.showPassagePinyin; saveState(); renderReading(); });

    const rsBtn = document.getElementById("toggleReadSizeBtn");
    if (rsBtn) rsBtn.addEventListener("click", () => { state.largeReading = !state.largeReading; saveState(); renderReading(); });

    root.querySelectorAll("[data-speak-key]").forEach((btn) => {
      btn.addEventListener("click", () => toggleSpeak(btn.dataset.speakKey, btn.dataset.speakText, btn));
    });

    root.querySelectorAll("[data-clues]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ids = btn.dataset.clues.split(",");
        root.querySelectorAll(".sentence").forEach((s) => s.classList.toggle("clue-active", ids.includes(s.dataset.sid)));
        showToast("已在左侧原文用红笔波浪线标出依据");
      });
    });

    root.querySelectorAll("[data-reveal-ans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(btn.dataset.revealAns);
        if (box) {
          box.hidden = !box.hidden;
          btn.textContent = box.hidden ? "核对答案与采分点" : "收起答案";
        }
      });
    });
  }

  /* ==================== 4. 作文工坊 ==================== */
  function renderWriting() {
    const root = document.getElementById("view-writing");
    const tab = state.writingTab;
    let bodyHtml = "";

    if (tab === "essays") {
      const gradeEssays = DATA.modelEssays.filter((e) => matchGrade(e.grade));
      const essays = (state.showAllGradesContent || gradeEssays.length === 0) ? DATA.modelEssays : gradeEssays;
      const currentEssay = essays.find((e) => e.id === state.activeEssayId) || essays[0];
      state.activeEssayId = currentEssay.id;
      const hasEssayPinyin = currentEssay.paragraphs.some((p) => p.pinyin);
      const essayText = `${currentEssay.title}。${currentEssay.paragraphs.map((p) => p.text).join("")}`;

      bodyHtml = `
        <div class="controls-bar">
          <div class="article-pager">
            <button type="button" class="btn-quiet" id="prevEssayBtn" style="padding:7px 11px;" ${essays.length <= 1 ? "disabled" : ""}>上一篇</button>
            <select class="article-select" id="essaySelect" aria-label="选择范文篇目">
              ${essays.map((e, idx) => `
                <option value="${e.id}" ${e.id === currentEssay.id ? "selected" : ""}>
                  ${idx + 1}/${essays.length} · 《${e.title}》(${e.grade}年级)
                </option>
              `).join("")}
            </select>
            <button type="button" class="btn-quiet" id="nextEssayBtn" style="padding:7px 11px;" ${essays.length <= 1 ? "disabled" : ""}>下一篇</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${currentGrade() !== 0 ? `<button type="button" class="btn-quiet" id="toggleAllEssaysBtn">${state.showAllGradesContent ? `只看${GRADE_NAMES[currentGrade()]}` : `全年级 (${DATA.modelEssays.length}篇)`}</button>` : ""}
            ${hasEssayPinyin ? `<button type="button" class="btn-quiet" id="toggleEssayPinyinBtn">${state.showPassagePinyin ? "隐藏拼音（练脱拐）" : "显示拼音辅助"}</button>` : ""}
            <button type="button" class="btn-redpen ${state.showZhipi ? "active" : ""}" id="toggleZhipiBtn">
              ${state.showZhipi ? "隐藏红笔朱批" : "显示红笔朱批"}
            </button>
          </div>
        </div>
        <article class="essay-sheet">
          <div class="essay-sheet-head">
            <div>
              <h2 class="essay-sheet-title">${currentEssay.title}</h2>
              <div class="meta-line">${currentEssay.grade}年级 · ${currentEssay.genre} · ${currentEssay.wordCount}</div>
            </div>
            <button type="button" class="btn-quiet" style="padding:6px 12px;font-size:12.5px;" data-speak-key="essay-${currentEssay.id}" data-speak-text="${escapeHtml(essayText)}">
              ${SPEAKER_SVG}
              <span>语音朗读</span>
            </button>
          </div>
          <p class="section-sub" style="margin:0 0 18px;"><strong>总评：</strong>${currentEssay.summary}</p>
          ${currentEssay.paragraphs.map((p) => {
            const useEssayRuby = Boolean(p.pinyin) && state.showPassagePinyin;
            return `
              <div class="essay-row ${state.showZhipi ? "" : "no-zhipi"}">
                <p class="essay-para ${useEssayRuby ? "ruby-line" : ""}">${useEssayRuby ? renderRubyText(p.text, p.pinyin) : escapeHtml(p.text)}</p>
                ${state.showZhipi ? `<aside class="marginalia"><strong>${p.tag}</strong>${p.note}</aside>` : ""}
              </div>
            `;
          }).join("")}
        </article>
      `;
    } else if (tab === "methods") {
      const methods = DATA.writingMethods.filter((m) => matchGrade(m.grades));
      bodyHtml = methods.map((m) => `
        <article class="essay-sheet">
          <div class="essay-sheet-head">
            <h2 class="essay-sheet-title" style="font-size:21px;">${m.title}</h2>
            <span class="meta-line">${m.stage}</span>
          </div>
          <ul class="focus-list">
            ${m.steps.map((s) => `<li>${s}</li>`).join("")}
          </ul>
          <div class="compare-split">
            <div class="compare-box">
              <div class="meta-line" style="margin-bottom:6px;">修改前（干瘪流水账）</div>
              <p style="margin:0;font-size:14.5px;color:var(--ink-2);">${m.demoBefore}</p>
            </div>
            <div class="compare-box good">
              <div class="meta-line" style="color:var(--pine);font-weight:700;margin-bottom:6px;">升级后（高分细节画面）</div>
              <p style="margin:0;font-size:14.5px;">${m.demoAfter}</p>
            </div>
          </div>
        </article>
      `).join("");
    } else if (tab === "materials") {
      bodyHtml = DATA.writingMaterials.map((cat) => `
        <section class="card-surface" style="margin-bottom:20px;">
          <h2>${cat.category}</h2>
          <div class="material-words">
            ${cat.words.map((w) => `<button type="button" class="word-btn" data-copy="${escapeHtml(w)}" title="点击复制">${w}</button>`).join("")}
          </div>
          <div>
            ${cat.sentences.map((s) => `
              <div class="quote-row">
                <span>${s}</span>
                <button type="button" class="btn-quiet" style="padding:4px 11px;font-size:12.5px;flex-shrink:0;" data-copy="${escapeHtml(s)}">复制</button>
              </div>
            `).join("")}
          </div>
        </section>
      `).join("");
    } else if (tab === "outline") {
      bodyHtml = `
        <div class="outline-split">
          <div class="card-surface">
            <h2>先列提纲再动笔</h2>
            <div class="field-row">
              <label for="outGenre">作文体裁</label>
              <select id="outGenre">
                <option value="记事作文">记事作文（难忘的一件事）</option>
                <option value="写人作文">写人作文（我熟悉的一个人）</option>
                <option value="写景作文">写景作文（校园或家乡四季）</option>
                <option value="看图写话">看图写话（1至2年级六要素）</option>
              </select>
            </div>
            <div class="field-row">
              <label for="outTitle">作文题目</label>
              <input id="outTitle" type="text" placeholder="例如：第一次学骑自行车" />
            </div>
            <div class="field-row">
              <label for="outWho">主要人物或写作对象</label>
              <input id="outWho" type="text" placeholder="例如：我和爸爸 / 校园里的银杏树" />
            </div>
            <div class="field-row">
              <label for="outDetail">最精彩的慢镜头（打算详写什么细节）</label>
              <textarea id="outDetail" rows="3" placeholder="例如：摔倒擦破皮想放弃时，爸爸蹲下来扶住车把鼓励我"></textarea>
            </div>
            <div class="field-row">
              <label for="outFeel">结尾想表达的感受或道理</label>
              <input id="outFeel" type="text" placeholder="例如：坚持不放弃才能尝到成功的甜头" />
            </div>
            <button type="button" class="btn-primary" id="genOutlineBtn">生成写作提纲</button>
          </div>
          <div class="card-surface">
            <h2>提纲预览</h2>
            <div class="outline-sheet" id="outlineOutput">在左侧填好关键信息后点击「生成写作提纲」，这里会排好「凤头开头、猪肚详写、豹尾升华」的写作骨架。</div>
            <div style="margin-top:14px;">
              <button type="button" class="btn-quiet" id="copyOutlineBtn">复制这份提纲</button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="section-head">
        <div>
          <h1>作文与看图写话</h1>
          <p class="section-sub">拆解高分范文的真实写法，配合好词好句与提纲骨架，告别没话写和流水账。</p>
        </div>
        <div class="segmented-bar" role="tablist">
          <button type="button" class="seg-item ${tab === "essays" ? "active" : ""}" data-wtab="essays">朱批范文</button>
          <button type="button" class="seg-item ${tab === "methods" ? "active" : ""}" data-wtab="methods">分级技法</button>
          <button type="button" class="seg-item ${tab === "materials" ? "active" : ""}" data-wtab="materials">好词好句</button>
          <button type="button" class="seg-item ${tab === "outline" ? "active" : ""}" data-wtab="outline">提纲生成</button>
        </div>
      </div>

      ${bodyHtml}
    `;

    root.querySelectorAll("[data-wtab]").forEach((b) => {
      b.addEventListener("click", () => { stopSpeaking(); state.writingTab = b.dataset.wtab; renderWriting(); });
    });

    const allEBtn = document.getElementById("toggleAllEssaysBtn");
    if (allEBtn) allEBtn.addEventListener("click", () => { state.showAllGradesContent = !state.showAllGradesContent; renderWriting(); });

    const essaySel = document.getElementById("essaySelect");
    if (essaySel) {
      essaySel.addEventListener("change", () => {
        stopSpeaking();
        state.activeEssayId = essaySel.value;
        renderWriting();
      });
    }

    const prevEBtn = document.getElementById("prevEssayBtn");
    const nextEBtn = document.getElementById("nextEssayBtn");
    if (prevEBtn || nextEBtn) {
      const gradeEssays = DATA.modelEssays.filter((e) => matchGrade(e.grade));
      const list = (state.showAllGradesContent || gradeEssays.length === 0) ? DATA.modelEssays : gradeEssays;
      const curIdx = Math.max(0, list.findIndex((e) => e.id === state.activeEssayId));
      if (prevEBtn) prevEBtn.addEventListener("click", () => { stopSpeaking(); state.activeEssayId = list[(curIdx - 1 + list.length) % list.length].id; renderWriting(); });
      if (nextEBtn) nextEBtn.addEventListener("click", () => { stopSpeaking(); state.activeEssayId = list[(curIdx + 1) % list.length].id; renderWriting(); });
    }

    const epBtn = document.getElementById("toggleEssayPinyinBtn");
    if (epBtn) epBtn.addEventListener("click", () => { state.showPassagePinyin = !state.showPassagePinyin; saveState(); renderWriting(); });

    const zhipiBtn = document.getElementById("toggleZhipiBtn");
    if (zhipiBtn) zhipiBtn.addEventListener("click", () => { state.showZhipi = !state.showZhipi; saveState(); renderWriting(); });

    root.querySelectorAll("[data-speak-key]").forEach((btn) => {
      btn.addEventListener("click", () => toggleSpeak(btn.dataset.speakKey, btn.dataset.speakText, btn));
    });

    root.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy));
    });

    const genBtn = document.getElementById("genOutlineBtn");
    if (genBtn) {
      genBtn.addEventListener("click", () => {
        const genre = document.getElementById("outGenre").value;
        const title = document.getElementById("outTitle").value.trim() || "待定题目";
        const who = document.getElementById("outWho").value.trim() || "主要人物或景物";
        const detail = document.getElementById("outDetail").value.trim() || "用五感法与动作慢镜头展开最精彩的一瞬间";
        const feel = document.getElementById("outFeel").value.trim() || "这件事带给我的成长与启发";

        document.getElementById("outlineOutput").textContent =
`题目：《${title}》（${genre}）

一、凤头开头（50至80字 · 略写）
用环境描写、声音或悬念直接切入，引出「${who}」并点题。

二、交代背景（60至100字 · 略写）
简明交代时间、地点与起因，避免流水账。

三、猪肚高潮（180至250字 · 重点详写）
围绕核心画面展开：${detail}。
检查清单：至少加入 3 个精准动词、1 句人物对话、1 处神态或心理描写、1 句修辞。

四、豹尾结尾（50至80字 · 升华点题）
照应开头或标题，自然表达感受：${feel}。`;
        showToast("写作提纲已生成");
      });
    }

    const copyOutBtn = document.getElementById("copyOutlineBtn");
    if (copyOutBtn) copyOutBtn.addEventListener("click", () => copyText(document.getElementById("outlineOutput").textContent));
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("已复制到剪贴板")).catch(() => showToast("已复制"));
    } else {
      showToast("请手动复制选中内容");
    }
  }

  /* ==================== 5. 闯关与错题本（按孩子独立保存） ==================== */
  function startQuiz(mistakeOnly) {
    const child = activeChild();
    const pool = mistakeOnly
      ? DATA.quizzes.filter((q) => child.mistakes.includes(q.id))
      : DATA.quizzes.filter((q) => matchGrade(q.grade));

    quizSession = {
      list: pool.length > 0 ? pool : DATA.quizzes,
      index: 0,
      selected: null,
      correctCount: 0,
      finished: false,
      isMistakeMode: Boolean(mistakeOnly)
    };
    renderPractice();
  }

  function renderPractice() {
    const root = document.getElementById("view-practice");
    const child = activeChild();
    const tab = state.practiceTab;

    if (tab === "quiz" && quizSession.list.length === 0) {
      startQuiz(false);
      return;
    }

    let bodyHtml = "";

    if (tab === "quiz") {
      if (quizSession.finished) {
        const total = quizSession.list.length;
        const rate = Math.round((quizSession.correctCount / total) * 100);
        bodyHtml = `
          <div class="exam-sheet" style="text-align:center;">
            <div class="exam-meta">
              <span>${escapeHtml(child.name)} · ${quizSession.isMistakeMode ? "错题重练完成" : "本轮闯关完成"}</span>
              <span>正确率 ${rate}%</span>
            </div>
            <h2 style="font-size:26px;margin-bottom:8px;">答对 ${quizSession.correctCount} / ${total} 题</h2>
            <p class="section-sub" style="margin:0 auto 22px;">
              ${rate >= 80 ? "掌握得很扎实！继续保持每天 15 分钟的好习惯。" : `答错的题目已自动收入「${escapeHtml(child.name)}的错题本」，过两天重练一遍即可清零。`}
            </p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="restartQuizBtn">再测一轮</button>
              <button type="button" class="btn-quiet" id="goMistakesBtn">查看错题本 (${child.mistakes.length})</button>
            </div>
          </div>
        `;
      } else {
        const q = quizSession.list[quizSession.index];
        const answered = quizSession.selected !== null;
        bodyHtml = `
          <div class="exam-sheet">
            <div class="exam-meta">
              <span>${q.grade}年级 · ${q.category}</span>
              <span>第 ${quizSession.index + 1} / ${quizSession.list.length} 题</span>
            </div>
            <p class="exam-question">${q.question}</p>
            <div class="exam-options">
              ${q.options.map((opt, idx) => {
                let cls = "exam-opt";
                if (answered) {
                  if (idx === q.answer) cls += " correct";
                  else if (idx === quizSession.selected) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-opt="${idx}" ${answered ? "disabled" : ""}>${String.fromCharCode(65 + idx)}. ${opt}</button>`;
              }).join("")}
            </div>
            ${answered ? `
              <div class="exam-explain">
                <strong style="color:${quizSession.selected === q.answer ? "var(--pine)" : "var(--red-pen)"};">
                  ${quizSession.selected === q.answer ? "回答正确：" : `答错了（已收入${escapeHtml(child.name)}的错题本）：`}
                </strong>
                ${q.explanation}
              </div>
              <div style="margin-top:18px;text-align:right;">
                <button type="button" class="btn-primary" id="nextQuizBtn">
                  ${quizSession.index + 1 < quizSession.list.length ? "下一题" : "查看成绩"}
                </button>
              </div>
            ` : ""}
          </div>
        `;
      }
    } else {
      const mistakeList = DATA.quizzes.filter((q) => child.mistakes.includes(q.id));
      bodyHtml = mistakeList.length === 0
        ? `
          <div class="exam-sheet" style="text-align:center;">
            <h2>${escapeHtml(child.name)}的错题本已清零</h2>
            <p class="section-sub" style="margin:0 auto 20px;">目前没有待复习错题，去「互动闯关」测一测吧。</p>
            <button type="button" class="btn-primary" id="startNormalBtn">开始闯关</button>
          </div>
        `
        : `
          <div class="controls-bar">
            <div class="meta-line">${escapeHtml(child.name)}共有 ${mistakeList.length} 道错题，重练答对后自动移出</div>
            <button type="button" class="btn-primary" id="retryMistakesBtn">重练全部错题</button>
          </div>
          <div class="cards-two-col">
            ${mistakeList.map((q) => `
              <article class="info-card">
                <div class="card-head" style="margin-bottom:8px;">
                  <span class="meta-line">${q.grade}年级 · ${q.category}</span>
                  <button type="button" class="btn-quiet" style="padding:4px 10px;font-size:12px;" data-remove-m="${q.id}">标记已掌握</button>
                </div>
                <p style="margin:0 0 8px;font-weight:600;font-size:15px;">${q.question}</p>
                <p style="margin:0 0 6px;font-size:14px;color:var(--pine);font-weight:600;">正确答案：${q.options[q.answer]}</p>
                <div class="meta-line">${q.explanation}</div>
              </article>
            `).join("")}
          </div>
        `;
    }

    root.innerHTML = `
      <div class="section-head">
        <div>
          <h1>${escapeHtml(child.name)}的闯关与错题本</h1>
          <p class="section-sub">按「${GRADE_NAMES[currentGrade()]}」自动出题，每个孩子的错题独立保存、互不干扰。</p>
        </div>
        <div class="segmented-bar" role="tablist">
          <button type="button" class="seg-item ${tab === "quiz" ? "active" : ""}" data-ptab="quiz">互动闯关</button>
          <button type="button" class="seg-item ${tab === "mistakes" ? "active" : ""}" data-ptab="mistakes">错题本 (${child.mistakes.length})</button>
        </div>
      </div>

      ${bodyHtml}
    `;

    root.querySelectorAll("[data-ptab]").forEach((b) => {
      b.addEventListener("click", () => {
        state.practiceTab = b.dataset.ptab;
        if (state.practiceTab === "quiz" && quizSession.isMistakeMode) startQuiz(false);
        else renderPractice();
      });
    });

    root.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.opt);
        const q = quizSession.list[quizSession.index];
        quizSession.selected = idx;
        if (idx === q.answer) {
          quizSession.correctCount += 1;
          if (child.mistakes.includes(q.id)) {
            child.mistakes = child.mistakes.filter((id) => id !== q.id);
          }
        } else if (!child.mistakes.includes(q.id)) {
          child.mistakes.push(q.id);
        }
        saveState();
        updateHeader();
        renderPractice();
      });
    });

    const nextBtn = document.getElementById("nextQuizBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (quizSession.index + 1 < quizSession.list.length) {
          quizSession.index += 1;
          quizSession.selected = null;
        } else {
          quizSession.finished = true;
        }
        renderPractice();
      });
    }

    const restartBtn = document.getElementById("restartQuizBtn");
    if (restartBtn) restartBtn.addEventListener("click", () => startQuiz(false));

    const goM = document.getElementById("goMistakesBtn");
    if (goM) goM.addEventListener("click", () => { state.practiceTab = "mistakes"; renderPractice(); });

    const startNorm = document.getElementById("startNormalBtn");
    if (startNorm) startNorm.addEventListener("click", () => { state.practiceTab = "quiz"; startQuiz(false); });

    const retryM = document.getElementById("retryMistakesBtn");
    if (retryM) retryM.addEventListener("click", () => { state.practiceTab = "quiz"; startQuiz(true); });

    root.querySelectorAll("[data-remove-m]").forEach((btn) => {
      btn.addEventListener("click", () => {
        child.mistakes = child.mistakes.filter((id) => id !== btn.dataset.removeM);
        saveState();
        updateHeader();
        renderPractice();
        showToast("已移出错题本");
      });
    });
  }

  /* ==================== 全局搜索 ==================== */
  function setupSearch() {
    const input = document.getElementById("globalSearch");
    const dropdown = document.getElementById("searchDropdown");

    function buildResults(keyword) {
      const k = keyword.trim().toLowerCase();
      if (!k) return [];
      const results = [];

      DATA.foundations.polyphones.forEach((p) => {
        const text = `${p.char} ${p.readings.map((r) => `${r.pinyin} ${r.words}`).join(" ")}`;
        if (text.toLowerCase().includes(k)) {
          results.push({ title: `多音字：${p.char}`, meta: p.tip, action: () => setView("foundations", "words") });
        }
      });

      DATA.foundations.idioms.forEach((i) => {
        if (`${i.word} ${i.meaning} ${i.type}`.toLowerCase().includes(k)) {
          results.push({ title: `成语：${i.word}`, meta: i.meaning, action: () => setView("foundations", "words") });
        }
      });

      DATA.poems.forEach((p) => {
        const body = p.lines.map((l) => l.text).join("");
        if (`${p.title} ${p.author} ${body} ${p.theme}`.toLowerCase().includes(k)) {
          results.push({ title: `古诗：《${p.title}》(${p.author})`, meta: `${p.grade}年级 · ${p.lines[0].text}`, action: () => setView("foundations", "poems") });
        }
      });

      DATA.readingFormulas.forEach((f) => {
        if (`${f.title} ${f.formula} ${f.signal}`.toLowerCase().includes(k)) {
          results.push({ title: `阅读公式：${f.title}`, meta: f.formula, action: () => setView("reading", "formulas") });
        }
      });

      DATA.modelEssays.forEach((e) => {
        if (`${e.title} ${e.genre} ${e.summary}`.toLowerCase().includes(k)) {
          results.push({ title: `范文：《${e.title}》`, meta: `${e.grade}年级 · ${e.genre}`, action: () => setView("writing", "essays") });
        }
      });

      if ("字帖田字格描红拼音写字表".includes(k) || k.includes("字帖") || k.includes("写字")) {
        results.push({ title: "北云同步习字帖", meta: "统编一年级上册拼音与写字表 A4 描红打印", action: () => setView("copybook") });
      }

      return results.slice(0, 8);
    }

    input.addEventListener("input", () => {
      const list = buildResults(input.value);
      if (!input.value.trim()) {
        dropdown.hidden = true;
        return;
      }
      dropdown.innerHTML = list.length
        ? list.map((item, idx) => `
            <button type="button" class="search-item" data-sidx="${idx}">
              <div class="search-item-title">${escapeHtml(item.title)}</div>
              <div class="search-item-meta">${escapeHtml(item.meta)}</div>
            </button>
          `).join("")
        : `<div style="padding:12px;font-size:13px;color:var(--ink-3);">未找到与“${escapeHtml(input.value)}”相关的内容</div>`;

      dropdown.hidden = false;
      dropdown.querySelectorAll("[data-sidx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = list[Number(btn.dataset.sidx)];
          dropdown.hidden = true;
          input.value = "";
          if (item) item.action();
        });
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) dropdown.hidden = true;
    });
  }

  /* ==================== 多孩弹窗与初始化 ==================== */
  function renderOnboardingRows(initialCount) {
    const container = document.getElementById("onboardingRows");
    function addRow(idx) {
      const row = document.createElement("div");
      row.className = "onboarding-row";
      const colorVal = AVATAR_COLORS[idx % AVATAR_COLORS.length].hex;
      row.innerHTML = `
        <input type="text" class="ob-name" placeholder="孩子昵称（如：朵朵）" maxlength="8" required />
        <select class="ob-grade" aria-label="选择年级">
          <option value="1" ${idx === 1 ? "selected" : ""}>一年级</option>
          <option value="2">二年级</option>
          <option value="3">三年级</option>
          <option value="4" ${idx === 0 ? "selected" : ""}>四年级</option>
          <option value="5">五年级</option>
          <option value="6">六年级</option>
          <option value="0">全部年级</option>
        </select>
        <select class="ob-color" aria-label="头像颜色">
          ${AVATAR_COLORS.map((c) => `<option value="${c.hex}" ${colorVal === c.hex ? "selected" : ""}>${c.name}</option>`).join("")}
        </select>
        <button type="button" class="btn-quiet ob-del" style="padding:6px 9px;color:var(--red-pen);" title="移除">删</button>
      `;
      row.querySelector(".ob-del").addEventListener("click", () => {
        if (container.children.length > 1) row.remove();
      });
      container.appendChild(row);
    }
    container.innerHTML = "";
    for (let i = 0; i < (initialCount || 1); i++) addRow(i);
    return addRow;
  }

  function openOnboardingModal() {
    const modal = document.getElementById("onboardingModal");
    const addRowFn = renderOnboardingRows(1);
    const addBtn = document.getElementById("addOnboardingRowBtn");
    addBtn.onclick = () => addRowFn(document.getElementById("onboardingRows").children.length);
    modal.hidden = false;
  }

  function setupChildControls() {
    const switcherBtn = document.getElementById("childSwitcherBtn");
    const popover = document.getElementById("childPopover");
    const modal = document.getElementById("childModal");
    const obModal = document.getElementById("onboardingModal");

    switcherBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (state.profiles.length === 0) {
        openOnboardingModal();
        return;
      }
      const willOpen = popover.hidden;
      popover.hidden = !willOpen;
      switcherBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.getElementById("skipOnboardingBtn").addEventListener("click", () => {
      state.onboardingSkipped = true;
      saveState();
      obModal.hidden = true;
      updateHeader();
      renderCurrentView();
      showToast("已进入全年级预览，随时可点右上角添加孩子档案");
    });

    document.getElementById("onboardingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const rows = Array.from(document.querySelectorAll("#onboardingRows .onboarding-row"));
      const created = [];
      rows.forEach((row, idx) => {
        const name = row.querySelector(".ob-name").value.trim();
        if (!name) return;
        created.push({
          id: `child_${Date.now()}_${idx}`,
          name,
          grade: Number(row.querySelector(".ob-grade").value),
          color: row.querySelector(".ob-color").value,
          mistakes: [],
          streak: 0,
          lastCheckinDate: "",
          checkedTasks: {}
        });
      });
      if (created.length === 0) return;
      state.profiles = created;
      state.onboardingSkipped = false;
      obModal.hidden = true;
      switchChild(created[0].id);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".child-switcher-wrap")) {
        popover.hidden = true;
        switcherBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.getElementById("openChildModalBtn").addEventListener("click", () => {
      popover.hidden = true;
      renderChildModal();
      modal.hidden = false;
    });

    document.getElementById("closeChildModalBtn").addEventListener("click", () => {
      modal.hidden = true;
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.hidden = true;
    });

    document.getElementById("addChildForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInp = document.getElementById("newChildName");
      const gradeSel = document.getElementById("newChildGrade");
      const colorSel = document.getElementById("newChildColor");
      const name = nameInp.value.trim();
      if (!name) return;

      const newProfile = {
        id: `child_${Date.now()}`,
        name,
        grade: Number(gradeSel.value),
        color: colorSel.value,
        mistakes: [],
        streak: 0,
        lastCheckinDate: "",
        checkedTasks: {}
      };
      state.profiles.push(newProfile);
      nameInp.value = "";
      saveState();
      renderChildModal();
      switchChild(newProfile.id);
    });
  }

  function init() {
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.view));
    });

    document.getElementById("brandHomeLink").addEventListener("click", (e) => {
      e.preventDefault();
      setView("home");

    if (state.profiles.length === 0 && !state.onboardingSkipped) {
      openOnboardingModal();
    }
    });

    setupSearch();
    setupChildControls();
    updateHeader();

    const g = currentGrade();
    const matchedPassage = DATA.readingPassages.find((p) => p.grade === g);
    if (matchedPassage) state.activePassageId = matchedPassage.id;
    if (g >= 1 && g <= 2) state.foundationTab = "pinyin";

    setView("home");

    if (state.profiles.length === 0 && !state.onboardingSkipped) {
      openOnboardingModal();
    }

    if ("serviceWorker" in navigator) {
      if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
        // 本地访问时自动注销旧 Service Worker，确保每次刷新都是最新页面且不出现缓存报错
        navigator.serviceWorker.getRegistrations().then((regs) => {
          regs.forEach((r) => r.unregister());
        }).catch(() => {});
      } else if (location.protocol === "https:") {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }
    }
  }

  init();
})();
