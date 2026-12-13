// 部编版小学 4–6 年级必背古诗词补全库（与 poems.js 合并后覆盖四至六年级全部课文、语文园地与古代诗词诵读）
(function () {
  window.CHINESE_DATA = window.CHINESE_DATA || {};
  window.CHINESE_DATA.poems = window.CHINESE_DATA.poems || [];

  const UPPER_POEMS = [
    // ==================== 四年级补全（14 首，合计 20 首） ====================
    {
      id: "p418",
      grade: 4,
      term: 1,
      unit: 1,
      title: "浪淘沙（其七）",
      dynasty: "唐",
      author: "刘禹锡",
      lines: [
        { text: "八月涛声吼地来，", pinyin: "bā yuè tāo shēng hǒu dì lái，" },
        { text: "头高数丈触山回。", pinyin: "tóu gāo shù zhàng chù shān huí。" },
        { text: "须臾却入海门去，", pinyin: "xū yú què rù hǎi mén qù，" },
        { text: "卷起沙堆似雪堆。", pinyin: "juǎn qǐ shā duī sì xuě duī。" }
      ],
      notes: "【八月】农历八月，钱塘江大潮最壮观之时。【头高数丈】指浪头高达数丈。【须臾】片刻、极短的时间。【海门】江海汇合之处。",
      theme: "紧扣四上第一课《观潮》，以声形兼备的笔触描绘钱塘江大潮汹涌奔腾、排山倒海的壮阔气势。",
      blankLineIndex: 3,
      blankAnswer: "卷起沙堆似雪堆",
      examPoint: "四上第一单元《观潮》课后必背对应诗：从听觉（涛声吼地）和视觉（头高数丈、似雪堆）两方面写潮水之雄伟。"
    },
    {
      id: "p405",
      grade: 4,
      title: "鹿柴",
      dynasty: "唐",
      author: "王维",
      lines: [
        { text: "空山不见人，", pinyin: "kōng shān bú jiàn rén，" },
        { text: "但闻人语响。", pinyin: "dàn wén rén yǔ xiǎng。" },
        { text: "返景入深林，", pinyin: "fǎn jǐng rù shēn lín，" },
        { text: "复照青苔上。", pinyin: "fù zhào qīng tái shàng。" }
      ],
      notes: "【柴】同“寨”，读 zhài。【但】只。【返景】夕阳返照的光线（景读 jǐng）。",
      theme: "以“人语响”反衬空山之静，以“返景”衬托深林之幽，尽显王维“诗中有画”的空灵禅意。",
      blankLineIndex: 2,
      blankAnswer: "返景入深林",
      examPoint: "高频读音：“鹿柴”的“柴”读 zhài；手法是以动衬静（以声衬静）。"
    },
    {
      id: "p406",
      grade: 4,
      title: "嫦娥",
      dynasty: "唐",
      author: "李商隐",
      lines: [
        { text: "云母屏风烛影深，", pinyin: "yún mǔ píng fēng zhú yǐng shēn，" },
        { text: "长河渐落晓星沉。", pinyin: "cháng hé jiàn luò xiǎo xīng chén。" },
        { text: "嫦娥应悔偷灵药，", pinyin: "cháng é yīng huǐ tōu líng yào，" },
        { text: "碧海青天夜夜心。", pinyin: "bì hǎi qīng tiān yè yè xīn。" }
      ],
      notes: "【长河】银河。【晓星】晨星。【碧海青天】形容月宫冷清寂寞的环境。",
      theme: "借咏嫦娥奔月后独居月宫的孤寂凄冷，抒发诗人清冷孤单的内心感受。",
      blankLineIndex: 3,
      blankAnswer: "碧海青天夜夜心",
      examPoint: "神话故事入诗：关联“嫦娥奔月”；“长河”指银河。"
    },
    {
      id: "p407",
      grade: 4,
      title: "别董大",
      dynasty: "唐",
      author: "高适",
      lines: [
        { text: "千里黄云白日曛，", pinyin: "qiān lǐ huáng yún bái rì xūn，" },
        { text: "北风吹雁雪纷纷。", pinyin: "běi fēng chuī yàn xuě fēn fēn。" },
        { text: "莫愁前路无知己，", pinyin: "mò chóu qián lù wú zhī jǐ，" },
        { text: "天下谁人不识君？", pinyin: "tiān xià shuí rén bù shí jūn？" }
      ],
      notes: "【曛】昏暗。【莫愁】不要发愁。【知己】知心朋友。【君】指董大（董庭兰）。",
      theme: "写暮冬风雪送别，反其道而行之以豪迈宽慰作结，尽显慷慨豁达的盛唐气象。",
      blankLineIndex: 2,
      blankAnswer: "莫愁前路无知己",
      examPoint: "与《送元二使安西》对比：本诗送别不悲伤，而是豪迈鼓励友人。"
    },
    {
      id: "p408",
      grade: 4,
      title: "四时田园杂兴（其二十五）",
      dynasty: "宋",
      author: "范成大",
      lines: [
        { text: "梅子金黄杏子肥，", pinyin: "méi zǐ jīn huáng xìng zǐ féi，" },
        { text: "麦花雪白菜花稀。", pinyin: "mài huā xuě bái cài huā xī。" },
        { text: "日长篱落无人过，", pinyin: "rì cháng lí luò wú rén guò，" },
        { text: "惟有蜻蜓蛱蝶飞。", pinyin: "wéi yǒu qīng tíng jiá dié fēi。" }
      ],
      notes: "【稀】稀疏。【篱落】篱笆。【惟有】只有。【蛱蝶】蝴蝶的一种。",
      theme: "用金黄梅子、雪白麦花和静谧农家小院勾勒江南初夏田园风光，侧面烘托农事繁忙。",
      blankLineIndex: 3,
      blankAnswer: "惟有蜻蜓蛱蝶飞",
      examPoint: "侧面烘托：“无人过”是因为农民都在田间忙碌；以飞舞的蜻蜓蛱蝶衬托村庄安静。"
    },
    {
      id: "p409",
      grade: 4,
      title: "宿新市徐公店",
      dynasty: "宋",
      author: "杨万里",
      lines: [
        { text: "篱落疏疏一径深，", pinyin: "lí luò shū shū yí jìng shēn，" },
        { text: "树头新绿未成阴。", pinyin: "shù tóu xīn lǜ wèi chéng yīn。" },
        { text: "儿童急走追黄蝶，", pinyin: "ér tóng jí zǒu zhuī huáng dié，" },
        { text: "飞入菜花无处寻。", pinyin: "fēi rù cài huā wú chù xún。" }
      ],
      notes: "【疏疏】稀疏。【未成阴】还没有形成浓密树荫。【急走】奔跑（古义“走”指跑）。",
      theme: "描绘暮春乡村清新景色与孩童追逐黄蝶的活泼场景，洋溢着纯真童趣。",
      blankLineIndex: 2,
      blankAnswer: "儿童急走追黄蝶",
      examPoint: "高频古今异义：“急走”是“奔跑”的意思，不是“快走”。"
    },
    {
      id: "p410",
      grade: 4,
      title: "清平乐·村居",
      dynasty: "宋",
      author: "辛弃疾",
      lines: [
        { text: "茅檐低小，溪上青青草。", pinyin: "máo yán dī xiǎo，xī shàng qīng qīng cǎo。" },
        { text: "醉里吴音相媚好，白发谁家翁媪？", pinyin: "zuì lǐ wú yīn xiāng mèi hǎo，bái fà shuí jiā wēng ǎo？" },
        { text: "大儿锄豆溪东，中儿正织鸡笼。", pinyin: "dà ér chú dòu xī dōng，zhōng ér zhèng zhī jī lóng。" },
        { text: "最喜小儿亡赖，溪头卧剥莲蓬。", pinyin: "zuì xǐ xiǎo ér wú lài，xī tóu wò bō lián peng。" }
      ],
      notes: "【清平乐】词牌名（乐读 yuè）。【翁媪】老翁和老妇。【亡赖】同“无赖”，顽皮淘气（亡读 wú）。",
      theme: "生动刻画农村五口之家温馨和睦、各得其乐的田园生活，表达对和平农家生活的喜爱。",
      blankLineIndex: 3,
      blankAnswer: "最喜小儿亡赖，溪头卧剥莲蓬",
      examPoint: "必考读音：“清平乐”读 yuè，“亡赖”读 wú lài（顽皮可爱，非贬义），“剥”读 bō。"
    },
    {
      id: "p411",
      grade: 4,
      title: "卜算子·咏梅",
      dynasty: "现代",
      author: "毛泽东",
      lines: [
        { text: "风雨送春归，飞雪迎春到。", pinyin: "fēng yǔ sòng chūn guī，fēi xuě yíng chūn dào。" },
        { text: "已是悬崖百丈冰，犹有花枝俏。", pinyin: "yǐ shì xuán yá bǎi zhàng bīng，yóu yǒu huā zhī qiào。" },
        { text: "俏也不争春，只把春来报。", pinyin: "qiào yě bù zhēng chūn，zhǐ bǎ chūn lái bào。" },
        { text: "待到山花烂漫时，她在丛中笑。", pinyin: "dài dào shān huā làn màn shí，tā zài cóng zhōng xiào。" }
      ],
      notes: "【卜算子】词牌名。【俏】俊俏、美好。【烂漫】颜色鲜明而美丽。",
      theme: "赞美梅花在悬崖坚冰中傲然盛开、谦逊报春而不争功的革命乐观主义与崇高品格。",
      blankLineIndex: 3,
      blankAnswer: "待到山花烂漫时，她在丛中笑",
      examPoint: "拟人手法：“她在丛中笑”展现梅花大度谦逊、甘于奉献的精神。"
    },
    {
      id: "p412",
      grade: 4,
      title: "江畔独步寻花",
      dynasty: "唐",
      author: "杜甫",
      lines: [
        { text: "黄师塔前江水东，", pinyin: "huáng shī tǎ qián jiāng shuǐ dōng，" },
        { text: "春光懒困倚微风。", pinyin: "chūn guāng lǎn kùn yǐ wēi fēng。" },
        { text: "桃花一簇开无主，", pinyin: "táo huā yí cù kāi wú zhǔ，" },
        { text: "可爱深红爱浅红？", pinyin: "kě ài shēn hóng ài qiǎn hóng？" }
      ],
      notes: "【懒困】倦怠困乏。【倚】依靠。【一簇】一丛、一团。【可爱】究竟喜爱。",
      theme: "写春日江边漫步，偶见一丛繁盛烂漫的无主桃花，流露出沉醉春光、由衷喜爱的闲情。",
      blankLineIndex: 2,
      blankAnswer: "桃花一簇开无主",
      examPoint: "两个“爱”字和“深红”“浅红”叠用，写出桃花繁盛明艳令人目不暇接之美。"
    },
    {
      id: "p413",
      grade: 4,
      title: "蜂",
      dynasty: "唐",
      author: "罗隐",
      lines: [
        { text: "不论平地与山尖，", pinyin: "bú lùn píng dì yǔ shān jiān，" },
        { text: "无限风光尽被占。", pinyin: "wú xiàn fēng guāng jìn bèi zhàn。" },
        { text: "采得百花成蜜后，", pinyin: "cǎi dé bǎi huā chéng mì hòu，" },
        { text: "为谁辛苦为谁甜？", pinyin: "wèi shuí xīn kǔ wèi shuí tián？" }
      ],
      notes: "【山尖】山顶。【尽】全、都。【占】占有。",
      theme: "赞美蜜蜂辛勤采蜜的敬业精神，同时暗讽不劳而获的剥削者，寄托对劳动人民的同情。",
      blankLineIndex: 3,
      blankAnswer: "为谁辛苦为谁甜？",
      examPoint: "咏物抒怀：结尾连用两个“为谁”发问，耐人寻味。"
    },
    {
      id: "p414",
      grade: 4,
      title: "独坐敬亭山",
      dynasty: "唐",
      author: "李白",
      lines: [
        { text: "众鸟高飞尽，", pinyin: "zhòng niǎo gāo fēi jìn，" },
        { text: "孤云独去闲。", pinyin: "gū yún dú qù xián。" },
        { text: "相看两不厌，", pinyin: "xiāng kàn liǎng bú yàn，" },
        { text: "只有敬亭山。", pinyin: "zhǐ yǒu jìng tíng shān。" }
      ],
      notes: "【尽】没有了。【闲】悠闲自在。【厌】满足、厌倦。",
      theme: "用众鸟飞尽、孤云独去衬托孤独，又把敬亭山拟人化为唯一知音，流露怀才不遇的孤寂与傲岸。",
      blankLineIndex: 2,
      blankAnswer: "相看两不厌",
      examPoint: "拟人手法：“相看两不厌”赋予敬亭山人的情意，与诗人互为知己。"
    },
    {
      id: "p415",
      grade: 4,
      title: "芙蓉楼送辛渐",
      dynasty: "唐",
      author: "王昌龄",
      lines: [
        { text: "寒雨连江夜入吴，", pinyin: "hán yǔ lián jiāng yè rù wú，" },
        { text: "平明送客楚山孤。", pinyin: "píng míng sòng kè chǔ shān gū。" },
        { text: "洛阳亲友如相问，", pinyin: "luò yáng qīn yǒu rú xiāng wèn，" },
        { text: "一片冰心在玉壶。", pinyin: "yí piàn bīng xīn zài yù hú。" }
      ],
      notes: "【平明】天刚亮的时候。【冰心】像冰一样晶莹纯洁的心。【玉壶】玉制的壶。",
      theme: "借秋雨清晨送别友人，托友人转告亲友自己始终保持冰清玉洁的高尚节操。",
      blankLineIndex: 3,
      blankAnswer: "一片冰心在玉壶",
      examPoint: "名句理解：“一片冰心在玉壶”比喻纯洁高尚、不改初心的品格。"
    },
    {
      id: "p416",
      grade: 4,
      title: "塞下曲",
      dynasty: "唐",
      author: "卢纶",
      lines: [
        { text: "月黑雁飞高，", pinyin: "yuè hēi yàn fēi gāo，" },
        { text: "单于夜遁逃。", pinyin: "chán yú yè dùn táo。" },
        { text: "欲将轻骑逐，", pinyin: "yù jiāng qīng qí zhú，" },
        { text: "大雪满弓刀。", pinyin: "dà xuě mǎn gōng dāo。" }
      ],
      notes: "【单于】古代匈奴首领（读 chán yú）。【遁逃】逃跑。【将】率领。【轻骑】轻装骑兵。",
      theme: "描绘雪夜准备追击逃敌的紧张场面，赞颂边关将士不畏严寒、英勇无畏的战斗精神。",
      blankLineIndex: 3,
      blankAnswer: "大雪满弓刀",
      examPoint: "必考读音：“单于”读 chán yú；“轻骑”按现行课本读 qīng qí。"
    },
    {
      id: "p417",
      grade: 4,
      title: "墨梅",
      dynasty: "元",
      author: "王冕",
      lines: [
        { text: "我家洗砚池头树，", pinyin: "wǒ jiā xǐ yàn chí tóu shù，" },
        { text: "朵朵花开淡墨痕。", pinyin: "duǒ duǒ huā kāi dàn mò hén。" },
        { text: "不要人夸好颜色，", pinyin: "bú yào rén kuā hǎo yán sè，" },
        { text: "只留清气满乾坤。", pinyin: "zhǐ liú qīng qì mǎn qián kūn。" }
      ],
      notes: "【洗砚池】写字画画后洗笔洗砚的池子。【清气】清香之气。【乾坤】天地间。",
      theme: "托物言志，借淡雅高洁的墨梅，表达不慕虚荣、不向世俗献媚、坚守清白品格的志向。",
      blankLineIndex: 3,
      blankAnswer: "只留清气满乾坤",
      examPoint: "题画诗 + 托物言志：常与《石灰吟》《竹石》并列考查。"
    },

    // ==================== 五年级补全（16 首，合计 22 首） ====================
    {
      id: "p505",
      grade: 5,
      title: "蝉",
      dynasty: "唐",
      author: "虞世南",
      lines: [
        { text: "垂緌饮清露，", pinyin: "chuí ruí yǐn qīng lù，" },
        { text: "流响出疏桐。", pinyin: "liú xiǎng chū shū tóng。" },
        { text: "居高声自远，", pinyin: "jū gāo shēng zì yuǎn，" },
        { text: "非是藉秋风。", pinyin: "fēi shì jiè qiū fēng。" }
      ],
      notes: "【緌】帽带下垂的部分，借指蝉的触须。【流响】连续不断的蝉鸣声。【藉】凭借（读 jiè）。",
      theme: "托物言志，借立身梧桐高处、饮露高歌的蝉，说明品格高洁者无需外力吹捧自能声名远播。",
      blankLineIndex: 2,
      blankAnswer: "居高声自远",
      examPoint: "咏物哲理名句：“居高声自远，非是藉秋风”；“藉”读 jiè，意思是凭借。"
    },
    {
      id: "p506",
      grade: 5,
      title: "乞巧",
      dynasty: "唐",
      author: "林杰",
      lines: [
        { text: "七夕今宵看碧霄，", pinyin: "qī xī jīn xiāo kàn bì xiāo，" },
        { text: "牵牛织女渡河桥。", pinyin: "qiān niú zhī nǚ dù hé qiáo。" },
        { text: "家家乞巧望秋月，", pinyin: "jiā jiā qǐ qiǎo wàng qiū yuè，" },
        { text: "穿尽红丝几万条。", pinyin: "chuān jìn hóng sī jǐ wàn tiáo。" }
      ],
      notes: "【今宵】今夜。【碧霄】浩瀚无际的青天。【乞巧】旧俗农历七月初七少女向织女乞求智巧。",
      theme: "描绘七夕之夜家家望月穿针乞巧的盛况，寄托人们对美满生活与灵巧智慧的向往。",
      blankLineIndex: 2,
      blankAnswer: "家家乞巧望秋月",
      examPoint: "同音字区分：“今宵”（夜晚，宝盖头）与“碧霄”（天空，雨字头）。"
    },
    {
      id: "p507",
      grade: 5,
      title: "长相思",
      dynasty: "清",
      author: "纳兰性德",
      lines: [
        { text: "山一程，水一程，身向榆关那畔行，夜深千帐灯。", pinyin: "shān yì chéng，shuǐ yì chéng，shēn xiàng yú guān nà pàn xíng，yè shēn qiān zhàng dēng。" },
        { text: "风一更，雪一更，聒碎乡心梦不成，故园无此声。", pinyin: "fēng yì gēng，xuě yì gēng，guō suì xiāng xīn mèng bù chéng，gù yuán wú cǐ shēng。" }
      ],
      notes: "【榆关】山海关。【那畔】那边。【聒】声音嘈杂，这里指风雪声（读 guō）。【故园】故乡。",
      theme: "写随军出关跋山涉水、风雪夜难眠的孤苦，抒发对故乡温暖宁静生活的深切思念。",
      blankLineIndex: 1,
      blankAnswer: "风一更，雪一更，聒碎乡心梦不成，故园无此声",
      examPoint: "高频读音与理解：“更”读 gēng，“聒”读 guō；“此声”指军营外的风雪交加之声。"
    },
    {
      id: "p508",
      grade: 5,
      title: "渔歌子",
      dynasty: "唐",
      author: "张志和",
      lines: [
        { text: "西塞山前白鹭飞，", pinyin: "xī sài shān qián bái lù fēi，" },
        { text: "桃花流水鳜鱼肥。", pinyin: "táo huā liú shuǐ guì yú féi。" },
        { text: "青箬笠，绿蓑衣，", pinyin: "qīng ruò lì，lǜ suō yī，" },
        { text: "斜风细雨不须归。", pinyin: "xié fēng xì yǔ bù xū guī。" }
      ],
      notes: "【鳜鱼】桂鱼（读 guì）。【箬笠】竹叶编的斗笠。【不须归】不需要回家。",
      theme: "以明丽色彩勾勒江南春雨垂钓图，展现渔翁陶醉于山水自然、悠然自得的隐逸情怀。",
      blankLineIndex: 3,
      blankAnswer: "斜风细雨不须归",
      examPoint: "高频读音：“塞”读 sài，“鳜”读 guì，“箬”读 ruò。"
    },
    {
      id: "p509",
      grade: 5,
      title: "观书有感（其一）",
      dynasty: "宋",
      author: "朱熹",
      lines: [
        { text: "半亩方塘一鉴开，", pinyin: "bàn mǔ fāng táng yí jiàn kāi，" },
        { text: "天光云影共徘徊。", pinyin: "tiān guāng yún yǐng gòng pái huái。" },
        { text: "问渠那得清如许？", pinyin: "wèn qú nǎ dé qīng rú xǔ？" },
        { text: "为有源头活水来。", pinyin: "wèi yǒu yuán tóu huó shuǐ lái。" }
      ],
      notes: "【鉴】镜子。【渠】它，指方塘。【那】同“哪”（读 nǎ）。【如许】如此、这样。",
      theme: "借方塘因源头活水而清澈，比喻只有不断读书吸收新知识，思想才能永葆鲜活敏锐。",
      blankLineIndex: 3,
      blankAnswer: "为有源头活水来",
      examPoint: "高频哲理名句与读音：“那”读 nǎ，“为”读 wèi；常用于劝学、读书主题。"
    },
    {
      id: "p510",
      grade: 5,
      title: "观书有感（其二）",
      dynasty: "宋",
      author: "朱熹",
      lines: [
        { text: "昨夜江边春水生，", pinyin: "zuó yè jiāng biān chūn shuǐ shēng，" },
        { text: "蒙冲巨舰一毛轻。", pinyin: "méng chōng jù jiàn yì máo qīng。" },
        { text: "向来枉费推移力，", pinyin: "xiàng lái wǎng fèi tuī yí lì，" },
        { text: "此日中流自在行。", pinyin: "cǐ rì zhōng liú zì zài xíng。" }
      ],
      notes: "【蒙冲】古代大型战船。【向来】原先、以往。【枉费】白白耗费。【中流】江河中央。",
      theme: "借春水上涨使巨舰轻快前行，说明读书积累到一定深度后，便能豁然贯通、运用自如。",
      blankLineIndex: 3,
      blankAnswer: "此日中流自在行",
      examPoint: "读书哲理：水到渠成，厚积薄发。"
    },
    {
      id: "p511",
      grade: 5,
      title: "稚子弄冰",
      dynasty: "宋",
      author: "杨万里",
      lines: [
        { text: "稚子金盆脱晓冰，", pinyin: "zhì zǐ jīn pén tuō xiǎo bīng，" },
        { text: "彩丝穿取当银钲。", pinyin: "cǎi sī chuān qǔ dāng yín zhēng。" },
        { text: "敲成玉磬穿林响，", pinyin: "qiāo chéng yù qìng chuān lín xiǎng，" },
        { text: "忽作玻璃碎地声。", pinyin: "hū zuò bō li suì dì shēng。" }
      ],
      notes: "【稚子】幼小的孩子。【钲】古代金属打击乐器。【磬】玉石制打击乐器（读 qìng）。",
      theme: "生动描写冬日清晨孩童取冰穿丝敲击玩耍、冰块忽碎的趣事，充满浓浓童真童趣。",
      blankLineIndex: 2,
      blankAnswer: "敲成玉磬穿林响",
      examPoint: "画面感与情绪变化：从“脱冰、穿丝、敲响”的得意欢快到“冰碎”的呆萌可爱。"
    },
    {
      id: "p512",
      grade: 5,
      title: "村晚",
      dynasty: "宋",
      author: "雷震",
      lines: [
        { text: "草满池塘水满陂，", pinyin: "cǎo mǎn chí táng shuǐ mǎn bēi，" },
        { text: "山衔落日浸寒漪。", pinyin: "shān xián luò rì jìn hán yī。" },
        { text: "牧童归去横牛背，", pinyin: "mù tóng guī qù héng niú bèi，" },
        { text: "短笛无腔信口吹。", pinyin: "duǎn dí wú qiāng xìn kǒu chuī。" }
      ],
      notes: "【陂】池岸（读 bēi）。【漪】水波纹。【无腔】没有曲调。【信口】随口。",
      theme: "描绘乡村傍晚水草丰美、牧童横骑牛背随口吹笛的画面，流露悠闲自在的田园野趣。",
      blankLineIndex: 3,
      blankAnswer: "短笛无腔信口吹",
      examPoint: "炼字考点：“衔”字拟人，把落日贴近山头的景象写活；“横”“信口”写出牧童调皮自在。"
    },
    {
      id: "p513",
      grade: 5,
      title: "游子吟",
      dynasty: "唐",
      author: "孟郊",
      lines: [
        { text: "慈母手中线，游子身上衣。", pinyin: "cí mǔ shǒu zhōng xiàn，yóu zǐ shēn shàng yī。" },
        { text: "临行密密缝，意恐迟迟归。", pinyin: "lín xíng mì mì féng，yì kǒng chí chí guī。" },
        { text: "谁言寸草心，报得三春晖。", pinyin: "shuí yán cùn cǎo xīn，bào dé sān chūn huī。" }
      ],
      notes: "【临行】即将远行。【意恐】心里担心。【寸草】小草，比喻子女微小的心意。【三春晖】春天温暖的阳光，比喻母爱。",
      theme: "通过临行缝衣的动人细节，热情讴歌伟大无私的母爱，表达子女难以报答母恩的深情。",
      blankLineIndex: 2,
      blankAnswer: "谁言寸草心，报得三春晖",
      examPoint: "比喻考点：“寸草心”比喻子女孝心，“三春晖”比喻浓厚博大的母爱。"
    },
    {
      id: "p514",
      grade: 5,
      title: "鸟鸣涧",
      dynasty: "唐",
      author: "王维",
      lines: [
        { text: "人闲桂花落，", pinyin: "rén xián guì huā luò，" },
        { text: "夜静春山空。", pinyin: "yè jìng chūn shān kōng。" },
        { text: "月出惊山鸟，", pinyin: "yuè chū jīng shān niǎo，" },
        { text: "时鸣春涧中。", pinyin: "shí míng chūn jiàn zhōng。" }
      ],
      notes: "【闲】安静、悠闲。【春涧】春天的山涧。【时鸣】不时地鸣叫。",
      theme: "以花落、月出、鸟鸣等细微声响和动态，极致衬托出春夜山谷的幽静空灵。",
      blankLineIndex: 0,
      blankAnswer: "人闲桂花落",
      examPoint: "以动衬静经典：只有心静夜静，才能听见桂花飘落、山鸟惊鸣。"
    },
    {
      id: "p515",
      grade: 5,
      title: "从军行",
      dynasty: "唐",
      author: "王昌龄",
      lines: [
        { text: "青海长云暗雪山，", pinyin: "qīng hǎi cháng yún àn xuě shān，" },
        { text: "孤城遥望玉门关。", pinyin: "gū chéng yáo wàng yù mén guān。" },
        { text: "黄沙百战穿金甲，", pinyin: "huáng shā bǎi zhàn chuān jīn jiǎ，" },
        { text: "不破楼兰终不还。", pinyin: "bú pò lóu lán zhōng bù huán。" }
      ],
      notes: "【穿】磨穿。【金甲】金属铠甲。【楼兰】西域古国，代指侵扰边疆的敌人。",
      theme: "勾勒西北边塞苍凉辽阔的景象，抒发戍边将士历经百战、誓死杀敌报国的钢铁誓言。",
      blankLineIndex: 3,
      blankAnswer: "不破楼兰终不还",
      examPoint: "边塞诗豪情名句：“黄沙百战穿金甲，不破楼兰终不还”展现必胜决心。"
    },
    {
      id: "p516",
      grade: 5,
      title: "秋夜将晓出篱门迎凉有感",
      dynasty: "宋",
      author: "陆游",
      lines: [
        { text: "三万里河东入海，", pinyin: "sān wàn lǐ hé dōng rù hǎi，" },
        { text: "五千仞岳上摩天。", pinyin: "wǔ qiān rèn yuè shàng mó tiān。" },
        { text: "遗民泪尽胡尘里，", pinyin: "yí mín lèi jìn hú chén lǐ，" },
        { text: "南望王师又一年。", pinyin: "nán wàng wáng shī yòu yì nián。" }
      ],
      notes: "【河】黄河。【岳】西岳华山。【摩天】碰到天。【遗民】沦陷区的百姓。【王师】南宋军队。",
      theme: "赞美祖国北方壮丽山河，深切同情沦陷区百姓盼望收复失地的苦楚，抒发炽热爱国之情。",
      blankLineIndex: 3,
      blankAnswer: "南望王师又一年",
      examPoint: "炼字考点：“又”字道出遗民年复一年盼望收复失地却屡屡失望的悲愤。"
    },
    {
      id: "p517",
      grade: 5,
      title: "闻官军收河南河北",
      dynasty: "唐",
      author: "杜甫",
      lines: [
        { text: "剑外忽传收蓟北，初闻涕泪满衣裳。", pinyin: "jiàn wài hū chuán shōu jì běi，chū wén tì lèi mǎn yī shang。" },
        { text: "却看妻子愁何在，漫卷诗书喜欲狂。", pinyin: "què kàn qī zǐ chóu hé zài，màn juǎn shī shū xǐ yù kuáng。" },
        { text: "白日放歌须纵酒，青春作伴好还乡。", pinyin: "bái rì fàng gē xū zòng jiǔ，qīng chūn zuò bàn hǎo huán xiāng。" },
        { text: "即从巴峡穿巫峡，便下襄阳向洛阳。", pinyin: "jí cóng bā xiá chuān wū xiá，biàn xià xiāng yáng xiàng luò yáng。" }
      ],
      notes: "【妻子】妻子和孩子。【漫卷】胡乱卷起。【青春】指明媚的春光。",
      theme: "杜甫“生平第一快诗”，写闻听叛军平定后的狂喜与归心似箭，饱含深沉的爱国爱家情怀。",
      blankLineIndex: 1,
      blankAnswer: "却看妻子愁何在，漫卷诗书喜欲狂",
      examPoint: "古今异义：“妻子”指妻子和儿女；“青春”指明媚春天。"
    },
    {
      id: "p518",
      grade: 5,
      title: "凉州词（黄河远上白云间）",
      dynasty: "唐",
      author: "王之涣",
      lines: [
        { text: "黄河远上白云间，", pinyin: "huáng hé yuǎn shàng bái yún jiān，" },
        { text: "一片孤城万仞山。", pinyin: "yí piàn gū chéng wàn rèn shān。" },
        { text: "羌笛何须怨杨柳，", pinyin: "qiāng dí hé xū yuàn yáng liǔ，" },
        { text: "春风不度玉门关。", pinyin: "chūn fēng bú dù yù mén guān。" }
      ],
      notes: "【仞】古代长度单位。【羌笛】西北游牧民族乐器。【杨柳】指《折杨柳》曲。【度】吹过、越过。",
      theme: "描绘苍凉壮阔的边塞风光，借笛声寄托戍边将士久戍不归、思念家乡的哀怨与悲壮。",
      blankLineIndex: 3,
      blankAnswer: "春风不度玉门关",
      examPoint: "与王翰《凉州词》区分：王之涣写玉门关苍凉思乡，王翰写沙场痛饮豪情。"
    },
    {
      id: "p519",
      grade: 5,
      title: "黄鹤楼送孟浩然之广陵",
      dynasty: "唐",
      author: "李白",
      lines: [
        { text: "故人西辞黄鹤楼，", pinyin: "gù rén xī cí huáng hè lóu，" },
        { text: "烟花三月下扬州。", pinyin: "yān huā sān yuè xià yáng zhōu。" },
        { text: "孤帆远影碧空尽，", pinyin: "gū fān yuǎn yǐng bì kōng jìn，" },
        { text: "唯见长江天际流。", pinyin: "wéi jiàn cháng jiāng tiān jì liú。" }
      ],
      notes: "【故人】老朋友，指孟浩然。【烟花】形容柳絮如烟、繁花似锦的春景。【尽】消失。【唯见】只看见。",
      theme: "借目送友人孤帆远去直至消失在碧空尽头的画面，含蓄深沉地表达依依惜别的真挚友情。",
      blankLineIndex: 2,
      blankAnswer: "孤帆远影碧空尽",
      examPoint: "借景抒情：全诗不写一个“情”字，却将绵长不舍寄托于滚滚江水之中。"
    },
    {
      id: "p520",
      grade: 5,
      title: "乡村四月",
      dynasty: "宋",
      author: "翁卷",
      lines: [
        { text: "绿遍山原白满川，", pinyin: "lǜ biàn shān yuán bái mǎn chuān，" },
        { text: "子规声里雨如烟。", pinyin: "zǐ guī shēng lǐ yǔ rú yān。" },
        { text: "乡村四月闲人少，", pinyin: "xiāng cūn sì yuè xián rén shǎo，" },
        { text: "才了蚕桑又插田。", pinyin: "cái liǎo cán sāng yòu chā tián。" }
      ],
      notes: "【川】平地、稻田。【子规】杜鹃鸟。【了】结束（读 liǎo）。",
      theme: "前两句绘初夏江南烟雨美景，后两句写农家刚忙完养蚕又下田插秧的紧张劳作，赞美田园勤劳之美。",
      blankLineIndex: 3,
      blankAnswer: "才了蚕桑又插田",
      examPoint: "多音字考点：“了”读 liǎo（结束）；“才……又……”突出农事紧锣密鼓。"
    },

    // ==================== 六年级补全（26 首，合计 28 首） ====================
    {
      id: "p601",
      grade: 6,
      title: "宿建德江",
      dynasty: "唐",
      author: "孟浩然",
      lines: [
        { text: "移舟泊烟渚，", pinyin: "yí zhōu bó yān zhǔ，" },
        { text: "日暮客愁新。", pinyin: "rì mù kè chóu xīn。" },
        { text: "野旷天低树，", pinyin: "yě kuàng tiān dī shù，" },
        { text: "江清月近人。", pinyin: "jiāng qīng yuè jìn rén。" }
      ],
      notes: "【泊】停船靠岸。【渚】水中间的小块陆地。【客愁】羁旅之愁。",
      theme: "以空旷清寂的江夜月景烘托孤寂心境，表达诗人羁旅他乡的淡淡愁绪与自我慰藉。",
      blankLineIndex: 2,
      blankAnswer: "野旷天低树",
      examPoint: "诗眼是“愁”字；后两句对仗工整，用“月近人”反衬孤单。"
    },
    {
      id: "p602",
      grade: 6,
      title: "六月二十七日望湖楼醉书",
      dynasty: "宋",
      author: "苏轼",
      lines: [
        { text: "黑云翻墨未遮山，", pinyin: "hēi yún fān mò wèi zhē shān，" },
        { text: "白雨跳珠乱入船。", pinyin: "bái yǔ tiào zhū luàn rù chuán。" },
        { text: "卷地风来忽吹散，", pinyin: "juǎn dì fēng lái hū chuī sàn，" },
        { text: "望湖楼下水如天。", pinyin: "wàng hú lóu xià shuǐ rú tiān。" }
      ],
      notes: "【翻墨】打翻的黑墨水。【跳珠】跳动的珍珠。【水如天】雨后湖水澄澈如天空。",
      theme: "生动捕捉西湖夏日阵雨突如其来、又瞬间云开雨霁的奇特变幻，充满动感与生机。",
      blankLineIndex: 1,
      blankAnswer: "白雨跳珠乱入船",
      examPoint: "三处精妙比喻：黑云比作“翻墨”，白雨比作“跳珠”，雨后湖面比作“天”。"
    },
    {
      id: "p603",
      grade: 6,
      title: "西江月·夜行黄沙道中",
      dynasty: "宋",
      author: "辛弃疾",
      lines: [
        { text: "明月别枝惊鹊，清风半夜鸣蝉。", pinyin: "míng yuè bié zhī jīng què，qīng fēng bàn yè míng chán。" },
        { text: "稻花香里说丰年，听取蛙声一片。", pinyin: "dào huā xiāng lǐ shuō fēng nián，tīng qǔ wā shēng yí piàn。" },
        { text: "七八个星天外，两三点雨山前。", pinyin: "qī bā gè xīng tiān wài，liǎng sān diǎn yǔ shān qián。" },
        { text: "旧时茅店社林边，路转溪桥忽见。", pinyin: "jiù shí máo diàn shè lín biān，lù zhuǎn xī qiáo hū xiàn。" }
      ],
      notes: "【别枝】离开树枝。【社林】土地庙附近的树林。【见】同“现”，出现（读 xiàn）。",
      theme: "从视觉、听觉、嗅觉描绘仲夏夜行乡村的清幽图景，洋溢着丰收在望的喜悦与恬适。",
      blankLineIndex: 1,
      blankAnswer: "稻花香里说丰年，听取蛙声一片",
      examPoint: "高频读音：“忽见”的“见”读 xiàn（出现）；上阕由嗅觉（稻花香）转听觉（蛙声）。"
    },
    {
      id: "p604",
      grade: 6,
      title: "过故人庄",
      dynasty: "唐",
      author: "孟浩然",
      lines: [
        { text: "故人具鸡黍，邀我至田家。", pinyin: "gù rén jù jī shǔ，yāo wǒ zhì tián jiā。" },
        { text: "绿树村边合，青山郭外斜。", pinyin: "lǜ shù cūn biān hé，qīng shān guō wài xié。" },
        { text: "开轩面场圃，把酒话桑麻。", pinyin: "kāi xuān miàn chǎng pǔ，bǎ jiǔ huà sāng má。" },
        { text: "待到重阳日，还来就菊花。", pinyin: "dài dào chóng yáng rì，huán lái jiù jú huā。" }
      ],
      notes: "【具】准备。【郭】外城。【轩】窗户。【话桑麻】闲谈农事。【就】靠近、赴约观赏。",
      theme: "记叙应邀到老友农庄做客的淳朴欢乐情景，赞美清新田园风光与真挚质朴的友情。",
      blankLineIndex: 2,
      blankAnswer: "开轩面场圃，把酒话桑麻",
      examPoint: "“还来就菊花”的“还”读 huán（回来）；“把酒话桑麻”体现农家闲话的亲切自然。"
    },
    {
      id: "p605",
      grade: 6,
      title: "七律·长征",
      dynasty: "现代",
      author: "毛泽东",
      lines: [
        { text: "红军不怕远征难，万水千山只等闲。", pinyin: "hóng jūn bú pà yuǎn zhēng nán，wàn shuǐ qiān shān zhǐ děng xián。" },
        { text: "五岭逶迤腾细浪，乌蒙磅礴走泥丸。", pinyin: "wǔ lǐng wēi yí téng xì làng，wū méng páng bó zǒu ní wán。" },
        { text: "金沙水拍云崖暖，大渡桥横铁索寒。", pinyin: "jīn shā shuǐ pāi yún yá nuǎn，dà dù qiáo héng tiě suǒ hán。" },
        { text: "更喜岷山千里雪，三军过后尽开颜。", pinyin: "gèng xǐ mín shān qiān lǐ xuě，sān jūn guò hòu jìn kāi yán。" }
      ],
      notes: "【等闲】平常事。【逶迤】弯弯曲曲绵延不断。【磅礴】气势雄伟。【尽开颜】全都喜笑颜开。",
      theme: "高度概括红军二万五千里长征的艰难历程，热情讴歌革命英雄主义与革命乐观主义精神。",
      blankLineIndex: 2,
      blankAnswer: "金沙水拍云崖暖，大渡桥横铁索寒",
      examPoint: "对比与夸张：“暖”写巧渡金沙江的欢快，“寒”写飞夺泸定桥的惊险悲壮。"
    },
    {
      id: "p606",
      grade: 6,
      title: "菩萨蛮·大柏地",
      dynasty: "现代",
      author: "毛泽东",
      lines: [
        { text: "赤橙黄绿青蓝紫，谁持彩练当空舞？", pinyin: "chì chéng huáng lǜ qīng lán zǐ，shuí chí cǎi liàn dāng kōng wǔ？" },
        { text: "雨后复斜阳，关山阵阵苍。", pinyin: "yǔ hòu fù xié yáng，guān shān zhèn zhèn cāng。" },
        { text: "当年鏖战急，弹洞前村壁。", pinyin: "dāng nián áo zhàn jí，dàn dòng qián cūn bì。" },
        { text: "装点此关山，今朝更好看。", pinyin: "zhuāng diǎn cǐ guān shān，jīn zhāo gèng hǎo kàn。" }
      ],
      notes: "【彩练】彩色丝带，比喻彩虹。【鏖战】激烈战斗（读 áo）。【弹洞】子弹打出的洞。",
      theme: "借雨后彩虹和旧战场弹洞，回首当年激战、赞颂如今大好河山，充满豪迈乐观情怀。",
      blankLineIndex: 0,
      blankAnswer: "赤橙黄绿青蓝紫，谁持彩练当空舞？",
      examPoint: "多音字“弹”在“弹洞”中读 dàn，“朝”在“今朝”中读 zhāo。"
    },
    {
      id: "p607",
      grade: 6,
      title: "春日",
      dynasty: "宋",
      author: "朱熹",
      lines: [
        { text: "胜日寻芳泗水滨，", pinyin: "shèng rì xún fāng sì shuǐ bīn，" },
        { text: "无边光景一时新。", pinyin: "wú biān guāng jǐng yì shí xīn。" },
        { text: "等闲识得东风面，", pinyin: "děng xián shí dé dōng fēng miàn，" },
        { text: "万紫千红总是春。", pinyin: "wàn zǐ qiān hóng zǒng shì chūn。" }
      ],
      notes: "【胜日】天气晴朗的好日子。【寻芳】踏青赏花。【等闲】轻易、随便。【东风】春风。",
      theme: "赞美春天生机勃勃、百花盛开的绚丽风光，亦暗含追寻圣人学问的哲理意趣。",
      blankLineIndex: 3,
      blankAnswer: "万紫千红总是春",
      examPoint: "名句积累：“等闲识得东风面，万紫千红总是春”常用于赞美生机盎然的春天。"
    },
    {
      id: "p608",
      grade: 6,
      title: "回乡偶书",
      dynasty: "唐",
      author: "贺知章",
      lines: [
        { text: "少小离家老大回，", pinyin: "shào xiǎo lí jiā lǎo dà huí，" },
        { text: "乡音无改鬓毛衰。", pinyin: "xiāng yīn wú gǎi bìn máo cuī。" },
        { text: "儿童相见不相识，", pinyin: "ér tóng xiāng jiàn bù xiāng shí，" },
        { text: "笑问客从何处来。", pinyin: "xiào wèn kè cóng hé chù lái。" }
      ],
      notes: "【乡音】家乡口音。【鬓毛衰】两鬓头发稀疏变白（衰按课本读 cuī 或 shuāi）。",
      theme: "借年老返乡却被家乡孩童当作异乡客的戏剧一幕，抒发久客伤老、物是人非的无限感慨。",
      blankLineIndex: 1,
      blankAnswer: "乡音无改鬓毛衰",
      examPoint: "对比手法：“少小”与“老大”、“无改”与“衰”、“主”与“客”强烈对照。"
    },
    {
      id: "p609",
      grade: 6,
      title: "浪淘沙（其一）",
      dynasty: "唐",
      author: "刘禹锡",
      lines: [
        { text: "九曲黄河万里沙，", pinyin: "jiǔ qū huáng hé wàn lǐ shā，" },
        { text: "浪淘风簸自天涯。", pinyin: "làng táo fēng bǒ zì tiān yá。" },
        { text: "如今直上银河去，", pinyin: "rú jīn zhí shàng yín hé qù，" },
        { text: "同到牵牛织女家。", pinyin: "tóng dào qiān niú zhī nǚ jiā。" }
      ],
      notes: "【九曲】形容黄河弯弯曲曲（曲读 qū）。【簸】颠簸（读 bǒ）。【天涯】天边。",
      theme: "用豪迈夸张与浪漫神话想象，赞美黄河奔腾咆哮的磅礴气势与逆流而上的豪情壮志。",
      blankLineIndex: 1,
      blankAnswer: "浪淘风簸自天涯",
      examPoint: "高频读音：“九曲”读 qū，“风簸”读 bǒ；后两句化用牛郎织女神话。"
    },
    {
      id: "p610",
      grade: 6,
      title: "江南春",
      dynasty: "唐",
      author: "杜牧",
      lines: [
        { text: "千里莺啼绿映红，", pinyin: "qiān lǐ yīng tí lǜ yìng hóng，" },
        { text: "水村山郭酒旗风。", pinyin: "shuǐ cūn shān guō jiǔ qí fēng。" },
        { text: "南朝四百八十寺，", pinyin: "nán cháo sì bǎi bā shí sì，" },
        { text: "多少楼台烟雨中。", pinyin: "duō shǎo lóu tái yān yǔ zhōng。" }
      ],
      notes: "【山郭】依山而建的城郭。【酒旗】酒家招徕顾客的旗帜。【四百八十】虚指数量很多。",
      theme: "前两句写晴日江南明丽春光，后两句写烟雨楼台朦胧深邃，展现丰富多彩的江南之美。",
      blankLineIndex: 0,
      blankAnswer: "千里莺啼绿映红",
      examPoint: "晴景与雨景结合、视觉（绿映红、酒旗）与听觉（莺啼）交融。"
    },
    {
      id: "p611",
      grade: 6,
      title: "书湖阴先生壁",
      dynasty: "宋",
      author: "王安石",
      lines: [
        { text: "茅檐长扫净无苔，", pinyin: "máo yán cháng sǎo jìng wú tái，" },
        { text: "花木成畦手自栽。", pinyin: "huā mù chéng qí shǒu zì zāi。" },
        { text: "一水护田将绿绕，", pinyin: "yì shuǐ hù tián jiāng lǜ rào，" },
        { text: "两山排闼送青来。", pinyin: "liǎng shān pái tà sòng qīng lái。" }
      ],
      notes: "【畦】整齐排列的田垄（读 qí）。【排闼】推开门（读 pái tà）。",
      theme: "赞美湖阴先生庭院整洁清雅、山水环抱的居住环境，表现主人勤劳高洁的生活情趣。",
      blankLineIndex: 3,
      blankAnswer: "两山排闼送青来",
      examPoint: "拟人 + 对偶经典：“护田”“排闼”“送青”赋予山水有情有义的动作。"
    },
    {
      id: "p612",
      grade: 6,
      title: "寒食",
      dynasty: "唐",
      author: "韩翃",
      lines: [
        { text: "春城无处不飞花，", pinyin: "chūn chéng wú chù bù fēi huā，" },
        { text: "寒食东风御柳斜。", pinyin: "hán shí dōng fēng yù liǔ xié。" },
        { text: "日暮汉宫传蜡烛，", pinyin: "rì mù hàn gōng chuán là zhú，" },
        { text: "轻烟散入五侯家。", pinyin: "qīng yān sàn rù wǔ hóu jiā。" }
      ],
      notes: "【春城】春天的京城长安。【御柳】皇宫里的柳树。【五侯】权贵豪门。",
      theme: "先写京城暮春飞花柳斜的明媚景象，再借寒食节禁火却向权贵赐烛之事，含蓄讽刺权贵特权。",
      blankLineIndex: 0,
      blankAnswer: "春城无处不飞花",
      examPoint: "双重否定“无处不”加强语气，写出春城处处落花飞舞的繁盛春景。"
    },
    {
      id: "p613",
      grade: 6,
      title: "迢迢牵牛星",
      dynasty: "汉",
      author: "古诗十九首",
      lines: [
        { text: "迢迢牵牛星，皎皎河汉女。", pinyin: "tiáo tiáo qiān niú xīng，jiǎo jiǎo hé hàn nǚ。" },
        { text: "纤纤擢素手，札札弄机杼。", pinyin: "xiān xiān zhuó sù shǒu，zhá zhá nòng jī zhù。" },
        { text: "终日不成章，泣涕零如雨。", pinyin: "zhōng rì bù chéng zhāng，qì tì líng rú yǔ。" },
        { text: "河汉清且浅，相去复几许？", pinyin: "hé hàn qīng qiě qiǎn，xiāng qù fù jǐ xǔ？" },
        { text: "盈盈一水间，脉脉不得语。", pinyin: "yíng yíng yì shuǐ jiàn，mò mò bù dé yǔ。" }
      ],
      notes: "【迢迢】遥远。【皎皎】明亮。【擢】伸出。【机杼】织布机。【脉脉】含情凝视（读 mò mò）。",
      theme: "借牛郎织女隔银河相望却不能相聚的凄美传说，抒发有情人相思离别的深沉哀愁。",
      blankLineIndex: 4,
      blankAnswer: "盈盈一水间，脉脉不得语",
      examPoint: "六组叠词（迢迢、皎皎、纤纤、札札、盈盈、脉脉）；“脉脉”读 mò mò。"
    },
    {
      id: "p614",
      grade: 6,
      title: "十五夜望月",
      dynasty: "唐",
      author: "王建",
      lines: [
        { text: "中庭地白树栖鸦，", pinyin: "zhōng tíng dì bái shù qī yā，" },
        { text: "冷露无声湿桂花。", pinyin: "lěng lù wú shēng shī guì huā。" },
        { text: "今夜月明人尽望，", pinyin: "jīn yè yuè míng rén jìn wàng，" },
        { text: "不知秋思落谁家。", pinyin: "bù zhī qiū sī luò shuí jiā。" }
      ],
      notes: "【中庭】庭院中。【地白】月光照在庭院地面如铺白霜。【秋思】秋天的思念之情。",
      theme: "描绘中秋月夜庭院清冷寂静之景，委婉含蓄地抒发中秋望月怀人、思念亲友之情。",
      blankLineIndex: 3,
      blankAnswer: "不知秋思落谁家",
      examPoint: "传统节日：中秋节；炼字“落”字化无形秋思为有形，仿佛随月光洒落人间。"
    },
    {
      id: "p615",
      grade: 6,
      title: "长歌行",
      dynasty: "汉乐府",
      author: "佚名",
      lines: [
        { text: "青青园中葵，朝露待日晞。", pinyin: "qīng qīng yuán zhōng kuí，zhāo lù dài rì xī。" },
        { text: "阳春布德泽，万物生光辉。", pinyin: "yáng chūn bù dé zé，wàn wù shēng guāng huī。" },
        { text: "常恐秋节至，焜黄华叶衰。", pinyin: "cháng kǒng qiū jié zhì，kūn huáng huā yè shuāi。" },
        { text: "百川东到海，何时复西归？", pinyin: "bǎi chuān dōng dào hǎi，hé shí fù xī guī？" },
        { text: "少壮不努力，老大徒伤悲。", pinyin: "shào zhuàng bù nǔ lì，lǎo dà tú shāng bēi。" }
      ],
      notes: "【晞】晒干（读 xī）。【焜黄】枯黄。【徒】白白地。",
      theme: "由园葵盛衰、江河东去不复返起兴，深刻劝勉人们珍惜大好青春时光，趁早发奋努力。",
      blankLineIndex: 4,
      blankAnswer: "少壮不努力，老大徒伤悲",
      examPoint: "劝学惜时最高频名句：“少壮不努力，老大徒伤悲”。"
    },
    {
      id: "p616",
      grade: 6,
      title: "马诗",
      dynasty: "唐",
      author: "李贺",
      lines: [
        { text: "大漠沙如雪，", pinyin: "dà mò shā rú xuě，" },
        { text: "燕山月似钩。", pinyin: "yān shān yuè sì gōu。" },
        { text: "何当金络脑，", pinyin: "hé dāng jīn luò nǎo，" },
        { text: "快走踏清秋。", pinyin: "kuài zǒu tà qīng qiū。" }
      ],
      notes: "【燕山】山名（燕读 yān）。【何当】何时能够。【金络脑】用黄金装饰的马笼头，喻受重用。",
      theme: "托物言志，借渴望驰骋沙场的骏马，抒发诗人渴望建功立业、报效国家而又怀才不遇的愤慨。",
      blankLineIndex: 2,
      blankAnswer: "何当金络脑",
      examPoint: "必考读音：“燕山”的“燕”读 yān；与《石灰吟》《竹石》同为六下托物言志组诗。"
    },
    {
      id: "p617",
      grade: 6,
      title: "采薇（节选）",
      dynasty: "先秦",
      author: "诗经",
      lines: [
        { text: "昔我往矣，杨柳依依。", pinyin: "xī wǒ wǎng yǐ，yáng liǔ yī yī。" },
        { text: "今我来思，雨雪霏霏。", pinyin: "jīn wǒ lái sī，yù xuě fēi fēi。" }
      ],
      notes: "【昔】从前。【依依】柳枝随风轻柔摇曳。【思】语气词无实义。【雨雪】下雪（雨读 yù）。【霏霏】雪花纷飞貌。",
      theme: "以出征时春日柳依依对比归来时大雪纷飞，深切传达征人久戍思乡的悲凉沧桑。",
      blankLineIndex: 1,
      blankAnswer: "今我来思，雨雪霏霏",
      examPoint: "高频读音：“雨雪”的“雨”作动词读 yù（降下）；以乐景衬哀情，以哀景写哀情。"
    },
    {
      id: "p618",
      grade: 6,
      title: "春夜喜雨",
      dynasty: "唐",
      author: "杜甫",
      lines: [
        { text: "好雨知时节，当春乃发生。", pinyin: "hǎo yǔ zhī shí jié，dāng chūn nǎi fā shēng。" },
        { text: "随风潜入夜，润物细无声。", pinyin: "suí fēng qián rù yè，rùn wù xì wú shēng。" },
        { text: "野径云俱黑，江船火独明。", pinyin: "yě jìng yún jù hēi，jiāng chuán huǒ dú míng。" },
        { text: "晓看红湿处，花重锦官城。", pinyin: "xiǎo kàn hóng shī chù，huā zhòng jǐn guān chéng。" }
      ],
      notes: "【乃】就。【潜】悄悄地。【花重】花朵沾满雨水而显得沉甸甸（重读 zhòng）。",
      theme: "细腻刻画春雨应时而来、悄然润物的动人情态，洋溢着诗人对春雨的由衷喜悦。",
      blankLineIndex: 1,
      blankAnswer: "随风潜入夜，润物细无声",
      examPoint: "“随风潜入夜，润物细无声”常用来赞美老师潜移默化的教育之恩。"
    },
    {
      id: "p619",
      grade: 6,
      title: "早春呈水部张十八员外",
      dynasty: "唐",
      author: "韩愈",
      lines: [
        { text: "天街小雨润如酥，", pinyin: "tiān jiē xiǎo yǔ rùn rú sū，" },
        { text: "草色遥看近却无。", pinyin: "cǎo sè yáo kàn jìn què wú。" },
        { text: "最是一年春好处，", pinyin: "zuì shì yì nián chūn hǎo chù，" },
        { text: "绝胜烟柳满皇都。", pinyin: "jué shèng yān liǔ mǎn huáng dū。" }
      ],
      notes: "【天街】京城街道。【润如酥】细腻滑润像酥油一样。【绝胜】远远胜过。",
      theme: "敏锐捕捉早春细雨朦胧、草芽初萌若隐若现的独特韵味，赞叹早春胜过暮春。",
      blankLineIndex: 1,
      blankAnswer: "草色遥看近却无",
      examPoint: "观察细节：“遥看”一片淡绿，“近却无”因嫩草刚冒芽还很稀疏。"
    },
    {
      id: "p620",
      grade: 6,
      title: "江上渔者",
      dynasty: "宋",
      author: "范仲淹",
      lines: [
        { text: "江上往来人，", pinyin: "jiāng shàng wǎng lái rén，" },
        { text: "但爱鲈鱼美。", pinyin: "dàn ài lú yú měi。" },
        { text: "君看一叶舟，", pinyin: "jūn kàn yí yè zhōu，" },
        { text: "出没风波里。", pinyin: "chū mò fēng bō lǐ。" }
      ],
      notes: "【但】只。【一叶舟】像一片树叶般单薄的小船。【出没】一会儿出现一会儿隐没（没读 mò）。",
      theme: "以岸上食客只知品尝鲈鱼鲜美，对比渔民风浪搏命的艰辛，寄托对底层劳动者的深切同情。",
      blankLineIndex: 3,
      blankAnswer: "出没风波里",
      examPoint: "多音字“没”读 mò；对比手法突出渔民捕鱼的艰险。"
    },
    {
      id: "p621",
      grade: 6,
      title: "泊船瓜洲",
      dynasty: "宋",
      author: "王安石",
      lines: [
        { text: "京口瓜洲一水间，", pinyin: "jīng kǒu guā zhōu yì shuǐ jiàn，" },
        { text: "钟山只隔数重山。", pinyin: "zhōng shān zhǐ gé shù chóng shān。" },
        { text: "春风又绿江南岸，", pinyin: "chūn fēng yòu lǜ jiāng nán àn，" },
        { text: "明月何时照我还？", pinyin: "míng yuè hé shí zhào wǒ huán？" }
      ],
      notes: "【间】隔开（读 jiàn）。【绿】吹绿（形容词作动词）。【还】回来。",
      theme: "写泊舟瓜洲遥望故乡钟山，借春风明月抒发浓郁绵长的思乡之情。",
      blankLineIndex: 2,
      blankAnswer: "春风又绿江南岸",
      examPoint: "经典炼字：“绿”字化静为动，写出春风吹拂下江南瞬间生机盎然的画面。"
    },
    {
      id: "p622",
      grade: 6,
      title: "游园不值",
      dynasty: "宋",
      author: "叶绍翁",
      lines: [
        { text: "应怜屐齿印苍苔，", pinyin: "yīng lián jī chǐ yìn cāng tái，" },
        { text: "小扣柴扉久不开。", pinyin: "xiǎo kòu chái fēi jiǔ bù kāi。" },
        { text: "春色满园关不住，", pinyin: "chūn sè mǎn yuán guān bú zhù，" },
        { text: "一枝红杏出墙来。", pinyin: "yì zhī hóng xìng chū qiáng lái。" }
      ],
      notes: "【不值】没有遇到主人。【屐齿】木底鞋下的齿。【柴扉】柴门。",
      theme: "写访友未遇却见红杏探出墙头，赞美满园春色勃勃生机，也蕴含新生美好事物不可阻挡的哲理。",
      blankLineIndex: 2,
      blankAnswer: "春色满园关不住",
      examPoint: "以小见大：由墙外“一枝红杏”想象出墙内“满园春色”。"
    },
    {
      id: "p623",
      grade: 6,
      title: "送元二使安西",
      dynasty: "唐",
      author: "王维",
      lines: [
        { text: "渭城朝雨浥轻尘，", pinyin: "wèi chéng zhāo yǔ yì qīng chén，" },
        { text: "客舍青青柳色新。", pinyin: "kè shè qīng qīng liǔ sè xīn。" },
        { text: "劝君更尽一杯酒，", pinyin: "quàn jūn gèng jìn yì bēi jiǔ，" },
        { text: "西出阳关无故人。", pinyin: "xī chū yáng guān wú gù rén。" }
      ],
      notes: "【浥】沾湿（读 yì）。【客舍】旅店。【更尽】再喝完。【阳关】古关名，出关即荒凉大漠。",
      theme: "借清晨细雨杨柳与临别劝酒，抒发对友人远赴荒凉边塞的深切牵挂与惜别深情。",
      blankLineIndex: 3,
      blankAnswer: "西出阳关无故人",
      examPoint: "意象考点：古诗中“柳”谐音“留”，常表达挽留送别之意；此诗又名《阳关三叠》。"
    },
    {
      id: "p624",
      grade: 6,
      title: "卜算子·送鲍浩然之浙东",
      dynasty: "宋",
      author: "王观",
      lines: [
        { text: "水是眼波横，山是眉峰聚。", pinyin: "shuǐ shì yǎn bō héng，shān shì méi fēng jù。" },
        { text: "欲问行人去那边？眉眼盈盈处。", pinyin: "yù wèn xíng rén qù nǎ biān？méi yǎn yíng yíng chù。" },
        { text: "才始送春归，又送君归去。", pinyin: "cái shǐ sòng chūn guī，yòu sòng jūn guī qù。" },
        { text: "若到江南赶上春，千万和春住。", pinyin: "ruò dào jiāng nán gǎn shàng chūn，qiān wàn hé chūn zhù。" }
      ],
      notes: "【眼波横】形容水像美人流动的眼波。【眉峰聚】形容山像美人蹙起的眉毛。【才始】刚刚。",
      theme: "把江南山水比作美人眉眼，叮嘱友人赶上江南春光并好好留住，深情别致、祝福真挚。",
      blankLineIndex: 3,
      blankAnswer: "若到江南赶上春，千万和春住",
      examPoint: "奇特比喻：以美人“眼波”喻水、“眉峰”喻山；“千万和春住”寄寓美好祝愿。"
    },
    {
      id: "p625",
      grade: 6,
      title: "浣溪沙（游蕲水清泉寺）",
      dynasty: "宋",
      author: "苏轼",
      lines: [
        { text: "山下兰芽短浸溪，松间沙路净无泥，萧萧暮雨子规啼。", pinyin: "shān xià lán yá duǎn jìn xī，sōng jiān shā lù jìng wú ní，xiāo xiāo mù yǔ zǐ guī tí。" },
        { text: "谁道人生无再少？门前流水尚能西！休将白发唱黄鸡。", pinyin: "shuí dào rén shēng wú zài shào？mén qián liú shuǐ shàng néng xī！xiū jiāng bái fà chàng huáng jī。" }
      ],
      notes: "【再少】再回到年轻时代。【休将】不要。【唱黄鸡】比喻感叹时光易逝、年华老去。",
      theme: "借清泉寺门前溪水向西流淌，一扫暮春悲叹，展现词人旷达乐观、不服老的积极人生态度。",
      blankLineIndex: 1,
      blankAnswer: "谁道人生无再少？门前流水尚能西！休将白发唱黄鸡",
      examPoint: "乐观哲理名句：“谁道人生无再少？门前流水尚能西！”反问句气势昂扬。"
    },
    {
      id: "p626",
      grade: 6,
      title: "清平乐（春归何处）",
      dynasty: "宋",
      author: "黄庭坚",
      lines: [
        { text: "春归何处？寂寞无行路。", pinyin: "chūn guī hé chù？jì mò wú xíng lù。" },
        { text: "若有人知春去处，唤取归来同住。", pinyin: "ruò yǒu rén zhī chūn qù chù，huàn qǔ guī lái tóng zhù。" },
        { text: "春无踪迹谁知？除非问取黄鹂。", pinyin: "chūn wú zōng jì shuí zhī？chú fēi wèn qǔ huáng lí。" },
        { text: "百啭无人能解，因风飞过蔷薇。", pinyin: "bǎi zhuàn wú rén néng jiě，yīn fēng fēi guò qiáng wēi。" }
      ],
      notes: "【唤取】唤来。【百啭】形容黄鹂婉转多变的鸣叫。【因风】借着风势。",
      theme: "运用拟人与奇特想象四处寻春、问鸟留春，婉转抒发惜春恋春的细腻情感。",
      blankLineIndex: 1,
      blankAnswer: "若有人知春去处，唤取归来同住",
      examPoint: "想象奇特：把春天当作可以同住的好友，又向黄鹂打听春天行踪。"
    }
  ];

  window.CHINESE_DATA.poems = window.CHINESE_DATA.poems.concat(UPPER_POEMS);
})();
