export const WORDS = [
  {id:'leaf',word:'leaf',zh:'树叶',tip:'一片绿色的树叶',article:'a'},
  {id:'flower',word:'flower',zh:'花',tip:'一朵粉色的花',article:'a'},
  {id:'mushroom',word:'mushroom',zh:'蘑菇',tip:'带着红色伞盖的蘑菇',article:'a'},
  {id:'acorn',word:'acorn',zh:'橡子',tip:'戴着小帽子的橡树果实',article:'an'},
  {id:'butterfly',word:'butterfly',zh:'蝴蝶',tip:'展开橙色翅膀的蝴蝶',article:'a'},
  {id:'feather',word:'feather',zh:'羽毛',tip:'一根蓝色的羽毛',article:'a'},
  {id:'shell',word:'shell',zh:'贝壳',tip:'一枚粉色的螺旋贝壳',article:'a'},
  {id:'pine-cone',word:'pine cone',zh:'松果',tip:'棕色、一层层展开的松果',article:'a'},
  {id:'map',word:'map',zh:'地图',tip:'画着路线的地图',article:'a'},
  {id:'basket',word:'basket',zh:'篮子',tip:'有提手的藤编篮子',article:'a'},
  {id:'lantern',word:'lantern',zh:'提灯',tip:'亮着暖黄色灯光的提灯',article:'a'},
  {id:'letter',word:'letter',zh:'信',tip:'封好、带着红色火漆的信',article:'a'},
];

WORDS.forEach(word => {
  word.image = `assets/${word.id}.webp`;
});

export const PHRASES = [
  ['leaf', 'a green leaf', '一片绿叶', 'yellow-leaf', 'a yellow leaf', '一片黄叶'],
  ['flower', 'a pink flower', '一朵粉色的花', 'white-flower', 'a white flower', '一朵白花'],
  ['mushroom', 'a red mushroom', '一朵红蘑菇', 'brown-mushroom', 'a brown mushroom', '一朵棕色蘑菇'],
  ['acorn', 'a brown acorn', '一颗棕色橡子', 'green-acorn', 'a green acorn', '一颗绿色橡子'],
  ['butterfly', 'an orange butterfly', '一只橙色蝴蝶', 'blue-butterfly', 'a blue butterfly', '一只蓝色蝴蝶'],
  ['feather', 'a blue feather', '一根蓝色羽毛', 'white-feather', 'a white feather', '一根白色羽毛'],
  ['shell', 'a spiral shell', '一个螺旋形贝壳', 'fan-shell', 'a fan-shaped shell', '一个扇形贝壳'],
  ['pine-cone', 'an open pine cone', '一个鳞片张开的松果', 'closed-pine-cone', 'a closed pine cone', '一个鳞片合拢的松果'],
  ['map', 'an unfolded map', '一张展开的地图', 'folded-map', 'a folded map', '一张折起来的地图'],
  ['basket', 'a brown basket', '一个棕色篮子', 'red-basket', 'a red basket', '一个红色篮子'],
  ['lantern', 'a lit lantern', '一盏点亮的提灯', 'unlit-lantern', 'an unlit lantern', '一盏没点亮的提灯'],
  ['letter', 'a sealed envelope', '一个封好的信封', 'open-envelope', 'an open envelope', '一个打开的信封'],
].flatMap(([asset, word, zh, otherAsset, otherWord, otherZh]) =>
  [[asset, word, zh], [otherAsset, otherWord, otherZh]].map(([image, english, chinese]) => ({
    id: `phrase:${image}`, word: english, zh: chinese, image: `assets/${image}.webp`, group: asset,
  }))
);

const readingNotes=[
 ['It grows on a tree. It is green and thin.','It can fall from a tree on a windy day.'],
 ['It has petals. Look for the one with a pink bloom.','You can pick it and put it in a vase.'],
 ['It grows near the ground and looks like a small umbrella.','Find the one with a red cap and a short stem.'],
 ['A squirrel may hide this little nut. It has a cap.','Find a small brown nut from an oak tree.'],
 ['It has two colorful wings and can fly from flower to flower.','It is an insect with orange wings.'],
 ['It comes from a bird and is very light.','Find the thin blue thing from a bird’s wing.'],
 ['You can find it at the beach. It has a hard, curled shape.','It came from the sea and looks like a little spiral.'],
 ['It grows on a pine tree. Its brown scales are open.','Look for the rough brown thing that holds pine seeds.'],
 ['It shows paths and places. Open it when you are lost.','You can use it to find the way through the woods.'],
 ['It is woven and has a handle. You can carry fruit in it.','It can hold several apples and has a handle on top.'],
 ['It gives light and has a handle, so you can carry it.','Find the light you can take outside at night.'],
 ['It is a message you can send by post. It has a red seal.','Someone wrote a message and put it inside this envelope.'],
];
export const CLUES=WORDS.map((word,index)=>({...word,id:'clue:'+word.id,clues:readingNotes[index]}));

export const byId = (id, deck = WORDS) => deck.find(w => w.id === id) ?? WORDS.find(w => w.id === id);
export const normalizeWord = word => word.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
const withoutArticle = word => normalizeWord(word).replace(/^(a|an|the) /, '');
const sameMeaning = word => word.zh.normalize('NFKC').replace(/[\p{P}\s]/gu, '');
const builtInImages = new Map([...WORDS, ...PHRASES].map(w => [withoutArticle(w.word), w.image]));
builtInImages.set('envelope', 'assets/letter.webp');
builtInImages.set('pine-cone', 'assets/pine-cone.webp');

export function builtInImage(word) {
  return builtInImages.get(withoutArticle(word)) ?? '';
}

export function shuffle(items, rng = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function question(id, deck, rng, previousChoices) {
  const target = byId(id, deck);
  const mode = target.image ? 'image' : 'text';
  const choiceKey = mode === 'image' ? word => word.image : sameMeaning;
  const used = new Set([choiceKey(target)]);
  const distractors = [];
  const peers = shuffle(deck.filter(word => word.group && word.group === target.group), rng);
  const candidates = [...peers, ...shuffle(deck, rng), ...shuffle(WORDS, rng)];
  for (const candidate of candidates) {
    const key = choiceKey(candidate);
    if (!key || used.has(key) || withoutArticle(candidate.word) === withoutArticle(target.word)
      || sameMeaning(candidate) === sameMeaning(target)) continue;
    used.add(key);
    distractors.push(candidate.id);
    if (distractors.length === 3) break;
  }
  const choices = shuffle([id, ...distractors], rng);
  if (previousChoices && choices.indexOf(id) === previousChoices.indexOf(id)) {
    choices.push(choices.shift());
  }
  return {id, choices, mode, alternate: Boolean(previousChoices), assisted: false, wrong: false};
}

export function newRound(album = [], sound = true, rng = Math.random, deck = WORDS) {
  return {
    version: 1, queue: shuffle(deck, rng).map(({id}) => question(id, deck, rng)),
    index: 0, phase: 'choose', mastered: [], album: [...album], sound, deliveries: 0,
  };
}

export const current = state => state.queue[state.index];

export function markHelp(state) {
  if (state.phase === 'choose') current(state).assisted = true;
}

export function select(state, id) {
  if (state.phase !== 'choose' || !current(state).choices.includes(id)) return 'ignored';
  if (id !== current(state).id) {
    current(state).wrong = true;
    return 'wrong';
  }
  state.phase = 'packed';
  return 'correct';
}

export function deliver(state, rng = Math.random, deck = WORDS) {
  if (state.phase !== 'packed') return null;
  const {id, choices, assisted, wrong} = current(state);
  const review = assisted || wrong;
  let earned = false;
  if (review) {
    const index = Math.min(state.index + 4, state.queue.length);
    state.queue.splice(index, 0, question(id, deck, rng, choices));
  } else {
    if (!state.mastered.includes(id)) state.mastered.push(id);
    if (!state.album.includes(id)) {
      state.album.push(id);
      earned = true;
    }
  }
  state.deliveries++;
  state.phase = 'delivered';
  return {earned, review, id};
}

export function next(state) {
  if (state.phase !== 'delivered') return false;
  state.index++;
  state.phase = state.index >= state.queue.length ? 'finished' : 'choose';
  if (state.index > state.mastered.length + 120 && state.phase !== 'finished') {
    state.queue.splice(0, state.index);
    state.index = 0;
  }
  return true;
}

export function validSave(state, deck = WORDS) {
  const ids = new Set(deck.map(word => word.id));
  const validIds = values => Array.isArray(values) && new Set(values).size === values.length
    && values.every(id => ids.has(id));
  if (state?.version !== 1 || !Array.isArray(state.queue) || !state.queue.length
    || !Number.isInteger(state.index) || state.index < 0
    || !['choose', 'packed', 'delivered', 'finished'].includes(state.phase)
    || !validIds(state.album) || !validIds(state.mastered)
    || !Number.isInteger(state.deliveries) || state.deliveries < 0) return false;
  if (!(state.phase === 'finished' ? state.index === state.queue.length : state.index < state.queue.length)) return false;
  return state.queue.every(q => ids.has(q.id)
    && Array.isArray(q.choices) && q.choices.length === 4 && new Set(q.choices).size === 4
    && q.choices.includes(q.id) && q.choices.every(id => byId(id, deck))
    && (q.mode === 'text' || q.choices.every(id => byId(id, deck).image)));
}
