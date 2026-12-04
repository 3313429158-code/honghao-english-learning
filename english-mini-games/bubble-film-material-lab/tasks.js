// Requirements are ordered as: floats, absorbs water, bends.
// A null requirement leaves that property open.
const tickets = [
  [[true, null, null],
    ["池塘路牌", "Make a marker for the pond. The material has to float."],
    ["浴缸玩具", "We need a piece for a bath toy. It has to stay on the surface of the water."],
    ["泳道小标", "This lane marker must float in the pool."]],
  [[false, null, null],
    ["鱼缸号码牌", "We need a sign for the bottom of a fish tank. The material must sink."],
    ["浅池实验片", "This piece is for a weight in a shallow pool. It should sink."],
    ["水池数字牌", "Make a number tag that goes to the bottom when we put it in water."]],
  [[null, true, null],
    ["整理实验桌", "We spilled some water on the table. We need a material that soaks up water."],
    ["小盆栽托垫", "This is for a mat under a plant pot. It should absorb the water that spills."],
    ["试管托盘垫", "Find a material that takes in drops of water. We will put it under the test tubes."]],
  [[null, false, null],
    ["雨天地图套", "Make a cover for a map. Water should roll off it."],
    ["门口欢迎牌", "The sign will be outside in the rain. Pick a material that does not soak up water."],
    ["自行车座套", "Make a cover for a bike seat. Rain should run off the cover."]],
  [[null, null, true],
    ["圆罐套", "This piece has to wrap around a round jar. It must bend."],
    ["水瓶把手套", "We need a strip that can bend around the handle of a water bottle."],
    ["曲面相框边", "Find a material that can curve around the edge of an oval frame."]],
  [[null, null, false],
    ["小书挡", "The bookend needs a stiff piece. Pick one that stays straight when you push on it."],
    ["模型车底板", "This piece will go under a model car. It should stay flat when you press it."],
    ["桥面模型板", "Use a rigid piece for the model bridge. It should not bend when you push it."]],

  [[true, false, null],
    ["港湾路标", "Put one marker in the harbour. It must float and let water roll off it."],
    ["水上屋顶", "Make a roof for the toy boat. The material itself must float and must not soak up water."],
    ["湖面方向标", "The sign should stay on the lake surface. Its material should not take in water."]],
  [[false, false, null],
    ["鱼缸棋子", "Choose a piece that sinks in water. It also needs to let drops roll off."],
    ["鱼缸装饰片", "The decoration needs to go straight down in the tank. Its material must not absorb water."],
    ["泳池定位牌", "The tag should rest on the bottom of the pool. Water should run off it when we lift it out."]],
  [[true, true, null],
    ["水池清洁垫", "Make a pad that floats. It should soak up drops during our test."],
    ["模型岛试验垫", "The pad should stay on the surface at first. We must also be able to add drops that soak into it."],
    ["睡莲实验片", "Pick a piece that stays on top of the water and absorbs drops."]],
  [[null, false, true],
    ["袖口设计图", "The raincoat cuff must bend around a wrist. Drops should roll off the material."],
    ["露营杯套", "Wrap a strip around a camping cup. Use a material that will bend and will not soak up water."],
    ["伞柄护带", "Find a strip that can curve around an umbrella handle. Rain should run off it."]],
  [[null, true, false],
    ["平板集水垫", "Make a pad that absorbs water from the tray. It needs to stay flat when we press on it."],
    ["标本盒底板", "The base must soak up stray drops. It should be stiff enough to stay flat when pushed."],
    ["花架集水板", "Pick a board that takes in water and does not bend under your hand."]],
  [[false, null, true],
    ["模型树叶", "The leaf must sink. We should be able to bend it into a curve."],
    ["管道标记带", "Choose a strip that sinks and can wrap around a pipe."],
    ["模型鱼尾", "The material has to go to the bottom of the tank. We also want it to bend like a fish tail."]],

  [[null, true, true],
    ["沟槽清洁条", "Water is collecting along a curved edge. Find a material that can follow the curve and soak up the water."],
    ["水管外套", "We need a piece that wraps around a curved pipe. It also has to take in drops."],
    ["陶罐边圈", "The strip needs to bend around the rim of a pot and absorb water."]],
  [[true, null, false],
    ["小船甲板", "The material must stay on the surface by itself. It should stay stiff when pressed."],
    ["池塘观测板", "Make a test platform that floats. We need the material to stay flat when we push it."],
    ["相机托板", "Choose a piece that will not sink in the bowl and will not bend when you press it."]],
  [[false, null, false],
    ["泳池路线牌", "Put the sign on the pool floor. It should go there on its own and stay stiff if we push it."],
    ["水池深度牌", "The tag needs to sink. Choose a material that keeps its shape when pressed."],
    ["鱼缸底座", "This base must sink in water and stay flat when pushed."]],
  [[true, null, true],
    ["池塘彩带", "Make a ribbon for a model pond. The material should stay on top of the water and bend around a pole."],
    ["小花园边条", "Find a piece that bends and floats. It will go around the edge of a floating garden."],
    ["水池指路条", "We want a strip that curves easily and stays at the surface in our tank."]],
  [[false, true, null],
    ["池塘采样片", "The sampler needs to reach the bottom by itself. It also has to take in water."],
    ["水池采样片", "Use a piece that sinks, then check that drops soak into it."],
    ["深槽取样垫", "Choose a material that sinks in the deep tray and absorbs drops."]],
  [[null, false, false],
    ["屋外钟面", "The clock face should stay straight even if we push on it. Rain must roll off it."],
    ["花园指路牌", "Find a rigid piece for the garden sign. It should shed drops of rain."],
    ["小棚屋顶", "The roof piece has to stay flat when pressed and should not take in rainwater."]],

  [[true, false, true],
    ["小船手表带", "Find a strip for a watch on a boat. It should float if dropped, shed drops of water, and bend around a wrist."],
    ["花环镶边", "The edge has to curve around the wreath. It should stay on the water and let drops slide off."],
    ["扶栏绑带", "Pick a strip that floats. Rain should roll off it. We also need to wrap it around a rail."]],
  [[true, true, true],
    ["角落实验垫", "The pad should stay on the surface. We need it to bend along a curve and soak up drops from above."],
    ["育苗管套", "Make a sleeve that wraps around a tube. The material itself must float and also absorb water."],
    ["芦苇观察片", "We need a bendable piece that absorbs drops and stays on top of the water."]],
  [[false, false, true],
    ["管道固定条", "The strip should sink when released. It has to curve around a pipe, and drops should roll off when we lift it out."],
    ["石头模型挡片", "The panel needs to reach the bottom of the tank, bend around a rock, and let water run off it."],
    ["潜水路径标记", "Find a piece that does not float. Make sure it can bend and does not absorb water."]],
  [[false, true, false],
    ["池塘取样板", "Choose a stiff board that goes to the bottom on its own. It needs to soak up drops."],
    ["水槽实验垫板", "The board has to sink in the tank. It must absorb drops and stay flat when pushed."],
    ["石缝采样卡", "Find a piece that sinks, absorbs water, and does not bend when you press it."]],
  [[true, true, false],
    ["水上站采样台", "We need a floating base that can take in drops of water. It should stay flat when we press it."],
    ["营地记录板", "Choose a stiff board that floats and absorbs water. We will test it with a few drops."],
    ["水上市集样品板", "The base must stay on the surface even before we add anything. It should soak up drips and stay rigid when pressed."]],
  [[false, false, false],
    ["模型展览铭牌", "Use a stiff plate that goes to the bottom in water. Drops should slide off the surface."],
    ["深水模型样片", "Find a piece that sinks, lets water run off it, and holds its shape when pressed."],
    ["水槽校准板", "The board must stay flat when pushed and sink on its own. It should not soak up water."]],
];

export const tests = [
  {label: "放进水槽", name: "沉浮", acts: ["sinks", "floats"], results: ["沉到水底", "浮在水面"]},
  {label: "滴一滴水", name: "吸水", acts: ["lets drops roll off", "soaks up water"], results: ["水滴滑落", "水滴渗进去"]},
  {label: "轻压样片", name: "弯折", acts: ["stays stiff", "bends"], results: ["保持平直", "弯成弧形"]},
];
export const chapters = ["识别材料表现", "核对两项要求", "读懂换一种说法", "完成三项检验"];
export const mainCount = tickets.length;
export const transferIds = tickets.flatMap((_, index) => [index * 3 + 1, index * 3 + 2]);

function shuffled(items, random) {
  return items.map(item => ({item, rank: random()})).sort((a, b) => a.rank - b.rank).map(entry => entry.item);
}

export function taskFor(id) {
  const group = Math.floor(id / 3);
  const ticket = tickets[group];
  const [goal, ...versions] = ticket;
  const [title, prompt] = versions[id % 3];
  let seed = Math.imul(id + 13, 0x85ebca6b) >>> 0;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const required = goal.flatMap((value, index) => value === null ? [] : [index]);
  const target = goal.map(value => value ?? (random() < .5));
  const misses = shuffled(required, random);
  const wrong = [0, 1].map(number => {
    const miss = misses[number % misses.length];
    const other = target.map((value, index) => goal[index] === null ? (random() < .5) : value);
    other[miss] = !target[miss];
    return other;
  });
  if (wrong[0].every((value, index) => value === wrong[1][index])) {
    const spare = goal.indexOf(null);
    wrong[1][spare] = !wrong[0][spare];
  }
  const samples = shuffled([target, ...wrong], random);
  return {id, group, chapter: Math.floor(group / 6), title, prompt, goal, required, samples};
}
