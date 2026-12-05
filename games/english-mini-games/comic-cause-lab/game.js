import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const spin = (items, times) => items[times % items.length];
export const set = (record, make) => ({...record, make});
export const comic = set({
  no:34,mode:'comic',dir:'comic-cause-lab',title:'漫画因果接线局',style:'漫画混合渲染',
  skill:'连词成句 · because、so、but',
  help:'交换两格分镜，把它们摆成要求的关系。接上连词后，轨道会拼出完整的台词。',
  pairs:[
    ['so','the wind grew stronger','the kite flew away','the rain began','the match stopped','the stream rose','the bridge closed'],
    ['Because','the bus was late','we missed the first song','the shop was shut','we went home','the lift was broken','we took the stairs'],
    ['but','the package looked small','it was very heavy','the door looked old','it opened easily','the soup smelled good','it tasted strange'],
    ['so','the power went out','the room became dark','the ice melted','the floor got wet','the sun came out','the snow began to melt'],
    ['Because','I forgot my pencil','I borrowed one from May','Finn felt cold','he put on his coat','Ada was hungry','she made a sandwich'],
    ['but','Mia was tired','she finished the race','the puzzle looked hard','Ben solved it quickly','the map looked clear','we still got lost'],
    ['so','the ball rolled under the sofa','we moved the sofa','the rehearsal ended','we went inside','Leo dropped his glove','he went back for it'],
    ['Because','the path was muddy','we took the road','the river was high','we stayed on this side','the bench was wet','we sat on a rock'],
    ['but','the bag looked empty','there was a book inside','the hill looked steep','the walk was easy','the shutters were closed','light still came in'],
    ['so','the bread burned','we made new toast','the jar cracked','we used a bowl instead','the printer ran out of paper','we added more'],
    ['Because','the water was too shallow','the boat could not pass','the sign had fallen','we could not read it','the zipper was stuck','I could not open the bag'],
    ['but','Ana was afraid of dogs','she helped the lost puppy','Sam felt shy','he spoke in front of the class','the parcel was heavy','Lily carried it by herself']
  ],
  keywords:'连词成句 · 交换分镜、补接 because / so / but，读清因果和转折'
}, ([connector,...panels],v,id) => {
  const [cause,result] = panels.slice(v*2,v*2+2);
  const flip = Boolean((id + v) % 2);
  const rule = connector === 'so' ? '让原因在前，结果接在 so 后面。'
    : connector === 'Because' ? '用 Because 开头，把原因放在逗号前。'
    : '让第一眼的印象或原有情况在前，把出乎意料的情况放在 but 后。';
  const text = connector === 'Because' ? 'Because ' + cause + ', ' + result + '.'
    : cause[0].toUpperCase()+cause.slice(1) + ', ' + connector + ' ' + result + '.';
  return {connector,flip,panels:flip ? [result,cause] : [cause,result],connectors:order(['so','and','but','Because'],id*7+v),
    prompt:[zh(rule),en('Scene A: ' + cause + '\nScene B: ' + result)],speech:cause + '. ' + result + '.',
    hint:rule + ' 读一遍试接的整句，检查逻辑。',explain:text};
});


export default comic;
