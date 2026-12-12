/**
 * 北云学堂 · P1 扩充语料包（二）：
 *   1. 词海与查字典（近反义词库、量词/叠词库、扩充日积月累、音序/部首查字法专项练习）
 *   2. 1–2 年级看图写话互动工坊（4 组纯 SVG 场景 + 六要素填空）
 *   3. 3–6 年级应用文格式实验室（6 类应用文模板 + 格式找茬互动）& 口语交际情景卡（6 组）
 * 零构建依赖，兼容 file:// 与静态 HTTP。
 */
(function () {
  "use strict";
  window.CHINESE_DATA = window.CHINESE_DATA || {};

  // ==================== 一、词海与查字典数据 ====================
  window.CHINESE_DATA.lexiconExt = {
    synAnt: [
      { word: "温暖", syn: "暖和、温煦", ant: "寒冷、冰冷", grades: [1, 2] },
      { word: "高兴", syn: "开心、愉快", ant: "难过、伤心", grades: [1, 2] },
      { word: "认真", syn: "仔细、专心", ant: "马虎、粗心", grades: [1, 2] },
      { word: "安静", syn: "宁静、静谧", ant: "热闹、喧闹", grades: [2, 3] },
      { word: "谦虚", syn: "虚心、谦逊", ant: "骄傲、傲慢", grades: [3, 4] },
      { word: "懦弱", syn: "软弱、怯懦", ant: "坚强、勇敢", grades: [3, 4] },
      { word: "宽阔", syn: "宽广、辽阔", ant: "狭窄、窄小", grades: [4, 5] },
      { word: "茂盛", syn: "繁茂、葱郁", ant: "稀疏、枯萎", grades: [4, 5] },
      { word: "珍惜", syn: "爱惜、珍视", ant: "浪费、糟蹋", grades: [5, 6] },
      { word: "清晰", syn: "清楚、明晰", ant: "模糊、朦胧", grades: [5, 6] },
      { word: "镇定", syn: "沉着、冷静", ant: "慌张、惊慌", grades: [5, 6] },
      { word: "朴素", syn: "简朴、质朴", ant: "华丽、奢华", grades: [5, 6] }
    ],
    wordPatterns: [
      { type: "ABB 式", desc: "生动描摹颜色、声音与神态", examples: ["绿油油", "金灿灿", "静悄悄", "笑眯眯", "兴冲冲", "慢吞吞", "亮晶晶", "胖乎乎"] },
      { type: "AABB 式", desc: "强调程度深或状态反复", examples: ["干干净净", "高高兴兴", "严严实实", "密密层层", "隐隐约约", "浩浩荡荡", "郁郁葱葱", "踉踉跄跄"] },
      { type: "ABAC 式", desc: "常用于写动作、数量或特点", examples: ["自由自在", "无忧无虑", "人山人海", "十全十美", "半信半疑", "百发百中", "大摇大摆", "自作自受"] },
      { type: "ABCC 式", desc: "后两字叠用，极富画面感", examples: ["果实累累", "生机勃勃", "得意洋洋", "白发苍苍", "议论纷纷", "小心翼翼", "千里迢迢", "文质彬彬"] },
      { type: "AABC 式", desc: "前两字叠用，成语高频结构", examples: ["源源不断", "津津有味", "翩翩起舞", "念念不忘", "欣欣向荣", "栩栩如生", "彬彬有礼", "井井有条"] }
    ],
    solarAndProverbs: [
      { group: "二十四节气歌", items: ["春雨惊春清谷天，夏满芒夏暑相连。", "秋处露秋寒霜降，冬雪雪冬小大寒。", "清明前后，种瓜点豆；白露秋分夜，一夜冷一夜。"] },
      { group: "气象农谚", items: ["朝霞不出门，晚霞行千里。", "蚂蚁搬家蛇过道，大雨不久要来到。", "一场秋雨一场寒，十场秋雨要穿棉。", "立了秋，把扇丢。"] },
      { group: "高频歇后语", items: ["竹篮打水 —— 一场空", "芝麻开花 —— 节节高", "十五个吊桶打水 —— 七上八下", "小葱拌豆腐 —— 一清（青）二白", "外甥打灯笼 —— 照旧（舅）", "孔夫子搬家 —— 净是输（书）"] },
      { group: "治学与修身名言", items: ["敏而好学，不耻下问。——《论语》", "读书破万卷，下笔如有神。——杜甫", "黑发不知勤学早，白首方悔读书迟。——颜真卿", "书山有路勤为径，学海无涯苦作舟。"] }
    ],
    dictDrills: [
      { char: "厨", pinyin: "chú", method: "音序查字法", q: "用音序查字法查“厨”字，应先查大写字母（　），再查音节（　）。", options: ["C，chu", "CH，chú", "C，chú", "U，chu"], answer: 0, explain: "音序只取第一个大写字母 C；音节不带声调，写作 chu。" },
      { char: "狐", pinyin: "hú", method: "部首查字法", q: "用部首查字法查“狐”字，应先查（　）部，再查（　）画。", options: ["犭，5 画", "瓜，3 画", "犭，6 画", "犭，4 画"], answer: 0, explain: "“狐”是左右结构，先查左偏旁“犭”，剩下“瓜”共 5 画。" },
      { char: "阔", pinyin: "kuò", method: "部首查字法", q: "用部首查字法查“阔”字，应先查（　）部，再查（　）画。", options: ["氵，9 画", "门，9 画", "门，10 画", "活，3 画"], answer: 1, explain: "半包围结构“阔”先查外框部首“门”，里面“活”共 9 画。" },
      { char: "鼎", pinyin: "dǐng", method: "数笔画/部首", q: "“鼎”字共 12 画，用音序查字法先查（　），用部首查字法可查（　）部。", options: ["D，目", "D，鼎", "I，目", "G，目"], answer: 0, explain: "“鼎”音序为 D；部首查字法在《新华字典》中查上部“目”部，再查 7 画。" },
      { char: "疾", pinyin: "jí", method: "一字多义", q: "查字典知“疾”有：①病；②痛恨；③快，迅速。“疾驰”和“积劳成疾”中“疾”分别选？", options: ["③、①", "①、③", "②、①", "③、②"], answer: 0, explain: "“疾驰”指飞快地奔驰（③）；“积劳成疾”指劳累成病（①）。" },
      { char: "透", pinyin: "tòu", method: "一字多义", q: "“透”在字典里有：①穿过；②显露；③达到饱满程度。“熟透了”和“白里透红”分别选？", options: ["③、②", "①、②", "②、③", "③、①"], answer: 0, explain: "“熟透了”指完全成熟（③）；“白里透红”指显露红色（②）。" }
    ]
  };

  // ==================== 二、1–2 年级看图写话互动工坊（4 组） ====================
  window.CHINESE_DATA.pictureWritingScenes = [
    {
      id: "pw_1",
      grade: 1,
      title: "雨中送伞",
      svg: `<svg viewBox="0 0 360 170" width="100%" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雨中送伞简笔画场景">
        <rect width="360" height="170" rx="12" fill="var(--pine-soft)"/>
        <path d="M0 132 Q180 120 360 132 L360 170 L0 170 Z" fill="var(--tint)"/>
        <g stroke="var(--pine-mid)" stroke-width="1.6" stroke-linecap="round" opacity="0.55">
          <line x1="42" y1="22" x2="34" y2="42"/><line x1="88" y1="18" x2="80" y2="38"/><line x1="145" y1="24" x2="137" y2="44"/>
          <line x1="225" y1="16" x2="217" y2="36"/><line x1="286" y1="26" x2="278" y2="46"/><line x1="322" y1="20" x2="314" y2="40"/>
        </g>
        <path d="M115 78 Q175 28 235 78 Z" fill="var(--pine)" opacity="0.88"/>
        <line x1="175" y1="78" x2="175" y2="128" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="152" cy="96" r="11" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M140 134 L152 108 L164 134" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="198" cy="98" r="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M188 134 L198 110 L208 134" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="268" y="64" width="66" height="68" rx="6" fill="var(--surface)" stroke="var(--rule-strong)" stroke-width="2"/>
        <rect x="288" y="96" width="24" height="36" rx="3" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.6"/>
        <text x="301" y="84" text-anchor="middle" font-size="11" fill="var(--ink-2)" font-weight="700">校门</text>
      </svg>`,
      prompts: [
        { key: "time", label: "什么时候", options: ["星期五放学时", "下午放学的时候", "突然下起大雨的傍晚"] },
        { key: "place", label: "在哪里", options: ["学校门口", "教学楼前的屋檐下", "回家的小路上"] },
        { key: "who", label: "有谁", options: ["小明和同桌小红", "我和好朋友乐乐", "小华和忘记带伞的同学"] },
        { key: "action", label: "发生了什么", options: ["把小花伞倾斜着撑在对方头顶，一起往家走", "主动把雨伞往同学那边靠，自己半边肩膀都淋湿了", "撑起雨伞护着小伙伴穿过雨幕"] },
        { key: "speech", label: "说了什么", options: ["“别着急，我们一起撑这把伞回家吧！”", "“快进来，别淋湿感冒啦！”", "“没关系，我们同路，一起走！”"] },
        { key: "feeling", label: "心情与感悟", options: ["雨虽然很凉，但两人的心里却暖洋洋的。", "互相帮助的感觉真幸福啊！", "这真是一段难忘的放学路！"] }
      ]
    },
    {
      id: "pw_2",
      grade: 1,
      title: "春天放风筝",
      svg: `<svg viewBox="0 0 360 170" width="100%" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="春天放风筝简笔画场景">
        <rect width="360" height="170" rx="12" fill="var(--pine-soft)"/>
        <circle cx="56" cy="40" r="18" fill="var(--gold)" opacity="0.85"/>
        <path d="M0 124 Q120 108 240 122 T360 118 L360 170 L0 170 Z" fill="var(--tint)"/>
        <polygon points="248,26 274,46 248,66 222,46" fill="var(--red-pen)" opacity="0.85"/>
        <path d="M248 66 Q262 84 244 98" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="248" y1="66" x2="146" y2="114" stroke="var(--ink-2)" stroke-width="1.5"/>
        <circle cx="136" cy="100" r="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M126 138 L136 112 L150 136" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="96" cy="104" r="9" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M88 138 L96 114 L106 138" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,
      prompts: [
        { key: "time", label: "什么时候", options: ["春光明媚的周末上午", "阳光暖洋洋的星期天", "微风轻拂的春日午后"] },
        { key: "place", label: "在哪里", options: ["绿油油的公园草地上", "宽阔的河畔广场上", "开满野花的山坡上"] },
        { key: "who", label: "有谁", options: ["我和爸爸妈妈", "小丽、明明和小刚", "我带着心爱的燕子风筝和好朋友"] },
        { key: "action", label: "发生了什么", options: ["一边迎着春风向前奔跑，一边慢慢放开手中的风筝线", "一人托起风筝，一人拉着线轴快步跑起来", "齐心协力把五彩风筝送上了蓝天"] },
        { key: "speech", label: "说了什么", options: ["“快看，我们的燕子风筝飞得比大树还高啦！”", "“再放一点线，它要追上白云了！”", "“太棒了，风筝在天上跳舞呢！”"] },
        { key: "feeling", label: "心情与感悟", options: ["草地上回荡着我们清脆的笑声，春天真美好！", "看着越飞越高的风筝，我开心极了！", "这一天我们玩得满头大汗，却无比快乐。"] }
      ]
    },
    {
      id: "pw_3",
      grade: 2,
      title: "帮妈妈做家务",
      svg: `<svg viewBox="0 0 360 170" width="100%" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="帮妈妈做家务简笔画场景">
        <rect width="360" height="170" rx="12" fill="var(--gold-soft)"/>
        <rect x="30" y="96" width="300" height="58" rx="8" fill="var(--surface)" stroke="var(--rule-strong)" stroke-width="2"/>
        <ellipse cx="145" cy="96" rx="44" ry="12" fill="var(--pine-soft)" stroke="var(--pine)" stroke-width="2"/>
        <circle cx="135" cy="92" r="7" fill="var(--pine-mid)" opacity="0.7"/>
        <circle cx="152" cy="94" r="6" fill="var(--red-pen)" opacity="0.7"/>
        <circle cx="145" cy="54" r="14" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M132 94 L145 70 L158 94" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
        <circle cx="235" cy="48" r="16" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M218 94 L235 66 L252 94" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
        <text x="235" y="130" text-anchor="middle" font-size="12" fill="var(--ink-2)" font-weight="600">温馨厨房</text>
      </svg>`,
      prompts: [
        { key: "time", label: "什么时候", options: ["星期六傍晚", "写完作业的下午", "母亲节的早上"] },
        { key: "place", label: "在哪里", options: ["明亮干净的厨房里", "家里的餐桌旁", "阳台的洗手池边"] },
        { key: "who", label: "有谁", options: ["我和辛苦一天的妈妈", "小红和妈妈", "懂事的我"] },
        { key: "action", label: "发生了什么", options: ["系上小围裙，认真地把青菜一片片洗得干干净净", "端来一盆清水，帮妈妈把碗筷擦得亮晶晶的", "学着妈妈的样子仔细择菜、淘米"] },
        { key: "speech", label: "说了什么", options: ["妈妈笑着摸摸我的头说：“宝贝真能干，长大了！”", "我说：“妈妈您歇会儿，今晚我来当您的小帮手！”", "妈妈夸奖道：“你洗的菜比妈妈洗得还干净！”"] },
        { key: "feeling", label: "心情与感悟", options: ["虽然手有点酸，但我心里像吃了蜜一样甜。", "以后我要天天帮爸爸妈妈分担家务！", "原来劳动不仅能帮到家人，还能让自己这么快乐。"] }
      ]
    },
    {
      id: "pw_4",
      grade: 2,
      title: "扶起摔倒的小伙伴",
      svg: `<svg viewBox="0 0 360 170" width="100%" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="扶起摔倒的小伙伴简笔画场景">
        <rect width="360" height="170" rx="12" fill="var(--pine-soft)"/>
        <rect x="0" y="128" width="360" height="42" fill="var(--tint)"/>
        <circle cx="148" cy="82" r="11" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M138 128 L148 94 L166 112" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="204" cy="96" r="10" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
        <path d="M182 114 L204 108 L222 128" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="256" cy="118" r="9" fill="var(--gold)" opacity="0.8"/>
      </svg>`,
      prompts: [
        { key: "time", label: "什么时候", options: ["课间十分钟", "体育课自由活动时", "傍晚在小区散步时"] },
        { key: "place", label: "在哪里", options: ["学校的塑胶操场上", "小区花园的石子路边", "放学路过的公园里"] },
        { key: "who", label: "有谁", options: ["我和低年级的小弟弟", "乐乐和不小心绊倒的小明", "我和同班同学"] },
        { key: "action", label: "发生了什么", options: ["他跑得太快一不小心摔倒了，我立刻跑过去轻轻把他扶起来，还帮他拍掉膝盖上的灰尘", "他追皮球时滑倒在地，我赶紧上前拉起他并递上一张纸巾", "我小心翼翼扶着他坐到长椅上休息"] },
        { key: "speech", label: "说了什么", options: ["我关切地问：“你摔疼了吗？要不要去医务室看看？”", "他不好意思地说：“谢谢你，我没事，以后跑步一定看清路。”", "我安慰他说：“别哭，勇敢点，擦擦灰就好了！”"] },
        { key: "feeling", label: "心情与感悟", options: ["看到他又露出了笑脸，我觉得帮助别人真是一件光荣的事。", "助人为乐让我们的校园变得更加温暖。", "我们俩成了形影不离的好朋友。"] }
      ]
    }
  ];

  // ==================== 三、应用文格式实验室（6 类） & 口语交际情景卡（6 组） ====================
  window.CHINESE_DATA.appliedWriting = {
    formats: [
      {
        id: "aw_1",
        grade: 2,
        name: "留言条",
        usage: "有事找人却没见到对方，写张简短条子留给对方。",
        rules: [
          "第一行居中写标题「留言条」（也可不写，但小学考试建议规范写上）。",
          "第二行顶格写称呼（如：妈妈：），后面加冒号。",
          "第三行空两格写正文，讲清时间、地点、做什么。",
          "最后右下方分两行写署名和日期（署名在上，日期在下）。"
        ],
        bugSample: {
          title: "留言条",
          lines: [
            { text: "　　妈妈：", bug: true, fix: "称呼必须顶格写，不能空两格！" },
            { text: "　　外婆打电话来，说晚上叫我们去吃饭。我先去写作业了。", bug: false },
            { text: "2026年5月10日", bug: true, fix: "署名要在日期上面，且右对齐！" },
            { text: "小明", bug: false }
          ]
        }
      },
      {
        id: "aw_2",
        grade: 3,
        name: "请假条",
        usage: "因生病或家中有事不能按时到校，向老师请假。",
        rules: [
          "标题「请假条」居中。",
          "称呼顶格写（如：尊敬的李老师：），加冒号。",
          "正文空两格：写清请假原因、起止时间（共几天），末尾加“请批准”或“望准假”。",
          "右下方先写“请假人：XXX”，下一行写日期。"
        ],
        bugSample: {
          title: "请假条",
          lines: [
            { text: "李老师：", bug: false },
            { text: "我今天感冒发烧了，要去医院看病，不能来上学，请批准。", bug: true, fix: "正文开头要空两格，且需写明请假天数（如“特请假一天”）！" },
            { text: "　　　　　　　　　　学生：张华", bug: false },
            { text: "　　　　　　　　　　10月12日", bug: false }
          ]
        }
      },
      {
        id: "aw_3",
        grade: 3,
        name: "通知",
        usage: "学校、班级或少先队大队部向大家公布集体活动安排。",
        rules: [
          "标题「通知」第一行居中。",
          "正文空两格，必须写清四个核心要素：时间、地点、参加对象、具体事项。",
          "右下方先写发通知的单位（如：少先队大队部），下一行写日期。"
        ],
        bugSample: {
          title: "通知",
          lines: [
            { text: "　　请各班文艺委员于本周五下午两点准时参加“六一”联欢会排练。", bug: true, fix: "漏掉了“地点”（如：到学校礼堂）！通知四要素缺一不可。" },
            { text: "　　　　　　　　　　少先队大队部", bug: false },
            { text: "　　　　　　　　　　5月20日", bug: false }
          ]
        }
      },
      {
        id: "aw_4",
        grade: 3,
        name: "寻物启事",
        usage: "丢了东西贴告示请拾到者归还。",
        rules: [
          "标题「寻物启事」居中（注意是“启事”，不是“启示”！）。",
          "正文空两格：写清丢失时间、地点、物品特征（颜色/样式）及联系归还方式。",
          "右下方写失主班级姓名和日期。"
        ],
        bugSample: {
          title: "寻物启示",
          lines: [
            { text: "【标题】寻物启示", bug: true, fix: "错别字！告示类应用文必须写“启事”，不能写“启示”！" },
            { text: "　　昨天下午我在操场上丢失了一个蓝色保温杯，如有拾到者，请交到三（2）班，非常感谢！", bug: false },
            { text: "　　　　　　　　　　三（2）班 李明 / 4月8日", bug: false }
          ]
        }
      },
      {
        id: "aw_5",
        grade: 4,
        name: "书信",
        usage: "给亲友、老师或远方笔友写信交流心声（四年级必考）。",
        rules: [
          "称呼：第一行顶格写，加冒号。",
          "问候语：另起一行空两格（如：您好！）。",
          "正文：另起一行空两格，分段叙述。",
          "祝福语：“此致”空两格，“敬礼！”另起一行顶格；或直接写“祝身体健康！”（“祝”空两格，“身体健康！”另起一行顶格）。",
          "署名和日期：右下方署名在上、日期在下。"
        ],
        bugSample: {
          title: "书信结尾片段",
          lines: [
            { text: "亲爱的表哥：", bug: false },
            { text: "　　你好！好久不见，非常想念你。", bug: false },
            { text: "　　此致敬礼！", bug: true, fix: "“此致”与“敬礼！”应分两行写：“此致”空两格，“敬礼！”另起一行顶格写。" },
            { text: "　　　　　　　　　　表弟 小宇 / 11月3日", bug: false }
          ]
        }
      },
      {
        id: "aw_6",
        grade: 6,
        name: "倡议书",
        usage: "围绕环保、节水、光盘行动等公益主题号召大家一起行动（六年级必考）。",
        rules: [
          "标题居中，要鲜明点出主题（如：《“光盘行动”倡议书》）。",
          "称呼顶格写（如：亲爱的同学们：），也可写在正文中。",
          "正文空两格：先交代背景与意义，再分条（1、2、3）写出具体可行的倡议措施。",
          "右下方写倡议人/单位和日期。"
        ],
        bugSample: {
          title: "倡议书",
          lines: [
            { text: "【标题】倡议书", bug: true, fix: "标题太笼统，建议改为鲜明主题，如《节约用水倡议书》！" },
            { text: "亲爱的同学们：", bug: false },
            { text: "　　水是生命之源，为此我们发出以下倡议：1. 用完水立刻拧紧水龙头；2. 洗菜水用来浇花。", bug: false },
            { text: "　　　　　　　　　　六（1）班环保小组 / 3月22日", bug: false }
          ]
        }
      }
    ],
    oralScenarios: [
      {
        grade: 2,
        title: "向同学借书与商量",
        scene: "你想借同桌刚买的新漫画书看两天，怎么用礼貌、商量的语气开口？",
        formula: "礼貌称呼 + 说明来意 + 承诺爱护与归还时间 + 尊重对方意愿",
        sample: "“乐乐，你的这本新漫画书看起来真有趣！能借我看两天吗？我保证轻拿轻放、不折页，星期五早上一定准时还给你，好不好？”"
      },
      {
        grade: 3,
        title: "劝说不遵守规则的同学",
        scene: "下课后，小明在楼梯上追逐打闹，你该怎么劝说他？",
        formula: "先肯定/共情 + 讲清危害（摆事实） + 温和给出替代建议",
        sample: "“小明，下课放松玩耍很开心，但楼梯台阶又陡人又多，跑太快万一踩空摔伤就不好了。我们一起去宽敞的操场上玩老鹰捉小鸡吧！”"
      },
      {
        grade: 4,
        title: "安慰考试失利的好朋友",
        scene: "好朋友这次语文测验没考好，趴在桌子上很难过，你怎么安慰他？",
        formula: "表达理解 + 肯定平时的努力 + 给出具体帮助",
        sample: "“别太难过了，一次小测验说明不了全部，你平时背古诗和写字都很认真呢。待会儿我们一起把错题理一理，下次一定能考出好成绩！”"
      },
      {
        grade: 5,
        title: "劝说爸爸戒烟 / 少看手机",
        scene: "爸爸吃饭时总低头刷手机，既影响消化又少了交流，怎么温和劝说？",
        formula: "表达关心（从健康出发） + 提具体小约定",
        sample: "“爸爸，您上班看了一天电脑眼睛已经很累啦，吃饭时刷手机对肠胃和视力都不好。不如我们定个‘餐桌无手机 20 分钟’约定，您听我讲讲学校里的趣事吧！”"
      },
      {
        grade: 6,
        title: "观点辩论：小学生该不该带手机？",
        scene: "班级辩论会上，请你用清晰有条理的语言陈述“不建议带手机进校园”的观点。",
        formula: "亮明立场 + 分两点讲理由（学习专注/视力健康） + 补充解决办法",
        sample: "“我方认为小学生不宜带手机进校园。第一，手机消息和游戏容易分散课堂注意力；第二，课间长时间盯屏幕会加重近视。若放学需联系家长，完全可以使用学校公用电话或请班主任协助。”"
      },
      {
        grade: 6,
        title: "转述重要通知（不遗漏关键点）",
        scene: "班主任让你转告没来上学的同桌：明天上午 8 点在学校门口集合去科技馆，穿校服、带水壶和笔记本。",
        formula: "核对四要素：时间 + 地点 + 事项 + 必带物品",
        sample: "“小雨，王老师让我转告你：明天上午 8 点整在学校大门口集合，一起去科技馆研学。记得穿好校服，带上水壶和笔记本，别迟到哦！”"
      }
    ]
  };
})();
