import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const set = (definition, make) => ({...definition, make});
const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const habits = [
  ['Milo',['plays chess','play chess'],['draws a cat','draw a cat'],['reads comics','read comics']],
  ['I',['ride a bike','ride a bike'],['feed the fish','feed the fish'],['read a book','read a book']],
  ['Ada and Bo',['cook pasta','cook pasta'],['play cards','play cards'],['practise English','practise English']],
  ['My sister',['walks the dog','walk the dog'],['waters the plants','water the plants'],['plays the drums','play the drums']],
  ['You',['go skating','go skating'],['paint a picture','paint a picture'],['read stories','read stories']],
  ['The puppy',['sleeps outside','sleep outside'],['runs in the park','run in the park'],['plays with a ball','play with a ball']],
  ['We',['make soup','make soup'],['play football','play football'],['visit the library','visit the library']],
  ['Nina',['swims after school','swim after school'],['plays the piano','play the piano'],['helps in the kitchen','help in the kitchen']],
  ['My friends',['play music','play music'],['make posters','make posters'],['run in the park','run in the park']],
  ['Our teacher',['rides to school','ride to school'],['checks the plants','check the plants'],['reads a story','read a story']],
  ['They',['build models','build models'],['play badminton','play badminton'],['visit the lake','visit the lake']],
  ['Tao',['writes a diary','write a diary'],['cleans his desk','clean his desk'],['washes his bike','wash his bike']]
];
export const felt = set({
  no:37,mode:'felt',dir:'felt-habit-club',title:'毛线习惯翻牌',style:'毛毡毛线世界',
  skill:'语法 · 一般现在时与 don’t / doesn’t',
  help:'翻开题目指定的星期毛毡袋，看这项习惯当天做还是不做，再缝上一条正确的句子。',
  pairs:habits,
  keywords:'一般现在时 · 翻星期毛毡袋，辨析第三人称单数、don’t 与 doesn’t'
}, ([person,...actions],v,id) => {
  const [rightVerb,base] = actions[v];
  const singular = rightVerb !== base;
  const wrongVerb = singular ? base : {
    'ride a bike':'rides a bike','feed the fish':'feeds the fish','read a book':'reads a book',
    'cook pasta':'cooks pasta','play cards':'plays cards','practise English':'practises English',
    'go skating':'goes skating','paint a picture':'paints a picture','read stories':'reads stories',
    'make soup':'makes soup','play football':'plays football','visit the library':'visits the library',
    'play music':'plays music','make posters':'makes posters','run in the park':'runs in the park',
    'build models':'builds models','play badminton':'plays badminton','visit the lake':'visits the lake'
  }[base];
  const deck = order(days,id*11+v*13).slice(0,4).sort((a,b)=>days.indexOf(a)-days.indexOf(b));
  const day = (id+v*3)%4;
  const yes = Boolean((Math.floor(id/2)+v)%2);
  const rightNeg = singular ? "doesn't" : "don't";
  const wrongNeg = singular ? "don't" : "doesn't";
  const body = yes ? rightVerb : rightNeg + ' ' + base;
  const answer = person + ' ' + body + ' on ' + deck[day] + 's.';
  const bad = yes ? [wrongVerb,rightNeg+' '+base,wrongNeg+' '+base]
    : [wrongNeg+' '+base,rightVerb,rightNeg+' '+(singular ? rightVerb : wrongVerb)];
  return {days:deck,day,answer,line:order([answer,...bad.map(verb=>person+' '+verb+' on '+deck[day]+'s.')],id*17+v*9),
    clues:deck.map((_name,i) => i === day ? (yes ? '✓ Every week' : '× Not that day') : ((i+id)%2 ? '✓ Every week' : '× Not that day')),
    prompt:[en('Weekly planner · ' + person + '\nActivity: ' + base + '\nCheck ' + deck[day] + '.')],speech:'Check ' + deck[day] + '. Activity: ' + base + '.',
    hint:'先区分这一天做还是不做。' + (singular ? '主语是第三人称单数，用 doesn’t＋动词原形。' : '主语用 don’t＋动词原形来表达否定。') + ' 肯定句再检查动词是否要变形。',
    explain:answer};
});


export default felt;
