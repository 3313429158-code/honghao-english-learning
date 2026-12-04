const people=[
  ["Maya","Leo","Nina","Nora","Kai","Olivia","Eli","Lucas","Sam"],
  ["Lena","Noah","Milo","Eva","Hana","Aria","Theo","Rui","Ben"],
  ["Ivy","Omar","Mina","Jade","Alex","Zoe","Mei","Ana","Lin"]
];
const props=[
  [["made","make","a paper crown"],["drew","draw","a map"],["packed","pack","a blue scarf"],["printed","print","a poster"],["bought","buy","a notebook"],["folded","fold","a paper boat"],["picked","pick","a flower"],["prepared","prepare","a snack"],["built","build","a model bridge"]],
  [["made","make","a mask"],["drew","draw","a fox"],["packed","pack","a spare hat"],["printed","print","a ticket"],["bought","buy","a sketchbook"],["folded","fold","a paper star"],["picked","pick","a daisy"],["prepared","prepare","a sandwich"],["built","build","a toy tower"]],
  [["made","make","a puppet"],["drew","draw","a dragon"],["packed","pack","a red cap"],["printed","print","a label"],["bought","buy","a postcard"],["folded","fold","a paper plane"],["picked","pick","a rose"],["prepared","prepare","a fruit cup"],["built","build","a toy cabin"]]
];
const times=[
  ["after lunch","lunch was over"],
  ["after the bell rang","the bell rang"],
  ["after the bus arrived","the bus arrived"],
  ["after the rain stopped","the rain stopped"],
  ["after the show ended","the show ended"],
  ["after the visitors left","the visitors left"]
];
const modes=["actor","item","guest","time"];
const roles={
  actor:{label:"做事的人",hint:"这帧强调是谁做的。ONLY 放在做事的人名前面，其他人都被排除。"},
  item:{label:"做的东西",hint:"这帧强调只做了哪样东西。ONLY 贴在那件东西前面。"},
  guest:{label:"要给的人",hint:"这帧强调东西只给谁。ONLY 贴在 for 短语前面。"},
  time:{label:"做事的时间",hint:"这帧强调到什么时候之后才做。ONLY 贴在 after 短语前面。"}
};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const line=(actor,past,item,guest,time,focus)=>{
  const parts=[
    focus==="actor"?"Only "+actor:actor,
    past,
    focus==="item"?"only "+item:item,
    focus==="guest"?"only for "+guest:"for "+guest,
    focus==="time"?"only "+time:time
  ];
  return parts.join(" ")+".";
};

function makeClip(focus,seed,variant,choiceKeys){
  const names=people[variant];
  const shift=(seed*5+variant)%names.length;
  const receiverShift=(shift+3+(seed%3))%names.length;
  const actor=names[shift],guest=names[receiverShift];
  const [past,base,item]=props[variant][(seed*4+variant)%props[variant].length];
  const [time,event]=times[(seed+variant*2)%times.length];
  const context={
    actor:[
      `Nobody else ${past} ${item} for ${guest} ${time}.`,
      `${actor} was the one who ${past} ${item} for ${guest} ${time}. No one else did.`,
      `The others did different jobs. ${actor} alone ${past} ${item} for ${guest} ${time}.`,
      `All the other students were busy. ${actor} was the only person who ${past} ${item} for ${guest} ${time}.`
    ],
    item:[
      `${actor} ${past} ${item} for ${guest} ${time}, and nothing else.`,
      `There was just one thing in this order. ${actor} ${past} ${item} for ${guest} ${time}.`,
      `${actor} ${past} ${item} for ${guest} ${time}. No other item was part of that order.`,
      `${actor} ${past} exactly one thing for ${guest} ${time}: ${item}.`
    ],
    guest:[
      `${actor} ${past} ${item} for ${guest} ${time}. It was not for anyone else.`,
      `${actor} ${past} ${item} ${time}. Nobody other than ${guest} was meant to receive it.`,
      `${actor} ${past} ${item} ${time}. It was a gift for ${guest} alone.`,
      `${actor} ${past} ${item} ${time}. It was for ${guest}, not for anyone else.`
    ],
    time:[
      `${cap(event)} first. ${actor} ${past} ${item} for ${guest} later.`,
      `The scene takes place ${time}. ${actor} did not ${base} ${item} for ${guest} before then.`,
      `${actor} waited until ${event} before starting. Then ${actor} ${past} ${item} for ${guest}.`,
      `${actor} ${past} ${item} for ${guest}, but not until ${event}.`
    ]
  };
  const contexts=context[focus];
  // Some actor clues need a first sentence to establish the comparison.
  const clueIndex=(seed+variant)%contexts.length;
  const clueText=contexts[clueIndex];
  const without=line(actor,past,item,guest,time,null);
  const clue=focus==="actor"&&clueIndex===0 ? without+" "+clueText : clueText;
  return {
    focus, choices:choiceKeys,
    chunks:[["actor",actor],[null,past],["item",item],["guest","for "+guest],["time",time]],
    clue, sentence:placed=>line(actor,past,item,guest,time,placed),
    model:line(actor,past,item,guest,time,focus),
    hint:roles[focus].hint
  };
}

const plans=[
  {name:"第一卷 · 谁做的，做了什么", choices:["actor","item"], rows:[["actor"],["item"],["actor"],["item"],["item"],["actor"]]},
  {name:"第二卷 · 给谁", choices:["actor","item","guest"], rows:[["guest"],["item"],["guest"],["actor"],["guest"],["item"]]},
  {name:"第三卷 · 到什么时候才做", choices:modes, rows:[["time"],["guest"],["time"],["item"],["time"],["actor"]]},
  {name:"第四卷 · 连剪两条字幕", choices:modes, rows:[["actor","item"],["guest","time"],["item","guest"],["time","actor"],["actor","guest"],["item","time"]]}
];

export default {
  no:98,
  mode:"only-film",
  title:"光带放映台",
  style:"透光胶片动画",
  skill:"英语 ONLY 的位置 · 给放映画面校字幕",
  help:"读每帧的英文说明，把 ONLY 贴到要限定的词组前。可以点胶片位置，也可以拖动 ONLY 字片。",
  pairs:plans.flatMap(plan=>plan.rows.map(row=>({name:plan.name,choices:plan.choices,row}))),
  make({name,choices,row},variant,id) {
    // The two clips in a double edit use distinct settings and different focus.
    const clips=row.map((focus,i)=>makeClip(focus,id+i*7+variant*2,variant,choices));
    return {
      clips,
      prompt:[["zh-CN",variant?"换一卷胶片，重读画面说明":name],
        ...clips.map((clip,i)=>[ "en", (clips.length>1?(i===0?"A. ":"B. "):"")+clip.clue ])],
      hint:"找画面说明排除了什么：其他人、其他物品、其他收件人，还是更早做事。把 ONLY 贴在要限定的部分前。",
      explain:clips.map((clip,i)=>(clips.length>1?(i===0?"A. ":"B. "):"")+clip.model).join(" ")
    };
  }
};
