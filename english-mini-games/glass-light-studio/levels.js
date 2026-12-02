'use strict';

const Glass = (() => {
  const size = 5;
  const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  const reflect = {'/': [1, 0, 3, 2], '\\': [3, 2, 1, 0]};
  const objects = [
    ['bell', '🔔', '铃铛'], ['leaf', '🍃', '叶子'], ['kite', '🪁', '风筝'],
    ['shell', '🐚', '贝壳'], ['moon', '🌙', '月亮'], ['star', '⭐', '星星'],
    ['fish', '🐟', '鱼'], ['boat', '⛵', '小船'], ['flower', '🌷', '花'],
    ['feather', '🪶', '羽毛'], ['key', '🗝️', '钥匙'], ['apple', '🍎', '苹果'],
    ['cup', '☕', '杯子'], ['pear', '🍐', '梨'], ['cloud', '☁️', '云'],
    ['book', '📘', '书'], ['acorn', '🌰', '橡果'], ['lemon', '🍋', '柠檬']
  ];
  const relations = {
    above: [-1, 0, 'directly above', '正上方一格'],
    below: [1, 0, 'directly below', '正下方一格'],
    left: [0, -1, 'immediately to the left of', '左边一格'],
    right: [0, 1, 'immediately to the right of', '右边一格'],
    upTwo: [-2, 0, 'two panes above', '正上方两格'],
    downTwo: [2, 0, 'two panes below', '正下方两格'],
    leftTwo: [0, -2, 'two panes to the left of', '左边两格'],
    rightTwo: [0, 2, 'two panes to the right of', '右边两格']
  };
  const lesson = [
    ['above'], ['below'], ['left'], ['right'],
    ['below'], ['right'], ['above'], ['left'],
    ['above', 'between'], ['between', 'right'], ['downTwo', 'left'], ['above', 'leftTwo'],
    ['between', 'upTwo'], ['rightTwo', 'below'], ['left', 'between'], ['downTwo', 'rightTwo'],
    ['cross', 'above', 'between'], ['upTwo', 'cross', 'right'],
    ['between', 'leftTwo', 'cross'], ['cross', 'between', 'downTwo'],
    ['rightTwo', 'cross', 'between'], ['between', 'cross', 'upTwo'],
    ['cross', 'leftTwo', 'between'], ['between', 'rightTwo', 'cross']
  ];
  const headings = ['一面镜片', '两次转弯', '三镜接力'];
  const inside = ([r, c]) => r >= 0 && r < size && c >= 0 && c < size;
  const key = ([r, c]) => r * size + c;
  const same = ([r, c], [otherR, otherC]) => r === otherR && c === otherC;
  const heading = ([r, c], [toR, toC]) => r === toR
    ? (toC > c ? 1 : 3)
    : (toR > r ? 2 : 0);

  function random(seed) {
    let state = seed >>> 0;
    return () => {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function shuffled(items, rng) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function route(count, rng) {
    const [entryRow, turnRow] = shuffled([1, 2, 3], rng);
    const [turnColumn, lastColumn] = shuffled([1, 2, 3], rng);
    const verticalEdge = turnRow > entryRow ? size : -1;
    const horizontalEdge = lastColumn > turnColumn ? size : -1;
    const turns = [[entryRow, turnColumn], [turnRow, turnColumn], [turnRow, lastColumn]].slice(0, count);
    const entry = [entryRow, -1];
    const exit = [[verticalEdge, turnColumn], [turnRow, horizontalEdge], [verticalEdge, lastColumn]][count - 1];
    const quarterTurns = Math.floor(rng() * 4);
    const mirror = rng() > .5;
    function transform([r, c]) {
      if (mirror) c = size - 1 - c;
      for (let i = 0; i < quarterTurns; i++) [r, c] = [c, size - 1 - r];
      return [r, c];
    }
    return [entry, ...turns, exit].map(transform);
  }

  function anchorChoices([r, c], kind) {
    if (kind in relations) {
      const [dr, dc] = relations[kind];
      return [[[r - dr, c - dc]]];
    }
    if (kind === 'between') {
      return [
        [[r, c - 1], [r, c + 1]], [[r - 1, c], [r + 1, c]],
        [[r, c - 2], [r, c + 2]], [[r - 2, c], [r + 2, c]]
      ];
    }
    const result = [];
    for (let otherR = 0; otherR < size; otherR++) {
      for (let otherC = 0; otherC < size; otherC++) {
        if (otherR !== r && otherC !== c) result.push([[r, otherC], [otherR, c]]);
      }
    }
    return result;
  }

  function assignAnchors(turns, kinds, reserved, rng, index = 0) {
    if (index === turns.length) return [];
    for (const anchors of shuffled(anchorChoices(turns[index], kinds[index]), rng)) {
      if (!anchors.every(point => inside(point) && !reserved.includes(key(point)))) continue;
      const rest = assignAnchors(turns, kinds, [...reserved, ...anchors.map(key)], rng, index + 1);
      if (rest) return [anchors, ...rest];
    }
    return null;
  }

  function describe(kind, anchors) {
    const [a, b] = anchors;
    if (kind === 'between') {
      return [`exactly halfway between the ${a.word} and the ${b.word}`, `找${a.cn}和${b.cn}连线的正中间。`];
    }
    if (kind === 'cross') {
      return [`in the same row as the ${a.word} and in the same column as the ${b.word}`, `从${a.cn}找横排，从${b.cn}找竖列。`];
    }
    const [, , english, chinese] = relations[kind];
    return [`${english} the ${a.word}`, `找${a.cn}的${chinese}。`];
  }

  function makeLevel(index, set) {
    const kinds = lesson[index];
    const rng = random(8837 + index * 413 + set * 7199);
    for (let attempt = 0; attempt < 450; attempt++) {
      const points = route(kinds.length, rng);
      const turns = points.slice(1, -1);
      const anchors = assignAnchors(turns, kinds, turns.map(key), rng);
      if (!anchors) continue;
      const available = shuffled(objects, rng);
      const landmarks = [];
      const mirrors = {};
      const clues = turns.map((point, step) => {
        const refs = anchors[step].map(location => {
          const [word, icon, cn] = available.pop();
          const object = {index: key(location), word, icon, cn};
          landmarks.push(object);
          return object;
        });
        const [english, chinese] = describe(kinds[step], refs);
        const incoming = heading(points[step], point);
        const outgoing = heading(point, points[step + 2]);
        mirrors[key(point)] = reflect['/'][incoming] === outgoing ? '/' : '\\';
        return {english, chinese, index: key(point)};
      });
      const entry = points[0];
      const exit = points[points.length - 1];
      return {entry, exit, direction: heading(entry, points[1]), clues, landmarks, mirrors};
    }
    throw new Error(`No level found for ${set}:${index}`);
  }

  function trace(level, mirrors) {
    const points = [level.entry];
    const hit = [];
    const visited = new Set();
    let direction = level.direction;
    let [r, c] = level.entry;
    while (true) {
      const [dr, dc] = directions[direction];
      r += dr;
      c += dc;
      const point = [r, c];
      points.push(point);
      if (!inside(point)) return {points, hit, reachesExit: same(point, level.exit)};
      const index = key(point);
      const state = index * 4 + direction;
      if (visited.has(state)) return {points, hit, reachesExit: false};
      visited.add(state);
      if (mirrors[index]) {
        hit.push(index);
        direction = reflect[mirrors[index]][direction];
      }
    }
  }

  return {size, lesson, headings, makeLevel, trace};
})();
