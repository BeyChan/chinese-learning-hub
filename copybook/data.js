/**
 * 2024秋新修订 统编版（人教版）小学语文一年级上册 官方同步字帖全册数据
 * 严格对照最新版课本第 108 页《写字表》逐课逐字校对（共 100 个会写字），
 * 并完整收录第二、三、四单元汉语拼音第 1–14 课四线三格描红（共 63 项）。
 */
window.GRADE1_CURRICULUM = [
  {
    id: 'u1',
    unitName: '第一单元 · 识字（一）',
    kind: 'hanzi',
    lessons: [
      {
        id: 'u1-l2',
        title: '识字2《金木水火土》',
        chars: [
          { char: '一', pinyin: 'yī', radical: '一', strokes: 1, structure: '独体', order: '横', words: ['一个', '一天', '一年'] },
          { char: '二', pinyin: 'èr', radical: '二', strokes: 2, structure: '独体', order: '横、横', words: ['二月', '二十', '二人'] },
          { char: '三', pinyin: 'sān', radical: '一', strokes: 3, structure: '独体', order: '横、横、横', words: ['三天', '三月', '三十'] },
          { char: '上', pinyin: 'shàng', radical: '一', strokes: 3, structure: '独体', order: '竖、横、横', words: ['上下', '上学', '上山'] }
        ]
      },
      {
        id: 'u1-l3',
        title: '识字3《口耳目手足》',
        chars: [
          { char: '口', pinyin: 'kǒu', radical: '口', strokes: 3, structure: '独体', order: '竖、横折、横', words: ['人口', '门口', '出口'] },
          { char: '耳', pinyin: 'ěr', radical: '耳', strokes: 6, structure: '独体', order: '横、竖、竖、横、横、横', words: ['耳朵', '木耳', '耳机'] },
          { char: '目', pinyin: 'mù', radical: '目', strokes: 5, structure: '独体', order: '竖、横折、横、横、横', words: ['目光', '耳目', '目的'] },
          { char: '手', pinyin: 'shǒu', radical: '手', strokes: 4, structure: '独体', order: '撇、横、横、竖钩', words: ['小手', '双手', '手足'] }
        ]
      },
      {
        id: 'u1-l4',
        title: '识字4《日月山川》',
        chars: [
          { char: '日', pinyin: 'rì', radical: '日', strokes: 4, structure: '独体', order: '竖、横折、横、横', words: ['日子', '日月', '今日'] },
          { char: '火', pinyin: 'huǒ', radical: '火', strokes: 4, structure: '独体', order: '点、撇、撇、捺', words: ['大火', '火山', '火车'] },
          { char: '田', pinyin: 'tián', radical: '田', strokes: 5, structure: '独体', order: '竖、横折、横、竖、横', words: ['田地', '水田', '田野'] },
          { char: '禾', pinyin: 'hé', radical: '禾', strokes: 5, structure: '独体', order: '撇、横、竖、撇、捺', words: ['禾苗', '禾田'] }
        ]
      },
      {
        id: 'u1-g1',
        title: '语文园地一',
        chars: [
          { char: '六', pinyin: 'liù', radical: '八', strokes: 4, structure: '独体', order: '点、横、撇、点', words: ['六个', '六月', '六十'] },
          { char: '七', pinyin: 'qī', radical: '一', strokes: 2, structure: '独体', order: '横、竖弯钩', words: ['七个', '七月', '七天'] },
          { char: '八', pinyin: 'bā', radical: '八', strokes: 2, structure: '独体', order: '撇、捺', words: ['八个', '八月', '八方'] },
          { char: '十', pinyin: 'shí', radical: '十', strokes: 2, structure: '独体', order: '横、竖', words: ['十个', '十字', '十分'] }
        ]
      }
    ]
  },
  {
    id: 'u2',
    unitName: '第二单元 · 汉语拼音（上）',
    kind: 'mixed',
    lessons: [
      {
        id: 'u2-p1',
        title: '第1课《a o e》',
        chars: [
          { char: 'a', itemType: 'pinyin', category: '单韵母', zone: '占中格', tones: 'ā  á  ǎ  à', tip: '先写左半圆，再写竖右弯' },
          { char: 'o', itemType: 'pinyin', category: '单韵母', zone: '占中格', tones: 'ō  ó  ǒ  ò', tip: '从左上起笔，一笔写成圆' },
          { char: 'e', itemType: 'pinyin', category: '单韵母', zone: '占中格', tones: 'ē  é  ě  è', tip: '先写中间短横，连写左半圆' }
        ]
      },
      {
        id: 'u2-p2',
        title: '第2课《i u ü》',
        chars: [
          { char: 'i', itemType: 'pinyin', category: '单韵母', zone: '占上中格', tones: 'ī  í  ǐ  ì', tip: '中格写竖，上格写点' },
          { char: 'u', itemType: 'pinyin', category: '单韵母', zone: '占中格', tones: 'ū  ú  ǔ  ù', tip: '先写竖右弯，再写竖' },
          { char: 'ü', itemType: 'pinyin', category: '单韵母', zone: '占上中格', tones: 'ǖ  ǘ  ǚ  ǜ', tip: '先写 u，再在上格写两点' }
        ]
      },
      {
        id: 'u2-p3',
        title: '第3课《b p m f》',
        chars: [
          { char: 'b', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '先写长竖，再写右下半圆' },
          { char: 'p', itemType: 'pinyin', category: '声母', zone: '占中下格', tones: '', tip: '先写长竖至下格，再写右上半圆' },
          { char: 'm', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '竖、左弯竖、左弯竖，共三笔' },
          { char: 'f', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '先写右弯竖，再在第二线下方写短横' }
        ]
      },
      {
        id: 'u2-p4',
        title: '第4课《d t n l》',
        chars: [
          { char: 'd', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '先写左下半圆，再写长竖' },
          { char: 't', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '先写竖右弯，再写短横' },
          { char: 'n', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '先写短竖，再写左弯竖' },
          { char: 'l', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '从上格起笔，一笔写直竖' }
        ]
      },
      {
        id: 'u2-g2',
        title: '语文园地二',
        chars: [
          { char: '九', pinyin: 'jiǔ', radical: '乙', strokes: 2, structure: '独体', order: '撇、横折弯钩', words: ['九个', '九月', '九十'] },
          { char: '王', pinyin: 'wáng', radical: '王', strokes: 4, structure: '独体', order: '横、横、竖、横', words: ['大王', '王子', '国王'] }
        ]
      }
    ]
  },
  {
    id: 'u3',
    unitName: '第三单元 · 汉语拼音（中）',
    kind: 'mixed',
    lessons: [
      {
        id: 'u3-p5',
        title: '第5课《g k h》',
        chars: [
          { char: 'g', itemType: 'pinyin', category: '声母', zone: '占中下格', tones: '', tip: '先写左半圆，再写竖左弯' },
          { char: 'k', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '先写长竖，再在中格写左斜右斜' },
          { char: 'h', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '先写长竖，再在中格写左弯竖' }
        ]
      },
      {
        id: 'u3-p6',
        title: '第6课《j q x》',
        chars: [
          { char: 'j', itemType: 'pinyin', category: '声母', zone: '占上中下格', tones: '', tip: '先写竖左弯至下格，再在上格写点' },
          { char: 'q', itemType: 'pinyin', category: '声母', zone: '占中下格', tones: '', tip: '先写左上半圆，再写长竖至下格' },
          { char: 'x', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '先写右斜，再写左斜' }
        ]
      },
      {
        id: 'u3-p7',
        title: '第7课《z c s》',
        chars: [
          { char: 'z', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '一笔写成，横折横' },
          { char: 'c', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '一笔写成左半圆' },
          { char: 's', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '从右上起笔，一笔写成' },
          { char: 'zi', itemType: 'pinyin', category: '整体认读', zone: '占上中格', tones: 'zī  zí  zǐ  zì', tip: '平舌整体认读音节' },
          { char: 'ci', itemType: 'pinyin', category: '整体认读', zone: '占上中格', tones: 'cī  cí  cǐ  cì', tip: '平舌整体认读音节' },
          { char: 'si', itemType: 'pinyin', category: '整体认读', zone: '占上中格', tones: 'sī  sí  sǐ  sì', tip: '平舌整体认读音节' }
        ]
      },
      {
        id: 'u3-p8',
        title: '第8课《zh ch sh r》',
        chars: [
          { char: 'zh', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '翘舌声母，z 和 h 靠拢写' },
          { char: 'ch', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '翘舌声母，c 和 h 靠拢写' },
          { char: 'sh', itemType: 'pinyin', category: '声母', zone: '占上中格', tones: '', tip: '翘舌声母，s 和 h 靠拢写' },
          { char: 'r', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '先写短竖，再写右上小弯' },
          { char: 'zhi', itemType: 'pinyin', category: '整体认读', zone: '占上中格', tones: 'zhī  zhí  zhǐ  zhì', tip: '翘舌整体认读音节' },
          { char: 'chi', itemType: 'pinyin', category: '整体认读', zone: '占上中格', tones: 'chī  chí  chǐ  chì', tip: '翘舌整体认读音节' },
          { char: 'shi', itemType: 'pinyin', category: '整体认读', zone: '占上中格', tones: 'shī  shí  shǐ  shì', tip: '翘舌整体认读音节' },
          { char: 'ri', itemType: 'pinyin', category: '整体认读', zone: '占上中格', tones: 'rī  rí  rǐ  rì', tip: '翘舌整体认读音节' }
        ]
      },
      {
        id: 'u3-p9',
        title: '第9课《y w》',
        chars: [
          { char: 'y', itemType: 'pinyin', category: '声母', zone: '占中下格', tones: '', tip: '先写右斜，再写左斜至下格' },
          { char: 'w', itemType: 'pinyin', category: '声母', zone: '占中格', tones: '', tip: '两笔斜下斜上，写在中格' },
          { char: 'yi', itemType: 'pinyin', category: '整体认读', zone: '占上中下格', tones: 'yī  yí  yǐ  yì', tip: '整体认读音节，直呼不拼读' },
          { char: 'wu', itemType: 'pinyin', category: '整体认读', zone: '占中格', tones: 'wū  wú  wǔ  wù', tip: '整体认读音节，直呼不拼读' },
          { char: 'yu', itemType: 'pinyin', category: '整体认读', zone: '占中下格', tones: 'yū  yú  yǔ  yù', tip: '小 ü 见大 y，擦掉两点' }
        ]
      },
      {
        id: 'u3-g3',
        title: '语文园地三',
        chars: [
          { char: '午', pinyin: 'wǔ', radical: '十', strokes: 4, structure: '独体', order: '撇、横、横、竖', words: ['中午', '上午', '下午'] },
          { char: '下', pinyin: 'xià', radical: '一', strokes: 3, structure: '独体', order: '横、竖、点', words: ['下面', '下雨', '下去'] }
        ]
      }
    ]
  },
  {
    id: 'u4',
    unitName: '第四单元 · 汉语拼音（下）',
    kind: 'mixed',
    lessons: [
      {
        id: 'u4-p10',
        title: '第10课《ai ei ui》',
        chars: [
          { char: 'ai', itemType: 'pinyin', category: '复韵母', zone: '占上中格', tones: 'āi  ái  ǎi  ài', tip: '声调标在 a 上' },
          { char: 'ei', itemType: 'pinyin', category: '复韵母', zone: '占上中格', tones: 'ēi  éi  ěi  èi', tip: '声调标在 e 上' },
          { char: 'ui', itemType: 'pinyin', category: '复韵母', zone: '占上中格', tones: 'uī  uí  uǐ  uì', tip: 'i u 并列标在后，标在 i 上' }
        ]
      },
      {
        id: 'u4-p11',
        title: '第11课《ao ou iu》',
        chars: [
          { char: 'ao', itemType: 'pinyin', category: '复韵母', zone: '占中格', tones: 'āo  áo  ǎo  ào', tip: '声调标在 a 上' },
          { char: 'ou', itemType: 'pinyin', category: '复韵母', zone: '占中格', tones: 'ōu  óu  ǒu  òu', tip: '声调标在 o 上' },
          { char: 'iu', itemType: 'pinyin', category: '复韵母', zone: '占上中格', tones: 'iū  iú  iǔ  iù', tip: 'i u 并列标在后，标在 u 上' }
        ]
      },
      {
        id: 'u4-p12',
        title: '第12课《ie üe er》',
        chars: [
          { char: 'ie', itemType: 'pinyin', category: '复韵母', zone: '占上中格', tones: 'iē  ié  iě  iè', tip: '声调标在 e 上' },
          { char: 'üe', itemType: 'pinyin', category: '复韵母', zone: '占上中格', tones: 'üē  üé  üě  üè', tip: '声调标在 e 上' },
          { char: 'er', itemType: 'pinyin', category: '特殊韵母', zone: '占中格', tones: 'ēr  ér  ěr  èr', tip: '特殊韵母，自成音节不和声母相拼' },
          { char: 'ye', itemType: 'pinyin', category: '整体认读', zone: '占中下格', tones: 'yē  yé  yě  yè', tip: '整体认读音节，直呼不拼读' },
          { char: 'yue', itemType: 'pinyin', category: '整体认读', zone: '占中下格', tones: 'yuē  yué  yuě  yuè', tip: '整体认读音节，ü 省去两点' }
        ]
      },
      {
        id: 'u4-p13',
        title: '第13课《an en in un ün》',
        chars: [
          { char: 'an', itemType: 'pinyin', category: '前鼻韵母', zone: '占中格', tones: 'ān  án  ǎn  àn', tip: '声调标在 a 上' },
          { char: 'en', itemType: 'pinyin', category: '前鼻韵母', zone: '占中格', tones: 'ēn  én  ěn  èn', tip: '声调标在 e 上' },
          { char: 'in', itemType: 'pinyin', category: '前鼻韵母', zone: '占上中格', tones: 'īn  ín  ǐn  ìn', tip: '声调标在 i 上，去点加调' },
          { char: 'un', itemType: 'pinyin', category: '前鼻韵母', zone: '占中格', tones: 'ūn  ún  ǔn  ùn', tip: '声调标在 u 上' },
          { char: 'ün', itemType: 'pinyin', category: '前鼻韵母', zone: '占上中格', tones: 'ǖn  ǘn  ǚn  ǜn', tip: '声调标在 ü 上' },
          { char: 'yuan', itemType: 'pinyin', category: '整体认读', zone: '占中下格', tones: 'yuān  yuán  yuǎn  yuàn', tip: '整体认读音节，声调标在 a 上' },
          { char: 'yin', itemType: 'pinyin', category: '整体认读', zone: '占上中下格', tones: 'yīn  yín  yǐn  yìn', tip: '整体认读音节' },
          { char: 'yun', itemType: 'pinyin', category: '整体认读', zone: '占中下格', tones: 'yūn  yún  yǔn  yùn', tip: '整体认读音节' }
        ]
      },
      {
        id: 'u4-p14',
        title: '第14课《ang eng ing ong》',
        chars: [
          { char: 'ang', itemType: 'pinyin', category: '后鼻韵母', zone: '占中下格', tones: 'āng  áng  ǎng  àng', tip: '后鼻韵母，g 占中下格' },
          { char: 'eng', itemType: 'pinyin', category: '后鼻韵母', zone: '占中下格', tones: 'ēng  éng  ěng  èng', tip: '后鼻韵母，g 占中下格' },
          { char: 'ing', itemType: 'pinyin', category: '后鼻韵母', zone: '占上中下格', tones: 'īng  íng  ǐng  ìng', tip: '后鼻韵母，占上中下三格' },
          { char: 'ong', itemType: 'pinyin', category: '后鼻韵母', zone: '占中下格', tones: 'ōng  óng  ǒng  òng', tip: '后鼻韵母，g 占中下格' },
          { char: 'ying', itemType: 'pinyin', category: '整体认读', zone: '占上中下格', tones: 'yīng  yíng  yǐng  yìng', tip: '整体认读音节' }
        ]
      },
      {
        id: 'u4-g4',
        title: '语文园地四',
        chars: [
          { char: '个', pinyin: 'gè', radical: '人', strokes: 3, structure: '上下', order: '撇、捺、竖', words: ['一个', '个人', '个子'] },
          { char: '去', pinyin: 'qù', radical: '厶', strokes: 5, structure: '上下', order: '横、竖、横、撇折、点', words: ['回去', '过去', '下去'] }
        ]
      }
    ]
  },
  {
    id: 'u5',
    unitName: '第五单元 · 阅读（一）',
    kind: 'hanzi',
    lessons: [
      {
        id: 'u5-l1',
        title: '阅读1《秋天》',
        chars: [
          { char: '了', pinyin: 'le', radical: '乛', strokes: 2, structure: '独体', order: '横撇、弯钩', words: ['来了', '走了', '好了'] },
          { char: '子', pinyin: 'zǐ', radical: '子', strokes: 3, structure: '独体', order: '横撇、弯钩、横', words: ['儿子', '子女', '日子'] },
          { char: '大', pinyin: 'dà', radical: '大', strokes: 3, structure: '独体', order: '横、撇、捺', words: ['大小', '大山', '大人'] },
          { char: '人', pinyin: 'rén', radical: '人', strokes: 2, structure: '独体', order: '撇、捺', words: ['大人', '人口', '人们'] }
        ]
      },
      {
        id: 'u5-l2',
        title: '阅读2《江南》',
        chars: [
          { char: '可', pinyin: 'kě', radical: '口', strokes: 5, structure: '半包围', order: '横、竖、横折、横、竖钩', words: ['可以', '可口', '可是'] },
          { char: '叶', pinyin: 'yè', radical: '口', strokes: 5, structure: '左右', order: '竖、横折、横、横、竖', words: ['树叶', '叶子', '竹叶'] },
          { char: '东', pinyin: 'dōng', radical: '一', strokes: 5, structure: '独体', order: '横、撇折、竖钩、撇、点', words: ['东西', '东方', '东风'] },
          { char: '西', pinyin: 'xī', radical: '西', strokes: 6, structure: '独体', order: '横、竖、横折、撇、竖弯、横', words: ['西瓜', '西方', '东西'] }
        ]
      },
      {
        id: 'u5-l3',
        title: '阅读3《雪地里的小画家》',
        chars: [
          { char: '竹', pinyin: 'zhú', radical: '竹', strokes: 6, structure: '左右', order: '撇、横、竖、撇、横、竖钩', words: ['竹子', '竹林', '竹叶'] },
          { char: '马', pinyin: 'mǎ', radical: '马', strokes: 3, structure: '独体', order: '横折、竖折折钩、横', words: ['小马', '马上', '木马'] },
          { char: '牙', pinyin: 'yá', radical: '牙', strokes: 4, structure: '独体', order: '横、竖折、竖钩、撇', words: ['牙齿', '月牙', '牙刷'] },
          { char: '用', pinyin: 'yòng', radical: '用', strokes: 5, structure: '独体', order: '撇、横折钩、横、横、竖', words: ['用心', '有用', '作用'] },
          { char: '几', pinyin: 'jǐ', radical: '几', strokes: 2, structure: '独体', order: '撇、横折弯钩', words: ['几个', '几天', '几只'] }
        ]
      },
      {
        id: 'u5-l4',
        title: '阅读4《四季》',
        chars: [
          { char: '四', pinyin: 'sì', radical: '囗', strokes: 5, structure: '全包围', order: '竖、横折、撇、竖弯、横', words: ['四个', '四季', '四十'] },
          { char: '小', pinyin: 'xiǎo', radical: '小', strokes: 3, structure: '独体', order: '竖钩、撇、点', words: ['大小', '小手', '小鸟'] },
          { char: '鸟', pinyin: 'niǎo', radical: '鸟', strokes: 5, structure: '独体', order: '撇、横折钩、点、竖折折钩、横', words: ['小鸟', '鸟儿', '飞鸟'] },
          { char: '是', pinyin: 'shì', radical: '日', strokes: 9, structure: '上下', order: '竖、横折、横、横、横、竖、横、撇、捺', words: ['是的', '不是', '可是'] },
          { char: '天', pinyin: 'tiān', radical: '大', strokes: 4, structure: '独体', order: '横、横、撇、捺', words: ['天空', '白天', '今天'] }
        ]
      },
      {
        id: 'u5-g5',
        title: '语文园地五',
        chars: [
          { char: '女', pinyin: 'nǚ', radical: '女', strokes: 3, structure: '独体', order: '撇点、撇、横', words: ['女儿', '女生', '女人'] },
          { char: '开', pinyin: 'kāi', radical: '廾', strokes: 4, structure: '独体', order: '横、横、撇、竖', words: ['开心', '开门', '开水'] },
          { char: '关', pinyin: 'guān', radical: '八', strokes: 6, structure: '上下', order: '点、撇、横、横、撇、捺', words: ['关门', '开关', '关心'] },
          { char: '先', pinyin: 'xiān', radical: '儿', strokes: 6, structure: '上下', order: '撇、横、竖、横、撇、竖弯钩', words: ['先后', '先来', '首先'] }
        ]
      }
    ]
  },
  {
    id: 'u6',
    unitName: '第六单元 · 识字（二）',
    kind: 'hanzi',
    lessons: [
      {
        id: 'u6-l5',
        title: '识字5《对韵歌》',
        chars: [
          { char: '云', pinyin: 'yún', radical: '二', strokes: 4, structure: '独体', order: '横、横、撇折、点', words: ['白云', '云朵', '乌云'] },
          { char: '雨', pinyin: 'yǔ', radical: '雨', strokes: 8, structure: '独体', order: '横、竖、横折钩、竖、点、点、点、点', words: ['下雨', '雨水', '大雨'] },
          { char: '虫', pinyin: 'chóng', radical: '虫', strokes: 6, structure: '独体', order: '竖、横折、横、竖、提、点', words: ['虫子', '小虫', '害虫'] },
          { char: '山', pinyin: 'shān', radical: '山', strokes: 3, structure: '独体', order: '竖、竖折、竖', words: ['大山', '高山', '山水'] },
          { char: '水', pinyin: 'shuǐ', radical: '水', strokes: 4, structure: '独体', order: '竖钩、横撇、撇、捺', words: ['河水', '水果', '开水'] }
        ]
      },
      {
        id: 'u6-l6',
        title: '识字6《日月明》',
        chars: [
          { char: '力', pinyin: 'lì', radical: '力', strokes: 2, structure: '独体', order: '横折钩、撇', words: ['用力', '力量', '大力'] },
          { char: '男', pinyin: 'nán', radical: '田', strokes: 7, structure: '上下', order: '竖、横折、横、竖、横、横折钩、撇', words: ['男生', '男人', '男女'] },
          { char: '土', pinyin: 'tǔ', radical: '土', strokes: 3, structure: '独体', order: '横、竖、横', words: ['土地', '泥土', '沙土'] },
          { char: '木', pinyin: 'mù', radical: '木', strokes: 4, structure: '独体', order: '横、竖、撇、捺', words: ['木头', '树木', '木马'] },
          { char: '心', pinyin: 'xīn', radical: '心', strokes: 4, structure: '独体', order: '点、卧钩、点、点', words: ['开心', '用心', '心里'] }
        ]
      },
      {
        id: 'u6-l7',
        title: '识字7《小书包》',
        chars: [
          { char: '尺', pinyin: 'chǐ', radical: '尸', strokes: 4, structure: '独体', order: '横折、横、撇、捺', words: ['尺子', '直尺', '米尺'] },
          { char: '本', pinyin: 'běn', radical: '木', strokes: 5, structure: '独体', order: '横、竖、撇、捺、横', words: ['书本', '课本', '本子'] },
          { char: '刀', pinyin: 'dāo', radical: '刀', strokes: 2, structure: '独体', order: '横折钩、撇', words: ['小刀', '大刀', '刀口'] },
          { char: '不', pinyin: 'bù', radical: '一', strokes: 4, structure: '独体', order: '横、撇、竖、点', words: ['不是', '不好', '不对'] },
          { char: '少', pinyin: 'shǎo', radical: '小', strokes: 4, structure: '独体', order: '竖、撇、点、撇', words: ['多少', '很少', '少见'] }
        ]
      },
      {
        id: 'u6-l8',
        title: '识字8《升国旗》',
        chars: [
          { char: '中', pinyin: 'zhōng', radical: '丨', strokes: 4, structure: '独体', order: '竖、横折、横、竖', words: ['中国', '中心', '中午'] },
          { char: '五', pinyin: 'wǔ', radical: '二', strokes: 4, structure: '独体', order: '横、竖、横折、横', words: ['五个', '五月', '五十'] },
          { char: '风', pinyin: 'fēng', radical: '风', strokes: 4, structure: '半包围', order: '撇、横斜钩、撇、点', words: ['大风', '风车', '春风'] },
          { char: '立', pinyin: 'lì', radical: '立', strokes: 5, structure: '独体', order: '点、横、点、撇、横', words: ['立正', '起立', '站立'] },
          { char: '正', pinyin: 'zhèng', radical: '止', strokes: 5, structure: '独体', order: '横、竖、横、竖、横', words: ['正在', '立正', '正好'] }
        ]
      },
      {
        id: 'u6-g6',
        title: '语文园地六',
        chars: [
          { char: '工', pinyin: 'gōng', radical: '工', strokes: 3, structure: '独体', order: '横、竖、横', words: ['工人', '工作', '工厂'] },
          { char: '厂', pinyin: 'chǎng', radical: '厂', strokes: 2, structure: '半包围', order: '横、撇', words: ['工厂', '厂房', '厂长'] },
          { char: '门', pinyin: 'mén', radical: '门', strokes: 3, structure: '独体', order: '点、竖、横折钩', words: ['开门', '门口', '大门'] },
          { char: '卫', pinyin: 'wèi', radical: '卩', strokes: 3, structure: '独体', order: '横折钩、竖、横', words: ['卫生', '门卫', '保卫'] }
        ]
      }
    ]
  },
  {
    id: 'u7',
    unitName: '第七单元 · 阅读（二）',
    kind: 'hanzi',
    lessons: [
      {
        id: 'u7-l5',
        title: '阅读5《小小的船》',
        chars: [
          { char: '月', pinyin: 'yuè', radical: '月', strokes: 4, structure: '独体', order: '撇、横折钩、横、横', words: ['月亮', '月儿', '明月'] },
          { char: '儿', pinyin: 'ér', radical: '儿', strokes: 2, structure: '独体', order: '撇、竖弯钩', words: ['儿子', '女儿', '鸟儿'] },
          { char: '头', pinyin: 'tóu', radical: '大', strokes: 5, structure: '独体', order: '点、点、横、撇、点', words: ['木头', '石头', '开头'] },
          { char: '里', pinyin: 'lǐ', radical: '里', strokes: 7, structure: '独体', order: '竖、横折、横、横、竖、横、横', words: ['里面', '心里', '里外'] },
          { char: '见', pinyin: 'jiàn', radical: '见', strokes: 4, structure: '独体', order: '竖、横折、撇、竖弯钩', words: ['看见', '见面', '再见'] }
        ]
      },
      {
        id: 'u7-l6',
        title: '阅读6《影子》',
        chars: [
          { char: '在', pinyin: 'zài', radical: '土', strokes: 6, structure: '半包围', order: '横、撇、竖、横、竖、横', words: ['正在', '现在', '不在'] },
          { char: '我', pinyin: 'wǒ', radical: '戈', strokes: 7, structure: '独体', order: '撇、横、竖钩、提、斜钩、撇、点', words: ['我们', '我的', '自我'] },
          { char: '左', pinyin: 'zuǒ', radical: '工', strokes: 5, structure: '半包围', order: '横、撇、横、竖、横', words: ['左手', '左边', '左右'] },
          { char: '右', pinyin: 'yòu', radical: '口', strokes: 5, structure: '半包围', order: '横、撇、竖、横折、横', words: ['右手', '右边', '左右'] }
        ]
      },
      {
        id: 'u7-l7',
        title: '阅读7《两件宝》',
        chars: [
          { char: '和', pinyin: 'hé', radical: '禾', strokes: 8, structure: '左右', order: '撇、横、竖、撇、点、竖、横折、横', words: ['和平', '和好', '我和你'] },
          { char: '也', pinyin: 'yě', radical: '乙', strokes: 3, structure: '独体', order: '横折钩、竖、竖弯钩', words: ['也是', '也许', '也好'] },
          { char: '又', pinyin: 'yòu', radical: '又', strokes: 2, structure: '独体', order: '横撇、捺', words: ['又大又红', '又来'] },
          { char: '才', pinyin: 'cái', radical: '扌', strokes: 3, structure: '独体', order: '横、竖钩、撇', words: ['刚才', '人才', '才能'] }
        ]
      },
      {
        id: 'u7-g7',
        title: '语文园地七',
        chars: [
          { char: '爸', pinyin: 'bà', radical: '父', strokes: 8, structure: '上下', order: '撇、点、撇、捺、横折、竖、横、竖弯钩', words: ['爸爸', '老爸'] },
          { char: '妈', pinyin: 'mā', radical: '女', strokes: 6, structure: '左右', order: '撇点、撇、横、横折、竖折折钩、横', words: ['妈妈', '大妈', '姑妈'] }
        ]
      }
    ]
  },
  {
    id: 'u8',
    unitName: '第八单元 · 阅读（三）',
    kind: 'hanzi',
    lessons: [
      {
        id: 'u8-l8',
        title: '阅读8《比尾巴》',
        chars: [
          { char: '比', pinyin: 'bǐ', radical: '比', strokes: 4, structure: '左右', order: '横、竖提、撇、竖弯钩', words: ['比赛', '对比', '相比'] },
          { char: '巴', pinyin: 'bā', radical: '巳', strokes: 4, structure: '独体', order: '横折、竖、横、竖弯钩', words: ['尾巴', '下巴', '大巴'] },
          { char: '长', pinyin: 'cháng', radical: '长', strokes: 4, structure: '独体', order: '撇、横、竖提、捺', words: ['长短', '长江', '长大'] },
          { char: '公', pinyin: 'gōng', radical: '八', strokes: 4, structure: '上下', order: '撇、捺、撇折、点', words: ['公鸡', '公园', '公平'] }
        ]
      },
      {
        id: 'u8-l9',
        title: '阅读9《乌鸦喝水》',
        chars: [
          { char: '只', pinyin: 'zhī', radical: '口', strokes: 5, structure: '上下', order: '竖、横折、横、撇、点', words: ['一只', '只有', '几只'] },
          { char: '多', pinyin: 'duō', radical: '夕', strokes: 6, structure: '上下', order: '撇、横撇、点、撇、横撇、点', words: ['多少', '很多', '多么'] },
          { char: '办', pinyin: 'bàn', radical: '力', strokes: 4, structure: '独体', order: '横折钩、撇、点、点', words: ['办法', '办公', '主办'] },
          { char: '石', pinyin: 'shí', radical: '石', strokes: 5, structure: '半包围', order: '横、撇、竖、横折、横', words: ['石头', '石子', '宝石'] },
          { char: '出', pinyin: 'chū', radical: '凵', strokes: 5, structure: '独体', order: '竖折、竖、竖、竖折、竖', words: ['出去', '出来', '日出'] }
        ]
      },
      {
        id: 'u8-l10',
        title: '阅读10《雨点儿》',
        chars: [
          { char: '来', pinyin: 'lái', radical: '木', strokes: 7, structure: '独体', order: '横、点、撇、横、竖、撇、捺', words: ['来到', '回来', '本来'] },
          { char: '半', pinyin: 'bàn', radical: '十', strokes: 5, structure: '独体', order: '点、撇、横、横、竖', words: ['一半', '半天', '半年'] },
          { char: '你', pinyin: 'nǐ', radical: '亻', strokes: 7, structure: '左右', order: '撇、竖、撇、横钩、竖钩、撇、点', words: ['你们', '你好', '你的'] },
          { char: '有', pinyin: 'yǒu', radical: '月', strokes: 6, structure: '半包围', order: '横、撇、竖、横折钩、横、横', words: ['没有', '有用', '所有'] }
        ]
      },
      {
        id: 'u8-g8',
        title: '语文园地八',
        chars: [
          { char: '牛', pinyin: 'niú', radical: '牛', strokes: 4, structure: '独体', order: '撇、横、横、竖', words: ['小牛', '水牛', '牛羊'] },
          { char: '羊', pinyin: 'yáng', radical: '羊', strokes: 6, structure: '独体', order: '点、撇、横、横、横、竖', words: ['小羊', '山羊', '牛羊'] },
          { char: '爪', pinyin: 'zhuǎ', radical: '爪', strokes: 4, structure: '独体', order: '撇、撇、竖、捺', words: ['爪子', '鸡爪', '猫爪'] },
          { char: '白', pinyin: 'bái', radical: '白', strokes: 5, structure: '独体', order: '撇、竖、横折、横、横', words: ['白云', '白色', '白天'] }
        ]
      }
    ]
  }
];
