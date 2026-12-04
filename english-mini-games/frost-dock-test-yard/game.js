const number=["zero","one","two","three","four","five","six"];
const blocks=n=>number[n]+(n===1?" block":" blocks");
const maps=[
  {name:"北栈桥",title:"North Pier"},
  {name:"蓝冰码头",title:"Blue Ice Dock"},
  {name:"灯塔货场",title:"Lighthouse Yard"}
];
const batches=[
  {title:"第一批 · 送车到码头",mode:"delivery",plans:[
    [3,2,3,2],[4,3,4,3],[2,2,3,1],[4,2,4,2],[3,3,5,2],[5,4,5,3]
  ]},
  {title:"第二批 · 门高拦车演示",mode:"jam",plans:[
    [2,2,3,1],[3,2,4,1],[4,3,3,1],[3,3,5,1],[2,1,4,1],[4,2,5,1]
  ]},
  {title:"第三批 · 电量不足演示",mode:"short",plans:[
    [3,2,3,1],[4,3,5,1],[3,2,4,1],[4,3,3,1],[5,4,5,1],[4,2,4,1]
  ]},
  {title:"第四批 · 精确调校",mode:"mixed",plans:[
    [3,3,3,0],[4,2,4,1],[4,3,3,2],[3,2,4,0],[4,3,5,1],[5,4,3,2]
  ]}
];

const gateFit=gate=>({
  line:"Make the stack low enough to fit under the arch.",
  test:state=>state.height<=gate,
  hint:"low enough 表示足够低。货箱堆不能比拱门的净空高。"
});
const gateBlock=gate=>({
  line:"Make the stack too tall to fit under the arch.",
  test:state=>state.height>gate,
  hint:"too tall to fit 表示太高，过不了门。这是故障演示，货箱堆要超过拱门的净空。"
});
const heightMin=n=>({
  line:`Load at least ${blocks(n)} on the cart.`,
  test:state=>state.height>=n,
  hint:`at least 表示至少。货箱数量不能少于 ${n}。`
});
const upperDemo=gate=>({
  line:"Make it no more than one block taller than the opening.",
  test:state=>state.height<=gate+1,
  hint:"no more than one block taller 表示最多只比净空高一格。"
});
const shelfReach=shelf=>({
  line:"Make the stack tall enough to reach the loading mark.",
  test:state=>state.height>=shelf,
  hint:"tall enough 表示足够高。货箱堆要碰到装货标线或比它更高。"
});
const shelfShort=shelf=>({
  line:"Make the stack too short to reach the loading mark.",
  test:state=>state.height<shelf,
  hint:"too short to reach 表示高度不够。货箱堆应在装货标线以下。"
});
const shelfExact=shelf=>({
  line:"Make the top of the stack exactly level with the loading mark.",
  test:state=>state.height===shelf,
  hint:"exactly level with 表示货箱顶部要与装货标线齐平。"
});
const chargeEnough=need=>({
  line:"Give the cart enough power to reach the dock.",
  test:state=>state.power>=need,
  hint:"enough power 表示电量足够。电量可以刚好，也可以比抵达码头所需的多。"
});
const chargeExact=need=>({
  line:"Give the cart just enough power to reach the dock.",
  test:state=>state.power===need,
  hint:"just enough 表示刚刚够。一格不能多，一格不能少。"
});
const leaveStart={
  line:"The cart must have enough power to leave the starting point.",
  test:state=>state.power>=1,
  hint:"leave the starting point 是离开起点。电量至少要有一格，才能演示中途停下。"
};
const chargeShort=need=>({
  line:"Give the cart too little power to reach the dock.",
  test:state=>state.power<need,
  hint:"too little power 表示电量不够。这张工单要演示小车因为电量不足而无法到码头。"
});
function chargeDifference(need,delta) {
  return {
    line:`Give the cart one unit ${delta>0?"more":"less"} than it needs to reach the dock.`,
    test:state=>state.power===need+delta,
    hint:`one unit ${delta>0?"more":"less"} than it needs 表示比所需电量${delta>0?"多":"少"}一格。`
  };
}

export function simulate(task,draft){
  if(!draft.power)return "empty";
  if(draft.height>task.gate)return "jam";
  if(draft.power<task.need)return "short";
  return "delivered";
}
export const resultLabels={
  empty:"电量太少，小车没有出发。",
  jam:"货箱太高，小车卡在拱门前。",
  short:"小车通过了拱门，但电量耗尽，停在半路。",
  delivered:"小车通过了拱门，抵达码头。"
};

export default {
  no:102,
  mode:"frost-dock",
  title:"雪港装箱试车场",
  style:"磨砂玻璃微缩",
  skill:"读英文工单 · 调货箱和电池，再试跑",
  help:"看清工单要求，再调货箱和电量。按「试跑」观察结果。有些工单要故意复现卡门或停在半路。",
  pairs:batches.flatMap(batch=>batch.plans.map(plan=>({batch,plan}))),
  make({batch,plan},variant){
    const [initialGate,initialShelf,initialNeed,option]=plan;
    const map=maps[variant];
    const gate=Math.min(5,initialGate+(variant===1?1:0));
    const shelf=Math.min(gate,initialShelf+(variant===2?1:0));
    const need=Math.max(2,Math.min(5,initialNeed+(variant===2?-1:variant===1?1:0)));
    let rules;
    let intended;
    if(batch.mode==="delivery"){
      rules=[heightMin(Math.min(gate,option+(variant===2?1:0))),gateFit(gate),chargeExact(need)];
      intended="delivered";
    }else if(batch.mode==="jam"){
      rules=[gateBlock(gate),upperDemo(gate),chargeEnough(need)];
      intended="jam";
    }else if(batch.mode==="short"){
      rules=[shelfReach(shelf),gateFit(gate),leaveStart,chargeShort(need)];
      intended="short";
    }else{
      const n=(option+variant)%3;
      if(n===0){
        rules=[heightMin(1),shelfShort(shelf),gateFit(gate),chargeDifference(need,1)];
        intended="delivered";
      }else if(n===1){
        rules=[shelfReach(shelf),gateFit(gate),chargeDifference(need,-1)];
        intended="short";
      }else{
        rules=[shelfExact(shelf),gateFit(gate),chargeExact(need)];
        intended="delivered";
      }
    }
    return {
      gate,shelf,need,map,rules,intended,
      prompt:[["zh-CN",variant?"换一个码头 · 重新执行英文工单":batch.title],...rules.map((rule,i)=>["en",(i+1)+". "+rule.line])],
      speech:rules.map(rule=>rule.line).join(" "),
      hint:"too 表示超过了需要的程度，enough 表示足够，just enough 表示刚刚够。工单可能要求演示故障。",
      explain:`${resultLabels[intended]} 这次试跑符合英文工单。`
    };
  }
};
