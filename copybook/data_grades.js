/**
 * 统编版小学语文 1下–6年级「上下学期 · 第 1–8 单元」单字描红全量生成库
 * 直接按 COPYBOOK_WORDS 的真实教材单元（grade + term + unit）逐单元去重派生，
 * 保证每个单元的写字表与该单元课本课文 1:1 严格对齐。
 */
(function () {
  if (!Array.isArray(window.GRADE1_CURRICULUM)) return;
  const wordGroups = Array.isArray(window.COPYBOOK_WORDS) ? window.COPYBOOK_WORDS : [];
  const GRADE_LABELS = { 1: "一年级", 2: "二年级", 3: "三年级", 4: "四年级", 5: "五年级", 6: "六年级" };

  // 按 (grade, term) 跨单元去重，同一字归入其首次出现的真实单元
  const seenByTerm = new Map();

  wordGroups.forEach((wg) => {
    const g = Number(wg.grade) || 0;
    const t = Number(wg.term) || 1;
    const u = Number(wg.unit) || 1;
    if (g < 1 || g > 6 || (g === 1 && t === 1)) return;

    const termKey = `${g}_${t}`;
    if (!seenByTerm.has(termKey)) seenByTerm.set(termKey, new Set());
    const seen = seenByTerm.get(termKey);

    const charMap = new Map();
    (wg.items || []).forEach((it) => {
      const chars = Array.from(it.word || "");
      const pys = String(it.pinyin || "").trim().split(/\s+/);
      chars.forEach((ch, idx) => {
        if (!/[\u4e00-\u9fff]/.test(ch)) return;
        const py = pys[idx] || "";
        if (!seen.has(ch)) {
          seen.add(ch);
          charMap.set(ch, {
            char: ch,
            pinyin: py,
            radical: "部首",
            strokes: "",
            structure: "统编同步",
            order: `${GRADE_LABELS[g]}${t === 1 ? "上" : "下"} · 第${u}单元`,
            words: [it.word]
          });
        } else if (charMap.has(ch)) {
          const rec = charMap.get(ch);
          if (!rec.pinyin && py) rec.pinyin = py;
          if (rec.words.length < 3 && !rec.words.includes(it.word)) rec.words.push(it.word);
        }
      });
    });

    const chars = Array.from(charMap.values());
    if (!chars.length) return;

    window.GRADE1_CURRICULUM.push({
      id: wg.id,
      grade: g,
      term: t,
      unit: u,
      unitName: wg.groupName,
      kind: "hanzi",
      lessons: [
        {
          id: `${wg.id}-l1`,
          title: `本单元同步写字表（${chars.length}字）`,
          chars
        }
      ]
    });
  });
})();
