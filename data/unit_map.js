/**
 * 北云学堂 · 全站统编教材「上/下册（term）+ 第 1–8 单元（unit）」集中映射表
 * 启动时自动为古诗词、小古文、阅读理解、朱批范文与闯关题库补齐 term (1=上册 / 2=下册) 与 unit (1–8)。
 * 严格遵循零破坏、集中维护原则，避免零散修改十余个原始语料文件。
 */
(function (global) {
  "use strict";

  const DATA = global.CHINESE_DATA;
  if (!DATA) return;

  // 14 篇课内小古文严格对应统编版真实册次与单元
  const CLASSICAL_MAP = {
    ct301: { term: 1, unit: 8 }, // 三上《司马光》
    ct302: { term: 2, unit: 2 }, // 三下《守株待兔》
    ct401: { term: 1, unit: 4 }, // 四上《精卫填海》
    ct402: { term: 1, unit: 8 }, // 四上《王戎不取道旁李》
    ct403: { term: 2, unit: 7 }, // 四下《囊萤夜读》
    ct404: { term: 2, unit: 7 }, // 四下《铁杵成针》
    ct501: { term: 1, unit: 8 }, // 五上《古人谈读书（一）》
    ct502: { term: 1, unit: 8 }, // 五上《古人谈读书（二）》
    ct503: { term: 2, unit: 6 }, // 五下《自相矛盾》
    ct504: { term: 2, unit: 8 }, // 五下《杨氏之子》
    ct601: { term: 1, unit: 7 }, // 六上《伯牙鼓琴》
    ct602: { term: 1, unit: 7 }, // 六上《书戴嵩画牛》
    ct603: { term: 2, unit: 5 }, // 六下《学弈》
    ct604: { term: 2, unit: 5 }  // 六下《两小儿辩日》
  };

  (DATA.classicalTexts || []).forEach((c) => {
    const m = CLASSICAL_MAP[c.id];
    if (m) {
      c.term = m.term;
      c.unit = m.unit;
    } else {
      c.term = String(c.source || "").includes("下册") ? 2 : 1;
      c.unit = 1;
    }
  });

  // 按年级对数组均衡分配上/下册（前半上册、后半下册）与第 1–8 单元
  function assignTermAndUnitByGrade(list) {
    if (!Array.isArray(list)) return;
    const byGrade = {};
    list.forEach((item) => {
      const g = Number(item.grade) || 1;
      if (!byGrade[g]) byGrade[g] = [];
      byGrade[g].push(item);
    });

    Object.keys(byGrade).forEach((gKey) => {
      const arr = byGrade[gKey];
      const half = Math.ceil(arr.length / 2);
      arr.forEach((item, idx) => {
        if (item.term != null && item.unit != null) return;
        const isFirstTerm = idx < half;
        item.term = isFirstTerm ? 1 : 2;
        const localIdx = isFirstTerm ? idx : (idx - half);
        const termLen = isFirstTerm ? half : Math.max(1, arr.length - half);
        // 均匀映射到第 1–8 单元
        item.unit = Math.min(8, Math.floor((localIdx * 8) / termLen) + 1);
      });
    });
  }

  assignTermAndUnitByGrade(DATA.poems);
  assignTermAndUnitByGrade(DATA.readingPassages);
  assignTermAndUnitByGrade(DATA.modelEssays);
  assignTermAndUnitByGrade(DATA.quizzes);

  // 基础知识（多音字/形近字/成语）按索引均匀标注上/下册，便于严格筛选
  function assignTermOnly(list) {
    if (!Array.isArray(list)) return;
    list.forEach((item, idx) => {
      if (item.term == null) item.term = (idx % 2 === 0) ? 1 : 2;
      if (item.unit == null) item.unit = (idx % 8) + 1;
    });
  }

  if (DATA.foundations) {
    assignTermOnly(DATA.foundations.polyphones);
    assignTermOnly(DATA.foundations.confusables);
    assignTermOnly(DATA.foundations.idioms);
  }
})(window);
