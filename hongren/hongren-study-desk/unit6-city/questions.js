'use strict';

const cityLesson = [
  {
    id: 'words', title: '认地标', icon: '🏙️', minutes: 7, pages: '词汇、词组和拼读 · p.61–65、p.79', goal: '先拆 historic building 和 a drop of water，再读一个例句，最后听写。',
    classwork: ['w4', 'w6', 'w7', 'w8'],
    vocabulary: true,
    questions: [
      { id: 'w1', icon: '🛍️', ask: '想去购物，地图上要找哪个地方？', choices: ['art gallery', 'shopping centre', 'amusement park'], correct: 1, hint: '留意和 shop 相关的词。', note: 'shopping 是购物，centre 是中心。合起来是“购物中心”。' },
      { id: 'w2', icon: '🖼️', ask: '想看画展，应该去哪里？', choices: ['art gallery', 'shopping centre', 'train station'], correct: 0, hint: '哪个词组里有“艺术”？', note: 'art 是艺术，art gallery 是“美术馆”。' },
      { id: 'w3', icon: '🎡', ask: '能坐摩天轮、玩过山车的地方，用英语怎么说？', choices: ['modern building', 'historic building', 'amusement park'], correct: 2, hint: '这是一个玩乐的地方。', note: 'amusement 表示娱乐，amusement park 是“游乐园”。' },
      { id: 'w4', ask: '一座建筑有几百年历史，选哪个词组描述它？', choices: ['modern building', 'historic building', 'shopping centre'], correct: 1, hint: 'historic 和 history 的拼写很像。', note: 'historic building 是“历史建筑”，modern building 是“现代建筑”。' },
      { id: 'w5', type: 'text', ask: '拼出“现代的”。提示：a ___ building', accepted: ['modern'], hint: '开头是 m，一共六个字母。', note: 'modern。把它放回词组，读一遍 a modern building。' },
      { id: 'w6', type: 'order', ask: '从“一滴”开始，拼出“看起来像一滴水”。', tokens: ['water', 'a drop', 'of', 'looks like'], correct: [3, 1, 2, 0], hint: '先找“看起来像”，再用 a drop of 接上水。', note: 'looks like a drop of water。drop 是“一滴”，a drop of water 是“一滴水”，looks like 表示“看起来像”。' },
      { id: 'w7', ask: '“这座城市有三千年的历史。”该怎么补？', quote: 'The city has a history of ___ years.', choices: ['three thousands', 'three thousand', 'thousands of'], correct: 1, hint: '题目给出了准确的数字 three。', note: '具体数量用 three thousand years。只说大约有几千年，可以用 thousands of years。' },
      { id: 'w8', type: 'text', audio: 'sound-near.mp3', ask: '播放听写词，拼出完整的单词。', accepted: ['near'], hint: '用 ear 拼出后面的声音，留意最前面的辅音。', note: 'near，n + ear，意思是“在……附近”。一起读 year、near、hear。' },
      { id: 'w9', ask: '看完一场很无聊的电影，我觉得无聊。哪个词描述我的感受？', quote: 'The film is boring. I feel ___.', choices: ['bored', 'boring', 'bore'], correct: 0, hint: '句子的主语是 I，空格要说我有什么感受。', note: 'bored 说人感到无聊，boring 说这部影片让人觉得无聊。' },
      { id: 'w10', ask: '你想通过参观博物馆“了解”这座城市，选哪个词组？', quote: 'You can ___ the city at the museum.', choices: ['look like', 'learn about', 'take a trip'], correct: 1, hint: '在博物馆学习这座城市的故事。', note: 'learn about the city 是“了解这座城市”。look like 是“看起来像”。' },
      { id: 'w11', type: 'order', ask: '把“去旅行，看看长城”拼成课本里的活动建议。', tokens: ['the Great Wall.', 'Take', 'to see', 'a trip'], correct: [1, 3, 2, 0], hint: '先说去旅行，再说这趟旅行是为了做什么。', note: 'Take a trip to see the Great Wall. take a trip 是去旅行，to see the Great Wall 说明目的。' }
    ]
  },
  {
    id: 'sentences', title: '拼课文句', icon: '🧩', minutes: 5, pages: '课文拆句 · p.64–65', goal: '先找主语和动词，再判断剩下的词组在说对象、样子还是时间。',
    classwork: ['s2', 's3', 's5', 's6'],
    breakdown: true,
    questions: [
      { id: 's1', ask: '课文里的 a mix of old and new 在说什么？', choices: ['新旧交融', '从旧地方搬到新地方', '只有现代建筑'], correct: 0, hint: 'mix 是“混合”。', note: 'a mix of… 表示“……的混合”。这里说北京同时有历史和现代的一面。' },
      { id: 's2', type: 'order', ask: '点词块，还原 p.64 的课文原句。', tokens: ['old and new.', 'Beijing', 'a mix of', 'is'], correct: [1, 3, 2, 0], hint: '先放城市名，接着用 is 说明它是什么。', note: 'Beijing is a mix of old and new. Beijing 是主语，is 是系动词，后面一整块是表语，属于主系表。' },
      { id: 's3', ask: '读课文原句，选出主谓宾。', quote: 'People built it thousands of years ago.', choices: ['People built it', 'People built thousands', 'it thousands of years'], correct: 0, hint: '先找谁建造，再找动作和被建造的东西。', note: 'People 是主语，built 是谓语，it 是宾语，指前一句提到的长城。' },
      { id: 's4', type: 'order', ask: '遮住课文，把“谁建了它”和“什么时候”拼回原句。', tokens: ['it', 'ago.', 'built', 'thousands of years', 'People'], correct: [4, 2, 0, 3, 1], hint: '“几千年前”这一部分放在主谓宾后面。', note: 'People built it thousands of years ago. 先说谁建造了它，再用时间词组说明是什么时候。' },
      { id: 's5', ask: '这句里的 It 指上一句提到的哪里？', quote: "It looks like a big bird's nest!", choices: ['the National Stadium', 'the National Centre for the Performing Arts', 'the Great Wall'], correct: 0, hint: '回到 p.65 紧接在这句前面的那一句，找建筑名。', note: 'It 指国家体育场。It 是主语，looks 是系动词，like a big bird’s nest 说明它像什么。' },
      { id: 's6', type: 'order', ask: '用词块还原 p.65 的课文原句。', tokens: ["a big bird's nest!", 'looks', 'It', 'like'], correct: [2, 1, 3, 0], hint: '先拼出“它看起来”，再接“像什么”。', note: "It looks like a big bird's nest! 先说 It looks，再加 like a big bird’s nest。" },
      { id: 's7', ask: '先不读逗号前的时间信息，哪一部分保留了句子的主要意思？', quote: 'After walking around the city, you can enjoy a meal at a restaurant.', choices: ['After walking around the city', 'you can enjoy a meal', 'at a restaurant'], correct: 1, hint: '先找“谁能做什么”，地点稍后再加回去。', note: '主语 you，谓语 can enjoy，宾语 a meal。at a restaurant 是地点。After walking around the city 说明什么时候。' }
    ]
  },
  {
    id: 'reading', title: '读懂北京', icon: '📖', minutes: 8, pages: '课本原文 · p.64–65', goal: '通读全文，点出主题句，再分别找一个能证明“古老”和“现代”的细节。',
    classwork: ['r5', 'r6', 'r7', 'r3'],
    reading: true,
    questions: [
      { id: 'r1', ask: '“A historic city”这一部分主要在讲什么？', choices: ['北京的交通很方便', '北京是一座有悠久历史的城市', '北京的建筑像水滴'], correct: 1, hint: '想想故宫和长城在这段里有什么共同点。', note: '历史部分用故宫和长城举例，说明北京历史悠久。' },
      { id: 'r2', ask: '要证明“北京很现代”，应该选哪组原文细节？', choices: ['故宫、长城', '故宫、北京烤鸭', '国家大剧院、国家体育场'], correct: 2, hint: '回到课本 Modern Beijing 下面找例子。', note: '国家大剧院和国家体育场都是现代建筑，是这段的支撑细节。' },
      { id: 'r3', ask: 'What looks like a drop of water?', choices: ['The National Stadium.', 'The National Centre for the Performing Arts.', 'The Palace Museum.'], correct: 1, hint: '找到 looks like a drop of water，再看前面是谁。', note: '像一滴水的是国家大剧院。国家体育场像鸟巢。' },
      { id: 'r4', ask: '哪句话能同时概括历史北京和现代北京？', choices: ['Beijing is a mix of old and new.', 'Beijing has modern buildings.', 'You can visit the Great Wall.'], correct: 0, hint: '找一句能把两栏一起概括进去的话。', note: '第一项既说到了 old，也说到了 new。其余两句只覆盖其中一部分。' },
      { id: 'r5', type: 'evidence', ask: '点出一句最能概括整篇课文的原句。', evidence: [['topic']], hint: '先看开头，再想一句话能不能把两个小标题都带进去。', note: 'Beijing is a mix of old and new. 这句概括全文，后面才分别用两个部分说明北京的旧与新。' },
      { id: 'r6', type: 'evidence', ask: '选两句证据。p.64 从故宫或长城找一句，p.65 从现代建筑找一句。', evidence: [['palace', 'emperors', 'wall', 'walltime'], ['theatre', 'stadium', 'nest']], hint: '一条要来自历史部分，另一条要来自现代部分。留意国家体育场后面的 It 指什么。', note: '例如 p.64 选能在故宫了解中国历史这一句，p.65 选国家大剧院像一滴水这一句。故宫、长城、国家大剧院和国家体育场的其他相关原句也可作证据。' },
      { id: 'r7', type: 'evidence', ask: '找出 “Modern Beijing” 这一部分的主题句。', evidence: [['modern']], hint: '选一条能概括整段的句子，再看看段落后面是用哪些建筑作例子。', note: 'Today, Beijing is one of the most modern cities in the world. 这句概括现代部分，后面的两座建筑是支撑细节。' }
    ]
  },
  {
    id: 'grammar', title: '语法检票', icon: '🎫', minutes: 7, pages: 'Grammar in use · p.67', goal: '先分清是“没有人”还是“没有东西”，再看时态和动词前面有没有 can。',
    grammar: true,
    classwork: ['g1', 'g5', 'g8', 'g11'],
    questions: [
      { id: 'g1', ask: '冰箱空空的。There is ___ in the fridge.', choices: ['nobody', 'no one', 'nothing'], correct: 2, hint: '这里说的是没有东西。', note: 'nothing 表示“没有东西”，用在这里符合空冰箱的情境。' },
      { id: 'g2', ask: 'Nobody is in the museum. 哪项意思相同？', choices: ['Nothing is in the museum.', 'No one is in the museum.', 'Everyone is in the museum.'], correct: 1, hint: 'nobody 指的是人。', note: 'nobody 和 no one 都可以表示“没有人”。' },
      { id: 'g3', ask: 'No one ___ in the library now.', choices: ['is', 'are', 'am'], correct: 0, hint: '把 no one 当作单数主语。', note: 'no one 作主语时，be 用单数 is。' },
      { id: 'g4', ask: 'Nobody can ___ bored in this theatre.', choices: ['gets', 'getting', 'get'], correct: 2, hint: '圈出 can，再看它后面的动词。', note: 'can 后接动词原形 get，get bored 表示“觉得无聊”。' },
      { id: 'g5', type: 'blank', ask: '填空｜图书馆里没有人。', quote: '___ is in the library.', accepted: ['nobody', 'no one'], hint: '找表示“没有人”的词。一个词和两个词的写法都可以。', note: 'Nobody is in the library. / No one is in the library. 两种都对。重点是说“人”，作主语时搭配 is。' },
      { id: 'g6', type: 'blank', ask: '填空｜打开盒子，里面什么也没有。', quote: 'There is ___ in the box.', accepted: ['nothing'], hint: '盒子里缺的是东西。', note: 'There is nothing in the box. nothing 表示“没有东西”。' },
      { id: 'g7', type: 'blank', ask: '填空｜根据 yesterday 和括号里的 be，写出正确形式。', quote: 'Nobody ___ (be) at the bus stop yesterday.', accepted: ['was'], hint: 'yesterday 是过去，Nobody 作主语时按单数处理。', note: 'Nobody was at the bus stop yesterday. 过去用 was，换成 No one，还是用 was。' },
      { id: 'g8', type: 'blank', ask: '填空｜用一般现在时完成句子，表示“没有人知道答案”。', quote: 'No one ___ (know) the answer.', accepted: ['knows'], hint: '先找主语 No one。一般现在时里，这个主语当单数。', note: 'No one knows the answer. know 加 -s 变成 knows。Nobody knows the answer. 也表示同一个意思。' },
      { id: 'g9', type: 'blank', ask: '填空｜昨天城里什么事也没发生。写出括号里动词的过去式。', quote: 'Nothing ___ (happen) in the city yesterday.', accepted: ['happened'], hint: 'yesterday 告诉你事情发生在过去。', note: 'Nothing happened in the city yesterday. happen 的过去式是 happened。' },
      { id: 'g10', type: 'correction', ask: '改错｜主语说“没有东西”。只改错的动词，再写出整句。', quote: 'Nothing work in this room.', accepted: ['nothing works in this room'], hint: '普通动词的一般现在时，遇到 Nothing 这个单数主语，要看看该不该加 -s。', note: 'Nothing works in this room. Nothing 作主语，work 用第三人称单数 works。' },
      { id: 'g11', type: 'correction', ask: '改错｜没有人能回答这个问题。只改错的动词，再写出整句。', quote: 'Nobody can answers this question.', accepted: ['nobody can answer this question'], hint: '先圈出 can，再检查紧接着的动词。', note: 'Nobody can answer this question. can 后用 answer 原形。' },
      { id: 'g12', type: 'correction', ask: '改错｜想说“公园里没有人”。保留 Nobody，改好句子。', quote: 'Nobody is not in the park.', accepted: ['nobody is in the park'], hint: 'Nobody 已经表示“没有人”，看看句子里哪个词重复否定了。', note: 'Nobody is in the park. Nobody 已经表达否定，用 is 就能说出“没有人”。' },
      { id: 'g13', type: 'correction', ask: '改错｜这句只有一个拼写问题，找出来并重写整句。', quote: 'Noone was there yesterday.', accepted: ['no one was there yesterday'], hint: '表示“没有人”的 no one 是两个词。', note: 'No one was there yesterday. no 和 one 要分开写。' },
      { id: 'g14', type: 'correction', ask: '改错｜箱子里什么也没有。只改错的 be 动词，再写出整句。', quote: 'There are nothing in the box.', accepted: ['there is nothing in the box'], hint: 'There be 后面的 nothing 按单数处理。', note: 'There is nothing in the box. nothing 搭配 is。说过去时，用 There was nothing in the box.' }
    ]
  },
  {
    id: 'listening', title: '听城市广播', icon: '🎧', minutes: 4, pages: '听力 · 按 p.68 的题型设计', goal: '第一遍记“城市和水域”，第二遍专听“有什么用”。',
    scripts: [
      { title: '广播 A', file: 'river.mp3', text: 'Green City is near a river. People use the river to travel by boat.' },
      { title: '广播 B', file: 'lake.mp3', text: 'Blue City is next to a lake. The lake gives people water.' }
    ],
    questions: [
      { id: 'l1', ask: '广播 A 说，哪座城市在河边？', choices: ['Blue City', 'Green City', '两座都在河边'], correct: 1, hint: '听第一句开头的城市名。', note: '第一句介绍的是 Green City 和 a river。' },
      { id: 'l2', ask: '广播 A 里，人们用这条河做什么？', choices: ['喝水', '钓鱼', '坐船出行'], correct: 2, hint: '注意第二句末尾的 by…。', note: 'travel by boat 表示“坐船出行”。' },
      { id: 'l3', ask: '广播 B 说，Blue City 在哪里？', choices: ['Next to a lake.', 'Near a river.', 'By the sea.'], correct: 0, hint: '听 next to 后面的地点。', note: 'next to a lake 表示“在湖边”。' },
      { id: 'l4', ask: '广播 B 里，湖泊给人们提供什么？', choices: ['Food.', 'Water.', 'A place to watch shows.'], correct: 1, hint: '听 gives people 后面的那个词。', note: 'gives people water 的意思是“给人们提供水”。' }
    ]
  },
  {
    id: 'guide', title: '深圳小导游', icon: '🌿', minutes: 14, pages: '深圳时间线与城市表达 · p.69–72', goal: '用 4 分钟看时间线。最后 10 分钟，自己用英语说三句介绍深圳。',
    classwork: ['t2'],
    timeline: [
      ['1979', '深圳还是一个小镇，房子不高。'],
      ['1980', '新企业陆续开办，许多年轻人来到深圳。'],
      ['1990', '工人继续来到深圳，在新工厂工作。'],
      ['Today', '课文写到深圳有许多现代建筑和绿地。']
    ],
    questions: [
      { id: 't1', ask: '课文里，1979 年的深圳是什么样？', choices: ['A small town.', 'A city full of modern buildings.', 'A city with many new factories.'], correct: 0, hint: '找 p.70 第一段的 a small…。', note: '课文开头把 1979 年的深圳写成 a small town。' },
      { id: 't2', ask: '按课文的时间线，把这些变化从早到晚排好。', type: 'order', tokens: ['现代建筑和绿地增多', '深圳还是个小镇', '新企业陆续开办', '更多工人到深圳'], correct: [1, 2, 3, 0], hint: '先按 1979、1980、1990、Today 找四个时间点。', note: '1979 是小镇，1980 有新企业，1990 有更多工人，课文最后写到现代建筑和绿地。' }
    ],
    guide: [
      { id: 'u1', title: '介绍城市', cue: 'I live in … / Shenzhen is …', check: '能用完整句说清城市名或位置。' },
      { id: 'u2', title: '推荐一个地方', cue: 'There is a … / You can visit …', check: '推荐了一个具体地点，句子有主语和动词。' },
      { id: 'u3', title: '说说能做什么', cue: 'You can … / People can …', check: '说清活动或美食。用了 can 时，后接动词原形。' }
    ]
  }
];
