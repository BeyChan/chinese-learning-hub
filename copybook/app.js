(function () {
  'use strict';

  const CURRICULUM = window.GRADE1_CURRICULUM || [];
  const STORAGE_KEY = 'qinghe_grade1_copybook_2024_v3';

  // 建立全册汉字字典，方便自定义输入时自动补全拼音/部首/笔顺/组词
  const CHAR_DICT = new Map();
  const ALL_KEYS = [];
  const ALL_HANZI_KEYS = [];
  const ALL_PINYIN_KEYS = [];

  CURRICULUM.forEach((unit) => {
    unit.lessons.forEach((lesson) => {
      lesson.chars.forEach((item) => {
        const key = `${lesson.id}::${item.char}`;
        ALL_KEYS.push(key);
        if (item.itemType === 'pinyin') {
          ALL_PINYIN_KEYS.push(key);
        } else {
          ALL_HANZI_KEYS.push(key);
          if (!CHAR_DICT.has(item.char)) {
            CHAR_DICT.set(item.char, item);
          }
        }
      });
    });
  });

  // 默认选中第一单元（16个识字）+ 第二单元前2课拼音（6个单韵母），让用户一眼看到汉字+拼音完整效果
  function getDefaultKeys() {
    const keys = [];
    const u1 = CURRICULUM[0];
    if (u1) {
      u1.lessons.forEach((l) => l.chars.forEach((c) => keys.push(`${l.id}::${c.char}`)));
    }
    const u2 = CURRICULUM[1];
    if (u2) {
      u2.lessons.slice(0, 2).forEach((l) => l.chars.forEach((c) => keys.push(`${l.id}::${c.char}`)));
    }
    return keys;
  }

  const DEFAULT_SETTINGS = {
    sheetTitle: '一年级语文上册同步字帖',
    gridType: 'tian',       // tian | mi | hui
    gridColor: '#C84B31',   // #C84B31 | #2E7D5B | #6B7280
    fontStyle: 'solid',     // solid | hollow
    cols: 10,               // 8 | 10 | 12
    traceCount: 4,          // 描红格数（不含首格范字）
    traceOpacity: 30,       // 15 ~ 55
    showPinyin: true,
    showMeta: true,
    showOrder: true,
    showWords: true,
    showLessonHeader: true,
    showStudentBar: true,
    customMode: 'append',   // append | only
    customText: '',
    customDedupe: true,
    zoom: 85
  };

  const WORD_GROUPS = window.COPYBOOK_WORDS || [];
  const WordsRenderer = window.CopybookWordsRenderer;
  const PoetryRenderer = window.CopybookPoetryRenderer;
  const ALL_POETRY_ITEMS = PoetryRenderer ? PoetryRenderer.buildCatalog() : [];

  let state = loadState();
  let collapsedUnits = new Set();
  let activeGrade = 0;
  let activeTerm = 0;
  let activeUnit = 0;
  let sheetMode = 'char'; // 'char' | 'words' | 'poetry'
  let wordStyle = 'blank'; // 'blank' | 'trace'
  let wordShowAnswers = true;
  let selectedWordGroups = new Set(WORD_GROUPS[0] ? [WORD_GROUPS[0].id] : []);
  let customWordsText = '';
  let poetryStyle = 'trace'; // 'trace' | 'cloze' | 'blank'
  let poetryKind = 'all'; // 'all' | 'poem' | 'classical'
  let selectedPoetryId = ALL_POETRY_ITEMS[0] ? ALL_POETRY_ITEMS[0].id : '';

  const GRADE_META = {
    0: { title: '小学 1–6 年级同步习字帖', wordTitle: '小学语文看拼音写词语卷', badge: '统编新版 · 1–6年级' },
    1: { title: '一年级语文同步习字帖', wordTitle: '一年级看拼音写词语卷', badge: '统编新版 · 一年级' },
    2: { title: '二年级语文同步习字帖', wordTitle: '二年级看拼音写词语卷', badge: '统编新版 · 二年级' },
    3: { title: '三年级语文同步习字帖', wordTitle: '三年级看拼音写词语卷', badge: '统编新版 · 三年级' },
    4: { title: '四年级语文同步习字帖', wordTitle: '四年级看拼音写词语卷', badge: '统编新版 · 四年级' },
    5: { title: '五年级语文同步习字帖', wordTitle: '五年级看拼音写词语卷', badge: '统编新版 · 五年级' },
    6: { title: '六年级语文同步习字帖', wordTitle: '六年级看拼音写词语卷', badge: '统编新版 · 六年级' }
  };

  function getUnitGrade(unit) {
    if (!unit) return 1;
    if (unit.grade != null) return Number(unit.grade);
    const m = /^g([1-6])/.exec(unit.id || '');
    return m ? Number(m[1]) : 1;
  }

  function getUnitTerm(unit) {
    if (!unit) return 0;
    if (unit.term != null) return Number(unit.term);
    if (unit.id === 'g1b') return 2;
    if (/^u[1-8]$/.test(unit.id || '')) return 1;
    return 0;
  }

  function getUnitNumber(unit) {
    if (!unit) return 0;
    if (unit.unit != null) return Number(unit.unit);
    const m = /^u([1-8])$/.exec(unit.id || '');
    return m ? Number(m[1]) : 0;
  }

  function getVisibleCharUnits() {
    return CURRICULUM.filter((u) => {
      if (activeGrade > 0 && getUnitGrade(u) !== activeGrade) return false;
      if (activeGrade > 0 && (activeTerm === 1 || activeTerm === 2)) {
        const ut = getUnitTerm(u);
        if (ut !== 0 && ut !== activeTerm) return false;
      }
      if (activeUnit >= 1 && activeUnit <= 8) {
        const un = getUnitNumber(u);
        if (un !== 0 && un !== activeUnit) return false;
      }
      return true;
    });
  }

  function applyGradePreset(gradeNum, shouldRender, termNum, unitNum) {
    const g = Number(gradeNum) || 0;
    activeGrade = g;
    if (termNum !== undefined) activeTerm = Number(termNum) || 0;
    if (unitNum !== undefined) activeUnit = Number(unitNum) || 0;

    // 严格同步单字描红：只展示当前年级/学期/单元；整册视图默认先选中第 1 单元（约 12–16 字 / 2 页 A4），其余 2–8 单元随时可一键勾选
    const visibleCharUnits = getVisibleCharUnits();
    if (g >= 1 && g <= 6 && visibleCharUnits.length) {
      const nextKeys = new Set();
      if (g === 1 && activeTerm !== 2 && activeUnit === 0) {
        getDefaultKeys().forEach((k) => nextKeys.add(k));
      } else {
        const initialUnits = activeUnit === 0 ? visibleCharUnits.slice(0, 1) : visibleCharUnits;
        initialUnits.forEach((u) => u.lessons.forEach((l) => l.chars.forEach((c) => nextKeys.add(`${l.id}::${c.char}`))));
      }
      state.selectedKeys = nextKeys;
      const gtLabel = window.BeiyunCore ? window.BeiyunCore.formatGradeTerm(g, activeTerm) : GRADE_META[g].title;
      state.sheetTitle = `${gtLabel}同步习字帖`;
      collapsedUnits = new Set(activeUnit === 0 ? visibleCharUnits.slice(1).map((u) => u.id) : []);
    }

    // 严格同步高段词语默写：只勾选当前年级 + 当前学期 + 当前单元（整册默认先勾选第一单元，避免一次渲染十几页）
    const matchedGroups = WordsRenderer
      ? WordsRenderer.filterGroups(WORD_GROUPS, activeGrade, activeTerm, activeUnit)
      : WORD_GROUPS.filter((wg) => wg.grade === (g >= 1 ? g : 2));
    const initWordGroups = (activeUnit === 0 && matchedGroups.length > 1) ? matchedGroups.slice(0, 1) : matchedGroups;
    selectedWordGroups = new Set(initWordGroups.map((wg) => wg.id));

    // 严格同步古诗文临摹：只选当前年级 + 学期 + 单元下的首篇
    const matchedPoetries = PoetryRenderer
      ? PoetryRenderer.filterCatalog(ALL_POETRY_ITEMS, { poetryKind, query: '', activeGrade, activeTerm, activeUnit })
      : ALL_POETRY_ITEMS;
    if (matchedPoetries.length) selectedPoetryId = matchedPoetries[0].id;

    // 3–6 年级默认推荐「看拼音写词语」卷；1–2 年级默认「单字描红」
    sheetMode = (g >= 3 && g <= 6) ? 'words' : 'char';

    if (shouldRender) {
      syncControlsFromState();
      syncModeUI();
      renderCurriculumTree(els.lessonSearch ? els.lessonSearch.value : '');
      renderWordTree();
      renderPoetryList();
      renderActiveSheet();
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_SETTINGS,
          ...parsed.settings,
          selectedKeys: new Set(
            Array.isArray(parsed.selectedKeys) ? parsed.selectedKeys : getDefaultKeys()
          )
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return {
      ...DEFAULT_SETTINGS,
      selectedKeys: new Set(getDefaultKeys())
    };
  }

  function saveState() {
    try {
      const { selectedKeys, ...settings } = state;
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          settings,
          selectedKeys: Array.from(selectedKeys)
        })
      );
    } catch (_) {
      // ignore storage errors
    }
  }

  // ==================== DOM 引用 ====================
  const els = {
    statSummary: document.getElementById('statSummary'),
    zoomOutBtn: document.getElementById('zoomOutBtn'),
    zoomInBtn: document.getElementById('zoomInBtn'),
    zoomValue: document.getElementById('zoomValue'),
    printBtn: document.getElementById('printBtn'),
    exportPrintBtn: document.getElementById('exportPrintBtn'),
    printHelpBtn: document.getElementById('printHelpBtn'),
    printHelpPanel: document.getElementById('printHelpPanel'),
    printHelpText: document.getElementById('printHelpText'),
    printNotice: document.getElementById('printNotice'),
    previewCanvas: document.getElementById('previewCanvas'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    tabPanels: document.querySelectorAll('.tab-panel'),
    lessonSearch: document.getElementById('lessonSearch'),
    selectAllHanziBtn: document.getElementById('selectAllHanziBtn'),
    selectAllPinyinBtn: document.getElementById('selectAllPinyinBtn'),
    selectAllBtn: document.getElementById('selectAllBtn'),
    clearAllBtn: document.getElementById('clearAllBtn'),
    curriculumTree: document.getElementById('curriculumTree'),
    customModeGroup: document.getElementById('customModeGroup'),
    customInput: document.getElementById('customInput'),
    customDedupe: document.getElementById('customDedupe'),
    clearCustomBtn: document.getElementById('clearCustomBtn'),
    sheetTitle: document.getElementById('sheetTitle'),
    gridTypeGroup: document.getElementById('gridTypeGroup'),
    gridColorGroup: document.getElementById('gridColorGroup'),
    fontStyleGroup: document.getElementById('fontStyleGroup'),
    colsGroup: document.getElementById('colsGroup'),
    traceCount: document.getElementById('traceCount'),
    traceCountVal: document.getElementById('traceCountVal'),
    traceOpacity: document.getElementById('traceOpacity'),
    traceOpacityVal: document.getElementById('traceOpacityVal'),
    showPinyin: document.getElementById('showPinyin'),
    showMeta: document.getElementById('showMeta'),
    showOrder: document.getElementById('showOrder'),
    showWords: document.getElementById('showWords'),
    showLessonHeader: document.getElementById('showLessonHeader'),
    showStudentBar: document.getElementById('showStudentBar'),
    resetSettingsBtn: document.getElementById('resetSettingsBtn'),
    previewScaleWrap: document.getElementById('previewScaleWrap'),
    pagesContainer: document.getElementById('pagesContainer')
  };

  let currentSheetMeta = {
    title: '同步习字帖',
    pageCount: 0,
    renderCanvas: null
  };

  function setPrintNotice(message) {
    if (!els.printNotice) return;
    const msg = String(message || '');
    els.printNotice.textContent = msg;
    els.printNotice.hidden = !msg;
  }

  function syncPrintButtons() {
    const disabled = currentSheetMeta.pageCount <= 0;
    if (els.printBtn) els.printBtn.disabled = disabled;
    if (els.exportPrintBtn) els.exportPrintBtn.disabled = disabled;
  }

  function getPrintOptions() {
    return {
      title: currentSheetMeta.title || state.sheetTitle || '北云同步习字帖',
      pageCount: currentSheetMeta.pageCount,
      getPortalHtml: () => els.pagesContainer.innerHTML,
      getPortalVars: () => ({
        '--grid-color': state.gridColor,
        '--trace-opacity': (state.traceOpacity / 100).toFixed(2)
      }),
      renderCanvas: currentSheetMeta.renderCanvas,
      buildStandaloneHtml: () => {
        if (!window.BeiyunPrint) return '';
        let cssText = '';
        try {
          cssText = Array.from(document.styleSheets)
            .map((sheet) => Array.from(sheet.cssRules || []).map((r) => r.cssText).join('\n'))
            .join('\n');
        } catch (_) {}
        return window.BeiyunPrint.buildStandaloneHtml({
          title: currentSheetMeta.title || '北云同步习字帖',
          pagesHtml: els.pagesContainer.innerHTML,
          cssText,
          rootVars: {
            '--grid-color': state.gridColor,
            '--trace-opacity': (state.traceOpacity / 100).toFixed(2)
          }
        });
      },
      onNotice: setPrintNotice
    };
  }

  // ==================== 侧边栏同步选字树 ====================
  function renderCurriculumTree(filterText = '') {
    const q = filterText.trim().toLowerCase();
    const frag = document.createDocumentFragment();

    const orderedUnits = getVisibleCharUnits();

    orderedUnits.forEach((unit) => {
      const matchedLessons = unit.lessons.filter((lesson) => {
        if (!q) return true;
        if (
          unit.unitName.toLowerCase().includes(q) ||
          lesson.title.toLowerCase().includes(q)
        ) {
          return true;
        }
        return lesson.chars.some(
          (c) =>
            c.char.toLowerCase().includes(q) ||
            (c.pinyin && c.pinyin.toLowerCase().includes(q)) ||
            (c.category && c.category.toLowerCase().includes(q))
        );
      });

      if (matchedLessons.length === 0) return;

      const unitKeys = [];
      unit.lessons.forEach((l) =>
        l.chars.forEach((c) => unitKeys.push(`${l.id}::${c.char}`))
      );
      const selectedUnitCount = unitKeys.filter((k) => state.selectedKeys.has(k)).length;
      const allUnitSelected = selectedUnitCount === unitKeys.length && unitKeys.length > 0;
      const someUnitSelected = selectedUnitCount > 0 && !allUnitSelected;

      const unitEl = document.createElement('div');
      unitEl.className = 'unit-block' + (collapsedUnits.has(unit.id) && !q ? ' collapsed' : '');

      const header = document.createElement('div');
      header.className = 'unit-header';

      const headerLeft = document.createElement('div');
      headerLeft.className = 'unit-header-left';

      const unitCheckbox = document.createElement('input');
      unitCheckbox.type = 'checkbox';
      unitCheckbox.checked = allUnitSelected;
      unitCheckbox.indeterminate = someUnitSelected;
      unitCheckbox.addEventListener('click', (e) => {
        e.stopPropagation();
        if (unitCheckbox.checked) {
          unitKeys.forEach((k) => state.selectedKeys.add(k));
        } else {
          unitKeys.forEach((k) => state.selectedKeys.delete(k));
        }
        saveState();
        renderCurriculumTree(els.lessonSearch.value);
        renderPages();
      });

      const titleSpan = document.createElement('span');
      titleSpan.textContent = unit.unitName;

      headerLeft.appendChild(unitCheckbox);
      headerLeft.appendChild(titleSpan);

      const unitUnitLabel = unit.kind === 'pinyin' ? '音' : unit.kind === 'mixed' ? '项' : '字';
      const countSpan = document.createElement('span');
      countSpan.className = 'unit-count';
      countSpan.textContent = `${selectedUnitCount}/${unitKeys.length} ${unitUnitLabel}`;

      header.appendChild(headerLeft);
      header.appendChild(countSpan);
      header.addEventListener('click', () => {
        if (collapsedUnits.has(unit.id)) {
          collapsedUnits.delete(unit.id);
        } else {
          collapsedUnits.add(unit.id);
        }
        unitEl.classList.toggle('collapsed');
      });

      const body = document.createElement('div');
      body.className = 'unit-body';

      matchedLessons.forEach((lesson) => {
        const lessonKeys = lesson.chars.map((c) => `${lesson.id}::${c.char}`);
        const lessonSelCount = lessonKeys.filter((k) => state.selectedKeys.has(k)).length;

        const lessonRow = document.createElement('div');
        lessonRow.className = 'lesson-row';

        const lessonHeader = document.createElement('div');
        lessonHeader.className = 'lesson-header';

        const lessonLabel = document.createElement('label');
        lessonLabel.className = 'lesson-label';

        const lessonCb = document.createElement('input');
        lessonCb.type = 'checkbox';
        lessonCb.checked = lessonSelCount === lessonKeys.length;
        lessonCb.indeterminate = lessonSelCount > 0 && lessonSelCount < lessonKeys.length;
        lessonCb.addEventListener('change', () => {
          if (lessonCb.checked) {
            lessonKeys.forEach((k) => state.selectedKeys.add(k));
          } else {
            lessonKeys.forEach((k) => state.selectedKeys.delete(k));
          }
          saveState();
          renderCurriculumTree(els.lessonSearch.value);
          renderPages();
        });

        const lessonText = document.createElement('span');
        lessonText.textContent = lesson.title;

        lessonLabel.appendChild(lessonCb);
        lessonLabel.appendChild(lessonText);
        lessonHeader.appendChild(lessonLabel);

        const pills = document.createElement('div');
        pills.className = 'char-pills';

        lesson.chars.forEach((item) => {
          const key = `${lesson.id}::${item.char}`;
          const isPinyin = item.itemType === 'pinyin';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'char-pill' +
            (isPinyin ? ' is-pinyin' : '') +
            (state.selectedKeys.has(key) ? ' selected' : '');
          btn.textContent = item.char;
          btn.title = isPinyin
            ? `${item.char}（${item.category} · ${item.zone}）`
            : `${item.char}（${item.pinyin}）· ${item.strokes}画`;
          btn.addEventListener('click', () => {
            if (state.selectedKeys.has(key)) {
              state.selectedKeys.delete(key);
            } else {
              state.selectedKeys.add(key);
            }
            saveState();
            renderCurriculumTree(els.lessonSearch.value);
            renderPages();
          });
          pills.appendChild(btn);
        });

        lessonRow.appendChild(lessonHeader);
        lessonRow.appendChild(pills);
        body.appendChild(lessonRow);
      });

      unitEl.appendChild(header);
      unitEl.appendChild(body);
      frag.appendChild(unitEl);
    });

    els.curriculumTree.innerHTML = '';
    els.curriculumTree.appendChild(frag);
  }

  // ==================== 组装待打印条目 ====================
  function buildItemList() {
    const items = [];

    // 1. 课本同步生字与汉语拼音
    if (state.customMode !== 'only') {
      CURRICULUM.forEach((unit) => {
        unit.lessons.forEach((lesson) => {
          const picked = lesson.chars.filter((c) =>
            state.selectedKeys.has(`${lesson.id}::${c.char}`)
          );
          if (picked.length > 0) {
            if (state.showLessonHeader) {
              items.push({
                type: 'header',
                title: `${unit.unitName.split('·')[0].trim()} · ${lesson.title.replace(/^本单元/, '')}`
              });
            }
            picked.forEach((c) => {
              items.push({
                type: c.itemType === 'pinyin' ? 'pinyin' : 'char',
                data: c
              });
            });
          }
        });
      });
    }

    // 2. 自定义汉字
    const rawCustom = (state.customText || '').trim();
    if (rawCustom) {
      const hanMatches = rawCustom.match(/[\u4e00-\u9fff]/g) || [];
      const customChars = state.customDedupe
        ? Array.from(new Set(hanMatches))
        : hanMatches;

      if (customChars.length > 0) {
        if (state.showLessonHeader) {
          items.push({
            type: 'header',
            title: '自定义练习字词'
          });
        }
        customChars.forEach((ch) => {
          const dictEntry = CHAR_DICT.get(ch);
          items.push({
            type: 'char',
            data: dictEntry || {
              char: ch,
              pinyin: '',
              radical: '',
              strokes: 0,
              structure: '',
              order: '',
              words: []
            }
          });
        });
      }
    }

    return items;
  }

  // ==================== A4 精准分页引擎 ====================
  function paginateItems(items) {
    // A4总高297mm，上下padding合计20mm，页眉11.5mm，页脚6.5mm -> 安全可用高度256.5mm
    const MAX_BODY_MM = 256.5;
    const ROW_GAP_MM = 2.6;
    const CONTENT_WIDTH_MM = 186;
    const cellSizeMm = CONTENT_WIDTH_MM / state.cols;

    const hasInfoBar = state.showMeta || state.showOrder || state.showWords;
    const charRowHeightMm =
      cellSizeMm +
      (state.showPinyin ? 6.2 : 0) +
      (hasInfoBar ? 5.2 : 0);
    const pinyinRowHeightMm = 15.0 + (hasInfoBar ? 5.2 : 0);
    const headerHeightMm = 6.0;

    function getItemHeight(item) {
      if (item.type === 'header') return headerHeightMm;
      if (item.type === 'pinyin') return pinyinRowHeightMm;
      return charRowHeightMm;
    }

    const pages = [];
    let currentPage = [];
    let usedMm = 0;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const itemHeight = getItemHeight(item);
      const gap = currentPage.length > 0 ? ROW_GAP_MM : 0;

      // 防止孤立课文标题：若当前为小节标题且后有内容行，保证至少容纳“标题+第一行”
      let requiredMm = gap + itemHeight;
      if (item.type === 'header' && i + 1 < items.length && items[i + 1].type !== 'header') {
        requiredMm += ROW_GAP_MM + getItemHeight(items[i + 1]);
      }

      if (currentPage.length > 0 && usedMm + requiredMm > MAX_BODY_MM) {
        pages.push(currentPage);
        currentPage = [];
        usedMm = 0;
      }

      const nextGap = currentPage.length > 0 ? ROW_GAP_MM : 0;
      currentPage.push(item);
      usedMm += nextGap + itemHeight;
    }

    if (currentPage.length > 0) {
      pages.push(currentPage);
    }

    return pages;
  }

  // ==================== SVG 矢量格线渲染 ====================
  function getGridSvg(type, color) {
    if (type === 'mi') {
      return `
        <svg class="grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="50" y1="0" x2="50" y2="100" stroke="${color}" stroke-width="0.9" stroke-dasharray="3,3" stroke-opacity="0.55" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="${color}" stroke-width="0.9" stroke-dasharray="3,3" stroke-opacity="0.55" />
          <line x1="0" y1="0" x2="100" y2="100" stroke="${color}" stroke-width="0.7" stroke-dasharray="2.5,3.5" stroke-opacity="0.4" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="${color}" stroke-width="0.7" stroke-dasharray="2.5,3.5" stroke-opacity="0.4" />
        </svg>`;
    }
    if (type === 'hui') {
      return `
        <svg class="grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="50" y1="0" x2="50" y2="100" stroke="${color}" stroke-width="0.7" stroke-dasharray="2.5,3.5" stroke-opacity="0.35" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="${color}" stroke-width="0.7" stroke-dasharray="2.5,3.5" stroke-opacity="0.35" />
          <rect x="20" y="14" width="60" height="72" fill="none" stroke="${color}" stroke-width="0.9" stroke-dasharray="3,2.5" stroke-opacity="0.55" />
        </svg>`;
    }
    return `
      <svg class="grid-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="50" y1="0" x2="50" y2="100" stroke="${color}" stroke-width="0.9" stroke-dasharray="3,3" stroke-opacity="0.55" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="${color}" stroke-width="0.9" stroke-dasharray="3,3" stroke-opacity="0.55" />
      </svg>`;
  }

  function getPinyinSvg(color) {
    return `
      <svg class="pinyin-svg" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="10" x2="100" y2="10" stroke="${color}" stroke-width="0.7" stroke-dasharray="2.5,2.5" stroke-opacity="0.5" />
        <line x1="0" y1="20" x2="100" y2="20" stroke="${color}" stroke-width="0.7" stroke-dasharray="2.5,2.5" stroke-opacity="0.5" />
      </svg>`;
  }

  // 大号汉语拼音专用四线三格 SVG（第2线、第3线清晰虚线，中格微淡底色引导定位）
  function getPinyinStripSvg(color) {
    return `
      <svg class="pinyin-strip-svg" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">
        <rect x="0" y="30" width="1000" height="30" fill="${color}" fill-opacity="0.045" />
        <line x1="0" y1="30" x2="1000" y2="30" stroke="${color}" stroke-width="1.0" stroke-dasharray="5,4" stroke-opacity="0.72" />
        <line x1="0" y1="60" x2="1000" y2="60" stroke="${color}" stroke-width="1.0" stroke-dasharray="5,4" stroke-opacity="0.72" />
      </svg>`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 渲染汉语拼音四线三格大号描红行
  function buildPinyinRowHtml(data) {
    const showInfoBar = state.showMeta || state.showOrder || state.showWords;
    let infoBarHtml = '';

    if (showInfoBar) {
      const leftParts = [];
      if (state.showMeta) {
        leftParts.push(
          `<span class="info-tag">类别：<strong>${escapeHtml(data.category)}</strong> &nbsp; 位置：<strong>${escapeHtml(data.zone)}</strong></span>`
        );
      }
      if (state.showOrder && data.tip) {
        leftParts.push(`<span class="info-order">书写：${escapeHtml(data.tip)}</span>`);
      }

      let rightHtml = '';
      if (state.showWords && data.tones) {
        rightHtml = `<span class="info-words">四声：${escapeHtml(data.tones)}</span>`;
      }

      infoBarHtml = `
        <div class="char-info-bar">
          <div class="info-left">${leftParts.join('')}</div>
          ${rightHtml}
        </div>`;
    }

    // 较长音节（如 ang / yuan / ying）每行 6 位，短音节（如 a / b / zh）每行 8 位
    const isWide = data.char.length >= 3;
    const slotCount = isWide ? 6 : 8;
    const traceLimit = Math.min(state.traceCount, slotCount - 1);
    const traceClass = state.fontStyle === 'hollow' ? 'trace-hollow' : 'trace-solid';
    const wideClass = isWide ? ' wide-syllable' : '';

    let slotsHtml = '';
    for (let i = 0; i < slotCount; i++) {
      let glyphHtml = '';
      if (i === 0) {
        glyphHtml = `<span class="pinyin-glyph demo${wideClass}">${escapeHtml(data.char)}</span>`;
      } else if (i <= traceLimit) {
        glyphHtml = `<span class="pinyin-glyph ${traceClass}${wideClass}">${escapeHtml(data.char)}</span>`;
      }
      slotsHtml += `<div class="pinyin-slot">${glyphHtml}</div>`;
    }

    return `
      <div class="char-row pinyin-practice-row">
        ${infoBarHtml}
        <div class="pinyin-practice-strip">
          ${getPinyinStripSvg(state.gridColor)}
          ${slotsHtml}
        </div>
      </div>`;
  }

  // 渲染汉字田字格描红行
  function buildCharRowHtml(data) {
    const showInfoBar = state.showMeta || state.showOrder || state.showWords;
    let infoBarHtml = '';

    if (showInfoBar) {
      const leftParts = [];
      if (state.showMeta && (data.radical || data.strokes || data.structure)) {
        const metaPieces = [];
        if (data.radical) metaPieces.push(`部首：<strong>${escapeHtml(data.radical)}</strong>`);
        if (data.strokes) metaPieces.push(`笔画：<strong>${data.strokes}画</strong>`);
        if (data.structure) metaPieces.push(`结构：${escapeHtml(data.structure)}`);
        leftParts.push(`<span class="info-tag">${metaPieces.join(' &nbsp; ')}</span>`);
      }
      if (state.showOrder && data.order) {
        leftParts.push(`<span class="info-order">笔顺：${escapeHtml(data.order)}</span>`);
      }

      let rightHtml = '';
      if (state.showWords && data.words && data.words.length > 0) {
        rightHtml = `<span class="info-words">组词：${data.words.map(escapeHtml).join('、')}</span>`;
      }

      if (leftParts.length > 0 || rightHtml) {
        infoBarHtml = `
          <div class="char-info-bar">
            <div class="info-left">${leftParts.join('')}</div>
            ${rightHtml}
          </div>`;
      } else {
        infoBarHtml = `
          <div class="char-info-bar">
            <div class="info-left"><span class="info-tag">自定义练习字：<strong>${escapeHtml(data.char)}</strong></span></div>
            <span class="info-words">组词：________________</span>
          </div>`;
      }
    }

    const gridSvg = getGridSvg(state.gridType, state.gridColor);
    const pinyinSvg = state.showPinyin ? getPinyinSvg(state.gridColor) : '';
    const traceLimit = Math.min(state.traceCount, state.cols - 1);
    const traceClass = state.fontStyle === 'hollow' ? 'trace-hollow' : 'trace-solid';

    let cellsHtml = '';
    for (let c = 0; c < state.cols; c++) {
      let glyphHtml = '';
      if (c === 0) {
        glyphHtml = `<span class="hanzi-glyph demo">${escapeHtml(data.char)}</span>`;
      } else if (c <= traceLimit) {
        glyphHtml = `<span class="hanzi-glyph ${traceClass}">${escapeHtml(data.char)}</span>`;
      }

      let pinyinHtml = '';
      if (state.showPinyin) {
        let pyText = '';
        if (c === 0 && data.pinyin) {
          pyText = `<span class="pinyin-text">${escapeHtml(data.pinyin)}</span>`;
        } else if (c === 1 && traceLimit >= 1 && data.pinyin) {
          pyText = `<span class="pinyin-text trace-pinyin">${escapeHtml(data.pinyin)}</span>`;
        }
        pinyinHtml = `<div class="pinyin-box">${pinyinSvg}${pyText}</div>`;
      }

      cellsHtml += `
        <div class="grid-cell">
          ${pinyinHtml}
          <div class="hanzi-box">${gridSvg}${glyphHtml}</div>
        </div>`;
    }

    return `
      <div class="char-row cols-${state.cols}">
        ${infoBarHtml}
        <div class="grid-row">${cellsHtml}</div>
      </div>`;
  }

  // ==================== 渲染所有 A4 页面 ====================
  function renderPages() {
    document.documentElement.style.setProperty('--grid-color', state.gridColor);
    document.documentElement.style.setProperty('--trace-opacity', (state.traceOpacity / 100).toFixed(2));

    const items = buildItemList();
    const hanziCount = items.filter((it) => it.type === 'char').length;
    const pinyinCount = items.filter((it) => it.type === 'pinyin').length;
    const totalCount = hanziCount + pinyinCount;

    if (totalCount === 0) {
      els.statSummary.textContent = '0项 · 0页';
      currentSheetMeta = { title: state.sheetTitle.trim() || '同步习字帖', pageCount: 0, renderCanvas: null };
      syncPrintButtons();
      els.pagesContainer.innerHTML = `
        <div class="empty-state">
          <h2>还没有选择需要练习的汉字或拼音</h2>
          <p>请在左侧“同步选字”中勾选单元/课文（含拼音四线三格），或在“自定义字词”中输入汉字。</p>
          <button type="button" class="btn-primary" id="emptyQuickSelect">一键载入默认示例（第一单元 + 单韵母）</button>
        </div>`;
      const quickBtn = document.getElementById('emptyQuickSelect');
      if (quickBtn) {
        quickBtn.addEventListener('click', () => {
          state.customMode = 'append';
          state.selectedKeys = new Set(getDefaultKeys());
          syncControlsFromState();
          saveState();
          renderCurriculumTree(els.lessonSearch.value);
          renderPages();
        });
      }
      applyPreviewZoom();
      return;
    }

    const pages = paginateItems(items);
    const statParts = [];
    if (hanziCount > 0) statParts.push(`${hanziCount}字`);
    if (pinyinCount > 0) statParts.push(`${pinyinCount}音`);
    els.statSummary.textContent = `${statParts.join(' ')} · ${pages.length}页`;

    const titleText = escapeHtml(state.sheetTitle.trim() || '一年级语文上册同步字帖');
    currentSheetMeta = {
      title: state.sheetTitle.trim() || '一年级语文上册同步字帖',
      pageCount: pages.length,
      renderCanvas: (idx) => {
        if (!window.CopybookCanvasPdf) return null;
        return window.CopybookCanvasPdf.renderCharPage({
          pageItems: pages[idx] || [],
          pageIndex: idx,
          totalPages: pages.length,
          state
        });
      }
    };
    syncPrintButtons();
    const studentBarHtml = state.showStudentBar
      ? `<div class="student-bar">
          <span class="student-field">班级<span class="field-line short"></span></span>
          <span class="student-field">姓名<span class="field-line"></span></span>
          <span class="student-field">日期<span class="field-line"></span></span>
          <span class="student-field">评价<span class="stars">☆☆☆☆☆</span></span>
        </div>`
      : '';

    const pagesHtml = pages
      .map((pageItems, idx) => {
        const bodyHtml = pageItems
          .map((item) => {
            if (item.type === 'header') {
              return `
                <div class="lesson-divider">
                  <span class="lesson-divider-badge">${escapeHtml(item.title)}</span>
                  <span class="lesson-divider-line"></span>
                </div>`;
            }
            if (item.type === 'pinyin') {
              return buildPinyinRowHtml(item.data);
            }
            return buildCharRowHtml(item.data);
          })
          .join('');

        return `
          <article class="a4-page" aria-label="第 ${idx + 1} 页">
            <header class="page-header">
              <div class="page-title-block">
                <h2 class="page-title"><span class="page-brand">北云学堂 · </span>${titleText}</h2>
                <span class="page-subtitle">统编教材</span>
              </div>
              ${studentBarHtml}
            </header>
            <div class="page-body">${bodyHtml}</div>
            <footer class="page-footer">
              <span>头正 · 身直 · 臂开 · 足安 &nbsp;|&nbsp; 先描红，再临摹</span>
              <span>第 ${idx + 1} 页 / 共 ${pages.length} 页</span>
            </footer>
          </article>`;
      })
      .join('');

    els.pagesContainer.innerHTML = pagesHtml;
    applyPreviewZoom();
  }

  function applyPreviewZoom() {
    let scale = state.zoom / 100;
    if (window.innerWidth <= 640 && els.previewCanvas) {
      if (currentSheetMeta.pageCount === 0) {
        scale = 1;
      } else {
        const avail = Math.max(240, els.previewCanvas.clientWidth - 24);
        scale = Math.min(1, Math.max(0.35, avail / 793.7));
      }
    }
    els.previewScaleWrap.style.transform = `scale(${scale})`;
    requestAnimationFrame(() => {
      const rawHeight = els.pagesContainer.offsetHeight;
      els.previewScaleWrap.style.height = `${Math.ceil(rawHeight * scale)}px`;
    });
  }

  // ==================== 控件同步与事件绑定 ====================
  function setSegmentedActive(container, value) {
    container.querySelectorAll('[data-value]').forEach((btn) => {
      btn.classList.toggle('active', String(btn.dataset.value) === String(value));
    });
  }

  function syncControlsFromState() {
    els.sheetTitle.value = state.sheetTitle;
    setSegmentedActive(els.gridTypeGroup, state.gridType);
    setSegmentedActive(els.gridColorGroup, state.gridColor);
    setSegmentedActive(els.fontStyleGroup, state.fontStyle);
    setSegmentedActive(els.colsGroup, state.cols);
    setSegmentedActive(els.customModeGroup, state.customMode);

    const maxTrace = state.cols - 1;
    els.traceCount.max = String(maxTrace);
    if (state.traceCount > maxTrace) state.traceCount = maxTrace;
    els.traceCount.value = String(state.traceCount);
    els.traceCountVal.textContent = `${state.traceCount} 格`;

    els.traceOpacity.value = String(state.traceOpacity);
    els.traceOpacityVal.textContent = `${state.traceOpacity}%`;

    els.showPinyin.checked = state.showPinyin;
    els.showMeta.checked = state.showMeta;
    els.showOrder.checked = state.showOrder;
    els.showWords.checked = state.showWords;
    els.showLessonHeader.checked = state.showLessonHeader;
    els.showStudentBar.checked = state.showStudentBar;

    els.customInput.value = state.customText;
    els.customDedupe.checked = state.customDedupe;

    syncZoomControls();
  }

  function syncZoomControls() {
    const z = Math.min(110, Math.max(55, Number(state.zoom) || 85));
    state.zoom = z;
    if (els.zoomValue) els.zoomValue.textContent = `${z}%`;
    if (els.zoomOutBtn) els.zoomOutBtn.disabled = z <= 55;
    if (els.zoomInBtn) els.zoomInBtn.disabled = z >= 110;
  }

  function bindSegmented(container, key, transform = (v) => v, onAfter) {
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-value]');
      if (!btn) return;
      state[key] = transform(btn.dataset.value);
      setSegmentedActive(container, btn.dataset.value);
      if (onAfter) onAfter();
      saveState();
      renderPages();
    });
  }

  function bindEvents() {
    els.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        els.tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        els.tabPanels.forEach((panel) => {
          panel.classList.toggle('active', panel.id === `tab-${target}`);
        });
      });
    });

    els.lessonSearch.addEventListener('input', () => {
      renderCurriculumTree(els.lessonSearch.value);
    });

    els.selectAllHanziBtn.addEventListener('click', () => {
      state.selectedKeys = new Set(ALL_HANZI_KEYS);
      saveState();
      renderCurriculumTree(els.lessonSearch.value);
      renderPages();
    });

    els.selectAllPinyinBtn.addEventListener('click', () => {
      state.selectedKeys = new Set(ALL_PINYIN_KEYS);
      saveState();
      renderCurriculumTree(els.lessonSearch.value);
      renderPages();
    });

    els.selectAllBtn.addEventListener('click', () => {
      state.selectedKeys = new Set(ALL_KEYS);
      saveState();
      renderCurriculumTree(els.lessonSearch.value);
      renderPages();
    });

    els.clearAllBtn.addEventListener('click', () => {
      state.selectedKeys = new Set();
      saveState();
      renderCurriculumTree(els.lessonSearch.value);
      renderPages();
    });

    bindSegmented(els.customModeGroup, 'customMode');

    els.customInput.addEventListener('input', () => {
      state.customText = els.customInput.value;
      saveState();
      renderPages();
    });

    els.customDedupe.addEventListener('change', () => {
      state.customDedupe = els.customDedupe.checked;
      saveState();
      renderPages();
    });

    document.querySelectorAll('.chip-btn[data-insert]').forEach((btn) => {
      btn.addEventListener('click', () => {
        els.customInput.value = btn.dataset.insert;
        state.customText = btn.dataset.insert;
        saveState();
        renderPages();
      });
    });

    els.clearCustomBtn.addEventListener('click', () => {
      els.customInput.value = '';
      state.customText = '';
      saveState();
      renderPages();
    });

    els.sheetTitle.addEventListener('input', () => {
      state.sheetTitle = els.sheetTitle.value;
      saveState();
      renderPages();
    });

    bindSegmented(els.gridTypeGroup, 'gridType');
    bindSegmented(els.gridColorGroup, 'gridColor');
    bindSegmented(els.fontStyleGroup, 'fontStyle');
    bindSegmented(els.colsGroup, 'cols', Number, () => {
      const maxTrace = state.cols - 1;
      els.traceCount.max = String(maxTrace);
      if (state.traceCount > maxTrace) {
        state.traceCount = maxTrace;
        els.traceCount.value = String(maxTrace);
        els.traceCountVal.textContent = `${maxTrace} 格`;
      }
    });

    els.traceCount.addEventListener('input', () => {
      state.traceCount = Number(els.traceCount.value);
      els.traceCountVal.textContent = `${state.traceCount} 格`;
      saveState();
      renderPages();
    });

    els.traceOpacity.addEventListener('input', () => {
      state.traceOpacity = Number(els.traceOpacity.value);
      els.traceOpacityVal.textContent = `${state.traceOpacity}%`;
      saveState();
      renderPages();
    });

    const toggleMap = [
      ['showPinyin', els.showPinyin],
      ['showMeta', els.showMeta],
      ['showOrder', els.showOrder],
      ['showWords', els.showWords],
      ['showLessonHeader', els.showLessonHeader],
      ['showStudentBar', els.showStudentBar]
    ];

    toggleMap.forEach(([key, inputEl]) => {
      inputEl.addEventListener('change', () => {
        state[key] = inputEl.checked;
        saveState();
        renderPages();
      });
    });

    els.resetSettingsBtn.addEventListener('click', () => {
      const keepSelected = state.selectedKeys;
      const keepCustom = state.customText;
      state = {
        ...DEFAULT_SETTINGS,
        selectedKeys: keepSelected,
        customText: keepCustom
      };
      syncControlsFromState();
      saveState();
      renderPages();
    });

    function stepZoom(delta) {
      const cur = Math.min(110, Math.max(55, Number(state.zoom) || 85));
      const next = Math.min(110, Math.max(55, cur + delta));
      if (next === cur) return;
      state.zoom = next;
      syncZoomControls();
      saveState();
      applyPreviewZoom();
    }

    if (els.zoomOutBtn) {
      els.zoomOutBtn.addEventListener('click', () => stepZoom(-5));
    }
    if (els.zoomInBtn) {
      els.zoomInBtn.addEventListener('click', () => stepZoom(5));
    }

    els.printBtn.addEventListener('click', () => {
      if (window.BeiyunPrint) {
        window.BeiyunPrint.systemPrint(getPrintOptions());
      } else {
        window.print();
      }
    });

    if (els.exportPrintBtn) {
      els.exportPrintBtn.addEventListener('click', () => {
        if (window.BeiyunPrint) {
          window.BeiyunPrint.exportOrSharePrint(getPrintOptions());
        }
      });
    }

    if (els.printHelpBtn && els.printHelpPanel) {
      if (els.printHelpText && window.BeiyunPrint && window.BeiyunPrint.MOBILE_PRINT_TIP) {
        els.printHelpText.textContent = window.BeiyunPrint.MOBILE_PRINT_TIP;
      }
      els.printHelpBtn.addEventListener('click', () => {
        const nextOpen = els.printHelpPanel.hidden;
        els.printHelpPanel.hidden = !nextOpen;
        els.printHelpBtn.setAttribute('aria-expanded', String(nextOpen));
      });
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth <= 640) applyPreviewZoom();
    });
  }

  // 共享 A4 页壳模板（单字描红 / 词语默写 / 古诗文临摹 3 模式统一复用）
  function buildA4Page({ title, subtitle, scoreField, bodyStyle, bodyHtml, footerLeft, pageIndex, totalPages }) {
    const studentBarHtml = state.showStudentBar
      ? `<div class="student-bar">
          <span class="student-field">班级<span class="field-line short"></span></span>
          <span class="student-field">姓名<span class="field-line"></span></span>
          <span class="student-field">日期<span class="field-line"></span></span>
          ${scoreField
            ? `<span class="student-field">${escapeHtml(scoreField)}<span class="field-line short"></span></span>`
            : `<span class="student-field">评价<span class="stars">☆☆☆☆☆</span></span>`}
        </div>`
      : '';
    return `
      <article class="a4-page" aria-label="第 ${pageIndex + 1} 页">
        <header class="page-header">
          <div class="page-title-block">
            <h2 class="page-title"><span class="page-brand">北云学堂 · </span>${escapeHtml(title)}</h2>
            <span class="page-subtitle">${escapeHtml(subtitle)}</span>
          </div>
          ${studentBarHtml}
        </header>
        <div class="page-body"${bodyStyle ? ` style="${bodyStyle}"` : ''}>${bodyHtml}</div>
        <footer class="page-footer">
          <span>${footerLeft}</span>
          <span>第 ${pageIndex + 1} 页 / 共 ${totalPages} 页</span>
        </footer>
      </article>
    `;
  }

  // ==================== 高段模式二/三委托渲染 ====================
  function syncModeUI() {
    const modeGroup = document.getElementById('sheetModeGroup');
    const isGrade1Term1 = activeGrade === 1 && activeTerm !== 2;
    const isLowerGrade = activeGrade === 1 || activeGrade === 2;

    if (isGrade1Term1 && sheetMode !== 'char') sheetMode = 'char';
    if (isLowerGrade && sheetMode === 'poetry') sheetMode = 'char';

    if (modeGroup) {
      modeGroup.style.display = isGrade1Term1 ? 'none' : '';
      const wordsBtn = modeGroup.querySelector('[data-sheet-mode="words"]');
      const poetryBtn = modeGroup.querySelector('[data-sheet-mode="poetry"]');
      if (wordsBtn) wordsBtn.style.display = isGrade1Term1 ? 'none' : '';
      if (poetryBtn) poetryBtn.style.display = isLowerGrade ? 'none' : '';
      modeGroup.style.gridTemplateColumns = isLowerGrade ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)';
    }

    document.querySelectorAll('[data-sheet-mode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sheetMode === sheetMode);
    });
    const charTabs = document.getElementById('charSubTabs');
    const panelWords = document.getElementById('panel-words');
    const panelPoetry = document.getElementById('panel-poetry');
    if (charTabs) charTabs.style.display = sheetMode === 'char' ? '' : 'none';
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.style.display = sheetMode === 'char' ? '' : 'none';
    });
    if (panelWords) panelWords.hidden = sheetMode !== 'words';
    if (panelPoetry) panelPoetry.hidden = sheetMode !== 'poetry';
  }

  function renderWordTree() {
    if (!WordsRenderer) return;
    WordsRenderer.renderTree(document.getElementById('wordTree'), {
      groups: WORD_GROUPS,
      activeGrade,
      activeTerm,
      activeUnit,
      selectedGroups: selectedWordGroups,
      onToggle(id, checked) {
        if (checked) selectedWordGroups.add(id);
        else selectedWordGroups.delete(id);
        renderWordPages();
      }
    });
  }

  function renderWordPages() {
    if (!WordsRenderer) return;
    const baseMeta = GRADE_META[activeGrade] || GRADE_META[4];
    const gtLabel = window.BeiyunCore ? window.BeiyunCore.formatGradeTerm(activeGrade, activeTerm) : baseMeta.badge;
    const unitSuffix = activeUnit ? ` · 第${activeUnit}单元` : '';
    const res = WordsRenderer.renderPages({
      groups: WORD_GROUPS,
      activeGrade,
      activeTerm,
      activeUnit,
      selectedGroups: selectedWordGroups,
      customWordsText,
      wordStyle,
      wordShowAnswers,
      meta: {
        ...baseMeta,
        wordTitle: `${gtLabel}看拼音写词语卷`,
        wordSubtitle: `统编教材${unitSuffix}`
      },
      buildA4Page
    });
    const wordPages = res.pages || [];
    currentSheetMeta = {
      title: (res.meta && res.meta.wordTitle) || '看拼音写词语卷',
      pageCount: wordPages.length,
      renderCanvas: (idx) => {
        if (!window.CopybookCanvasPdf) return null;
        return window.CopybookCanvasPdf.renderWordsPage({
          pageItems: wordPages[idx] || [],
          pageIndex: idx,
          totalPages: wordPages.length,
          meta: res.meta,
          wordStyle,
          wordShowAnswers,
          gridColor: state.gridColor,
          traceOpacity: state.traceOpacity / 100,
          showStudentBar: state.showStudentBar
        });
      }
    };
    syncPrintButtons();
    els.statSummary.textContent = res.summary;
    els.pagesContainer.innerHTML = res.html;
    applyPreviewZoom();
  }

  function renderPoetryList() {
    if (!PoetryRenderer) return;
    const searchEl = document.getElementById('poetrySearch');
    const filtered = PoetryRenderer.renderList(document.getElementById('poetryList'), {
      catalog: ALL_POETRY_ITEMS,
      poetryKind,
      query: searchEl ? searchEl.value : '',
      activeGrade,
      activeTerm,
      activeUnit,
      selectedId: selectedPoetryId,
      onPick(id) {
        selectedPoetryId = id;
        renderPoetryList();
        renderPoetryPages();
      }
    }) || [];
    if (filtered.length && !filtered.some((it) => it.id === selectedPoetryId)) {
      selectedPoetryId = filtered[0].id;
    }
  }

  function renderPoetryPages() {
    if (!PoetryRenderer) return;
    const res = PoetryRenderer.renderPages({
      catalog: ALL_POETRY_ITEMS,
      selectedId: selectedPoetryId,
      poetryStyle,
      buildA4Page
    });
    const poetryPages = res.pages || [];
    currentSheetMeta = {
      title: res.item ? `《${res.item.title}》硬笔临摹纸` : '古诗文硬笔临摹纸',
      pageCount: poetryPages.length,
      renderCanvas: (idx) => {
        if (!window.CopybookCanvasPdf) return null;
        return window.CopybookCanvasPdf.renderPoetryPage({
          pageCells: poetryPages[idx] || [],
          pageIndex: idx,
          totalPages: poetryPages.length,
          item: res.item,
          poetryStyle,
          title: res.title,
          subtitle: res.subtitle,
          gridColor: state.gridColor,
          traceOpacity: state.traceOpacity / 100,
          showStudentBar: state.showStudentBar
        });
      }
    };
    syncPrintButtons();
    els.statSummary.textContent = res.summary;
    els.pagesContainer.innerHTML = res.html;
    applyPreviewZoom();
  }

  function renderActiveSheet() {
    if (sheetMode === 'words') renderWordPages();
    else if (sheetMode === 'poetry') renderPoetryPages();
    else renderPages();
  }

  function bindModeEvents() {
    document.querySelectorAll('[data-sheet-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sheetMode = btn.dataset.sheetMode;
        syncModeUI();
        renderActiveSheet();
      });
    });

    const wordStyleGroup = document.getElementById('wordStyleGroup');
    if (wordStyleGroup) {
      wordStyleGroup.querySelectorAll('.seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          wordStyleGroup.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          wordStyle = btn.dataset.value;
          renderWordPages();
        });
      });
    }

    const ansChk = document.getElementById('wordShowAnswers');
    if (ansChk) {
      ansChk.addEventListener('change', () => {
        wordShowAnswers = ansChk.checked;
        renderWordPages();
      });
    }

    const selGradeWords = document.getElementById('selectGradeWordsBtn');
    if (selGradeWords) {
      selGradeWords.addEventListener('click', () => {
        const g = activeGrade >= 2 ? activeGrade : 3;
        selectedWordGroups = new Set(WORD_GROUPS.filter((wg) => wg.grade === g).map((wg) => wg.id));
        renderWordTree();
        renderWordPages();
      });
    }

    const clrWords = document.getElementById('clearWordsBtn');
    if (clrWords) {
      clrWords.addEventListener('click', () => {
        selectedWordGroups.clear();
        renderWordTree();
        renderWordPages();
      });
    }

    const cwInput = document.getElementById('customWordsInput');
    if (cwInput) {
      cwInput.addEventListener('input', () => {
        customWordsText = cwInput.value;
        renderWordPages();
      });
    }

    const pStyleGroup = document.getElementById('poetryStyleGroup');
    if (pStyleGroup) {
      pStyleGroup.querySelectorAll('.seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          pStyleGroup.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          poetryStyle = btn.dataset.value;
          renderPoetryPages();
        });
      });
    }

    const pKindGroup = document.getElementById('poetryKindGroup');
    if (pKindGroup) {
      pKindGroup.querySelectorAll('.seg-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          pKindGroup.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          poetryKind = btn.dataset.value;
          renderPoetryList();
        });
      });
    }

    const pSearch = document.getElementById('poetrySearch');
    if (pSearch) {
      pSearch.addEventListener('input', () => renderPoetryList());
    }
  }

  // 初始化：优先读取父页面传入的年级/上下册/单元参数并监听实时切换
  const params = new URLSearchParams(window.location.search);
  const urlGrade = Number(params.get('grade') || '0');
  const urlTerm = Number(params.get('term') || '0');
  const urlUnit = Number(params.get('unit') || '0');
  if (urlGrade >= 1 && urlGrade <= 6) {
    applyGradePreset(urlGrade, false, urlTerm, urlUnit);
  }
  window.addEventListener('message', (e) => {
    if (!e.data) return;
    if (e.data.type === 'beiyun-grade') {
      applyGradePreset(e.data.grade, true);
    } else if (e.data.type === 'beiyun-context') {
      applyGradePreset(e.data.grade, true, e.data.term, e.data.unit);
    }
  });

  syncControlsFromState();
  syncModeUI();
  renderCurriculumTree();
  renderWordTree();
  renderPoetryList();
  bindEvents();
  bindModeEvents();
  renderActiveSheet();
})();
