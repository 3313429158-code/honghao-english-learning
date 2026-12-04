import {order} from '../forward-32-41-runtime/player.js';
const zh = text => ['zh-CN',text];
const en = text => ['en',text];
const set = (definition, make) => ({...definition, make});
const blocks = [
 ['rain','coat','A coat that keeps you dry in the rain.'],
 ['tooth','brush','A small brush for cleaning your teeth.'],
 ['light','house','A tall building that sends light to ships at night.'],
 ['book','shelf','A shelf where you keep books.'],
 ['foot','ball','A ball you kick in a match.'],
 ['back','pack','A bag with straps that you carry on your back.'],
 ['snow','man','A person-shaped figure made of snow.'],
 ['door','mat','A small mat by the door for wiping your shoes.'],
 ['sun','flower','A tall yellow flower that looks like the sun.'],
 ['sea','shell','The hard shell of a sea animal that you may find on a beach.'],
 ['mail','box','A box for letters that are delivered to your home.'],
 ['tea','pot','A pot with a handle for making and pouring tea.'],
 ['moon','light','The light from the moon.'],
 ['class','room','The room where a class meets for lessons.'],
 ['star','fish','A sea creature shaped like a star.'],
 ['cup','cake','A small cake baked in a paper cup.']
];
export const bricks = set({
  no:38,mode:'bricks',dir:'brick-word-dock',title:'积木合词码头',style:'积木玩具世界',
  skill:'词汇 · 合成词',
  help:'读码头的英文订单。从两架积木各取一块，让两块扣成订单描述的合成词。',
  pairs:blocks.slice(0,12).map((_row,i)=>i),
  keywords:'英语合成词 · 把两个有意义的积木词块扣到一起'
}, (id,v) => {
  const index = (id + v*5)%blocks.length;
  const [a,b,text] = blocks[index];
  const other = [1,3,7].map(offset=>blocks[(index+offset)%blocks.length]);
  const head = order([a,...other.map(item=>item[0])],id*17+v*11+9);
  const tail = order([b,...other.map(item=>item[1])],id*23+v*17+11);
  return {head,tail,word:a+b,prompt:[en(text)],speech:text,
    hint:'一般来说，右边的词说明它是什么东西，左边的词再缩小范围。例如 tooth + brush 是清洁牙齿的刷子。',
    explain:a+' + '+b+' → '+a+b+'。'};
});


export default bricks;
