"use strict";

const rooms = [
  { name: '裁纸台', english: 'Paper Cutting Bay', asset: 'paper', focus: 'first / second / third / fourth', alt: '黄色纸卷、珊瑚红地面和蓝色切纸工作台。' },
  { name: '套色间', english: 'Overprinting Station', asset: 'ink', focus: 'on top of / behind / over', alt: '钴蓝色压印机、滚筒墨架和蓝白棋盘格。' },
  { name: '节拍工位', english: 'Rhythm Workbench', asset: 'rhythm', focus: 'alternate / every other / twice', alt: '薄荷绿唱片工作室里，圆唱片和几何色块排成一列。' },
  { name: '封套设计台', english: 'Sleeve Finishing Desk', asset: 'finish', focus: 'except / both ends / odd / even', alt: '黄色大圆拱、珊瑚红工作台和几何唱片封套展示架。' },
];

const inks = [
  { name: 'coral-red', value: '#ec493e', ink: '#a92b27', cn: '珊瑚红' },
  { name: 'lemon-yellow', value: '#f6c326', ink: '#755313', cn: '柠檬黄' },
  { name: 'mint-green', value: '#20a98c', ink: '#14564e', cn: '薄荷绿' },
  { name: 'cobalt-blue', value: '#2359be', ink: '#203f86', cn: '钴蓝' },
];

const marks = [
  { name: 'circle', cn: '圆形' },
  { name: 'square', cn: '方形' },
  { name: 'triangle', cn: '三角形' },
  { name: 'diamond', cn: '菱形' },
  { name: 'semicircle', cn: '半圆形' },
];
const ordinals = ['first','second','third','fourth'];
const ordCN = ['第一格','第二格','第三格','第四格'];
const runSize = 12;

function emptyDesign() {
  return [[],[],[],[]];
}

function nameFor(stamp) {
  return inks[stamp.ink].name + ' ' + marks[stamp.mark].name;
}

function chineseFor(stamp) {
  return inks[stamp.ink].cn + marks[stamp.mark].cn;
}

function buildOrder(chapter,index,version = 0) {
  const base = {
    ink: (index * 3 + chapter + version) % inks.length,
    mark: (index + Math.floor(index / 3) + chapter * 2 + version * 2) % marks.length,
  };
  const second = {
    ink: (base.ink + 1 + index % 3) % inks.length,
    mark: (base.mark + 1 + index % 3) % marks.length,
  };
  const extra = { ink: (base.ink + 2) % inks.length, mark: (base.mark + 4) % marks.length };
  const [a,b,c] = [base,second,extra].map(nameFor);
  const [cnA,cnB,cnC] = [base,second,extra].map(chineseFor);
  const first = (index + Math.floor(index / 4) + version) % 4;
  const other = (first + 1 + index % 3) % 4;
  if (chapter === 4) return reprintOrder(index,version,base,second,extra,first,other);
  const goal = emptyDesign();
  let instruction, hint;

  if (chapter === 0) {
    goal[first] = [base];
    goal[other] = [second];
    instruction = [
      `Print a ${a} in the ${ordinals[first]} panel and a ${b} in the ${ordinals[other]} panel. Leave the other two panels blank.`,
      `The ${ordinals[first]} panel needs a ${a}. A ${b} belongs in the ${ordinals[other]} panel. Leave the other panels blank.`,
      `Put a ${b} in the ${ordinals[other]} panel. Print a ${a} in the ${ordinals[first]} panel. Keep the remaining panels empty.`,
    ][index % 3];
    hint = ordCN[first] + '印' + cnA + '，' + ordCN[other] + '印' + cnB + '，另外两格留白。';
  } else if (chapter === 1) {
    goal[first] = [base,second];
    goal[other] = index % 3 === 2 ? [extra,base] : [extra];
    instruction = [
      `Print a ${b} on top of a ${a} in the ${ordinals[first]} panel. Put a ${c} in the ${ordinals[other]} panel. Leave the others blank.`,
      `In the ${ordinals[first]} panel, place a ${a} behind a ${b}. Put a ${c} in the ${ordinals[other]} panel. Leave the others blank.`,
      `In the ${ordinals[first]} panel, put a ${b} over a ${a}. Put a ${c} behind a ${a} in the ${ordinals[other]} panel. Leave the others blank.`,
    ][index % 3];
    hint = ordCN[first] + '先印' + cnA + '，上面再叠' + cnB + '。' + ordCN[other] + '先印' + cnC +
      (index % 3 === 2 ? '，上面再叠' + cnA : '') + '。另外两格留白。';
  } else if (chapter === 2) {
    if (index % 3 === 0) {
      [base,second,base,second].forEach((stamp,pos)=>goal[pos] = [stamp]);
      instruction = `Alternate ${a}s and ${b}s from left to right. Start with a ${a}.`;
      hint = 'alternate 表示交替。四格从左到右轮流印' + cnA + '和' + cnB + '，先印' + cnA + '。';
    } else if (index % 3 === 1) {
      const start = (Math.floor(index / 3) + version) % 2;
      goal[start] = [base];
      goal[start + 2] = [base];
      instruction = `Print a ${a} in every other panel, starting with the ${ordinals[start]} panel. Leave the rest blank.`;
      hint = 'every other panel 表示隔一格印一格。从' + ordCN[start] + '开始印' + cnA + '，其余留白。';
    } else {
      [second,base,second,base].forEach((stamp,pos)=>goal[pos] = [stamp]);
      instruction = `Make a pair with a ${b} followed by a ${a}. Print this pair twice from left to right.`;
      hint = 'followed by 表示紧接着，twice 表示两次。从左到右把“' + cnB + '、' + cnA + '”这一对印两遍。';
    }
  } else if (index % 3 === 0) {
    goal.forEach((_,pos)=>{ if (pos !== first) goal[pos] = [base]; });
    goal[other].push(second);
    instruction = `Print a ${a} in every panel except the ${ordinals[first]}. Add a ${b} over the stamp in the ${ordinals[other]} panel.`;
    hint = 'except 表示除了。' + ordCN[first] + '留白，其余先印' + cnA + '，仅在' + ordCN[other] + '上再叠' + cnB + '。';
  } else if (index % 3 === 1) {
    const middle = 1 + (Math.floor(index / 3) + version) % 2;
    goal[0] = goal[3] = [base];
    goal[middle] = [second];
    instruction = `Print a ${a} in both end panels. Print a ${b} only in the ${ordinals[middle]} panel. Leave the ${ordinals[3 - middle]} panel blank.`;
    hint = 'both end panels 指最左和最右两格。两端印' + cnA + '，只在' + ordCN[middle] + '印' + cnB + '，' + ordCN[3 - middle] + '留白。';
  } else {
    const odd = (Math.floor(index / 3) + version) % 2 === 0;
    goal.forEach((_,pos)=>{ goal[pos] = pos % 2 === Number(!odd) ? [base,second] : [base]; });
    instruction = `Print a ${a} in every panel. Add a ${b} on top only in the ${odd ? 'odd' : 'even'}-numbered panels.`;
    hint = '每格都先印' + cnA + '。只有' + (odd ? '奇数格（1、3）' : '偶数格（2、4）') + '再叠' + cnB + '。';
  }
  return { instruction,hint,goal };
}

function stampKey(stamp) {
  return stamp.ink * marks.length + stamp.mark;
}

function checkDesign(order,design) {
  return order.goal.flatMap((wanted,pos)=>{
    const placed = design[pos];
    const expected = wanted.map(stampKey), actual = placed.map(stampKey);
    if (expected.length !== actual.length) return [{pos,reason:'核对印章数量和留白的位置。'}];
    if (expected.every((key,i)=>key === actual[i])) return [];
    if (expected.length === 2 && expected[0] === actual[1] && expected[1] === actual[0]) {
      return [{pos,reason:'两层的前后顺序要换一下。'}];
    }
    return [{pos,reason:'再看一看颜色、形状和重复规律。'}];
  });
}

rooms.push({
  name: '退样返工台', english: 'The Reprint Bench', asset: 'ink',
  focus: 'remove / replace / keep / move', alt: '压印机和滚筒墨架组成的返工台。',
});

function reprintOrder(index,version,base,second,extra,first,other) {
  const spare = [0,1,2,3].find(cell => cell !== first && cell !== other);
  const start = emptyDesign();
  start[first] = [base,second];
  start[other] = [extra];
  const goal = start.map(panel => panel.slice());
  const a = nameFor(base), top = nameFor(second), third = nameFor(extra);
  const from = ordinals[first], to = ordinals[other], empty = ordinals[spare];
  let instruction, hint;
  switch ((index + Number(Boolean(version))) % 3) {
    case 0:
      goal[first] = [base,extra];
      instruction = `Replace the ${top} in the ${from} panel with a ${third}. Keep the ${a} underneath. Leave the other panels as they are.`;
      hint = 'replace A with B 是拿 B 替换 A。只改指定格的上层，下面那层保持原样。';
      break;
    case 1:
      goal[first] = [base];
      goal[spare] = [second];
      instruction = `Move the ${top} from the ${from} panel to the ${empty} panel. Leave everything else as it is.`;
      hint = 'from 是从哪一格擦掉，to 是在哪一格重新盖上。';
      break;
    default:
      goal[first] = [base];
      goal[other] = [second];
      goal[spare] = [extra];
      instruction = `Move the ${third} from the ${to} panel to the ${empty} panel. Then move the ${top} from the ${from} panel to the ${to} panel. Keep the ${a} where it is.`;
      hint = '先搬第一枚印记，空出一格，再搬第二枚。keep where it is 表示留在原位。';
  }
  return { start, goal, instruction, hint };
}
