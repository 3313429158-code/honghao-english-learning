export const landmarks = [
  { en: "the lighthouse", zh: "灯塔", index: 0 },
  { en: "the palm trees", zh: "棕榈树", index: 1 },
  { en: "the cave", zh: "岩洞", index: 2 },
  { en: "the bridge", zh: "小桥", index: 3 },
  { en: "the post office", zh: "邮局", index: 4 },
  { en: "the coral reef", zh: "珊瑚礁", index: 5 }
];

export const chapters = ["经过与停靠", "路线先后", "海图方位", "潮汐返航"];
export const stampNames = ["灯塔来信", "棕榈湾", "岩洞回声", "小桥邮票", "海邮小屋", "珊瑚来信",
  "金色沙滩", "薄荷海风", "岛东航线", "海玻璃", "双湾夜信", "珊瑚湾船长", "潮汐回信", "三湾绕行", "灯塔折返", "返航邮戳"];
export const actionNames = { pass: "经过", stop: "停靠" };
export const positions = [[20, 24], [50, 23], [80, 24], [20, 62], [50, 61], [80, 62]];

const maps = [
  [0, 2, 5, 3, 4, 1], [4, 1, 2, 0, 5, 3], [5, 3, 1, 2, 0, 4], [1, 4, 0, 5, 3, 2],
  [2, 0, 4, 1, 3, 5], [3, 5, 0, 4, 1, 2], [1, 2, 4, 5, 0, 3], [0, 3, 4, 2, 5, 1],
  [3, 0, 2, 1, 5, 4], [4, 1, 5, 3, 2, 0], [1, 2, 0, 5, 3, 4], [5, 0, 3, 4, 1, 2],
  [2, 4, 3, 0, 1, 5], [4, 2, 0, 3, 5, 1], [5, 3, 1, 2, 4, 0], [1, 0, 4, 5, 3, 2]
];

const step = (action, id) => ({ action, id });
const en = id => landmarks[id].en;
const zh = id => landmarks[id].zh;

export function mission(chapter, index, variant = 0) {
  const number = chapter * 4 + index;
  const base = maps[number];
  const reviewShifts = chapter < 2 ? [1, 2, 3, 4, 5] : [1, 2, 4, 5];
  const shift = variant ? reviewShifts[(variant - 1) % reviewShifts.length] : 0;
  const shifted = base.map((_, i) => base[(i + shift) % 6]);
  const layout = variant && chapter < 2 ? [...shifted.slice(3), ...shifted.slice(0, 3)] : shifted;
  const [a, b, c, d, e, f] = shifted;
  const [topLeft, topMiddle, topRight, bottomLeft, bottomMiddle, bottomRight] =
    variant ? [d, e, f, a, b, c] : shifted;
  const pass = id => step("pass", id);
  const stop = id => step("stop", id);
  let letter;
  let hint;
  let route;
  if (chapter === 0) {
    const first = [f, a, e, c][index];
    const second = [a, c, b, d][index];
    const third = [b, d, c, f][index];
    if (index === 3) {
      letter = `Sail past ${en(first)}, then sail past ${en(second)}. Finally, stop at ${en(third)}.`;
      hint = `先经过${zh(first)}，再经过${zh(second)}，最后在${zh(third)}停靠。`;
      route = [pass(first), pass(second), stop(third)];
    } else if (index === 2) {
      letter = `First, stop at ${en(first)}. Then sail past ${en(second)} and finish at ${en(third)}.`;
      hint = `先在${zh(first)}停靠，接着经过${zh(second)}，最后在${zh(third)}停靠。`;
      route = [stop(first), pass(second), stop(third)];
    } else {
      letter = `Sail past ${en(first)}. Then stop at ${en(second)}.`;
      hint = `先经过${zh(first)}，然后在${zh(second)}停靠。`;
      route = [pass(first), stop(second)];
    }
  } else if (chapter === 1) {
    if (index === 0) {
      letter = `Before you stop at ${en(c)}, sail past ${en(d)}.`;
      hint = `在${zh(c)}停靠之前，先经过${zh(d)}。`;
      route = [pass(d), stop(c)];
    } else if (index === 1) {
      letter = `Stop at ${en(b)} after you sail past ${en(f)}.`;
      hint = `经过${zh(f)}之后，在${zh(b)}停靠。`;
      route = [pass(f), stop(b)];
    } else if (index === 2) {
      letter = `After you stop at ${en(e)}, sail past ${en(a)}. Finish at ${en(c)}.`;
      hint = `在${zh(e)}停靠之后，经过${zh(a)}。最后在${zh(c)}停靠。`;
      route = [stop(e), pass(a), stop(c)];
    } else {
      letter = `Before you stop at ${en(d)}, sail past ${en(f)} and then ${en(b)}.`;
      hint = `在${zh(d)}停靠之前，先经过${zh(f)}，再经过${zh(b)}。`;
      route = [pass(f), pass(b), stop(d)];
    }
  } else if (chapter === 3) {
    if(index===0){
      letter=`Sail past ${en(a)} and stop at ${en(b)}. Then go back and stop at ${en(a)}.`;
      hint=`经过${zh(a)}，在${zh(b)}停靠，再返回${zh(a)}停靠。`;
      route=[pass(a),stop(b),stop(a)];
    }else if(index===1){
      letter=`Stop at ${en(c)} first. Sail past ${en(e)} and then ${en(f)}. Finally, return to ${en(c)} and stop.`;
      hint=`先在${zh(c)}停靠。依次经过${zh(e)}、${zh(f)}，最后返回${zh(c)}停靠。`;
      route=[stop(c),pass(e),pass(f),stop(c)];
    }else if(index===2){
      letter=`Before you stop at ${en(d)}, sail past ${en(f)}. Then pass ${en(b)} on your way back to ${en(f)}, and stop there.`;
      hint=`在${zh(d)}停靠前先经过${zh(f)}，随后经过${zh(b)}，回到${zh(f)}停靠。`;
      route=[pass(f),stop(d),pass(b),stop(f)];
    }else{
      letter=`Stop at ${en(b)} and ${en(e)}. On the way back, sail past ${en(a)} before you stop again at ${en(b)}.`;
      hint=`先后在${zh(b)}、${zh(e)}停靠，返程经过${zh(a)}，再回到${zh(b)}停靠。`;
      route=[stop(b),stop(e),pass(a),stop(b)];
    }
  } else {
    if (index === 0) {
      letter = `Sail past the place just left of ${en(topMiddle)}. Then stop at ${en(bottomRight)}.`;
      hint = `经过${zh(topMiddle)}紧挨着的左边地点，然后在${zh(bottomRight)}停靠。`;
      route = [pass(topLeft), stop(bottomRight)];
    } else if (index === 1) {
      letter = `Sail past ${en(bottomLeft)}. Then stop at the place just right of ${en(topMiddle)}.`;
      hint = `先经过${zh(bottomLeft)}，然后在${zh(topMiddle)}紧挨着的右边地点停靠。`;
      route = [pass(bottomLeft), stop(topRight)];
    } else if (index === 2) {
      letter = `Sail past the place between ${en(bottomLeft)} and ${en(bottomRight)}. Then stop at ${en(topLeft)}.`;
      hint = `先经过${zh(bottomLeft)}与${zh(bottomRight)}中间的地点，然后在${zh(topLeft)}停靠。`;
      route = [pass(bottomMiddle), stop(topLeft)];
    } else {
      letter = `Before you stop at the place just left of ${en(bottomMiddle)}, sail past the place just right of ${en(topMiddle)}.`;
      hint = `在${zh(bottomMiddle)}紧挨着的左边地点停靠之前，先经过${zh(topMiddle)}紧挨着的右边地点。`;
      route = [pass(topRight), stop(bottomLeft)];
    }
  }
  return { number, layout, route, letter, hint };
}
