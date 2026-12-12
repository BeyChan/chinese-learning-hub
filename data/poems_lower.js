// 部编版小学 1–3 年级必背古诗词补全库（与 poems.js 合并后覆盖一至三年级全部课文与语文园地古诗词）
(function () {
  window.CHINESE_DATA = window.CHINESE_DATA || {};
  window.CHINESE_DATA.poems = window.CHINESE_DATA.poems || [];

  const LOWER_POEMS = [
    // ==================== 一年级补全（7 首，合计 13 首） ====================
    {
      id: "p105",
      grade: 1,
      title: "画",
      dynasty: "唐",
      author: "王维（传）",
      lines: [
        { text: "远看山有色，", pinyin: "yuǎn kàn shān yǒu sè，" },
        { text: "近听水无声。", pinyin: "jìn tīng shuǐ wú shēng。" },
        { text: "春去花还在，", pinyin: "chūn qù huā hái zài，" },
        { text: "人来鸟不惊。", pinyin: "rén lái niǎo bù jīng。" }
      ],
      notes: "【色】颜色。【惊】惊动、受惊。",
      theme: "一首巧妙的谜语诗，通过山、水、花、鸟的静态特征，形象写出“画”的特点。",
      blankLineIndex: 2,
      blankAnswer: "春去花还在",
      examPoint: "反义词积累：远—近、有—无、去—来。"
    },
    {
      id: "p106",
      grade: 1,
      title: "古朗月行（节选）",
      dynasty: "唐",
      author: "李白",
      lines: [
        { text: "小时不识月，", pinyin: "xiǎo shí bù shí yuè，" },
        { text: "呼作白玉盘。", pinyin: "hū zuò bái yù pán。" },
        { text: "又疑瑶台镜，", pinyin: "yòu yí yáo tái jìng，" },
        { text: "飞在青云端。", pinyin: "fēi zài qīng yún duān。" }
      ],
      notes: "【呼作】叫作。【疑】怀疑、以为。【瑶台】传说中神仙居住的地方。",
      theme: "回忆童年把圆月想象成白玉盘、瑶台镜的天真想法，充满童趣与奇特想象。",
      blankLineIndex: 1,
      blankAnswer: "呼作白玉盘",
      examPoint: "比喻考点：诗人把月亮比作“白玉盘”和“瑶台镜”。"
    },
    {
      id: "p107",
      grade: 1,
      title: "风",
      dynasty: "唐",
      author: "李峤",
      lines: [
        { text: "解落三秋叶，", pinyin: "jiě luò sān qiū yè，" },
        { text: "能开二月花。", pinyin: "néng kāi èr yuè huā。" },
        { text: "过江千尺浪，", pinyin: "guò jiāng qiān chǐ làng，" },
        { text: "入竹万竿斜。", pinyin: "rù zhú wàn gān xié。" }
      ],
      notes: "【解】能够、懂得。【三秋】秋季。【斜】倾斜。",
      theme: "全诗不着一个“风”字，却借落叶、开花、起浪、斜竹写出风的神奇力量。",
      blankLineIndex: 2,
      blankAnswer: "过江千尺浪",
      examPoint: "数字词与想象：三秋、二月、千尺、万竿，展现风在不同季节和场景中的威力。"
    },
    {
      id: "p108",
      grade: 1,
      title: "赠汪伦",
      dynasty: "唐",
      author: "李白",
      lines: [
        { text: "李白乘舟将欲行，", pinyin: "lǐ bái chéng zhōu jiāng yù xíng，" },
        { text: "忽闻岸上踏歌声。", pinyin: "hū wén àn shàng tà gē shēng。" },
        { text: "桃花潭水深千尺，", pinyin: "táo huā tán shuǐ shēn qiān chǐ，" },
        { text: "不及汪伦送我情。", pinyin: "bù jí wāng lún sòng wǒ qíng。" }
      ],
      notes: "【欲】将要。【踏歌】一边用脚打节拍一边唱歌。【不及】比不上。",
      theme: "写汪伦踏歌相送的动人情景，用桃花潭水深千尺衬托两人真挚深厚的友情。",
      blankLineIndex: 3,
      blankAnswer: "不及汪伦送我情",
      examPoint: "经典送别诗：后两句用夸张和对比表现深厚友谊。"
    },
    {
      id: "p109",
      grade: 1,
      title: "寻隐者不遇",
      dynasty: "唐",
      author: "贾岛",
      lines: [
        { text: "松下问童子，", pinyin: "sōng xià wèn tóng zǐ，" },
        { text: "言师采药去。", pinyin: "yán shī cǎi yào qù。" },
        { text: "只在此山中，", pinyin: "zhǐ zài cǐ shān zhōng，" },
        { text: "云深不知处。", pinyin: "yún shēn bù zhī chù。" }
      ],
      notes: "【隐者】隐居山林的人。【言】说。【处】地方。",
      theme: "通过与童子的简短问答，写出寻访隐者未果的淡淡怅惘，烘托出隐者高洁超脱的形象。",
      blankLineIndex: 3,
      blankAnswer: "云深不知处",
      examPoint: "寓问于答：全诗只有 20 个字，却包含三次问答。"
    },
    {
      id: "p110",
      grade: 1,
      title: "小池",
      dynasty: "宋",
      author: "杨万里",
      lines: [
        { text: "泉眼无声惜细流，", pinyin: "quán yǎn wú shēng xī xì liú，" },
        { text: "树阴照水爱晴柔。", pinyin: "shù yīn zhào shuǐ ài qíng róu。" },
        { text: "小荷才露尖尖角，", pinyin: "xiǎo hé cái lù jiān jiān jiǎo，" },
        { text: "早有蜻蜓立上头。", pinyin: "zǎo yǒu qīng tíng lì shàng tóu。" }
      ],
      notes: "【泉眼】泉水涌出的小口。【惜】爱惜。【晴柔】晴天柔和的风光。",
      theme: "细腻描绘初夏小池泉水、树阴、嫩荷与蜻蜓相映成趣的画面，充满生机与诗意。",
      blankLineIndex: 2,
      blankAnswer: "小荷才露尖尖角",
      examPoint: "“才”与“早”前后呼应，写出初夏小荷初展、蜻蜓敏锐飞来的灵动瞬间。"
    },
    {
      id: "p111",
      grade: 1,
      title: "画鸡",
      dynasty: "明",
      author: "唐寅",
      lines: [
        { text: "头上红冠不用裁，", pinyin: "tóu shàng hóng guān bú yòng cái，" },
        { text: "满身雪白走将来。", pinyin: "mǎn shēn xuě bái zǒu jiāng lái。" },
        { text: "平生不敢轻言语，", pinyin: "píng shēng bù gǎn qīng yán yǔ，" },
        { text: "一叫千门万户开。", pinyin: "yí jiào qiān mén wàn hù kāi。" }
      ],
      notes: "【裁】裁剪。【平生】平素、平时。【轻言语】随便开口说话。",
      theme: "描绘大公鸡威武美丽的外形和司晨报晓的本领，赞美它守时敬业的精神。",
      blankLineIndex: 3,
      blankAnswer: "一叫千门万户开",
      examPoint: "色彩对比“红冠”与“雪白”；多音字“冠”在“红冠”中读 guān。"
    },

    // ==================== 二年级补全（8 首，合计 14 首） ====================
    {
      id: "p205",
      grade: 2,
      title: "小儿垂钓",
      dynasty: "唐",
      author: "胡令能",
      lines: [
        { text: "蓬头稚子学垂纶，", pinyin: "péng tóu zhì zǐ xué chuí lún，" },
        { text: "侧坐莓苔草映身。", pinyin: "cè zuò méi tái cǎo yìng shēn。" },
        { text: "路人借问遥招手，", pinyin: "lù rén jiè wèn yáo zhāo shǒu，" },
        { text: "怕得鱼惊不应人。", pinyin: "pà dé yú jīng bù yìng rén。" }
      ],
      notes: "【稚子】小孩。【垂纶】钓鱼。【借问】打听问路。【应】答应、回应。",
      theme: "刻画孩童专心致志钓鱼、生怕惊跑鱼儿而远远招手不作声的纯真可爱神态。",
      blankLineIndex: 3,
      blankAnswer: "怕得鱼惊不应人",
      examPoint: "多音字考点：“应”在“不应人”中读 yìng（回应）。"
    },
    {
      id: "p206",
      grade: 2,
      title: "江雪",
      dynasty: "唐",
      author: "柳宗元",
      lines: [
        { text: "千山鸟飞绝，", pinyin: "qiān shān niǎo fēi jué，" },
        { text: "万径人踪灭。", pinyin: "wàn jìng rén zōng miè。" },
        { text: "孤舟蓑笠翁，", pinyin: "gū zhōu suō lì wēng，" },
        { text: "独钓寒江雪。", pinyin: "dú diào hán jiāng xuě。" }
      ],
      notes: "【绝】没有、绝迹。【径】小路。【蓑笠】蓑衣和斗笠。",
      theme: "描绘大雪覆盖千山万径、渔翁独钓寒江的孤寂清冷画面，展现诗人清高孤傲的心境。",
      blankLineIndex: 3,
      blankAnswer: "独钓寒江雪",
      examPoint: "描写冬天雪景的经典名诗；注意“蓑”“笠”的写法。"
    },
    {
      id: "p207",
      grade: 2,
      title: "夜宿山寺",
      dynasty: "唐",
      author: "李白",
      lines: [
        { text: "危楼高百尺，", pinyin: "wēi lóu gāo bǎi chǐ，" },
        { text: "手可摘星辰。", pinyin: "shǒu kě zhāi xīng chén。" },
        { text: "不敢高声语，", pinyin: "bù gǎn gāo shēng yǔ，" },
        { text: "恐惊天上人。", pinyin: "kǒng jīng tiān shàng rén。" }
      ],
      notes: "【危楼】高楼（不是危险的楼！）。【语】说话。【恐】生怕、担心。",
      theme: "运用极度夸张的手法，表现山顶寺楼高耸入云的奇特景象。",
      blankLineIndex: 1,
      blankAnswer: "手可摘星辰",
      examPoint: "高频易错词：“危楼”指“高楼”，不是“危险的楼”。"
    },
    {
      id: "p208",
      grade: 2,
      title: "敕勒歌",
      dynasty: "北朝民歌",
      author: "佚名",
      lines: [
        { text: "敕勒川，阴山下，", pinyin: "chì lè chuān，yīn shān xià，" },
        { text: "天似穹庐，笼盖四野。", pinyin: "tiān sì qióng lú，lǒng gài sì yě。" },
        { text: "天苍苍，野茫茫，", pinyin: "tiān cāng cāng，yě máng máng，" },
        { text: "风吹草低见牛羊。", pinyin: "fēng chuī cǎo dī xiàn niú yáng。" }
      ],
      notes: "【穹庐】游牧民族住的圆顶毡帐。【笼盖】笼罩。【见】同“现”，显现（读 xiàn）。",
      theme: "歌咏北国草原辽阔壮美、水草丰茂、牛羊成群的迷人风光。",
      blankLineIndex: 3,
      blankAnswer: "风吹草低见牛羊",
      examPoint: "必考读音：“见”在“见牛羊”中读 xiàn（显现），不读 jiàn！"
    },
    {
      id: "p209",
      grade: 2,
      title: "赋得古原草送别（节选）",
      dynasty: "唐",
      author: "白居易",
      lines: [
        { text: "离离原上草，", pinyin: "lí lí yuán shàng cǎo，" },
        { text: "一岁一枯荣。", pinyin: "yí suì yì kū róng。" },
        { text: "野火烧不尽，", pinyin: "yě huǒ shāo bú jìn，" },
        { text: "春风吹又生。", pinyin: "chūn fēng chuī yòu shēng。" }
      ],
      notes: "【离离】青草茂盛的样子。【岁】年。【枯荣】枯萎和茂盛。",
      theme: "赞美原野小草经历烈火寒冬依然生生不息的顽强生命力。",
      blankLineIndex: 3,
      blankAnswer: "春风吹又生",
      examPoint: "反义词“枯—荣”；常用来赞美顽强不屈的生命力。"
    },
    {
      id: "p210",
      grade: 2,
      title: "绝句（两个黄鹂鸣翠柳）",
      dynasty: "唐",
      author: "杜甫",
      lines: [
        { text: "两个黄鹂鸣翠柳，", pinyin: "liǎng gè huáng lí míng cuì liǔ，" },
        { text: "一行白鹭上青天。", pinyin: "yì háng bái lù shàng qīng tiān。" },
        { text: "窗含西岭千秋雪，", pinyin: "chuāng hán xī lǐng qiān qiū xuě，" },
        { text: "门泊东吴万里船。", pinyin: "mén bó dōng wú wàn lǐ chuán。" }
      ],
      notes: "【含】包含，像画框一样镶嵌着。【泊】停靠（读 bó）。",
      theme: "一幅有声有色的草堂春景图，表达诗人安居草堂时愉悦舒畅的心情。",
      blankLineIndex: 2,
      blankAnswer: "窗含西岭千秋雪",
      examPoint: "四种色彩词：黄、翠、白、青；多音字“行”读 háng，“泊”读 bó。"
    },
    {
      id: "p211",
      grade: 2,
      title: "悯农（其一）",
      dynasty: "唐",
      author: "李绅",
      lines: [
        { text: "春种一粒粟，", pinyin: "chūn zhòng yí lì sù，" },
        { text: "秋收万颗子。", pinyin: "qiū shōu wàn kē zǐ。" },
        { text: "四海无闲田，", pinyin: "sì hǎi wú xián tián，" },
        { text: "农夫犹饿死。", pinyin: "nóng fū yóu è sǐ。" }
      ],
      notes: "【粟】小米，泛指谷粒。【四海】普天下。【犹】仍然。",
      theme: "通过丰收与饿死的强烈对比，深刻揭露封建剥削的残酷，寄托对农民的深切同情。",
      blankLineIndex: 1,
      blankAnswer: "秋收万颗子",
      examPoint: "多音字“种”在“春种”中读 zhòng；数量对比“一粒”与“万颗”。"
    },
    {
      id: "p212",
      grade: 2,
      title: "舟夜书所见",
      dynasty: "清",
      author: "查慎行",
      lines: [
        { text: "月黑见渔灯，", pinyin: "yuè hēi jiàn yú dēng，" },
        { text: "孤光一点萤。", pinyin: "gū guāng yì diǎn yíng。" },
        { text: "微微风簇浪，", pinyin: "wēi wēi fēng cù làng，" },
        { text: "散作满河星。", pinyin: "sàn zuò mǎn hé xīng。" }
      ],
      notes: "【月黑】没有月亮的黑夜。【簇】拥起、聚起。",
      theme: "细致捕捉黑夜河面上渔灯倒影由一点萤火化作满河繁星的奇妙变化，充满诗情画意。",
      blankLineIndex: 3,
      blankAnswer: "散作满河星",
      examPoint: "比喻变化：风起前渔灯像“一点萤”，微风起浪后像“满河星”。"
    },

    // ==================== 三年级补全（12 首，合计 18 首） ====================
    {
      id: "p305",
      grade: 3,
      title: "所见",
      dynasty: "清",
      author: "袁枚",
      lines: [
        { text: "牧童骑黄牛，", pinyin: "mù tóng qí huáng niú，" },
        { text: "歌声振林樾。", pinyin: "gē shēng zhèn lín yuè。" },
        { text: "意欲捕鸣蝉，", pinyin: "yì yù bǔ míng chán，" },
        { text: "忽然闭口立。", pinyin: "hū rán bì kǒu lì。" }
      ],
      notes: "【振】震荡、回荡。【林樾】道旁成荫的树林。【意欲】心里想要。",
      theme: "生动刻画小牧童放声高歌、忽又闭口静立准备捕蝉的天真活泼形象。",
      blankLineIndex: 2,
      blankAnswer: "意欲捕鸣蝉",
      examPoint: "一动一静对比：“歌声振林樾”写动态欢快，“忽然闭口立”写屏息专注。"
    },
    {
      id: "p306",
      grade: 3,
      title: "夜书所见",
      dynasty: "宋",
      author: "叶绍翁",
      lines: [
        { text: "萧萧梧叶送寒声，", pinyin: "xiāo xiāo wú yè sòng hán shēng，" },
        { text: "江上秋风动客情。", pinyin: "jiāng shàng qiū fēng dòng kè qíng。" },
        { text: "知有儿童挑促织，", pinyin: "zhī yǒu ér tóng tiǎo cù zhī，" },
        { text: "夜深篱落一灯明。", pinyin: "yè shēn lí luò yì dēng míng。" }
      ],
      notes: "【萧萧】风吹梧桐叶的声音。【挑】用细长物件拨弄（读 tiǎo）。【促织】蟋蟀。【篱落】篱笆。",
      theme: "秋风寒夜里，诗人听梧叶作响、见篱落灯光猜想孩童捉蟋蟀，勾起浓浓的思乡之情。",
      blankLineIndex: 2,
      blankAnswer: "知有儿童挑促织",
      examPoint: "高频读音与词义：“挑”读 tiǎo，“促织”指蟋蟀。"
    },
    {
      id: "p307",
      grade: 3,
      title: "望洞庭",
      dynasty: "唐",
      author: "刘禹锡",
      lines: [
        { text: "湖光秋月两相和，", pinyin: "hú guāng qiū yuè liǎng xiāng hé，" },
        { text: "潭面无风镜未磨。", pinyin: "tán miàn wú fēng jìng wèi mó。" },
        { text: "遥望洞庭山水翠，", pinyin: "yáo wàng dòng tíng shān shuǐ cuì，" },
        { text: "白银盘里一青螺。", pinyin: "bái yín pán lǐ yì qīng luó。" }
      ],
      notes: "【和】和谐。【镜未磨】未经打磨的铜镜，形容水面朦胧平静。【青螺】比喻洞庭湖中的君山。",
      theme: "巧用比喻描绘秋夜月光下洞庭湖宁静秀美的湖光山色，抒发对自然奇景的赞叹。",
      blankLineIndex: 3,
      blankAnswer: "白银盘里一青螺",
      examPoint: "两处绝妙比喻：湖面比作“未磨铜镜/白银盘”，君山比作“青螺”。"
    },
    {
      id: "p308",
      grade: 3,
      title: "早发白帝城",
      dynasty: "唐",
      author: "李白",
      lines: [
        { text: "朝辞白帝彩云间，", pinyin: "zhāo cí bái dì cǎi yún jiān，" },
        { text: "千里江陵一日还。", pinyin: "qiān lǐ jiāng líng yí rì huán。" },
        { text: "两岸猿声啼不住，", pinyin: "liǎng àn yuán shēng tí bú zhù，" },
        { text: "轻舟已过万重山。", pinyin: "qīng zhōu yǐ guò wàn chóng shān。" }
      ],
      notes: "【朝】早晨（读 zhāo）。【辞】告别。【还】返回。",
      theme: "以轻快明丽的笔调写顺流疾驶的江行体验，抒发诗人遇赦东归的无比喜悦心情。",
      blankLineIndex: 3,
      blankAnswer: "轻舟已过万重山",
      examPoint: "多音字考点：“朝”读 zhāo，“还”读 huán，“重”读 chóng。"
    },
    {
      id: "p309",
      grade: 3,
      title: "采莲曲",
      dynasty: "唐",
      author: "王昌龄",
      lines: [
        { text: "荷叶罗裙一色裁，", pinyin: "hé yè luó qún yí sè cái，" },
        { text: "芙蓉向脸两边开。", pinyin: "fú róng xiàng liǎn liǎng biān kāi。" },
        { text: "乱入池中看不见，", pinyin: "luàn rù chí zhōng kàn bú jiàn，" },
        { text: "闻歌始觉有人来。", pinyin: "wén gē shǐ jué yǒu rén lái。" }
      ],
      notes: "【罗裙】丝绸裙子。【芙蓉】荷花。【始觉】才察觉。",
      theme: "将采莲少女与碧绿荷叶、粉红荷花融为一体，直到歌声响起才发觉人来，极富画面感与情趣。",
      blankLineIndex: 3,
      blankAnswer: "闻歌始觉有人来",
      examPoint: "人与景融：绿裙混同荷叶，红脸媲美荷花，听歌方知有人。"
    },
    {
      id: "p310",
      grade: 3,
      title: "绝句（迟日江山丽）",
      dynasty: "唐",
      author: "杜甫",
      lines: [
        { text: "迟日江山丽，", pinyin: "chí rì jiāng shān lì，" },
        { text: "春风花草香。", pinyin: "chūn fēng huā cǎo xiāng。" },
        { text: "泥融飞燕子，", pinyin: "ní róng fēi yàn zǐ，" },
        { text: "沙暖睡鸳鸯。", pinyin: "shā nuǎn shuì yuān yāng。" }
      ],
      notes: "【迟日】春日（春天白天渐长）。【泥融】冻土融化，泥土变得湿润松软。",
      theme: "从视觉、嗅觉、动静结合多角度勾勒明媚温暖的春日画卷，洋溢生机与宁静之美。",
      blankLineIndex: 2,
      blankAnswer: "泥融飞燕子",
      examPoint: "动静对比：“飞燕子”写春之动态繁忙，“睡鸳鸯”写春之静态慵懒。"
    },
    {
      id: "p311",
      grade: 3,
      title: "三衢道中",
      dynasty: "宋",
      author: "曾几",
      lines: [
        { text: "梅子黄时日日晴，", pinyin: "méi zǐ huáng shí rì rì qíng，" },
        { text: "小溪泛尽却山行。", pinyin: "xiǎo xī fàn jìn què shān xíng。" },
        { text: "绿阴不减来时路，", pinyin: "lǜ yīn bù jiǎn lái shí lù，" },
        { text: "添得黄鹂四五声。", pinyin: "tiān dé huáng lí sì wǔ shēng。" }
      ],
      notes: "【泛尽】乘小船到小溪的尽头。【却】再、又。【阴】树荫。",
      theme: "写初夏晴日游览三衢山的轻快行程和葱郁山景，流露出诗人愉悦悠闲的游兴。",
      blankLineIndex: 3,
      blankAnswer: "添得黄鹂四五声",
      examPoint: "“却”字意思是“再、又”；全诗写的是初夏（梅子黄时）景色。"
    },
    {
      id: "p312",
      grade: 3,
      title: "忆江南",
      dynasty: "唐",
      author: "白居易",
      lines: [
        { text: "江南好，风景旧曾谙。", pinyin: "jiāng nán hǎo，fēng jǐng jiù céng ān。" },
        { text: "日出江花红胜火，", pinyin: "rì chū jiāng huā hóng shèng huǒ，" },
        { text: "春来江水绿如蓝。", pinyin: "chūn lái jiāng shuǐ lǜ rú lán。" },
        { text: "能不忆江南？", pinyin: "néng bú yì jiāng nán？" }
      ],
      notes: "【旧曾谙】从前曾经熟悉。【蓝】蓝草，一种可以提炼青绿染料的植物。",
      theme: "用“红胜火”“绿如蓝”的浓烈色彩勾勒江南春景，结尾反问饱含对江南的深深眷恋。",
      blankLineIndex: 2,
      blankAnswer: "春来江水绿如蓝",
      examPoint: "词牌名是“忆江南”；“蓝”指蓝草，不是蓝色；结尾是反问句。"
    },
    {
      id: "p313",
      grade: 3,
      title: "清明",
      dynasty: "唐",
      author: "杜牧",
      lines: [
        { text: "清明时节雨纷纷，", pinyin: "qīng míng shí jié yǔ fēn fēn，" },
        { text: "路上行人欲断魂。", pinyin: "lù shàng xíng rén yù duàn hún。" },
        { text: "借问酒家何处有？", pinyin: "jiè wèn jiǔ jiā hé chù yǒu？" },
        { text: "牧童遥指杏花村。", pinyin: "mù tóng yáo zhǐ xìng huā cūn。" }
      ],
      notes: "【纷纷】形容春雨绵密不断。【欲断魂】形容极其伤心惆怅。【遥指】远远地指着。",
      theme: "写清明细雨中孤身行人的凄凉惆怅，以及牧童遥指杏花村带来的慰藉与希望。",
      blankLineIndex: 3,
      blankAnswer: "牧童遥指杏花村",
      examPoint: "传统节日考点：清明节习俗（扫墓祭祖、踏青郊游）。"
    },
    {
      id: "p314",
      grade: 3,
      title: "九月九日忆山东兄弟",
      dynasty: "唐",
      author: "王维",
      lines: [
        { text: "独在异乡为异客，", pinyin: "dú zài yì xiāng wéi yì kè，" },
        { text: "每逢佳节倍思亲。", pinyin: "měi féng jiā jié bèi sī qīn。" },
        { text: "遥知兄弟登高处，", pinyin: "yáo zhī xiōng dì dēng gāo chù，" },
        { text: "遍插茱萸少一人。", pinyin: "biàn chā zhū yú shǎo yì rén。" }
      ],
      notes: "【山东】华山以东（王维故乡蒲州）。【佳节】指重阳节。【倍】加倍。【茱萸】一种有香气的植物。",
      theme: "借重阳节登高插茱萸的习俗，抒发游子独居他乡、思念故乡亲人的真挚感情。",
      blankLineIndex: 1,
      blankAnswer: "每逢佳节倍思亲",
      examPoint: "传统节日考点：农历九月初九重阳节（登高、插茱萸、敬老）。"
    },
    {
      id: "p315",
      grade: 3,
      title: "滁州西涧",
      dynasty: "唐",
      author: "韦应物",
      lines: [
        { text: "独怜幽草涧边生，", pinyin: "dú lián yōu cǎo jiàn biān shēng，" },
        { text: "上有黄鹂深树鸣。", pinyin: "shàng yǒu huáng lí shēn shù míng。" },
        { text: "春潮带雨晚来急，", pinyin: "chūn cháo dài yǔ wǎn lái jí，" },
        { text: "野渡无人舟自横。", pinyin: "yě dù wú rén zhōu zì héng。" }
      ],
      notes: "【怜】喜爱。【深树】枝叶茂密的树林。【野渡】郊野的渡口。【横】随意横斜漂浮。",
      theme: "描绘西涧幽静清雅的暮春雨景，流露出诗人恬淡闲适的隐逸情趣。",
      blankLineIndex: 3,
      blankAnswer: "野渡无人舟自横",
      examPoint: "“怜”意思是“喜爱”；“自横”写出无人渡口小船随波悠然横斜的意境。"
    },
    {
      id: "p316",
      grade: 3,
      title: "大林寺桃花",
      dynasty: "唐",
      author: "白居易",
      lines: [
        { text: "人间四月芳菲尽，", pinyin: "rén jiān sì yuè fāng fēi jìn，" },
        { text: "山寺桃花始盛开。", pinyin: "shān sì táo huā shǐ shèng kāi。" },
        { text: "长恨春归无觅处，", pinyin: "cháng hèn chūn guī wú mì chù，" },
        { text: "不知转入此中来。", pinyin: "bù zhī zhuǎn rù cǐ zhōng lái。" }
      ],
      notes: "【芳菲】花草。【尽】凋谢殆尽。【始】才。【觅】寻找。",
      theme: "写暮春时节意外在高山古寺偶遇桃花盛开的惊喜，暗含海拔高气温低、花期较晚的自然现象。",
      blankLineIndex: 1,
      blankAnswer: "山寺桃花始盛开",
      examPoint: "跨学科考点：海拔越高气温越低，所以山寺桃花比山下开得晚。"
    }
  ];

  window.CHINESE_DATA.poems = window.CHINESE_DATA.poems.concat(LOWER_POEMS);
})();
