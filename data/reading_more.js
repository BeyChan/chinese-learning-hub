// 扩充阅读理解精读真题（最新人教统编版 1–5 年级再增 15 篇，总计 25 篇）
window.CHINESE_DATA = window.CHINESE_DATA || {};
window.CHINESE_DATA.readingPassages = window.CHINESE_DATA.readingPassages || [];

window.CHINESE_DATA.readingPassages.push(
  // ==================== 一年级新增 3 篇（全逐字注音） ====================
  {
    id: "rp1c",
    grade: 1,
    gradeRange: "一年级 · 统编低段",
    title: "会飞的小伞",
    source: "一年级自然科普精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          {
            id: "s1",
            text: "草地上长着许多蒲公英，它们顶着毛茸茸的白绒球，像一把把白色的小伞。",
            pinyin: "cǎo dì shàng zhǎng zhe xǔ duō pú gōng yīng tā men dǐng zhe máo róng róng de bái róng qiú xiàng yì bǎ bǎ bái sè de xiǎo sǎn"
          }
        ]
      },
      {
        id: "p2",
        sentences: [
          {
            id: "s2",
            text: "一阵微风吹过，小伞们排着队飞上了蓝天。",
            pinyin: "yí zhèn wēi fēng chuī guò xiǎo sǎn men pái zhe duì fēi shàng le lán tiān"
          },
          {
            id: "s3",
            text: "有的落到了小河边，有的落到了山坡上，还有的落到了公园的泥土里。",
            pinyin: "yǒu de luò dào le xiǎo hé biān yǒu de luò dào le shān pō shàng hái yǒu de luò dào le gōng yuán de ní tǔ lǐ"
          }
        ]
      },
      {
        id: "p3",
        sentences: [
          {
            id: "s4",
            text: "到了第二年春天，这些落下来的小种子就长出了新的蒲公英。",
            pinyin: "dào le dì èr nián chūn tiān zhè xiē luò xià lái de xiǎo zhǒng zi jiù zhǎng chū le xīn de pú gōng yīng"
          }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "找比喻对象",
        question: "短文里的“会飞的小伞”指的是什么植物？",
        clueIds: ["s1"],
        answer: "指的是蒲公英（的种子/白绒球）。",
        scoringPoints: ["准确找出：蒲公英"]
      },
      {
        id: "q2",
        type: "提取地点信息",
        question: "蒲公英的小伞被微风吹到了哪三个地方？",
        clueIds: ["s3"],
        answer: "落到了小河边、山坡上和公园的泥土里。",
        scoringPoints: ["找全三个地点：小河边、山坡上、公园的泥土里"]
      }
    ]
  },
  {
    id: "rp1d",
    grade: 1,
    gradeRange: "一年级 · 统编低段",
    title: "月亮船",
    source: "一年级想象童话精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          {
            id: "s1",
            text: "夜晚，弯弯的月亮挂在深蓝的天空上，像一只金色的小船。",
            pinyin: "yè wǎn wān wān de yuè liang guà zài shēn lán de tiān kōng shàng xiàng yì zhī jīn sè de xiǎo chuán"
          }
        ]
      },
      {
        id: "p2",
        sentences: [
          {
            id: "s2",
            text: "小星星们眨着眼睛，坐着月亮船去旅行。",
            pinyin: "xiǎo xīng xing men zhǎ zhe yǎn jing zuò zhe yuè liang chuán qù lǚ xíng"
          },
          {
            id: "s3",
            text: "它们飞过安静的森林，飞过闪闪发亮的大海，最后悄悄停在了小朋友的窗前。",
            pinyin: "tā men fēi guò ān jìng de sēn lín fēi guò shǎn shǎn fā liàng de dà hǎi zuì hòu qiāo qiāo tíng zài le xiǎo péng you de chuāng qián"
          }
        ]
      },
      {
        id: "p3",
        sentences: [
          {
            id: "s4",
            text: "月亮船轻轻摇晃着，仿佛在唱一首温柔的摇篮曲。",
            pinyin: "yuè liang chuán qīng qīng yáo huàng zhe fǎng fú zài chàng yì shǒu wēn róu de yáo lán qǔ"
          }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "积累词语搭配",
        question: "照样子从文中找词填空：（弯弯）的月亮、（ ）的天空、（ ）的森林。",
        clueIds: ["s1", "s3"],
        answer: "（深蓝）的天空、（安静）的森林。",
        scoringPoints: ["准确对应原文修饰词：深蓝、安静"]
      },
      {
        id: "q2",
        type: "提取路线信息",
        question: "小星星坐着月亮船飞过了哪里？最后停在了哪里？",
        clueIds: ["s3"],
        answer: "飞过了安静的森林和闪闪发亮的大海，最后停在了小朋友的窗前。",
        scoringPoints: ["飞过：森林、大海", "停在：小朋友的窗前"]
      }
    ]
  },
  {
    id: "rp1e",
    grade: 1,
    gradeRange: "一年级 · 统编低段",
    title: "勤劳的小蜜蜂",
    source: "一年级动物观察精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          {
            id: "s1",
            text: "天刚亮，太阳公公露出笑脸，小蜜蜂就背着小篮子飞出家门了。",
            pinyin: "tiān gāng liàng tài yáng gōng gong lù chū xiào liǎn xiǎo mì fēng jiù bēi zhe xiǎo lán zi fēi chū jiā mén le"
          }
        ]
      },
      {
        id: "p2",
        sentences: [
          {
            id: "s2",
            text: "花园里开满了红的月季、黄的迎春花和紫的牵牛花。",
            pinyin: "huā yuán lǐ kāi mǎn le hóng de yuè jì huáng de yíng chūn huā hé zǐ de qiān niú huā"
          },
          {
            id: "s3",
            text: "小蜜蜂嗡嗡地唱着歌，在花丛中钻来钻去，忙着采花粉、酿甜蜜。",
            pinyin: "xiǎo mì fēng wēng wēng de chàng zhe gē zài huā cóng zhōng zuān lái zuān qù máng zhe cǎi huā fěn niàng tián mì"
          }
        ]
      },
      {
        id: "p3",
        sentences: [
          {
            id: "s4",
            text: "蝴蝶劝它歇一会儿，小蜜蜂摇摇头说：“趁着天气好，我要多采些蜜呢！”",
            pinyin: "hú dié quàn tā xiē yí huì er xiǎo mì fēng yáo yao tóu shuō chèn zhe tiān qì hǎo wǒ yào duō cǎi xiē mì ne"
          }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "找颜色与花名",
        question: "花园里开着哪三种花？分别是什么颜色的？",
        clueIds: ["s2"],
        answer: "红色的月季、黄色的迎春花、紫色的牵牛花。",
        scoringPoints: ["一一对应：红月季、黄迎春花、紫牵牛花"]
      },
      {
        id: "q2",
        type: "体会品质",
        question: "从第 3 段小蜜蜂的话里，你觉得它是一只怎样的小蜜蜂？",
        clueIds: ["s4"],
        answer: "是一只非常勤劳、爱劳动、珍惜时间的小蜜蜂。",
        scoringPoints: ["关键词：勤劳 / 爱劳动 / 珍惜时间"]
      }
    ]
  },

  // ==================== 二年级新增 3 篇（全逐字注音） ====================
  {
    id: "rp2c",
    grade: 2,
    gradeRange: "二年级 · 统编低段",
    title: "聪明的乌鸦找水喝",
    source: "二年级思维童话精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          {
            id: "s1",
            text: "烈日当空，一只口渴的乌鸦在沙漠边发现了一个半满水的细口瓷瓶。",
            pinyin: "liè rì dāng kōng yì zhī kǒu kě de wū yā zài shā mò biān fā xiàn le yí gè bàn mǎn shuǐ de xì kǒu cí píng"
          },
          {
            id: "s2",
            text: "可是瓶口太小，乌鸦伸长脖子也够不到水，急得直拍翅膀。",
            pinyin: "kě shì píng kǒu tài xiǎo wū yā shēn cháng bó zi yě gòu bú dào shuǐ jí de zhí pāi chì bǎng"
          }
        ]
      },
      {
        id: "p2",
        sentences: [
          {
            id: "s3",
            text: "乌鸦没有放弃，它围着瓶子转了两圈，发现路边有一根中空的干芦苇秆。",
            pinyin: "wū yā méi yǒu fàng qì tā wéi zhe píng zi zhuàn le liǎng quān fā xiàn lù biān yǒu yì gēn zhōng kōng de gān lú wěi gǎn"
          },
          {
            id: "s4",
            text: "它灵机一动，衔起芦苇秆插进瓶子里，像用吸管一样，痛痛快快地喝到了清凉的水。",
            pinyin: "tā líng jī yí dòng xián qǐ lú wěi gǎn chā jìn píng zi lǐ xiàng yòng xī guǎn yí yàng tòng tòng kuài kuài de hē dào le qīng liáng de shuǐ"
          }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "联系上下文解词",
        question: "“灵机一动”在文中是什么意思？乌鸦想出了什么新办法？",
        clueIds: ["s3", "s4"],
        answer: "“灵机一动”指突然想出了一个好主意。乌鸦用中空的干芦苇秆当吸管插进瓶子里喝到了水。",
        scoringPoints: ["解词：突然想到好主意", "具体办法：用干芦苇秆当吸管"]
      },
      {
        id: "q2",
        type: "启发思考",
        question: "遇到困难时，我们要向这只小乌鸦学习什么？",
        clueIds: ["s3", "s4"],
        answer: "遇到困难不要轻言放弃，要冷静观察周围、多动脑筋想办法解决。",
        scoringPoints: ["不放弃 + 善于观察、爱动脑筋"]
      }
    ]
  },
  {
    id: "rp2d",
    grade: 2,
    gradeRange: "二年级 · 统编低段",
    title: "风娃娃的礼物",
    source: "二年级自然故事精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          {
            id: "s1",
            text: "风娃娃长大了，妈妈说：“你去田野里帮人们做些好事吧！”",
            pinyin: "fēng wá wa zhǎng dà le mā ma shuō nǐ qù tián yě lǐ bāng rén men zuò xiē hǎo shì ba"
          }
        ]
      },
      {
        id: "p2",
        sentences: [
          {
            id: "s2",
            text: "风娃娃来到山坡上，看见大风车转得很慢，便深深吸了一口气，鼓起腮帮子使劲吹。",
            pinyin: "fēng wá wa lái dào shān pō shàng kàn jiàn dà fēng chē zhuàn de hěn màn biàn shēn shēn xī le yì kǒu qì gǔ qǐ sāi bāng zi shǐ jìn chuī"
          },
          {
            id: "s3",
            text: "大风车飞快地转起来，抽上来的河水流进秧田，秧苗喝足了水，笑着不住点头。",
            pinyin: "dà fēng chē fēi kuài de zhuàn qǐ lái chōu shàng lái de hé shuǐ liú jìn yāng tián yāng miáo hē zú le shuǐ xiào zhe bú zhù diǎn tóu"
          }
        ]
      },
      {
        id: "p3",
        sentences: [
          {
            id: "s4",
            text: "接着，风娃娃又轻轻吹动了河面上的白帆，纤夫们露出了开心的笑容。",
            pinyin: "jiē zhe fēng wá wa yòu qīng qīng chuī dòng le hé miàn shàng de bái fān qiàn fū men lù chū le kāi xīn de xiào róng"
          }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "概括信息",
        question: "风娃娃一共帮人们做了哪两件好事？",
        clueIds: ["s2", "s3", "s4"],
        answer: "第一件：吹动大风车抽水浇灌秧田；第二件：轻轻吹动河面上的白帆帮助纤夫行船。",
        scoringPoints: ["①吹转风车浇秧田", "②吹动白帆帮纤夫"]
      },
      {
        id: "q2",
        type: "体会拟人句",
        question: "“秧苗喝足了水，笑着不住点头”把秧苗当作什么来写？写出了什么？",
        clueIds: ["s3"],
        answer: "把秧苗当作人来写（拟人），生动写出了秧苗浇上水后充满生机、茁壮成长的样子。",
        scoringPoints: ["当作人来写/拟人", "写出秧苗生机勃勃"]
      }
    ]
  },
  {
    id: "rp2e",
    grade: 2,
    gradeRange: "二年级 · 统编低段",
    title: "蜗牛的奖杯",
    source: "二年级经典寓言精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          {
            id: "s1",
            text: "很久以前，蜗牛长着一对轻盈的翅膀，在一次飞行比赛中夺得了冠军，捧回了一座金灿灿的奖杯。",
            pinyin: "hěn jiǔ yǐ qián wō niú zhǎng zhe yí duì qīng yíng de chì bǎng zài yí cì fēi xíng bǐ sài zhōng duó dé le guàn jūn pěng huí le yí zuò jīn càn càn de jiǎng bēi"
          }
        ]
      },
      {
        id: "p2",
        sentences: [
          {
            id: "s2",
            text: "从此，蜗牛得意洋洋，生怕别人不知道自己是冠军，无论走到哪里，都把沉甸甸的奖杯背在背上。",
            pinyin: "cóng cǐ wō niú dé yì yáng yáng shēng pà bié rén bù zhī dào zì jǐ shì guàn jūn wú lùn zǒu dào nǎ lǐ dōu bǎ chén diàn diàn de jiǎng bēi bēi zài bèi shàng"
          },
          {
            id: "s3",
            text: "它再也不肯练习飞行了。天长日久，奖杯粘在了它的背上，变成了坚硬的外壳，翅膀也慢慢退化了。",
            pinyin: "tā zài yě bù kěn liàn xí fēi xíng le tiān cháng rì jiǔ jiǎng bēi zhān zài le tā de bèi shàng biàn chéng le jiān yìng de wài ké chì bǎng yě màn màn tuì huà le"
          }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "找因果关系",
        question: "蜗牛为什么后来失去了翅膀，只能背着硬壳慢慢爬行？",
        clueIds: ["s2", "s3"],
        answer: "因为夺冠后它得意洋洋，天天背着沉重的奖杯炫耀，再也不练习飞行，久而久之奖杯变成了硬壳，翅膀退化了。",
        scoringPoints: ["骄傲炫耀、背着奖杯不放", "不再练习导致翅膀退化"]
      },
      {
        id: "q2",
        type: "明白寓言道理",
        question: "读了这个故事，你想对曾经骄傲的小蜗牛说些什么？",
        clueIds: ["s2", "s3"],
        answer: "取得成绩后不能骄傲自满、躺在过去的荣誉上停步不前，要保持谦虚，继续努力。",
        scoringPoints: ["谦虚使人进步，骄傲使人落后"]
      }
    ]
  },

  // ==================== 三年级新增 3 篇 ====================
  {
    id: "rp3c",
    grade: 3,
    gradeRange: "三年级 · 统编中段",
    title: "向阳而生的向日葵",
    source: "三年级“中心句与观察”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "乡下爷爷的院子边种着一排向日葵，它们不仅长得高大，而且非常有趣。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "盛夏时节，向日葵绽放出金灿灿的大花盘，像一张张灿烂的笑脸。" },
          { id: "s3", text: "我连续观察了三天，发现了一个奇妙的秘密：清晨，花盘整齐地朝向东边迎接朝阳；中午，它们昂首仰望头顶的烈日；傍晚，又齐刷刷地转向西边目送夕阳。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "到了秋天，花瓣渐渐凋落，沉甸甸的花盘里结满了饱满的瓜子，向日葵谦虚地低下了头，像在感谢阳光和雨露的滋养。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "找中心句",
        question: "第 1 段在全文中起什么作用？画出概括向日葵特点的两个词语。",
        clueIds: ["s1"],
        answer: "第 1 段是全文的总起句（中心句），引出下文。两个特点词是“高大”“有趣”。",
        scoringPoints: ["作用：总起全文/中心句", "关键词：高大、有趣"]
      },
      {
        id: "q2",
        type: "梳理观察顺序",
        question: "第 2 段作者是按什么时间顺序观察向日葵的？发现了什么秘密？",
        clueIds: ["s3"],
        answer: "按“清晨 → 中午 → 傍晚”一天的时间顺序观察，发现向日葵的花盘会一直跟着太阳的方向转动。",
        scoringPoints: ["时间顺序：清晨、中午、傍晚", "秘密：花盘随太阳转动"]
      }
    ]
  },
  {
    id: "rp3d",
    grade: 3,
    gradeRange: "三年级 · 统编中段",
    title: "雨中的邮递员叔叔",
    source: "三年级“写人与理解词意”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "周末午后，天空中乌云翻滚，不一会儿便下起了倾盆大雨，路上的行人纷纷躲进屋檐下避雨。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "这时，巷口传来清脆的铃铛声。只见邮递员叔叔骑着那辆墨绿色的自行车，顶着风雨吃力地蹬了过来。" },
          { id: "s3", text: "他身上穿着雨衣，可裤脚和布鞋早已被雨水浸透，一走一踩都冒着水花。但他却把胸前那个装着信件和包裹的帆布袋严严实实地捂在雨衣里面，生怕淋湿了一丁点儿。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "他按响我家门铃，递过爷爷盼了许久的挂号信，抹了一把脸上的雨水，笑着说：“信封干干的，没受潮！”说完，又转身骑进茫茫雨幕中。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "联系上下文解词",
        question: "联系上下文，说说第 1 段“倾盆大雨”的意思。",
        clueIds: ["s1"],
        answer: "本义指雨大得像从盆里倒下来一样；在文中形容周末午后的这场雨下得非常急、非常大，行人都被迫躲雨。",
        scoringPoints: ["本义：像用盆倒一样大的雨", "文中指：这场雨非常猛烈"]
      },
      {
        id: "q2",
        type: "分析人物品质",
        question: "从邮递员叔叔宁可淋湿自己也要护住邮袋的细节中，你体会到他怎样的品质？",
        clueIds: ["s3", "s4"],
        answer: "体会到他忠于职守、认真负责、不怕辛苦、一心为居民着想的可贵品质。",
        scoringPoints: ["品质词：尽职尽责/认真负责/不怕辛苦", "结合保护邮袋事例"]
      }
    ]
  },
  {
    id: "rp3e",
    grade: 3,
    gradeRange: "三年级 · 统编中段",
    title: "家乡的小溪",
    source: "三年级“写景修辞赏析”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "村口有一条清澈见底的小溪，像一条银白色的丝带，静静地绕过青翠的山脚。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "溪水真清啊，清得能看见水底五颜六色的鹅卵石；溪水真凉啊，把小脚丫伸进去，暑气立刻消散了一大半；溪水真欢啊，撞在石头上溅起雪白的浪花，叮叮咚咚地唱着歌向远方奔去。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s3", text: "傍晚，夕阳把溪面染成了碎金子，鸭群嘎嘎叫着游回家，小溪里飘满了村庄的欢声笑语。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "赏析排比句",
        question: "第 2 段运用了什么修辞手法？写出了小溪哪三个特点？",
        clueIds: ["s2"],
        answer: "运用了排比（和拟人）的修辞手法，节奏鲜明、增强语势，淋漓尽致地写出了小溪“清、凉、欢”三个特点，表达了对家乡小溪的喜爱之情。",
        scoringPoints: ["修辞：排比", "三个特点：清、凉、欢", "情感：喜爱家乡"]
      },
      {
        id: "q2",
        type: "提取修辞画面",
        question: "文章先后把小溪和夕阳下的溪面比作了什么？",
        clueIds: ["s1", "s3"],
        answer: "把小溪比作“银白色的丝带”，把夕阳映照下的溪面比作“碎金子”。",
        scoringPoints: ["银白色的丝带", "碎金子"]
      }
    ]
  },

  // ==================== 四年级新增 3 篇 ====================
  {
    id: "rp4c",
    grade: 4,
    gradeRange: "四年级 · 统编中段",
    title: "江畔晚霞",
    source: "四年级“边读边想象画面”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "夏日的傍晚，一场阵雨刚刚停歇，我和爸爸漫步在江堤上，偶遇了一场令人屏息的晚霞。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "起初，西边的云层只镶了一道淡淡的金边。眨眼工夫，天空仿佛被打翻了调色盘，橘红、绛紫、玫瑰粉层层叠叠地铺展开来。" },
          { id: "s3", text: "云朵的形状也瞬息万变：一会儿像奔腾的骏马扬起烈焰般的鬃毛，一会儿又像展翅欲飞的凤凰掠过江面。江水倒映着绚烂的天空，波光粼粼，分不清哪是水、哪是云。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "大约二十分钟后，晚霞渐渐褪去，暮色温柔地笼罩下来，可那片灿烂的霞光却久久印在了我的脑海里。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "梳理景物变化",
        question: "第 2 段从哪两个方面写出了晚霞的美？表现了晚霞怎样的特点？",
        clueIds: ["s2", "s3"],
        answer: "从“颜色”和“形状”两个方面来写，表现了晚霞色彩绚丽丰富、形状千变万化（瞬息万变）的特点。",
        scoringPoints: ["两个角度：颜色 + 形状", "特点：色彩绚丽、变化极快"]
      },
      {
        id: "q2",
        type: "理解词语",
        question: "结合第 2 段内容，解释“瞬息万变”的意思。",
        clueIds: ["s3"],
        answer: "本义指在极短的时间内发生很多变化；在文中指傍晚云朵的形状一会儿像骏马、一会儿像凤凰，变化非常迅速丰富。",
        scoringPoints: ["本义：极短时间变化很多", "结合文中云朵形状变化说明"]
      }
    ]
  },
  {
    id: "rp4d",
    grade: 4,
    gradeRange: "四年级 · 统编中段",
    title: "石缝里的小野菊",
    source: "四年级“批注提问与谈启示”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "在老城墙一道狭窄的砖缝里，竟然倔强地长出了一株小野菊。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "那里没有肥沃的泥土，只有一点点风吹来的尘沙；也没有园丁浇水施肥，全靠老天偶降的几滴雨水。" },
          { id: "s3", text: "盛夏的烈日炙烤着城墙，我以为它一定熬不过去了。可深秋再经过时，它不仅活着，还在寒风中绽放出三朵明黄的小花，虽不名贵，却精神抖擞。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "站在城墙下，我忽然明白：生命的高贵不在于拥有多优越的条件，而在于身处逆境时依然不屈向上、努力开花。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "分析写作手法",
        question: "第 2 段写砖缝里“没有肥沃的泥土”“没有园丁浇水”“烈日炙烤”，这样写有什么作用？",
        clueIds: ["s2", "s3"],
        answer: "通过写生长环境的极端恶劣，有力地反衬出石缝里小野菊顽强不屈、积极向上的强大生命力。",
        scoringPoints: ["环境恶劣的反衬作用", "突出小野菊顽强的生命力"]
      },
      {
        id: "q2",
        type: "联系生活谈启示",
        question: "读完这篇文章，联系自己的学习或生活实际，说说你获得了什么启发？",
        clueIds: ["s4"],
        answer: "文章告诉我们在困难面前不能抱怨退缩，要像小野菊一样顽强拼搏。以后学习上遇到难题时，我也要迎难而上，坚持把问题攻克。",
        scoringPoints: ["先扣文章道理（逆境不屈）", "再联系自己生活/学习实际"]
      }
    ]
  },
  {
    id: "rp4e",
    grade: 4,
    gradeRange: "四年级 · 统编中段",
    title: "聪明的“气象员”——蚂蚁",
    source: "四年级“科普阅读与提问”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "农谚说：“蚂蚁搬家蛇过道，明日必有大雨到。”小小的蚂蚁真的能预报天气吗？" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "原来，蚂蚁的触角对空气湿度的变化极其敏感。大雨来临前，空气湿度会明显增大，地势低洼的蚁巢很快就会变得潮湿闷热。" },
          { id: "s3", text: "为了防止雨水灌进洞穴淹没卵和食物，工蚁们便会齐心协力，把蚁卵和粮食衔到地势较高的安全地带，这就是我们看到的“蚂蚁搬家”。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "不过，科学家也提醒我们，蚂蚁搬家有时也可能是为了寻找新食物或躲避天敌，因此不能百分之百单凭蚂蚁搬家就断定一定会下雨。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "修辞与结构作用",
        question: "第 1 段以问句结尾（“小小的蚂蚁真的能预报天气吗？”），有什么作用？",
        clueIds: ["s1"],
        answer: "运用了设问（引起思考），制造悬念、激发读者阅读兴趣，并自然引出下文对蚂蚁搬家原因的科学解释。",
        scoringPoints: ["吸引读者兴趣/引起思考", "自然引出下文"]
      },
      {
        id: "q2",
        type: "全面提取信息",
        question: "蚂蚁搬家一定是因为要下雨吗？请结合全文完整回答。",
        clueIds: ["s2", "s3", "s4"],
        answer: "不一定。大雨前空气湿度增大确实会促使蚂蚁往高处搬家，但有时也可能是为了寻找新食物或躲避天敌。",
        scoringPoints: ["表态：不一定", "答全三种可能原因：防雨、找食物、避天敌"]
      }
    ]
  },

  // ==================== 五年级新增 3 篇 ====================
  {
    id: "rp5c",
    grade: 5,
    gradeRange: "五年级 · 统编高段（借物抒情）",
    title: "外婆的桂花糕",
    source: "五年级“借助具体事物抒情”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "每到秋风送爽、丹桂飘香的时节，街角糕点铺飘出的阵阵甜香，总会勾起我对远方外婆的思念。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "小时候住在江南小镇，院子里有两棵老桂树。每年九月，外婆都会在树下铺开干净的蓝印花布，轻轻摇晃树枝，金黄的桂花便像下了一场香甜的细雨，簌簌落满布面。" },
          { id: "s3", text: "外婆把挑净枝叶的桂花用白糖腌渍在青瓷罐里，等我放学回家，便拌进糯米粉里上锅蒸。揭开木盖的那一刻，滚烫的白汽裹着浓郁的桂花香弥漫整间老屋，咬一口软糯清甜，连呼出的气都是香的。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "后来我们搬进了北方的高楼，超市里也能买到包装精美的桂花糕，可我总觉得，哪一种都比不上外婆亲手蒸的那一笼——因为那里面，藏着外婆满头的银丝与我整个童年的暖阳。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "赏析比喻与细节",
        question: "品读第 2 段“金黄的桂花便像下了一场香甜的细雨，簌簌落满布面”，说说表达效果。",
        clueIds: ["s2"],
        answer: "运用了比喻的修辞手法，把飘落的桂花比作“香甜的细雨”，并结合“簌簌”的听觉细节，生动写出了桂花纷纷扬扬飘落的唯美画面，表达了作者对童年摇桂花时光的深深怀念。",
        scoringPoints: ["手法：比喻（桂花比作细雨）", "内容：写出飘落轻柔唯美、香气醉人", "情感：怀念童年与外婆"]
      },
      {
        id: "q2",
        type: "体会对比与深层情感",
        question: "第 3 段为什么要把超市“包装精美的桂花糕”和外婆蒸的桂花糕作对比？",
        clueIds: ["s4"],
        answer: "通过对比，突出外婆亲手蒸的桂花糕无可替代，因为它寄托着外婆的疼爱和作者对童年与故乡亲人的深切思念（呼应统编五上《桂花雨》同类写法）。",
        scoringPoints: ["对比手法", "突出亲情与思念不可替代"]
      }
    ]
  },
  {
    id: "rp5d",
    grade: 5,
    gradeRange: "五年级 · 统编高段（说明文）",
    title: "深海里的“发光精灵”",
    source: "五年级“说明方法与语言”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "在阳光无法到达的深海世界，四周漆黑一片，但这里却并非死寂无声，而是闪烁着无数梦幻般的光点——超过 75% 的深海生物都拥有自己发光的本领。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "深海生物发光的主要目的有三个：捕食、防御和寻找同伴。例如，外形奇特的鮟鱇鱼头顶长着一根像小灯笼一样的“钓竿”，它轻轻晃动发光的诱饵，就能把好奇的小鱼小虾吸引到嘴边。" },
          { id: "s3", text: "再比如，有些深海乌贼遇到天敌追击时，不会喷黑墨，而是喷出一团耀眼的蓝色“光云”，趁敌人被强光晃晕的瞬间迅速逃之夭夭。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "更奇妙的是，生物发出的光几乎不产生热量，被称为“冷光”，能量转化效率高达 90% 以上，远远超过人类普通的白炽灯。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "说明方法及作用",
        question: "第 2 段介绍鮟鱇鱼时运用了哪两种说明方法？有什么作用？",
        clueIds: ["s2"],
        answer: "运用了举例子和打比方（把发光器官比作“小灯笼”“钓竿”）的说明方法，具体真实又生动形象地说明了深海生物如何利用发光来捕食。",
        scoringPoints: ["说明方法：举例子 + 打比方", "作用：具体生动地说明深海生物发光捕食的本领"]
      },
      {
        id: "q2",
        type: "说明文词语准确性",
        question: "第 3 段“生物发出的光几乎不产生热量”中，“几乎”一词能否删去？为什么？",
        clueIds: ["s4"],
        answer: "不能删去。“几乎”表示非常接近、绝大部分，说明生物发光产生极微小的热量但并非完全为零；删去后变成“完全不产生热量”，表述过于绝对，与科学事实不符。这体现了说明文语言的准确性、严谨性。",
        scoringPoints: ["表态不能删", "解释“几乎”表程度接近", "删去变绝对与事实不符", "体现说明文语言准确性"]
      }
    ]
  },
  {
    id: "rp5e",
    grade: 5,
    gradeRange: "五年级 · 统编高段（写人记事）",
    title: "那把磨破的旧雨伞",
    source: "五年级“场景细节与标题含义”精读",
    paragraphs: [
      {
        id: "p1",
        sentences: [
          { id: "s1", text: "阳台的储物箱里，一直珍藏着一把伞骨微微生锈、伞柄磨得发白的深蓝色旧雨伞。" }
        ]
      },
      {
        id: "p2",
        sentences: [
          { id: "s2", text: "那年冬天的一个傍晚，冷雨夹着雪粒打在脸上生疼。我发烧请假提前离校，爷爷接到电话，来不及穿棉袄，抓起这把旧雨伞就急匆匆赶到校门口。" },
          { id: "s3", text: "回家的路上风大得几乎要把伞吹翻，爷爷一只手紧紧攥着伞柄顶住狂风，另一只手揽着我的肩膀，把整把伞死死地倾向我这边。我躲在干燥温暖的伞下，却没注意到爷爷的左肩早已在冷雨里湿透，水珠顺着他花白的鬓角往下淌。" }
        ]
      },
      {
        id: "p3",
        sentences: [
          { id: "s4", text: "到家后，爷爷先忙着给我熬姜汤，自己却冻得连打了几个喷嚏。如今家里买了好几把轻便的新伞，可我始终舍不得丢掉这把旧雨伞——它撑起的，是爷爷沉甸甸的爱。" }
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "细节描写赏析",
        question: "第 2 段画线句（“爷爷一只手紧紧攥着伞柄……水珠顺着他花白的鬓角往下淌”）是如何刻画爷爷的？",
        clueIds: ["s3"],
        answer: "运用了动作描写（“攥”“顶”“揽”“死死地倾向”）和细节对比（“我”干燥温暖 vs 爷爷左肩湿透、水珠淌下），感人至深地刻画了爷爷不顾自己寒冷、一心呵护孙辈的深沉慈爱。",
        scoringPoints: ["动作描写 + 对比细节", "突出爷爷无私关爱晚辈的品质"]
      },
      {
        id: "q2",
        type: "标题的作用",
        question: "文章以《那把磨破的旧雨伞》为题，有什么妙处？",
        clueIds: ["s1", "s4"],
        answer: "①点明写作对象，以“旧雨伞”作为线索贯穿全文（开头珍藏 → 中间雨中撑伞 → 结尾不舍丢弃）；②设置悬念，引发读者思考为什么珍藏一把磨破的旧伞；③象征爷爷无私深沉的爱，揭示文章主旨。",
        scoringPoints: ["线索贯穿全文", "设置悬念吸引读者", "象征亲情、点明主旨"]
      }
    ]
  }
);
