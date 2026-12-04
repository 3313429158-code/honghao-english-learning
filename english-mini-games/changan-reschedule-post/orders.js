const stories = [
  [
    ['书院抄帖', 'calligraphy lesson', 'Lin', 'Tao'],
    ['曲江看船', 'boat tour', 'Mei', 'Jun'],
    ['布坊选样', 'fabric workshop', 'An', 'Rui'],
  ],
  [
    ['长街练琴', 'music practice', 'Ming', 'Yun'],
    ['城南排戏', 'play rehearsal', 'Lan', 'Bo'],
    ['桥边练鼓', 'drum practice', 'Shu', 'Hua'],
  ],
  [
    ['树下写生', 'drawing lesson', 'Hua', 'Bo'],
    ['花市写生', 'sketching trip', 'Xin', 'Lei'],
    ['石桥学画', 'painting lesson', 'Yi', 'Ping'],
  ],
  [
    ['茶坊访友', 'tea tasting', 'Jun', 'Fang'],
    ['果园碰面', 'orchard visit', 'Ling', 'Nan'],
    ['点心学堂', 'baking class', 'Min', 'Tao'],
  ],
  [
    ['西门看展', 'museum visit', 'Qiu', 'Rui'],
    ['墙边写生', 'drawing class', 'Xin', 'Ming'],
    ['染坊参观', 'dye workshop', 'Ran', 'Shu'],
  ],
  [
    ['纸坊学艺', 'paper workshop', 'Yi', 'Fang'],
    ['旧街刻木', 'wood workshop', 'Hua', 'Jia'],
    ['集市编筐', 'basket workshop', 'Jun', 'Yun'],
  ],
  [
    ['竹院练笛', 'flute lesson', 'Jia', 'Su'],
    ['山亭对弈', 'chess lesson', 'Mei', 'Zhou'],
    ['码头练歌', 'singing practice', 'Ning', 'Bo'],
  ],
  [
    ['秋园集合', 'garden tour', 'Shu', 'Tao'],
    ['东廊见面', 'club meeting', 'Xin', 'Fen'],
    ['窗边阅读', 'reading group', 'Shao', 'Hua'],
  ],
  [
    ['登楼讲故事', 'story session', 'Lan', 'Wei'],
    ['巷口说故事', 'story rehearsal', 'Yi', 'Nan'],
    ['铺前听故事', 'story reading', 'Rui', 'Lin'],
  ],
  [
    ['城墙导览', 'city tour', 'Bo', 'He'],
    ['古井见面', 'history walk', 'Yan', 'Jun'],
    ['长桥观景', 'photo walk', 'Ming', 'Liu'],
  ],
  [
    ['河岸采叶', 'leaf walk', 'Mei', 'Tao'],
    ['山脚采果', 'orchard tour', 'Min', 'An'],
    ['花园种花', 'gardening lesson', 'Lei', 'Ping'],
  ],
  [
    ['书肆读诗', 'poetry reading', 'Liu', 'Su'],
    ['讲堂试讲', 'class talk', 'Ling', 'Ming'],
    ['茶室读书', 'book discussion', 'Jia', 'Yi'],
  ],
  [
    ['石院做灯', 'craft lesson', 'Ran', 'An'],
    ['漆案描花', 'painting workshop', 'Wen', 'Mei'],
    ['木窗剪花', 'paper-cutting class', 'Hua', 'Lei'],
  ],
  [
    ['东市下棋', 'chess match', 'Shu', 'Yan'],
    ['校场比球', 'ball game', 'Tao', 'Fang'],
    ['庭院踢毽', 'outdoor game', 'Wei', 'Ping'],
  ],
  [
    ['金街寄书', 'book collection', 'Qiu', 'Mei'],
    ['河埠收画', 'poster pickup', 'Bo', 'Fen'],
    ['驿馆送礼', 'gift delivery', 'Lei', 'Ran'],
  ],
  [
    ['晚亭合练', 'dance rehearsal', 'Ling', 'Jun'],
    ['竹园小演', 'music rehearsal', 'Qiu', 'Wei'],
    ['书院彩排', 'school rehearsal', 'Su', 'Ming'],
  ],
];

export const groups = ['列出空档', '读懂排除', '分清先后界线', '读懂含界线'];

const clocks = [
  [540, 600, 660, 720],
  [780, 840, 900, 960],
  [570, 630, 690, 750],
  [810, 870, 930, 990],
  [660, 720, 780, 840],
  [900, 960, 1020, 1080],
  [525, 585, 645, 705],
  [735, 795, 855, 915],
  [555, 615, 675, 735],
  [765, 825, 885, 945],
];

export function timeLabel(minutes) {
  const hour = Math.floor(minutes / 60);
  const minute = String(minutes % 60).padStart(2, '0');
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? 'a.m.' : 'p.m.'}`;
}

function descriptions(kind, slots, answer, variant) {
  const time = (index) => timeLabel(slots[index]);
  const two = (indices, conjunction) => [...indices].sort().map(time).join(` ${conjunction} `);
  const other = (offset) => (answer + offset) % slots.length;
  const positions = [0, 1, 2, 3];

  if (kind === 0) {
    const first = [answer, other(1)];
    const second = [answer, other(2)];
    return {
      first, second,
      clue1: variant === 1 ? `I can start at either ${two(first, 'or')}` : `I am free at ${two(first, 'and')}`,
      clue2: variant === 2 ? `My only options are ${two(second, 'and')}` : `I can start at ${two(second, 'or')}`,
      tip: '先找出两个人各自能开始的时段，再找重合的一格。',
    };
  }
  if (kind === 1) {
    const excluded = [other(1), other(3)];
    const first = positions.filter((index) => !excluded.includes(index));
    const second = [other(1), answer];
    return {
      first, second,
      clue1: variant === 1 ? `I cannot start at ${two(excluded, 'or')} Any other listed time works for me.` : `I can do any of these times except ${two(excluded, 'and')}`,
      clue2: variant === 2 ? `I am only free at ${two(second, 'and')}` : `I can do either ${two(second, 'or')}`,
      tip: 'except 后面列的是不能用的时段。先排除它们，再对照另一条留言。',
    };
  }
  if (kind === 2) {
    const after = slots[answer - 1] ?? slots[0] - 30;
    const before = slots[answer + 1] ?? slots.at(-1) + 30;
    return {
      first: positions.filter((index) => slots[index] > after),
      second: positions.filter((index) => slots[index] < before),
      clue1: variant ? `I am free to start after ${timeLabel(after)}` : `I need to start after ${timeLabel(after)}`,
      clue2: variant === 2 ? `We must start before ${timeLabel(before)}` : `I need to start before ${timeLabel(before)}`,
      tip: 'after 要晚于，before 要早于。时间刚好等于界线时，两种说法都不包含它。',
    };
  }
  const low = answer < 2 ? answer : answer - 1;
  const high = answer < 2 ? answer + 1 : answer;
  const excluded = answer < 2 ? high : low;
  const showLow = variant === 1 ? `${time(low)} or later` : `no earlier than ${time(low)}`;
  const showHigh = variant === 2 ? `${time(high)} or earlier` : `no later than ${time(high)}`;
  const onlyExclude = ` I cannot do ${time(excluded)}`;
  return {
    first: positions.filter((index) => index >= low && (answer < 2 || index !== excluded)),
    second: positions.filter((index) => index <= high && (answer >= 2 || index !== excluded)),
    clue1: `I can start ${variant === 1 ? 'at ' : ''}${finish(showLow)}${answer >= 2 ? onlyExclude : ''}`,
    clue2: `I can start ${variant === 2 ? 'at ' : ''}${finish(showHigh)}${answer < 2 ? onlyExclude : ''}`,
    tip: 'no earlier than 和 no later than 都包含界线那一刻。读完后续限制，再决定能不能约。',
  };
}

const finish = (text) => /[.!?]$/.test(text) ? text : text + '.';

export function getOrder(index, variant) {
  const kind = Math.floor(index / 4);
  const [title, meeting, person1, person2] = stories[index][variant];
  const times = clocks[(index + variant * 3) % clocks.length];
  const correct = (index + kind + variant) % 4;
  const old = times[0] - (45 + variant * 10);
  const record = descriptions(kind, times, correct, variant);
  return {
    title, meeting, times, correct, old, tip: record.tip, kind,
    people: [
      { name: person1, text: finish(record.clue1), allowed: record.first },
      { name: person2, text: finish(record.clue2), allowed: record.second },
    ],
  };
}
