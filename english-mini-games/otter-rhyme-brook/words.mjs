const groups = [
  [['cat', 'hat', 'cap', 'cut'], ['mat', 'rat', 'map', 'met']],
  [['pen', 'ten', 'pet', 'pin'], ['hen', 'men', 'hem', 'ham']],
  [['log', 'dog', 'dot', 'leg'], ['fog', 'hog', 'fig', 'fox']],
  [['ship', 'lip', 'lid', 'shop'], ['dip', 'tip', 'dig', 'tap']],
  [['cup', 'pup', 'pun', 'cap'], ['pup', 'up', 'pop', 'pot']],
  [['bed', 'red', 'bell', 'bad'], ['fed', 'led', 'leg', 'fad']],
  [['hop', 'top', 'hot', 'hip'], ['pop', 'mop', 'map', 'pot']],
  [['fish', 'dish', 'fit', 'dash'], ['wish', 'fish', 'wash', 'wit']],
  [['bug', 'rug', 'rub', 'bag'], ['mug', 'hug', 'mud', 'hog']],
  [['cap', 'map', 'mat', 'cup'], ['tap', 'nap', 'tip', 'tan']],
  [['duck', 'luck', 'lick', 'dust'], ['truck', 'duck', 'track', 'drum']],
  [['bell', 'shell', 'shed', 'ball'], ['well', 'tell', 'wall', 'wet']],
];

export const wordBank = [...new Set(groups.flat(2))].sort();
export const count = groups.length;

export function questionFor({ id, attempt }, seed) {
  const [word, answer, ...distractors] = groups[id][attempt % 2];
  const options = shuffleOptions([answer, ...distractors], { id, attempt }, seed);
  const ending = word.match(/[aeiou].*$/)[0];
  return { word, answer, options, ending };
}

export function shuffleOptions(choices, { id, attempt }, seed) {
  const options = [...choices];
  let random = (seed ^ Math.imul(id + 1, 0x9e3779b9) ^ Math.imul(attempt + 1, 0x85ebca6b)) >>> 0;
  for (let tail = options.length - 1; tail > 0; tail--) {
    random = Math.imul(random ^ random >>> 16, 0x45d9f3b) >>> 0;
    const other = random % (tail + 1);
    [options[tail], options[other]] = [options[other], options[tail]];
  }
  return options;
}
