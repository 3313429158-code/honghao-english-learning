import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const set = (definition, make) => ({...definition, make});
const river = [
 [['We left before sunrise.','A thin mist lay over the river.','We heard two herons on the far bank.'],[['The boat left before the sun came up.',0],['There was no mist on the river.',1],['The boat was painted red.',null]]],
 [['The ferry stopped at the east bank.','Mira waited there with a basket.','The last ferry left at six.'],[['Mira had a basket.',1],['The ferry stopped on the west bank.',0],['Mira bought the basket at the market.',null]]],
 [['The small bridge was closed for repairs.','We crossed on a wooden boat.','A light rain began at noon.'],[['The group used a boat to cross.',1],['The rain started in the early morning.',2],['The boat belonged to Nina.',null]]],
 [['Three people carried bags of rice.','They put the rice in a dry shed.','The shed stood beside the path.'],[['The bags were filled with rice.',0],['The shed stood far from the path.',2],['The three people were brothers.',null]]],
 [['We saw a white bird on a rock.','It flew away when the boat came close.','The water was colder than yesterday.'],[['The water was colder than it was the day before.',2],['The bird stayed on the rock as the boat approached.',1],['The rock was taller than the boat.',null]]],
 [['I tied a blue cloth to a branch.','The cloth showed where the path turned.','We reached home before dark.'],[['The cloth marked the turn.',1],['The cloth was yellow.',0],['The branch fell into the water.',null]]],
 [['The boy took off his shoes.','He carried them in his left hand.','He crossed in ankle-deep water.'],[['He carried his shoes in one hand.',1],['The water was deep enough to reach his knees.',2],['His socks were in his pocket.',null]]],
 [['Only one lantern was lit at the landing.','The fishers returned just after dark.','They had caught no fish.'],[['The fishers returned at night.',1],['The fishers came back with some fish.',2],['It had been windy all afternoon.',null]]],
 [['The river was too high for the path.','We walked along the hill road instead.','The walk took forty minutes.'],[['The group used the hill road.',1],['They walked for less than half an hour.',2],['The hill road was made of stone.',null]]],
 [['A market opened on the north bank.','Two boats sold fruit from their decks.','The sellers packed up when rain began.'],[['Fruit was sold on boats.',1],['The rain began after the sellers packed up.',2],['Each boat held the same kind of fruit.',null]]],
 [['Lin heard a bell from the near bank.','She waited beside a willow tree.','The ferry arrived ten minutes later.'],[['Lin waited near a tree.',1],['The sound came from the far bank.',0],['She was the only person waiting.',null]]],
 [['At last the clouds moved away.','We saw snow on the distant hills.','The sun had already reached the river.'],[['The distant hills had snow on them.',1],['The clouds stayed in place.',0],['The nearest hill had a house on top.',null]]]
];
export const ink = set({
  no:41,mode:'ink',dir:'ink-river-records',title:'墨渡见闻录',style:'水墨写意',
  skill:'阅读理解 · 符合、相反、原文没提',
  help:'读三句渡口见闻。先给结论盖印，再圈出原文中的一句证据。原文没提时勾选「没有一句能证明」。',
  pairs:river,
  keywords:'英语阅读 · 真、假、未提及，用一句原文佐证判断'
}, ([lines,statements],v,id) => {
  const verdict = (v+id)%3;
  const [claim,line] = statements[verdict];
  return {lines,verdict,evidence:line===null ? lines.length : line,
    prompt:[zh('判断这条结论'),en(claim)],speech:lines.join(' ')+' Statement: '+claim,
    hint:'与原文冲突才是「相反」。找不到能支持或推翻的句子时，选「原文没说」。',
    explain:line===null ? '这三句都没有交代这件事。' : (verdict===0 ? '原文支持：' : '原文写的是：')+lines[line]};
});

export default ink;
