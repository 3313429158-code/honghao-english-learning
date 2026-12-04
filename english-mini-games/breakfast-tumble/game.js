import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const spin = (items, times) => items[times % items.length];
export const set = (record, make) => ({...record, make});
export const breakfast = set({
  no:32, mode:'breakfast', dir:'breakfast-tumble', title:'翻滚早餐台', style:'夸张喜剧3D',
  skill:'单词与动作短语 · 抢救早餐',
  help:'读英文订单，先拨手柄，再拨箭头试跑。两个动作都对，再把早餐送上盘。',
  pairs:[
    ['Slide','left','toast','pancake','tray','把物品平移到左边。'],
    ['Slide','right','waffle','toast','plate','把物品平移到右边。'],
    ['Lift','up','bun','muffin','roll','向上提起。'],
    ['Press','down','patty','toast','waffle','从上往下按。'],
    ['Turn','around','plate','tray','pan','沿平面转动。'],
    ['Push','in','rack','tray','drawer','往机器里推进去。'],
    ['Pull','out','tray','drawer','rack','从机器里拉出来。'],
    ['Flip','over','pancake','waffle','toast','把有正反面的东西翻面。'],
    ['Slide','left','plate','bowl','bun','沿台面向左滑。'],
    ['Flip','over','toast','pancake','patty','让另一面朝上。'],
    ['Press','down','dough','bun','patty','动词是向下用力按的意思。'],
    ['Pull','out','drawer','rack','tray','从里面朝外拉。']
  ],
  keywords:'英语动作词 · 拨手柄和方向盘，练 slide、lift、press、turn、push、pull、flip'
}, ([tool,move,x,y,z,gloss], v, id) => {
  const prop = spin([x,y,z],v);
  const text = v === 1 ? 'Please ' + tool.toLowerCase() + ' the ' + prop + ' ' + move + '.'
    : v === 2 ? 'To finish, ' + tool.toLowerCase() + ' the ' + prop + ' ' + move + '.'
    : tool + ' the ' + prop + ' ' + move + '.';
  const toolBank = {Slide:['Turn','Push','Flip'], Lift:['Press','Pull','Turn'], Press:['Lift','Push','Slide'], Turn:['Flip','Slide','Lift'], Push:['Pull','Press','Slide'], Pull:['Push','Lift','Slide'], Flip:['Turn','Press','Slide']};
  const moveBank = {left:['right','up','down'],right:['left','up','down'],up:['down','in','out'],down:['up','left','right'],
    around:['over','left','right'],over:['around','down','in'],in:['out','up','down'],out:['in','down','up']};
  return {
    prop,tool,move,tools:order([tool,...toolBank[tool]],id*11+v*5),moves:order([move,...moveBank[move]],id*13+v*7+3),
    prompt:[en(text)],speech:text,hint:'「' + tool.toLowerCase() + ' ' + move + '」' + gloss,explain:text
  };
});


export default breakfast;
