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
    title: '先摸底', minutes: 5,
    purpose: '先让宏仁自己选词、说整句，听听他卡在哪里。',
    blocks: [
      {
        title: '先问两句',
        prompts: [
          ['盒子里什么都没有。你会用哪个词？试着说整句。', 'There is nothing in the box. 可以从 nothing 和 in the box 拼起，再补 There is。'],
          ['换成教室里没有人。还能用同一个词吗？', 'Nobody is in the classroom. 或 No one is in the classroom.']
        ]
      },
      {
        title: '听到这些答案怎么接',
        cues: [
          '只说 nothing，就问：“‘盒子里有……’之前用什么开头？”等他想起 There is。',
          '说 Nothing is in the classroom.，就问：“题目说没人，还是桌椅也都没有？”',
          '说 Nobody are in the classroom.，先确认出发点对，圈出 are，留到动词部分请他自己改。'
        ]
      }
    ]
  },
  {
    title: '分清人和东西', minutes: 10,
    purpose: '根据意思选词，再把词放进完整句子里。',
    blocks: [
      {
        title: '同一个问题，换两种情境',
        intro: '先看空盒子，再想象教室里还有桌椅，但人都出去了。',
        examples: [
          ['There is nothing in the box.', '盒子里什么也没有。nothing 表示没有东西。'],
          ['Nobody is in the classroom.', '教室里没有人。nobody 连写。'],
          ['No one is in the classroom.', '意思相同。no one 分开写，is 保留。']
        ],
        prompts: [
          ['盒子里多了一本书，怎么说？', 'There is a book in the box. 先确认盒子里有东西，再换成 a book。']
        ]
      },
      {
        title: '换情境口答',
        prompts: [
          ['冰箱里什么也没有。', 'There is nothing in the fridge.'],
          ['图书馆里没有人。', 'Nobody is in the library. 或 No one is in the library.'],
          ['公园里没有人，试试用两个词作开头。', 'No one is in the park.'],
          ['昨天什么事也没发生。', 'Nothing happened yesterday. 这里的 nothing 表示没有发生任何事。']
        ],
        cues: ['过关时连着问“书桌上什么也没有”和“教室里没有人”。让他自己选词，再各说一句。']
      }
    ]
  },
  {
    title: '把动词配对', minutes: 15,
    purpose: '每次只换一个条件。请宏仁指出决定动词形式的词，再给答案。',
    blocks: [
      {
        title: '15–20 分钟 · 只换时间',
        examples: [
          ['Nobody is in the library now.', 'now 说现在。Nobody 按单数处理，用 is。'],
          ['Nobody was in the library yesterday.', 'yesterday 说过去。单数主语用 was。']
        ],
        prompts: [
          ['Nobody 换成 No one，昨天的句子还用哪个动词？', 'No one was in the library yesterday. 主语仍按单数处理。'],
          ['There ___ nothing in the box now. 再把 now 换成 yesterday。', 'now 填 is，yesterday 填 was。']
        ],
        cues: ['听到 were 就把句子缩成 No one was there.，让他圈主语和动词，再加回地点和时间。']
      },
      {
        title: '20–25 分钟 · 普通动词用三单',
        examples: [
          ['They know the answer.', 'They 后用 know。'],
          ['No one knows the answer.', 'No one 作主语时，一般现在时用 knows。'],
          ['Nobody knows the answer.', '换成 Nobody，动词仍是 knows。']
        ],
        prompts: [
          ['Nobody ___ (live) here.', 'lives。先指出 Nobody 这个单数主语，再给 live 加 -s。'],
          ['Nothing ___ (work) in this room.', 'works。Nothing 作主语也按单数处理。']
        ]
      },
      {
        title: '25–30 分钟 · 加 can，动词用原形',
        examples: [
          ['Nobody opens this door.', '没有人打开这扇门。普通动词用 opens。'],
          ['Nobody can open this door.', '没有人能打开这扇门。can 后用 open。']
        ],
        prompts: [
          ['No one ___ (see) the sign from here. 再在空格前加 can。', '先填 sees，加 can 后用 see。请宏仁说出到底是哪一个词改变了答案。']
        ],
        cues: ['一律加 -s 时，请他先圈 can，再看紧跟的动词。还能混淆“人”和“东西”时，先回到上一步用空盒子和空教室再对比一次。']
      }
    ]
  },
  {
    title: '独立做四题', minutes: 10,
    purpose: '自己做两道填空、两道整句改错。做完解释理由，答错时按错因挑一道同类题。',
    practice: true
  },
  {
    title: '合上提示口答', minutes: 5,
    purpose: '只看中文，自己说完整句。最后换掉一个物品再说一遍。',
    blocks: [
      {
        title: '新情境',
        prompts: [
          ['打开书包，里面什么也没有。', 'There is nothing in my schoolbag.'],
          ['门锁着，没有人能打开它。', 'Nobody can open the door. 或 No one can open the door.'],
          ['把门换成窗户，重新说第二句。', 'Nobody can open the window. 或 No one can open the window.']
        ],
        cues: ['听他能否自己选对词、用对动词、换了物品还能保留完整句。']
      }
    ]
  }
];
