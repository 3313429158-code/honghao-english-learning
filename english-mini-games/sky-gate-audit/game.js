const props = {
  sail:{title:'船帆', states:[['Blue sail','the sail is blue','蓝帆'],['Red sail','the sail is red','红帆']]},
  wind:{title:'风向', states:[['West wind','the wind blows west','向西的风'],['East wind','the wind blows east','向东的风']]},
  sky:{title:'天空', states:[['Misty sky','the sky is misty','有雾'],['Clear sky','the sky is clear','晴朗']]},
  flag:{title:'旗帜', states:[['Gold flag','the boat has a gold flag','金旗'],['Jade flag','the boat has a jade flag','玉旗']]},
  river:{title:'河面', states:[['Rough water','the water is rough','河面不平静'],['Calm water','the water is calm','河面平静']]},
  tide:{title:'潮位', states:[['Low tide','the tide is low','低潮'],['High tide','the tide is high','高潮']]},
  cargo:{title:'货物', states:[['Heavy load','the load is heavy','货物重'],['Light load','the load is light','货物轻']]},
  lane:{title:'航道', states:[['Left lane','the left lane is selected','选了左航道'],['Right lane','the right lane is selected','选了右航道']]},
  tone:{title:'鼓声', states:[['Quiet drum','the drum is quiet','鼓声安静'],['Loud drum','the drum is loud','鼓声响亮']]},
  rope:{title:'船绳', states:[['Loose rope','the rope is loose','船绳松'],['Tight rope','the rope is tight','船绳紧']]},
  moon:{title:'月相', states:[['Crescent moon','the moon is a crescent','弯月'],['Full moon','the moon is full','满月']]},
  cloud:{title:'云层', states:[['Low clouds','the clouds are low','低云'],['High clouds','the clouds are high','高云']]}
};

const rules = {
  if: {
    write:(a) => 'If ' + a + ', launch the boat. Otherwise, hold it.',
    allow:a=>a,
    clue:(a) => 'if 表示“如果”。只核对「' + a + '」这一条，otherwise 引出其他情况。'
  },
  unless: {
    write:(a) => 'Hold the boat unless ' + a + '. If that condition is met, launch it.',
    allow:a=>a,
    clue:(a) => 'unless 表示“除非”。只有「' + a + '」，船才可以走。'
  },
  and: {
    write:(a,b) => 'Launch the boat only when ' + a + ' and ' + b + '. Otherwise, hold it.',
    allow:(a,b)=>a && b,
    clue:(a,b) => 'and 要求两个条件同时成立。「' + a + '」和「' + b + '」缺一项就得拦停。'
  },
  or: {
    write:(a,b) => 'Launch the boat if ' + a + ' or ' + b + ', or both. Otherwise, hold it.',
    allow:(a,b)=>a || b,
    clue:(a,b) => 'or both 表示两条都成立也可以。「' + a + '」或「' + b + '」只要有一条成立就能走。'
  },
  neither: {
    write:(a,b) => 'Look at these two conditions: ' + a + '; ' + b + '. Launch only if neither is true. Otherwise, hold the boat.',
    allow:(a,b)=>!a && !b,
    clue:(a,b) => 'neither 指两条都不成立。「' + a + '」和「' + b + '」都要逐一核对。'
  },
  one: {
    write:(a,b) => 'Launch if exactly one of these conditions is true: ' + a + '; ' + b + '. Hold the boat if both or neither are true.',
    allow:(a,b)=>a !== b,
    clue:(a,b) => 'exactly one 指恰好一个。「' + a + '」和「' + b + '」只成立一条才放行。'
  },
  even: {
    write:(a,b) => 'Even if ' + a + ', hold the boat when ' + b + '. In all other cases, launch it.',
    allow:(_a,b)=>!b,
    clue:(a,b) => 'even if 表示“即使”。「' + a + '」也不能改变后面的规定。只要「' + b + '」就要拦停。'
  }
};

const batches = [
  {name:'石青初航 · if / otherwise',rule:'if',scenes:[
    [['sail',1,'wind',1],['rope',1,'moon',0],['tide',0,'flag',1]],
    [['sky',1,'flag',0],['cloud',1,'river',1],['sail',0,'rope',1]],
    [['wind',1,'cargo',1],['lane',0,'sail',0],['rope',0,'cloud',1]],
    [['river',1,'tone',1],['moon',1,'tide',0],['flag',0,'sky',1]]
  ]},
  {name:'云岸双令 · and / or',rule:'and',scenes:[
    [['flag',1,'wind',1],['rope',1,'cargo',1],['sail',0,'tone',0]],
    [['sky',1,'river',1],['lane',1,'tide',1],['wind',0,'rope',1]],
    [['tone',0,'cloud',1],['tide',0,'river',1],['sky',0,'moon',1]],
    [['sail',1,'cargo',1],['lane',0,'flag',1],['moon',0,'wind',1]]
  ]},
  {name:'金帆分流 · or / neither',rule:'or',scenes:[
    [['wind',0,'sail',1],['lane',0,'rope',1],['tide',0,'moon',1]],
    [['cargo',1,'flag',1],['tone',0,'cloud',1],['river',1,'sky',1]],
    [['moon',0,'rope',0],['sail',1,'tide',1],['flag',0,'river',0]],
    [['sky',0,'lane',1],['tone',1,'cargo',0],['wind',1,'cloud',0]]
  ]},
  {name:'夜渡复核 · unless / exactly one / even if',rule:'unless',scenes:[
    [['tide',0,'sail',0],['river',1,'sky',1],['moon',0,'flag',1]],
    [['rope',1,'wind',0],['flag',1,'sky',0],['cargo',1,'moon',0]],
    [['cloud',0,'tone',1],['sail',1,'cargo',1],['lane',1,'tide',1]],
    [['flag',0,'river',0],['wind',0,'rope',0],['sky',1,'lane',0]]
  ]}
];
const pairs = batches.flatMap(batch => batch.scenes.map((scenes,i) => {
  let rule = batch.rule;
  if (rule === 'and' && i % 2) rule = 'or';
  if (batch.rule === 'or' && i % 2) rule = 'neither';
  if (batch.rule === 'unless' && i === 2) rule = 'one';
  if (batch.rule === 'unless' && i === 3) rule = 'even';
  return {chapter:batch.name, rule, scenes};
}));

export default {
  no:42,mode:'sky',title:'天河验令台',style:'重彩神话',
  skill:'英语条件句 · 试航、查错、修正',
  help:'读航令，切换两项条件并试航，记下四种结果。圈出机器判错的那一笔，再改成应有的结果。',
  pairs,
  make(entry, variant, id) {
    const [left, leftNeed, right, rightNeed] = entry.scenes[variant];
    const axes = [props[left],props[right]];
    const a = axes[0].states[leftNeed];
    const b = axes[1].states[rightNeed];
    const rule = rules[entry.rule];
    const speech = rule.write(a[1],b[1]);
    const wrong = (id * 3 + Math.floor(id / 2) + variant) % 4;
    const cases = [0,1,2,3].map(i=>{
      const state = [Math.floor(i / 2), i % 2];
      const expected = rule.allow(state[0]===leftNeed,state[1]===rightNeed);
      return {state,expected,actual:i === wrong ? !expected : expected};
    });
    const fault = cases[wrong];
    return {
      axes, cases, wrong, speech,
      prompt:[['zh-CN',entry.chapter],['en',speech]],
      hint:rule.clue(a[2],b[2]),
      explain:axes[0].states[fault.state[0]][0]+' ＋ '+axes[1].states[fault.state[1]][0]+' 应'+(fault.expected ? '放行' : '拦停')+'。'
    };
  }
};
