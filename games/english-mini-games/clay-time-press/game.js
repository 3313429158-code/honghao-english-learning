import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const set = (definition, make) => ({...definition, make});
const verbs = [
 ['go','went','goed',['to the park','to the pool','to the library']],
 ['take','took','taked',['a photo','my lunch','a small bag']],
 ['see','saw','seed',['a red kite','a small bird','a rainbow']],
 ['eat','ate','eated',['an apple','some rice','a sandwich']],
 ['write','wrote','writed',['a short note','a letter','a list']],
 ['give','gave','gived',['May a pencil','Jo some bread','Finn a card']],
 ['find','found','finded',['my key','a shell','a coin']],
 ['make','made','maked',['a paper boat','tea','a small cake']],
 ['buy','bought','buyed',['a ticket','a postcard','some apples']],
 ['drink','drank','drinked',['some water','milk','some juice']],
 ['bring','brought','bringed',['my drum','some snacks','a torch']],
 ['catch','caught','catched',['the early bus','the ball','a small fish']]
];
export const clay = set({
  no:39,mode:'clay',dir:'clay-time-press',title:'黏土时间压印厂',style:'黏土定格',
  skill:'语法 · 一般现在时和不规则过去式',
  help:'选中黏土时间槽，再盖一枚词章。辨认时间线索，把两格压成自然的英文句子。',
  pairs:verbs,
  keywords:'语法 · 根据时间槽对比现在习惯与不规则动词过去式'
}, ([base,past,bad,objects],v,id) => {
  const thing = objects[v];
  const nowTime = ['Every Saturday','On Tuesdays','Most days'][v];
  const pastTime = ['Yesterday','Last Tuesday','One day last week'][v];
  const flip = Boolean((id+v)%2);
  const now = nowTime + ', I ____ ' + thing + '.';
  const then = pastTime + ', I ____ ' + thing + '.';
  return {forms:order([base,past,bad],id*17+v*7+5), lines:flip?[then,now]:[now,then],
    answer:flip?[past,base]:[base,past],prompt:[zh('一格是现在的习惯，另一格是过去发生的事。'),en('Verb: ' + base)],speech:'Now: ' + now + ' In the past: ' + then,
    hint:'用时间词区分「经常」与「过去」。这组是需要单独记住的不规则动词。',
    explain:base+' → '+past+'。'+then.replace('____',past)};
});


export default clay;
