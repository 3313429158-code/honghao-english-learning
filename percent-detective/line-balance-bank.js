const groups = [
  ["compare", "比多比少"],
  ["part", "部分占整体"],
  ["price", "折扣与改价"],
  ["rate", "常见百分率"],
  ["remain", "剩余与补足"]
];

const lessonExamples = [
  {
    caption: "1 / 5  比谁少",
    sentence: ["甲组比", "乙组", "少 20%。"],
    reasoning: "少掉的量拿去和乙组的量比。乙组的量是单位「1」，在这道题里当作 100%。"
  },
  {
    caption: "2 / 5  换个问法",
    sentence: ["乙组比", "甲组", "多百分之几？"],
    reasoning: "现在是乙组跟甲组比，单位「1」就换成了甲组。比如甲 20 本、乙 25 本，相差都是 5 本，5 ÷ 25 = 20%，5 ÷ 20 = 25%。"
  },
  {
    caption: "3 / 5  部分占整体",
    sentence: ["借走的书占", "书架上原有图书", "的 60%。"],
    reasoning: "借走的书是从原有图书里分出来的。把原有图书看成 100%，借走的部分才是它的 60%。"
  },
  {
    caption: "4 / 5  折扣与改价",
    sentence: ["商品打八折，现价是", "原价", "的 80%。"],
    reasoning: "八折就是用打折前的价格乘 80%。这一问把原价看成 100%，即使原价还没给出来，也照样能先找准它。"
  },
  {
    caption: "5 / 5  常见百分率",
    sentence: ["合格率 = 合格数量 ÷ ", "抽检总数量", " × 100%。"],
    reasoning: "合格品都在抽检的那一批里，分母用抽检总数。求出勤率也一样，要把实际到场的人数和应到人数比。"
  }
];

const puzzles = [
  {
    id: "books", group: "compare", name: "借阅小组", labels: ["甲组", "乙组"], amounts: ["甲组本数", "乙组本数"],
    base: 1, blocks: 5, change: -1, each: 10, unit: "本", compareByDifference: true,
    relationship: "甲组借的书比乙组少 20%。",
    questions: ["甲组借了 40 本，乙组借了多少本？", "乙组借了 50 本，甲组借了多少本？"],
    differenceQuestion: "甲组比乙组少借了 10 本。乙组借了多少本？",
    referenceClue: "读「甲组比乙组少」。把甲组的本数和谁的本数比？"
  },
  {
    id: "cranes", group: "compare", name: "纸鹤展台", labels: ["一班", "二班"], amounts: ["一班的纸鹤数", "二班的纸鹤数"],
    base: 0, blocks: 4, change: 1, each: 6, unit: "只", compareByDifference: true,
    relationship: "二班折的纸鹤比一班多 25%。",
    questions: ["二班折了 30 只，一班折了多少只？", "一班折了 24 只，二班折了多少只？"],
    differenceQuestion: "二班比一班多折了 6 只。一班折了多少只？",
    referenceClue: "读「二班比一班多」。把二班的只数和哪个班的只数比？"
  },
  {
    id: "museum", group: "part", name: "博物馆讲解", labels: ["听讲解人数", "入馆总人数"], amounts: ["听讲解人数", "入馆总人数"],
    base: 1, blocks: 5, change: -2, each: 7, unit: "人",
    relationship: "听讲解的同学占入馆同学的 60%。",
    questions: ["有 21 人听讲解，一共有多少人入馆？", "一共有 35 人入馆，多少人听讲解？"],
    referenceClue: "有人听讲解，也有人没听。题里的 60% 是按哪一整群人算的？"
  },
  {
    id: "sale", group: "price", name: "文具打折", labels: ["原价", "现价"], amounts: ["原价", "现价"],
    base: 0, blocks: 4, change: -1, each: 8, unit: "元",
    relationship: "文具店的彩笔打七五折。",
    questions: ["彩笔现在卖 24 元，原价是多少元？", "彩笔原价 32 元，打折后卖多少元？"],
    referenceClue: "七五折相当于 75%。要拿哪个价钱的 75%？"
  },
  {
    id: "weekly", group: "compare", name: "图书角周报", labels: ["本周", "上周"], amounts: ["本周借书量", "上周借书量"],
    base: 1, blocks: 4, change: 1, each: 18, unit: "本", compareByDifference: true,
    relationship: "班级图书角本周的借书量比上周增加了 25%。",
    questions: ["这周一共借出 90 本，上周借出多少本？", "上周借出 72 本，本周借出多少本？"],
    differenceQuestion: "本周比上周多借出 18 本，上周一共借出多少本？",
    referenceClue: "把「比上周增加」换个说法。增加的量要和哪一周的借书量比？"
  },
  {
    id: "reading", group: "compare", name: "志愿服务时长", labels: ["原计划", "实际"], amounts: ["计划服务时间", "实际服务时间"],
    base: 0, blocks: 5, change: -2, each: 14, unit: "分钟", compareByDifference: true,
    relationship: "下雨后，实际服务时间比原计划缩短了 40%。",
    questions: ["志愿者一共服务了 42 分钟，原来计划服务多久？", "原计划服务 70 分钟，实际服务了多久？"],
    differenceQuestion: "实际少服务了 28 分钟，原计划服务多久？",
    referenceClue: "缩短的时间是跟哪一个安排比出来的？找出百分数参照的时间。"
  },
  {
    id: "lunch", group: "part", name: "食堂套餐", labels: ["素食套餐", "全部套餐"], amounts: ["素食套餐份数", "套餐总份数"],
    base: 1, blocks: 10, change: -7, each: 4, unit: "份",
    relationship: "午餐有素食和荤食两种套餐，素食占全部套餐的 30%。",
    questions: ["食堂准备了 12 份素食套餐，一共准备了多少份套餐？", "食堂一共准备 40 份套餐，素食套餐有多少份？"],
    referenceClue: "「占……的 30%」里，30% 是从哪一个总数里取的一部分？"
  },
  {
    id: "club", group: "part", name: "社团报名", labels: ["六年级", "报名总人数"], amounts: ["六年级报名人数", "报名总人数"],
    base: 1, blocks: 4, change: -1, each: 9, unit: "人",
    relationship: "书法社本次报名的同学中，75% 是六年级学生。",
    questions: ["有 27 名六年级学生报名，本次一共有多少人报名？", "书法社收到 36 份报名，每人只报一次。有多少人来自六年级？"],
    referenceClue: "「同学中，75% 是……」指的是哪一整群同学中的 75%？"
  },
  {
    id: "orchard", group: "part", name: "果园装箱", labels: ["全部果筐", "苹果筐"], amounts: ["果筐总数", "苹果筐数"],
    base: 0, blocks: 2, change: -1, each: 22, unit: "筐",
    relationship: "果园要运走一批水果，其中苹果筐数是全部果筐数的 50%。",
    questions: ["装了 22 筐苹果，这批水果一共多少筐？", "这批水果一共有 44 筐，苹果有多少筐？"],
    referenceClue: "「谁是谁的 50%」里，要用谁的总数来取一半？"
  },
  {
    id: "raincoat", group: "price", name: "雨衣优惠", labels: ["原价", "付款价"], amounts: ["雨衣原价", "付款价格"],
    base: 0, blocks: 5, change: -1, each: 34, unit: "元",
    relationship: "下雨天，商店把这款雨衣按原价的 80% 出售。",
    questions: ["结账付了 136 元，原来标价多少元？", "原来标价 170 元，结账付多少元？"],
    referenceClue: "「按原价的 80%」是从哪个价钱算出付款金额？"
  },
  {
    id: "admission", group: "price", name: "周末门票", labels: ["周末票价", "平日票价"], amounts: ["周末票价", "平日票价"],
    base: 1, blocks: 10, change: 1, each: 18, unit: "元", compareByDifference: true,
    relationship: "演出场馆的周末票价比平日上浮 10%。",
    questions: ["周末一张票 198 元，平日一张票多少元？", "平日一张票 180 元，周末一张票多少元？"],
    referenceClue: "「比平日上浮」的 10% 要按哪个时候的票价算？"
  },
  {
    id: "online", group: "price", name: "第二次改价", labels: ["今日价格", "昨天价格"], amounts: ["今天的价钱", "昨天调整后的价钱"],
    base: 1, blocks: 10, change: -1, each: 12, unit: "元", distractor: "最初标价",
    relationship: "这只书包昨天已经改过一次价。今天再按昨天调整后的价钱打九折。",
    questions: ["今天卖 108 元，昨天改完是多少钱？", "昨天改完卖 120 元，今天多少钱？"],
    referenceClue: "只看今天这一次打折。给哪个时候的价钱乘 90%，才得到今天的价钱？"
  },
  {
    id: "attendance", group: "rate", name: "出勤登记", labels: ["应到", "实到"], amounts: ["应到场人数", "实际到场人数"],
    base: 0, blocks: 10, change: -1, each: 4, unit: "人",
    relationship: "学校合唱队周五排练，出勤率是 90%。",
    questions: ["实际到了 36 人，按名单应该到多少人？", "名单上应该到 40 人，实际到了多少人？"],
    referenceClue: "出勤率要比较到场的人数和名单上哪一个人数？"
  },
  {
    id: "passes", group: "rate", name: "灯泡抽检", labels: ["合格", "抽检"], amounts: ["合格灯泡数量", "抽检灯泡总数"],
    base: 1, blocks: 5, change: -1, each: 10, unit: "只",
    relationship: "质检员从这一批灯泡里抽取一些检查，抽检合格率是 80%。",
    questions: ["检查结果有 40 只合格，一共抽检了多少只？", "一共抽检了 50 只，有多少只合格？"],
    referenceClue: "合格的灯泡是从哪些灯泡里找出来的？只看这一批实际抽检的范围。"
  },
  {
    id: "seed", group: "rate", name: "种子发芽", labels: ["发芽种子", "试种种子"], amounts: ["发芽种子数", "试种种子总数"],
    base: 1, blocks: 4, change: -1, each: 15, unit: "粒",
    relationship: "科学小组把种子放到湿棉花上做实验，这批种子的发芽率为 75%。",
    questions: ["有 45 粒种子发芽，小组试种了多少粒？", "小组试种了 60 粒，有多少粒发芽？"],
    referenceClue: "发芽和没发芽的种子都来自哪里？发芽率以哪一整批种子为标准？"
  },
  {
    id: "shots", group: "rate", name: "罚球记录", labels: ["投篮总数", "投中数"], amounts: ["投篮总次数", "投中的次数"],
    base: 0, blocks: 5, change: -2, each: 5, unit: "次",
    relationship: "小杰记录了今天的定点投篮，命中率是 60%。",
    questions: ["他投中了 15 次，今天总共投篮多少次？", "他今天总共投了 25 次，投中了多少次？"],
    referenceClue: "命中率里的 60%，是哪些投篮中的一部分？"
  },
  {
    id: "readplan", group: "remain", name: "还剩几页", labels: ["全书", "还没读"], amounts: ["这本书的总页数", "还没读的页数"],
    base: 0, blocks: 5, change: -3, each: 14, unit: "页",
    relationship: "小语周末读完了这本故事书的 60%。",
    questions: ["还剩 28 页没读，这本书一共有多少页？", "这本书一共 70 页，她还剩多少页没读？"],
    remain: true, distractor: "已经读的页数",
    referenceClue: "已读的 60% 是占哪一个总数的？已读和未读加在一起，凑成谁的 100%？"
  },
  {
    id: "water", group: "remain", name: "水桶刻度", labels: ["剩下水量", "原有水量"], amounts: ["用水后的水量", "用水前的水量"],
    base: 1, blocks: 4, change: -1, each: 12, unit: "升",
    relationship: "班级浇花用掉了桶里原有水量的 25%。",
    questions: ["桶里还剩 36 升，浇花前有多少升？", "桶里原有 48 升，浇花后还剩多少升？"],
    remain: true, distractor: "浇花用掉的水量",
    referenceClue: "用掉的水和剩下的水原本在哪里？25% 要和用水前还是用水后的量比？"
  },
  {
    id: "quota", group: "remain", name: "报名名额", labels: ["总名额", "余下名额"], amounts: ["活动总名额", "余下的名额"],
    base: 0, blocks: 5, change: -4, each: 9, unit: "个",
    relationship: "手工体验活动有 80% 的名额已经被预约。",
    questions: ["还有 9 个名额，这场活动原来有多少个名额？", "活动原有 45 个名额，现在还可以报几个？"],
    remain: true, distractor: "已经报掉的名额",
    referenceClue: "已经报名和还可报名的名额加在一起，凑成哪个数的 100%？"
  },
  {
    id: "paper", group: "remain", name: "手工室彩纸", labels: ["原有彩纸", "剩下彩纸"], amounts: ["原来准备的张数", "还剩下的张数"],
    base: 0, blocks: 5, change: -2, each: 10, unit: "张",
    relationship: "社团活动用掉了手工室这叠彩纸的 40%。",
    questions: ["还剩 30 张，活动前有多少张？", "活动前有 50 张，现在还剩多少张？"],
    remain: true, distractor: "活动中用掉的张数",
    referenceClue: "「这叠彩纸的 40%」说的是哪一叠？想想活动前后，哪一个量能分成用过和剩下两部分。"
  }
];
