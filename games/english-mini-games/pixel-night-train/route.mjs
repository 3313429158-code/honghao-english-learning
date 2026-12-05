export const WIDTH = 6;
export const HEIGHT = 5;
export const SIZE = WIDTH * HEIGHT;

const DIRECTIONS = {
  right: [1, 0, '右'],
  left: [-1, 0, '左'],
  up: [0, -1, '上'],
  down: [0, 1, '下'],
};
const distances = ['', 'one', 'two', 'three'];

export const STATIONS = [
  {name: '松针站', label: '方向与步数', color: '#f8c67e'},
  {name: '跨溪站', label: '两段路线', color: '#9be3c6'},
  {name: '月台站', label: '三段路线', color: '#c5b6f8'},
  {name: '极光雪站', label: '四段路线', color: '#b7ded8'},
  {name: '雪岭邮站', label: '罗盘方向', color: '#f6cdaf'},
];

export const MISSIONS = [
  {start: [1, 2], commands: [['right', 2]], water: [[0, 1], [5, 4], [4, 0]], trees: [[2, 4], [4, 2], [5, 1]]},
  {start: [3, 3], commands: [['up', 2]], water: [[1, 4], [4, 2], [0, 0]], trees: [[1, 2], [4, 0], [5, 4]]},
  {start: [4, 1], commands: [['left', 3]], water: [[1, 4], [4, 4], [5, 0]], trees: [[2, 0], [5, 3], [0, 2]]},
  {start: [1, 1], commands: [['down', 2], ['right', 2]], water: [[3, 0], [4, 1], [4, 2], [0, 4]], trees: [[0, 2], [2, 2], [4, 3], [5, 4]]},
  {start: [4, 3], commands: [['left', 2], ['up', 2]], water: [[1, 4], [4, 1], [5, 1], [5, 2]], trees: [[0, 0], [1, 2], [3, 2], [5, 4]]},
  {start: [1, 3], commands: [['up', 2], ['right', 3]], water: [[1, 0], [4, 4], [0, 2], [5, 3]], trees: [[0, 0], [2, 3], [3, 2], [5, 0]]},
  {start: [1, 3], commands: [['right', 2], ['up', 2], ['right', 2]], water: [[0, 1], [1, 0], [3, 4], [4, 4]], trees: [[0, 3], [1, 4], [2, 2], [4, 2]]},
  {start: [4, 1], commands: [['down', 2], ['left', 3], ['up', 1]], water: [[0, 1], [0, 2], [5, 2], [5, 3]], trees: [[1, 0], [2, 2], [4, 4], [2, 4]]},
  {start: [2, 1], commands: [['right', 2], ['down', 3], ['left', 3]], water: [[0, 2], [1, 2], [5, 3], [5, 4]], trees: [[0, 1], [2, 0], [3, 3], [5, 1]]},
  {start:[0,4], commands:[['right',2],['up',3],['right',2],['down',2]], water:[[0,0],[5,1],[5,3]], trees:[[1,1],[3,3],[5,4]]},
  {start:[5,3], commands:[['left',3],['up',2],['left',2],['down',3]], water:[[4,4],[1,0],[3,2]], trees:[[4,1],[5,4],[1,4]]},
  {start:[0,1], commands:[['right',3],['down',2],['right',2],['up',3]], water:[[0,4],[2,2],[4,0]], trees:[[1,4],[1,3],[4,2]]},
  {start:[1,4], commands:[['up',3],['right',3],['down',2],['left',2]], water:[[0,0],[5,1],[4,4]], trees:[[0,2],[3,2],[5,4]], compass:true},
  {start:[5,4], commands:[['left',3],['up',3],['right',2],['up',1],['left',3]], water:[[0,4],[3,2],[5,0]], trees:[[0,2],[1,3],[5,2]], compass:true},
  {start:[0,4], commands:[['up',3],['right',2],['down',2],['right',3],['up',3]], water:[[1,0],[3,2],[3,4]], trees:[[1,2],[3,0],[4,1]], compass:true},
];

export const indexOf = (x, y) => y * WIDTH + x;
export const coordsOf = index => [index % WIDTH, Math.floor(index / WIDTH)];
const onMap = (x, y) => x >= 0 && x < WIDTH && y >= 0 && y < HEIGHT;

export function move(index, direction) {
  const [x, y] = coordsOf(index);
  const [dx, dy] = DIRECTIONS[direction];
  return onMap(x + dx, y + dy) ? indexOf(x + dx, y + dy) : null;
}

export const adjacent = (from, to) => Object.keys(DIRECTIONS).some(direction => move(from, direction) === to);

export function routeFor(start, commands) {
  const route = [start];
  for (const [direction, count] of commands) {
    for (let step = 0; step < count; step++) {
      const cell = move(route.at(-1), direction);
      if (cell === null) return null;
      route.push(cell);
    }
  }
  return route;
}

export function missionFor(id, attempt = 0) {
  const plan = MISSIONS[id];
  const original = indexOf(...plan.start);
  if (!attempt) {
    return {...plan, start: original, water: plan.water.map(point => indexOf(...point)),
      trees: plan.trees.map(point => indexOf(...point))};
  }
  const alternatives = Array.from({length: SIZE}, (_, cell) => cell)
    .filter(cell => cell !== original && routeFor(cell, plan.commands));
  const start = alternatives.length ? alternatives[(id + attempt - 1) % alternatives.length] : original;
  const route = routeFor(start, plan.commands);
  const scenery = Array.from({length: SIZE}, (_, cell) => (cell * 11 + id * 7 + attempt * 3) % SIZE)
    .filter(cell => !route.includes(cell));
  return {...plan, start, water: scenery.slice(0, 3), trees: scenery.slice(3, 7)};
}

export function commandText([direction, distance], order, compass = false) {
  const cardinal = {up:['north','北'],down:['south','南'],left:['west','西'],right:['east','东']};
  const lead = order ? 'Then go' : 'Go';
  const squares = distance === 1 ? 'square' : 'squares';
  return {
    en: `${lead} ${compass?cardinal[direction][0]:direction} ${distances[distance]} ${squares}.`,
    zh: `${order ? '接着' : ''}向${compass?cardinal[direction][1]:DIRECTIONS[direction][2]}走 ${distance} 格。`,
  };
}

export function judgeRoute(path, mission) {
  const expected = routeFor(mission.start, mission.commands);
  if (path.length !== expected.length) return {kind: 'length', count: expected.length - 1};
  const firstWrong = expected.findIndex((cell, index) => cell !== path[index]);
  if (firstWrong < 0) return {kind: 'correct', count: path.length - 1};
  let length = 0;
  for (const [index, [, count]] of mission.commands.entries()) {
    length += count;
    if (firstWrong <= length) return {kind: 'wrong', step: index + 1, tile: firstWrong, cell: path[firstWrong]};
  }
}

export const freshGame = () => ({
  version: 1, queue: MISSIONS.map((_, id) => ({id, attempt: 0})), mastered: [],
  path: [], assisted: false, wrong: false, phase: 'draw', sound: true,
});

export function recordArrival(state) {
  const [mission] = state.queue;
  if (state.phase !== 'draw' || !mission) return;
  if (state.assisted || state.wrong) {
    state.queue.push({...mission, attempt: mission.attempt + 1});
  } else if (!state.mastered.includes(mission.id)) {
    state.mastered.push(mission.id);
  }
  state.phase = 'arrived';
}

export function nextMission(state) {
  if (state.phase !== 'arrived') return;
  state.queue.shift();
  state.path = [];
  state.assisted = false;
  state.wrong = false;
  state.phase = state.queue.length ? 'draw' : 'finished';
}

export function validGame(state) {
  const validId = id => Number.isInteger(id) && id >= 0 && id < MISSIONS.length;
  if (state?.version !== 1 || !Array.isArray(state.queue) || !Array.isArray(state.mastered)
      || !Array.isArray(state.path) || !['draw', 'arrived', 'finished'].includes(state.phase)
      || !state.queue.every(item => validId(item.id) && Number.isInteger(item.attempt) && item.attempt >= 0)
      || !state.mastered.every(validId) || !state.path.every(cell => Number.isInteger(cell) && cell >= 0 && cell < SIZE)) return false;
  if (state.phase === 'finished') return state.queue.length === 0 && state.mastered.length >= 9;
  return state.queue.length > 0;
}
