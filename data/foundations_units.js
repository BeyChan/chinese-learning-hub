// 北云学堂 · 1–6 年级单元同步字词补全库（精准补齐所有空缺单元的多音字、易错形近字/同音字与高频成语）
(function () {
  window.CHINESE_DATA = window.CHINESE_DATA || {};
  const F = window.CHINESE_DATA.foundations;
  if (!F) return;

  // ==================== 1. 高频多音字补全（六年级课内高频必考，补齐全部空缺单元） ====================
  const EXTRA_POLYPHONES = [
    {
      char: "绷",
      grades: [6],
      term: 1,
      unit: 7,
      readings: [
        { pinyin: "bēng", meaning: "拉紧、包扎", words: "绷带、绷紧、绷直" },
        { pinyin: "běng", meaning: "板着（脸）、勉强忍住", words: "绷着脸、绷不住" }
      ],
      tip: "《狼牙山五壮士》考点：“绷着脸”读三声 běng，“绷紧、绷带”读一声 bēng。"
    },
    {
      char: "铺",
      grades: [6],
      term: 2,
      unit: 1,
      readings: [
        { pinyin: "pū", meaning: "把东西展开或摊平", words: "铺路、铺天盖地、铺床" },
        { pinyin: "pù", meaning: "商店、床铺", words: "店铺、杂货铺、当铺、床铺" }
      ],
      tip: "六下《北京的春节》高频字：指“商店、床铺”读四声 pù；作动词“展开”读一声 pū。"
    },
    {
      char: "咽",
      grades: [6],
      term: 2,
      unit: 1,
      readings: [
        { pinyin: "yàn", meaning: "吞下", words: "咽唾沫、狼吞虎咽、吞咽" },
        { pinyin: "yè", meaning: "声音因悲伤阻塞", words: "哽咽、呜咽" },
        { pinyin: "yān", meaning: "咽喉", words: "咽喉、咽炎" }
      ],
      tip: "六下《腊八粥》必考：“咽唾沫”读 yàn，“呜咽、哽咽”读 yè，“咽喉”读 yān。"
    },
    {
      char: "畜",
      grades: [6],
      term: 2,
      unit: 2,
      readings: [
        { pinyin: "chù", meaning: "家养的禽兽（名词）", words: "牲畜、家畜、耕畜" },
        { pinyin: "xù", meaning: "饲养禽兽（动词）", words: "畜牧、畜养、畜产" }
      ],
      tip: "六下《鲁滨逊漂流记》考点：作名词“牲畜”读 chù；作动词“畜养、畜牧”读 xù。"
    },
    {
      char: "劲",
      grades: [6],
      term: 2,
      unit: 4,
      readings: [
        { pinyin: "jìng", meaning: "坚强有力（多用于书面语）", words: "强劲、苍劲、劲敌、疾风知劲草" },
        { pinyin: "jìn", meaning: "力气、精神", words: "使劲、干劲、起劲、费劲" }
      ],
      tip: "六下《竹石》考点：“任尔东西南北风”形容坚强有力读 jìng（苍劲、强劲）；日常口语力气读 jìn。"
    },
    {
      char: "藏",
      grades: [5, 6],
      term: 2,
      unit: 2,
      readings: [
        { pinyin: "cáng", meaning: "躲藏、收存", words: "躲藏、收藏、藏身、深藏不露" },
        { pinyin: "zàng", meaning: "储存大量东西的地方、西藏", words: "宝藏、矿藏、西藏、藏族" }
      ],
      tip: "指“宝藏、矿藏、西藏”时读 zàng；表“躲藏、隐藏”读 cáng。"
    },
    {
      char: "缝",
      grades: [5, 6],
      term: 1,
      unit: 7,
      readings: [
        { pinyin: "féng", meaning: "用针线连缀（动词）", words: "缝补、缝纫、裁缝" },
        { pinyin: "fèng", meaning: "空隙、裂口（名词）", words: "缝隙、石缝、门缝、天衣无缝" }
      ],
      tip: "表动作“缝衣服”读二声 féng；表名词“裂缝、门缝”读四声 fèng。"
    },
    {
      char: "模",
      grades: [4, 5, 6],
      term: 2,
      unit: 4,
      readings: [
        { pinyin: "mó", meaning: "榜样、仿效、规范", words: "模范、模仿、模型、模糊" },
        { pinyin: "mú", meaning: "模具、样子", words: "模样、一模一样、装模作样、模具" }
      ],
      tip: "只在“模样、模具、一模一样、装模作样”中读 mú，其余多读 mó。"
    }
  ];

  // ==================== 2. 易错形近字与同音字补全（补齐 1–6 年级全部 31 个空缺单元） ====================
  const EXTRA_CONFUSABLES = [
    // 一年级下册 U6, U7, U8
    { pair: "无 / 天", grades: [1], term: 2, unit: 6, rule: "“无”第二笔横下是撇和竖弯钩，不出头；“天”下面是“大”。", examples: "无边无际、无人 / 蓝天、天气" },
    { pair: "往 / 住", grades: [1], term: 2, unit: 7, rule: "“往”是双人旁（彳），和行走去向有关；“住”是单人旁（亻），和人居住有关。", examples: "来往、往前走 / 居住、记住" },
    { pair: "吓 / 下", grades: [1], term: 2, unit: 8, rule: "“吓”有口字旁，表示受惊喊叫或恐吓；“下”表方位或动作向下。", examples: "吓一跳、惊吓 / 下雨、楼下" },

    // 二年级下册 U7, U8
    { pair: "植 / 值", grades: [2], term: 2, unit: 7, rule: "“植”是木字旁，和树木栽种有关；“值”是单人旁，和人轮流做事或价值有关。", examples: "植树、植物 / 值日、值得" },
    { pair: "补 / 扑", grades: [2], term: 2, unit: 8, rule: "“补”是衣字旁（衤），原本指修补衣服；“扑”是提手旁（扌），和手的动作有关。", examples: "补课、亡羊补牢 / 扑蝶、扑面而来" },

    // 三年级下册 U4, U5, U7, U8
    { pair: "辨 / 瓣", grades: [3], term: 2, unit: 4, rule: "“辨”中间是点撇，指用心分辨；“瓣”中间是“瓜”，指花瓣、蒜瓣。", examples: "辨认、分辨 / 花瓣、豆瓣" },
    { pair: "壮 / 状", grades: [3], term: 2, unit: 5, rule: "“壮”右边是“士”，指强壮雄伟；“状”右边是“犬”，指形状、奖状。", examples: "壮观、强壮 / 形状、状况" },
    { pair: "幻 / 幼", grades: [3], term: 2, unit: 7, rule: "“幻”右边是横折钩，指虚幻变幻；“幼”右边是“力”，指年幼幼小。", examples: "幻想、变幻 / 幼小、幼儿园" },
    { pair: "厉 / 历", grades: [3], term: 2, unit: 8, rule: "“厉”厂里是“万”，指严格猛烈；“历”厂里是“力”，指经历、日历。", examples: "厉害、严厉 / 历史、经历" },

    // 四年级下册 U3, U4, U5, U6, U7, U8
    { pair: "漫 / 慢", grades: [4], term: 2, unit: 3, rule: "“漫”是三点水，指水满溢或无边际；“慢”是竖心旁，指速度慢、态度傲慢。", examples: "漫步、漫山遍野 / 缓慢、傲慢" },
    { pair: "侍 / 待", grades: [4], term: 2, unit: 4, rule: "“侍”是单人旁，指侍候服侍；“待”是双人旁，指等待、对待。", examples: "侍候、侍奉 / 等待、招待" },
    { pair: "镶 / 壤", grades: [4], term: 2, unit: 5, rule: "“镶”是金字旁，指把物体嵌进另一物体边缘；“壤”是提土旁，指泥土。", examples: "镶嵌、镶金边 / 土壤、天壤之别" },
    { pair: "炕 / 坑", grades: [4], term: 2, unit: 6, rule: "“炕”是火字旁，指北方烧火取暖的土炕；“坑”是提土旁，指洼下去的土坑。", examples: "土炕、热炕头 / 水坑、坑坑洼洼" },
    { pair: "遣 / 遗", grades: [4], term: 2, unit: 7, rule: "“遣”中间像“中+一+口+口”，指派遣、消遣；“遗”里面是“贵”，指遗留、遗憾。", examples: "派遣、调兵遣将 / 遗憾、不遗余力" },
    { pair: "拆 / 折", grades: [4], term: 2, unit: 8, rule: "“拆”右边是“斥”（有一点），指拆开；“折”右边是“斤”（无点），指折断、折叠。", examples: "拆除、拆信 / 折纸、百折不挠" },

    // 五年级下册 U3, U4, U5, U6, U7, U8
    { pair: "诣 / 脂", grades: [5], term: 2, unit: 3, rule: "“诣”是言字旁，指学业达到的造诣或拜访；“脂”是月字旁，指油脂、胭脂。", examples: "造诣、苦心孤诣 / 脂肪、油脂" },
    { pair: "炼 / 练", grades: [5], term: 2, unit: 4, rule: "“炼”是火字旁，指用火烧制或锤炼；“练”是绞丝旁，指反复练习、熟练。", examples: "锻炼、提炼 / 练习、熟练" },
    { pair: "障 / 彰", grades: [5], term: 2, unit: 5, rule: "“障”是双耳旁（阝），指阻挡或保障；“彰”右边是三撇（彡），指显著、表彰。", examples: "障碍、保障 / 表彰、相得益彰" },
    { pair: "赢 / 羸", grades: [5], term: 2, unit: 6, rule: "“赢”下方中间是“贝”，指获胜盈利；“羸”下方中间是“羊”，指瘦弱。", examples: "赢得、输赢 / 羸弱" },
    { pair: "驰 / 弛", grades: [5], term: 2, unit: 7, rule: "“驰”是马字旁，指车马奔跑或向往；“弛”是弓字旁，指弓弦放松、松弛。", examples: "飞驰、心驰神往 / 松弛、张弛有度" },
    { pair: "梁 / 粱", grades: [5], term: 2, unit: 8, rule: "“梁”下是“木”，指桥梁、房梁；“粱”下是“米”，指高粱、黄粱一梦。", examples: "桥梁、栋梁 / 高粱、黄粱美梦" },

    // 六年级上册 U1, U2
    { pair: "缀 / 辍", grades: [6], term: 1, unit: 1, rule: "“缀”是绞丝旁，指缝合、点缀；“辍”是车字旁，指中途停止。", examples: "点缀、连缀 / 辍学、笔耕不辍" },
    { pair: "悬 / 县", grades: [6], term: 1, unit: 2, rule: "“悬”下面有“心”，指挂在空中或牵挂；“县”是行政区划，无心字底。", examples: "悬崖、心悬一线 / 县城、知县" },

    // 六年级下册 U1..U8
    { pair: "宵 / 霄", grades: [6], term: 2, unit: 1, rule: "“宵”是宝盖头，指夜晚；“霄”是雨字头，指云霄、天空。", examples: "元宵、通宵达旦 / 云霄、九霄云外" },
    { pair: "籍 / 藉", grades: [6], term: 2, unit: 2, rule: "“籍”是竹字头，指书籍、户籍；“藉”是草字头，指慰藉、狼藉。", examples: "书籍、国籍 / 慰藉、一片狼藉" },
    { pair: "蒸 / 睁", grades: [6], term: 2, unit: 3, rule: "“蒸”有草字头和四点底，指水汽上升；“睁”是目字旁，指张开眼睛。", examples: "蒸发、蒸蒸日上 / 睁眼、眼睁睁" },
    { pair: "峻 / 俊", grades: [6], term: 2, unit: 4, rule: "“峻”是山字旁，指山高陡峭或严厉；“俊”是单人旁，指相貌清秀或才智出众。", examples: "严峻、崇山峻岭 / 俊俏、英俊" },
    { pair: "辩 / 辨", grades: [6], term: 2, unit: 5, rule: "“辩”中间是“言”，指用言语争论辩解；“辨”中间是点撇，指分辨辨别。", examples: "辩论、两小儿辩日 / 分辨、明辨是非" },
    { pair: "栽 / 裁 / 载", grades: [6], term: 2, unit: 6, rule: "“栽”下是木（栽树）；“裁”下是衣（裁剪）；“载”下是车（装载、记载）。", examples: "栽种、栽培 / 裁剪、裁判 / 装载、千载难逢" },
    { pair: "噪 / 燥 / 躁", grades: [6], term: 2, unit: 7, rule: "口多为“噪”（声音吵）；火烤为“燥”（缺水干）；跺脚为“躁”（心急躁）。", examples: "噪音、名噪一时 / 干燥、枯燥 / 急躁、戒骄戒躁" },
    { pair: "署 / 暑", grades: [6], term: 2, unit: 8, rule: "“署”上是四字头，指办公机关或签名；“暑”上是日字头，指炎热天气。", examples: "署名、部署 / 暑假、酷暑" }
  ];

  // ==================== 3. 高频成语/四字词补全（补齐 1/2/6 年级全部 19 个空缺单元） ====================
  const EXTRA_IDIOMS = [
    // 一年级上册 U7, U8
    { word: "一心一意", grades: [1], term: 1, unit: 7, type: "ABAC式四字词", meaning: "心思非常专一，没有杂念。", usage: "上课时，我们要一心一意听老师讲课。" },
    { word: "大公无私", grades: [1], term: 1, unit: 8, type: "品德四字词", meaning: "办事公正，完全不谋私利。", usage: "班长做事大公无私，大家都非常佩服他。" },
    // 一年级下册 U1..U8（统编一下语文园地高频积累）
    { word: "泉水叮咚", grades: [1], term: 2, unit: 1, type: "描写春天", meaning: "山间泉水流动发出清脆悦耳的响声。", usage: "春天来了，山谷里泉水叮咚，百花盛开。" },
    { word: "万里无云", grades: [1], term: 2, unit: 2, type: "描写天气", meaning: "湛蓝的天空没有一丝云彩，形容天气非常晴朗。", usage: "今天万里无云，正是去公园春游的好日子。" },
    { word: "助人为乐", grades: [1], term: 2, unit: 3, type: "品德四字词", meaning: "把帮助别人当作最大的快乐。", usage: "小明是个助人为乐的好孩子，经常帮同学整理书桌。" },
    { word: "欢声笑语", grades: [1], term: 2, unit: 4, type: "描写气氛", meaning: "欢乐的说笑声充满四周。", usage: "节日里，家家户户都传出阵阵欢声笑语。" },
    { word: "蜻蜓点水", grades: [1], term: 2, unit: 5, type: "动物现象", meaning: "蜻蜓在水面轻轻一点就飞起，也比喻做事不够深入。", usage: "荷塘上，几只红蜻蜓正忙着蜻蜓点水呢。" },
    { word: "电闪雷鸣", grades: [1], term: 2, unit: 6, type: "描写天气", meaning: "闪电划破天空，雷声轰隆作响，形容夏雨猛烈。", usage: "午后突然电闪雷鸣，紧接着下起了倾盆大雨。" },
    { word: "一干二净", grades: [1], term: 2, unit: 7, type: "数字成语", meaning: "一点儿不剩，十分干净彻底。", usage: "大家齐心协力，很快把教室打扫得一干二净。" },
    { word: "自食其力", grades: [1], term: 2, unit: 8, type: "成长励志", meaning: "依靠自己的劳动来生活、完成事情。", usage: "小白兔辛勤种白菜，学会了自食其力。" },

    // 二年级下册 U7, U8
    { word: "生机勃勃", grades: [2], term: 2, unit: 7, type: "ABCC式成语", meaning: "形容自然界充满生命力，或社会生活活跃。", usage: "春雨过后，田野里的庄稼长得生机勃勃。" },
    { word: "绚丽多彩", grades: [2], term: 2, unit: 8, type: "描写色彩", meaning: "色彩极其丰富、灿烂美丽。", usage: "清晨的霞光把天边染得绚丽多彩。" },

    // 六年级下册 U2..U8（统编六下课内必考成语）
    { word: "焉知非福", grades: [6], term: 2, unit: 2, type: "哲理成语", meaning: "怎么知道这不是一件好事呢？比喻坏事在一定条件下可变成好事。", usage: "这次比赛失利让他找到了薄弱环节，塞翁失马，焉知非福。" },
    { word: "翻箱倒柜", grades: [6], term: 2, unit: 3, type: "动作描写", meaning: "把箱子柜子都翻倒过来，形容彻底翻检搜寻。", usage: "为了找那张珍贵的老照片，爷爷在书房里翻箱倒柜找了半天。" },
    { word: "死得其所", grades: [6], term: 2, unit: 4, type: "革命精神", meaning: "死得有价值、有意义。", usage: "《为人民服务》中指出，为人民利益而死，就是死得其所。" },
    { word: "追根求源", grades: [6], term: 2, unit: 5, type: "科学精神", meaning: "追溯事物发生的根源，探求本质规律。", usage: "科学家善于从细微现象中追根求源，最终发现真理。" },
    { word: "桃李满门", grades: [6], term: 2, unit: 6, type: "尊师重教", meaning: "比喻老师培养出的优秀学生非常多。", usage: "从教三十年的王老师桃李满门，毕业季收到了无数祝福。" },
    { word: "温故知新", grades: [6], term: 2, unit: 7, type: "学习方法", meaning: "温习学过的旧知识，就能获得新的理解和体会。", usage: "小学毕业总复习讲究温故知新，把零散知识织成体系。" },
    { word: "学以致用", grades: [6], term: 2, unit: 8, type: "治学精神", meaning: "为了实际应用而学习，把书本知识落到实践中。", usage: "学习语文贵在学以致用，在阅读和写作中不断锤炼表达。" }
  ];

  F.polyphones.push(...EXTRA_POLYPHONES);
  F.confusables.push(...EXTRA_CONFUSABLES);
  F.idioms.push(...EXTRA_IDIOMS);
})();
