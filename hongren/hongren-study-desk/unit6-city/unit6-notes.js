'use strict';

const unit6Vocabulary = [
  { title: '城市里的五种地点', page: 'p.62 · Get ready', entries: [
    ['shopping centre', '购物中心', 'shopping 表示购物，centre 表示中心。想说“去购物中心”，可以用 go to the shopping centre。', 'We can shop at the shopping centre.', '我们可以在购物中心买东西。', '课本用英式拼写 centre，美式常写 center。', 'Which word means “中心”？', 'centre。'],
    ['art gallery', '美术馆、画廊', 'art 表示艺术，gallery 表示画廊或展厅。把两个词合起来记，a gallery 可以是画廊，an art gallery 说明是美术馆。', 'You can see paintings in an art gallery.', '你可以在美术馆里看画。', 'art 以元音音素开头，所以用 an art gallery。', '该说 a art gallery 还是 an art gallery？', 'an art gallery。'],
    ['amusement park', '游乐园', 'amusement 表示娱乐，park 表示公园。游乐园里常有游乐设施，可以用 go to an amusement park 表达“去游乐园”。', 'We can ride a roller coaster at an amusement park.', '我们可以在游乐园坐过山车。', 'an amusement park 表示游乐园，a playground 多指供孩子玩耍的场地。', '如果想坐过山车，应该选 amusement park 还是 art gallery？', 'amusement park。'],
    ['historic building', '历史建筑', 'historic 表示有历史意义的，building 表示建筑物。history 是“历史”这个名词。', 'This is a historic building.', '这是一座历史建筑。', '课本用 a historic building。说一座历史建筑时，使用形容词 historic 修饰 building。', '把 historic 去掉，building 还剩什么意思？', '建筑物。'],
    ['modern building', '现代建筑', 'modern 表示现代的。把现代的、历史悠久的作为线索，区分 modern 与 historic。', 'That is a modern building.', '那是一座现代建筑。', '一座用 a modern building，多座用 modern buildings。', '把“一座现代建筑”换成“两座现代建筑”怎么说？', 'two modern buildings。']
  ] },
  { title: '阅读和语法里的七个词', page: 'p.64–67 · 词表 p.79', entries: [
    ['snapshot', '快照；简要介绍', 'snap 可以指随手拍照，shot 可以指一张照片。在课文标题里，snapshot 指对北京的简要介绍。', 'This article gives us a snapshot of Beijing.', '这篇文章让我们快速了解北京。', 'a snapshot of … 可以指“……的一张快照”或“对……的简要了解”，结合语境决定。', '书名里的 snapshot 是说“照片”，还是“简要介绍”？', '简要介绍。'],
    ['nobody', '没有人', 'nobody 和 no one 意思相同，都在说人。作主语时，be 动词用单数形式。', 'Nobody is in the museum.', '博物馆里没有人。', 'nobody 连写，no one 分开写。这两个词本身就带否定意思。', '空格用 is 还是 are？Nobody ___ here.', 'is。'],
    ['bored', '感到无聊的', 'bored 描述某人的感受。be bored 是“感到无聊”，get bored 是“变得无聊、开始觉得无聊”。', 'I get bored on long bus rides.', '坐很久的公交车时，我会觉得无聊。', 'I am bored 说自己的感受。A boring film 指一部让人觉得无聊的电影。', 'The film is boring. I feel ___.', 'bored。'],
    ['emperor', '皇帝', '一个皇帝用 an emperor，多个皇帝用 emperors。课文使用 Many emperors once lived there.，there 指故宫。', 'An emperor once lived in this palace.', '曾经有一位皇帝住在这座宫殿里。', 'many 后面接复数 emperors。', '把“一个皇帝”换成“很多皇帝”怎么说？', 'many emperors。'],
    ['once', '曾经；一次', 'Many emperors once lived there. 里的 once 表示“曾经”。once a week 里的 once 表示“一次”。', 'People once lived in this old building.', '以前有人住在这座老建筑里。', '本课根据 once 和 lived 读出“过去曾经住过”的意思。', '我每周去一次游泳。这里的 once 是什么意思？', '一次。'],
    ['opera', '歌剧', 'opera 是歌剧。看一场歌剧可以说 watch an opera，欣赏多场可用 watch operas。', 'We can watch an opera at the theatre.', '我们可以在剧院看一场歌剧。', 'opera 以元音音素开头，用 an opera。', '在 opera 前加 a 或 an，该选哪个？', 'an。'],
    ['sell', '出售、卖', 'sell 表示卖，buy 表示买。课本 p.67 的歌谣用了 selling，意思是“正在卖东西的”。', 'People sell snacks at the market.', '人们在集市卖零食。', 'sell snacks 是卖零食，sell 的过去式是 sold。', '商店卖书，应该用 sell books 还是 buy books？', 'sell books。']
  ] },
  { title: '词表里的四个固定词组', page: 'p.64–65 · 词表 p.79', entries: [
    ['a mix of …', '……的混合', 'mix 在这个词组里是名词。a mix of A and B 表示 A 和 B 混在一起。课文用 old and new 说北京既有古老的一面，也有现代的一面。', 'My city is a mix of old and new.', '我的城市新旧交融。', 'a mix of 后面接被混在一起的内容。', '用哪两个词来说明北京“新旧交融”？', 'old and new。'],
    ['thousands of …', '数千、成千上万的……', 'thousands of 用来表示大约有几千个或很多，后面接复数名词。thousands of years ago 表示“几千年前”。', 'People built the tower thousands of years ago.', '人们在几千年前建造了这座塔。', '概数写 thousands of years，具体数量写 three thousand years。具体数量里的 thousand 用单数。', '“三千年”和“几千年”分别怎么说？', 'three thousand years；thousands of years。'],
    ['take a trip', '去旅行', 'take a trip to + 地点，说去哪里旅行。课文 Take a trip to see the Great Wall. 里的 to see 说明旅行的目的。', 'We can take a trip to Beijing.', '我们可以去北京旅行。', 'a trip 表示一次旅行。可以把 take a trip 整块记下来。', 'take a trip to Beijing 里的 Beijing 说明什么？', '目的地。'],
    ['a drop of …', '一滴……', 'drop 在这里是名词“一滴”。先说 drop，再拼出 a drop of water，最后加到 looks like 后面。', 'The building looks like a drop of water.', '那座建筑看起来像一滴水。', '一滴水是 a drop of water，两滴水是 two drops of water。', '“一滴水”变成“两滴水”，哪个词要变复数？', 'drop 变成 drops。']
  ] },
  { title: '说城市时用得上的六个搭配', page: 'p.64–65 · 课文重点表达', entries: [
    ['have a history of …', '有……的历史', 'have a history of + 一段时间。课文还用 with a history of … 作为补充，说明城市有多久的历史。', 'The town has a history of 500 years.', '这个小镇有五百年的历史。', '句子主语是 the town 或 the city 时用 has。', 'The city ___ a history of 500 years. 用 have 还是 has？', 'has。'],
    ['learn about …', '了解……', 'learn about 后面接想了解的人、事情或主题。课文 learn about China’s history 是“了解中国的历史”。', 'We can learn about art at the museum.', '我们可以在博物馆了解艺术。', '加一个地点时，如 at the museum，放在句末可以说明在哪里了解。', '把“了解历史”换成“了解这座城市”怎么说？', 'learn about the city。'],
    ['look like …', '看起来像……', 'look like 要接上“像什么”。课文的两个例子是像一滴水和像一个大鸟巢。', 'The stadium looks like a bird’s nest.', '体育场看起来像一个鸟巢。', '主语是单数 the stadium 时用 looks like。读到 like 时继续往后找它像什么。', 'It ___ like a bird’s nest. 用 look 还是 looks？', 'looks。'],
    ['get bored', '感到无聊；变得无聊', 'get 后接 bored，表示开始觉得无聊。放在 can 后面时用 get。', 'You can get bored if you wait a long time.', '等很久的话，你可能会觉得无聊。', 'Nobody can get bored 里，can 后的 get 用原形。', 'Nobody can ___ bored here. 填 get 还是 gets？', 'get。'],
    ['watch plays and operas', '看戏剧和歌剧', 'watch 是看，play 在这里是名词“戏剧”，opera 是“歌剧”。先认两个名词，再加上 watch 读成一块。', 'We can watch plays and operas there.', '我们可以在那里看戏剧和歌剧。', 'plays 和 operas 在这里用复数，表示这两类演出。', '把 plays 单独拿出来，它在这里是什么意思？', '戏剧。'],
    ['try Beijing roast duck', '尝尝北京烤鸭', 'try 在美食语境里是“尝一尝”。Beijing 是地名，roast duck 是烤鸭。', 'You can try Beijing roast duck at a restaurant.', '你可以在餐馆尝尝北京烤鸭。', '谈美食时可以复用 try + 食物。课文 without trying 用了 trying。', '把北京烤鸭换成“当地小吃”，怎么说？', 'try local snacks。']
  ] }
];

const beijingReading = {
  title: 'Beijing: a big-city snapshot',
  pages: [
    { page: 64, sections: [
      { groups: [
        [['open1', 'A city has amazing things to see and interesting places to explore.'], ['open2', "Let's take a look at Beijing, the capital of our country."]],
        [['topic', 'Beijing is a mix of old and new.'], ['open3', 'Nobody can be bored in Beijing!']]
      ] },
      { title: 'A historic city', groups: [
        [['history1', 'Beijing is a very old city with a history of more than 3,000 years.'], ['history2', 'It has been the capital of China for hundreds of years.']],
        [['history3', "You can enjoy seeing Beijing's historic buildings."], ['palace', "You can learn about China's history at the Palace Museum."], ['emperors', 'Many emperors once lived there.'], ['wall', 'Outside the city, you can see the Great Wall.'], ['walltime', 'People built it thousands of years ago.']]
      ] }
    ] },
    { page: 65, sections: [
      { title: 'Modern Beijing', groups: [
        [['modern', 'Today, Beijing is one of the most modern cities in the world.'], ['modern2', 'You can find some amazing buildings here.'], ['theatre', 'The National Centre for the Performing Arts looks like a drop of water.'], ['shows', 'There, you can watch plays and operas.'], ['stadium', 'Then there is the National Stadium, the star of the 2008 Olympic Games.'], ['nest', "It looks like a big bird's nest!"]],
        [['meal', 'After walking around the city, you can enjoy a meal at a restaurant.'], ['duck', 'No one should visit Beijing without trying Beijing roast duck.']]
      ] },
      { title: 'Top 3 things to do in Beijing', groups: [
        [['trip', 'Take a trip to see the Great Wall.']],
        [['olympic', 'Visit the Olympic Park.']],
        [['food', 'Try Beijing roast duck.']]
      ] }
    ] }
  ]
};

const unit6GrammarLesson = [
  {
    title: '开口说', minutes: 5,
    cards: [
      { icon: '📦', title: '盒子是空的', line: '用英语说：盒子里什么都没有。', answer: 'There is nothing in the box.', tip: '从 There is 开始，再加上 in the box。' },
      { icon: '🏫', title: '教室里没有人', line: '换个词，用英语说一句。', answer: 'Nobody is in the classroom. / No one is in the classroom.', tip: '想一想，这次少的是人还是东西？' }
    ]
  },
  {
    title: '选对词', minutes: 10,
    cards: [
      {
        icon: '💡', title: '人，还是东西？',
        examples: [
          ['没有东西', 'There is', 'nothing', 'in the box.'],
          ['没有人', 'There is', 'nobody', 'in the classroom.']
        ],
        tip: '说东西用 nothing。说人用 nobody 或 no one。'
      },
      {
        icon: '🧊', title: '冰箱空空的',
        line: 'There is ___ in the fridge.', lang: 'en',
        choices: ['nothing', 'nobody', 'no one'], correct: 0,
        success: '冰箱里没东西，用 nothing。',
        tip: '题目说少了东西，还是少了人？'
      },
      {
        icon: '👋', title: '没有人，可以怎么说？',
        examples: [
          ['一个词', '', 'Nobody', 'called me.'],
          ['两个词', '', 'No one', 'called me.']
        ],
        line: '这两句都表示「没有人给我打电话」。'
      },
      {
        icon: '🚌', title: '哪个拼法正确？',
        line: '___ was at the bus stop.', lang: 'en',
        choices: ['Noone', 'No one'], correct: 1,
        success: 'No one 分开写。Nobody 是另一个正确说法。',
        tip: '注意 no 和 one 之间的空格。'
      },
      {
        icon: '💭', title: 'nothing 也能说「没事」',
        examples: [
          ['没有东西', 'I found', 'nothing', 'in the bag.'],
          ['没发生什么事', '', 'Nothing', 'happened.']
        ],
        tip: '看句子在说人、东西，还是事情。'
      }
    ]
  },
  {
    title: '配动词', minutes: 15,
    cards: [
      {
        icon: '🕒', title: '现在，还是昨天？',
        examples: [
          ['现在', 'Nobody', 'is', 'in the library now.'],
          ['昨天', 'Nobody', 'was', 'in the library yesterday.']
        ],
        tip: 'Nobody 和 No one 都按单数处理。说现在用 is，说过去用 was。'
      },
      {
        icon: '💬', title: '没有人知道答案',
        line: 'No one ___ the answer.', lang: 'en',
        choices: ['know', 'knows'], correct: 1,
        success: 'No one 按单数处理，所以用 knows。',
        tip: '这是一般现在时。先去找句子的主语。'
      },
      {
        icon: '🧸', title: 'nothing 也搭配 is 或 was',
        examples: [
          ['现在', 'There', 'is', 'nothing on the desk now.'],
          ['昨天', 'There', 'was', 'nothing on the desk yesterday.']
        ],
        tip: 'nothing 按单数处理。看时间决定用 is 还是 was。'
      },
      {
        icon: '📚', title: '看到 yesterday，要用哪个？',
        line: 'No one ___ in the library yesterday.', lang: 'en',
        choices: ['is', 'was', 'were'], correct: 1,
        success: 'yesterday 是过去。No one 按单数处理，用 was。',
        tip: '先看时间，再看 No one 按单数还是复数。'
      },
      {
        icon: '🔍', title: '普通动词怎么变？',
        examples: [
          ['like 加 -s', 'Nobody', 'likes', 'this song.'],
          ['watch 加 -es', 'No one', 'watches', 'TV here.']
        ],
        tip: '一般现在时里，主语是 Nobody 或 No one 时，普通动词用第三人称单数形式。'
      },
      {
        icon: '🚪', title: '有 can，动词用原形',
        examples: [
          ['没有 can', 'Nobody', 'opens', 'this door.'],
          ['有 can', 'Nobody can', 'open', 'this door.']
        ],
        tip: '先圈出 can，再检查它后面的词。'
      },
      {
        icon: '✏️', title: 'can 后面填什么？',
        line: 'Nobody can ___ the window.', lang: 'en',
        choices: ['opens', 'open'], correct: 1,
        success: '答对了！can 后面用原形 open。',
        tip: '先找 can，再看后面的动词。'
      },
      {
        icon: '📍', title: 'can 后面也能用 be',
        examples: [
          ['没有 can', 'Nobody', 'is', 'here now.'],
          ['有 can', 'Nobody can', 'be', 'in two places at once.']
        ],
        tip: 'be 是 is 的原形。第二句说「没人能同时待在两个地方」。'
      }
    ]
  },
  {
    title: '做四题', minutes: 10,
    practice: true
  },
  {
    title: '再说一次', minutes: 5,
    cards: [
      { icon: '🎒', title: '书包里什么也没有', line: '用英语说一句完整的话。', answer: 'There is nothing in my schoolbag.', tip: '说的是东西。地点是 in my schoolbag。' },
      { icon: '🔑', title: '没有人能打开门', line: '用 nobody 或 no one 试一试。', answer: 'Nobody can open the door. / No one can open the door.' },
      { icon: '🪟', title: '把门换成窗户', line: '再说一次刚才的句子。', answer: 'Nobody can open the window. / No one can open the window.' },
      { icon: '🕒', title: '把时间换成昨天', line: '用英语说「昨天教室里没有人」。', tip: '先选表示「没有人」的词，再想过去式。', answer: 'Nobody was in the classroom yesterday. / No one was in the classroom yesterday.' }
    ]
  }
];
