const chapters=[
  {title:"磁带一 · 常见动作",rows:[
    ["t","k",[["walk","walked"],["look","looked"],["cook","cooked"]]],
    ["d","l",[["call","called"],["fill","filled"],["pull","pulled"]]],
    ["id","t",[["want","wanted"],["paint","painted"],["count","counted"]]],
    ["t","ʃ",[["wash","washed"],["brush","brushed"],["push","pushed"]]],
    ["d","元音",[["play","played"],["stay","stayed"],["enjoy","enjoyed"]]],
    ["id","d",[["need","needed"],["end","ended"],["fold","folded"]]]
  ]},
  {title:"磁带二 · 先对照原形和过去式",rows:[
    ["t","p",[["jump","jumped"],["help","helped"],["clap","clapped"]]],
    ["d","v",[["move","moved"],["save","saved"],["love","loved"]]],
    ["id","t",[["wait","waited"],["start","started"],["point","pointed"]]],
    ["t","tʃ",[["watch","watched"],["touch","touched"],["match","matched"]]],
    ["d","n",[["turn","turned"],["clean","cleaned"],["rain","rained"]]],
    ["id","d",[["add","added"],["land","landed"],["sound","sounded"]]]
  ]},
  {title:"磁带三 · 听清最后一个音",rows:[
    ["t","f",[["laugh","laughed"],["cough","coughed"],["sniff","sniffed"]]],
    ["d","b",[["rub","rubbed"],["grab","grabbed"],["sob","sobbed"]]],
    ["id","t",[["visit","visited"],["post","posted"],["rest","rested"]]],
    ["t","p",[["stop","stopped"],["drop","dropped"],["hop","hopped"]]],
    ["d","l",[["smile","smiled"],["fail","failed"],["roll","rolled"]]],
    ["id","d",[["decide","decided"],["include","included"],["trade","traded"]]]
  ]},
  {title:"磁带四 · 拼写变化也要听",rows:[
    ["t","p",[["hope","hoped"],["type","typed"],["escape","escaped"]]],
    ["d","dʒ",[["change","changed"],["charge","charged"],["judge","judged"]]],
    ["id","t",[["taste","tasted"],["skate","skated"],["vote","voted"]]],
    ["t","s",[["dance","danced"],["notice","noticed"],["mix","mixed"]]],
    ["d","m",[["seem","seemed"],["name","named"],["claim","claimed"]]],
    ["id","t",[["invite","invited"],["waste","wasted"],["note","noted"]]]
  ]}
];
const rules={
  t:"原形最后是清辅音（/t/ 除外），词尾接 /t/，不用加一拍。",
  d:"原形最后是浊辅音或元音（/d/ 除外），词尾接 /d/，不用加一拍。",
  id:"原形最后已经是 /t/ 或 /d/，词尾接 /ɪd/，多听到一拍。"
};
const label={t:"/t/",d:"/d/",id:"/ɪd/"};

export default {
  no:101,
  mode:"ending-tape",
  title:"尾音磁带工坊",
  style:"铜箔皮纹微缩",
  skill:"听过去式 · 拼出 -ed 的三种词尾",
  help:"先听目标词，再决定是否加一小拍 /ɪ/，最后接 /t/ 或 /d/。想比一比时，可以单独听原形。",
  pairs:chapters.flatMap((chapter,index)=>chapter.rows.map(([ending,baseSound,words])=>({title:chapter.title,index,ending,baseSound,words}))),
  make(pair,variant,id) {
    const [base,past]=pair.words[variant];
    const baseSound=pair.baseSound==="元音"?"元音":"/"+pair.baseSound+"/";
    return {
      key:`${id}-${variant}`, file:pair.index,
      base,past, ending:pair.ending, label:label[pair.ending],
      prompt:[["zh-CN",variant?"换一个词，重新听词尾":pair.title],["en",base+" → "+past]],
      hint:"听过去式比原形多了一拍吗？先判断是否要加 /ɪ/。没有多一拍，再比较最后接的是 /t/ 还是 /d/。",
      rule:`${base} 的最后一个音是${baseSound}。${rules[pair.ending]}`,
      explain:`${past} 的 -ed 读 ${label[pair.ending]}。${base} 的最后一个音是${baseSound}。${rules[pair.ending]}`
    };
  }
};
