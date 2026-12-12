/**
 * 北云学堂 · 跨模块共享核心工具库（主站与同步习字帖共用）
 * 零构建依赖，兼容 file:// 本地双击与静态 HTTP 服务。
 */
(function (global) {
  "use strict";

  const THEME_KEY = "beiyun_theme_v1";

  const GRADE_NAMES = {
    0: "全年级",
    1: "一年级",
    2: "二年级",
    3: "三年级",
    4: "四年级",
    5: "五年级",
    6: "六年级"
  };

  const TERM_NAMES = {
    0: "全年",
    1: "上",
    2: "下"
  };

  function getDefaultTerm() {
    const m = new Date().getMonth() + 1;
    return (m >= 9 || m <= 1) ? 1 : 2;
  }

  function formatGradeTerm(grade, term) {
    const g = Number(grade) || 0;
    if (g === 0) return "全年级";
    const t = Number(term);
    const tLabel = (t === 1 || t === 2) ? TERM_NAMES[t] : "";
    return `${GRADE_NAMES[g] || ""}${tLabel}`;
  }

  function matchCurriculum(item, { grade = 0, term = 0, unit = 0 } = {}) {
    if (!item) return false;
    const g = Number(grade) || 0;
    const t = Number(term) || 0;
    const u = Number(unit) || 0;

    if (g !== 0) {
      if (Array.isArray(item.grades)) {
        if (!item.grades.includes(g)) return false;
      } else if (item.grade != null && Number(item.grade) !== g) {
        return false;
      }
    }

    if (g !== 0 && (t === 1 || t === 2)) {
      const itemTerm = Number(item.term || 0);
      if (itemTerm !== 0 && itemTerm !== t) return false;
    }

    if (u >= 1 && u <= 8) {
      const itemUnit = Number(item.unit || 0);
      if (itemUnit !== 0 && itemUnit !== u) return false;
    }

    return true;
  }

  const THEME_MODES = [
    {
      id: "light",
      label: "蔚蓝晴空",
      metaColor: "#1B438A",
      icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`
    },
    {
      id: "warm",
      label: "暖纸护眼",
      metaColor: "#E8DFCE",
      icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 4h7a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"></path><path d="M22 4h-7a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h8z"></path></svg>`
    },
    {
      id: "dark",
      label: "静夜护眼",
      metaColor: "#0F172A",
      icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`
    }
  ];

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return escapeHtml(str).replace(/\*\*(.+?)\*\*/g, '<strong class="q-em">$1</strong>');
  }

  function applyThemeToDoc(themeId) {
    const mode = THEME_MODES.find((m) => m.id === themeId) || THEME_MODES[0];
    if (mode.id === "light") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", mode.id);
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", mode.metaColor);
    return mode;
  }

  function bindSwipe(el, onPrev, onNext, threshold) {
    if (!el) return;
    const minDx = threshold || 68;
    let sx = 0, sy = 0;
    el.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) >= minDx && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx > 0 && onPrev) onPrev();
        else if (dx < 0 && onNext) onNext();
      }
    }, { passive: true });
  }

  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (_) {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (_) {}
    }
  };

  global.BeiyunCore = {
    THEME_KEY,
    GRADE_NAMES,
    TERM_NAMES,
    THEME_MODES,
    getDefaultTerm,
    formatGradeTerm,
    matchCurriculum,
    escapeHtml,
    formatRichText,
    applyThemeToDoc,
    bindSwipe,
    storage
  };
})(window);
