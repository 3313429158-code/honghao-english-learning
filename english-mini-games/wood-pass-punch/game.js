const halls=[
  {
    name:"木工展厅",english:"Woodcraft Hall",
    things:[
      ["a ticket","入场券"],["food","食物"],["a camera","相机"],
      ["a name badge","姓名牌"],["drinks","饮料"],["a pencil","铅笔"],
      ["a pass","通行卡"],["a toy","玩具"],["a notebook","笔记本"]
    ]
  },
  {
    name:"风筝展厅",english:"Kite Hall",
    things:[
      ["an entry card","入场卡"],["snacks","零食"],["a sketchbook","画本"],
      ["a visitor badge","访客牌"],["a balloon","气球"],["a ruler","尺子"],
      ["an invitation","邀请函"],["a flashlight","手电筒"],["a pencil case","笔袋"]
    ]
  },
  {
    name:"纸灯展厅",english:"Lantern Hall",
    things:[
      ["a workshop pass","工坊通行卡"],["gum","口香糖"],["a folder","文件夹"],
      ["a wristband","手环"],["glitter","亮片粉"],["a spare pen","备用笔"],
      ["a booking slip","预约纸条"],["a football","足球"],["a cloth bag","布袋"]
    ]
  }
];
const visitors=["Mina","Leo","Kai","Nora","Ben","Ivy","Rui","Eva"];
const lessons=[
  {title:"第一批 · 必须带与禁止带",sets:[
    [2,1],[1,2],[2,1],[1,2],[2,1],[1,2]
  ]},
  {title:"第二批 · 看懂可选用品",sets:[
    [3,2],[1,3],[3,1],[2,3],[3,2],[2,3]
  ]},
  {title:"第三批 · 一张卡核对三件物品",sets:[
    [3,1,2],[1,2,3],[2,3,1],[3,2,1],[1,3,2],[2,1,3]
  ]},
  {title:"第四批 · 用不同措辞发布规定",sets:[
    [2,3,1],[3,1,2],[1,2,3],[3,2,1],[2,1,3],[1,3,2]
  ]}
];

const language={
  2:[
    item=>`You must bring ${item}.`,
    item=>`You need to bring ${item}.`,
    item=>`You have to bring ${item}.`
  ],
  1:[
    item=>`You must not bring ${item}.`,
    item=>`Bringing ${item} is not allowed.`,
    item=>`You mustn't bring ${item}.`
  ],
  3:[
    item=>`You don't have to bring ${item}.`,
    item=>`Bringing ${item} is optional.`,
    item=>`You may bring ${item}, but it's not required.`
  ]
};

const meanings={
  2:"这是必需品。带了放行，没带不放行。",
  1:"这是禁止带入的物品。带了不放行，没带才放行。",
  3:"这是可选物品，不必带，但可以带。两种情况都放行。"
};
const shortMeaning={2:"必需",1:"禁止",3:"可选"};

export function testVisitor(pass,flag){
  return pass.every((mask,i)=>Boolean(mask & ((flag & (1<<i))?2:1)));
}
export const resultLabels={true:"通行",false:"暂不通行"};

export default {
  no:104,
  mode:"wood-pass",
  title:"木牌打孔馆",
  style:"双色木片拼嵌",
  skill:"读入场规则 · 区分 must、mustn't 和 don't have to",
  help:"每件物品都有「没带」和「带了」两个孔。点一下打通，允许这种情况入场；再点一下封回去。",
  pairs:lessons.flatMap((lesson,chapter)=>lesson.sets.map(set=>({lesson,chapter,set}))),
  make({lesson,chapter,set},variant,id){
    const hall=halls[variant];
    const offset=(id*2+variant)%hall.things.length;
    const tags=set.map((_,i)=>{
      const [en,zh]=hall.things[(offset+i*2)%hall.things.length];
      const correct=set[(i+variant)%set.length];
      const style=chapter===0?0:chapter===1?(i+variant)%2:chapter===2?(id+i)%3:(id+i+variant+1)%3;
      const line=language[correct][style](en);
      return {en,zh,correct,line,meaning:meanings[correct]};
    });
    const testCards=Array.from({length:2**tags.length},(_,i)=>({
      label:visitors[(id+variant+i)%visitors.length],
      flag:i ^ (i>>1)
    }));
    return {
      hall,tags,testCards,
      prompt:[["zh-CN",variant?"换一个展厅 · 重新制作入场牌":lesson.title],
        ...tags.map((tag,i)=>["en",`${i+1}. ${tag.line}`])],
      speech:tags.map(tag=>tag.line).join(" "),
      hint:"must / have to 表示必须。must not / not allowed 表示禁止。don't have to / optional 表示可选，带和不带都行。",
      explain:"这张木牌符合英文规则 · "+tags.map(tag=>tag.zh+shortMeaning[tag.correct]).join("、")+"。"
    };
  }
};
