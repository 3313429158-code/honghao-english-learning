import { count, questionFor, shuffleOptions } from './words.mjs?v=2.1';

const listening = [
  [['cap', 'cup', 'cut'], ['map', 'mop', 'mat']],
  [['pen', 'pin', 'pet'], ['men', 'met', 'mat']],
  [['ship', 'shop', 'lip'], ['tap', 'tip', 'top']],
  [['bed', 'bad', 'red'], ['fed', 'fad', 'led']],
  [['duck', 'dog', 'luck'], ['bug', 'bag', 'rug']],
  [['fish', 'dish', 'fit'], ['wish', 'fish', 'wit']],
];

// Each spelling task contrasts three vowels and three word endings.
const spelling = [
  [['cat', 'm', 'ei', ['p', 'n']], ['hat', 'r', 'uo', ['p', 'g']]],
  [['ten', 'p', 'ai', ['t', 'd']], ['men', 'h', 'ai', ['m', 'd']]],
  [['tip', 'd', 'ao', ['t', 'g']], ['dip', 'l', 'ae', ['d', 'g']]],
  [['hop', 'm', 'au', ['t', 'g']], ['pop', 't', 'ai', ['t', 'g']]],
  [['mug', 'r', 'ao', ['b', 'n']], ['hug', 'b', 'ao', ['n', 'd']]],
  [['dish', 'f', 'ae', ['t', 'g']], ['fish', 'w', 'ae', ['t', 'g']]],
];

const vowelNames = {
  a: '短元音 a，像 cat', e: '短元音 e，像 pen', i: '短元音 i，像 pin',
  o: '短元音 o，像 log', u: '短元音 u，像 cup',
};

export const trails = {
  rhyme: { name: '押韵石滩', instruction: '哪块石头上的词，和它押韵？', count },
  listen: { name: '回声溪湾', instruction: '先听单词，再点出你听到的那块石头。', count: listening.length },
  spell: { name: '拼词浅滩', instruction: '用给定的开头，拼一个和题词押韵的单词。', count: spelling.length },
  mixed: { name: '柳湾接力', instruction: '把押韵、听辨和拼词连成一趟过溪。', count: 18 },
};

export const kindFor=(trail,entry)=>trail==='mixed'?['rhyme','listen','spell'][(entry?.id??0)%3]:trail;
export function lessonFor(trail, entry, seed) {
  if(trail==='mixed'){
    const mode=kindFor(trail,entry);
    const id=Math.floor(entry.id/3)+(mode==='rhyme'?6:0);
    return lessonFor(mode,{...entry,id},seed^0x1d4abfe3);
  }
  if (trail === 'rhyme') return questionFor(entry, seed);
  if (trail === 'listen') {
    const words = listening[entry.id][entry.attempt % 2];
    const word = words[0];
    const vowel = word.match(/[aeiou]/)[0];
    return {
      word, answer: word,
      options: shuffleOptions(words, entry, seed),
      hint: '注意中间的声音。' + vowelNames[vowel] + '。',
    };
  }

  const [word, onset, otherVowels, otherTails] = spelling[entry.id][entry.attempt % 2];
  const [, vowel, tail] = word.match(/^[^aeiou]*([aeiou])(.+)$/);
  return {
    word, onset, vowel, tail, ending: vowel + tail,
    answer: onset + vowel + tail,
    vowels: shuffleOptions([vowel, ...otherVowels], entry, seed),
    tails: shuffleOptions([tail, ...otherTails], entry, seed ^ 0x6b45527b),
  };
}
