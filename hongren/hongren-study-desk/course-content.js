'use strict';

const courses = {
  chinese: ['语文', '文'],
  math: ['数学', 'π'],
  english: ['英语', 'Aa']
};

const courseSummaries = {
  chinese: '字词积累 · 阅读理解 · 习作',
  math: '北师大版六年级上册',
  english: '沪教牛津六年级上册'
};

const classroom = 'https://yuan17377374946-cpu.github.io/honghao-english-learning/';
const lessons = {
  mathThinkingLab: {subject: 'math', title: '数学思维训练室 · 基础 / 进阶 / 挑战', detail: '六上 1,110 道分层练习 · 百分数 210 题 · 互动数学实验', url: 'math-thinking-lab/'},
  quantityRelations: {subject: 'math', title: '数量关系闯关 · 读题选算式', detail: '北师大版六上全册，含购物与储蓄专项', url: 'quantity-relations/'},
  mentalMath: {subject: 'math', title: '每日口算', detail: '小数四则、互化、百分数和约分，另有 5 道单位换算', url: 'mental-math/'},
  stationeryShop: {subject: 'math', title: '宏仁的文具店', detail: '开店练百分数、折扣、利润和利息，答对得积分', url: '../math/stationery-shop/'},
  percentClassroom: {subject: 'math', title: '百分数 · 课堂选择题', detail: '荣德基《好卷》A、B 卷，逐题作答和讲解', url: 'percent-papers/classroom.html?v=math-fixes1'},
  percentPapers: {subject: 'math', title: '百分数单元测验 · A、B 卷', detail: '荣德基《好卷》第七单元原题，在线作答、交卷核对', url: 'percent-papers/?v=math-fixes1'},
  conversion: {subject: 'math', title: '百格转换站', detail: '百分数、分数和小数互化', url: classroom + 'percent-detective/percent-fraction.html'},
  balance: {subject: 'math', title: '线段天平', detail: '找单位「1」，借助线段图列式', url: classroom + 'percent-detective/line-balance.html'},
  detective: {subject: 'math', title: '百分数侦探社', detail: '判断单位「1」，练百分数应用题', url: 'lessons/percent-detective.html'},
  equations: {subject: 'math', title: '数量关系与方程', detail: '设未知数、列方程、回代检验', url: classroom + 'hongren-quantity-equations/'},
  location: {subject: 'math', title: '位置探险队', detail: '确定观测点、方向角和距离', url: classroom + 'hongren-position-20261124/'},
  circle: {subject: 'math', title: '圆的周长与面积', detail: '描外轮廓，分解组合图形', url: classroom + 'circle-boundary-classroom/'},
  semester: {subject: 'math', title: '六上全册应用题', detail: '按单元和考点选题练习', url: classroom + 'percent-detective/semester-problems.html'},
  unitFiveSixFinal: {subject:'english', title:'Unit 5 和 6 · 发明与城市奇遇记', detail:'薄弱点诊断 · 课文拆句 · 课堂必练 50 题 · 好卷专项 42 题 · 灵兽园积分', url:'unit56-final-review/?v=u56-20261230c'},
  unitTwoFinal: {subject:'english', title:'Unit 2 期末复习 · 艺术奇遇记', detail:'45 分钟五站 · 124 道正式题和 124 道变式 · 完整知识库 · 积分同步灵兽园', url:'unit2-final-review/?v=20261225-recall-v2'},
  wordChampion: {subject:'english', title:'Unit 4–6 单词夺冠赛 · 冒险岛', detail:'三座词汇岛 · 七关闯关、双向翻译、消消乐、连连看、听音寻宝 · 积分同步灵兽园', url:'word-champion/?v=arcade-20261225-v3'},
  unitOneFinal: {subject:'english', title:'Unit 1 期末复习 · 新生活探险', detail:'五站闯关 · 词汇、词组、过去时、课文与好卷 · 答题积分同步灵兽园', url:'unit1-final-review/?v=20261224'},
  unitSixWriting: {subject:'english', title:'Unit 6 城市作文闯关 · 广州与南京', detail:'好卷 A、B 卷原题 · 94 道词句与改错 · 哈尔滨任务型阅读 · 两篇独立作文', url:'unit6-writing/'},
  unitSixMetro: {subject:'english', title:'Unit 6 城市地铁大调度', detail:'单词与词组消消乐 · 配错就按页码和行号翻书做笔记', url:'unit6-metro/'},
  unitSixCity: {subject:'english', title:'Unit 6 城市探险队', detail:'45 分钟六关 · 答对一题得 2 灵兽园积分', url:'unit6-city/'},
  haojuanWritten: {subject:'english', title:'好卷笔试专项', detail:'按题型刷原题，今晚练补全对话。', url:'written-bank/?v=1#dialogue'},
  dialogueDesk: {subject:'english', title:'扎气球游园会 · 补全对话', detail:'点气球补全对话。U1–U5 共 90 空，另有《好卷》验收。', url:'dialogue-desk/?v=balloons3#spiral'},
  englishDaily: {subject:'english', title:'英语过五关', detail:'U1–U5 每天五题 · 答对一题得 2 积分', url:'english-daily/'},
  unitFivePaper: {subject:'english', title:'Unit 5 好卷 · 课堂作答', detail:'A 卷与 B 卷 · 按大题提交，自动归纳错题', url:'unit5-paper/'},
  wordPost: {subject:'english', title:'单词邮局 · 六个单元', detail:'配对、语境选词、听音拼写，第五单元还有听音投递', url:'word-post/'},
  words: {subject: 'english', title: 'Unit 4 生词复习', detail: '整理生词、听写和词卡复习', url: 'lessons/unit4-words.html'},
  forces: {subject: 'english', title: 'Unit 4 力与运动', detail: 'B 卷原题、提示和逐步讲解', url: classroom + 'unit4-forces-classroom/'},
  inventions: {subject: 'english', title: 'Unit 5 发明小实验室', detail: '跟着单元课件复习词汇和表达', url: classroom + 'unit5-inventions-classroom/'},
  writing: {subject: 'english', title: 'Unit 5 看图写作', detail: '看前后对比图，用短语和句型写一段话', url: classroom + 'unit5-inventions-classroom/writing/'},
  review: {subject: 'english', title: 'Unit 1–3 复习', detail: '单词配对、短语辨析和语法回练', url: classroom + 'hongren-u1-u3-review/'}
};

const recentLessons = [lessons.unitFiveSixFinal, lessons.unitTwoFinal, lessons.wordChampion, lessons.unitOneFinal, lessons.unitSixWriting, lessons.mathThinkingLab, lessons.unitSixMetro, lessons.unitSixCity, lessons.haojuanWritten, lessons.dialogueDesk, lessons.englishDaily, lessons.stationeryShop, lessons.unitFivePaper, lessons.wordPost, lessons.conversion, lessons.balance];

const reviewTopics = {
  chinese: [
    ['联系语境辨词', '先读完整句子，再判断词义和读音', '给多音字选读音时，把词放回句子里读。遇到近义词，留意它们常和哪些词搭配。'],
    ['概括主要内容', '谁在什么情况下做了什么，结果怎样', '先圈人物和主要事件，再把起因、经过、结果连成一两句。把与主要事件关系较小的细节留在原文里。'],
    ['结合原文找依据', '用自己的话回答，再引用关键细节', '问人物有什么特点时，从他的动作、语言或选择找证据。写完后从原文里指出支持你判断的句子。'],
    ['习作写具体', '围绕一件事写清楚，再补动作和感受', '挑一个最能表现主题的场景。用准确的动词写关键动作，再添一两处所见、所闻或心里的想法。']
  ],
  math: [
    ['百分数化分数', '先写成分母为 100 的分数，再约成最简分数', '150% 可以写成 150/100。分子、分母同时除以 50，得到 3/2。交卷前检查还能不能约。'],
    ['找单位「1」', '单位「1」的量 × 对应百分数 = 对应数量', '先说出“谁是谁的百分之几”。等式里乘百分数的那一份，就是单位「1」。'],
    ['设未知数列方程', '单位「1」的量未知时，先设为 x', '例如，已读 48 页，占全书的 60%。设全书有 x 页，列 60% × x = 48，解出后代回去验算。'],
    ['约分与简便计算', '先观察公因数和能凑整的数', '150 和 100 可以直接同时除以 50。算 25 × 17 × 4 时，可以先算 25 × 4，再乘 17。'],
    ['确定位置', '先找观测点，再定方向和距离', '说“图书馆在学校的北偏东 30°方向”时，以学校为顶点，先画正北，再向东转 30°。'],
    ['圆的面积和周长', '周长沿边界找弧与线段，面积按图形分块', '先看清给的是半径还是直径。求组合图形的周长时，只把外边界上的弧和线段加起来。']
  ],
  english: [
    ['力与运动的表达', 'A force can make an object move.', 'can 后用动词原形。make 表示“使”时，常用 make + 人或物 + 动词原形，如 make the toy car move。'],
    ['比较两样事物', 'A + be + 比较级 + than + B', '把比较对象放在 than 后面。例如 The blue car is faster than the red car.'],
    ['Unit 5 前后对比', 'Before, people ... . Now, they ... .', 'Before 可以提示以前发生的事，选用过去式。Now 可以提示现在的状况，按主语选择一般现在时的动词形式。'],
    ['看图写作', '先说图中的变化，再写它带来的便利', '先观察两幅图分别在做什么，再写两句对比句。最后加一句说明发明让哪件事变得更容易。']
  ]
};

const stepsBySubject = {
  chinese: [
    ['字词', '“放学后，图书角重新开放了。小宇把一本很重的书放回书架。”两个“重”分别怎么读？', [
      ['看词义', '“重新”是在说再做一次，“很重”是在说书的重量。'],
      ['选读音', '“重新”的“重”读 chóng，“很重”的“重”读 zhòng。'],
      ['回到句子', '把两处放回原句读一遍，再各组一个词，如“重复”和“沉重”。']
    ]],
    ['阅读', '雨越下越大，小雨看见同桌站在屋檐下等雨停，便把自己的伞往同桌那边挪了挪，说：“我们一起走吧！”小雨是什么样的人？', [
      ['找动作和语言', '圈出“把自己的伞往同桌那边挪了挪”和“我们一起走吧”。'],
      ['概括人物特点', '她留意到同桌遇到困难，还主动邀请同桌一起走。'],
      ['用原文细节说明', '小雨很关心同学。下大雨时她发现同桌在等雨停，就主动把伞挪过去，与同桌共撑一把伞。']
    ]],
    ['习作', '把“我很紧张”写成一个读者能想象出来的上台情景。', [
      ['找场景里的动作', '上台前可以写捏住稿纸、抬头看听众或深吸一口气。选最能表现紧张的动作。'],
      ['补一个细节', '例如手心出汗把稿纸浸湿了，或走到台前时差点忘了开头。'],
      ['连成两句话', '参考：轮到我上台时，我攥紧了稿纸，纸角已经被手心的汗浸软了。我看了一眼讲台下的同学，深吸一口气，才念出第一句。']
    ]]
  ],
  math: [
    ['化成最简分数', '把 150% 化成最简分数。', [
      ['把百分号展开', '150% = 150/100。'],
      ['观察最大公因数', '150 和 100 都是 50 的倍数。'],
      ['一步约分', '分子与分母同时除以 50，得到 3/2。']
    ]],
    ['单位「1」与方程', '图书角今天借出 36 本书，占原有书的 60%。图书角原有多少本书？', [
      ['确定单位「1」', '36 本是借出的数量，60% 对应借出的部分。原有书的总数是单位「1」。'],
      ['设 x 并列方程', '设图书角原有 x 本书。原有本数 × 60% = 借出本数，所以 60% × x = 36。'],
      ['求解并检验', 'x = 36 ÷ 0.6 = 60。检查 60 × 0.6 = 36，图书角原有 60 本书。']
    ]],
    ['简便计算', '用简便方法计算 25 × 17 × 4。', [
      ['先找能凑整的数', '25 和 4 相乘正好是 100。'],
      ['交换再结合', '25 × 17 × 4 = (25 × 4) × 17。'],
      ['算出结果', '100 × 17 = 1700。']
    ]]
  ],
  english: [
    ['Unit 4 句型', 'A push can make the toy car ___ (move).', [
      ['找结构', '空格在 make the toy car 后面，题目在说“让小车做什么”。'],
      ['用动词原形', 'make + 人或物 + 动词原形，因此用 move。'],
      ['读完整句', 'A push can make the toy car move. 推一下可以使玩具车移动。']
    ]],
    ['Unit 5 看图写话', '图一画着人们走路去远处，图二画着人们乘火车去远处。用 Before 和 Now 写两句话。', [
      ['写以前', 'Before, people walked a long way.'],
      ['写现在', 'Now, people can travel by train.'],
      ['补变化的好处', 'Trains help people travel faster.']
    ]]
  ]
};

const sampleQuestions = [
  {
    id: 'trial-percent-fraction', subject: 'math', topic: '百分数化分数', reason: '漏写步骤',
    question: '把 150% 化成最简分数。', answer: '3/2',
    explanation: '150% = 150/100。分子、分母同时除以 50，得到 3/2。',
    variant: ['把 175% 化成最简分数。', '7/4', '175/100 的分子、分母同时除以 25，得到 7/4。']
  },
  {
    id: 'trial-percent-base', subject: 'math', topic: '找单位「1」', reason: '数量关系没找准',
    question: '班里有 48 人，75% 的同学报名了运动会。把谁看作单位「1」？报名的有多少人？',
    answer: '全班人数是单位「1」，有 36 人报名。',
    explanation: '报名人数占全班人数的 75%。单位「1」已知，用 48 × 75% = 36（人）。',
    variant: ['有 42 人报名，占全班人数的 70%。全班有多少人？', '60 人', '设全班有 x 人。全班人数 × 70% = 报名人数，70% × x = 42，得 x = 60。']
  },
  {
    id: 'trial-chinese-reading', subject: 'chinese', topic: '结合原文找依据', reason: '答案缺少原文依据',
    question: '图书角的书被碰落了一地。放学铃响后，晓宇蹲下来把书一本本摆好，还把折了角的书页轻轻抚平。你觉得晓宇是个怎样的孩子？从文中找依据。',
    answer: '晓宇爱护书籍。他把掉落的书摆好，还把折了角的书页轻轻抚平。',
    explanation: '先用词语概括人物特点，再举出能支持这个判断的具体动作。',
    variant: ['看到走廊有积水，小宁跑去拿拖把，还提醒经过的同学小心。写出她的一个特点和依据。', '小宁关心同学。她提醒经过的同学小心，还主动去拿拖把。', '从“小心”和“拿拖把”这两处找证据，把人物特点和动作连起来写。']
  },
  {
    id: 'trial-english-force', subject: 'english', topic: '力与运动的表达', reason: '词形判断错误',
    question: 'The wind can make the kite ___ (fly).', answer: 'fly',
    explanation: '用 make + 人或物 + 动词原形，所以填 fly。',
    variant: ['A push can make the door ___ (open).', 'open', 'make the door open 表示“让门打开”，open 用原形。']
  }
];
