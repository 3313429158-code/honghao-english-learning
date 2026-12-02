export const zones = ['初试取样', '线与线之间', '数量和颜色', '潮汐档案'];
export const hues = {
  blue: { cn: '蓝', color: '#50dcff', deep: '#1874e3' },
  pink: { cn: '粉', color: '#ff82da', deep: '#c63094' },
  gold: { cn: '金', color: '#ffe186', deep: '#eb9420' },
  green: { cn: '绿', color: '#7cf8b6', deep: '#13a56a' },
  violet: { cn: '紫', color: '#c7adff', deep: '#7440d4' },
};

const clause = (en, zh, test) => ({ en, zh, test });
const ordinal = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];
const reaches = (line, count) => line.filter(Boolean).length === count;
const colorCount = (line, size) => line.filter(Boolean).length >= size;
const both = (line, a, b) => line[a] && line[b];

function build(id, variant) {
  const colors = Object.keys(hues);
  const order = colors.slice(id % 5).concat(colors.slice(0, id % 5));
  const slots = variant ? [order[2], order[3], order[0]] : [order[0], order[1], order[2]];
  if ((id + variant) % 2) [slots[0], slots[2]] = [slots[2], slots[0]];
  const pattern = [
    [2, 4, 5], [1, 3, 5], [2, 3, 6], [2, 4, 6], [1, 4, 5], [1, 3, 6],
    [2, 3, 4], [1, 3, 5], [2, 4, 6], [2, 3, 5], [1, 3, 4], [2, 4, 6],
    [2, 4, 5], [1, 4, 6], [2, 3, 6], [1, 2, 4], [2, 3, 5], [1, 3, 6],
    [1, 3, 5], [2, 3, 6], [1, 2, 6], [1, 3, 5], [2, 3, 6], [2, 4, 6],
  ][id];
  const [a, b, c] = pattern.map((h, index) => variant && index === 1 && h + 1 < pattern[2] ? h + 1 : h);
  const [small, middle, tall] = slots;
  const [sc, mc, tc] = slots.map(key => hues[key].cn);
  const n = ordinal;
  const at = (which, mark, useWord = false) =>
    clause(`Set the ${which} line at mark ${useWord ? n[mark] : mark}.`,
      `把${which === 'lower' ? '下' : '上'}线放在第 ${mark} 格。`,
      s => s[which] === mark);
  const gap = (distance, wording = 'above') => {
    const marks = distance === 1 ? 'mark' : 'marks';
    return wording === 'below'
      ? clause(`The lower line is ${n[distance]} ${marks} below the upper line.`,
        `下线比上线低 ${distance} 格。`, s => s.upper - s.lower === distance)
      : clause(`The upper line is ${n[distance]} ${marks} above the lower line.`,
        `上线比下线高 ${distance} 格。`, s => s.upper - s.lower === distance);
  };
  const count = (which, number) => clause(
    `Exactly ${n[number]} ${number === 1 ? 'plume reaches' : 'plumes reach'} the ${which} line.`,
    `正好有 ${number} 股墨潮够到${which === 'lower' ? '下' : '上'}线。`, s => reaches(s[which + 'Hits'], number));
  const only = (which, i) => {
    const key = slots[i];
    return clause(`Only the ${key} plume reaches the ${which} line.`,
      `只有${hues[key].cn}色墨潮够到${which === 'lower' ? '下' : '上'}线。`,
      s => s[which + 'Hits'][i] && reaches(s[which + 'Hits'], 1));
  };
  const hits = (which, i) => clause(`The ${slots[i]} plume reaches the ${which} line.`,
    `${hues[slots[i]].cn}色墨潮够到${which === 'lower' ? '下' : '上'}线。`, s => s[which + 'Hits'][i]);
  const levels = [
    () => [at('lower', a + variant, true), at('upper', c - variant, true)],
    () => [count('lower', 3), at('upper', b, true)],
    () => [at('lower', a + 1), only('upper', 2)],
    () => [clause(`The lower line is level with the top of the ${middle} plume.`, `下线与${mc}色墨潮顶端齐平。`, s => s.lower === b), hits('upper', 2)],
    () => [count('lower', 2), clause(variant ? 'The upper line sits above the tops of all three plumes.' : 'No plume reaches the upper line.', '没有墨潮够到上线。', s => reaches(s.upperHits, 0))],
    () => [clause(`The ${small} plume stops below the lower line.`, `${sc}色墨潮的顶端在下线以下。`, s => !s.lowerHits[0]), count('upper', 2)],
    () => [at('lower', a + variant), gap(2)],
    () => [at('upper', c), gap(2 + variant, 'below')],
    () => [clause(`The top of the ${middle} plume is between the two lines. The top is not on either line.`, `${mc}色墨潮的顶端在两线之间，且没碰到任何一条线。`, s => s.lower < b && b < s.upper), hits('upper', 2)],
    () => [clause(`The lower line is one mark above the ${small} plume.`, `下线比${sc}色墨潮顶端高一格。`, s => s.lower === a + 1), gap(2)],
    () => [clause(`The upper line is one mark below the top of the ${tall} plume.`, `上线比${tc}色墨潮顶端低一格。`, s => s.upper === c - 1), count('lower', 2)],
    () => [clause(variant ? 'The lines are at least two marks apart.' : 'The lines are at least three marks apart.', `两线至少相隔 ${3 - variant} 格。`, s => s.upper - s.lower >= 3 - variant), count('upper', 2)],
    () => [clause(`Both the ${small} and ${middle} plumes reach the lower line.`, `${sc}色和${mc}色墨潮都够到下线。`, s => both(s.lowerHits, 0, 1)), only('upper', 2)],
    () => [clause(`Neither the ${small} nor the ${middle} plume reaches the upper line.`, `${sc}色和${mc}色墨潮都够不到上线。`, s => !s.upperHits[0] && !s.upperHits[1]), count('lower', 2)],
    () => [clause(`Every plume except the ${small} one reaches the lower line.`, `除了${sc}色，其余墨潮都够到下线。`, s => !s.lowerHits[0] && both(s.lowerHits, 1, 2)), only('upper', 2)],
    () => [clause(variant ? 'More than one plume reaches the upper line.' : 'At least two plumes reach the upper line.', '至少两股墨潮够到上线。', s => colorCount(s.upperHits, 2)), count('lower', 3)],
    () => [clause(variant ? 'At most one plume reaches the upper line.' : 'No more than one plume reaches the upper line.', '最多一股墨潮够到上线。', s => s.upperHits.filter(Boolean).length <= 1), count('lower', 2)],
    () => [clause('Two more plumes reach the lower line than the upper line.', '够到下线的墨潮比够到上线的多两股。', s => s.lowerHits.filter(Boolean).length - s.upperHits.filter(Boolean).length === 2), hits('upper', 2)],
    () => [clause(`The ${tall} plume reaches both lines. The ${middle} one reaches only the lower line.`,
      `${tc}色墨潮够到两条线。${mc}色墨潮只够到下线。`, s => s.upperHits[2] && s.lowerHits[1] && !s.upperHits[1]),
      clause('The lines are no more than two marks apart.', '两线最多相隔两格。', s => s.upper - s.lower <= 2)],
    () => [count('lower', 3), gap(3), only('upper', 2)],
    () => [clause(`The ${middle} plume reaches both lines, but the ${small} plume reaches only the lower line.`,
      `${mc}色墨潮够到两条线，${sc}色墨潮只够到下线。`, s => s.upperHits[1] && s.lowerHits[0] && !s.upperHits[0]), gap(1)],
    () => [count('lower', 2), clause(`The top of the ${middle} plume is strictly between the lines.`, `${mc}色墨潮顶端在两线之间，不能压线。`, s => s.lower < b && s.upper > b), gap(2)],
    () => [clause('As many plumes reach the upper line as reach the lower line.', '够到两条线的墨潮数量相同。', s => s.lowerHits.filter(Boolean).length === s.upperHits.filter(Boolean).length),
      clause(`The ${tall} plume reaches the upper line, but the ${middle} plume does not reach the lower line.`, `${tc}色墨潮够到上线，可${mc}色墨潮连下线都够不到。`, s => s.upperHits[2] && !s.lowerHits[1])],
    () => [count('lower', 2), count('upper', 1), clause(variant ? 'Leave at least three marks between the lines.' : 'The two lines are more than two marks apart.', '两线相隔超过两格。', s => s.upper - s.lower > 2)],
  ];
  const plumes = slots.map((color, index) => ({ color, height: [a, b, c][index], index }));
  const layouts = [[1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0]];
  const plumesInView = layouts[(id + variant * 2) % layouts.length].map(index => plumes[index]);
  return { id, plumes: plumesInView, clauses: levels[id]() };
}

export const missions = Array.from({ length: 24 }, (_, id) => [build(id, 0), build(id, 1)]);

export function measure(mission, lower, upper) {
  const lowerHits = [], upperHits = [];
  for (const { height, index } of mission.plumes) {
    lowerHits[index] = height >= lower;
    upperHits[index] = height >= upper;
  }
  return { lower, upper, lowerHits, upperHits };
}
