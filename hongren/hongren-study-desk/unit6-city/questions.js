'use strict';

const unit6GrammarPracticeSets = [
  { id: 'class', title: '课堂练习', questions: [34, 19, 15, 35, 36, 37, 16, 38, 39, 17, 18, 40] },
  { id: 'words', title: '分清人和东西', questions: [41, 42, 43, 44, 45, 28, 46, 20, 47, 29, 48] },
  { id: 'be', title: '现在和过去 · is / was', questions: [49, 50, 51, 21, 52, 30, 53, 22, 54, 55] },
  { id: 'there-be', title: 'There be 否定与疑问', questions: [127, 128, 129, 130, 131, 132, 133, 134, 135, 136] },
  { id: 'singular', title: '一般现在时 · 三单', questions: [56, 57, 23, 26, 58, 31, 32, 59, 60] },
  { id: 'can', title: 'can 后接动词原形', questions: [61, 62, 27, 63, 64, 24, 65, 33, 66] },
  { id: 'mixed', title: '混合过关', questions: [67, 68, 69, 70, 71, 72, 73, 74, 25] }
];

const grammarBlank = (id, ask, quote, accepted, hint, note) =>
  ({ id: 'g' + id, type: 'blank', ask, quote, accepted, hint, note });
const grammarChoice = (id, ask, quote, choices, correct, hint, note) =>
  ({ id: 'g' + id, ask, quote, choices, correct, hint, note });
const grammarFix = (id, quote, wrongWord, accepted, hint, note, ask = '点出错词，只填改好的词。') =>
  ({ id: 'g' + id, type: 'wordCorrection', ask, quote, wrongWord, accepted, hint, note });

const reviewOrder = (id, ask, location, hint, order) => {
  const words = ['There is', 'nothing', location + '.'];
  return {
    id: 'g' + id, type: 'order', ask, tokens: order.map((index) => words[index]),
    correct: words.map((_, index) => order.indexOf(index)),
    hint, note: 'There is nothing ' + location + '. 地点放在句末。'
  };
};

const unit6GrammarReview = [
  {
    id: 'things', title: '没有东西或事情', sources: [19, 28, 34, 42, 44, 47, 67, 74],
    variants: [
      grammarBlank(75, '抽屉里什么都没有。', 'There is ___ in the drawer.', ['nothing'], '这里说的是东西。', '抽屉是空的，用 nothing。'),
      grammarFix(76, 'I bought nobody at the market.', 'nobody', ['nothing'], '买的是东西。', 'I bought nothing. 我什么都没买。', '我在市场什么都没买。点出错词，再改好。'),
      grammarBlank(77, '午饭后什么事都没发生。', '___ happened after lunch.', ['nothing'], '这里说的是事情。', 'Nothing happened. 什么事也没发生。'),
      grammarBlank(78, '我在口袋里什么也没找到。', 'I found ___ in my pocket.', ['nothing'], '口袋里装的是东西。', '填 nothing，表示什么东西都没找到。')
    ]
  },
  {
    id: 'people', title: '没有人', sources: [15, 29, 41, 43, 45, 48],
    variants: [
      grammarBlank(79, '没有人来参加聚会。', '___ came to the party.', ['nobody', 'no one'], '来参加聚会的是人。', 'Nobody 和 No one 都可以。'),
      grammarFix(80, 'I saw nothing at the door.', 'nothing', ['nobody', 'no one'], '中文说没看到人。', '表示没看到任何人，用 nobody 或 no one。', '我在门口一个人也没看到。点出错词，再改好。'),
      grammarBlank(81, '没有人帮了那只小狗。', '___ helped the little dog.', ['nobody', 'no one'], '想想谁没有做这个动作。', '没人帮忙，用 Nobody 或 No one。'),
      grammarBlank(82, '我在礼堂里没看到任何人。', 'I saw ___ in the hall.', ['nobody', 'no one'], '这里是“没有人”。', 'nobody 和 no one 都能放在 saw 后。')
    ]
  },
  {
    id: 'spelling', title: 'no one 的拼写', sources: [20, 35, 46, 71],
    variants: [
      grammarFix(83, 'Noone knows my name.', 'noone', ['no one'], '看句首的写法。', 'No 和 one 分开写。', '点出拼错的地方，填正确写法。'),
      grammarBlank(84, '用 no 和 one 填空。', '___ wanted the last apple.', ['no one'], '想想要不要留空格。', 'No one 分开写。'),
      grammarFix(85, 'Noone answered my letter.', 'noone', ['no one'], '注意两个词之间的空格。', 'Noone → No one。', '点出拼错的地方，填正确写法。'),
      grammarBlank(86, '用 no 和 one 填空。', '___ played the piano.', ['no one'], '“没有人”的这种写法有两个词。', 'No one played the piano.')
    ]
  },
  {
    id: 'present', title: '现在用 is', sources: [22, 36, 49, 51, 53, 55, 72],
    variants: [
      grammarBlank(87, '现在这个房间里没有人。填 be 动词。', 'No one ___ in this room now.', ['is'], 'now 表现在，No one 按单数。', '这里用 is。'),
      grammarFix(88, 'There are nothing under the bed now.', 'are', ['is'], 'now 表现在，nothing 按单数。', 'are → is。'),
      grammarBlank(89, '现在柜子里什么都没有。填 be 动词。', 'There ___ nothing in the cupboard now.', ['is'], '看时间，再看 nothing。', 'nothing 搭配 is。'),
      grammarFix(90, 'Nobody were at the front desk now.', 'were', ['is'], '这里说现在。', 'Nobody 按单数处理，用 is。')
    ]
  },
  {
    id: 'past', title: '过去用 was', sources: [18, 21, 30, 37, 50, 52, 54, 68],
    variants: [
      grammarBlank(91, '昨晚厨房里什么也没有。填 be 动词。', 'There ___ nothing in the kitchen last night.', ['was'], 'last night 说的是过去。', 'nothing 按单数处理，过去用 was。'),
      grammarFix(92, 'No one were at the pool yesterday.', 'were', ['was'], 'yesterday 是过去，No one 按单数。', 'were → was。'),
      grammarBlank(93, '刚才电梯里没有人。填 be 动词。', 'Nobody ___ in the lift a minute ago.', ['was'], 'ago 表示以前。', '过去用 was。'),
      grammarFix(94, 'There is nothing on the menu yesterday.', 'is', ['was'], 'yesterday 表过去。', 'is → was。')
    ]
  },
  {
    id: 'third-s', title: '普通动词加 -s', sources: [16, 23, 26, 31, 38, 40, 56, 57, 70],
    variants: [
      grammarBlank(95, '填 need 的正确形式。', 'No one ___ a coat in summer.', ['needs'], 'No one 作主语，这里说一般情况。', 'need → needs。'),
      grammarFix(96, 'Nobody play football here on Fridays.', 'play', ['plays'], 'on Fridays 表每周的习惯。', 'play → plays。'),
      grammarBlank(97, '填 speak 的正确形式。', 'Nobody ___ English at home.', ['speaks'], 'Nobody 作单数主语。', 'speak → speaks。'),
      grammarFix(98, 'No one drink tea with lunch here.', 'drink', ['drinks'], '句子说的是习惯。', 'drink → drinks。')
    ]
  },
  {
    id: 'third-es', title: '普通动词加 -es', sources: [32, 58],
    variants: [
      grammarBlank(99, '填 wash 的正确形式。', 'No one ___ the cups after lunch.', ['washes'], 'wash 以 sh 结尾。', 'wash 加 -es。'),
      grammarFix(100, 'Nobody fix bikes here on Mondays.', 'fix', ['fixes'], 'fix 以 x 结尾。', 'fix → fixes。'),
      grammarBlank(101, '填 teach 的正确形式。', 'Nobody ___ art here on Sundays.', ['teaches'], 'teach 以 ch 结尾。', 'teach → teaches。'),
      grammarFix(102, 'No one go to the park on Fridays.', 'go', ['goes'], '这里说的是每周的习惯。', 'go → goes。')
    ]
  },
  {
    id: 'third-y', title: '三单变 y 为 i 再加 -es', sources: [59],
    variants: [
      grammarBlank(103, '填 carry 的正确形式。', 'No one ___ a schoolbag on Sports Day.', ['carries'], 'carry 末尾是 r 加 y。', 'carry → carries。'),
      grammarFix(104, 'Nobody try this game on weekends.', 'try', ['tries'], 'try 末尾是 r 加 y。', 'try → tries。'),
      grammarBlank(105, '填 fly 的正确形式。', 'Nobody ___ a kite here in winter.', ['flies'], 'fly 末尾是 l 加 y。', 'fly → flies。'),
      grammarFix(106, 'No one tidy this room on Saturdays.', 'tidy', ['tidies'], 'tidy 末尾是 d 加 y。', 'tidy → tidies。')
    ]
  },
  {
    id: 'third-has', title: 'have 的三单是 has', sources: [60],
    variants: [
      grammarBlank(107, '填 have 的正确形式。', 'No one ___ a blue umbrella.', ['has'], '要用 have 的三单。', 'have → has。'),
      grammarFix(108, 'Nobody have a ticket for this train.', 'have', ['has'], 'Nobody 按单数处理。', 'have → has。'),
      grammarBlank(109, '填 have 的正确形式。', 'Nobody ___ a spare pencil.', ['has'], 'have 的三单是特殊形式。', '这里填 has。'),
      grammarFix(110, 'No one have time to stop.', 'have', ['has'], 'No one 按单数处理。', 'have → has。')
    ]
  },
  {
    id: 'can', title: 'can 后接动词原形', sources: [17, 24, 27, 39, 61, 62, 63, 64, 65, 69, 73],
    variants: [
      grammarBlank(111, '填 draw 的正确形式。', 'No one can ___ a perfect circle.', ['draw'], '先找 can。', 'can 后接原形 draw。'),
      grammarFix(112, 'Nobody can closes the big gate.', 'closes', ['close'], '检查 can 后面的词。', 'closes → close。'),
      grammarBlank(113, '填 hear 的正确形式。', 'Nobody can ___ the bell from here.', ['hear'], '看看空格前的 can。', 'can 后面填原形 hear。'),
      grammarFix(114, 'No one can climbs this tree.', 'climbs', ['climb'], 'can 后用原形。', 'climbs → climb。')
    ]
  },
  {
    id: 'can-be', title: 'can 后用 be', sources: [33],
    variants: [
      grammarBlank(115, '填 be 的正确形式。', 'Nobody can ___ right all the time.', ['be'], 'can 后用原形。', '填 be，表示“没人能一直正确”。'),
      grammarFix(116, 'No one can is first every time.', 'is', ['be'], 'is 的原形是什么？', 'can 后接 be。'),
      grammarBlank(117, '填 be 的正确形式。', 'Nobody can ___ ready in ten seconds.', ['be'], '空格前有 can。', 'can 后用 be。'),
      grammarFix(118, 'Nobody can are in three places at once.', 'are', ['be'], 'are 的原形是 be。', 'are → be。')
    ]
  },
  {
    id: 'can-have', title: 'can 后用 have', sources: [66],
    variants: [
      grammarBlank(119, '填 have 的正确形式。', 'No one can ___ a second turn today.', ['have'], 'can 后用原形。', '填 have。'),
      grammarFix(120, 'Nobody can has both prizes.', 'has', ['have'], 'has 的原形是什么？', 'has → have。'),
      grammarBlank(121, '填 have 的正确形式。', 'Nobody can ___ all the stickers.', ['have'], '空格前有 can。', 'can 后接 have。'),
      grammarFix(122, 'No one can has lunch in this room.', 'has', ['have'], '先看 can，再检查后面的动词。', 'has → have。')
    ]
  },
  {
    id: 'order', title: '用 There is nothing 组句', sources: [25],
    variants: [
      reviewOrder(123, '点词块，拼出“桌底下什么也没有”。', 'under the table', '先说没有东西，再说地点。', [1, 2, 0]),
      reviewOrder(124, '点词块，拼出“架子上什么也没有”。', 'on the shelf', '从 There is 开始。', [0, 2, 1]),
      reviewOrder(125, '点词块，拼出“瓶子里什么也没有”。', 'in the bottle', '地点 in the bottle 放在后面。', [2, 0, 1]),
      reviewOrder(126, '点词块，拼出“门后什么也没有”。', 'behind the door', '先找 There is，再放 nothing。', [1, 0, 2])
    ]
  },
  {
    id: 'there-be-negative', title: 'There be 否定句', sources: [127, 129, 132, 134],
    variants: [
      grammarChoice(137, '现在售票处没有售票员。选出否定形式。', 'There ___ a ticket clerk at the ticket office now.',
        ["wasn't", "aren't", "isn't", "weren't"], 2, '找出 a ticket clerk，再看 now。', 'a ticket clerk 是单数，现在用 is，否定是 isn’t。'),
      grammarChoice(138, '昨天下午门口没有出租车。选出否定形式。', 'There ___ any taxis at the gate yesterday afternoon.',
        ["weren't", "isn't", "aren't", "wasn't"], 0, 'taxis 是复数。yesterday afternoon 是什么时候？', 'taxis 是复数，过去用 were，否定是 weren’t。'),
      grammarChoice(139, '去年广场上没有喷泉。选出否定形式。', 'There ___ a fountain in the square last year.',
        ["isn't", "weren't", "aren't", "wasn't"], 3, '先看 a fountain，再看 last year。', 'a fountain 是单数，过去用 was，否定是 wasn’t。'),
      grammarChoice(140, '现在操场上没有孩子。选出否定形式。', 'There ___ any children on the playground now.',
        ["weren't", "aren't", "wasn't", "isn't"], 1, 'children 表示多个孩子。再看 now。', 'children 是复数，现在用 are，否定是 aren’t。')
    ]
  },
  {
    id: 'there-be-question', title: 'There be 一般疑问句', sources: [128, 130, 131, 133, 135, 136],
    variants: [
      grammarChoice(141, '现在门口有一辆公交车吗？', '___ there a bus at the gate now?',
        ['Were', 'Was', 'Is', 'Are'], 2, '先看 a bus，再看 now。', 'a bus 是单数，现在用 is。问句把 Is 放到 there 前面。'),
      grammarChoice(142, '昨天公园里有狗吗？', '___ there any dogs in the park yesterday?',
        ['Were', 'Are', 'Was', 'Is'], 0, '先看 dogs，再看 yesterday。', 'dogs 是复数，过去用 were。问句把 Were 放到 there 前面。'),
      grammarChoice(143, '昨晚门口有一名保安吗？', '___ there a guard at the door last night?',
        ['Are', 'Were', 'Is', 'Was'], 3, '先看 a guard，再看 last night。', 'a guard 是单数，过去用 was。问句把 Was 放到 there 前面。'),
      grammarChoice(144, '选出对应的一般疑问句。', 'There are some pictures on the wall now.',
        ['Is there any pictures on the wall now?', 'Are there any pictures on the wall now?', 'Were there any pictures on the wall now?', 'There are some pictures on the wall now.'],
        1, '先看 pictures 和 now，再想问句把 are 放在哪。', 'pictures 是复数，现在用 are。把 Are 放到句首，这里 some 改成 any。')
    ]
  }
];

const unit6ExtraGrammarQuestions = [
  grammarChoice(34, '钱包里什么都没有。选一个词。', 'There is ___ in my wallet.',
    ['nobody', 'nothing'], 1, '钱包里少的是东西。', 'nothing 表示“没有任何东西”。'),
  grammarChoice(35, '“没有人在这里。”哪个写法正确？', '___ is here.',
    ['No one', 'Noone'], 0, '看看 no 和 one 之间要不要空格。', 'no one 分开写。'),
  grammarChoice(36, '现在车站没有人。选一个词。', 'Nobody ___ at the station now.',
    ['was', 'is', 'are'], 1, 'now 说的是现在，Nobody 按单数处理。', '现在用 is。'),
  grammarBlank(37, '昨晚花园里没有人。填 be 动词。', 'No one ___ in the garden last night.',
    ['was'], 'last night 是过去的时间。', 'No one 按单数处理，过去用 was。'),
  grammarChoice(38, '没有人知道路。选一个词。', 'Nobody ___ the way.',
    ['know', 'knows'], 1, '一般现在时里，Nobody 按单数处理。', 'know 加 -s，变成 knows。'),
  grammarBlank(39, '没有人能找到钥匙。填 find 的正确形式。', 'No one can ___ the key.',
    ['find'], '看看空格前面有没有 can。', 'can 后接原形 find。'),
  grammarFix(40, 'No one bring lunch on Fridays.', 'bring', ['brings'],
    'on Fridays 说的是每周的习惯。', 'No one 作主语时，bring 要加 -s。'),

  grammarChoice(41, '商店关门了，店里没有人。', 'The shop is closed. There is ___ inside.',
    ['nothing', 'nobody'], 1, '题目说店里没有哪一类？', 'nobody 表示没有人，也可以说 no one。'),
  grammarChoice(42, '我什么也没看到。', 'I saw ___.',
    ['no one', 'nothing'], 1, '留意“什么也没看到”。', 'nothing 表示任何东西都没看到。'),
  grammarChoice(43, '没有人接电话。', '___ answered the phone.',
    ['No one', 'Nothing'], 0, '想想谁能接电话。', 'No one 表示“没有人”。'),
  grammarBlank(44, '盒子开着，里面什么都没有。', 'The box is open. There is ___ inside.',
    ['nothing'], '空格要说没有任何东西。', '填 nothing，指空盒子里没东西。'),
  grammarBlank(45, '操场上一个人也没有。', '___ is on the playground.',
    ['nobody', 'no one'], '两个表示“没有人”的说法都可以。', 'Nobody 和 No one 都对。'),
  grammarBlank(46, '“没有人赢。”把 no 和 one 写成正确的形式。', '___ won.',
    ['no one'], 'no 和 one 中间要留一个空格。', 'No one won. “没有人赢。”'),
  grammarFix(47, 'I found nobody in my pencil case.', 'nobody', ['nothing'],
    '铅笔盒里找的是东西。', 'nothing 指任何东西都没找到。', '我在铅笔盒里什么都没找到。点出错词，再改好。'),
  grammarBlank(48, '我问了一个问题，但没有人回答。', 'I asked a question, but ___ answered.',
    ['nobody', 'no one'], '能回答问题的是人。', 'nobody 和 no one 都能填。'),

  grammarChoice(49, '现在走廊没有人。', 'No one ___ in the hall now.',
    ['are', 'is', 'was'], 1, '看 now，再看主语 No one。', 'now 表现在，No one 按单数，用 is。'),
  grammarChoice(50, '昨天早上走廊没有人。', 'No one ___ in the hall yesterday morning.',
    ['was', 'are', 'is'], 0, '只换了时间。昨天用过去式。', 'yesterday morning 搭配 was。'),
  grammarBlank(51, '现在篮子里什么都没有。填 be 动词。', 'There ___ nothing in the basket now.',
    ['is'], '现在的单数 be 动词是什么？', 'now 表现在，nothing 搭配 is。'),
  grammarBlank(52, '一小时前门口没有人。填 be 动词。', 'Nobody ___ at the door an hour ago.',
    ['was'], 'ago 表示“……以前”。', 'an hour ago 表过去，Nobody 搭配 was。'),
  grammarBlank(53, '现在售票处没有人。填 be 动词。', 'There ___ nobody at the ticket office now.',
    ['is'], '看 There 后面说的是谁，再看 now。', 'nobody 按单数处理，现在用 is。'),
  grammarFix(54, 'No one were at the gate last night.', 'were', ['was'],
    'last night 表过去，No one 按单数处理。', 'were → was。'),
  grammarFix(55, 'There was nothing in my bag now.', 'was', ['is'],
    'now 表现在，题意说包现在是空的。', 'was → is。', '包里现在什么都没有。点出错词，再改好。'),

  grammarChoice(56, '没有人想买票。', 'Nobody ___ to buy a ticket.',
    ['want', 'wants'], 1, 'Nobody 作主语，按单数处理。', '一般现在时，want → wants。'),
  grammarBlank(57, '没人记得那个地址。填 remember 的正确形式。', 'No one ___ the address.',
    ['remembers'], '句子在说现在的情况，No one 按单数处理。', 'remember 加 -s。'),
  grammarBlank(58, '周一没人去那儿。填 go 的正确形式。', 'Nobody ___ there on Mondays.',
    ['goes'], 'on Mondays 说的是每周的习惯。', 'go 的三单形式是 goes。'),
  grammarFix(59, 'No one study here on Sundays.', 'study', ['studies'],
    'study 末尾是辅音字母 d 加 y。', 'study → studies。把 y 改成 i，再加 -es。'),
  grammarBlank(60, '没有人有这张地图。填 have 的正确形式。', 'Nobody ___ this map.',
    ['has'], 'have 的三单形式有特殊拼法。', 'have → has。'),

  grammarChoice(61, '没有人能帮我。', 'Nobody can ___ me.',
    ['helps', 'help'], 1, '先看 can 后面。', 'can 后接动词原形 help。'),
  grammarBlank(62, '没人能读懂这张地图。填 read 的正确形式。', 'No one can ___ this map.',
    ['read'], 'can 后用动词原形。', '填 read。'),
  grammarChoice(63, '没人能把钥匙带走。', 'Nobody can ___ the key away.',
    ['taking', 'takes', 'take'], 2, '哪个选项是 take 的原形？', 'can 后接 take。'),
  grammarFix(64, 'No one can carries that box alone.', 'carries', ['carry'],
    '先看到 can，再找它后面的动词。', 'carries → carry。can 后用原形。'),
  grammarBlank(65, '这里谁都不能借走这幅画。填 borrow 的正确形式。', 'Nobody can ___ this painting.',
    ['borrow'], 'can 已经在空格前。', 'can 后接原形 borrow。'),
  grammarFix(66, 'Nobody can has two seats.', 'has', ['have'],
    '想想 has 的动词原形。', 'has → have。can 后用原形。'),

  grammarBlank(67, '我在地图上什么也没找到。', 'I found ___ on the map.',
    ['nothing'], '这里说找不到东西。', 'nothing 表示“什么也没有”。'),
  grammarBlank(68, '昨天桥上没有人。填 be 动词。', 'Nobody ___ on the bridge yesterday.',
    ['was'], '同时看 Nobody 和 yesterday。', 'Nobody 搭配单数，yesterday 用过去式 was。'),
  grammarFix(69, 'Nobody can shows me the way.', 'shows', ['show'],
    '先找情态动词 can。', 'shows → show。'),
  grammarBlank(70, '没人每天在这儿跑步。填 run 的正确形式。', 'No one ___ here every day.',
    ['runs'], 'every day 表习惯。No one 作主语。', 'run 加 -s，变成 runs。'),
  grammarFix(71, 'Noone has a ticket.', 'noone', ['no one'],
    '注意第一个词的写法。', 'Noone → No one。', '点出拼写错误，再写出正确写法。'),
  grammarFix(72, 'There were nothing in the bag now.', 'were', ['is'],
    'now 表现在，nothing 按单数处理。', 'were → is。', '现在袋子里什么也没有。点出错词，再改好。'),
  grammarBlank(73, '没有人能看到那座塔。填 see 的正确形式。', 'No one can ___ the tower.',
    ['see'], '空格前面有没有 can？', 'can 后接原形 see。'),
  grammarBlank(74, '那时什么事也没发生。填上合适的词。', '___ happened then.',
    ['nothing'], 'happened 说“发生”，这句讲的是事情。', 'Nothing happened then. 那时什么事也没发生。'),

  grammarChoice(127, '现在站台没有公交车。选出否定形式。', 'There ___ a bus at the stop now.',
    ["wasn't", "aren't", "isn't", "weren't"], 2, '先看 a bus，再看 now。', 'a bus 是单数，now 表现在，用 is。否定是 isn’t。'),
  grammarChoice(128, '去年学校附近有商店吗？', '___ there any shops near the school last year?',
    ['Were', 'Are', 'Was', 'Is'], 0, '先看 shops，再看 last year。', 'shops 是复数，last year 表过去，用 were。问句把 Were 放到 there 前面。'),
  grammarChoice(129, '昨天房间里没有椅子。选出否定形式。', 'There ___ any chairs in the room yesterday.',
    ["aren't", "wasn't", "isn't", "weren't"], 3, '先看 chairs，再看 yesterday。', 'chairs 是复数，yesterday 表过去，用 were。否定是 weren’t。'),
  grammarChoice(130, '现在你家附近有图书馆吗？', '___ there a library near your home now?',
    ['Were', 'Is', 'Are', 'Was'], 1, '先看 a library，再看 now。', 'a library 是单数，now 表现在，用 is。问句把 Is 放到 there 前面。'),
  grammarChoice(131, '昨天墙上有一张地图吗？', '___ there a map on the wall yesterday?',
    ['Is', 'Are', 'Was', 'Were'], 2, '先看 a map，再看 yesterday。', 'a map 是单数，yesterday 表过去，用 was。问句把 Was 放到 there 前面。'),
  grammarChoice(132, '现在桌上没有书。选出否定形式。', 'There ___ any books on the desk now.',
    ["aren't", "isn't", "weren't", "wasn't"], 0, '先看 books，再看 now。', 'books 是复数，now 表现在，用 are。否定是 aren’t。'),
  grammarChoice(133, '现在公园里有孩子吗？', '___ there any children in the park now?',
    ['Was', 'Is', 'Were', 'Are'], 3, 'children 是单数还是复数？再看 now。', 'children 是复数，now 表现在。问句把 Are 放到 there 前面。'),
  grammarChoice(134, '去年教室里没有钟。选出否定形式。', 'There ___ a clock in the classroom last year.',
    ["weren't", "wasn't", "aren't", "isn't"], 1, '先看 a clock，再看 last year。', 'a clock 是单数，last year 表过去，用 was。否定是 wasn’t。'),
  grammarChoice(135, '选出对应的一般疑问句。', 'There was a big tree in front of the house last year.',
    ['Was there a big tree in front of the house last year?', 'Were there a big tree in front of the house last year?', 'Is there a big tree in front of the house last year?', 'There was a big tree in front of the house last year.'],
    0, '先看 a big tree 和 last year，再想问句把 was 放在哪。', 'a big tree 是单数，last year 表过去。把 Was 放到句首。'),
  grammarChoice(136, '选出对应的一般疑问句。', 'There are some apples in the basket now.',
    ['Were there any apples in the basket now?', 'Is there any apples in the basket now?', 'Are there any apples in the basket now?', 'There are some apples in the basket now.'],
    2, '先看 apples 和 now，再想问句排列。', 'apples 是复数，now 表现在。把 Are 放到句首，这里 some 改成 any。')
];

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
    id: 'grammar', title: '语法专练', icon: '🎫', minutes: 7, pages: 'Unit 6 · 第 67 页语法',
    goal: '分清没有人和没有东西，再根据时间、主语和 can 选动词。',
    grammar: true,
    classwork: ['g15', 'g16', 'g17', 'g18'],
    questions: [
      { id: 'g15', type: 'blank', ask: '走进博物馆，里面没有人。填上合适的词。', quote: '___ is in the museum.', accepted: ['nobody', 'no one'], hint: '这里说的是人。可以用一个词，也可以用两个词。', note: 'Nobody is in the museum. 和 No one is in the museum. 都正确。no one 分开写。', followup: '换用另一个正确说法，再读一遍完整句子。' },
      { id: 'g16', type: 'blank', ask: '没有人住在这里。用一般现在时填空。', quote: 'No one ___ (live) here.', accepted: ['lives'], hint: '圈出主语 No one。它作主语时按单数处理。', note: 'No one lives here. 一般现在时里，live 用第三人称单数 lives。', followup: '如果加上 can，说“没有人能住这里”，lives 要怎么变？' },
      { id: 'g17', type: 'wordCorrection', ask: '点出错词，只填改好的词。', quote: 'Nobody can opens the window.', wrongWord: 'opens', accepted: ['open'], hint: '找找 can 后面的动词。', note: 'opens → open。can 后用原形。' },
      { id: 'g18', type: 'wordCorrection', ask: '点出错词，只填改好的词。', quote: 'There were nothing on the desk yesterday.', wrongWord: 'were', accepted: ['was'], hint: 'yesterday 表示过去。nothing 按单数处理。', note: 'were → was。nothing 在这里搭配 was。' },
      { id: 'g19', topic: '区分人和东西', type: 'blank', ask: '冰箱是空的。填上合适的词。', quote: 'There is ___ in the fridge.', accepted: ['nothing'], hint: '这里说的是没有东西。', note: 'There is nothing in the fridge. nothing 表示“什么东西都没有”。' },
      { id: 'g20', topic: 'no one 的拼写', type: 'wordCorrection', ask: '点出拼错的地方，填正确写法。', quote: 'Noone was at the bus stop.', wrongWord: 'noone', accepted: ['no one'], hint: '检查句首。正确的写法分成两个词。', note: 'Noone → No one。no 和 one 分开写。' },
      { id: 'g21', topic: '过去用 was', type: 'blank', ask: '用括号里的动词填空。', quote: 'Nobody ___ (be) in the park yesterday.', accepted: ['was'], hint: 'Nobody 按单数处理，yesterday 表示过去。', note: 'Nobody was in the park yesterday. 单数主语用过去式 was。' },
      { id: 'g22', topic: '现在用 is', type: 'wordCorrection', ask: '点出错词，只填改好的词。', quote: 'Nobody are here now.', wrongWord: 'are', accepted: ['is'], hint: 'Nobody 按单数处理。now 表示现在。', note: 'are → is。Nobody 搭配 is。' },
      { id: 'g23', topic: '普通动词的三单', type: 'blank', ask: '用一般现在时填空。', quote: 'No one ___ (want) to leave.', accepted: ['wants'], hint: 'No one 按第三人称单数处理。', note: 'No one wants to leave. want 加 -s。' },
      { id: 'g24', topic: 'can 后用原形', type: 'wordCorrection', ask: '点出错词，只填改好的词。', quote: 'Nobody can sees the sign.', wrongWord: 'sees', accepted: ['see'], hint: '先找 can，再看它后面的词。', note: 'sees → see。can 后用原形。' },
      { id: 'g25', topic: '把词块排成一句话', type: 'order', ask: '点击词块，拼出“我包里什么也没有”。', tokens: ['in my bag.', 'nothing', 'There is'], correct: [2, 1, 0], hint: '先用 There is nothing，再接上地点。', note: 'There is nothing in my bag. 最后用 in my bag 说明地点。' },
      { id: 'g26', topic: '换条件再判断', type: 'blank', ask: '没有人用这把钥匙。用一般现在时填空。', quote: 'Nobody ___ (use) this key.', accepted: ['uses'], hint: '只有一个普通动词，主语是 Nobody。', note: 'Nobody uses this key. 在一般现在时里，use 的第三人称单数是 uses。' },
      { id: 'g27', topic: '加了 can，动词怎么变？', type: 'blank', ask: '没有人能用这把钥匙。填出 use 的正确形式。', quote: 'Nobody can ___ (use) this key.', accepted: ['use'], hint: '找找空格前面的 can。', note: 'can 后用 use 原形。' },
      { id: 'g28', topic: '什么事也没发生', type: 'blank', ask: '什么事也没发生。填上合适的词。', quote: '___ happened.', accepted: ['nothing'], hint: '这里说的是“事情”。', note: 'Nothing happened. nothing 也可以表示“什么事都没有”。' },
      { id: 'g29', topic: '电话里的是人还是东西？', type: 'wordCorrection', ask: '没有人打电话。点出用错的词，再改好。', quote: 'Nothing called me.', wrongWord: 'nothing', accepted: ['nobody', 'no one'], hint: '在这里，打电话的是人。', note: 'Nobody 和 No one 都表示“没有人”。' },
      { id: 'g30', topic: '换成昨天', type: 'blank', ask: '昨天书架上什么都没有。填 is 或 was。', quote: 'There ___ nothing on the shelf yesterday.', accepted: ['was'], hint: '看到 yesterday，想一想用哪个过去式。', note: 'yesterday 表示过去，nothing 搭配 was。' },
      { id: 'g31', topic: '普通动词加 -s', type: 'wordCorrection', ask: '没有人喜欢这首歌。点出错词，只填改好的词。', quote: 'Nobody like this song.', wrongWord: 'like', accepted: ['likes'], hint: '这是一般现在时，Nobody 按单数处理。', note: 'like → likes。这里用第三人称单数。' },
      { id: 'g32', topic: '普通动词加 -es', type: 'wordCorrection', ask: '在这里没人看电视。点出错词，只填改好的词。', quote: 'No one watch TV here.', wrongWord: 'watch', accepted: ['watches'], hint: 'watch 以 ch 结尾，变第三人称单数时加 -es。', note: 'watch → watches。No one 按单数处理。' },
      { id: 'g33', topic: 'can 后的 be', type: 'wordCorrection', ask: '没有人能同时待在两个地方。点出错词，只填改好的词。', quote: 'No one can is in two places at once.', wrongWord: 'is', accepted: ['be'], hint: '找找 can。哪个词是 is 的原形？', note: 'is → be。can 后连 be 动词也用原形。' },
      ...unit6ExtraGrammarQuestions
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
