'use strict';

// Original practice dialogues use familiar school, safety and art topics.
const quickScenarios = {
  reply: [
    {
      lines: [['Amy', 'Did you bring your helmet today?'], ['Ben', '{1} It’s in my bag.']],
      options: ['After school.', 'Yes, I did.', 'On the bike path.'], answers: [1],
      hint: '先看问句开头的 Did you，再看下句说头盔在包里。',
      reasons: ['Did you…? 问有没有带头盔。它在包里，所以用 Yes, I did.']
    },
    {
      lines: [['Leo', 'Where did you ride your bike?'], ['Mia', '{1} The bike path there was wide.']],
      options: ['In the park.', 'On Sunday morning.', 'Yes, I did.'], answers: [0],
      hint: '问句里有 Where，你要补的是一个地点。',
      reasons: ['Where 问地点。In the park 交代了骑车的地点。']
    },
    {
      lines: [['Mia', 'Does the cart have four wheels?'], ['Leo', '{1} It has only two.']],
      options: ['Because it can carry things.', 'Yes, it does.', 'No, it doesn’t.'], answers: [2],
      hint: '看答句的 only two，再对照问句的 four wheels。',
      reasons: ['Does…? 问小车是否有四个轮子。只有两个，所以答 No, it doesn’t.']
    },
    {
      lines: [['Ben', 'Why did you wear a helmet?'], ['Amy', '{1}']],
      options: ['Yes, I did.', 'Because it protects my head.', 'I got it last week.'], answers: [1],
      hint: 'Why 要的是一个原因。哪一句说了戴它的理由？',
      reasons: ['Why 问原因。Because 后面的句子解释了戴头盔的理由。']
    }
  ],
  ask: [
    {
      lines: [['Mia', '{1}'], ['Ben', 'Yes, it was. We had to push together.']],
      options: ['Where was the box?', 'Why was the box heavy?', 'Was the box heavy?'], answers: [2],
      hint: '答句有 Yes, it was.，先找能用 Yes 或 No 回答的问句。',
      reasons: ['Yes, it was. 对应 Was it…?。后一句说两人一起推，跟箱子重也接得上。']
    },
    {
      lines: [['Amy', '{1}'], ['Leo', 'After school. The art room was still open.']],
      options: ['When did you go to the art room?', 'Where did you go after school?', 'Did you go to the art room?'], answers: [0],
      hint: '先看答语第一句 After school，它给的是时间。',
      reasons: ['After school 是时间，对应 When。后一句也接上了美术教室的话题。']
    },
    {
      lines: [['Leo', '{1}'], ['Amy', 'No, I didn’t. I took the bus instead.']],
      options: ['How did you come to school?', 'Did you walk to school?', 'Did you take the bus to school?'], answers: [1],
      hint: 'No, I didn’t. 后面还说她改乘了公交。两句要一起看。',
      reasons: ['前半句要求 Did 开头的问句。后半句说她乘公交，所以否定的是走路来学校。']
    },
    {
      lines: [['Ben', '{1}'], ['Mia', 'By bus. My brother went with me.']],
      options: ['Who went with you?', 'When did you get to the park?', 'How did you get to the park?'], answers: [2],
      hint: '先用 By bus 判断问题要的是哪类信息。',
      reasons: ['By bus 交代的是出行方式，所以用 How 提问。']
    }
  ]
};

const joinedScenario = {
  lines: [
    ['Mia', 'Hi, Ben! {1}'],
    ['Ben', 'Yes, I did. It’s in my bag.'],
    ['Mia', '{2}'],
    ['Ben', 'At the park near our school.'],
    ['Mia', 'Did you ride there alone?'],
    ['Ben', '{3} My sister came with me.'],
    ['Mia', '{4}'],
    ['Ben', 'We rode slowly and followed the signs.'],
    ['Mia', 'Why did you ride slowly?'],
    ['Ben', '{5}']
  ],
  options: [
    'Where did you ride?', 'Because there were lots of people on the path.',
    'When did you get to the park?', 'What did you do to stay safe?',
    'No, I didn’t.', 'Did you bring your helmet?'
  ],
  answers: [5, 0, 4, 3, 1],
  reasons: [
    'Yes, I did. 回答 Did 开头的一般疑问句，后面 it 指头盔。',
    'At the park 给的是地点，往回找 Where 开头的问句。',
    '姐姐一起去了，所以不是一个人骑车。Did you…? 的否定答语用 No, I didn’t.',
    '骑慢一点、遵守标志都是做过的事。What did you do…? 问采取了什么做法。',
    '上一句用 Why 问原因。Because 后面给出了骑得慢的理由。'
  ]
};
