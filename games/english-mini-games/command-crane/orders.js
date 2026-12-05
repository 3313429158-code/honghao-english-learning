"use strict";

const signals = {
  open: "闸门打开",
  close: "闸门关闭",
  rise: "桥板抬起",
  lower: "桥板放下",
  light: "信号灯亮起",
  dark: "信号灯熄灭",
  move: "货车出发",
  stop: "货车停下",
  map: "地图送到",
  box: "木箱运到",
  wait: "等候通行信号"
};

const yards = [
  { name: "山口站", art: "ridge", color: "#ad4938", focus: "动作放在句首" },
  { name: "海岸站", art: "coast", color: "#3a6075", focus: "礼貌请求与语序" },
  { name: "调度站", art: "terminal", color: "#514f68", focus: "否定指令与范围" },
  { name: "联运站", art: "terminal", color: "#745841", focus: "两步指令的先后" }
];

function command(group, prompt, words, actions, hint, options = {}) {
  const tokens = words.split("|");
  const primary = tokens.map((_, index) => index);
  return {
    group, prompt, tokens, actions, hint, mark: options.question ? "?" : ".",
    starts: options.starts ?? {},
    answers: [primary, ...(options.alternatives ?? [])],
    note: options.note ?? ""
  };
}

const orders = [
  [
    command(0, "打开红色闸门。", "open|the|red gate", ["open"], "动作词 open 放句首，再说要打开什么。", { starts: { gate: false } }),
    command(0, "把桥板放下来。", "lower|the|bridge deck", ["lower"], "lower 是放低，后面接要放低的东西。", { starts: { bridge: false } }),
    command(0, "点亮信号灯。", "turn|on|the signal light", ["light"], "turn on 是打开电器。名词也可以放在 turn 和 on 中间。", { starts: { light: false }, alternatives: [[0, 2, 1]] }),
    command(0, "让货车停下来。", "stop|the|cargo cart", ["stop"], "stop 放在句首，the cargo cart 告诉对方要停下哪辆车。", { starts: { cart: 76 } }),
    command(0, "把木箱运过来。", "bring|the wooden box|here", ["box"], "bring 后接物品，here 表示运到这里。"),
    command(0, "关掉信号灯。", "turn|off|the signal light", ["dark"], "turn off 是关掉。the signal light 也可以放在 turn 和 off 中间。", { starts: { light: true }, alternatives: [[0, 2, 1]] })
  ],
  [
    command(1, "请给我看地图。用 Can 开头。", "can|you|show|me|the map", ["map"], "Can you 后接动词原形。show me the map 是把地图给我看。", { question: true }),
    command(1, "请关上红色闸门。", "please|close|the red gate", ["close"], "please 可以放在指令开头，也可以放在末尾。", { starts: { gate: true }, alternatives: [[1, 2, 0]] }),
    command(1, "能请你抬起桥板吗？用 Could 开头。", "could|you|raise|the bridge deck", ["rise"], "Could you + 动词原形。raise 指把某个东西抬起来。", { question: true, starts: { bridge: true } }),
    command(1, "请让货车开到另一端。", "please|move|the cart|to the far end", ["move"], "先说动作和货车，再用 to the far end 指明去哪里。末尾也可以加 please。", { alternatives: [[1, 2, 3, 0]] }),
    command(1, "你能把木箱运给我吗？用 Can 开头。", "can|you|bring|me|the wooden box", ["box"], "Can you 后接 bring。bring me the wooden box 是把箱子运给我。", { question: true }),
    command(1, "请点亮信号灯。", "please|turn|on|the signal light", ["light"], "动词短语 turn on 可以拆开，please 也可以放到句末。", { starts: { light: false }, alternatives: [[0, 1, 3, 2], [1, 2, 3, 0], [1, 3, 2, 0]] })
  ],
  [
    command(2, "请不要打开闸门。", "please|don't|open|the gate", ["keep-gate"], "don't 放在动词 open 前。please 也可以放在末尾。", { starts: { gate: false }, alternatives: [[1, 2, 3, 0]], note: "闸门保持关闭" }),
    command(2, "不要关掉信号灯。", "don't|turn|off|the signal light", ["keep-light"], "don't 之后用动词原形。turn off 可以拆开放名词。", { starts: { light: true }, alternatives: [[0, 1, 3, 2]], note: "信号灯保持亮着" }),
    command(2, "让桥板保持放下。", "keep|the bridge deck|down", ["keep-bridge"], "keep + 物品 + 状态。down 是放下的状态。", { starts: { bridge: true }, note: "桥板保持放下" }),
    command(2, "不要移动货车。", "do|not|move|the cargo cart", ["keep-cart"], "do not 放在动词 move 前面。", { note: "货车保持原位" }),
    command(2, "让闸门保持打开。", "keep|the gate|open", ["keep-gate"], "keep the gate open 表示让闸门一直开着。", { starts: { gate: true }, note: "闸门保持打开" }),
    command(2, "请不要把桥板抬起来。", "please|don't|raise|the bridge deck", ["keep-bridge"], "don't raise 是不要抬起。please 可以放句首或句末。", { starts: { bridge: true }, alternatives: [[1, 2, 3, 0]], note: "桥板保持放下" })
  ],
  [
    command(3, "打开闸门，再让货车出发。", "open|the gate|then|move|the cart", ["open", "move"], "then 表示接下来。先排打开闸门，再排移动货车。", { starts: { gate: false } }),
    command(3, "点亮信号灯，再抬起桥板。", "turn|on|the signal light|then|raise|the bridge deck", ["light", "rise"], "then 后面是第二步。turn on 的名词可以放在 turn 和 on 中间。", { starts: { light: false, bridge: true }, alternatives: [[0, 2, 1, 3, 4, 5]] }),
    command(3, "先让货车停下，接下来关闭闸门。", "first|stop|the cart|then|close|the gate", ["stop", "close"], "first 引出第一步，then 引出第二步。", { starts: { cart: 77, gate: true }, alternatives: [[1, 2, 0, 3, 4, 5]] }),
    command(3, "等绿灯亮，再移动货车。", "wait for|the green light|then|move|the cart", ["wait", "light", "move"], "wait for 后面跟等待的对象，then 后面写第二步。", { starts: { light: false } }),
    command(3, "把桥板放下，再把木箱运过来。", "lower|the bridge deck|then|bring|the box|here", ["lower", "box"], "先排 lower the bridge deck。then 后接 bring the box here。", { starts: { bridge: false } }),
    command(3, "先给我看地图，然后关掉信号灯。", "show|me|the map|first|then|turn|off|the signal light", ["map", "dark"], "first 可以放在第一步开头或末尾。turn off 也可以拆开。", { starts: { light: true }, alternatives: [[3,0,1,2,4,5,6,7],[3,0,1,2,4,5,7,6],[0,1,2,3,4,5,7,6]] })
  ]
];

function sentence(entry, row) {
  const parts = row.map(index => entry.tokens[index]);
  const split = parts.indexOf("then");
  if (split >= 0) parts[split - 1] += ",";
  if (parts[0] === "first") parts[0] += ",";
  if (parts.at(-1) === "please" && parts.length > 1) {
    parts[parts.length - 2] += ",";
  }
  const text = parts.join(" ");
  return text ? text[0].toUpperCase() + text.slice(1) + entry.mark : "";
}
