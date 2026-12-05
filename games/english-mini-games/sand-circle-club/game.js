const names=[
  ["Mia","Leo","Nora","Kai","Sam","Eva","Ben","Ivy","Rui"],
  ["Lena","Noah","Milo","Hana","Aria","Theo","Ana","Nina","Omar"],
  ["Mei","Jade","Mina","Zoe","Lin","Lucas","Alex","Eli","Olivia"]
];
const topics=[
  {
    title:"运动 · 分清 like 和 don't like",
    cards:[
      [["swimming","🏊"],["skating","⛸️"],["running","🏃"],["playing tennis","🎾"],["playing football","⚽"],["cycling","🚲"],["playing basketball","🏀"],["dancing","💃"],["jumping rope","🪢"]],
      [["skateboarding","🛹"],["skiing","⛷️"],["walking","🚶"],["playing baseball","⚾"],["playing badminton","🏸"],["climbing","🧗"],["bowling","🎳"],["jogging","🏃"],["playing hockey","🏒"]],
      [["rowing","🚣"],["stretching","🤸"],["hiking","🥾"],["playing table tennis","🏓"],["diving","🤿"],["sailing","⛵"],["archery","🏹"],["surfing","🏄"],["playing volleyball","🏐"]]
    ],
    plans:[[3,1,2,0],[0,2,1,3],[1,0,3,2],[2,1,0,3],[3,0,1,2],[2,3,1,0]]
  },
  {
    title:"点心 · 两份喜好卡",
    cards:[
      [["apples","🍎"],["carrots","🥕"],["rice","🍚"],["bread","🍞"],["yogurt","🥣"],["grapes","🍇"],["soup","🍲"],["cheese","🧀"],["noodles","🍜"]],
      [["bananas","🍌"],["tomatoes","🍅"],["sandwiches","🥪"],["peaches","🍑"],["crackers","🍘"],["salad","🥗"],["beans","🫘"],["oatmeal","🥣"],["dumplings","🥟"]],
      [["pears","🍐"],["corn","🌽"],["toast","🍞"],["oranges","🍊"],["potatoes","🥔"],["raisins","🍇"],["blueberries","🫐"],["pancakes","🥞"],["strawberries","🍓"]]
    ],
    plans:[[0,3,1,2,3],[1,2,0,3,2],[3,1,0,2,0],[1,0,1,3,2],[2,0,3,1,2],[3,2,0,3,1]]
  },
  {
    title:"兴趣 · 看清 but 后面的态度",
    cards:[
      [["reading comics","📚"],["taking photos","📷"],["drawing","🖍️"],["making cards","✉️"],["doing puzzles","🧩"],["singing","🎤"],["baking","🧁"],["painting","🎨"],["gardening","🪴"]],
      [["writing stories","✏️"],["filming videos","🎥"],["folding paper","🦢"],["playing chess","♟️"],["playing the drums","🥁"],["knitting","🧶"],["collecting stickers","🌟"],["carving stamps","📮"],["making models","🛠️"]],
      [["reading poetry","📗"],["doodling","✏️"],["playing the piano","🎹"],["playing the guitar","🎸"],["making bracelets","📿"],["building with blocks","🧱"],["collecting shells","🐚"],["making puppets","🧸"],["doing origami","📄"]]
    ],
    plans:[[2,1,0,3,2],[0,1,3,2,1,0],[3,2,1,0,3],[1,2,3,0,1,2],[2,0,1,3,0],[0,3,0,1,2,3]]
  },
  {
    title:"社团挑战 · 理清 only 与 except",
    cards:[
      [["making kites","🪁"],["drama","🎭"],["drawing maps","🗺️"],["building robots","🤖"],["birdwatching","🐦"],["science experiments","🔬"],["playing darts","🎯"],["making films","🎬"],["drawing comics","💬"]],
      [["making music","🎵"],["coding","💻"],["writing poems","📝"],["sewing","🪡"],["making clay models","🏺"],["telling stories","📖"],["debating","💬"],["planning parties","🎈"],["collecting coins","🪙"]],
      [["making puppets","🧸"],["weaving","🧶"],["playing board games","🎲"],["making soap","🧼"],["making collages","🖼️"],["folding paper boats","⛵"],["making candles","🕯️"],["solving riddles","❓"],["making posters","📜"]]
    ],
    plans:[[1,3,0,2,3,1],[3,2,0,1,2,3],[0,2,3,1,1,3],[2,1,3,0,3,2],[3,0,1,3,2,1],[1,2,3,3,0,2]]
  }
];
const list=(items,join)=>items.length<2?items[0]:items.length===2?items.join(" "+join+" "):items.slice(0,-1).join(", ")+", "+join+" "+items.at(-1);

function profileText(items,side,level,voice){
  const yes=items.filter(item=>Boolean(item.zone&side)).map(item=>item.label);
  const no=items.filter(item=>!Boolean(item.zone&side)).map(item=>item.label);
  const positive=list(yes,"and"),negative=list(no,"or");
  if (level===0) return `I like ${positive}. I don't like ${negative}.`;
  if (level===1) {
    return voice===0?`I enjoy ${positive}. I don't enjoy ${negative}.`:`I like ${positive}, but I don't like ${negative}.`;
  }
  if (level===2) {
    return voice===0?`I'm a fan of ${positive}, but I have no interest in ${negative}.`:`I don't enjoy ${negative}. I do enjoy ${positive}.`;
  }
  if (voice===0) {
    // The statement's scope is the visible list of badges.
    return `On this list, I like everything except ${list(no,"and")}.`;
  }
  return yes.length===1?
    `The only activity I enjoy on this list is ${positive}.`:
    `The only activities I enjoy on this list are ${positive}.`;
}

export default {
  no:100,
  mode:"sand-circles",
  title:"彩砂双圈社",
  style:"彩砂微缩浮雕",
  skill:"对照两份英文喜好卡 · 把活动徽章放进双圈图",
  help:"先选徽章，再点它要去的区域。两人都喜欢的放到中间，两人都不喜欢的放在圈外。电脑也可以拖动徽章。",
  pairs:topics.flatMap((topic,level)=>topic.plans.map(plan=>({topic,level,plan}))),
  make({topic,level,plan},variant,id) {
    const pool=topic.cards[variant];
    const pair=[names[variant][(id+variant)%9],names[variant][(id+variant+3+(id%2))%9]];
    const offset=(id*2+variant*3)%pool.length;
    const items=plan.map((_,i)=>{
      const [label,icon]=pool[(offset+i*2)%pool.length];
      return {id:i,label,icon,zone:plan[(i+variant)%plan.length]};
    });
    const profiles=pair.map((name,i)=>[name,profileText(items,1<<i,level,(i+id+variant)%2)]);
    const together=items.find(i=>i.zone===3).label;
    const outside=items.find(i=>i.zone===0).label;
    return {
      items,pair,
      prompt:[["zh-CN",variant?"换两张喜好卡，重新分类":topic.title],
        ...profiles.map(([name,body])=>["en",name+": "+body])],
      speech:profiles.map(([name,body])=>name+" says: "+body).join(" "),
      hint:"逐个找徽章的英文名，在两张卡上分别判断态度。but 后面可能转折，except 后面是排除的项目。",
      explain:`They both like ${together}. Neither of them likes ${outside}.`
    };
  }
};
