'use strict';

function textbookCard(unit, key, page, title, lines, options, answer, reason) {
  return {
    id: 'spiral-u' + unit + '-book-' + key, unit, title, lines, options, answers: [answer], reasons: [reason],
    source: '课文原句', detail: '课本第 ' + page + ' 页 · 正确选项为原句',
    reference: '../books/?book=english#p' + page
  };
}

function writtenCard(unit, key, title, lines, options, answers, reasons) {
  return { id: 'spiral-u' + unit + '-' + key, unit, title, lines, options, answers, reasons, source: '自编变式' };
}

function paperCard(unit, title, detail, reference, lines, options, answers, reasons, source = '试卷改编') {
  return { id: 'spiral-u' + unit + '-paper', unit, title, detail, reference, lines, options, answers, reasons, source };
}

// In each textbook card the correct English choice is verbatim. The surrounding cues are practice prompts.
const spiralTextbook = [
  [
    textbookCard(1, 'move', 4, '读明信片 · 找到搬家地点', [['问讯员', 'Where did Rongrong’s family move to?'], ['Rongrong', '{1}']],
      ['I went there last Friday.', 'We moved here to Shenzhen yesterday.', 'My parents work on Sundays.'], 1, 'Where 问地方。move to Shenzhen 是搬到深圳，yesterday 交代搬家时间。'),
    textbookCard(1, 'band', 7, '看看新学校 · 校乐队', [['问讯员', 'What did you do last week?'], ['学生', '{1}']],
      ['I joined the school band last week.', 'Yes, I did.', 'Next to the school hall.'], 0, 'What did you do 问做了什么。joined the school band 表示参加了学校乐队。'),
    textbookCard(1, 'parents', 4, '读明信片 · 新工作', [['问讯员', 'Why did your family move to Shenzhen?'], ['Rongrong', '{1}']],
      ['At the end of January.', 'To a small town.', 'My parents have new jobs here.'], 2, 'Why 问原因。new jobs 是新工作，回答了为什么搬。'),
    textbookCard(1, 'first-day', 3, '上学路上 · 第一天', [['问讯员', 'What did you do yesterday?'], ['学生', '{1}']],
      ['I met my new neighbours last month.', 'Yesterday, I went to my new school for the first time.', 'Yes, I was there.'], 1, '找 yesterday 对应的动作。went to my new school 是去了新学校。')
  ],
  [
    textbookCard(2, 'material', 15, '美术展厅 · 再生艺术', [['问讯员', 'What do artists make recycled art from?'], ['讲解员', '{1}']],
      ['Artists work in different places.', 'Yes, they do.', 'Artists make recycled art from old things.'], 2, 'What … from 问用什么材料。from old things 表示用旧物制作。'),
    textbookCard(2, 'guess', 19, '看画猜人 · 画马的画家', [['同学', 'He was a Chinese artist. He painted horses. Who is he?'], ['同学', '{1}']],
      ['Is he Xu Beihong?', 'Does he like flowers?', 'Where did he paint?'], 0, 'Who is he 要猜人物。猜到人名后，可以用 Is he …? 向同学确认。'),
    textbookCard(2, 'styles', 16, '美术展厅 · 画家的风格', [['同学', 'Do all painters have the same style?'], ['讲解员', 'No. {1}']],
      ['There are two pictures here.', 'Painters have their own styles.', 'Yes, they do.'], 1, 'Do 开头先用 No 回答。have their own styles 说明不同画家各有风格。'),
    textbookCard(2, 'vincent', 19, '看画猜人 · 画花的画家', [['同学', 'What did Vincent van Gogh paint?'], ['讲解员', '{1}']],
      ['He was a Chinese artist.', 'In the art room.', 'He painted flowers in bright colours.'], 2, 'What did … paint 问画了什么。painted flowers 作答，in bright colours 说明所用颜色。')
  ],
  [
    textbookCard(3, 'ride', 31, '地铁站 · 问乘车步骤', [['乘客', '{1}'], ['问讯员', 'Let me show you! First, find the right place.']], 
      ['Are you on the train now?', 'How do you take the underground?', 'Where is my station?'], 1, 'Let me show you 表示愿意演示做法。How 问怎么做，适合引出步骤。'),
    textbookCard(3, 'line', 31, '地铁站 · 第二步', [['乘客', 'I found the right place. What should I do next?'], ['问讯员', '{1}']],
      ['First, find the right place.', 'Yes, you can.', 'Next, wait for the train behind the yellow line.'], 2, 'What should I do next 问接下来做什么。Next 对应第二步，behind 表示在……后面。'),
    textbookCard(3, 'ambulance', 28, '读校园新闻 · 谁帮了忙', [['同学', 'What did Xu Li do to help Wang Hao?'], ['同学', '{1}']],
      ['Xu Li, a friend of Wang Hao, called an ambulance.', 'No, he didn’t.', 'At the skatepark.'], 0, 'What did Xu Li do 问做了什么。called an ambulance 表示叫了救护车。'),
    textbookCard(3, 'swim', 27, '读游泳须知 · 第一步', [['同学', 'What should I put on first?'], ['同学', '{1}']],
      ['Next, do warm-up exercises.', 'First, put on your swimsuit and swimming cap.', 'Yes, you should.'], 1, 'What 问穿戴什么，first 指第一步。读清 swimsuit 和 swimming cap。')
  ],
  [
    textbookCard(4, 'train', 43, '交通展 · 比一比速度', [['问讯员', 'What is slower than a plane?'], ['同学', '{1}']],
      ['Yes, a plane is fast.', 'A plane leaves on Friday.', 'A train is slower than a plane.'], 2, 'What 问哪种交通工具。slower than 用来比较谁更慢。'),
    textbookCard(4, 'youngest', 43, '家庭照片 · 找出最小的', [['同学', 'Who is the youngest in your family?'], ['同学', '{1}']],
      ['I have an older sister.', 'I am the youngest in my family.', 'Yes, I am.'], 1, 'Who 问谁。the youngest 指年龄最小的人，答语直接告诉我们是谁。'),
    textbookCard(4, 'force', 40, '科学馆 · 力有什么用', [['同学', 'What can a force do to an object?'], ['讲解员', '{1}']],
      ['A force can make something move.', 'The box is under the table.', 'No, it can’t.'], 0, 'What can … do 问能做到什么。make something move 意思是让物体动起来。'),
    textbookCard(4, 'big', 40, '科学馆 · 小力和大力', [['同学', 'What happens when we use a big force to throw a ball?'], ['讲解员', '{1}']],
      ['The ball does not go very far.', 'It is in the box.', 'When we use a big force, it goes a long way.'], 2, 'What happens 问结果。a long way 说的是球飞出去很远。')
  ],
  [
    textbookCard(5, 'run', 55, '运动会 · 两人比速度', [['同学', 'How does Eddie run compared with Peter?'], ['同学', '{1}']],
      ['Eddie runs more slowly than Peter.', 'It starts at two o’clock.', 'Yes, he does.'], 0, 'How 问跑得怎么样。more slowly than 表示比……跑得更慢。'),
    textbookCard(5, 'slowest', 55, '运动会 · 三人比速度', [['同学', 'Who runs the most slowly of the three?'], ['同学', '{1}']],
      ['Peter comes to school early.', 'Yes, Mark does.', 'Mark runs the most slowly of the three.'], 2, 'Who 问谁。of the three 表示比较三个人，the most slowly 指最慢。'),
    textbookCard(5, 'lever', 52, '发明馆 · 找一种杠杆', [['讲解员', 'Can you give an example of a lever?'], ['同学', 'Yes. {1}']],
      ['I can open the door.', 'A bottle opener is a lever.', 'It is next to the door.'], 1, '先回应 Can，再举一个例子。bottle opener 是开瓶器。'),
    textbookCard(5, 'use', 52, '发明馆 · 简单机械', [['同学', 'How do simple machines help us?'], ['讲解员', '{1}']],
      ['They are over there.', 'They make our lives easier, and we use them every day.', 'Yes, they do.'], 1, 'How 问如何帮助我们。make our lives easier 表示让生活更方便。')
  ]
];

const spiralWritten = [
  [
    writtenCard(1, 'new-neighbourhood', '搬家问讯站 · 新邻居', [
      ['Tina', 'I moved to this street last month.'], ['Mia', '{1}'], ['Tina', 'Because my mum got a job here.'],
      ['Mia', 'Did you meet your neighbours on the first day?'], ['Tina', '{2} They came to say hello.'],
      ['Mia', '{3}'], ['Tina', 'We made a snowman in the park.'],
      ['Mia', 'Were you lonely after school yesterday?'], ['Tina', '{4} I played with the boy next door.']
    ], ['Did your mum work yesterday?', 'What did you do together?', 'No, I wasn’t.', 'Why did you move here?', 'Yes, I did.'],
    [3, 4, 1, 2], ['Because 后面说原因，往上找 Why。', 'Did you…? 用 did 作简答。邻居主动来打招呼，表示碰过面。',
      '答句用 made a snowman 交代活动，问句要问做了什么。', 'Were you…? 换成 I 后用 was。后面有人陪她玩，所以用否定。']),
    writtenCard(1, 'new-school', '学校问讯站 · 转学登记', [
      ['Ben', 'My first day at the new school was busy.'], ['Lily', '{1}'], ['Ben', 'Last Monday.'],
      ['Lily', 'Did you join the school band?'], ['Ben', '{2} I joined the volleyball team.'],
      ['Lily', '{3}'], ['Ben', 'In the gym behind the school hall.'],
      ['Lily', 'How did you keep in touch with your old friends?'], ['Ben', '{4}'],
      ['Lily', '{5}'], ['Ben', 'Yes, I did. I was happy about it.']
    ], ['Where did you practise volleyball?', 'No, I didn’t.', 'Did you make a new friend?', 'I wrote postcards to them.',
      'When did you go to the school for the first time?', 'Why did you leave your old school?'],
    [4, 1, 0, 3, 2], ['Last Monday 是时间，对应 When did…?', '后一句说参加的是排球队。问的是校乐队，所以是否定。',
      'In the gym 给地点，用 Where 提问。', 'How 问方式。写明信片是保持联系的办法。', 'Yes, I did 前面接 Did you…?，句意也要能接上。'])
  ],
  [
    writtenCard(2, 'art-room', '美术问讯站 · 旧瓶新用', [
      ['Leo', 'Look at our recycled art!'], ['Eva', '{1}'], ['Leo', 'Two old bottles and some paper.'],
      ['Eva', 'Did you use a paintbrush?'], ['Leo', '{2} I used a piece of sponge.'],
      ['Eva', '{3}'], ['Leo', 'Because I wanted to make a gift for my dad.'],
      ['Eva', 'Where will you put it before Dad comes home?'], ['Leo', '{4}']
    ], ['I’ll hide it in my desk.', 'Why did you make it?', 'No, I didn’t.', 'What did you use to make it?', 'Do you want to buy a gift?'],
    [3, 2, 1, 0], ['旧瓶和纸是材料，所以问 What did you use。', '用了海绵，回答画笔这个问题要用 No, I didn’t。',
      'Because 提醒我们找 Why 开头的问句。', 'Where 问放在哪里。in my desk 是地点。']),
    writtenCard(2, 'ink-exhibition', '美术问讯站 · 水墨展', [
      ['Guide', 'Welcome to the school art show.'], ['Amy', 'Is that an oil painting?'], ['Guide', '{1} It’s an ink painting.'],
      ['Amy', '{2}'], ['Guide', 'The girl by the window painted it.'],
      ['Amy', 'What did she paint?'], ['Guide', '{3}'],
      ['Amy', '{4}'], ['Guide', 'Because she likes watching them fly over the river.'],
      ['Amy', 'Can I see more of her work today?'], ['Guide', '{5} There are two more paintings in the next room.']
    ], ['She painted some birds.', 'No, it isn’t.', 'Yes, you can.', 'Why did she paint birds?', 'Who painted it?',
      'When did the show open?'],
    [1, 4, 0, 3, 2], ['Is that…? 简答用 it is 或 it isn’t。后一句说是水墨画。',
      'The girl by the window 是人，对应 Who。', 'What did she paint 问画了什么，some birds 回答了这个问题。',
      '后面用 Because 给原因，them 指前面说的鸟。', 'Can I…? 对对方说 Yes, you can。next room 也提供了线索。'])
  ],
  [
    writtenCard(3, 'helmet-check', '安全问讯站 · 骑行准备', [
      ['Cal', 'I’m going to the skatepark with Jo.'], ['Mum', '{1}'], ['Cal', 'Yes, I did. It’s in my bag.'],
      ['Cal', 'Why do we need pads too?'], ['Mum', '{2}'],
      ['Mum', '{3}'], ['Cal', 'At the bike shop next to the park.'],
      ['Cal', 'Should I check my helmet before we leave?'], ['Mum', '{4}']
    ], ['Where did you get your pads?', 'Because they help protect your knees and elbows.', 'Did you pack your helmet?',
      'Yes, you should. Make sure it fits.', 'Can Jo ride a bike?'],
    [2, 1, 0, 3], ['Yes, I did 需要 Did 问句。It 指安全帽。', 'Why 问为什么，Because 后面说护具的作用。',
      'At the bike shop 是地点，答 Where。', 'Should I…? 回应时换成 you should。fits 表示尺寸合适。']),
    writtenCard(3, 'station-guide', '安全问讯站 · 地铁咨询', [
      ['Visitor', 'I’ve never taken this train before.'], ['Visitor', '{1}'], ['Guide', 'Behind the yellow line, please.'],
      ['Visitor', '{2}'], ['Guide', 'No, don’t get on yet. Let the people get off first.'],
      ['Visitor', 'What do I do when the doors are closing?'], ['Guide', '{3}'],
      ['Visitor', '{4}'], ['Guide', 'Because the driver needs to close the doors safely.'],
      ['Visitor', 'Is the next train far away?'], ['Guide', '{5} It will be here in two minutes.']
    ], ['Can I get on now?', 'No, it isn’t.', 'Wait for the next train.', 'Why can’t I hold the doors open?',
      'Where should I wait?', 'Who is on the train?'],
    [4, 0, 2, 3, 1], ['Behind the yellow line 交代地点，用 Where。', 'No 和 don’t get on 都在回应能否上车。',
      'What do I do 问怎么处理。选项要说一个动作。', 'Because 解释为什么，对应 Why。', 'Is the next train…? 用 it 回指这班车。两分钟说明很快会来。'])
  ],
  [
    writtenCard(4, 'push-or-pull', '力与运动问讯站 · 移箱测试', [
      ['Nina', 'The blue box is heavy. We need to move it.'], ['Dan', '{1}'], ['Nina', 'No, I can’t move it by myself.'],
      ['Dan', 'Which box should we move first?'], ['Nina', '{2} Then the blue one.'],
      ['Dan', '{3}'], ['Nina', 'Because it’s lighter than the blue one.'],
      ['Dan', 'Did you push both boxes yesterday?'], ['Nina', '{4} I pulled them with a rope.']
    ], ['Can you move the blue box by yourself?', 'No, I didn’t.', 'The red one.', 'Why is the red box easier to move?',
      'Do you like the colour blue?'],
    [0, 2, 3, 1], ['No, I can’t 对应 Can you…?，by myself 也提示问的是能不能独自挪动。',
      'Which box 要从箱子中选一个。', 'Because 引出原因，lighter than 解释为什么更容易挪。', 'Did you push…? 问上次用的是推还是拉。后面说拉，所以用否定。']),
    writtenCard(4, 'ramp-race', '力与运动问讯站 · 小车赛', [
      ['Jo', 'Let’s compare three toy cars.'], ['Ari', '{1}'], ['Jo', 'The green car moved the fastest.'],
      ['Ari', 'Did the red car move faster than the blue car?'], ['Jo', '{2} The blue car came second.'],
      ['Ari', '{3}'], ['Jo', 'Because I gave it a bigger push.'],
      ['Ari', 'How far did the green car go?'], ['Jo', '{4}'],
      ['Ari', '{5}'], ['Jo', 'Yes, it is. Look at the number under it.']
    ], ['About two metres.', 'Which car moved the fastest?', 'Is the green car number three?', 'No, it didn’t.',
      'Why did the green car go so fast?', 'Where are the cars now?'],
    [1, 3, 4, 0, 2], ['答句给了绿色小车，问句要问哪一辆。', 'Did 开头，简答也用 did。绿车第一，蓝车第二，红车没蓝车快。',
      'Because + bigger push 说明绿车快的原因。', 'How far 问距离。About two metres 给距离。', 'Yes, it is 回应 Is…?，后面的 number 提示在确认车号。'])
  ],
  [
    writtenCard(5, 'machine-stall', '发明问讯站 · 用车运书', [
      ['Bo', 'We need to take these books upstairs.'], ['May', '{1}'], ['Bo', 'Yes, there is. It’s by the door.'],
      ['May', 'Why is a cart useful here?'], ['Bo', '{2}'],
      ['May', '{3}'], ['Bo', 'Four. One at each corner.'],
      ['May', 'Can we push it up the stairs?'], ['Bo', '{4} Let’s use the ramp.']
    ], ['How many wheels does it have?', 'Because it helps us carry the books more easily.', 'Where is the ramp?',
      'No, we can’t.', 'Is there a cart we can use?'],
    [4, 1, 0, 3], ['Yes, there is 回答 Is there…?。it 指推车。', 'Why 问原因。carry the books more easily 表示搬书更省力。',
      'Four 是数量。How many 后接复数 wheels。', 'Can we…? 用 we can’t 简答。改用坡道也提示不能从楼梯上推。']),
    writtenCard(5, 'museum-show', '发明问讯站 · 科技馆演示', [
      ['Nora', 'There are three clocks in this room.'], ['Guide', '{1}'],
      ['Nora', 'This small clock rings the most loudly.'],
      ['Nora', 'Does the big clock ring at noon?'], ['Guide', '{2} Its bell only rings at nine.'],
      ['Nora', '{3}'], ['Guide', 'By turning this small wheel on the back.'],
      ['Nora', 'Why does this clock have two hands?'], ['Guide', '{4}'],
      ['Nora', '{5}'], ['Guide', 'Yes, you can. Just press the button beside it.']
    ], ['Because they show the hours and the minutes.', 'How do you set the time?', 'No, it doesn’t.',
      'Can I listen to the clock now?', 'Which clock rings the most loudly?', 'Who made the clocks?'],
    [4, 2, 1, 0, 3], ['答句指出是哪一个钟并比较响度，问句用 Which clock。', 'Does 开头要用 does/doesn’t 回应。只在九点响，中午不响。',
      'By turning… 说明操作方法，往前找 How。', 'Why 问原因。这里用 Because 说时针和分针的作用。',
      'Yes, you can 对应 Can I…?。后句告诉对方按按钮就能听。'])
  ]
];

// U1, U2 and U4 are rewritten for on-screen practice. The linked papers are the sources.
// U3 preserves the classroom paper's wording and A–E order. U5 uses the original scan.
const spiralPapers = [
  paperCard(1, '卷题练习 · 初到新城市', '教习网 U1 单元素养培优卷 · 第八题',
    'https://jx.panqjy.cn/doc-18831434.html', [
      ['Amy', 'Congratulations on the move, Tina!'], ['Tina', 'Thanks! {1}'],
      ['Amy', 'I’ve heard Xiamen is lovely. {2}'], ['Tina', 'Mum found a job there and the local services were better.'],
      ['Amy', '{3}'], ['Tina', 'So far it’s great. I like my classmates and I’m in the music club.'],
      ['Amy', '{4}'], ['Tina', 'We played volleyball by the sea.'],
      ['Amy', '{5}'], ['Tina', 'I missed my old friends at first. Now I’m happy.']
    ], ['What’s school like there?', 'What made your family decide to move?', 'How did you feel at the beginning?',
      'Our new home is in Xiamen.', 'What did you do with your new classmates?'],
    [3, 1, 0, 4, 2], ['下一句点名厦门，先交代搬到哪里。', '下一句给出工作和服务两个原因，上句要问搬家的原因。',
      '答句说到同学和社团，回应对学校生活的提问。', '打排球是活动，上句问和新同学做了什么。', 'at first 和 now 对比前后感受，上一句要问刚去时的感觉。']),
  paperCard(2, '卷题练习 · 和同学聊艺术', '二一教育 六年级上期中综合素养练 · 第 36–40 题',
    'https://zy.21cnjy.com/27061220#:~:text=Amy%E5%92%8CTom%E6%AD%A3%E5%9C%A8%E8%AE%A8%E8%AE%BA%E8%89%BA%E6%9C%AF', [
      ['Amy', 'Of all the art in this show, what do you like most?'], ['Tom', '{1} I like the way the artist uses black ink.'],
      ['Amy', 'Can you name a painter from China?'], ['Tom', 'Yes. {2} His pictures of horses are my favourites.'],
      ['Amy', 'What makes people want to paint?'], ['Tom', '{3}'], ['Amy', 'I think so too. {4}'],
      ['Tom', 'That’s true. You don’t need special training to start.'],
      ['Amy', 'So could a beginner make something, too?'], ['Tom', '{5} A leaf or a stone can give you an idea.']
    ], ['Ink paintings are my favourites.', 'They want to share how they feel and what they see.',
      'Xu Beihong is one example.', 'Yes. Everybody can try making art.', 'A painting can move people deeply.'],
    [0, 2, 1, 4, 3], ['What … like most 问最喜欢哪一种。下句的 ink 提供线索。',
      'Can you name…? 先回应 Yes，再给具体画家的名字。', 'What makes people want to … 是在问动机，谈艺术家想表达什么。',
      '空格前后都是在表示赞同，中间需要一句关于艺术作用的看法。', 'Could …? 先确认可以，再看后面的材料例子。']),
  paperCard(3, '单元测试原题 · 安全社团', '工作台《六年级英语第三单元测试》 · 第 6–10 题',
    'https://yuan17377374946-cpu.github.io/honghao-english-learning/hongren-unit3-test/', [
      ['Amy', "Hi, Ben! You weren't at the Safety Club yesterday."], ['Ben', 'I went cycling in the park with my dad.'],
      ['Amy', 'Why did you wear a helmet?'], ['Ben', "{1} It wasn't too big or too small."],
      ['Amy', '{2}'], ['Ben', 'We rode on the bike path, away from cars.'],
      ['Amy', '{3}'], ['Ben', 'We checked our bikes and warmed up first.'],
      ['Amy', 'Who did you meet there?'], ['Ben', '{4} They taught us how to ride safely.'],
      ['Amy', "That's great! {5}"], ['Ben', 'I felt happy. Now I want to share the tips with our club.'],
      ['Amy', "Good idea! Let's do that today."]
    ], ['What did you do before cycling?', 'I met two club helpers.', 'How did you feel about the trip?',
      'Because it can protect my head.', 'Where did you ride your bikes?'],
    [3, 4, 0, 1, 2], ['Why 问戴头盔的原因，Because 后面解释它保护头部。', 'bike path 是地点，找 Where。',
      'checked 和 warmed up 都是骑车前的动作。What did you do 问做了什么。', 'Who 问遇到谁。空后的 They 指前面提到的两名小助手。',
      'I felt happy 表达感受，找 How did you feel。'], '工作台试卷原题'),
  paperCard(4, '卷题练习 · 公园里的力', '二一教育 U4 单元综合素养练 · 第九题',
    'https://zy.21cnjy.com/26435708#:~:text=%E5%85%B8%E5%85%B8%E5%9C%A8%E5%BE%AE%E4%BF%A1', [
      ['Teacher', 'What was interesting about your day, Diandian?'], ['Diandian', '{1}'],
      ['Teacher', 'Where did you see those forces?'], ['Diandian', '{2} There was a box, so I tried to push it.'],
      ['Teacher', 'Could you move it with a small push?'], ['Diandian', 'No. {3} I had to push really hard.'],
      ['Teacher', 'Did you try pulling anything?'], ['Diandian', 'Yes, I pulled my sister’s bag. {4} A little pull was enough.'],
      ['Teacher', 'What else did you see?'], ['Diandian', 'A tortoise. {5}']
    ], ['The box was quite heavy.', 'I noticed pushes and pulls in lots of places.',
      'It walked much more slowly than I did.', 'The bag wasn’t hard to pull.', 'One place was the park.'],
    [1, 4, 0, 3, 2], ['下一句的 those forces 指这空说的推力和拉力。', 'Where 问地点，park 回应在哪里。',
      'Could you…? 先用 No 回答。这里解释箱子太重，一点力推不动。', 'A little pull was enough 说明包很容易拉动。',
      '空前的 A tortoise 是新提到的事物，it 回指乌龟，并交代观察到它爬得慢。']),
  {
    id: 'spiral-u5-paper', unit: 5, title: '《好卷》A 卷原题 · 平遥古城',
    source: '《好卷》原题', detail: 'U5 A 卷第十题 · 打开原卷',
    reference: '../unit5-paper/?paper=A&section=10',
    scans: [[21, 705, 631, 1021, 713], [22, 44, 36, 359, 419]],
    options: [
      'Because people used carts everywhere to carry heavy things.',
      'They made getting water from deep wells much easier.',
      'What about inventions that helped with water here?',
      'What do you think is the most useful invention in the old city?',
      'They helped people move heavy carts up the hills easily.'
    ],
    answers: [3, 0, 4, 2, 1],
    reasons: [
      'I think 引出 Lily 的观点。上一句需要问她认为哪种发明最有用。',
      'Why do you say that? 问原因。这里用 Because 说明人们用推车搬重物。',
      '前面说倾斜的路，后面谈坡道。正确句子交代坡道如何让人把推车送上坡。',
      '下一句介绍水车。上一句需要把话题转到与水有关的发明上。',
      '前面提到辘轳井，这里要接它怎么让人更容易从深井打水。'
    ]
  }
];

// Round-robin by unit. Stagger the paper cards so they are spread across the review.
const spiralByUnit = spiralTextbook.map((book, index) => {
  const written = spiralWritten[index];
  const paper = spiralPapers[index];
  const order = [book[0], written[0], book[1], written[1], book[2], book[3]];
  order.splice(1 + index, 0, paper);
  return order;
});
const spiralCards = spiralByUnit[0].flatMap((_, index) => spiralByUnit.map((unit) => unit[index]));
