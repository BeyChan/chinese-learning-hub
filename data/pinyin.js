// 小学 1-2 年级拼音乐园数据：声母、韵母、整体认读音节、必背拼读口诀与易错音对比
window.CHINESE_DATA = window.CHINESE_DATA || {};

window.CHINESE_DATA.pinyin = {
  initials: [
    { s: "b", hint: "波", speak: "波，广播的波" },
    { s: "p", hint: "泼", speak: "泼，泼水的泼" },
    { s: "m", hint: "摸", speak: "摸，摸一摸的摸" },
    { s: "f", hint: "佛", speak: "佛，大佛的佛" },
    { s: "d", hint: "得", speak: "得，得到的得" },
    { s: "t", hint: "特", speak: "特，特别的特" },
    { s: "n", hint: "呢", speak: "呢，哪吒的呢" },
    { s: "l", hint: "勒", speak: "勒，快乐的乐" },
    { s: "g", hint: "哥", speak: "哥，哥哥的哥" },
    { s: "k", hint: "科", speak: "科，科学的科" },
    { s: "h", hint: "喝", speak: "喝，喝水的喝" },
    { s: "j", hint: "鸡", speak: "鸡，小鸡的鸡" },
    { s: "q", hint: "七", speak: "七，气球的七" },
    { s: "x", hint: "西", speak: "西，西瓜的西" },
    { s: "zh", hint: "知", speak: "知，织毛衣的织" },
    { s: "ch", hint: "吃", speak: "吃，吃饭的吃" },
    { s: "sh", hint: "狮", speak: "狮，狮子的狮" },
    { s: "r", hint: "日", speak: "日，日出的日" },
    { s: "z", hint: "资", speak: "资，写字的资" },
    { s: "c", hint: "刺", speak: "刺，刺猬的刺" },
    { s: "s", hint: "丝", speak: "丝，吐丝的丝" },
    { s: "y", hint: "衣", speak: "衣，衣服的衣" },
    { s: "w", hint: "乌", speak: "乌，乌鸦的乌" }
  ],

  finalsGroups: [
    {
      name: "单韵母（6 个）",
      items: [
        { s: "a", tones: "ā á ǎ à", hint: "啊", speak: "啊，张大嘴巴啊啊啊" },
        { s: "o", tones: "ō ó ǒ ò", hint: "喔", speak: "喔，公鸡打鸣喔喔喔" },
        { s: "e", tones: "ē é ě è", hint: "鹅", speak: "鹅，白鹅倒影鹅鹅鹅" },
        { s: "i", tones: "ī í ǐ ì", hint: "衣", speak: "衣，一件衣服衣衣衣" },
        { s: "u", tones: "ū ú ǔ ù", hint: "乌", speak: "乌，一只乌鸦乌乌乌" },
        { s: "ü", tones: "ǖ ǘ ǚ ǜ", hint: "鱼", speak: "鱼，小鱼吐泡鱼鱼鱼" }
      ]
    },
    {
      name: "复韵母（9 个）",
      items: [
        { s: "ai", tones: "āi ái ǎi ài", hint: "矮", speak: "矮，挨在一起" },
        { s: "ei", tones: "ēi éi ěi èi", hint: "诶", speak: "诶，水杯的杯" },
        { s: "ui", tones: "uī uí uǐ uì", hint: "威", speak: "威，围巾的围" },
        { s: "ao", tones: "āo áo ǎo ào", hint: "袄", speak: "袄，棉袄的袄" },
        { s: "ou", tones: "ōu óu ǒu òu", hint: "欧", speak: "欧，莲藕的藕" },
        { s: "iu", tones: "iū iú iǔ iù", hint: "优", speak: "优，邮票的邮" },
        { s: "ie", tones: "iē ié iě iè", hint: "耶", speak: "耶，树叶的叶" },
        { s: "üe", tones: "üē üé üě üè", hint: "约", speak: "约，月亮的月" },
        { s: "er", tones: "ēr ér ěr èr", hint: "耳", speak: "耳，耳朵的耳" }
      ]
    },
    {
      name: "前鼻韵母（5 个）",
      items: [
        { s: "an", tones: "ān án ǎn àn", hint: "安", speak: "安，天安门的安" },
        { s: "en", tones: "ēn én ěn èn", hint: "恩", speak: "恩，按门铃的恩" },
        { s: "in", tones: "īn ín ǐn ìn", hint: "音", speak: "音，音乐的音" },
        { s: "un", tones: "ūn ún ǔn ùn", hint: "温", speak: "温，温暖的温" },
        { s: "ün", tones: "ǖn ǘn ǚn ǜn", hint: "晕", speak: "晕，白云的云" }
      ]
    },
    {
      name: "后鼻韵母（4 个）",
      items: [
        { s: "ang", tones: "āng áng ǎng àng", hint: "昂", speak: "昂，山羊的羊" },
        { s: "eng", tones: "ēng éng ěng èng", hint: "亨", speak: "亨，台灯的灯" },
        { s: "ing", tones: "īng íng ǐng ìng", hint: "鹰", speak: "鹰，老鹰的鹰" },
        { s: "ong", tones: "ōng óng ǒng òng", hint: "翁", speak: "翁，闹钟的钟" }
      ]
    }
  ],

  wholeSyllables: [
    { s: "zhi", hint: "织", speak: "织，织布的织" },
    { s: "chi", hint: "吃", speak: "吃，吃苹果的吃" },
    { s: "shi", hint: "狮", speak: "狮，石狮子的狮" },
    { s: "ri", hint: "日", speak: "日，太阳红日" },
    { s: "zi", hint: "字", speak: "字，写字的字" },
    { s: "ci", hint: "词", speak: "词，词语的词" },
    { s: "si", hint: "丝", speak: "丝，丝瓜的丝" },
    { s: "yi", hint: "衣", speak: "衣，衣服的衣" },
    { s: "wu", hint: "屋", speak: "屋，房屋的屋" },
    { s: "yu", hint: "鱼", speak: "鱼，小金鱼的鱼" },
    { s: "ye", hint: "叶", speak: "叶，树叶的叶" },
    { s: "yue", hint: "月", speak: "月，月亮的月" },
    { s: "yuan", hint: "圆", speak: "圆，圆球的圆" },
    { s: "yin", hint: "音", speak: "音，音乐的音" },
    { s: "yun", hint: "云", speak: "云，白云的云" },
    { s: "ying", hint: "鹰", speak: "鹰，雄鹰的鹰" }
  ],

  rules: [
    {
      title: "声调标调儿歌",
      badge: "一年级必背",
      chant: "有 a 不放过，没 a 找 o e，i u 并列标在后，单个韵母不用说。",
      example: "例：hǎo（标在 a 上）、guī（i u 并列标在后面的 i 上）、liú（标在后面的 u 上）。",
      speak: "有 a 不放过，没 a 找 o e，i u 并列标在后，单个韵母不用说。"
    },
    {
      title: "j q x 遇 ü 去两点",
      badge: "最高频易错",
      chant: "小 ü 见了 j q x，擦掉眼泪笑嘻嘻；见了大 y 也一样，去掉两点还读 ü。",
      example: "例：j + ü → ju（菊）、q + ü → qu（去）、x + ü → xu（雪）、y + ü → yu（鱼）。",
      speak: "小鱼见了 j q x，擦掉眼泪笑嘻嘻；见了大 y 也一样，去掉两点还读鱼。"
    },
    {
      title: "b d p q 顺口溜",
      badge: "防写反神器",
      chant: "右下半圆 b b b，左下半圆 d d d；右上半圆 p p p，左上半圆 q q q。",
      example: "例：爸爸 bà ba、大米 dà mǐ、爬山 pá shān、气球 qì qiú。",
      speak: "右下半圆波波波，左下半圆得得得；右上半圆泼泼泼，左上半圆七七七。"
    },
    {
      title: "平舌音 vs 翘舌音",
      badge: "一二年级常考",
      chant: "平舌音 z c s（舌尖抵住下齿背）；翘舌音 zh ch sh r（舌尖轻轻向上翘）。",
      example: "对比读：四（sì）和十（shí）、栽树（zāi）和摘花（zhāi）、草地（cǎo）和吵闹（chǎo）。",
      speak: "对比朗读：四和十，栽树和摘花，草地和吵闹。"
    },
    {
      title: "前鼻音 vs 后鼻音",
      badge: "听写重灾区",
      chant: "前鼻音 an en in un ün（舌尖抵上齿龈）；后鼻音 ang eng ing ong（舌根后缩抬起）。",
      example: "对比读：金鱼（jīn）和京剧（jīng）、森林（lín）和铃声（líng）、真心（zhēn）和风筝（zhēng）。",
      speak: "对比朗读：金鱼和京剧，森林和铃声，真心和风筝。"
    }
  ]
};
