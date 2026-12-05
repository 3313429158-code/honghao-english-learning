import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const spin = (items, times) => items[times % items.length];
export const set = (record, make) => ({...record, make});
const leaves = [
  [['long','round'],['smooth','rough'],['green','brown']],
  [['flat','curled'],['soft','hard'],['red','purple']],
  [['wide','narrow'],['dry','wet'],['orange','yellow']],
  [['small','large'],['thick','thin'],['dark green','light green']],
  [['pointed','round'],['smooth','bumpy'],['brown','yellow']],
  [['short','long'],['soft','rough'],['red','green']]
];
export const field = set({
  no:33,mode:'field',dir:'field-guide-desk',title:'秋林标本修复室',style:'绘画感3D',
  skill:'短文阅读 · 同时核对三个特征',
  help:'读调查员的记录，划去每张与记录有一处不符的标本，留下唯一能装裱的一张。',
  pairs:[
    [0,[0,0,0]],[1,[1,0,0]],[2,[1,1,0]],[3,[0,1,1]],[4,[0,0,1]],[5,[1,0,0]],
    [0,[1,1,0]],[1,[0,1,1]],[2,[0,0,1]],[3,[1,0,0]],[4,[1,1,0]],[5,[0,1,1]]
  ],
  keywords:'英语阅读 · 从形状、触感和颜色三条描述排除标本'
}, ([bank,bits],v,id) => {
  const pool = leaves[(bank + v*2) % leaves.length];
  const code = bits.map((b,i) => (b + Number(v !== 0 && i === v - 1)) % 2);
  const names = spin([['Specimen A','Specimen B','Specimen C','Specimen D'],['Tray 1','Tray 2','Tray 3','Tray 4'],['Tag W','Tag X','Tag Y','Tag Z']],v);
  const combinations = order([code,...code.map((_b,i) => code.map((k,j) => j===i ? 1-k : k))],id*5+v*13);
  const cards = combinations.map((pattern,i) => ({name:names[i],traits:pattern.map((b,i) => pool[i][b])}));
  const answer = combinations.indexOf(code);
  const only = cards[answer];
  const fact = 'The leaf is ' + only.traits[0] + ' and feels ' + only.traits[1] + '. Its colour is ' + only.traits[2] + '.';
  return {
    cards,answer,prompt:[en(v===1 ? 'Our field note: ' + fact : fact)],speech:fact,
    hint:'三条条件必须同时满足。检查形状、手摸起来的感觉、以及颜色。',explain:only.name + ' 同时符合 ' + only.traits.join('、') + '。'
  };
});


export default field;
