// 小学 1–6 年级基础知识库全面扩充：多音字、易错形近字/同音字、语文园地成语、修辞、病句与关联词
(function () {
  window.CHINESE_DATA = window.CHINESE_DATA || {};
  const F = window.CHINESE_DATA.foundations;
  if (!F) return;

  // ==================== 1. 高频多音字扩充（+55 组，合计 80 组） ====================
  const MORE_POLYPHONES = [
    {
      char: "地",
      grades: [1, 2],
      readings: [
        { pinyin: "dì", meaning: "土地、地方", words: "大地、土地、草地" },
        { pinyin: "de", meaning: "结构助词，用在动词前", words: "飞快地跑、轻轻地说" }
      ],
      tip: "用在动词前面修饰动作时读轻声 de，其余读 dì。"
    },
    {
      char: "得",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "dé", meaning: "得到、获得", words: "得到、得意、取得" },
        { pinyin: "děi", meaning: "必须、需要", words: "非得、总得、可得注意" },
        { pinyin: "de", meaning: "结构助词，用在动词后", words: "跑得快、写得好" }
      ],
      tip: "表示“必须”读 děi；用在动词后面补充程度读轻声 de。"
    },
    {
      char: "和",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "hé", meaning: "和平、连词“与”", words: "和平、暖和、我和你" },
        { pinyin: "hè", meaning: "跟着唱、响应", words: "唱和、附和、一唱一和" },
        { pinyin: "huó", meaning: "在粉状物中加水搅拌", words: "和面、和泥" },
        { pinyin: "huò", meaning: "搅拌、混合", words: "和药、和稀泥" }
      ],
      tip: "“和面、和泥”读 huó；“附和、唱和”读 hè。"
    },
    {
      char: "空",
      grades: [1, 2],
      readings: [
        { pinyin: "kōng", meaning: "天空、里面没东西", words: "天空、空气、空手" },
        { pinyin: "kòng", meaning: "腾出来、空闲", words: "空白、空地、有空" }
      ],
      tip: "表示“空闲、留出的地方”读四声 kòng。"
    },
    {
      char: "都",
      grades: [1, 2],
      readings: [
        { pinyin: "dōu", meaning: "全部、全", words: "都是、大家都很棒" },
        { pinyin: "dū", meaning: "大城市、首都", words: "首都、都市、天都峰" }
      ],
      tip: "指“首都、大城市、天都峰”时读 dū。"
    },
    {
      char: "为",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "wéi", meaning: "做、成为、充当", words: "作为、认为、成为" },
        { pinyin: "wèi", meaning: "因为、替、给", words: "因为、为什么、为人民服务" }
      ],
      tip: "表示“因为、为了、替”时读四声 wèi。"
    },
    {
      char: "分",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "fēn", meaning: "分开、分配、分数", words: "分开、十分、分数" },
        { pinyin: "fèn", meaning: "成分、职责范围", words: "水分、养分、过分、本分" }
      ],
      tip: "表示“成分、名分、程度”读四声 fèn（如水分、过分）。"
    },
    {
      char: "行",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "xíng", meaning: "走、可以、做", words: "行走、不行、人行道" },
        { pinyin: "háng", meaning: "行列、行业、银行", words: "一行白鹭、银行、行业" }
      ],
      tip: "指“排成一排、行业、银行”读 háng。"
    },
    {
      char: "还",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "hái", meaning: "仍然、尚且、更", words: "还有、还是、很好" },
        { pinyin: "huán", meaning: "归还、返回", words: "还书、归还、还乡" }
      ],
      tip: "表示“归还、回来”时读 huán。"
    },
    {
      char: "教",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "jiāo", meaning: "把知识或技能传给人（动词）", words: "教书、教唱歌、教我写字" },
        { pinyin: "jiào", meaning: "指导、教育、教室", words: "教室、教师、教育、请教" }
      ],
      tip: "单独作动词“教书、教游泳”读一声 jiāo，组成双音词多读四声 jiào。"
    },
    {
      char: "看",
      grades: [1, 2],
      readings: [
        { pinyin: "kàn", meaning: "瞧、视、访问", words: "看见、看书、看望" },
        { pinyin: "kān", meaning: "守护、照料", words: "看门、看守、看护" }
      ],
      tip: "表示“守护、照看”时读一声 kān。"
    },
    {
      char: "兴",
      grades: [1, 2, 3],
      readings: [
        { pinyin: "xīng", meaning: "兴盛、流行、起来", words: "兴奋、兴旺、复兴" },
        { pinyin: "xìng", meaning: "情绪、趣味", words: "高兴、兴趣、扫兴" }
      ],
      tip: "注意“兴奋”读一声 xīng，不要误读成四声！"
    },
    {
      char: "当",
      grades: [2, 3],
      readings: [
        { pinyin: "dāng", meaning: "充当、正在、应当", words: "当时、应当、当心" },
        { pinyin: "dàng", meaning: "合适、把……看作", words: "上当、当作、恰当、当天" }
      ],
      tip: "“上当、恰当、当作”读四声 dàng。"
    },
    {
      char: "结",
      grades: [2, 3],
      readings: [
        { pinyin: "jiē", meaning: "植物长出果实、坚固", words: "结果实、开花结果、结实" },
        { pinyin: "jié", meaning: "系、凝聚、结束", words: "打结、结束、团结、结果" }
      ],
      tip: "和“长果实、身体结实”有关读一声 jiē。"
    },
    {
      char: "场",
      grades: [2, 3, 4],
      readings: [
        { pinyin: "chǎng", meaning: "较宽广的空地、量词", words: "操场、广场、一场比赛" },
        { pinyin: "cháng", meaning: "晒粮空地、量词（用于雨雪/病）", words: "打场、一场雨、一场大病" }
      ],
      tip: "“一场雨、一场雪、晒谷场”读二声 cháng。"
    },
    {
      char: "转",
      grades: [2, 3, 4],
      readings: [
        { pinyin: "zhuǎn", meaning: "改换方向或位置", words: "转身、转弯、转告" },
        { pinyin: "zhuàn", meaning: "绕着中心旋转", words: "转动、转圈、旋转" }
      ],
      tip: "“转圈、风车转”绕中心打转读 zhuàn；“转身、转弯”读 zhuǎn。"
    },
    {
      char: "倒",
      grades: [2, 3],
      readings: [
        { pinyin: "dǎo", meaning: "竖立的物体躺下来", words: "摔倒、倒下、打倒" },
        { pinyin: "dào", meaning: "上下颠倒、倾注、向后退", words: "倒立、倒水、倒影、倒车" }
      ],
      tip: "“摔倒”读 dǎo；“倒影、倒水、倒退”读 dào。"
    },
    {
      char: "曲",
      grades: [2, 3, 4],
      readings: [
        { pinyin: "qū", meaning: "弯曲、不直", words: "弯曲、曲折、是非曲直" },
        { pinyin: "qǔ", meaning: "歌曲、乐曲", words: "歌曲、乐曲、戏曲" }
      ],
      tip: "和“音乐歌曲”有关读三声 qǔ，表“弯曲”读一声 qū。"
    },
    {
      char: "闷",
      grades: [2, 3, 4],
      readings: [
        { pinyin: "mēn", meaning: "气压低不透气、密闭", words: "闷热、闷声不响、闷头" },
        { pinyin: "mèn", meaning: "心情不舒畅", words: "纳闷、闷闷不乐、解闷" }
      ],
      tip: "天气“闷热”读一声 mēn，心里“纳闷、郁闷”读四声 mèn。"
    },
    {
      char: "号",
      grades: [2, 3, 4],
      readings: [
        { pinyin: "hào", meaning: "名称、记号、号令", words: "口号、学号、吹号" },
        { pinyin: "háo", meaning: "大声哭叫、呼啸", words: "号叫、哀号、寒号鸟、狂风怒号" }
      ],
      tip: "“寒号鸟、哀号、怒号”表示大声叫，读二声 háo。"
    },
    {
      char: "漂",
      grades: [2, 3],
      readings: [
        { pinyin: "piāo", meaning: "浮在水面随水移动", words: "漂流、漂浮、漂泊" },
        { pinyin: "piào", meaning: "好看、出色", words: "漂亮" },
        { pinyin: "piǎo", meaning: "用水冲去杂质、使变白", words: "漂白、漂洗" }
      ],
      tip: "“漂浮”读 piāo，“漂亮”读 piào，“漂白”读 piǎo。"
    },
    {
      char: "扫",
      grades: [2, 3],
      readings: [
        { pinyin: "sǎo", meaning: "用扫帚清除（动词）", words: "打扫、扫地、扫兴" },
        { pinyin: "sào", meaning: "扫帚（名词）", words: "扫帚、扫把" }
      ],
      tip: "只有指工具“扫帚、扫把”时读四声 sào。"
    },
    {
      char: "炸",
      grades: [2, 3],
      readings: [
        { pinyin: "zhá", meaning: "用滚油烹熟食物", words: "炸油条、炸鸡、炸酱面" },
        { pinyin: "zhà", meaning: "突然破裂爆发", words: "爆炸、炸药、炸弹" }
      ],
      tip: "厨房油锅“炸丸子”读二声 zhá；“爆炸”读四声 zhà。"
    },
    {
      char: "假",
      grades: [2, 3],
      readings: [
        { pinyin: "jiǎ", meaning: "不真实、借用", words: "真假、狐假虎威、假如" },
        { pinyin: "jià", meaning: "假期、休息日", words: "放假、暑假、请假" }
      ],
      tip: "二年级《狐假虎威》中读 jiǎ，表示“借用”。"
    },
    {
      char: "中",
      grades: [3, 4],
      readings: [
        { pinyin: "zhōng", meaning: "中心、里面", words: "中间、中国、中午" },
        { pinyin: "zhòng", meaning: "恰好合上、受到", words: "打中、中奖、百发百中、中毒" }
      ],
      tip: "“射中、中奖、中毒”读四声 zhòng。"
    },
    {
      char: "处",
      grades: [3, 4],
      readings: [
        { pinyin: "chǔ", meaning: "居住、交往、办理（动词）", words: "相处、处理、处罚、处分" },
        { pinyin: "chù", meaning: "地方、机关部门（名词）", words: "到处、好处、教务处" }
      ],
      tip: "动词“处理、相处”读三声 chǔ，名词“到处、用处”读四声 chù。"
    },
    {
      char: "担",
      grades: [3, 4],
      readings: [
        { pinyin: "dān", meaning: "用肩挑、承当（动词）", words: "担心、担任、承担、担水" },
        { pinyin: "dàn", meaning: "扁担挑的东西、量词（名词）", words: "扁担、重担、一担水" }
      ],
      tip: "动作“承担、担心”读 dān，东西“重担、一担”读 dàn。"
    },
    {
      char: "压",
      grades: [3, 4],
      readings: [
        { pinyin: "yā", meaning: "从上往下施加重力", words: "压力、压迫、气压" },
        { pinyin: "yà", meaning: "仅用于“压根儿”", words: "压根儿" }
      ],
      tip: "三年级高频考点：只有“压根儿”读四声 yà。"
    },
    {
      char: "挑",
      grades: [3, 4],
      readings: [
        { pinyin: "tiāo", meaning: "用肩担、选择", words: "挑水、挑选、挑剔" },
        { pinyin: "tiǎo", meaning: "用细长物拨弄、引起", words: "挑促织、挑战、挑拨" }
      ],
      tip: "“挑战、挑促织、挑灯”读三声 tiǎo。"
    },
    {
      char: "几",
      grades: [3, 4],
      readings: [
        { pinyin: "jī", meaning: "小桌子、差不多", words: "几乎、茶几、窗明几净" },
        { pinyin: "jǐ", meaning: "询问数目、表示少数", words: "几个、几何、好几天" }
      ],
      tip: "“几乎、茶几、窗明几净”读一声 jī。"
    },
    {
      char: "答",
      grades: [3, 4],
      readings: [
        { pinyin: "dā", meaning: "回应（口语常用）", words: "答应、答理" },
        { pinyin: "dá", meaning: "回复、报答", words: "回答、答案、报答" }
      ],
      tip: "“答应、答理”读一声 dā，“回答、答案”读二声 dá。"
    },
    {
      char: "应",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "yīng", meaning: "应当、允许", words: "应该、应当、应有尽有" },
        { pinyin: "yìng", meaning: "回答、顺应、应付", words: "答应、回应、应接不暇、应用" }
      ],
      tip: "“应接不暇、回应、适应”读四声 yìng。"
    },
    {
      char: "骨",
      grades: [3, 4],
      readings: [
        { pinyin: "gū", meaning: "仅用于“骨碌、花骨朵”", words: "一骨碌、花骨朵" },
        { pinyin: "gǔ", meaning: "骨骼、气节", words: "骨头、骨折、铁骨铮铮" }
      ],
      tip: "“一骨碌、花骨朵”读一声 gū，其余读三声 gǔ。"
    },
    {
      char: "参",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "cān", meaning: "加入、参考", words: "参加、参观、参考" },
        { pinyin: "shēn", meaning: "人参、海参、星宿", words: "海参、人参" },
        { pinyin: "cēn", meaning: "长短不齐", words: "参差不齐" }
      ],
      tip: "“海参、人参”读 shēn，“参差”读 cēn。"
    },
    {
      char: "臂",
      grades: [3, 4],
      readings: [
        { pinyin: "bì", meaning: "胳膊（书面语）", words: "手臂、双臂、振臂高呼" },
        { pinyin: "bei", meaning: "仅用于“胳臂”", words: "胳臂" }
      ],
      tip: "只有“胳臂”读轻声 bei，其余都读 bì。"
    },
    {
      char: "落",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "luò", meaning: "掉下、衰败、停留", words: "落叶、降落、落后" },
        { pinyin: "là", meaning: "遗漏、留在后面", words: "丢三落四、落下东西" },
        { pinyin: "lào", meaning: "口语常见词", words: "落枕、落色、落不是" }
      ],
      tip: "“丢三落四、把书落在家”读 là。"
    },
    {
      char: "调",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "tiáo", meaning: "搭配均匀、使和解", words: "调皮、调节、空调、调味" },
        { pinyin: "diào", meaning: "移动、声调、查访", words: "调动、声调、调查、曲调" }
      ],
      tip: "“空调、调节”读 tiáo；“调查、声调、调动”读 diào。"
    },
    {
      char: "散",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "sǎn", meaning: "松散、零碎、不集中", words: "散文、松散、闲散" },
        { pinyin: "sàn", meaning: "分开、散发、消除", words: "散步、分散、消散" }
      ],
      tip: "“散文、松散”读三声 sǎn；“散步、解散”读四声 sàn。"
    },
    {
      char: "杆",
      grades: [3, 4],
      readings: [
        { pinyin: "gān", meaning: "较长的棍子", words: "旗杆、栏杆、电线杆" },
        { pinyin: "gǎn", meaning: "较细短的棍状物或量词", words: "笔杆、木杆、一杆秤" }
      ],
      tip: "粗长高大的“旗杆、栏杆”读一声 gān；细短的“笔杆、枪杆”读三声 gǎn。"
    },
    {
      char: "禁",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "jīn", meaning: "承受、忍住", words: "情不自禁、禁不住、弱不禁风" },
        { pinyin: "jìn", meaning: "不准、拘押", words: "禁止、严禁、禁令" }
      ],
      tip: "“情不自禁、禁不住”读一声 jīn，不要误读成四声！"
    },
    {
      char: "撒",
      grades: [3, 4],
      readings: [
        { pinyin: "sā", meaning: "放开、尽量使出", words: "撒手、撒娇、撒谎、撒腿就跑" },
        { pinyin: "sǎ", meaning: "散布、洒下", words: "撒种、撒网、撒落" }
      ],
      tip: "“撒谎、撒娇、撒手”读一声 sā；“撒种子”读三声 sǎ。"
    },
    {
      char: "挨",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "āi", meaning: "靠近、顺着次序", words: "挨近、挨家挨户、挨挨挤挤" },
        { pinyin: "ái", meaning: "遭受、忍受、拖延", words: "挨打、挨饿、挨批评" }
      ],
      tip: "“挨近、挨挨挤挤”读一声 āi；遭受痛苦“挨饿、挨骂”读二声 ái。"
    },
    {
      char: "称",
      grades: [3, 4, 5],
      readings: [
        { pinyin: "chēng", meaning: "叫作、赞扬、量轻重", words: "称呼、称赞、称重" },
        { pinyin: "chèn", meaning: "适合、相当", words: "匀称、称心如意、称职" }
      ],
      tip: "“匀称、称心、称职”读四声 chèn。"
    },
    {
      char: "折",
      grades: [4, 5],
      readings: [
        { pinyin: "zhé", meaning: "断、弯曲、打折", words: "折断、折叠、打折、挫折" },
        { pinyin: "shé", meaning: "断（口语）、亏损", words: "枝折花落、折本、折耗" },
        { pinyin: "zhē", meaning: "翻转、倒腾", words: "折腾、折跟头" }
      ],
      tip: "四年级《猫》中“枝折花落”读 shé；“折腾”读 zhē。"
    },
    {
      char: "薄",
      grades: [4, 5, 6],
      readings: [
        { pinyin: "báo", meaning: "厚度小（口语单用）", words: "薄片、薄饼、厚薄" },
        { pinyin: "bó", meaning: "微、少、不厚道（书面语）", words: "薄雾、单薄、刻薄、薄弱" },
        { pinyin: "bò", meaning: "植物名", words: "薄荷" }
      ],
      tip: "四年级《观潮》中“薄雾”读 bó；“薄荷”读 bò。"
    },
    {
      char: "降",
      grades: [4, 5],
      readings: [
        { pinyin: "jiàng", meaning: "落下、减低", words: "降落、下降、降温" },
        { pinyin: "xiáng", meaning: "屈服、制伏", words: "投降、降服、梅雪争春未肯降" }
      ],
      tip: "表示“服输、制服”读 xiáng。"
    },
    {
      char: "曲",
      grades: [4, 5],
      readings: [
        { pinyin: "qū", meaning: "弯曲、委屈", words: "曲折、扭曲、九曲黄河" },
        { pinyin: "qǔ", meaning: "歌调、曲艺", words: "乐曲、戏曲、谱曲" }
      ],
      tip: "高年级古诗《浪淘沙》“九曲黄河”读 qū。"
    },
    {
      char: "屏",
      grades: [4, 5],
      readings: [
        { pinyin: "píng", meaning: "遮挡物、屏幕", words: "屏幕、屏风、屏障" },
        { pinyin: "bǐng", meaning: "抑止呼吸、除去", words: "屏息凝视、屏气" }
      ],
      tip: "四年级《猫》必考：“屏息凝视”读 bǐng。"
    },
    {
      char: "率",
      grades: [4, 5, 6],
      readings: [
        { pinyin: "shuài", meaning: "带领、坦白、轻率", words: "率领、草率、直率" },
        { pinyin: "lǜ", meaning: "比值、比率", words: "效率、频率、圆周率" }
      ],
      tip: "表示比率数值读 lǜ，表示“带领、坦率”读 shuài。"
    },
    {
      char: "冠",
      grades: [4, 5],
      readings: [
        { pinyin: "guān", meaning: "帽子、像帽子的形状", words: "鸡冠花、皇冠、衣冠楚楚" },
        { pinyin: "guàn", meaning: "居第一位、戴帽", words: "冠军、夺冠、冠名" }
      ],
      tip: "“冠军、夺冠”读四声 guàn；“树冠、鸡冠”读一声 guān。"
    },
    {
      char: "强",
      grades: [4, 5, 6],
      readings: [
        { pinyin: "qiáng", meaning: "健壮、有力、胜过", words: "强大、坚强、自强不息" },
        { pinyin: "qiǎng", meaning: "硬要、勉强", words: "勉强、强迫、强人所难" },
        { pinyin: "jiàng", meaning: "固执、不屈服", words: "倔强" }
      ],
      tip: "“勉强、强迫”读 qiǎng，“倔强”读 jiàng。"
    },
    {
      char: "划",
      grades: [4, 5, 6],
      readings: [
        { pinyin: "huá", meaning: "拨水前进、合算", words: "划船、划算、划拳" },
        { pinyin: "huà", meaning: "分开、设计、擦过", words: "计划、划分、策划" }
      ],
      tip: "“划船、划算”读二声 huá；“计划、划分”读四声 huà。"
    },
    {
      char: "间",
      grades: [4, 5, 6],
      readings: [
        { pinyin: "jiān", meaning: "当中、房间、时间", words: "中间、房间、时间" },
        { pinyin: "jiàn", meaning: "空隙、隔开、挑拨", words: "间隔、间断、黑白相间、反间计" }
      ],
      tip: "五年级《搭石》必考：“间隔、相间”读四声 jiàn。"
    },
    {
      char: "削",
      grades: [5, 6],
      readings: [
        { pinyin: "xiāo", meaning: "用刀斜着去掉表层（口语）", words: "削铅笔、削苹果" },
        { pinyin: "xuē", meaning: "减少、搜刮（书面语）", words: "削弱、剥削、削减" }
      ],
      tip: "日常动手“削苹果”读 xiāo；书面词“削弱、剥削”读 xuē。"
    },
    {
      char: "塞",
      grades: [4, 5, 6],
      readings: [
        { pinyin: "sāi", meaning: "堵住、填入", words: "塞车、瓶塞、塞进" },
        { pinyin: "sài", meaning: "边界险要处", words: "出塞、边塞、塞外" },
        { pinyin: "sè", meaning: "堵住（书面语）", words: "堵塞、阻塞、敷衍塞责" }
      ],
      tip: "“边塞”读 sài，“堵塞”读 sè，“塞进”读 sāi。"
    },
    {
      char: "传",
      grades: [5, 6],
      readings: [
        { pinyin: "chuán", meaning: "转授、递送、流传", words: "传递、传说、传统" },
        { pinyin: "zhuàn", meaning: "叙述人物生平的著作", words: "传记、自传、水浒传" }
      ],
      tip: "指书籍或生平故事（《水浒传》、自传）读 zhuàn。"
    },
    {
      char: "蒙",
      grades: [5, 6],
      readings: [
        { pinyin: "méng", meaning: "遮盖、受恩惠、启蒙", words: "迷蒙、启蒙、蒙骗" },
        { pinyin: "mēng", meaning: "欺骗、瞎猜、昏迷", words: "蒙人、瞎蒙、发蒙" },
        { pinyin: "měng", meaning: "民族与地名", words: "蒙古族、内蒙古" }
      ],
      tip: "六年级《草原》必考：“蒙古包”读 měng，“蒙汉情深”读 méng。"
    }
  ];

  // ==================== 2. 易错形近字与同音字扩充（+37 组，合计 55 组） ====================
  const MORE_CONFUSABLES = [
    { pair: "人 / 入 / 八", grades: [1], rule: "撇高捺低是“人”，撇低捺高是“入”，撇捺分开是“八”。", examples: "大人、入口、八个" },
    { pair: "木 / 禾 / 本", grades: [1], rule: "一撇一捺树是“木”，上面加撇庄稼“禾”，下面加横根是“本”。", examples: "木头、禾苗、书本" },
    { pair: "力 / 刀 / 办", grades: [1], rule: "撇出头使劲是“力”，不出头锋利是“刀”，力旁两点流汗去“办”事。", examples: "用力、小刀、办法" },
    { pair: "青 / 请 / 轻 / 蜻", grades: [1, 2], rule: "言字旁礼貌“请”，车字旁重量“轻”，虫字旁会飞是“蜻”蜓。", examples: "青草、请问、轻轻、蜻蜓" },
    { pair: "他 / 她 / 它", grades: [1, 2], rule: "男生或泛指用单人“他”，女生专用女字“她”，动物事物宝盖“它”。", examples: "他们、姐姐她、小猫它" },
    { pair: "那 / 哪", grades: [1, 2], rule: "有口字旁表示疑问“哪里/哪个”；没口字旁表示指代“那里/那个”。", examples: "那里、那么；哪里、哪个" },
    { pair: "像 / 象", grades: [1, 2], rule: "单人旁“像”表好像、画像；“象”指大象、景象、现象。", examples: "好像、画像；大象、气象" },
    { pair: "座 / 坐", grades: [1, 2], rule: "有广字头是名词“座位、一座山”；无广字头是动词“坐下、请坐”。", examples: "座位、一座桥；坐下、乘坐" },
    { pair: "以 / 已", grades: [1, 2], rule: "“以”常表凭借或方位（以后、可以）；“已”表过去完成（已经）。", examples: "以前、所以；已经、而已" },
    { pair: "支 / 只 / 枝", grades: [2], rule: "一“支”笔/队伍，一“只”小鸟/手，木字旁一“枝”花/树枝。", examples: "一支铅笔、一只小猫、一枝梅花" },
    { pair: "峰 / 锋 / 蜂", grades: [2, 3], rule: "山字旁高“峰”，金字旁刀“锋”先“锋”，虫字旁蜜“蜂”。", examples: "山峰、雷锋、蜜蜂" },
    { pair: "幕 / 墓 / 慕 / 暮", grades: [2, 3, 4], rule: "巾是“幕”布，土是坟“墓”，心是羡“慕”，日是傍晚“暮”色。", examples: "开幕、扫墓、羡慕、暮色" },
    { pair: "坡 / 披 / 波 / 破", grades: [2], rule: "土是山“坡”，手是“披”衣，水是水“波”，石是打“破”。", examples: "山坡、披风、波浪、破坏" },
    { pair: "喝 / 渴", grades: [2], rule: "喝水要用口（口字旁“喝”）；口渴需要水（三点水“渴”）。", examples: "喝水、喝茶；口渴、渴望" },
    { pair: "抄 / 吵 / 炒 / 秒", grades: [2, 3], rule: "手写是“抄”，口喊是“吵”，火烧是“炒”，禾旁时间“秒”。", examples: "抄写、吵架、炒菜、分秒必争" },
    { pair: "蜜 / 密", grades: [2, 3], rule: "下面虫字是甜“蜜”；下面山字是茂“密”、秘“密”。", examples: "蜂蜜、甜蜜；秘密、茂密" },
    { pair: "观 / 现", grades: [2], rule: "又见是“观”看；王见是“现”在、发“现”。", examples: "观察、坐井观天；现在、发现" },
    { pair: "抱 / 饱 / 跑 / 泡", grades: [2], rule: "提手拥“抱”，食旁吃“饱”，足旁奔“跑”，三点水“泡”茶。", examples: "拥抱、吃饱、跑步、泡沫" },
    { pair: "飘 / 漂", grades: [2, 3], rule: "风字旁随风“飘”扬；三点水在水面“漂”浮或“漂”亮。", examples: "飘扬、飘落；漂浮、漂亮" },
    { pair: "诚 / 城", grades: [3], rule: "言字旁说话“诚”实；提土旁高大“城”墙。", examples: "诚实、真诚；城市、长城" },
    { pair: "遥 / 摇", grades: [3], rule: "走之底路途“遥”远；提手旁用手“摇”晃。", examples: "遥远、遥望；摇晃、摇摆" },
    { pair: "耍 / 要", grades: [3], rule: "上面“而”是玩“耍”；上面“西”是重“要”。", examples: "玩耍、戏耍；要求、重要" },
    { pair: "扬 / 场 / 肠", grades: [3], rule: "提手高高“扬”起；提土宽阔操“场”；月旁身体“肠”胃。", examples: "表扬、飘扬；操场、广场；香肠" },
    { pair: "娇 / 骄 / 桥", grades: [3, 4], rule: "女旁花朵“娇”嫩；马旁自大“骄”傲；木旁过河小“桥”。", examples: "娇嫩、撒娇；骄傲；石桥" },
    { pair: "历 / 厉 / 励", grades: [3, 4], rule: "经过时间是“历”，严格猛烈是“厉”，加力鼓舞是“励”。", examples: "历史、经历；严厉；鼓励、奖励" },
    { pair: "提 / 题", grades: [3, 4], rule: "提手旁动作“提”起、“提”问；页字旁文章“题”目、问“题”。", examples: "提问、提起；题目、问题" },
    { pair: "既 / 即", grades: [4, 5], rule: "“既”表已经（既然、既……又……）；“即”表当下马上（立即、即使）。", examples: "既然、一如既往；立即、即使" },
    { pair: "侧 / 测 / 厕", grades: [4], rule: "单人旁身旁“侧”面；三点水水量“测”量；厂字旁“厕”所。", examples: "侧面、横看成岭侧成峰；测量、测试" },
    { pair: "搏 / 博", grades: [4, 5], rule: "提手旁用力拼“搏”、脉“搏”；十字旁知识渊“博”、微“博”。", examples: "拼搏、搏斗；渊博、博物馆" },
    { pair: "振 / 震", grades: [4, 5], rule: "提手旁“振”作精神、共“振”；雨字头地“震”、雷霆“震”惊。", examples: "振兴、振奋；地震、震惊" },
    { pair: "详 / 祥", grades: [4, 5], rule: "言字旁说得“详”细；示字旁吉“祥”、慈“祥”。", examples: "详细、端详；吉祥、安详" },
    { pair: "陪 / 赔 / 培", grades: [4, 5], rule: "耳旁“陪”伴；贝旁钱财“赔”偿；土旁种树“培”养。", examples: "陪伴、陪同；赔偿、赔礼；培养、培训" },
    { pair: "梢 / 稍 / 哨 / 消", grades: [4, 5], rule: "木是树“梢”，禾是“稍”微，口是吹“哨”，水是“消”息。", examples: "树梢、眉梢；稍微；口哨；消息" },
    { pair: "峻 / 俊 / 骏 / 竣", grades: [5, 6], rule: "山势险“峻”，人貌英“俊”，马跑“骏”马，立工“竣”工。", examples: "崇山峻岭、严峻；英俊；骏马；竣工" },
    { pair: "辩 / 辨 / 瓣 / 辫", grades: [5, 6], rule: "言“辩”论，刀点“辨”别，瓜花“瓣”，丝扎“辫”。", examples: "争辩、辩论；分辨；花瓣；辫子" },
    { pair: "雅 / 稚", grades: [5, 6], rule: "牙加隹是优“雅”；禾加隹是幼“稚”、童“稚”。", examples: "优雅、文雅；幼稚、稚子" },
    { pair: "蓝 / 篮 / 览", grades: [5, 6], rule: "草是颜色“蓝”，竹是竹“篮”，见是浏“览”展“览”。", examples: "蔚蓝；花篮；浏览、展览" }
  ];

  // ==================== 3. 高频成语积累扩充（+56 条，合计 80 条） ====================
  const MORE_IDIOMS = [
    // 一二年级
    { word: "柳绿花红", grades: [1, 2], type: "描写春天", meaning: "柳树翠绿，花朵红艳，形容明媚美丽的春景。", usage: "三月的西湖岸边柳绿花红，美得像一幅水彩画。" },
    { word: "鸟语花香", grades: [1, 2], type: "描写春天", meaning: "鸟儿鸣叫，花儿飘香，形容春天生机勃勃的美好景象。", usage: "清晨走进植物园，到处鸟语花香，令人心旷神怡。" },
    { word: "和风细雨", grades: [1, 2], type: "描写天气", meaning: "温和的风，细密的雨，也比喻说话办事温和耐心。", usage: "老师总是和风细雨地帮我们分析错题，从不发脾气。" },
    { word: "冰天雪地", grades: [1, 2], type: "描写冬天", meaning: "形容冰雪漫天盖地，非常寒冷的景象。", usage: "北方的冬天虽然冰天雪地，孩子们却依然玩得热火朝天。" },
    { word: "自言自语", grades: [2], type: "ABAC 叠词", meaning: "自己一个人低声对自己说话。", usage: "他盯着手里的魔方，一边拧一边自言自语地念叨口诀。" },
    { word: "大摇大摆", grades: [2], type: "ABAC 叠词", meaning: "形容走路时身子摇晃、神气十足的样子。", usage: "小狐狸借着老虎的威风，在森林里大摇大摆地走着。" },
    { word: "狐假虎威", grades: [2], type: "寓言故事", meaning: "狐狸假借老虎的威势吓跑百兽，比喻倚仗别人势力欺压人。", usage: "真正有本事的人靠自己努力，从不狐假虎威。" },
    { word: "名胜古迹", grades: [2], type: "山河风光", meaning: "风景优美和有古代遗迹的著名地方。", usage: "北京有许多闻名中外的名胜古迹，比如故宫和长城。" },
    { word: "四面八方", grades: [2, 3], type: "含数字成语", meaning: "泛指周围各个方向、各个地方。", usage: "节日的广场上，人们从四面八方涌来观看升旗仪式。" },
    { word: "五颜六色", grades: [2], type: "含数字成语", meaning: "形容色彩繁多而鲜艳。", usage: "公园的花坛里开满了五颜六色的郁金香。" },
    { word: "拔苗助长", grades: [2, 3], type: "寓言故事", meaning: "把禾苗拔高以助其生长，比喻违背规律、急于求成反而坏事。", usage: "学习要循序渐进，千万不能急躁，否则就像拔苗助长。" },
    { word: "亡羊补牢", grades: [2, 3], type: "寓言故事", meaning: "丢了羊再修补羊圈，比喻出了差错及时补救还不算晚。", usage: "发现计算粗心后马上整理错题本，亡羊补牢，为时未晚。" },
    { word: "神气活现", grades: [2], type: "神态描写", meaning: "形容自以为得意而表现出傲慢神气的样子。", usage: "那只大公鸡挺着胸脯，在院子里走得神气活现。" },
    { word: "半信半疑", grades: [2, 3], type: "ABAC 叠词", meaning: "有点相信，又有点怀疑，拿不准真假。", usage: "听了弟弟说看见彩虹桥的故事，我半信半疑地跑到窗边张望。" },

    // 三年级
    { word: "摇头晃脑", grades: [3], type: "含身体部位", meaning: "形容自己感觉很有乐趣或自得其乐的样子。", usage: "他背起古诗来摇头晃脑，像个可爱的小书生。" },
    { word: "眼疾手快", grades: [3], type: "含身体部位", meaning: "形容做事机警敏捷、反应很快。", usage: "杯子眼看要滑落桌边，爸爸眼疾手快一把稳稳接住。" },
    { word: "秋高气爽", grades: [3], type: "描写秋天", meaning: "形容秋天晴空万里、气候凉爽宜人。", usage: "秋高气爽的日子里，最适合和家人一起登高望远。" },
    { word: "层林尽染", grades: [3], type: "描写秋天", meaning: "山上一层层的树林经霜打变红，像染过一样。", usage: "深秋的香山漫山红叶，层林尽染，美不胜收。" },
    { word: "五谷丰登", grades: [3], type: "描写秋天", meaning: "指年成好，粮食丰收。", usage: "金黄的稻浪随风起伏，今年又是一个五谷丰登的好年景。" },
    { word: "百发百中", grades: [3], type: "含数字成语", meaning: "每次射击都命中目标，形容技艺极其高超。", usage: "经过刻苦训练，他在投篮比赛中几乎百发百中。" },
    { word: "七上八下", grades: [3], type: "含数字成语", meaning: "形容心里慌乱不安、忐忑不定。", usage: "发试卷前，我心里七上八下的，生怕那道应用题算错了。" },
    { word: "刻舟求剑", grades: [3], type: "寓言故事", meaning: "比喻拘泥成法、不知随客观情况变化而变通。", usage: "解题要学会举一反三，不能死记硬背、刻舟求剑。" },
    { word: "杞人忧天", grades: [3], type: "寓言故事", meaning: "比喻毫无必要地为不切实际的事担忧。", usage: "只要按计划认真复习，就别总是杞人忧天了。" },
    { word: "杯弓蛇影", grades: [3], type: "寓言故事", meaning: "比喻因疑神疑鬼而引起无端恐惧。", usage: "弄清真相前先别自己吓自己，免得像杯弓蛇影一样。" },
    { word: "源源不断", grades: [3], type: "AABC 叠词", meaning: "形容接连不断、连绵不绝。", usage: "山泉水从石缝里源源不断地涌出来，清澈甘甜。" },
    { word: "津津有味", grades: [3, 4], type: "AABC 叠词", meaning: "形容吃得很有味道或看书听讲十分入迷。", usage: "她捧着《昆虫记》读得津津有味，连晚饭都忘了吃。" },
    { word: "无忧无虑", grades: [3], type: "ABAC 叠词", meaning: "没有一点忧愁和顾虑。", usage: "童年时光里，我们在外婆家的小院里过得无忧无虑。" },
    { word: "学富五车", grades: [3, 4], type: "勤学博识", meaning: "形容读书很多，学问极其渊博。", usage: "要想做到学富五车，必须从小养成每天坚持阅读的习惯。" },

    // 四年级
    { word: "震耳欲聋", grades: [4], type: "声音描写", meaning: "形容声音极大，耳朵都快被震聋了。", usage: "浪潮越来越近，发出山崩地裂、震耳欲聋的响声。" },
    { word: "悄无声息", grades: [4], type: "声音描写", meaning: "没有一点声音和动静。", usage: "大雪悄无声息地下了一整夜，清晨推门已是银装素裹。" },
    { word: "腾云驾雾", grades: [4], type: "神话想象", meaning: "乘着云、驾着雾在空中飞行，形容神奇或速度极快。", usage: "坐上过山车冲下斜坡时，我感觉自己像在腾云驾雾。" },
    { word: "神机妙算", grades: [4, 5], type: "智慧人物", meaning: "形容善于估计形势、作出极其高明的计策。", usage: "诸葛亮草船借箭的故事，让人不得不佩服他的神机妙算。" },
    { word: "各显神通", grades: [4], type: "神话想象", meaning: "比喻各自施展自己独特的高明本领。", usage: "科技节作品展上，同学们八仙过海、各显神通。" },
    { word: "志存高远", grades: [4], type: "人物品质", meaning: "追求远大的理想和抱负。", usage: "少年周恩来“为中华之崛起而读书”，真是志存高远。" },
    { word: "铁面无私", grades: [4], type: "人物品质", meaning: "形容公正严明，不怕权势，不讲私情。", usage: "班长检查卫生时铁面无私，连最好的朋友没擦干净也照样扣分。" },
    { word: "眉清目秀", grades: [4], type: "外貌描写", meaning: "形容人容貌清秀俊美。", usage: "新来的转学生眉清目秀，说起话来总是笑眯眯的。" },
    { word: "欣喜若狂", grades: [4], type: "心情描写", meaning: "高兴得像发了狂一样，形容极度喜悦。", usage: "听到我们班夺得接力赛第一名的消息，全班同学欣喜若狂。" },
    { word: "一丝不苟", grades: [4, 5], type: "做事态度", meaning: "连最细微的地方也不马虎，形容办事极其认真。", usage: "钟表师傅修理零件时一丝不苟，连一粒灰尘都不放过。" },
    { word: "囊萤夜读", grades: [4], type: "古人勤学", meaning: "车胤装萤火虫照明读书，比喻家贫仍刻苦攻读。", usage: "读了囊萤夜读的故事，我更加珍惜现在明亮舒适的学习环境。" },
    { word: "铁杵成针", grades: [4], type: "古人勤学", meaning: "把铁棒磨成绣花针，比喻只要有恒心，再难的事也能做成。", usage: "练钢琴没有捷径，唯有铁杵成针的毅力才能弹出美妙乐曲。" },

    // 五年级
    { word: "美中不足", grades: [5], type: "事物评价", meaning: "虽然很好，但还有一点欠缺的地方。", usage: "这次春游风景绝佳，美中不足的是下午飘起了一阵小雨。" },
    { word: "理直气壮", grades: [5], type: "神态言辞", meaning: "理由充分，因而说话做事气势壮盛。", usage: "蔺相如捧着和氏璧，在秦王面前理直气壮地据理力争。" },
    { word: "金碧辉煌", grades: [5], type: "建筑景色", meaning: "形容建筑物装饰华丽、光彩夺目。", usage: "夕阳映照下的故宫宫殿金碧辉煌，蔚为壮观。" },
    { word: "举世闻名", grades: [5], type: "声誉影响", meaning: "全世界都知道，形容极其著名。", usage: "万里长城和兵马俑都是举世闻名的中华文化遗产。" },
    { word: "足智多谋", grades: [5], type: "智慧人物", meaning: "富有智慧，善于谋划。", usage: "面对突如其来的难题，足智多谋的队长很快想出了两全之策。" },
    { word: "兴高采烈", grades: [5], type: "心情描写", meaning: "兴致高昂，情绪热烈饱满。", usage: "大家兴高采烈地布置教室，迎接元旦联欢会。" },
    { word: "心旷神怡", grades: [5], type: "心情感受", meaning: "心境开阔，精神愉快。", usage: "站在山顶眺望云海日出，阵阵清风吹来，顿觉心旷神怡。" },
    { word: "一知半解", grades: [5], type: "学习反思", meaning: "知道得不全面，理解得不透彻。", usage: "读书最忌囫囵吞枣、一知半解，要多问几个为什么。" },
    { word: "肃然起敬", grades: [5], type: "情感敬意", meaning: "形容产生严肃敬仰的感情。", usage: "听完老红军讲述过雪山草地的经历，同学们无不肃然起敬。" },
    { word: "胸有成竹", grades: [5], type: "智慧自信", meaning: "画竹前心里已有竹的形象，比喻做事之前已有周密把握。", usage: "赛前充分调研和演练，让他走上辩论台时显得胸有成竹。" },
    { word: "摩拳擦掌", grades: [5], type: "动作神态", meaning: "形容战斗或比赛前精神振奋、跃跃欲试的样子。", usage: "拔河哨声还没吹响，两队队员早已摩拳擦掌、蓄势待发。" },

    // 六年级
    { word: "翠色欲流", grades: [6], type: "自然景物", meaning: "翠绿的颜色好像就要流淌出来一样，形容绿得极其鲜亮。", usage: "雨后的草原一碧千里，嫩绿的草叶翠色欲流。" },
    { word: "斩钉截铁", grades: [6], type: "言行果断", meaning: "形容说话或行动坚决果断，毫不犹豫。", usage: "面对艰难抉择，班长斩钉截铁地说：“这个任务交给我！”" },
    { word: "居高临下", grades: [6], type: "地势格局", meaning: "占据高处俯视下面，形容处于有利地位。", usage: "登上烽火台居高临下，蜿蜒起伏的群山尽收眼底。" },
    { word: "技高一筹", grades: [6], type: "能力对比", meaning: "技艺比别人稍微高明一点。", usage: "两位棋手势均力敌，最终他在收官阶段技高一筹赢得胜利。" },
    { word: "高山流水", grades: [6], type: "艺术知音", meaning: "比喻知音难觅，也用来形容乐曲极其高妙。", usage: "伯牙鼓琴遇子期，高山流水的知音佳话传颂千年。" },
    { word: "余音绕梁", grades: [6], type: "艺术音乐", meaning: "形容歌声或音乐优美动听，久久回荡令人回味。", usage: "演奏会虽已结束，那悠扬的古筝曲仍似余音绕梁。" },
    { word: "惟妙惟肖", grades: [6], type: "艺术刻画", meaning: "形容描写或模仿得极其逼真传神。", usage: "这位民间艺人捏出的泥人惟妙惟肖，连皱纹都栩栩如生。" },
    { word: "万象更新", grades: [6], type: "节日气象", meaning: "宇宙间的一切事物或景象都换了新面貌。", usage: "爆竹声声辞旧岁，春风送暖，大地一片万象更新的景象。" },
    { word: "司空见惯", grades: [6], type: "科学思维", meaning: "指某事很常见，不足为奇。", usage: "牛顿从司空见惯的苹果落地中，思考出了万有引力定律。" },
    { word: "锲而不舍", grades: [6], type: "坚持精神", meaning: "不停地雕刻，比喻有恒心、有毅力，坚持到底不放弃。", usage: "科学探索需要锲而不舍的精神，绝不能半途而废。" }
  ];

  // ==================== 4. 修辞手法补全（+4 种，合计 10 种） ====================
  const MORE_RHETORIC = [
    {
      name: "对偶",
      grades: [3, 4, 5, 6],
      formula: "字数相等、结构相同、词性相对、意义相关或相反的两个短语或句子成对出现。",
      effect: "句式工整匀称，节奏鲜明和谐，读起来朗朗上口，高度概括内容。",
      example: "两个黄鹂鸣翠柳，一行白鹭上青天。",
      pitfall: "与排比区分：对偶是“两句成对”，排比必须是“三句及以上”。"
    },
    {
      name: "反复",
      grades: [3, 4, 5, 6],
      formula: "为了强调某种意思或突出某种强烈感情，有意重复使用某些词语或句子。",
      effect: "一唱三叹，强烈突出……的情感/意思，增强感染力与节奏感。",
      example: "盼望着，盼望着，东风来了，春天的脚步近了。",
      pitfall: "反复是“有意为之”的修辞；无意义的词语堆砌属于“语义重复”病句。"
    },
    {
      name: "对比",
      grades: [4, 5, 6],
      formula: "把两种相反或相对的事物，或同一事物的两个不同方面并列起来作比较。",
      effect: "通过……与……的鲜明对比，强烈突出……的特点/作者的爱憎态度。",
      example: "朱门酒肉臭，路有冻死骨。/ 有的人活着，他已经死了；有的人死了，他还活着。",
      pitfall: "答题时必须先点明“把谁和谁对比”，再答“突出了什么”。"
    },
    {
      name: "借代",
      grades: [5, 6],
      formula: "不直接说出人或事物的名称，而是借用与它密切相关的特征、部分或标志来代替。",
      effect: "形象鲜明、简洁含蓄，突出事物的典型特征，避免行文单调重复。",
      example: "孤帆远影碧空尽（用“帆”代指“船”）；两岸青山相对出，孤帆一片日边来。",
      pitfall: "与比喻区分：比喻重在“相似”（两个不同事物），借代重在“相关”（部分代整体等）。"
    }
  ];

  // ==================== 5. 病句修改补全（覆盖 1–6 年级，+5 类，合计 11 类） ====================
  const MORE_GRAMMAR_ERRORS = [
    {
      type: "句子不完整（低段启蒙）",
      grades: [1, 2],
      wrong: "在草地上开心地踢足球。",
      right: "同学们在草地上开心地踢足球。（补上“谁”）",
      method: "一二年级造句先检查“谁 + 在哪儿 + 干什么”，不能少了“谁”或少了动作！"
    },
    {
      type: "词语顺序颠倒（低段启蒙）",
      grades: [1, 2],
      wrong: "小兔子把一根胡萝卜吃得津津有味地。",
      right: "小兔子津津有味地吃着一根胡萝卜。",
      method: "写完句子大声读一遍，听听是不是顺口，修饰动作的词（……地）放在动词前面。"
    },
    {
      type: "语序不当",
      grades: [3, 4, 5, 6],
      wrong: "博物馆展出了两千多年前新出土的文物。",
      right: "博物馆展出了新出土的两千多年前的文物。",
      method: "按时间先后、逻辑顺序或“先范围后特征”理顺定语和分句顺序。"
    },
    {
      type: "用词不当",
      grades: [3, 4, 5, 6],
      wrong: "小明做事总是武断，从不犹豫，大家都夸他果断。",
      right: "小明做事总是果断，从不犹豫，大家都夸他。（“武断”是贬义词）",
      method: "特别留意近义词的褒贬色彩（如鼓舞/鼓动、果断/武断）和适用对象。"
    },
    {
      type: "不合事理",
      grades: [4, 5, 6],
      wrong: "盲姑娘听着贝多芬的琴声，眼里露出了惊喜的目光，看着窗外的明月。",
      right: "盲姑娘听着贝多芬的琴声，脸上露出了惊喜的神情。（盲人无法“看着”）",
      method: "结合生活常识和上下文语境，检查是否违背客观事实或自然规律。"
    }
  ];

  // ==================== 6. 常用关联词补全（+2 类，合计 8 类） ====================
  const MORE_CONJUNCTIONS = [
    {
      relation: "选择关系",
      words: "不是……就是……、或者……或者……、与其……不如……、宁可……也不……",
      example: "周末我们不是去图书馆看书，就是去公园写生。"
    },
    {
      relation: "承接关系",
      words: "一……就……、先……然后……、首先……接着……最后……",
      example: "放学一回到家，我就先把今天的语文作业认真完成。"
    }
  ];

  // 去重合并（避免同字或同词重复）
  const existingPolys = new Set(F.polyphones.map((x) => `${x.char}:${x.grades.join(",")}`));
  MORE_POLYPHONES.forEach((item) => {
    // 若已有该字，则补充年级与不重复读音；否则直接加入
    const found = F.polyphones.find((x) => x.char === item.char);
    if (found) {
      item.grades.forEach((g) => {
        if (!found.grades.includes(g)) found.grades.push(g);
      });
      found.grades.sort((a, b) => a - b);
    } else if (!existingPolys.has(`${item.char}:${item.grades.join(",")}`)) {
      F.polyphones.push(item);
    }
  });

  const existingConfs = new Set(F.confusables.map((x) => x.pair));
  MORE_CONFUSABLES.forEach((item) => {
    if (!existingConfs.has(item.pair)) F.confusables.push(item);
  });

  const existingIdioms = new Set(F.idioms.map((x) => x.word));
  MORE_IDIOMS.forEach((item) => {
    if (!existingIdioms.has(item.word)) F.idioms.push(item);
  });

  const existingRhet = new Set(F.rhetoric.map((x) => x.name));
  MORE_RHETORIC.forEach((item) => {
    if (!existingRhet.has(item.name)) F.rhetoric.push(item);
  });

  const existingErrs = new Set(F.grammarErrors.map((x) => x.type));
  MORE_GRAMMAR_ERRORS.forEach((item) => {
    if (!existingErrs.has(item.type)) F.grammarErrors.push(item);
  });

  const existingConjs = new Set(F.conjunctions.map((x) => x.relation));
  MORE_CONJUNCTIONS.forEach((item) => {
    if (!existingConjs.has(item.relation)) F.conjunctions.push(item);
  });
})();
