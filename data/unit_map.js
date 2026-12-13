/**
 * 北云学堂 · 全站统编教材「上/下册（term）+ 第 1–8 单元（unit）」集中映射表
 * 1. 古诗词（114 首）与课内小古文（14 篇）：逐篇严格对照人教统编版小学 1–6 年级真实册次与单元；
 * 2. 阅读理解、朱批范文、闯关题库：保留已显式标注的 term/unit，其余按年级均衡映射；
 * 3. 基础知识（多音字/形近字/成语）：保留已显式标注的 term/unit，其余按年级内部均匀分配到上/下册 × 第 1–8 单元（彻底消除奇偶错位）。
 */
(function (global) {
  "use strict";

  const DATA = global.CHINESE_DATA;
  if (!DATA) return;

  // ==================== 1. 14 篇课内小古文（统编版真实册次与单元） ====================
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
    } else if (c.term == null || c.unit == null) {
      c.term = String(c.source || "").includes("下册") ? 2 : 1;
      c.unit = 1;
    }
  });

  // ==================== 2. 114 首必背古诗词（统编版真实册次与单元） ====================
  const POEM_MAP = {
    // 一年级上册
    p101: { term: 1, unit: 1 }, // 咏鹅（一上语文园地一）
    p102: { term: 1, unit: 4 }, // 江南（一上第4单元课文）
    p105: { term: 1, unit: 5 }, // 画（一上识字第5单元课文）
    p103: { term: 1, unit: 5 }, // 悯农（其二）（一上语文园地四/五）
    p106: { term: 1, unit: 6 }, // 古朗月行（节选）（一上语文园地六）
    p107: { term: 1, unit: 8 }, // 风（一上语文园地八）
    // 一年级下册
    p2:   { term: 2, unit: 2 }, // 春晓（一下语文园地二）
    p108: { term: 2, unit: 3 }, // 赠汪伦（一下语文园地三）
    p1:   { term: 2, unit: 4 }, // 静夜思（一下第4单元课文）
    p109: { term: 2, unit: 4 }, // 寻隐者不遇（一下语文园地四）
    p104: { term: 2, unit: 6 }, // 池上（一下第6单元古诗二首）
    p110: { term: 2, unit: 6 }, // 小池（一下第6单元古诗二首）
    p111: { term: 2, unit: 8 }, // 画鸡（一下语文园地八）

    // 二年级上册
    p201: { term: 1, unit: 1 }, // 梅花（二上语文园地一）
    p205: { term: 1, unit: 3 }, // 小儿垂钓（二上语文园地三）
    p3:   { term: 1, unit: 4 }, // 登鹳雀楼（二上第4单元古诗二首）
    p4:   { term: 1, unit: 4 }, // 望庐山瀑布（二上第4单元古诗二首）
    p206: { term: 1, unit: 5 }, // 江雪（二上语文园地五）
    p207: { term: 1, unit: 7 }, // 夜宿山寺（二上第7单元古诗二首）
    p208: { term: 1, unit: 7 }, // 敕勒歌（二上第7单元古诗二首）
    // 二年级下册
    p202: { term: 2, unit: 1 }, // 村居（二下第1单元古诗二首）
    p203: { term: 2, unit: 1 }, // 咏柳（二下第1单元古诗二首）
    p209: { term: 2, unit: 1 }, // 赋得古原草送别（节选）（二下语文园地一）
    p204: { term: 2, unit: 6 }, // 晓出净慈寺送林子方（二下第6单元古诗二首）
    p210: { term: 2, unit: 6 }, // 绝句·两个黄鹂鸣翠柳（二下第6单元古诗二首）
    p211: { term: 2, unit: 6 }, // 悯农（其一）（二下语文园地六）
    p212: { term: 2, unit: 8 }, // 舟夜书所见（二下语文园地八）

    // 三年级上册
    p305: { term: 1, unit: 1 }, // 所见（三上语文园地一）
    p5:   { term: 1, unit: 2 }, // 山行（三上第2单元古诗三首）
    p301: { term: 1, unit: 2 }, // 赠刘景文（三上第2单元古诗三首）
    p306: { term: 1, unit: 2 }, // 夜书所见（三上第2单元古诗三首）
    p302: { term: 1, unit: 6 }, // 望天门山（三上第6单元古诗三首）
    p6:   { term: 1, unit: 6 }, // 饮湖上初晴后雨（三上第6单元古诗三首）
    p307: { term: 1, unit: 6 }, // 望洞庭（三上第6单元古诗三首）
    p308: { term: 1, unit: 6 }, // 早发白帝城（三上语文园地六）
    p309: { term: 1, unit: 7 }, // 采莲曲（三上语文园地七）
    // 三年级下册
    p310: { term: 2, unit: 1 }, // 绝句·迟日江山丽（三下第1单元古诗三首）
    p303: { term: 2, unit: 1 }, // 惠崇春江晚景（三下第1单元古诗三首）
    p311: { term: 2, unit: 1 }, // 三衢道中（三下第1单元古诗三首）
    p312: { term: 2, unit: 1 }, // 忆江南（三下语文园地一）
    p304: { term: 2, unit: 3 }, // 元日（三下第3单元古诗三首）
    p313: { term: 2, unit: 3 }, // 清明（三下第3单元古诗三首）
    p314: { term: 2, unit: 3 }, // 九月九日忆山东兄弟（三下第3单元古诗三首）
    p315: { term: 2, unit: 4 }, // 滁州西涧（三下语文园地四）
    p316: { term: 2, unit: 8 }, // 大林寺桃花（三下语文园地八）

    // 四年级上册
    p418: { term: 1, unit: 1 }, // 浪淘沙（其七）（四上第1单元《观潮》配套必背）
    p405: { term: 1, unit: 1 }, // 鹿柴（四上语文园地一）
    p401: { term: 1, unit: 3 }, // 暮江吟（四上第3单元古诗三首）
    p7:   { term: 1, unit: 3 }, // 题西林壁（四上第3单元古诗三首）
    p402: { term: 1, unit: 3 }, // 雪梅（四上第3单元古诗三首）
    p406: { term: 1, unit: 4 }, // 嫦娥（四上语文园地四）
    p8:   { term: 1, unit: 7 }, // 出塞（四上第7单元古诗三首）
    p403: { term: 1, unit: 7 }, // 凉州词·葡萄美酒夜光杯（四上第7单元古诗三首）
    p404: { term: 1, unit: 7 }, // 夏日绝句（四上第7单元古诗三首）
    p407: { term: 1, unit: 7 }, // 别董大（四上语文园地七）
    // 四年级下册
    p408: { term: 2, unit: 1 }, // 四时田园杂兴（其二十五）（四下第1单元古诗词三首）
    p409: { term: 2, unit: 1 }, // 宿新市徐公店（四下第1单元古诗词三首）
    p410: { term: 2, unit: 1 }, // 清平乐·村居（四下第1单元古诗词三首）
    p411: { term: 2, unit: 1 }, // 卜算子·咏梅（四下语文园地一）
    p412: { term: 2, unit: 2 }, // 江畔独步寻花（四下语文园地二）
    p413: { term: 2, unit: 4 }, // 蜂（四下语文园地四）
    p414: { term: 2, unit: 6 }, // 独坐敬亭山（四下语文园地六）
    p415: { term: 2, unit: 7 }, // 芙蓉楼送辛渐（四下第7单元古诗三首）
    p416: { term: 2, unit: 7 }, // 塞下曲（四下第7单元古诗三首）
    p417: { term: 2, unit: 7 }, // 墨梅（四下第7单元古诗三首）

    // 五年级上册
    p505: { term: 1, unit: 1 }, // 蝉（五上语文园地一）
    p506: { term: 1, unit: 3 }, // 乞巧（五上语文园地三）
    p9:   { term: 1, unit: 4 }, // 示儿（五上第4单元古诗三首）
    p501: { term: 1, unit: 4 }, // 题临安邸（五上第4单元古诗三首）
    p502: { term: 1, unit: 4 }, // 己亥杂诗（五上第4单元古诗三首）
    p503: { term: 1, unit: 7 }, // 山居秋暝（五上第7单元古诗词三首）
    p10:  { term: 1, unit: 7 }, // 枫桥夜泊（五上第7单元古诗词三首）
    p507: { term: 1, unit: 7 }, // 长相思（五上第7单元古诗词三首）
    p508: { term: 1, unit: 7 }, // 渔歌子（五上语文园地七）
    p509: { term: 1, unit: 8 }, // 观书有感（其一）（五上语文园地八）
    p510: { term: 1, unit: 8 }, // 观书有感（其二）（五上语文园地八）
    // 五年级下册
    p504: { term: 2, unit: 1 }, // 四时田园杂兴（其三十一）（五下第1单元古诗三首）
    p511: { term: 2, unit: 1 }, // 稚子弄冰（五下第1单元古诗三首）
    p512: { term: 2, unit: 1 }, // 村晚（五下第1单元古诗三首）
    p513: { term: 2, unit: 1 }, // 游子吟（五下语文园地一）
    p514: { term: 2, unit: 2 }, // 鸟鸣涧（五下语文园地二）
    p515: { term: 2, unit: 4 }, // 从军行（五下第4单元古诗三首）
    p516: { term: 2, unit: 4 }, // 秋夜将晓出篱门迎凉有感（五下第4单元古诗三首）
    p517: { term: 2, unit: 4 }, // 闻官军收河南河北（五下第4单元古诗三首）
    p518: { term: 2, unit: 4 }, // 凉州词·黄河远上白云间（五下第4单元/园地）
    p519: { term: 2, unit: 4 }, // 黄鹤楼送孟浩然之广陵（五下拓展必背）
    p520: { term: 2, unit: 7 }, // 乡村四月（五下语文园地七）

    // 六年级上册
    p601: { term: 1, unit: 1 }, // 宿建德江（六上第1单元古诗词三首）
    p602: { term: 1, unit: 1 }, // 六月二十七日望湖楼醉书（六上第1单元古诗词三首）
    p603: { term: 1, unit: 1 }, // 西江月·夜行黄沙道中（六上第1单元古诗词三首）
    p604: { term: 1, unit: 1 }, // 过故人庄（六上语文园地一）
    p605: { term: 1, unit: 2 }, // 七律·长征（六上第2单元课文）
    p606: { term: 1, unit: 2 }, // 菩萨蛮·大柏地（六上语文园地二）
    p607: { term: 1, unit: 3 }, // 春日（六上语文园地三）
    p608: { term: 1, unit: 4 }, // 回乡偶书（六上语文园地四）
    p609: { term: 1, unit: 6 }, // 浪淘沙（其一）（六上第6单元古诗三首）
    p610: { term: 1, unit: 6 }, // 江南春（六上第6单元古诗三首）
    p611: { term: 1, unit: 6 }, // 书湖阴先生壁（六上第6单元古诗三首）
    // 六年级下册
    p612: { term: 2, unit: 1 }, // 寒食（六下第1单元古诗三首）
    p613: { term: 2, unit: 1 }, // 迢迢牵牛星（六下第1单元古诗三首）
    p614: { term: 2, unit: 1 }, // 十五夜望月（六下第1单元古诗三首）
    p615: { term: 2, unit: 1 }, // 长歌行（六下语文园地一）
    p616: { term: 2, unit: 4 }, // 马诗（六下第4单元古诗三首）
    p11:  { term: 2, unit: 4 }, // 石灰吟（六下第4单元古诗三首）
    p12:  { term: 2, unit: 4 }, // 竹石（六下第4单元古诗三首）
    p617: { term: 2, unit: 6 }, // 采薇（节选）（六下古诗词诵读）
    p618: { term: 2, unit: 6 }, // 春夜喜雨（六下古诗词诵读）
    p619: { term: 2, unit: 6 }, // 早春呈水部张十八员外（六下古诗词诵读）
    p620: { term: 2, unit: 6 }, // 江上渔者（六下古诗词诵读）
    p621: { term: 2, unit: 6 }, // 泊船瓜洲（六下古诗词诵读）
    p622: { term: 2, unit: 6 }, // 游园不值（六下古诗词诵读）
    p623: { term: 2, unit: 6 }, // 送元二使安西（六下古诗词诵读）
    p624: { term: 2, unit: 6 }, // 卜算子·送鲍浩然之浙东（六下古诗词诵读）
    p625: { term: 2, unit: 6 }, // 浣溪沙·游蕲水清泉寺（六下古诗词诵读）
    p626: { term: 2, unit: 6 }  // 清平乐·春归何处（六下古诗词诵读）
  };

  (DATA.poems || []).forEach((p) => {
    const m = POEM_MAP[p.id];
    if (m) {
      p.term = m.term;
      p.unit = m.unit;
    }
  });

  // ==================== 3. 按年级均衡分配上/下册与第 1–8 单元（仅补齐未标注项） ====================
  function assignTermAndUnitByGrade(list) {
    if (!Array.isArray(list)) return;
    const byGrade = {};
    list.forEach((item) => {
      if (item.term != null && item.unit != null) return;
      const g = Number(item.grade) || 1;
      if (!byGrade[g]) byGrade[g] = [];
      byGrade[g].push(item);
    });

    Object.keys(byGrade).forEach((gKey) => {
      const arr = byGrade[gKey];
      const half = Math.ceil(arr.length / 2);
      arr.forEach((item, idx) => {
        const isFirstTerm = idx < half;
        item.term = isFirstTerm ? 1 : 2;
        const localIdx = isFirstTerm ? idx : (idx - half);
        const termLen = isFirstTerm ? half : Math.max(1, arr.length - half);
        item.unit = Math.min(8, Math.floor((localIdx * 8) / termLen) + 1);
      });
    });
  }

  assignTermAndUnitByGrade(DATA.poems);
  assignTermAndUnitByGrade(DATA.readingPassages);
  assignTermAndUnitByGrade(DATA.modelEssays);
  assignTermAndUnitByGrade(DATA.quizzes);

  // ==================== 4. 基础知识（多音字/形近字/成语）均衡映射 ====================
  // 彻底修复旧版 idx%2 与 idx%8 同源奇偶冲突导致 50% 单元为 0 的问题：
  // 按每个主年级（grades[0]）分组，依次在 16 个槽位（term 1: U1..U8, term 2: U1..U8）轮转分配。
  function assignFoundationsByGrade(list) {
    if (!Array.isArray(list)) return;
    const byPrimaryGrade = {};
    list.forEach((item) => {
      if (item.term != null && item.unit != null) return;
      const g = Array.isArray(item.grades) && item.grades.length ? Number(item.grades[0]) : 1;
      if (!byPrimaryGrade[g]) byPrimaryGrade[g] = [];
      byPrimaryGrade[g].push(item);
    });

    Object.keys(byPrimaryGrade).forEach((gKey) => {
      const arr = byPrimaryGrade[gKey];
      arr.forEach((item, idx) => {
        const slot = idx % 16; // 0..7 => 上册 U1..U8；8..15 => 下册 U1..U8
        item.term = slot < 8 ? 1 : 2;
        item.unit = (slot % 8) + 1;
      });
    });
  }

  if (DATA.foundations) {
    assignFoundationsByGrade(DATA.foundations.polyphones);
    assignFoundationsByGrade(DATA.foundations.confusables);
    assignFoundationsByGrade(DATA.foundations.idioms);
  }
})(window);
