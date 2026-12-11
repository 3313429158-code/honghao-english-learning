'use strict';

const cityLesson = [
  {
    id: 'words', title: '认地标', icon: '🏙️', minutes: 6, pages: '词汇与词组 · p.61–62', goal: '先认单词，再把它们放回词组和句子里。',
    questions: [
      { id: 'w1', icon: '🛍️', ask: '想去购物，地图上要找哪个地方？', choices: ['art gallery', 'shopping centre', 'amusement park'], correct: 1, hint: '留意和 shop 相关的词。', note: 'shopping 是购物，centre 是中心。合起来是“购物中心”。' },
      { id: 'w2', icon: '🖼️', ask: '想看画展，应该去哪里？', choices: ['art gallery', 'shopping centre', 'train station'], correct: 0, hint: '哪个词组里有“艺术”？', note: 'art 是艺术，art gallery 是“美术馆”。' },
      { id: 'w3', icon: '🎡', ask: '能坐摩天轮、玩过山车的地方，用英语怎么说？', choices: ['modern building', 'historic building', 'amusement park'], correct: 2, hint: '这是一个玩乐的地方。', note: 'amusement 表示娱乐，amusement park 是“游乐园”。' },
      { id: 'w4', ask: '一座建筑有几百年历史，选哪个词组描述它？', choices: ['modern building', 'historic building', 'shopping centre'], correct: 1, hint: 'historic 和 history 的拼写很像。', note: 'historic building 是“历史建筑”，modern building 是“现代建筑”。' },
      { id: 'w5', type: 'text', ask: '拼出“现代的”。提示：a ___ building', accepted: ['modern'], hint: '开头是 m，一共六个字母。', note: 'modern。把它放回词组，读一遍 a modern building。' }
    ]
  },
  {
    id: 'sentences', title: '拼课文句', icon: '🧩', minutes: 7, pages: '课文拆句 · p.64', goal: '先找“谁、做什么或是什么”，再把细节放回去。',
    questions: [
      { id: 's1', ask: '课文里的 a mix of old and new 在说什么？', choices: ['新旧交融', '从旧地方搬到新地方', '只有现代建筑'], correct: 0, hint: 'mix 是“混合”。', note: 'a mix of… 表示“……的混合”。这里说北京同时有历史和现代的一面。' },
      { id: 's2', type: 'order', ask: '点词块，还原 p.64 的课文原句。', tokens: ['old and new.', 'Beijing', 'a mix of', 'is'], correct: [1, 3, 2, 0], hint: '先放城市名，接着用 is 说明它是什么。', note: 'Beijing is a mix of old and new. Beijing 是主语，is 是系动词，后面一整块是表语，属于主系表。' },
      { id: 's3', ask: '读课文原句，选出主谓宾。', quote: 'People built it thousands of years ago.', choices: ['People built it', 'People built thousands', 'it thousands of years'], correct: 0, hint: '先找谁建造，再找动作和被建造的东西。', note: 'People 是主语，built 是谓语，it 是宾语，指前一句提到的长城。' },
      { id: 's4', type: 'order', ask: '遮住课文，把“谁建了它”和“什么时候”拼回原句。', tokens: ['it', 'ago.', 'built', 'thousands of years', 'People'], correct: [4, 2, 0, 3, 1], hint: '“几千年前”这一部分放在主谓宾后面。', note: 'People built it thousands of years ago. 先说谁建造了它，再用时间词组说明是什么时候。' }
    ]
  },
  {
    id: 'reading', title: '读懂北京', icon: '📖', minutes: 7, pages: '阅读与找依据 · p.63–66', goal: '先说这段讲什么，再指出哪个细节能证明。',
    reading: [
      ['A historic city', 'Beijing has a long history. At the Palace Museum, visitors can learn about China’s past. They can also see the Great Wall outside the city.'],
      ['Modern Beijing', 'Beijing also has many modern buildings. The National Centre for the Performing Arts looks like a drop of water. The National Stadium looks like a bird’s nest.']
    ],
    questions: [
      { id: 'r1', ask: '第一段主要在讲什么？', choices: ['北京的交通很方便', '北京是一座有悠久历史的城市', '北京的建筑像水滴'], correct: 1, hint: '想想故宫和长城在这段里有什么共同点。', note: '第一段用故宫和长城举例，说明北京历史悠久。' },
      { id: 'r2', ask: '要证明“北京很现代”，应该选哪组原文细节？', choices: ['故宫、长城', '故宫、北京烤鸭', '国家大剧院、国家体育场'], correct: 2, hint: '回到课本 Modern Beijing 下面找例子。', note: '国家大剧院和国家体育场都是现代建筑，是这段的支撑细节。' },
      { id: 'r3', ask: 'What looks like a drop of water?', choices: ['The National Stadium.', 'The National Centre for the Performing Arts.', 'The Palace Museum.'], correct: 1, hint: '找到 looks like a drop of water，再看前面是谁。', note: '像一滴水的是国家大剧院。国家体育场像鸟巢。' },
      { id: 'r4', ask: '哪句话能同时概括历史北京和现代北京？', choices: ['Beijing is a mix of old and new.', 'Beijing has modern buildings.', 'You can visit the Great Wall.'], correct: 0, hint: '找一句能把两栏一起概括进去的话。', note: '第一项既说到了 old，也说到了 new。其余两句只覆盖其中一部分。' }
    ]
  },
  {
    id: 'grammar', title: '语法检票', icon: '🎫', minutes: 5, pages: 'Grammar in use · 课本顺序 p.67', goal: '先看句子讲的是人还是东西，再决定用哪个词。',
    questions: [
      { id: 'g1', ask: '冰箱空空的。There is ___ in the fridge.', choices: ['nobody', 'no one', 'nothing'], correct: 2, hint: '这里说的是没有东西。', note: 'nothing 表示“没有东西”，用在这里符合空冰箱的情境。' },
      { id: 'g2', ask: 'Nobody is in the museum. 哪项意思相同？', choices: ['Nothing is in the museum.', 'No one is in the museum.', 'Everyone is in the museum.'], correct: 1, hint: 'nobody 指的是人。', note: 'nobody 和 no one 都可以表示“没有人”。' },
      { id: 'g3', ask: 'No one ___ in the library now.', choices: ['is', 'are', 'am'], correct: 0, hint: '把 no one 当作单数主语。', note: 'no one 作主语时，be 用单数 is。' },
      { id: 'g4', ask: 'Nobody can ___ bored in this theatre.', choices: ['gets', 'getting', 'get'], correct: 2, hint: '圈出 can，再看它后面的动词。', note: 'can 后接动词原形 get，get bored 表示“觉得无聊”。' }
    ]
  },
  {
    id: 'listening', title: '听城市广播', icon: '🎧', minutes: 5, pages: '听力 · 按 p.68 的题型设计', goal: '第一遍记“城市和水域”，第二遍专听“有什么用”。',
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
    id: 'guide', title: '深圳小导游', icon: '🌿', minutes: 15, pages: '深圳时间线与城市表达 · p.69–72', goal: '先用 5 分钟读时间线，再用 10 分钟说和写三句导游词。',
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
