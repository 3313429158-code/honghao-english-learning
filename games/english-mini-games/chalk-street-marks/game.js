import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const spin = (items, times) => items[times % items.length];
export const set = (record, make) => ({...record, make});
const wall = [
  [['apple','banana','carrot','pear'],['the long yellow fruit','the orange vegetable','the fruit that keeps the doctor away in a saying','the fruit with a narrow top and a wide bottom']],
  [['duck','frog','goat','bee'],['the bird that swims','the animal that jumps and lives near ponds','the farm animal with horns','the insect that makes honey']],
  [['scarf','glove','boot','belt'],['what you wear around your neck','what you put on a hand','what you wear on a foot on a rainy day','what you wear around your waist']],
  [['shelf','mirror','rug','stool'],['what holds books on a wall','what shows your face','what covers part of the floor','the seat with no back']],
  [['clock','compass','scale','ruler'],['what tells the time','what points north','what shows how heavy something is','what measures length in centimetres']],
  [['soup','toast','jam','salad'],['the hot food you eat with a spoon','the browned bread','the sweet fruit spread','the cold dish with mixed vegetables']],
  [['swim','curl','whistle','whisper'],['the action you might do in a pool','the action that changes a straight shape into a curve','the action that makes a tune by blowing','the action of speaking very softly']],
  [['wide','rough','shallow','empty'],['the opposite of narrow','the opposite of smooth','the opposite of deep','the opposite of full']],
  [['branch','root','bark','seed'],['the part that grows out of a tree trunk','the part that takes in water underground','the outer covering of a tree','what can grow into a new plant']],
  [['pillow','towel','comb','soap'],['what you rest your head on in bed','what you dry yourself with','what you use to tidy your hair','what you use with water to wash your hands']],
  [['backpack','notebook','eraser','pencil'],['the bag you carry on your back','the book you write notes in','what rubs away pencil marks','what you sharpen before writing']],
  [['ocean','stream','pond','waterfall'],['the huge body of salty water','the narrow flow of water','the small area of still water','the water that falls over an edge']]
];
const verbs = {
  circle:s => 'Circle ' + s + '.',
  cross:s => 'Cross out ' + s + '.',
  underline:s => 'Draw a line under ' + s + '.',
  star:s => 'Put a star on ' + s + '.'
};
const markHint = {circle:'circle＝圈起来',cross:'cross out＝划掉',underline:'draw a line under＝在下面画线',star:'put a star on＝标一颗星'};
export const marks = set({
  no:35,mode:'marks',dir:'chalk-street-marks',title:'涂鸦词墙',style:'草稿涂鸦3D',
  skill:'短语与词义 · 给墙上的词做标记',
  help:'按英文要求选笔刷，再点对应的词。同一支笔点两次可以擦掉标记。',
  pairs:wall.map((_row,i)=>i),
  keywords:'英语操作短语与词义 · Circle、cross out、draw a line under、put a star on'
}, (bank,v,id) => {
  const [base,gloss] = wall[(bank + v*3) % wall.length];
  const words = order(base,id*17+v*9);
  const pens = Object.keys(verbs);
  const keys = order(pens,id).slice(0, id < 4 ? 2 : 3);
  const places = order([0,1,2,3],id*11+v*17).slice(0,keys.length);
  const answer = Object.fromEntries(places.map((j,i)=>[words.indexOf(base[j]),keys[i]]));
  const text = places.map((j,i)=>verbs[keys[i]](gloss[j])).join('\n');
  return {words,pens,answer,count:places.length,prompt:[en(text)],speech:text,
    hint:'先看做什么标记，再看描述指哪个词。' + keys.map(key=>markHint[key]).join('；') + '。',
    explain:places.map((j,i)=>verbs[keys[i]](base[j])).join(' ')};
});


export default marks;
