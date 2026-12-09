'use strict';

// Original practice prompts based on the U1–U5 vocabulary and course notes.
const englishDailyQuestions = [
  [
    ['u1-ago-form', 'past', 'fill', 'We ___ (move) here two weeks ago.', 'moved', 'two weeks ago 表示“两周前”。事情发生在过去，move 加 d。'],
    ['u1-friends', 'friends', 'choice', 'I was new at school. Joining the football club helped me ___.', ['make new friends', 'throw snowballs', 'go ice skating'], '加入学校社团以后认识了新朋友。make new friends 意思是“交新朋友”。'],
    ['u1-neighbours', 'wh-question', 'listen', 'Who did you meet after you moved here?', ['I met my new neighbours.', 'I moved here on Monday.', 'I moved to Shenzhen.'], 'Who 问“谁”。选出说出遇见了谁的答语。'],
    ['u1-past-did', 'past', 'choice', 'Did you ___ the neighbours yesterday?', ['meet', 'met', 'meets'], 'Did 已经表示过去，后面的动词用原形 meet。'],
    ['u1-friends-fill', 'friends', 'fill', 'I hope to make new f___ at my new school. （填完整单词）', 'friends', 'make new friends 表示“交新朋友”。new friends 是复数，结尾有 s。'],
    ['u1-when', 'wh-question', 'dialogue', 'A: ___\nB: We moved here in August.', ['When did you move here?', 'Who moved here with you?', 'Where did you move?'], 'in August 是时间，所以选 When 开头的问句。'],
    ['u1-postcard', 'postcard', 'fill', 'I wrote a short message and put a stamp on the p___. （填完整单词）', 'postcard', '能写简短留言、贴邮票的是明信片，拼作 postcard。']
  ],
  [
    ['u2-brush', 'art-words', 'fill', 'She used a p___ to paint the sky. （填完整单词）', 'paintbrush', '画天空要用画笔。paintbrush 由 paint 和 brush 组成。'],
    ['u2-artist', 'article', 'choice', 'She is ___ artist. She paints pictures for a living.', ['an', 'a', 'some'], 'artist 开头是元音音素，单数名词 artist 前用 an。'],
    ['u2-what', 'wh-question', 'listen', 'What did you paint in art class?', ['I painted a horse.', 'I painted it on Friday.', 'I painted it in the classroom.'], 'What 问“画了什么”。I painted a horse 直接说出了画的内容。'],
    ['u2-painting', 'art-words', 'choice', 'Using black ink and a brush, Li made an ___.', ['ink painting', 'oil painting', 'ice sculpture'], 'black ink 是黑墨水，用它画出的是 ink painting（水墨画）。'],
    ['u2-a-brush', 'article', 'fill', 'I need ___ paintbrush. One will be enough.', 'a', 'paintbrush 开头是辅音音素 /p/，表示一支画笔用 a paintbrush。'],
    ['u2-why', 'wh-question', 'dialogue', 'A: Why do you like painting?\nB: ___', ['Because it helps me show my feelings.', 'I paint in the art room.', 'I use a small paintbrush.'], 'Why 问原因。Because 开头的答语说明了喜欢画画的理由。'],
    ['u2-famous', 'famous', 'fill', 'The artist is famous ___ her paintings.', 'for', 'be famous for 表示“因……而出名”。这里说她因自己的画作而出名。']
  ],
  [
    ['u3-should', 'modal', 'fill', 'You should ___ (wear) a helmet at the skatepark.', 'wear', 'should 后面接动词原形 wear，整句说在滑板场应该戴头盔。'],
    ['u3-warm', 'safety-phrase', 'choice', 'Before you start running, you should ___ to get your body ready.', ['warm up', 'get hurt', 'call for help'], 'get your body ready 是让身体做好准备，warm up 表示“热身”。'],
    ['u3-where', 'wh-question', 'listen', 'Where did Tom get hurt?', ['At the skatepark.', 'Yesterday afternoon.', 'His arm.'], 'Where 问地点，At the skatepark 表示“在滑板场”。'],
    ['u3-helmet', 'safety-word', 'fill', 'To protect your head, wear a h___. （填完整单词）', 'helmet', '保护头部要戴头盔，拼作 helmet。'],
    ['u3-modal', 'modal', 'choice', 'You should ___ for help if you cannot get up.', ['call', 'calls', 'called'], 'should 后用动词原形 call。call for help 表示“呼救”。'],
    ['u3-when', 'wh-question', 'dialogue', 'A: When did you check his arm?\nB: ___', ['Just after he fell.', 'At the skatepark.', 'His left arm.'], 'When 问时间。Just after he fell 表示“他摔倒之后马上”。'],
    ['u3-call', 'safety-phrase', 'fill', 'If you need someone to come and help, call ___ help.', 'for', 'call for help 是“呼救、请求援助”的固定搭配，中间用 for。']
  ],
  [
    ['u4-make', 'make', 'fill', 'A push can make the toy car ___ (move).', 'move', 'make + 物品或人 + 动词原形，表示“让……做某事”。这里用 move。'],
    ['u4-pull', 'force', 'choice', 'To open this drawer, move it towards you. ___ it.', ['Pull', 'Push', 'Drop'], 'towards you 表示“朝你这边”。把抽屉向自己这边拉，要用 Pull。'],
    ['u4-which', 'wh-question', 'listen', 'Which box is heavier, the red one or the blue one?', ['The red one is heavier.', 'The red one is under the table.', 'There are two boxes.'], '题目问红箱和蓝箱哪个更重，所以选说明哪个箱子更重的答语。'],
    ['u4-heavier', 'comparison', 'fill', 'This box is ___ (heavy) than that one.', 'heavier', 'than 提示比较。heavy 以辅音字母加 y 结尾，把 y 变 i 再加 er。'],
    ['u4-make-choice', 'make', 'choice', 'A pull can make the toy train ___ towards you.', ['come', 'comes', 'coming'], 'make the toy train 后用动词原形 come，表示“让玩具火车过来”。'],
    ['u4-how', 'wh-question', 'dialogue', 'A: How can I move this chair towards me?\nB: ___', ['You can pull it.', 'It is very light.', 'It is next to the desk.'], 'How 在这里问方法。You can pull it 说明可以怎样移动椅子。'],
    ['u4-push', 'force', 'fill', 'The door opens away from you. P___ it to open it. （填完整单词）', 'push', 'away from you 表示“远离你”。门要向外推，用 push。']
  ],
  [
    ['u5-time-fill', 'past', 'fill', 'Before, many people ___ (walk) to work. Now, they take the bus.', 'walked', 'Before 和 Now 作对比。这里说以前的情况，walk 加 ed。'],
    ['u5-wheel', 'invention-word', 'choice', 'The round parts that help a bicycle move are its ___.', ['wheels', 'boards', 'ramps'], '自行车能滚动的圆形部件是轮子。题干有 parts，用复数 wheels。'],
    ['u5-use', 'wh-question', 'listen', 'What do we use a ramp for?', ['To move things up or down more easily.', 'We use it at the playground.', 'We bought it last Monday.'], 'What do we use … for? 问用途，To move … 回答它能帮助我们做什么。'],
    ['u5-invention', 'invention-word', 'fill', 'The wheel is a useful i___. （填完整单词）', 'invention', '轮子是有用的发明。invention 是名词“发明；发明物”。'],
    ['u5-before', 'past', 'choice', 'Before, people often ___ letters to their friends. Now, many people send messages.', ['wrote', 'write', 'writes'], '前一句说以前的习惯，用过去式 wrote。write 的过去式是不规则变化。'],
    ['u5-where', 'wh-question', 'dialogue', 'A: Where can we find a seesaw?\nB: ___', ['At the playground.', 'Two days ago.', 'It goes up and down.'], 'Where 问地点。At the playground 是“在游乐场”。'],
    ['u5-now', 'present', 'fill', 'Now Lisa usually ___ (take) the bus to school.', 'takes', 'usually 表示经常做的事。Lisa 是第三人称单数，所以 take 加 s。']
  ]
];
