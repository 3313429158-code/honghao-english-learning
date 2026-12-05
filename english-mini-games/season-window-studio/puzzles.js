"use strict";

const seasons = [
  { name: '春日苗圃', english: 'Spring Nursery', asset: 'spring', focus: 'point up / down / left / right', alt: '鸢尾花和垂柳围着浅绿色弧形花窗。' },
  { name: '夏日莲庭', english: 'Summer Lotus Court', asset: 'summer', focus: 'clockwise / anticlockwise / half turn', alt: '旧金色花窗外是夏日莲池和粉白荷花。' },
  { name: '秋日藤廊', english: 'Autumn Vine Gallery', asset: 'autumn', focus: 'above / below / left of / right of', alt: '金黄的银杏叶和藤蔓沿暖橙色花窗边缘展开。' },
  { name: '冬日温室', english: 'Winter Conservatory', asset: 'winter', focus: 'flip / mirror image / opposite', alt: '浅金色温室花窗外是淡紫色雪地，窗旁有冬花与红果。' },
];
const shapes = [
  { english: 'petal', chinese: '花瓣' },
  { english: 'leaf', chinese: '叶片' },
  { english: 'arrow', chinese: '箭头' },
  { english: 'raindrop', chinese: '雨滴' },
];
const colors = [
  { english: 'lilac', chinese: '淡紫色', ink: '#503b78', light: '#e1ccf1', dark: '#9474b7' },
  { english: 'amber', chinese: '琥珀色', ink: '#77501f', light: '#ffe6a0', dark: '#ce9430' },
  { english: 'rose-pink', chinese: '玫瑰粉色', ink: '#833e58', light: '#ffd4e0', dark: '#d27a97' },
  { english: 'mint-green', chinese: '薄荷绿色', ink: '#246452', light: '#d0f3d1', dark: '#64b592' },
  { english: 'sky-blue', chinese: '天蓝色', ink: '#2e5680', light: '#c3eafa', dark: '#6ca1cb' },
];
const directions = [
  { english: 'up', chinese: '上' },
  { english: 'right', chinese: '右' },
  { english: 'down', chinese: '下' },
  { english: 'left', chinese: '左' },
];
const rotations = [
  { english: 'a quarter turn clockwise', chinese: '顺时针转四分之一圈（90°）', steps: 1 },
  { english: 'a half turn', chinese: '转半圈（180°）', steps: 2 },
  { english: 'a quarter turn anticlockwise', chinese: '逆时针转四分之一圈（90°）', steps: 3 },
];
const relations = [
  { english: 'directly above', chinese: '正上方', shift: -3 },
  { english: 'immediately to the right of', chinese: '紧挨着的右边', shift: 1 },
  { english: 'directly below', chinese: '正下方', shift: 3 },
  { english: 'immediately to the left of', chinese: '紧挨着的左边', shift: -1 },
];
const questionCount = 12;
const choiceOrder = [[0,1,2,3],[2,0,3,1],[1,3,0,2],[3,1,2,0],[2,1,0,3],[0,3,1,2],[1,2,3,0],[3,0,2,1]];

function glassName(piece) {
  return colors[piece.color].english + ' ' + shapes[piece.shape].english;
}

function glassChinese(piece) {
  return colors[piece.color].chinese + shapes[piece.shape].chinese;
}

function withArticle(piece) {
  const label = glassName(piece);
  return (/^[aeiou]/.test(label) ? 'an ' : 'a ') + label;
}

function buildPuzzle(chapter, index, version = 0) {
  const season = seasons[chapter];
  const color = (index * 3 + chapter + version * 2) % colors.length;
  const shape = (index + Math.floor(index / 4) + chapter * 2 + version) % shapes.length;
  const piece = { color, shape };
  const options = [
    piece,
    { color: (color + 1 + index % 3) % colors.length, shape },
    { color, shape: (shape + 1 + index % 2) % shapes.length },
    { color: (color + 2 + index % 2) % colors.length, shape: (shape + 2) % shapes.length },
  ];
  const ordered = choiceOrder[(index + Math.floor(index / 4) + chapter * 3 + version * 5) % choiceOrder.length].map(key => options[key]);
  const correct = ordered.indexOf(piece);
  const direction = (index + Math.floor(index / 4) + 1 + version * 3) % 4;
  const start = (index * 3 + Math.floor(index / 3) + version) % 4;
  const colorNote = glassChinese(piece);
  if (chapter === 4) return repairPuzzle({season,ordered,correct,start,index,version,piece});

  if (chapter === 0) {
    const cue = directions[direction];
    const instruction = [
      `Choose ${withArticle(piece)}. Make its tip point ${cue.english}.`,
      `Put ${withArticle(piece)} in the window. Its pointed end should face ${cue.english}.`,
      `Find the ${glassName(piece)} and turn it so the tip points ${cue.english}.`,
    ][index % 3];
    return { season, ordered, correct, start: 0, turn: direction, flip: false, anchor: null, cell: 0,
      instruction, tip: colorNote + '的尖端应该朝' + cue.chinese + '。Tip 指尖端。' };
  }

  if (chapter === 1) {
    const change = rotations[index % rotations.length];
    const base = directions[start];
    const instruction = [
      `The ${glassName(piece)} starts by pointing ${base.english}. Give it ${change.english}.`,
      `Pick the ${glassName(piece)} that points ${base.english}. Rotate it ${change.english}.`,
      `Start with the ${glassName(piece)} pointing ${base.english}. Turn it ${change.english}.`,
    ][index % 3];
    return { season, ordered, correct, start, turn: (start + change.steps) % 4, flip: false, anchor: null, cell: 0,
      instruction, tip: '选' + colorNote + '，尖端起初朝' + base.chinese + '，再' + change.chinese + '。' };
  }

  if (chapter === 2) {
    const relation = relations[(index + Math.floor(index / 3)) % relations.length];
    const valid = Array.from({length: 9},(_,cell)=>cell).filter(cell=>{
      const end = cell + relation.shift;
      return end >= 0 && end < 9 && (Math.abs(relation.shift) === 3 || Math.floor(cell / 3) === Math.floor(end / 3));
    });
    const anchor = valid[(index * 3 + Math.floor(index / 3) + version * 2) % valid.length];
    const cue = directions[direction];
    const instruction = `Fit ${withArticle(piece)} ${relation.english} the gold star. Its tip must point ${cue.english}.`;
    return { season, ordered, correct, start: 0, turn: direction, flip: false, anchor, cell: anchor + relation.shift,
      instruction, tip: '把' + colorNote + '放在金星的' + relation.chinese + '，尖端朝' + cue.chinese + '。' };
  }

  const row = (index + version * 2) % 3;
  const side = ((index + Math.floor(index / 3) + version) % 2) * 2;
  const anchor = row * 3 + side;
  const instruction = [
    'Choose the matching piece. Flip it from left to right, then place it across the gold line in the same row.',
    `Make a mirror image of the ${glassName(piece)}. Put it on the opposite side of the gold line in the same row.`,
    'Look at the dotted piece. Reflect it across the gold line, then fit your copy into the matching space.',
  ][index % 3];
  return { season, ordered, correct, start, turn: start, flip: true, anchor, cell: row * 3 + (2 - side),
    instruction, tip: '选与样片同色同形的玻璃。左右翻面后，放在金线对面同一排。小圆点也要跟着镜像。' };
}

function mismatches(puzzle, answer) {
  const results = [];
  if (answer.choice !== puzzle.correct) results.push('再核对玻璃的颜色和形状。');
  if (answer.turn !== puzzle.turn || answer.flip !== puzzle.flip) {
    results.push(puzzle.flip ? '看一看镜像两边的尖端和圆点。' : '尖端的方向还需要调整。');
  }
  if (answer.cell !== puzzle.cell) results.push('这一格的位置和英文线索不一致。');
  return results;
}

seasons.push({
  name: '合窗修复台', english: 'The Mirror Repair Bench', asset: 'winter',
  focus: 'flip / then rotate', alt: '冬日花窗和带金边的玻璃工作台。',
});

function repairPuzzle({season,ordered,correct,start,index,version,piece}) {
  const row = (index + Math.floor(index / 3) + version) % 3;
  const side = (Math.floor(index / 2) + version) % 2 * 2;
  const anchor = row * 3 + side;
  const firstFlip = (index + Math.floor(index / 3) + version) % 2 === 0;
  const clockwise = (index + Math.floor(index / 2)) % 2 === 0;
  const turnPhrase = 'rotate it a quarter turn ' + (clockwise ? 'clockwise' : 'counterclockwise');
  const turn = (start + (firstFlip === clockwise ? 3 : 1)) % 4;
  const targetRow = (row + 1 + index % 2) % 3;
  const rowName = ['top','middle','bottom'][targetRow];
  const instruction = 'Choose the ' + glassName(piece) + '. ' +
    (firstFlip ? 'Flip it from left to right, then ' + turnPhrase + '.'
      : 'First, ' + turnPhrase + ', then flip it from left to right.') +
    ' Fit it across the gold line in the ' + rowName + ' row.';
  return { season,ordered,correct,start,turn,flip:true,anchor,cell:targetRow * 3 + (2 - side),instruction,
    tip:'样片先朝' + directions[start].chinese + '。' + (firstFlip ? '先左右翻面，再旋转。' : '先旋转，再左右翻面。') +
      (clockwise ? '顺时针' : '逆时针') + '转四分之一圈。最后放对面，从上数第 ' + (targetRow + 1) + ' 排。' };
}
