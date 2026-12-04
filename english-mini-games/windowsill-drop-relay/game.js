const seedlings = [
  [{ en:"mint", cn:"薄荷" }, { en:"basil", cn:"罗勒" }, { en:"tomato", cn:"番茄" }],
  [{ en:"bean", cn:"豆苗" }, { en:"pepper", cn:"辣椒" }, { en:"parsley", cn:"欧芹" }],
  [{ en:"pea", cn:"豌豆" }, { en:"carrot", cn:"胡萝卜" }, { en:"chive", cn:"细香葱" }]
];
const words = ["zero","one","two","three","four","five","six","seven","eight","nine"];
const cups = (n) => words[n] + (n === 1 ? " cup" : " cups");
const firstCapital = text => text.charAt(0).toUpperCase() + text.slice(1);
const sum = list => list.reduce((a,b)=>a+b,0);

function targets([initial, stepA, stepB], A, B, C) {
  const end = [initial[0]+stepA,initial[1]+stepB,initial[2]];
  return {initial, end, reserve:0, lines:[
    [0, `Bring ${A} up to ${cups(end[0])}.`, "bring … up to 是加到规定的总量。从花盆原有的水量往上加。"],
    [1, `Add ${words[stepB]} more ${stepB===1?"cup":"cups"} to ${B}.`, "more 是在原有的水量上再加。"],
    [2, `Leave ${C} as it is.`, "leave … as it is 表示这盆保留原来的水量。"]
  ]};
}

function portions([initial, extraA, extraB, extraC, reserve], A, B, C) {
  const end = [initial[0]+extraA,initial[1]+extraB,initial[2]+extraC];
  return {initial,end,reserve,lines:[
    [3, `Keep ${cups(reserve)} in the jug.`, "keep … in the jug 是让水壶里最后仍有这么多水。"],
    [0, `Add ${cups(extraA)} to ${A}.`, "add 后的数字是新加的水量。"],
    [1, `Bring ${B} up to ${cups(end[1])}.`, "up to 后的数字是这盆最后应有的水量。"],
    [2, `Pour the rest of the available water into ${C}.`, "先留出水壶里那几杯，再把可用的余水给最后一盆。"]
  ]};
}

function level([initial, level, offset], A, B, C) {
  const end = [level,level,level+offset];
  return {initial,end,reserve:0,lines:[
    [3, "Use all the water in the jug.", "use all 要把壶里的水用完。"],
    offset===0
      ? [4, "Make all three pots end up with the same amount of water.", "same amount 看三盆最后的水量，各盆倒入的杯数可以不同。"]
      : [4, `Make ${A} and ${B} end up with the same amount of water.`, "same amount 要比较题目点名的两盆最后的水量。"],
    ...(offset===0?[]:[[2,`Bring ${C} up to ${cups(end[2])}.`,"先核对单独指定的那盆还有多少杯水，再让另外两盆达到同样的水量。"]])
  ]};
}

function compare([initial, levelC, changeA, changeB, reserve], A, B, C) {
  const end = [levelC+changeB+changeA,levelC+changeB,levelC];
  const compareLine = (pot, other, difference) => {
    const subject=firstCapital(pot)+" should end up with ";
    if(difference===0) return subject+"the same amount of water as "+other+".";
    const quantity=words[Math.abs(difference)] + (difference>0?" more ":" fewer ") + (Math.abs(difference)===1?"cup":"cups");
    return subject+quantity+" than "+other+".";
  };
  const reference = levelC===initial[2]
    ? [2,`Leave ${C} as it is.`,"以题目里不需要再加水的那盆为参照。"]
    : [2,`Bring ${C} up to ${cups(levelC)}.`,"先确认参照盆最后的水量，再比较另外两盆。"];
  return {initial,end,reserve,lines:[
    [3,reserve?`Keep ${cups(reserve)} in the jug.`:"Use all the water in the jug.","看清水壶要留水，还是要把水全部分完。"],
    reference,
    [5,compareLine(B,C,changeB),"看清 than 后面是哪一盆，用最后水量作比较。"],
    [6,compareLine(A,B,changeA),"more 表示比参照盆多，fewer 表示比参照盆少。"]
  ]};
}

const chapters = [
  {name:"加几杯，还是加到几杯",build:targets,plans:[
    [[[1,2,1],2,1], [[2,1,1],1,2], [[1,1,2],2,2]],
    [[[2,0,3],2,2], [[1,2,2],3,1], [[2,1,1],2,1]],
    [[[3,1,2],1,2], [[2,0,3],2,2], [[0,2,3],3,2]],
    [[[1,2,0],3,2], [[2,1,3],3,2], [[1,0,2],3,2]],
    [[[2,3,1],3,1], [[3,1,0],2,3], [[2,2,3],1,3]],
    [[[0,2,2],2,3], [[1,3,2],3,1], [[0,2,1],3,3]]
  ]},
  {name:"先留走一部分",build:portions,plans:[
    [[[1,0,1],1,2,1,1], [[0,1,2],2,2,1,1], [[1,1,1],1,2,2,1]],
    [[[0,1,2],2,1,1,2], [[1,1,1],1,3,1,2], [[1,2,1],2,1,2,2]],
    [[[2,1,0],1,3,2,1], [[1,2,0],2,2,2,1], [[1,2,2],2,1,3,1]],
    [[[1,2,1],2,2,1,2], [[1,0,2],2,2,2,2], [[2,0,1],1,2,2,2]],
    [[[1,1,2],3,1,2,1], [[0,1,2],2,3,2,1], [[2,1,0],2,3,1,1]],
    [[[2,1,1],2,2,2,2], [[0,2,1],3,2,2,2], [[1,2,1],3,2,1,2]]
  ]},
  {name:"让两盆或三盆一样多",build:level,plans:[
    [[[1,2,2],3,0], [[2,1,2],3,0], [[1,1,2],3,0]],
    [[[1,2,2],3,1], [[2,1,3],3,1], [[1,2,1],3,1]],
    [[[1,3,2],4,0], [[3,1,2],4,0], [[2,3,2],4,0]],
    [[[2,3,2],4,-1], [[3,2,2],4,-1], [[2,2,3],4,-1]],
    [[[2,3,3],5,0], [[3,4,2],5,0], [[3,2,4],5,0]],
    [[[4,3,2],5,-2], [[3,4,2],5,-1], [[4,2,2],5,-2]]
  ]},
  {name:"比另一盆多或少",build:compare,plans:[
    [[[1,2,2],3,1,0,0], [[2,1,3],3,1,0,0], [[2,2,1],3,1,0,0]],
    [[[0,2,3],3,-1,0,1], [[1,1,3],3,-1,0,1], [[0,2,2],3,-1,0,1]],
    [[[2,1,1],4,1,-1,0], [[1,2,2],4,1,-1,0], [[2,1,2],4,1,-1,0]],
    [[[2,2,3],3,-1,1,1], [[1,2,2],3,-1,1,1], [[2,3,3],3,-1,1,1]],
    [[[1,1,4],4,2,-1,0], [[2,2,3],4,2,-1,0], [[3,2,4],4,2,-1,0]],
    [[[1,3,2],4,-2,1,1], [[1,2,2],4,-2,1,1], [[2,3,4],4,-2,1,1]]
  ]}
];

export default {
  no:97,
  mode:"windowsill",
  title:"窗台水滴接力",
  style:"纸感彩铅少儿绘本",
  skill:"读英文浇水单 · 把一壶水分给三盆苗",
  help:"先点花盆，再按「倒一杯」。壶里的水会少一杯，那盆的水位会上升。倒多了可以撤回上一杯。",
  pairs:chapters.flatMap(chapter=>chapter.plans.map(plan=>({chapter,plan}))),
  make({chapter,plan}, variant, id) {
    const pots=seedlings[variant];
    const layout=pots.map((_,i)=>(i+id+variant)%pots.length);
    const names=layout.map(i=>"the "+pots[i].en+" pot");
    const record=chapter.build(plan[variant],...names);
    const initial=Array(3);
    const end=Array(3);
    layout.forEach((i,j)=>{ initial[i]=record.initial[j]; end[i]=record.end[j]; });
    const lines=record.lines.map(([key,english,hint])=>({key,english,hint}));
    const jug=sum(end)-sum(initial)+record.reserve;
    const hints=[
      "add … more 表示再加。bring … up to 表示加到，数字是最后的水量。",
      "keep … in the jug 表示这部分留在壶里。the rest 表示除去留着的水后，可继续使用的剩余水。",
      "same amount 表示结束时一样多。先看原有水量再决定各盆补几杯。",
      "than 后面是参照的那盆。more 表示比它多，fewer 表示比它少。"
    ];
    return {
      pots,layout,initial,end,jug,reserve:record.reserve,lines,
      prompt:[["zh-CN",variant?"换到另一扇窗，重新读浇水单":chapter.name],...lines.map(line=>["en",line.english])],
      speech:lines.map(line=>line.english).join(" "),
      hint:hints[Math.floor(id/6)],
      explain:"三盆水位和壶里的余水都与浇水单相符。"
    };
  }
};
