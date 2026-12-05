const chapters = [
  { name: '灯下站台', english: 'The Lamplit Platform', focus: 'on / off · open / close',
    backdrop: 'terrace.webp', imageAlt: '海边站台上的蓝色梦门投下楼梯形的影子。',
    guide: '先找出三个装置，再读清每个装置要变成什么状态。',
    orders: ['110','001','101','011','000','010','111','100','000','101','111','110'] },
  { name: '静音长廊', english: 'The Silent Arcade', focus: 'not · without · keep',
    backdrop: 'arcade.webp', imageAlt: '石拱长廊里，淡紫帷幕向上飘卷，围住一扇墨绿色门。',
    guide: '遇到 not、without 或 leave，先看它修饰的是哪个装置。',
    orders: ['010','100','011','000','110','101','001','111','100','111','101','110'] },
  { name: '双影回廊', english: 'The Hall of Twin Shadows', focus: 'both · neither · only',
    backdrop: 'shadows.webp', imageAlt: '夕阳下，回廊中央的酒红色门向左右投下两道影子。',
    guide: '先找出成对出现的两个装置，再判断 both、neither 或 only 指哪个。',
    orders: ['101','010','111','000','011','100','110','001','101','010','111','110'] },
  { name: '风信号塔', english: 'The Weather Tower', focus: 'if · otherwise · unless',
    backdrop: 'tower.webp', imageAlt: '高山风塔的黄铜风向标围着一扇青绿色门，云在塔外卷成弧形。',
    guide: '先看上方的天气，再沿着对应的条件读。Otherwise 是“否则”，unless 是“除非”。',
    orders: ['100','011','110','001','101','010','000','111','010','101','110','001'] },
  { name: '海边终点站', english: 'The Station at the Edge of the Sea', focus: '综合读线索',
    backdrop: 'terminus.webp', imageAlt: '晚霞照着木站台和朱红色门，铁轨弯到海面上。',
    guide: '一条线索可能同时管两个装置。读完所有条件再试着开门。',
    orders: ['101','010','110','001','011','000','111','100','011','100','110','001'] },
];

const mechanisms = [
  { word: 'Lamp', chinese: '灯', labels: ['Off', 'On'], states: ['关灯', '开灯'] },
  { word: 'Curtain', chinese: '窗帘', labels: ['Closed', 'Open'], states: ['合上', '拉开'] },
  { word: 'Bell', chinese: '铃铛', labels: ['Silent', 'Ringing'], states: ['安静', '响铃'] },
];

const actions = [
  ['turn off the lamp', 'turn on the lamp'],
  ['close the curtain', 'open the curtain'],
  ['keep the bell silent', 'ring the bell'],
];
const outcomes = [
  ['the lamp is off', 'the lamp is on'],
  ['the curtain is closed', 'the curtain is open'],
  ['the bell is silent', 'the bell is ringing'],
];
const chineseOutcomes = [
  ['灯是关着的', '灯是开着的'],
  ['窗帘是合着的', '窗帘是拉开的'],
  ['铃铛很安静', '铃铛正在响'],
];
const chineseActions = [
  ['把灯关上', '把灯打开'],
  ['把窗帘合上', '把窗帘拉开'],
  ['让铃铛保持安静', '让铃铛响起来'],
];
const negativeActions = [
  ['do not turn on the lamp', 'do not leave the lamp off'],
  ['do not open the curtain', 'do not leave the curtain closed'],
  ['do not ring the bell', 'do not keep the bell silent'],
];
const negativeChinese = [
  ['不要开灯', '不要让灯关着'],
  ['不要拉开窗帘', '不要让窗帘合着'],
  ['不要摇铃', '不要让铃铛一直安静'],
];
const positiveActions = ['turning on the lamp', 'opening the curtain', 'ringing the bell'];

const cap = value => value[0].toUpperCase() + value.slice(1);
const sentence = value => cap(value) + '.';

function makeTask(chapter, index, review = false) {
  const original = [...chapters[chapter].orders[index]].map(Number);
  const bits = original.map(value => review ? 1 - value : value);
  const order = review ? [(index + 1) % 3, (index + 2) % 3, index % 3]
    : [index % 3, (index + 1) % 3, (index + 2) % 3];
  if (chapter === 5) return bridgeTask(bits, order, index, review);
  const [a, b, c] = order;
  const act = key => actions[key][bits[key]];
  const say = key => chineseActions[key][bits[key]];
  const state = key => outcomes[key][bits[key]];
  const neg = key => negativeActions[key][bits[key]];
  let clue, hint, weather = null;

  if (chapter === 0) {
    const lines = [
      () => sentence(act(a)) + ' ' + sentence(act(b)) + ' ' + sentence(act(c)),
      () => sentence(act(a) + ' and ' + act(b)) + ' ' + sentence(act(c)),
      () => 'Set up the room. ' + sentence(act(a) + ', ' + act(b) + ' and ' + act(c)),
      () => sentence(act(a)) + ' ' + sentence(act(b) + ' and ' + act(c)),
    ];
    clue = review
      ? 'The room is ready when ' + state(a) + ', ' + state(b) + ' and ' + state(c) + '.'
      : lines[index % lines.length]();
    hint = [say(a), say(b), say(c)].join('，') + '。';
  } else if (chapter === 1) {
    const instructions = [neg(a), negativeChinese[a][bits[a]]];
    if (a === 2 && bits[a] === 0 && (index + Number(review)) % 2 === 0) {
      clue = sentence(act(b) + ' and ' + act(c) + ' without ringing the bell');
      hint = say(b) + '，' + say(c) + '，同时不要摇铃。';
    } else {
      clue = review
        ? sentence(act(c) + ' and ' + act(b)) + ' Remember: ' + sentence(instructions[0])
        : index % 2 === 0
          ? sentence(instructions[0]) + ' ' + sentence(act(b) + ' and ' + act(c))
          : sentence(act(b)) + ' ' + sentence(instructions[0] + ', but ' + act(c));
      hint = instructions[1] + '，' + say(b) + '，' + say(c) + '。';
    }
  } else if (chapter === 2) {
    const signals = ['the lamp should be on', 'the curtain should be open', 'the bell should be ringing'];
    if (bits[a] && bits[b]) {
      clue = review
        ? sentence(act(c)) + ' Now meet both requirements: ' + signals[a] + ' and ' + signals[b] + '.'
        : 'Both rules must be true: ' + signals[a] + ' and ' + signals[b] + '. ' + sentence(act(c));
      hint = '前两项要求都要满足：' + say(a) + '，' + say(b) + '。另一项要求是' + say(c) + '。';
    } else if (!bits[a] && !bits[b]) {
      const pair = positiveActions[a] + ' or ' + positiveActions[b];
      clue = review
        ? sentence(act(c)) + ' Neither of the following is allowed: ' + pair + '.'
        : 'Neither of these things should happen: ' + pair + '. ' + sentence(act(c));
      hint = '这两项操作都不能发生：' + negativeChinese[a][0] + '，' + negativeChinese[b][0] + '。另一项要求是' + say(c) + '。';
    } else {
      const inactive = bits[a] ? b : a;
      const pair = positiveActions[a] + ' or ' + positiveActions[b];
      clue = review
        ? sentence(act(c)) + ' ' + sentence(act(inactive)) + ' Do exactly one of these two things: ' + pair + '.'
        : 'Do only one of these two things: ' + pair + '. ' + sentence(act(inactive)) + ' ' + sentence(act(c));
      hint = '这两项操作只能做一项：' + chineseActions[a][1] + '或' + chineseActions[b][1] + '。' +
        say(inactive) + '，同时' + say(c) + '。';
    }
  } else if (chapter === 3) {
    const rainy = (index + Number(review)) % 2 === 0;
    weather = rainy ? 'rainy' : 'clear';
    const rainBit = rainy ? bits[a] : 1 - bits[a];
    const clearBit = 1 - rainBit;
    const condition = index % 3;
    let english, chinese;
    if (condition === 0) {
      english = 'If it is raining, ' + actions[a][rainBit] + '. Otherwise, ' + actions[a][clearBit] + '.';
      chinese = '如果下雨，' + chineseActions[a][rainBit] + '。否则，' + chineseActions[a][clearBit] + '。';
    } else if (condition === 1) {
      english = cap(actions[a][rainBit]) + ' unless the sky is clear. If it is clear, ' + actions[a][clearBit] + '.';
      chinese = '除非天空晴朗，否则' + chineseActions[a][rainBit] + '。如果是晴天，' + chineseActions[a][clearBit] + '。';
    } else {
      english = 'If the sky is clear, ' + actions[a][clearBit] + '. If it is raining, ' + actions[a][rainBit] + '.';
      chinese = '如果是晴天，' + chineseActions[a][clearBit] + '。如果下雨，' + chineseActions[a][rainBit] + '。';
    }
    clue = english + ' ' + sentence(act(b) + ' and ' + act(c));
    hint = chinese + say(b) + '，' + say(c) + '。';
  } else {
    const rainy = (index + Number(review)) % 2 === 1;
    weather = rainy ? 'rainy' : 'clear';
    const rainBit = rainy ? bits[c] : 1 - bits[c];
    const clearBit = 1 - rainBit;
    const second = 'If ' + state(a) + ', ' + act(b) + '. Otherwise, ' + actions[b][1 - bits[b]] + '.';
    const forecast = review
      ? 'If the sky is clear, ' + actions[c][clearBit] + '. Otherwise, ' + actions[c][rainBit] + '.'
      : 'If it is raining, ' + actions[c][rainBit] + '. Otherwise, ' + actions[c][clearBit] + '.';
    clue = review ? forecast + ' ' + sentence(neg(a)) + ' ' + second
      : sentence(neg(a)) + ' ' + second + ' ' + forecast;
    hint = negativeChinese[a][bits[a]] + '。如果' + chineseOutcomes[a][bits[a]] + '，就' + say(b) + '，否则' +
      chineseActions[b][1 - bits[b]] + '。下雨时' + chineseActions[c][rainBit] + '，否则' + chineseActions[c][clearBit] + '。';
  }

  return { clue, hint, weather, bits };
}

chapters.push({
  name: '星桥换轨站', english: 'The Star Bridge Junction', focus: 'before / after · only then',
  backdrop: 'tower.webp', imageAlt: '云上的风塔和青绿色梦门。',
  guide: '先找出哪一步必须先做，再操作磁栓、雾阀和月轨。可以重置顺序再试。',
  orders: ['101','010','110','001','100','011','111','000','100','011','001','110'],
});

const bridgeMechanisms = [
  { word: 'Moon rail', chinese: '月轨', labels: ['Lowered', 'Raised'], states: ['降下', '升起'], symbol: '☾' },
  { word: 'Mist valve', chinese: '雾阀', labels: ['Closed', 'Open'], states: ['关闭', '打开'], symbol: '◈' },
  { word: 'Magnetic bolt', chinese: '磁栓', labels: ['Released', 'Locked'], states: ['松开', '锁定'], symbol: '↔' },
];

function bridgeTask(bits, order, index, review) {
  const [a,b,c] = order;
  const verbs = [['lower the moon rail','raise the moon rail'], ['close the mist valve','open the mist valve'],
    ['release the magnetic bolt','lock the magnetic bolt']];
  const act = key => verbs[key][bits[key]];
  const clue = [
    () => 'Before you ' + act(b) + ', ' + act(a) + '. Only then should you ' + act(c) + '.',
    () => 'After you ' + act(a) + ', ' + act(b) + '. Finish by ' + [
      ['lowering the moon rail','raising the moon rail'], ['closing the mist valve','opening the mist valve'],
      ['releasing the magnetic bolt','locking the magnetic bolt'],
    ][c][bits[c]] + '.',
    () => sentence(act(c) + ' last') + ' First, ' + act(a) + '. Next, ' + act(b) + '.',
  ][(index + Number(review)) % 3]();
  const hint = order.map((key, step) => ['先','再','最后'][step] + bridgeMechanisms[key].states[bits[key]] +
    bridgeMechanisms[key].chinese).join('，') + '。';
  return { clue, hint, bits, sequence: order };
}
