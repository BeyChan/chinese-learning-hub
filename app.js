// 青禾语文 · 多孩独立档案 + 语音朗读 + 今日一题主引擎
(function () {
  const DATA = window.CHINESE_DATA;
  const UI = window.BeiyunUI;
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

  const RANKS = [
    { min: 0, title: "Lv.1 识字萌芽" },
    { min: 50, title: "Lv.2 诵诗书童" },
    { min: 150, title: "Lv.3 妙笔秀才" },
    { min: 300, title: "Lv.4 博学举人" },
    { min: 500, title: "Lv.5 锦绣状元" }
  ];

  const BADGE_DEFS = [
    { id: "first_clear", name: "初露锋芒", desc: "首次完成一局闯关" },
    { id: "combo_5", name: "连击神童", desc: "单局达成 5 连击" },
    { id: "blitz_50", name: "闪电快手", desc: "60秒闪电战达 50 分" },
    { id: "mistake_zero", name: "错题清零王", desc: "重练消灭错题本" }
  ];

  const guestProfile = {
    id: "__guest__",
    name: "小朋友",
    grade: 0,
    color: "#1B438A",
    mistakes: [],
    streak: 0,
    lastCheckinDate: "",
    checkedTasks: {},
    stars: 0,
    bestCombo: 0,
    blitzBest: 0,
    clearedCount: 0,
    badges: [],
    masteredPoems: []
  };

  const defaultState = {
    view: "home",
    activeChildId: "",
    profiles: [],
    onboardingSkipped: false,
    soundOn: true,
    foundationTab: "words",
    activePoemId: null,
    poemFilter: "all", // all | todo | mastered
    readingTab: "passages",
    activePassageId: "rp1",
    activeEssayId: "e1",
    writingTab: "essays",
    practiceTab: "quiz",
    practiceScreen: "lobby", // lobby | playing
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
  let dailyVerseOffset = 0;
  let focusPoemId = null;
  let speakingKey = null;
  let quizSession = {
    mode: "classic", // classic | blitz | poetry | mistakes
    list: [],
    index: 0,
    selected: null,
    correctCount: 0,
    answeredCount: 0,
    hearts: 3,
    combo: 0,
    maxCombo: 0,
    earnedStars: 0,
    timeLeft: 60,
    finished: false,
    newRecord: false
  };
  let blitzTimer = null;
  let blitzAdvanceTimer = null;
  let audioCtx = null;

  function ensureChildStats(p) {
    if (!p) return guestProfile;
    if (typeof p.stars !== "number") p.stars = 0;
    if (typeof p.bestCombo !== "number") p.bestCombo = 0;
    if (typeof p.blitzBest !== "number") p.blitzBest = 0;
    if (typeof p.clearedCount !== "number") p.clearedCount = 0;
    if (!Array.isArray(p.badges)) p.badges = [];
    if (!Array.isArray(p.masteredPoems)) p.masteredPoems = [];
    if (!Array.isArray(p.checkinDates)) {
      p.checkinDates = p.lastCheckinDate ? [p.lastCheckinDate] : [];
    }
    if (p.term !== 1 && p.term !== 2 && p.term !== 0) {
      p.term = Number(p.grade) === 0 ? 0 : (window.BeiyunCore ? window.BeiyunCore.getDefaultTerm() : 1);
    }
    if (typeof p.activeUnit !== "number" || p.activeUnit < 0 || p.activeUnit > 8) {
      p.activeUnit = 0;
    }
    if (!Array.isArray(p.mistakes)) p.mistakes = [];
    if (!p.checkedTasks || typeof p.checkedTasks !== "object") p.checkedTasks = {};
    return p;
  }

  function getRankInfo(stars) {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) {
      if (stars >= RANKS[i].min) idx = i;
    }
    const cur = RANKS[idx];
    const next = RANKS[idx + 1] || null;
    const pct = next ? Math.min(100, Math.round(((stars - cur.min) / (next.min - cur.min)) * 100)) : 100;
    return { cur, next, pct };
  }

  function playSound(type) {
    if (!state.soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const playTone = (freq, start, dur, vol) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === "wrong" ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(vol, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur);
      };
      if (type === "correct") {
        playTone(523.25, 0, 0.14, 0.12);
        playTone(659.25, 0.08, 0.18, 0.12);
      } else if (type === "wrong") {
        playTone(220, 0, 0.16, 0.1);
        playTone(185, 0.1, 0.2, 0.09);
      } else if (type === "win") {
        playTone(523.25, 0, 0.14, 0.12);
        playTone(659.25, 0.1, 0.14, 0.12);
        playTone(783.99, 0.2, 0.16, 0.12);
        playTone(1046.5, 0.32, 0.32, 0.14);
      }
    } catch {}
  }

  function launchConfetti() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.className = "confetti-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    const colors = ["#2563EB", "#F59E0B", "#E04F33", "#38BDF8", "#D96B8C", "#10B981"];
    const pieces = Array.from({ length: 68 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (elapsed < 2200) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  function stopBlitzTimers() {
    clearInterval(blitzTimer);
    clearTimeout(blitzAdvanceTimer);
    blitzTimer = null;
    blitzAdvanceTimer = null;
  }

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
        soundOn: state.soundOn,
        showPinyin: state.showPinyin,
        showPassagePinyin: state.showPassagePinyin,
        showZhipi: state.showZhipi,
        largeReading: state.largeReading
      }));
    } catch {}
  }

  function activeChild() {
    if (state.profiles.length === 0) return ensureChildStats(guestProfile);
    return ensureChildStats(state.profiles.find((p) => p.id === state.activeChildId) || state.profiles[0]);
  }

  function currentGrade() {
    return Number(activeChild().grade || 0);
  }

  function currentTerm() {
    const g = currentGrade();
    if (g === 0) return 0;
    const t = Number(activeChild().term);
    return (t === 1 || t === 2) ? t : Core.getDefaultTerm();
  }

  function currentUnit() {
    return Number(activeChild().activeUnit || 0);
  }

  function currentGradeTermLabel() {
    return Core.formatGradeTerm(currentGrade(), currentTerm());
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

  function matchItem(item, { ignoreUnit = false } = {}) {
    return Core.matchCurriculum(item, {
      grade: currentGrade(),
      term: currentTerm(),
      unit: ignoreUnit ? 0 : currentUnit()
    });
  }

  function emptyUnitHtml(label, customHint) {
    const u = currentUnit();
    const msg = customHint || `「${escapeHtml(currentGradeTermLabel())}${u ? ` · 第${u}单元` : ""}」当前暂无专属${escapeHtml(label)}内容。`;
    return `
      <div class="card-surface" style="text-align:center;padding:32px 20px;">
        <p style="margin:0 0 12px;font-size:15px;color:var(--ink-2);">${msg}</p>
        ${u ? `<button type="button" class="btn-primary" data-select-unit="0">查看本册全部单元</button>` : ""}
      </div>
    `;
  }

  const Core = window.BeiyunCore;
  const { escapeHtml, formatRichText, THEME_KEY, THEME_MODES } = Core;

  let toastTimer = null;
  function hideToast() {
    const el = document.getElementById("toast");
    clearTimeout(toastTimer);
    if (el) el.hidden = true;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  }

  /* ==================== 中文语音朗读（智能优选高清中文人声 + 古诗自然停顿） ==================== */
  let preferredZhVoice = null;
  let activeAudioEl = null;

  function pickBestChineseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const zhVoices = voices.filter((v) => /zh|cmn|chinese/i.test(v.lang || "") || /中文|普通话|Tingting|Xiaoxiao|Yunxi|Meijia/i.test(v.name || ""));
    if (zhVoices.length === 0) return null;

    const scoreVoice = (v) => {
      const name = `${v.name} ${v.lang}`.toLowerCase();
      let score = 0;
      if (/zh-cn|zh_cn|cmn-hans/.test(name)) score += 30;
      if (/xiaoxiao|yunxi|xiaoyi|yunjian|natural|neural|online/.test(name)) score += 100;
      if (/enhanced|premium|siri|google/.test(name)) score += 60;
      if (/tingting|ting-ting/.test(name)) score += 25;
      if (/compact/.test(name)) score -= 20;
      return score;
    };

    zhVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a));
    preferredZhVoice = zhVoices[0];
    return preferredZhVoice;
  }

  if ("speechSynthesis" in window) {
    pickBestChineseVoice();
    window.speechSynthesis.onvoiceschanged = pickBestChineseVoice;
  }

  function stopSpeaking() {
    if (activeAudioEl) {
      try {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
      } catch {}
      activeAudioEl = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speakingKey = null;
    document.querySelectorAll("[data-speak-key]").forEach((btn) => {
      btn.classList.remove("speaking");
      const label = btn.querySelector("span");
      if (label) label.textContent = btn.dataset.defaultLabel || "语音朗读";
    });
  }

  function speakQueue(segments, onDone) {
    let idx = 0;
    const voice = preferredZhVoice || pickBestChineseVoice();
    function next() {
      if (idx >= segments.length || !speakingKey) {
        if (onDone) onDone();
        return;
      }
      const utter = new SpeechSynthesisUtterance(segments[idx++]);
      utter.lang = "zh-CN";
      if (voice) utter.voice = voice;
      utter.rate = 0.85;
      utter.pitch = 1.02;
      utter.onend = () => {
        if (speakingKey) setTimeout(next, 260);
      };
      utter.onerror = () => stopSpeaking();
      window.speechSynthesis.speak(utter);
    }
    next();
  }

  function toggleSpeak(key, text, btnEl, audioSrc) {
    if (speakingKey === key) {
      stopSpeaking();
      return;
    }
    stopSpeaking();
    speakingKey = key;
    if (btnEl) {
      const label = btnEl.querySelector("span");
      if (label && !btnEl.dataset.defaultLabel) btnEl.dataset.defaultLabel = label.textContent;
      btnEl.classList.add("speaking");
      if (label) label.textContent = "停止朗读";
    }

    const fallbackToBrowser = () => {
      if (!speakingKey || speakingKey !== key) return;
      if (!("speechSynthesis" in window)) {
        stopSpeaking();
        showToast("当前浏览器暂不支持语音朗读");
        return;
      }
      const segments = text.split(/(?<=[。？！])/).map((s) => s.trim()).filter(Boolean);
      speakQueue(segments.length ? segments : [text], () => stopSpeaking());
    };

    if (audioSrc) {
      const audio = new Audio(audioSrc);
      activeAudioEl = audio;
      audio.onended = () => stopSpeaking();
      audio.onerror = () => {
        if (activeAudioEl === audio) activeAudioEl = null;
        fallbackToBrowser();
      };
      audio.play().catch(() => {
        if (activeAudioEl === audio) activeAudioEl = null;
        fallbackToBrowser();
      });
      return;
    }

    fallbackToBrowser();
  }

  const SPEAKER_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`;
  let previousView = "home";

  function goBackView() {
    const target = (previousView && previousView !== state.view) ? previousView : "home";
    setView(target);
  }

  /* ==================== 多孩切换与头部同步 ==================== */
  function updateHeader() {
    const hasProfiles = state.profiles.length > 0;
    const child = activeChild();
    const avatar = document.getElementById("activeChildAvatar");
    avatar.textContent = hasProfiles ? (child.name || "孩").slice(0, 1) : "+";
    avatar.style.background = hasProfiles ? (child.color || "#1B5E4E") : "#12352C";
    document.getElementById("activeChildName").textContent = hasProfiles ? child.name : "设置孩子档案";
    document.getElementById("activeChildGrade").textContent = hasProfiles ? Core.formatGradeTerm(child.grade, child.term) : "点击添加";

    const badge = document.getElementById("mistakeBadge");
    const mobileBadge = document.getElementById("mobileMistakeBadge");
    const mCount = child.mistakes.length;
    [badge, mobileBadge].forEach((b) => {
      if (!b) return;
      if (mCount > 0) {
        b.textContent = mCount > 99 ? "99+" : mCount;
        b.hidden = false;
      } else {
        b.hidden = true;
      }
    });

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
            <strong>${escapeHtml(p.name)} · ${Core.formatGradeTerm(p.grade, p.term)}</strong>
            <span>打卡 ${p.streak || 0} 天 · 错题 ${p.mistakes.length} 道</span>
          </span>
          ${isActive ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#12352C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ""}
        </button>
      `;
    }).join("") + `
      <div class="popover-quick-grade">
        <span style="white-space:nowrap;">学段</span>
        <div style="display:flex;gap:5px;align-items:center;">
          <select id="popoverQuickGrade" aria-label="快捷切换当前孩子年级">
            ${GRADE_NAMES.map((gn, idx) => `<option value="${idx}" ${idx === cur.grade ? "selected" : ""}>${gn}</option>`).join("")}
          </select>
          ${cur.grade !== 0 ? `
            <select id="popoverQuickTerm" aria-label="快捷切换当前孩子学期">
              <option value="1" ${cur.term === 1 ? "selected" : ""}>上学期</option>
              <option value="2" ${cur.term === 2 ? "selected" : ""}>下学期</option>
            </select>
          ` : ""}
        </div>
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
        if (cur.grade === 0) cur.term = 0;
        else if (cur.term !== 1 && cur.term !== 2) cur.term = Core.getDefaultTerm();
        cur.activeUnit = 0;
        saveState();
        switchChild(cur.id);
      });
    }

    const quickTermSel = document.getElementById("popoverQuickTerm");
    if (quickTermSel) {
      quickTermSel.addEventListener("click", (e) => e.stopPropagation());
      quickTermSel.addEventListener("change", () => {
        cur.term = Number(quickTermSel.value);
        cur.activeUnit = 0;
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
    state.showAllGradesContent = false;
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
    dailyVerseOffset = 0;
    quizSession.list = [];
    saveState();
    updateHeader();
    renderCurrentView();
    showToast(`已切换至「${activeChild().name}（${currentGradeTermLabel()}）」的学习档案`);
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
              ${p.grade !== 0 ? `
                <select class="profile-grade-select" data-edit-term="${p.id}" aria-label="切换孩子学期">
                  <option value="1" ${p.term === 1 ? "selected" : ""}>上学期</option>
                  <option value="2" ${p.term === 2 ? "selected" : ""}>下学期</option>
                </select>
              ` : ""}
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
          if (target.grade === 0) target.term = 0;
          else if (target.term !== 1 && target.term !== 2) target.term = Core.getDefaultTerm();
          target.activeUnit = 0;
          saveState();
          if (target.id === state.activeChildId) {
            switchChild(target.id);
          } else {
            updateHeader();
            showToast(`已将「${target.name}」切换为${Core.formatGradeTerm(target.grade, target.term)}`);
          }
          renderChildModal();
        }
      });
    });

    list.querySelectorAll("[data-edit-term]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const target = state.profiles.find((p) => p.id === sel.dataset.editTerm);
        if (target) {
          target.term = Number(sel.value);
          target.activeUnit = 0;
          saveState();
          if (target.id === state.activeChildId) {
            switchChild(target.id);
          } else {
            updateHeader();
            showToast(`已将「${target.name}」切换为${Core.formatGradeTerm(target.grade, target.term)}`);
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
    if (!Array.isArray(child.checkinDates)) child.checkinDates = [];
    if (!child.checkinDates.includes(today)) child.checkinDates.push(today);
    saveState();
    updateHeader();
    renderCurrentView();
    launchConfetti();
    showToast(`${child.name}今日打卡成功！累计连续 ${child.streak} 天`);
  }

  function setFocusMode(on) {
    const enabled = Boolean(on);
    document.body.classList.toggle("focus-mode", enabled);
    const exitBtn = document.getElementById("exitFocusModeBtn");
    if (exitBtn) exitBtn.hidden = !enabled;
  }

  function bindSwipePager(el, onPrev, onNext) {
    Core.bindSwipe(el, onPrev, onNext, 68);
  }

  function setView(viewName, subTab) {
    if (viewName === "copybook") {
      viewName = "foundations";
      subTab = "copybook";
    }
    stopSpeaking();
    stopBlitzTimers();
    hideToast();
    setFocusMode(false);
    if (state.view && state.view !== viewName) {
      previousView = state.view;
    }
    state.view = viewName;
    state.showAllGradesContent = false;
    if (viewName === "practice") state.practiceScreen = "lobby";
    if (viewName === "foundations" && subTab !== "poems") state.activePoemId = null;
    if (viewName !== "practice" && window.BeiyunDictation) {
      window.BeiyunDictation.stop();
    }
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
    const choiceOnly = DATA.quizzes.filter((q) => !q.type || q.type === "choice");
    const pool = choiceOnly.filter((q) => matchGrade(q.grade));
    const list = pool.length ? pool : choiceOnly;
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
    const versePool = poemsForGrade.length ? poemsForGrade : DATA.poems;
    const dailyPoem = versePool[(new Date().getDate() + dailyVerseOffset) % versePool.length];

    const tasks = g
      ? [
          { time: g.dailyPlan[0].time, task: g.dailyPlan[0].task, goView: "foundations", goSub: gNum === 1 ? "pinyin" : "words", goText: gNum === 1 ? "练拼音" : "去自测" },
          { time: g.dailyPlan[1].time, task: g.dailyPlan[1].task, goView: gNum === 1 ? "foundations" : "reading", goSub: gNum === 1 ? "poems" : "passages", goText: gNum === 1 ? "去背诗" : "去精读" },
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
          <div class="hero-verse-main" id="heroVerseGoBtn" title="点击查看全诗与注释">
            <div class="hero-verse-text">“${dailyPoem.lines[2].text}${dailyPoem.lines[3].text}”</div>
            <div class="hero-verse-author">${dailyPoem.dynasty} · ${dailyPoem.author}《${dailyPoem.title}》</div>
          </div>
          <div class="hero-verse-actions">
            <button type="button" class="hero-verse-btn" id="heroVerseNextBtn">换一句</button>
            <button type="button" class="hero-verse-btn" id="heroVerseFullBtn">读全诗与注释</button>
          </div>
        </div>
      </section>

      <!-- 双栏 Bento 实用工作台 -->
      <div class="bento-grid">
        <div class="bento-col">
          <!-- 今日 3 步轻任务（每步可直接跳去练） -->
          <section class="card-surface">
            <div class="card-head">
              <h2>今日轻学习任务</h2>
              <span class="meta-line ${doneCount === tasks.length ? "task-done-pill" : ""}">
                ${doneCount === tasks.length ? "今日已全部完成" : `已完成 ${doneCount} / ${tasks.length}`}
              </span>
            </div>
            ${UI.progressBar({ done: doneCount, total: tasks.length, label: "今日学习任务完成进度" })}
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
            ${(() => {
              const days = [];
              const weekLabels = ["日", "一", "二", "三", "四", "五", "六"];
              const datesSet = new Set(child.checkinDates || (child.lastCheckinDate ? [child.lastCheckinDate] : []));
              for (let offset = 6; offset >= 0; offset--) {
                const d = new Date();
                d.setDate(d.getDate() - offset);
                const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                days.push({
                  key,
                  label: offset === 0 ? "今" : weekLabels[d.getDay()],
                  checked: datesSet.has(key),
                  isToday: offset === 0
                });
              }
              return `
                <div class="streak-week-strip" aria-label="近 7 天打卡记录">
                  <span class="streak-week-label">近 7 天星轨</span>
                  <div class="streak-dots">
                    ${days.map((day) => `
                      <div class="streak-day ${day.checked ? "checked" : ""} ${day.isToday ? "today" : ""}" title="${day.key}${day.checked ? " 已打卡" : ""}">
                        <span class="streak-dot">${day.checked ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ""}</span>
                        <span class="streak-day-name">${day.label}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>
              `;
            })()}
          </section>

          <!-- 首页即时「今日一题」 -->
          <section class="card-surface">
            <div class="card-head">
              <h2>今日一题 · 即时热身</h2>
              <button type="button" class="btn-quiet" style="padding:5px 11px;font-size:12.5px;" id="nextMiniQuizBtn">换一题</button>
            </div>
            <div class="meta-line" style="margin-bottom:8px;">${miniQ.grade}年级 · ${miniQ.category}</div>
            <p class="mini-quiz-q">${formatRichText(miniQ.question)}</p>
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
                  <span>1–6 年级分单元描红、词语默写与古诗临摹</span>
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

    const openDailyPoem = () => {
      state.activePoemId = dailyPoem.id;
      setView("foundations", "poems");
    };
    document.getElementById("heroVerseGoBtn").addEventListener("click", openDailyPoem);
    document.getElementById("heroVerseFullBtn").addEventListener("click", openDailyPoem);
    document.getElementById("heroVerseNextBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      dailyVerseOffset += 1;
      renderHome();
    });

    root.querySelectorAll("[data-go-view]").forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.goView, btn.dataset.goSub));
    });

    root.querySelectorAll(".task-checkbox").forEach((chk) => {
      chk.addEventListener("change", () => {
        child.checkedTasks[chk.dataset.tkey] = chk.checked;
        saveState();
        const allDone = tasks.every((_, idx) => child.checkedTasks[`${todayKey}_${gNum}_${idx}`]);
        if (allDone) {
          if (child.lastCheckinDate === todayKey) {
            launchConfetti();
            showToast(`${child.name}今日 3 项学习任务全部达成！`);
            renderHome();
          } else {
            handleCheckin(true);
          }
        } else {
          renderHome();
        }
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
    const modeTitleMap = { classic: "经典闯关", blitz: "60秒闪电挑战", poetry: "古诗名句对对碰", mistakes: "错题消灭战" };
    const isPlaying = tab === "quiz" && state.practiceScreen === "playing";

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
      const polys = DATA.foundations.polyphones.filter((x) => matchItem(x));
      const confs = DATA.foundations.confusables.filter((x) => matchItem(x));
      const idioms = DATA.foundations.idioms.filter((x) => matchItem(x));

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
          `).join("") || emptyUnitHtml("多音字")}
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
          `).join("") || emptyUnitHtml("形近字与同音字")}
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
          `).join("") || emptyUnitHtml("高频成语")}
        </div>

        ${(() => {
          const accs = (DATA.foundations.dailyAccumulation || []).filter((x) => matchGrade(x.grades));
          if (!accs.length) return "";
          return `
            <h2>语文园地 · 日积月累与名著常识</h2>
            <div class="cards-two-col">
              ${accs.map((cat) => `
                <article class="info-card">
                  <strong style="display:block;font-size:16.5px;color:var(--pine);margin-bottom:10px;">${cat.category}</strong>
                  ${cat.items.map((it) => `
                    <div style="padding:7px 0;border-top:1px dashed var(--rule);">
                      <div style="font-size:14.5px;font-weight:600;color:var(--ink);">${it.text}</div>
                      <div class="meta-line" style="margin-top:2px;">${it.note}</div>
                    </div>
                  `).join("")}
                </article>
              `).join("")}
            </div>
          `;
        })()}
      `;
    } else if (tab === "grammar") {
      const rhet = DATA.foundations.rhetoric.filter((x) => matchGrade(x.grades));
      const errs = DATA.foundations.grammarErrors.filter((x) => matchGrade(x.grades));
      const conjs = DATA.foundations.conjunctions;
      const transforms = (DATA.foundations.sentenceTransforms || []).filter((x) => matchGrade(x.grades));
      const puncts = (DATA.foundations.punctuations || []).filter((x) => matchGrade(x.grades));

      bodyHtml = `
        <h2>修辞手法与答题作用（${rhet.length} 种）</h2>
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
          `).join("") || `<p class="section-sub">一年级以说完整话为主，二年级起将陆续学习比喻、拟人等修辞手法。</p>`}
        </div>

        ${transforms.length ? `
          <h2>必考句式转换专项（${transforms.length} 类）</h2>
          <div class="cards-two-col">
            ${transforms.map((t) => `
              <article class="info-card">
                <div class="card-head" style="margin-bottom:8px;">
                  <strong style="font-size:17px;color:var(--pine);">${t.name}</strong>
                  <span class="meta-line">${t.grades[0]}–${t.grades[t.grades.length - 1]}年级</span>
                </div>
                <p style="margin:0 0 8px;font-size:13.5px;color:var(--ink-2);">${t.rule}</p>
                <p style="margin:0 0 5px;font-size:13.5px;color:var(--red-ink);">原句：${t.before}</p>
                <p style="margin:0 0 7px;font-size:13.5px;color:var(--pine);font-weight:600;">改后：${t.after}</p>
                <div class="meta-line">避坑：${t.pitfall}</div>
              </article>
            `).join("")}
          </div>
        ` : ""}

        ${puncts.length ? `
          <h2>易错标点符号专项（${puncts.length} 种）</h2>
          <div class="cards-two-col">
            ${puncts.map((p) => `
              <article class="info-card">
                <strong style="font-size:17px;color:var(--pine);">${p.mark}</strong>
                <p style="margin:8px 0 6px;font-size:13.5px;">${p.uses}</p>
                <p class="meta-line" style="margin:0 0 6px;">例句：${p.example}</p>
                <p class="meta-line" style="margin:0;color:var(--red-pen);">易错坑点：${p.pitfall}</p>
              </article>
            `).join("")}
          </div>
        ` : ""}

        <h2>病句修改常见病因（${errs.length} 类）</h2>
        <div class="cards-two-col">
          ${errs.map((e) => `
            <article class="info-card">
              <strong style="font-size:17px;color:var(--red-pen);">${e.type}</strong>
              <p style="margin:10px 0 6px;font-size:14px;color:var(--red-ink);">原句：${e.wrong}</p>
              <p style="margin:0 0 8px;font-size:14px;color:var(--pine);">修改：${e.right}</p>
              <div class="meta-line">技巧：${e.method}</div>
            </article>
          `).join("")}
        </div>

        <h2>常用关联词速查（${conjs.length} 类）</h2>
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
      const child = activeChild();
      const basePoems = state.showAllGradesContent ? DATA.poems : DATA.poems.filter((p) => matchItem(p));
      const masteredCount = basePoems.filter((p) => child.masteredPoems.includes(p.id)).length;

      if (state.activePoemId) {
        const p = DATA.poems.find((item) => item.id === state.activePoemId) || basePoems[0];
        const curList = basePoems.some((item) => item.id === p.id) ? basePoems : DATA.poems;
        const pIdx = curList.findIndex((item) => item.id === p.id);
        const isMastered = child.masteredPoems.includes(p.id);
        const fullText = `${p.title}，${p.dynasty}，${p.author}。${p.lines.map((l) => l.text).join("")}`;

        root.innerHTML = `
          ${UI.subpageBar({
            backId: "poemBackBtn",
            backLabel: "返回古诗目录",
            rightHtml: `
              <button type="button" class="btn-quiet" style="padding:6px 11px;font-size:12.5px;" data-speak-key="poem-${p.id}" data-speak-text="${escapeHtml(fullText)}" data-audio-src="./assets/audio/poems/${p.id}.mp3">
                ${SPEAKER_SVG}
                <span>语音朗读</span>
              </button>
              <button type="button" class="btn-quiet" style="padding:6px 11px;font-size:12.5px;" id="togglePinyinBtn">${state.showPinyin ? "隐藏拼音" : "显示拼音"}</button>
              <button type="button" class="btn-redpen ${state.poemBlankMode ? "active" : ""}" style="padding:6px 11px;font-size:12.5px;" id="togglePoemBlankBtn">
                ${state.poemBlankMode ? "退出挖空" : "名句挖空"}
              </button>
              <button type="button" class="btn-quiet" style="padding:6px 11px;font-size:12.5px;" id="toggleFontSizeBtn">${state.largeReading ? "标准字" : "大字"}</button>
            `
          })}

          <article class="poem-detail-sheet ${state.largeReading ? "large-reading" : ""}">
            <div class="poem-detail-head">
              <h2>${p.title}</h2>
              <div class="meta-line">${p.dynasty} · ${p.author} · ${p.grade}年级必背</div>
            </div>

            <div class="poem-verses" style="padding:22px 18px;">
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
              <p><strong>字词注释：</strong>${p.notes}</p>
              <p><strong>情感主旨：</strong>${p.theme}</p>
              <p style="color:var(--red-pen);"><strong>考试常考：</strong>${p.examPoint}</p>
            </div>

            <div class="poem-detail-footer">
              <button type="button" class="btn-quiet" id="prevPoemBtn">上一首</button>
              <button type="button" class="${isMastered ? "btn-quiet" : "btn-primary"}" id="toggleMasterPoemBtn">
                ${isMastered ? "已背熟 ✓（点击取消）" : "标记已背熟 (+5 星)"}
              </button>
              <button type="button" class="btn-quiet" id="nextPoemBtn">下一首</button>
            </div>
          </article>
        `;

        document.getElementById("poemBackBtn").addEventListener("click", () => {
          stopSpeaking();
          state.activePoemId = null;
          renderFoundations();
        });
        document.getElementById("toggleFontSizeBtn").addEventListener("click", () => { state.largeReading = !state.largeReading; saveState(); renderFoundations(); });
        document.getElementById("togglePinyinBtn").addEventListener("click", () => { state.showPinyin = !state.showPinyin; saveState(); renderFoundations(); });
        document.getElementById("togglePoemBlankBtn").addEventListener("click", () => { state.poemBlankMode = !state.poemBlankMode; renderFoundations(); });
        document.getElementById("prevPoemBtn").addEventListener("click", () => {
          stopSpeaking();
          state.activePoemId = curList[(pIdx - 1 + curList.length) % curList.length].id;
          renderFoundations();
        });
        document.getElementById("nextPoemBtn").addEventListener("click", () => {
          stopSpeaking();
          state.activePoemId = curList[(pIdx + 1) % curList.length].id;
          renderFoundations();
        });
        document.getElementById("toggleMasterPoemBtn").addEventListener("click", () => {
          if (child.masteredPoems.includes(p.id)) {
            child.masteredPoems = child.masteredPoems.filter((id) => id !== p.id);
            showToast("已取消背熟标记");
          } else {
            child.masteredPoems.push(p.id);
            child.stars += 5;
            playSound("correct");
            showToast(`太棒了！《${p.title}》已背熟，学霸星 +5`);
          }
          saveState();
          renderFoundations();
        });
        root.querySelectorAll(".poem-blank-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            btn.textContent = btn.dataset.reveal;
            btn.style.background = "var(--pine-soft)";
            btn.style.borderColor = "var(--pine-mid)";
            btn.style.color = "var(--pine)";
          });
        });
        root.querySelectorAll("[data-speak-key]").forEach((btn) => {
          btn.addEventListener("click", () => toggleSpeak(btn.dataset.speakKey, btn.dataset.speakText, btn, btn.dataset.audioSrc));
        });
        return;
      }

      const filteredPoems = basePoems.filter((p) => {
        if (state.poemFilter === "mastered") return child.masteredPoems.includes(p.id);
        if (state.poemFilter === "todo") return !child.masteredPoems.includes(p.id);
        return true;
      });

      bodyHtml = `
        <div class="poem-hero-strip">
          <div>
            <h2 style="margin:0 0 4px;font-family:var(--font-serif);font-size:21px;">必背古诗词 · 轻目录墙</h2>
            <div class="meta-line">已背熟 <strong>${masteredCount}</strong> / ${basePoems.length} 首（${basePoems.length ? Math.round((masteredCount / basePoems.length) * 100) : 0}%）· 点击任意诗名进入单首沉浸背诵</div>
            ${UI.progressBar({ done: masteredCount, total: basePoems.length, label: "必背古诗词掌握进度", trackClass: "poem-progress-track", fillClass: "poem-progress-fill" })}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            ${currentGrade() !== 0 ? `<button type="button" class="btn-quiet" id="toggleAllPoemsBtn">${state.showAllGradesContent ? `只看${currentGradeTermLabel()}` : `全年级 (${DATA.poems.length}首)`}</button>` : ""}
            <div class="segmented-bar" role="tablist">
              <button type="button" class="seg-item ${state.poemFilter === "all" ? "active" : ""}" data-pfilter="all">全部</button>
              <button type="button" class="seg-item ${state.poemFilter === "todo" ? "active" : ""}" data-pfilter="todo">待背诵</button>
              <button type="button" class="seg-item ${state.poemFilter === "mastered" ? "active" : ""}" data-pfilter="mastered">已背熟</button>
            </div>
          </div>
        </div>

        <div class="poem-dir-grid">
          ${filteredPoems.map((p) => {
            const done = child.masteredPoems.includes(p.id);
            return `
              <button type="button" class="poem-dir-card ${done ? "mastered" : ""}" data-open-poem="${p.id}">
                <div class="poem-dir-top">
                  <span class="poem-dir-title">${p.title}</span>
                  ${done ? `<span class="poem-mastered-dot" title="已背熟"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg></span>` : `<span class="meta-line">${p.grade}年级${p.term === 2 ? "下" : "上"}${p.unit ? `·第${p.unit}单元` : ""}</span>`}
                </div>
                <div class="meta-line">${p.dynasty} · ${p.author}</div>
                <div class="poem-dir-preview">${p.lines[0].text}${p.lines[1] ? p.lines[1].text : ""}</div>
              </button>
            `;
          }).join("") || (() => {
            const termPoems = DATA.poems.filter((p) => matchItem(p, { ignoreUnit: true }));
            const units = [...new Set(termPoems.map((p) => p.unit).filter(Boolean))].sort((a, b) => a - b);
            const hint = currentUnit() && units.length
              ? `统编教材「${escapeHtml(currentGradeTermLabel())} · 第${currentUnit()}单元」未编排必背古诗词（本册古诗词位于第 ${units.join("、")} 单元）。`
              : "";
            return emptyUnitHtml("古诗词", hint);
          })()}
        </div>
      `;
    } else if (tab === "classical") {
      const allClassical = DATA.classicalTexts || [];
      const list = state.showAllGradesContent ? allClassical : allClassical.filter((c) => matchItem(c));
      const showRhythm = Boolean(state.showClassicalRhythm);

      bodyHtml = `
        <div class="controls-bar">
          <div class="meta-line">统编 3–6 年级必背必考小古文 · 当前显示 ${list.length} 篇</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${currentGrade() !== 0 ? `<button type="button" class="btn-quiet" id="toggleAllClassicalBtn">${state.showAllGradesContent ? `只看${currentGradeTermLabel()}` : `全部 14 篇小古文`}</button>` : ""}
            <button type="button" class="btn-redpen ${showRhythm ? "active" : ""}" id="toggleRhythmBtn">
              ${showRhythm ? "隐藏朗读停顿 (/)" : "显示朗读停顿 (/)"}
            </button>
          </div>
        </div>
        ${list.length ? list.map((c) => `
          <article class="classical-card">
            <div class="card-head" style="margin-bottom:6px;">
              <div>
                <strong style="font-family:var(--font-serif);font-size:21px;color:var(--pine);">${c.title}</strong>
                <span class="meta-line" style="margin-left:8px;">${c.source} · 第${c.unit || 1}单元</span>
              </div>
              <button type="button" class="btn-quiet" style="padding:5px 12px;font-size:12.5px;" data-speak-key="ct-${c.id}" data-speak-text="${escapeHtml(c.title + '。' + c.text)}">
                ${SPEAKER_SVG}
                <span>语音朗读</span>
              </button>
            </div>
            <div class="classical-body">${showRhythm ? escapeHtml(c.rhythm) : escapeHtml(c.text)}</div>
            <div class="meta-line" style="font-weight:600;color:var(--ink-2);">重点字词注释：</div>
            <div class="gloss-grid">
              ${c.gloss.map((g) => `<span class="gloss-chip"><strong>${escapeHtml(g.word)}</strong><span>${escapeHtml(g.meaning)}</span></span>`).join("")}
            </div>
            <p style="margin:0 0 8px;font-size:14.5px;"><strong>白话译文：</strong>${escapeHtml(c.translation)}</p>
            <p style="margin:0 0 8px;font-size:14px;color:var(--pine);"><strong>道理启示：</strong>${escapeHtml(c.moral)}</p>
            <div class="parent-callout" style="margin-top:8px;"><strong>考试必考点：</strong>${escapeHtml(c.examTip)}</div>
          </article>
        `).join("") : (() => {
          const gCur = currentGrade();
          if (gCur === 1 || gCur === 2) {
            return emptyUnitHtml("小古文", `统编教材小学 1–2 年级暂未编排文言文，可点击上方「全部 14 篇小古文」提前拓展阅读。`);
          }
          const termClassical = allClassical.filter((c) => matchItem(c, { ignoreUnit: true }));
          const units = [...new Set(termClassical.map((c) => c.unit).filter(Boolean))].sort((a, b) => a - b);
          const hint = currentUnit() && units.length
            ? `统编教材「${escapeHtml(currentGradeTermLabel())} · 第${currentUnit()}单元」未编排课内小古文（本册小古文位于第 ${units.join("、")} 单元）。`
            : "";
          return emptyUnitHtml("小古文", hint);
        })()}
      `;
    } else if (tab === "lexicon") {
      bodyHtml = `<div id="lexiconMount"></div>`;
    } else if (tab === "copybook") {
      const gCur = currentGrade();
      const tCur = currentTerm();
      const uCur = currentUnit();
      bodyHtml = `
        <div class="copybook-stage">
          <iframe id="copybookFrame" title="北云同步习字帖" src="./copybook/index.html?grade=${gCur}&term=${tCur}&unit=${uCur}&v=12" loading="lazy"></iframe>
        </div>
      `;
    }

    root.innerHTML = `
      ${UI.pageHeader({
        title: "基础知识库",
        subtitle: `当前严格同步「${escapeHtml(activeChild().name)} · ${escapeHtml(currentGradeTermLabel())}」核心考点。`,
        showBack: false,
        rightHtml: `
          <div class="segmented-bar" role="tablist">
            <button type="button" class="seg-item ${tab === "pinyin" ? "active" : ""}" data-ftab="pinyin">拼音乐园</button>
            <button type="button" class="seg-item ${tab === "words" ? "active" : ""}" data-ftab="words">字词与多音字</button>
            <button type="button" class="seg-item ${tab === "grammar" ? "active" : ""}" data-ftab="grammar">修辞与病句</button>
            <button type="button" class="seg-item ${tab === "lexicon" ? "active" : ""}" data-ftab="lexicon">词海查字</button>
            <button type="button" class="seg-item ${tab === "poems" ? "active" : ""}" data-ftab="poems">必背古诗词</button>
            <button type="button" class="seg-item ${tab === "classical" ? "active" : ""}" data-ftab="classical">必考小古文</button>
            <button type="button" class="seg-item ${tab === "copybook" ? "active" : ""}" data-ftab="copybook">同步习字帖</button>
          </div>
        `
      })}
      ${(tab !== "pinyin" && tab !== "lexicon") ? UI.unitBar({ activeUnit: state.showAllGradesContent ? -1 : currentUnit(), gradeTermLabel: currentGradeTermLabel() }) : ""}
      ${bodyHtml}
    `;

    const lexMount = document.getElementById("lexiconMount");
    if (lexMount && window.BeiyunLexiconLab) {
      window.BeiyunLexiconLab.render(lexMount, { grade: currentGrade() });
    }

    const allCBtn = document.getElementById("toggleAllClassicalBtn");
    if (allCBtn) allCBtn.addEventListener("click", () => { state.showAllGradesContent = !state.showAllGradesContent; renderFoundations(); });

    const rhythmBtn = document.getElementById("toggleRhythmBtn");
    if (rhythmBtn) rhythmBtn.addEventListener("click", () => { state.showClassicalRhythm = !state.showClassicalRhythm; renderFoundations(); });

    const cbFrame = document.getElementById("copybookFrame");
    if (cbFrame) {
      cbFrame.addEventListener("load", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        try { cbFrame.contentWindow.postMessage({ type: "beiyun-theme", theme: cur }, "*"); } catch (_) {}
      });
    }

    root.querySelectorAll("[data-ftab]").forEach((b) => {
      b.addEventListener("click", () => {
        stopSpeaking();
        state.foundationTab = b.dataset.ftab;
        state.activePoemId = null;
        state.showAllGradesContent = false;
        renderFoundations();
      });
    });

    root.querySelectorAll("[data-open-poem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePoemId = btn.dataset.openPoem;
        renderFoundations();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    root.querySelectorAll("[data-pfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.poemFilter = btn.dataset.pfilter;
        renderFoundations();
      });
    });

    const allPoemsBtn = document.getElementById("toggleAllPoemsBtn");
    if (allPoemsBtn) allPoemsBtn.addEventListener("click", () => { state.showAllGradesContent = !state.showAllGradesContent; renderFoundations(); });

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

    if (tab === "poems" && focusPoemId) {
      const targetCard = document.getElementById(`poem-card-${focusPoemId}`);
      if (targetCard) {
        setTimeout(() => targetCard.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
      }
      focusPoemId = null;
    }
  }

  /* ==================== 3. 阅读理解精读 ==================== */
  function renderReading() {
    const root = document.getElementById("view-reading");
    const tab = state.readingTab;
    const modeTitleMap = { classic: "经典闯关", blitz: "60秒闪电挑战", poetry: "古诗名句对对碰", mistakes: "错题消灭战" };
    const isPlaying = tab === "quiz" && state.practiceScreen === "playing";

    if (tab === "passages") {
      const passages = state.showAllGradesContent ? DATA.readingPassages : DATA.readingPassages.filter((p) => matchItem(p));
      if (passages.length === 0) {
        bodyHtml = emptyUnitHtml("精读短文");
      } else {
      const current = passages.find((p) => p.id === state.activePassageId) || passages[0];
      state.activePassageId = current.id;
      const fullPassageText = `${current.title}。${current.paragraphs.map((p) => p.sentences.map((s) => s.text).join("")).join("。")}`;

      const hasPinyin = current.paragraphs.some((para) => para.sentences.some((s) => s.pinyin));
      const useRuby = hasPinyin && state.showPassagePinyin;

      const pIndex = passages.findIndex((p) => p.id === current.id);

      bodyHtml = `
        <div class="controls-bar">
          ${UI.articlePager({
            prevId: "prevPassageBtn",
            selectId: "passageSelect",
            nextId: "nextPassageBtn",
            ariaLabel: "选择阅读篇目",
            items: passages,
            activeId: current.id,
            formatOption: (p, idx, len) => `${idx + 1}/${len} · 《${p.title}》(第${p.unit || 1}单元)`
          })}
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${currentGrade() !== 0 ? `<button type="button" class="btn-quiet" id="toggleAllPassagesBtn">${state.showAllGradesContent ? `只看${currentGradeTermLabel()}` : `全年级 (${DATA.readingPassages.length}篇)`}</button>` : ""}
            ${hasPinyin ? `<button type="button" class="btn-quiet" id="togglePassagePinyinBtn">${state.showPassagePinyin ? "隐藏拼音（练脱拐）" : "显示拼音辅助"}</button>` : ""}
            <button type="button" class="btn-quiet" id="toggleReadSizeBtn">${state.largeReading ? "标准字号" : "大字护眼"}</button>
            <button type="button" class="btn-quiet" id="toggleFocusModeBtn">专注阅读</button>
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
            ${passages.length > 1 ? `<div class="swipe-hint">左右轻滑可切换上一篇 / 下一篇</div>` : ""}
          </article>

          <div class="question-stack">
            ${current.questions.map((q, idx) => `
              <div class="question-card">
                <div class="meta-line">第 ${idx + 1} 题 · ${q.type}</div>
                <div class="question-prompt">${formatRichText(q.question)}</div>
                <textarea class="answer-input" aria-label="写下第 ${idx + 1} 题的答题思路" placeholder="先自己写一写答题思路，再对照采分点核对"></textarea>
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
      }
    } else if (tab === "noncont" || tab === "classics") {
      bodyHtml = `<div id="readingExtMount"></div>`;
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
      ${UI.pageHeader({
        title: "阅读理解精读",
        subtitle: "先在原文用红笔划出依据，再套答题公式分点作答，稳拿阅卷采分点。",
        showBack: false,
        rightHtml: `
          <div class="segmented-bar" role="tablist">
            <button type="button" class="seg-item ${tab === "passages" ? "active" : ""}" data-rtab="passages">互动精读真题</button>
            <button type="button" class="seg-item ${tab === "noncont" ? "active" : ""}" data-rtab="noncont">非连续性文本</button>
            <button type="button" class="seg-item ${tab === "classics" ? "active" : ""}" data-rtab="classics">快乐读书吧</button>
            <button type="button" class="seg-item ${tab === "formulas" ? "active" : ""}" data-rtab="formulas">10 大答题公式</button>
          </div>
        `
      })}
      ${tab === "passages" ? UI.unitBar({ activeUnit: state.showAllGradesContent ? -1 : currentUnit(), gradeTermLabel: currentGradeTermLabel() }) : ""}
      ${bodyHtml}
    `;

    const rExtMount = document.getElementById("readingExtMount");
    if (rExtMount && window.BeiyunReadingExt) {
      if (tab === "noncont") window.BeiyunReadingExt.renderNonContinuous(rExtMount, { grade: currentGrade() });
      else if (tab === "classics") window.BeiyunReadingExt.renderClassics(rExtMount, { grade: currentGrade(), showAll: state.showAllGradesContent });
    }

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
      const list = state.showAllGradesContent ? DATA.readingPassages : DATA.readingPassages.filter((p) => matchItem(p));
      const curIdx = Math.max(0, list.findIndex((p) => p.id === state.activePassageId));
      if (prevPBtn) prevPBtn.addEventListener("click", () => { stopSpeaking(); state.activePassageId = list[(curIdx - 1 + list.length) % list.length].id; renderReading(); });
      if (nextPBtn) nextPBtn.addEventListener("click", () => { stopSpeaking(); state.activePassageId = list[(curIdx + 1) % list.length].id; renderReading(); });
      if (list.length > 1) {
        bindSwipePager(
          root.querySelector(".manuscript-paper"),
          () => { stopSpeaking(); state.activePassageId = list[(curIdx - 1 + list.length) % list.length].id; renderReading(); showToast("已切换至上一篇"); },
          () => { stopSpeaking(); state.activePassageId = list[(curIdx + 1) % list.length].id; renderReading(); showToast("已切换至下一篇"); }
        );
      }
    }

    const focusBtn = document.getElementById("toggleFocusModeBtn");
    if (focusBtn) focusBtn.addEventListener("click", () => { setFocusMode(true); showToast("已进入专注阅读模式，右上角或按 ESC 退出"); });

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
        let firstClue = null;
        root.querySelectorAll(".sentence").forEach((s) => {
          const hit = ids.includes(s.dataset.sid);
          s.classList.toggle("clue-active", hit);
          if (hit && !firstClue) firstClue = s;
        });
        if (firstClue && window.innerWidth <= 960) {
          const rect = firstClue.getBoundingClientRect();
          const targetY = Math.max(0, rect.top + window.scrollY - 92);
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
        showToast("已在原文用红笔波浪线标出依据");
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
    const modeTitleMap = { classic: "经典闯关", blitz: "60秒闪电挑战", poetry: "古诗名句对对碰", mistakes: "错题消灭战" };
    const isPlaying = tab === "quiz" && state.practiceScreen === "playing";

    if (tab === "essays") {
      const essays = state.showAllGradesContent ? DATA.modelEssays : DATA.modelEssays.filter((e) => matchItem(e));
      if (essays.length === 0) {
        bodyHtml = emptyUnitHtml("朱批范文");
      } else {
      const currentEssay = essays.find((e) => e.id === state.activeEssayId) || essays[0];
      state.activeEssayId = currentEssay.id;
      const hasEssayPinyin = currentEssay.paragraphs.some((p) => p.pinyin);
      const essayText = `${currentEssay.title}。${currentEssay.paragraphs.map((p) => p.text).join("")}`;

      bodyHtml = `
        <div class="controls-bar">
          ${UI.articlePager({
            prevId: "prevEssayBtn",
            selectId: "essaySelect",
            nextId: "nextEssayBtn",
            ariaLabel: "选择范文篇目",
            items: essays,
            activeId: currentEssay.id,
            formatOption: (e, idx, len) => `${idx + 1}/${len} · 《${e.title}》(第${e.unit || 1}单元)`
          })}
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${currentGrade() !== 0 ? `<button type="button" class="btn-quiet" id="toggleAllEssaysBtn">${state.showAllGradesContent ? `只看${currentGradeTermLabel()}` : `全年级 (${DATA.modelEssays.length}篇)`}</button>` : ""}
            ${hasEssayPinyin ? `<button type="button" class="btn-quiet" id="toggleEssayPinyinBtn">${state.showPassagePinyin ? "隐藏拼音（练脱拐）" : "显示拼音辅助"}</button>` : ""}
            <button type="button" class="btn-quiet" id="toggleEssayFocusBtn">专注赏析</button>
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
          ${essays.length > 1 ? `<div class="swipe-hint">左右轻滑可切换上一篇 / 下一篇范文</div>` : ""}
        </article>
      `;
      }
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
    } else if (tab === "picture" || tab === "applied") {
      bodyHtml = `<div id="writingExtMount"></div>`;
    }

    root.innerHTML = `
      ${UI.pageHeader({
        title: "作文与看图写话",
        subtitle: "拆解高分范文的真实写法，配合好词好句与提纲骨架，告别没话写和流水账。",
        showBack: false,
        rightHtml: `
          <div class="segmented-bar" role="tablist">
            <button type="button" class="seg-item ${tab === "essays" ? "active" : ""}" data-wtab="essays">朱批范文</button>
            <button type="button" class="seg-item ${tab === "picture" ? "active" : ""}" data-wtab="picture">看图写话</button>
            <button type="button" class="seg-item ${tab === "applied" ? "active" : ""}" data-wtab="applied">应用文与口语</button>
            <button type="button" class="seg-item ${tab === "methods" ? "active" : ""}" data-wtab="methods">分级技法</button>
            <button type="button" class="seg-item ${tab === "materials" ? "active" : ""}" data-wtab="materials">好词好句</button>
            <button type="button" class="seg-item ${tab === "outline" ? "active" : ""}" data-wtab="outline">提纲生成</button>
          </div>
        `
      })}
      ${tab === "essays" ? UI.unitBar({ activeUnit: state.showAllGradesContent ? -1 : currentUnit(), gradeTermLabel: currentGradeTermLabel() }) : ""}
      ${bodyHtml}
    `;

    const wExtMount = document.getElementById("writingExtMount");
    if (wExtMount && window.BeiyunWritingExt) {
      if (tab === "picture") {
        window.BeiyunWritingExt.renderPictureWriting(wExtMount, {
          onSpeak: (text) => toggleSpeak(text, "pw-speak"),
          onCopy: (text) => copyText(text, "已复制看图写话成品")
        });
      } else if (tab === "applied") {
        window.BeiyunWritingExt.renderAppliedAndOral(wExtMount, { grade: currentGrade() });
      }
    }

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
      const list = state.showAllGradesContent ? DATA.modelEssays : DATA.modelEssays.filter((e) => matchItem(e));
      const curIdx = Math.max(0, list.findIndex((e) => e.id === state.activeEssayId));
      if (prevEBtn) prevEBtn.addEventListener("click", () => { stopSpeaking(); state.activeEssayId = list[(curIdx - 1 + list.length) % list.length].id; renderWriting(); });
      if (nextEBtn) nextEBtn.addEventListener("click", () => { stopSpeaking(); state.activeEssayId = list[(curIdx + 1) % list.length].id; renderWriting(); });
      if (list.length > 1) {
        bindSwipePager(
          root.querySelector(".essay-sheet"),
          () => { stopSpeaking(); state.activeEssayId = list[(curIdx - 1 + list.length) % list.length].id; renderWriting(); showToast("已切换至上一篇范文"); },
          () => { stopSpeaking(); state.activeEssayId = list[(curIdx + 1) % list.length].id; renderWriting(); showToast("已切换至下一篇范文"); }
        );
      }
    }

    const efBtn = document.getElementById("toggleEssayFocusBtn");
    if (efBtn) efBtn.addEventListener("click", () => { setFocusMode(true); showToast("已进入专注赏析模式，右上角或按 ESC 退出"); });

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

  /* ==================== 5. 趣味闯关大厅与错题本（3大模式 + 段位勋章 + 家庭荣誉榜） ==================== */
  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildPoetryQuestions() {
    const gradePoems = DATA.poems.filter((p) => matchGrade(p.grade));
    const pool = gradePoems.length >= 4 ? gradePoems : DATA.poems;
    const allLines = DATA.poems.flatMap((p) => p.lines.map((l) => l.text.replace(/[，。？！]+$/g, "")));
    return shuffleArr(pool).slice(0, 6).map((p, idx) => {
      const pairStart = p.lines.length >= 4 ? 2 : 0;
      const upper = p.lines[pairStart].text;
      const lowerClean = p.lines[pairStart + 1].text.replace(/[，。？！]+$/g, "");
      const distractors = shuffleArr(allLines.filter((l) => l !== lowerClean && Math.abs(l.length - lowerClean.length) <= 2)).slice(0, 3);
      const opts = shuffleArr([lowerClean, ...distractors]);
      return {
        id: `poetry_${p.id}_${idx}`,
        grade: p.grade,
        category: "古诗对对碰",
        question: `《${p.title}》（${p.dynasty} · ${p.author}）：“${upper}” 的下一句是？`,
        options: opts,
        answer: opts.indexOf(lowerClean),
        explanation: `${p.lines[pairStart].text}${p.lines[pairStart + 1].text} —— ${p.theme}`,
        isGenerated: true
      };
    });
  }

  function finishQuizSession() {
    stopBlitzTimers();
    quizSession.finished = true;
    const child = activeChild();
    child.stars += quizSession.earnedStars;
    child.clearedCount += 1;
    if (quizSession.maxCombo > child.bestCombo) {
      child.bestCombo = quizSession.maxCombo;
      quizSession.newRecord = true;
    }
    if (quizSession.mode === "blitz" && quizSession.earnedStars > child.blitzBest) {
      child.blitzBest = quizSession.earnedStars;
      quizSession.newRecord = true;
    }

    const unlock = (id) => {
      if (!child.badges.includes(id)) child.badges.push(id);
    };
    unlock("first_clear");
    if (quizSession.maxCombo >= 5) unlock("combo_5");
    if (quizSession.mode === "blitz" && quizSession.earnedStars >= 50) unlock("blitz_50");
    if (quizSession.mode === "mistakes" && child.mistakes.length === 0) unlock("mistake_zero");

    saveState();
    updateHeader();

    const rate = quizSession.answeredCount > 0 ? quizSession.correctCount / quizSession.answeredCount : 0;
    if (rate >= 0.6 && quizSession.correctCount > 0) {
      playSound("win");
      launchConfetti();
    }
    renderPractice();
  }

  function startQuizMode(mode, typeFilter) {
    stopBlitzTimers();
    if (window.BeiyunDictation) window.BeiyunDictation.stop();
    const child = activeChild();
    const Engine = window.BeiyunQuizEngine;
    const filterType = typeFilter || "all";
    const matchType = (q) => filterType === "all" || ((q.type || "choice") === filterType);

    const typedAll = DATA.quizzes.filter(matchType);
    const gradePool = typedAll.filter((q) => matchGrade(q.grade));
    const minGradeCount = filterType === "all" ? 4 : 1;
    const basePool = gradePool.length >= minGradeCount ? gradePool : (typedAll.length ? typedAll : DATA.quizzes);

    let list = [];
    if (mode === "mistakes") {
      list = DATA.quizzes.filter((q) => child.mistakes.includes(q.id));
      if (list.length === 0) {
        showToast("错题本已经清空啦！");
        return;
      }
    } else if (mode === "poetry") {
      list = buildPoetryQuestions();
    } else if (mode === "blitz") {
      const blitzChoices = DATA.quizzes.filter((q) => !q.type || q.type === "choice");
      const blitzGrade = blitzChoices.filter((q) => matchGrade(q.grade));
      const blitzBase = blitzGrade.length >= 5 ? blitzGrade : blitzChoices;
      list = shuffleArr(blitzBase).concat(shuffleArr(blitzChoices));
    } else {
      list = shuffleArr(basePool).slice(0, Math.min(5, basePool.length));
    }

    state.practiceTab = "quiz";
    state.practiceScreen = "playing";
    quizSession = {
      mode,
      typeFilter: filterType,
      list,
      index: 0,
      selected: null,
      qState: Engine ? Engine.createQuestionState(list[0]) : null,
      correctCount: 0,
      answeredCount: 0,
      hearts: 3,
      combo: 0,
      maxCombo: 0,
      earnedStars: 0,
      timeLeft: 60,
      finished: false,
      newRecord: false
    };

    if (mode === "blitz") {
      blitzTimer = setInterval(() => {
        quizSession.timeLeft -= 1;
        const timerEl = document.getElementById("blitzTimerPill");
        if (timerEl) {
          timerEl.textContent = `${quizSession.timeLeft}s`;
          timerEl.classList.toggle("urgent", quizSession.timeLeft <= 10);
        }
        if (quizSession.timeLeft <= 0) {
          finishQuizSession();
        }
      }, 1000);
    }

    renderPractice();
  }

  function renderPractice() {
    const root = document.getElementById("view-practice");
    const child = activeChild();
    const tab = state.practiceTab;
    const rank = getRankInfo(child.stars);

    const HEART_SVG = (lost) => `<svg class="heart-svg ${lost ? "lost" : ""}" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
    const STAR_SVG = (lit) => `<svg width="34" height="34" viewBox="0 0 24 24" fill="${lit ? "#F59E0B" : "#E4E8F0"}" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;

    const modeTitleMap = { classic: "经典闯关", blitz: "60秒闪电挑战", poetry: "古诗名句对对碰", mistakes: "错题消灭战" };
    const isPlaying = tab === "quiz" && state.practiceScreen === "playing";

    let bodyHtml = "";
    if (tab === "quiz" && state.practiceScreen === "lobby") {
      const boardProfiles = state.profiles.length > 0
        ? state.profiles.map(ensureChildStats).slice().sort((a, b) => b.stars - a.stars)
        : [child];

      bodyHtml = `
        <!-- 孩子段位与学霸星成长条 -->
        <section class="rank-banner">
          <div class="rank-left">
            <div class="rank-title-row">
              <span class="rank-pill">${rank.cur.title}</span>
              <span style="font-size:13.5px;color:rgba(255,255,255,0.85);">${escapeHtml(child.name)} · ${GRADE_NAMES[currentGrade()]}</span>
            </div>
            <div class="rank-progress-wrap">
              <div class="rank-progress-bar"><div class="rank-progress-fill" style="width:${rank.pct}%"></div></div>
              <div style="font-size:12.5px;color:rgba(255,255,255,0.82);">
                ${rank.next ? `距离「${rank.next.title}」还差 ${rank.next.min - child.stars} 颗学霸星` : "已登顶最高语文段位「锦绣状元」！"}
              </div>
            </div>
          </div>
          <div class="rank-stats">
            <div class="rank-stat-box"><strong>${child.stars}</strong><span>学霸星</span></div>
            <div class="rank-stat-box"><strong>${child.bestCombo}</strong><span>最高连击</span></div>
            <div class="rank-stat-box"><strong>${child.blitzBest}</strong><span>闪电最高分</span></div>
          </div>
        </section>

        <!-- 专项题型直通车 -->
        <div class="practice-type-strip" aria-label="按题型专项闯关">
          <span class="meta-line" style="font-weight:600;color:var(--ink-2);">按题型专项练：</span>
          <button type="button" class="practice-type-pill" data-start-type="all">综合闯关（4 题型）</button>
          <button type="button" class="practice-type-pill" data-start-type="match">连线配对</button>
          <button type="button" class="practice-type-pill" data-start-type="order">句子排序</button>
          <button type="button" class="practice-type-pill" data-start-type="fill">点选填空/默写</button>
          <button type="button" class="practice-type-pill" data-start-type="choice">高频单选</button>
        </div>

        <!-- 四大趣味闯关与听写模式 -->
        <div class="mode-grid">
          <article class="mode-card">
            <div class="tile-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            </div>
            <h3>经典闯关（3 颗红心）</h3>
            <p>每局 5 道年级精选好题（含单选、连线、排序、填空），答对连击加分赢 3 星！</p>
            <button type="button" class="btn-primary" data-start-mode="classic">开始经典闯关</button>
          </article>

          <article class="mode-card">
            <div class="tile-icon red">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
            </div>
            <h3>60 秒闪电挑战</h3>
            <p>倒计时 60 秒极速连答，答完自动切题，冲击个人历史最高分与闪电勋章！</p>
            <button type="button" class="btn-primary" data-start-mode="blitz">开启闪电冲榜</button>
          </article>

          <article class="mode-card">
            <div class="tile-icon gold">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </div>
            <h3>古诗名句对对碰</h3>
            <p>从 114 首课标必背古诗随机出上句选下句，轻松玩出扎实古诗词默写功底！</p>
            <button type="button" class="btn-primary" data-start-mode="poetry">挑战古诗接龙</button>
          </article>

          <article class="mode-card">
            <div class="tile-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
            </div>
            <h3>智能听写 & 看拼音写词</h3>
            <p>自动语音报听写 + 看拼音写词语在线自测，覆盖 1–6 年级 360+ 必考词与成语！</p>
            <button type="button" class="btn-primary" data-open-dictation="1">进入听写工坊</button>
          </article>
        </div>

        <!-- 成就勋章 + 家庭荣誉榜 -->
        <div class="hall-lower-grid">
          <section class="card-surface">
            <div class="card-head">
              <h2>成就勋章墙</h2>
              <span class="meta-line">已解锁 ${child.badges.length} / ${BADGE_DEFS.length}</span>
            </div>
            <div class="badge-grid">
              ${BADGE_DEFS.map((b) => {
                const ok = child.badges.includes(b.id);
                return `
                  <div class="badge-item ${ok ? "unlocked" : ""}">
                    <div class="badge-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"></path></svg>
                    </div>
                    <div>
                      <strong>${b.name}</strong>
                      <span>${ok ? "已解锁" : b.desc}</span>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
            ${(() => {
              const days = [];
              const weekLabels = ["日", "一", "二", "三", "四", "五", "六"];
              const datesSet = new Set(child.checkinDates || (child.lastCheckinDate ? [child.lastCheckinDate] : []));
              for (let offset = 6; offset >= 0; offset--) {
                const d = new Date();
                d.setDate(d.getDate() - offset);
                const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                days.push({
                  key,
                  label: offset === 0 ? "今" : weekLabels[d.getDay()],
                  checked: datesSet.has(key),
                  isToday: offset === 0
                });
              }
              return `
                <div class="streak-week-strip" aria-label="近 7 天打卡记录">
                  <span class="streak-week-label">近 7 天星轨</span>
                  <div class="streak-dots">
                    ${days.map((day) => `
                      <div class="streak-day ${day.checked ? "checked" : ""} ${day.isToday ? "today" : ""}" title="${day.key}${day.checked ? " 已打卡" : ""}">
                        <span class="streak-dot">${day.checked ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>` : ""}</span>
                        <span class="streak-day-name">${day.label}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>
              `;
            })()}
          </section>

          <section class="card-surface">
            <div class="card-head">
              <h2>家庭学习荣誉榜</h2>
              <button type="button" class="btn-quiet" style="padding:4px 10px;font-size:12px;" id="boardManageBtn">管理孩子</button>
            </div>
            <div class="board-list">
              ${boardProfiles.map((p, idx) => `
                <div class="board-row ${p.id === child.id ? "me" : ""}">
                  <span class="board-rank-num">${idx + 1}</span>
                  <span class="child-avatar" style="background:${p.color || "#1B438A"}">${escapeHtml(p.name.slice(0, 1))}</span>
                  <div style="flex:1;min-width:0;">
                    <strong style="font-size:14.5px;">${escapeHtml(p.name)}</strong>
                    <div class="meta-line">${getRankInfo(p.stars).cur.title} · 最高连击 ${p.bestCombo}</div>
                  </div>
                  <strong style="color:var(--pine);font-variant-numeric:tabular-nums;">${p.stars} 星</strong>
                </div>
              `).join("")}
            </div>
          </section>
        </div>
      `;
    } else if (tab === "quiz" && state.practiceScreen === "playing") {
      if (quizSession.finished) {
        const total = Math.max(1, quizSession.answeredCount);
        const rate = Math.round((quizSession.correctCount / total) * 100);
        const starCount = rate >= 85 ? 3 : rate >= 60 ? 2 : (quizSession.correctCount > 0 ? 1 : 0);
        bodyHtml = `
          <div class="exam-sheet" style="text-align:center;">
            <div class="exam-meta">
              <span>${escapeHtml(child.name)} · ${modeTitleMap[quizSession.mode] || "闯关"}结算</span>
              <span>正确率 ${rate}%</span>
            </div>
            <div class="result-stars">${STAR_SVG(starCount >= 1)}${STAR_SVG(starCount >= 2)}${STAR_SVG(starCount >= 3)}</div>
            <h2 style="font-size:26px;margin-bottom:6px;">答对 ${quizSession.correctCount} / ${quizSession.answeredCount} 题 · 获得 +${quizSession.earnedStars} 学霸星</h2>
            <p class="section-sub" style="margin:0 auto 22px;">
              本局最高连击 <strong>${quizSession.maxCombo}</strong> 次${quizSession.newRecord ? " · 刷新个人新纪录！" : ""}。
              ${quizSession.hearts <= 0 ? "红心用完啦，再接再厉！" : (rate >= 80 ? "表现太亮眼了，继续保持！" : "错题已收入专属错题本，复习一遍就能全记住。")}
            </p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="replayModeBtn">再来一局</button>
              <button type="button" class="btn-quiet" id="backLobbyBtn">返回闯关大厅</button>
              <button type="button" class="btn-quiet" id="goMistakesBtn">错题本 (${child.mistakes.length})</button>
            </div>
          </div>
        `;
      } else {
        const q = quizSession.list[quizSession.index % quizSession.list.length];
        const Engine = window.BeiyunQuizEngine;
        if (Engine && !quizSession.qState) {
          quizSession.qState = Engine.createQuestionState(q);
        }
        const qState = quizSession.qState;
        const answered = qState ? qState.submitted : (quizSession.selected !== null);
        const isCorrect = qState ? qState.isCorrect : (quizSession.selected === q.answer);
        const isBlitz = quizSession.mode === "blitz";
        const isClassic = quizSession.mode === "classic";
        const bodyMarkup = Engine
          ? Engine.renderQuestionBody(q, qState)
          : `<p class="exam-question">${formatRichText(q.question)}</p>`;

        bodyHtml = `
          <div class="exam-sheet">
            <div class="game-hud">
              <div class="hud-group">
                <span class="meta-line" style="font-weight:600;color:var(--ink-2);">${q.grade}年级 · ${q.category}</span>
                ${isClassic ? `<span class="hearts-row" title="剩余红心">${HEART_SVG(quizSession.hearts < 1)}${HEART_SVG(quizSession.hearts < 2)}${HEART_SVG(quizSession.hearts < 3)}</span>` : ""}
              </div>
              <div class="hud-group">
                ${quizSession.combo >= 2 ? `<span class="combo-pill">${quizSession.combo} 连击！</span>` : ""}
                ${isBlitz ? `<span class="timer-pill ${quizSession.timeLeft <= 10 ? "urgent" : ""}" id="blitzTimerPill">${quizSession.timeLeft}s</span>` : `<span class="meta-line">第 ${quizSession.index + 1} / ${quizSession.list.length} 题</span>`}
                <span class="meta-line" style="color:var(--pine);font-weight:700;">+${quizSession.earnedStars} 星</span>
              </div>
            </div>
            <div id="quizInteractiveBody">${bodyMarkup}</div>
            ${answered && !isBlitz ? `
              <div class="exam-explain">
                <strong style="color:${isCorrect ? "var(--pine)" : "var(--red-pen)"};">
                  ${isCorrect ? (quizSession.combo >= 3 ? `太棒了！${quizSession.combo} 连击加分：` : "回答正确：") : "答错了（已收入错题本）："}
                </strong>
                ${escapeHtml(q.explanation || "")}
              </div>
              <div style="margin-top:18px;text-align:right;">
                <button type="button" class="btn-primary" id="nextQuizBtn">
                  ${(quizSession.index + 1 < quizSession.list.length && quizSession.hearts > 0) ? "下一题" : "查看本局战绩"}
                </button>
              </div>
            ` : ""}
          </div>
        `;
      }
    } else if (tab === "dictation") {
      bodyHtml = `<div id="dictationMount"></div>`;
    } else if (tab === "paper") {
      bodyHtml = `<div id="p2PaperMount"></div>`;
    } else if (tab === "report") {
      bodyHtml = `<div id="p2ReportMount"></div>`;
    } else {
      const Engine = window.BeiyunQuizEngine;
      const mistakeList = DATA.quizzes.filter((q) => child.mistakes.includes(q.id));
      bodyHtml = mistakeList.length === 0
        ? `
          <div class="exam-sheet" style="text-align:center;">
            <h2>${escapeHtml(child.name)}的错题本已清零</h2>
            <p class="section-sub" style="margin:0 auto 20px;">目前没有待复习错题，回闯关大厅再赢几颗学霸星吧！</p>
            <button type="button" class="btn-primary" id="startNormalBtn">回到闯关大厅</button>
          </div>
        `
        : `
          <div class="controls-bar">
            <div class="meta-line">${escapeHtml(child.name)}共有 ${mistakeList.length} 道错题，重练答对后自动移出并奖励学霸星</div>
            <button type="button" class="btn-primary" id="retryMistakesBtn">重练全部错题</button>
          </div>
          <div class="cards-two-col">
            ${mistakeList.map((q) => `
              <article class="info-card">
                <div class="card-head" style="margin-bottom:8px;">
                  <span class="meta-line">${q.grade}年级 · ${q.category}</span>
                  <button type="button" class="btn-quiet" style="padding:4px 10px;font-size:12px;" data-remove-m="${q.id}">标记已掌握</button>
                </div>
                <p style="margin:0 0 8px;font-weight:600;font-size:15px;">${formatRichText(q.question)}</p>
                <p style="margin:0 0 6px;font-size:14px;color:var(--pine);font-weight:600;">正确答案：${escapeHtml(Engine ? Engine.formatCorrectAnswer(q) : ((q.options && q.options[q.answer]) || ""))}</p>
                <div class="meta-line">${escapeHtml(q.explanation || "")}</div>
              </article>
            `).join("")}
          </div>
        `;
    }

    const headerHtml = isPlaying
      ? UI.subpageBar({
          backId: "exitGameBtn",
          backLabel: "返回闯关大厅",
          rightHtml: `
            <button type="button" class="btn-quiet" id="toggleSoundBtn" style="padding:6px 12px;font-size:13px;">
              ${state.soundOn ? "音效：开" : "音效：关"}
            </button>
          `
        })
      : UI.pageHeader({
          title: `${escapeHtml(child.name)}的趣味闯关`,
          subtitle: "多种趣味挑战模式，边玩边涨段位、收勋章，错题自动沉淀复习。",
          showBack: false,
          rightHtml: `
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <button type="button" class="btn-quiet" id="toggleSoundBtn" style="padding:7px 12px;">
                ${state.soundOn ? "音效：开" : "音效：关"}
              </button>
              <div class="segmented-bar" role="tablist">
                <button type="button" class="seg-item ${tab === "quiz" ? "active" : ""}" data-ptab="quiz">闯关大厅</button>
                <button type="button" class="seg-item ${tab === "dictation" ? "active" : ""}" data-ptab="dictation">智能听写</button>
                <button type="button" class="seg-item ${tab === "paper" ? "active" : ""}" data-ptab="paper">组卷打印</button>
                <button type="button" class="seg-item ${tab === "report" ? "active" : ""}" data-ptab="report">学情诊断</button>
                <button type="button" class="seg-item ${tab === "mistakes" ? "active" : ""}" data-ptab="mistakes">错题本 (${child.mistakes.length})</button>
              </div>
            </div>
          `
        });

    root.innerHTML = `
      ${headerHtml}
      ${bodyHtml}
    `;

    const soundBtn = document.getElementById("toggleSoundBtn");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        state.soundOn = !state.soundOn;
        saveState();
        renderPractice();
        showToast(state.soundOn ? "已开启闯关轻音效" : "已静音");
      });
    }

    root.querySelectorAll("[data-ptab]").forEach((b) => {
      b.addEventListener("click", () => {
        stopBlitzTimers();
        if (window.BeiyunDictation) window.BeiyunDictation.stop();
        state.practiceTab = b.dataset.ptab;
        if (state.practiceTab === "quiz") state.practiceScreen = "lobby";
        renderPractice();
      });
    });

    root.querySelectorAll("[data-start-mode]").forEach((btn) => {
      btn.addEventListener("click", () => startQuizMode(btn.dataset.startMode));
    });

    root.querySelectorAll("[data-start-type]").forEach((btn) => {
      btn.addEventListener("click", () => startQuizMode("classic", btn.dataset.startType));
    });

    root.querySelectorAll("[data-open-dictation]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.practiceTab = "dictation";
        renderPractice();
      });
    });

    const dictMount = document.getElementById("dictationMount");
    if (dictMount && window.BeiyunDictation) {
      window.BeiyunDictation.render(dictMount, {
        grade: currentGrade(),
        showToast,
        onJumpCopybook: () => setView("foundations", "copybook"),
        onRewardStars: (stars, reason) => {
          child.stars += stars;
          saveState();
          updateHeader();
          playSound("win");
          showToast(`${reason}，奖励 +${stars} 学霸星！`);
        }
      });
    }

    const paperMount = document.getElementById("p2PaperMount");
    if (paperMount && window.BeiyunP2Tools) {
      window.BeiyunP2Tools.renderPaperGenerator(paperMount, { grade: currentGrade(), child });
    }

    const reportMount = document.getElementById("p2ReportMount");
    if (reportMount && window.BeiyunP2Tools) {
      window.BeiyunP2Tools.renderAnalytics(reportMount, {
        child,
        onRetryMistakes: () => startQuizMode("mistakes"),
        onGoDictation: () => { state.practiceTab = "dictation"; renderPractice(); },
        onGoPaper: () => { state.practiceTab = "paper"; renderPractice(); }
      });
    }

    const boardManage = document.getElementById("boardManageBtn");
    if (boardManage) {
      boardManage.addEventListener("click", () => {
        renderChildModal();
        document.getElementById("childModal").hidden = false;
      });
    }

    const exitBtn = document.getElementById("exitGameBtn");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        stopBlitzTimers();
        state.practiceScreen = "lobby";
        renderPractice();
      });
    }

    const interactiveBody = document.getElementById("quizInteractiveBody");
    if (interactiveBody && window.BeiyunQuizEngine && isPlaying && !quizSession.finished) {
      const q = quizSession.list[quizSession.index % quizSession.list.length];
      window.BeiyunQuizEngine.bindQuestionEvents(interactiveBody, q, quizSession.qState, {
        onMutate: () => renderPractice(),
        onSubmit: (isCorrect) => {
          quizSession.selected = isCorrect ? 1 : 0;
          quizSession.answeredCount += 1;

          if (isCorrect) {
            quizSession.correctCount += 1;
            quizSession.combo += 1;
            if (quizSession.combo > quizSession.maxCombo) quizSession.maxCombo = quizSession.combo;
            quizSession.earnedStars += 10 + (quizSession.combo >= 3 ? 5 : 0);
            playSound("correct");
            if (!q.isGenerated && child.mistakes.includes(q.id)) {
              child.mistakes = child.mistakes.filter((id) => id !== q.id);
            }
          } else {
            quizSession.combo = 0;
            if (quizSession.mode === "classic") quizSession.hearts = Math.max(0, quizSession.hearts - 1);
            playSound("wrong");
            if (!q.isGenerated && !child.mistakes.includes(q.id)) {
              child.mistakes.push(q.id);
            }
          }
          saveState();
          updateHeader();
          renderPractice();

          if (quizSession.mode === "blitz") {
            blitzAdvanceTimer = setTimeout(() => {
              if (quizSession.finished) return;
              quizSession.index += 1;
              quizSession.selected = null;
              const nextQ = quizSession.list[quizSession.index % quizSession.list.length];
              quizSession.qState = window.BeiyunQuizEngine.createQuestionState(nextQ);
              renderPractice();
            }, 550);
          }
        }
      });
    }

    const nextBtn = document.getElementById("nextQuizBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (quizSession.hearts <= 0 || quizSession.index + 1 >= quizSession.list.length) {
          finishQuizSession();
        } else {
          quizSession.index += 1;
          quizSession.selected = null;
          const nextQ = quizSession.list[quizSession.index % quizSession.list.length];
          quizSession.qState = window.BeiyunQuizEngine ? window.BeiyunQuizEngine.createQuestionState(nextQ) : null;
          renderPractice();
        }
      });
    }

    const replayBtn = document.getElementById("replayModeBtn");
    if (replayBtn) replayBtn.addEventListener("click", () => startQuizMode(quizSession.mode, quizSession.typeFilter));

    const backLobby = document.getElementById("backLobbyBtn");
    if (backLobby) backLobby.addEventListener("click", () => { state.practiceScreen = "lobby"; renderPractice(); });

    const goM = document.getElementById("goMistakesBtn");
    if (goM) goM.addEventListener("click", () => { state.practiceTab = "mistakes"; renderPractice(); });

    const startNorm = document.getElementById("startNormalBtn");
    if (startNorm) startNorm.addEventListener("click", () => { state.practiceTab = "quiz"; state.practiceScreen = "lobby"; renderPractice(); });

    const retryM = document.getElementById("retryMistakesBtn");
    if (retryM) retryM.addEventListener("click", () => startQuizMode("mistakes"));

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
    const searchWrap = document.getElementById("searchWrap");
    const mobileTrigger = document.getElementById("mobileSearchBtn");
    const mobileClose = document.getElementById("mobileSearchCloseBtn");

    function closeMobileSearch() {
      if (searchWrap) searchWrap.classList.remove("mobile-open");
      if (mobileTrigger) mobileTrigger.setAttribute("aria-expanded", "false");
      dropdown.hidden = true;
    }

    if (mobileTrigger && searchWrap) {
      mobileTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !searchWrap.classList.contains("mobile-open");
        searchWrap.classList.toggle("mobile-open", willOpen);
        mobileTrigger.setAttribute("aria-expanded", String(willOpen));
        if (willOpen) {
          setTimeout(() => input.focus(), 60);
        } else {
          dropdown.hidden = true;
        }
      });
    }

    if (mobileClose) {
      mobileClose.addEventListener("click", () => {
        input.value = "";
        closeMobileSearch();
      });
    }

    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileSearch();
        input.blur();
      }
    });

    function rankMatch(primary, secondary, k) {
      const p = primary.toLowerCase();
      if (p === k) return 100;
      if (p.startsWith(k)) return 80;
      if (p.includes(k)) return 60;
      if (secondary && secondary.toLowerCase().includes(k)) return 25;
      return 0;
    }

    function buildResults(keyword) {
      const k = keyword.trim().toLowerCase();
      if (!k) return [];
      const results = [];

      DATA.poems.forEach((p) => {
        const body = p.lines.map((l) => l.text).join("");
        const score = rankMatch(p.title, `${p.author} ${body} ${p.theme}`, k);
        if (score > 0) {
          results.push({ score: score + 6, title: `古诗：《${p.title}》(${p.author})`, meta: `${p.grade}年级 · ${p.lines[0].text}`, action: () => setView("foundations", "poems") });
        }
      });

      DATA.foundations.idioms.forEach((i) => {
        const score = rankMatch(i.word, `${i.meaning} ${i.type}`, k);
        if (score > 0) {
          results.push({ score: score + 4, title: `成语：${i.word}`, meta: i.meaning, action: () => setView("foundations", "words") });
        }
      });

      DATA.foundations.polyphones.forEach((p) => {
        const readingText = p.readings.map((r) => `${r.pinyin} ${r.words}`).join(" ");
        const score = rankMatch(p.char, readingText, k);
        if (score > 0) {
          results.push({ score, title: `多音字：${p.char}`, meta: p.tip, action: () => setView("foundations", "words") });
        }
      });

      (DATA.classicalTexts || []).forEach((c) => {
        const score = rankMatch(c.title, `${c.source} ${c.text} ${c.moral}`, k);
        if (score > 0) {
          results.push({ score: score + 5, title: `小古文：《${c.title}》`, meta: c.source, action: () => setView("foundations", "classical") });
        }
      });

      DATA.readingFormulas.forEach((f) => {
        const score = rankMatch(f.title, `${f.formula} ${f.signal}`, k);
        if (score > 0) {
          results.push({ score: score + 3, title: `阅读公式：${f.title}`, meta: f.formula, action: () => setView("reading", "formulas") });
        }
      });

      DATA.modelEssays.forEach((e) => {
        const score = rankMatch(e.title, `${e.genre} ${e.summary}`, k);
        if (score > 0) {
          results.push({ score: score + 2, title: `范文：《${e.title}》`, meta: `${e.grade}年级 · ${e.genre}`, action: () => setView("writing", "essays") });
        }
      });

      if ("字帖田字格描红拼音写字表".includes(k) || k.includes("字帖") || k.includes("写字")) {
        results.push({ score: 75, title: "北云同步习字帖", meta: "统编一年级上册拼音与写字表 A4 描红打印", action: () => setView("copybook") });
      }

      return results.sort((a, b) => b.score - a.score).slice(0, 8);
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
          input.value = "";
          closeMobileSearch();
          if (item) item.action();
        });
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap") && !e.target.closest("#mobileSearchBtn")) {
        closeMobileSearch();
      }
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

    const exportBtn = document.getElementById("exportBackupBtn");
    const importBtn = document.getElementById("importBackupBtn");
    const importInput = document.getElementById("importBackupInput");
    if (exportBtn && window.BeiyunP2Tools) {
      exportBtn.addEventListener("click", () => {
        window.BeiyunP2Tools.exportBackup(state);
        showToast("已导出多孩学习档案 JSON 备份");
      });
    }
    if (importBtn && importInput && window.BeiyunP2Tools) {
      importBtn.addEventListener("click", () => importInput.click());
      importInput.addEventListener("change", () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        window.BeiyunP2Tools.importBackup(
          file,
          (data) => {
            state.profiles = data.profiles;
            state.activeChildId = data.activeChildId || (data.profiles[0] ? data.profiles[0].id : "");
            if (data.theme) applyTheme(data.theme, false);
            saveState();
            updateHeader();
            renderChildModal();
            renderCurrentView();
            showToast(`已成功恢复 ${data.profiles.length} 个孩子档案！`);
            importInput.value = "";
          },
          (msg) => {
            showToast(msg);
            importInput.value = "";
          }
        );
      });
    }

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
      const termSel = document.getElementById("newChildTerm");
      const colorSel = document.getElementById("newChildColor");
      const name = nameInp.value.trim();
      if (!name) return;
      const gVal = Number(gradeSel.value);
      const tVal = gVal === 0 ? 0 : (termSel ? Number(termSel.value) : Core.getDefaultTerm());

      const newProfile = {
        id: `child_${Date.now()}`,
        name,
        grade: gVal,
        term: tVal,
        activeUnit: 0,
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

  function applyTheme(themeId, silent) {
    const mode = Core.applyThemeToDoc(themeId);
    try { localStorage.setItem(THEME_KEY, mode.id); } catch (_) {}
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.innerHTML = mode.icon;
      btn.setAttribute("aria-label", `当前主题：${mode.label}，点击切换护眼主题`);
      btn.setAttribute("title", `当前：${mode.label}（点击切换护眼模式）`);
      btn.dataset.theme = mode.id;
    }
    const cbFrame = document.getElementById("copybookFrame");
    if (cbFrame && cbFrame.contentWindow) {
      try { cbFrame.contentWindow.postMessage({ type: "beiyun-theme", theme: mode.id }, "*"); } catch (_) {}
    }
    if (!silent) showToast(`已切换至「${mode.label}」模式`);
  }

  function setupThemeToggle() {
    let saved = "light";
    try { saved = localStorage.getItem(THEME_KEY) || "light"; } catch (_) {}
    applyTheme(saved, true);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = btn.dataset.theme || "light";
        const idx = THEME_MODES.findIndex((m) => m.id === cur);
        const next = THEME_MODES[(idx + 1) % THEME_MODES.length];
        applyTheme(next.id, false);
      });
    }
  }

  function init() {
    setupThemeToggle();
    const exitFocusBtn = document.getElementById("exitFocusModeBtn");
    if (exitFocusBtn) exitFocusBtn.addEventListener("click", () => setFocusMode(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("focus-mode")) {
        setFocusMode(false);
      }
    });
    const allCBtn = document.getElementById("toggleAllClassicalBtn");
    if (allCBtn) allCBtn.addEventListener("click", () => { state.showAllGradesContent = !state.showAllGradesContent; renderFoundations(); });

    const rhythmBtn = document.getElementById("toggleRhythmBtn");
    if (rhythmBtn) rhythmBtn.addEventListener("click", () => { state.showClassicalRhythm = !state.showClassicalRhythm; renderFoundations(); });

    const cbFrame = document.getElementById("copybookFrame");
    if (cbFrame) {
      cbFrame.addEventListener("load", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        try { cbFrame.contentWindow.postMessage({ type: "beiyun-theme", theme: cur }, "*"); } catch (_) {}
      });
    }
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => setView(btn.dataset.view));
    });

    document.getElementById("brandHomeLink").addEventListener("click", (e) => {
      e.preventDefault();
      setView("home");
    });

    const copyBackBtn = document.getElementById("copybookBackBtn");
    if (copyBackBtn) copyBackBtn.addEventListener("click", goBackView);

    document.getElementById("contentArea").addEventListener("click", (e) => {
      if (e.target.closest("[data-go-back]")) goBackView();
      const unitBtn = e.target.closest("[data-select-unit]");
      if (unitBtn) {
        const uVal = Number(unitBtn.dataset.selectUnit || 0);
        const child = activeChild();
        child.activeUnit = uVal;
        state.showAllGradesContent = false;
        saveState();
        renderCurrentView();
        const cbFrame = document.getElementById("copybookFrame");
        if (cbFrame && cbFrame.contentWindow) {
          try {
            cbFrame.contentWindow.postMessage({
              type: "beiyun-context",
              grade: currentGrade(),
              term: currentTerm(),
              unit: uVal
            }, "*");
          } catch (_) {}
        }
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
