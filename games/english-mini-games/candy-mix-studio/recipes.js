"use strict";

const ingredients = {
  berry: { name: "Strawberries", single: "strawberry", plural: "strawberries", unit: "piece", color: "#ff628c", light: "#ff9cb6", icon: "berry" },
  puff: { name: "Marshmallows", single: "marshmallow", plural: "marshmallows", unit: "piece", color: "#e88bea", light: "#f7bdf5", icon: "puff" },
  lemon: { name: "Lemon slices", single: "lemon slice", plural: "lemon slices", unit: "slice", color: "#ffd348", light: "#ffea94", icon: "lemon" },
  chip: { name: "Chocolate chips", single: "chocolate chip", plural: "chocolate chips", unit: "piece", color: "#ac6d57", light: "#d7987b", icon: "chip" },
  milk: { name: "Milk", food: "milk", unit: "cup", color: "#fff1d3", light: "#fff9eb", icon: "milk" },
  juice: { name: "Grape juice", food: "grape juice", unit: "cup", color: "#a87ae9", light: "#d1aafb", icon: "juice" },
  cream: { name: "Cream", food: "cream", unit: "spoonful", color: "#fffaf0", light: "#fffef8", icon: "cream" },
  honey: { name: "Honey", food: "honey", unit: "spoonful", color: "#ffb33d", light: "#fed484", icon: "honey" }
};

const chapterList = [
  { name: "量杯试车", short: "量杯", focus: "数词与杯、勺、片", location: "草莓工坊", backdrop: "shop", ticket: "量杯徽章", example: "Add two cups of milk.", color: "#ffb9dd" },
  { name: "双料调配", short: "双料", focus: "两种材料，两份用量", location: "草莓工坊", backdrop: "shop", ticket: "双料徽章", example: "Mix one spoonful of honey with three strawberries.", color: "#cfb9ff" },
  { name: "配方有弹性", short: "范围", focus: "at least · no more than · some", location: "柠檬温室", backdrop: "garden", ticket: "范围徽章", example: "Add at least two marshmallows.", color: "#adebd6" },
  { name: "少一点正好", short: "增减", focus: "fewer · less · more", location: "柠檬温室", backdrop: "garden", ticket: "改方徽章", example: "Use one fewer strawberry and one cup less milk.", color: "#ffe597" },
  { name: "星夜配方挑战", short: "综合", focus: "twice as many · in all · half as many", location: "星夜观测台", backdrop: "night", ticket: "首席配方师", example: "Use twice as many strawberries as marshmallows.", color: "#acd8ff" }
];
const countable = ["berry", "puff", "lemon", "chip"];
const liquids = ["milk", "juice", "cream", "honey"];
const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"];
const limit = 6;
const recipeCount = 12;

function amount(key, quantity) {
  const item = ingredients[key];
  const label = item.food
    ? `${item.unit}${quantity === 1 ? "" : "s"} of ${item.food}`
    : quantity === 1 ? item.single : item.plural;
  return `${words[quantity]} ${label}`;
}

function countShift(key, change, delta) {
  const item = ingredients[key];
  const name = delta === 1 ? item.single : item.plural;
  return `${words[delta]} ${change} ${name}`;
}

function liquidShift(key, change, delta) {
  const { unit, food } = ingredients[key];
  return `${words[delta]} ${unit}${delta === 1 ? "" : "s"} ${change} ${food}`;
}

function makeRecipe(group, index, variant = false) {
  const seed = index + group + (variant ? 1 : 0);
  const c1 = countable[seed % countable.length];
  const c2 = countable[(seed + 1 + (index % 3)) % countable.length];
  const l1 = liquids[(index * 3 + group + (variant ? 2 : 0)) % liquids.length];
  const l2 = liquids[liquids.indexOf(l1) ^ 1];
  const target = index % 2 ? c1 : l1;
  const alternate = index % 2 ? l2 : c2;
  const items = [c1, c2, l1, l2];
  const n = 1 + (index + group + Number(variant)) % 3;
  const m = 2 + (Math.floor(index / 3) + group + Number(variant)) % 3;
  const mode = Math.floor(index / 2);
  if (group === 5) return makeStockRecipe(group,index,variant,c1,l1,n,m);
  const exact = (x) => [x, x];
  const start = {};
  const bounds = {};
  let text;
  let hint;
  if (group === 0) {
    bounds[target] = exact(n);
    text = (variant ? [
      `Measure out ${amount(target, n)}.`,
      `The next order needs ${amount(target, n)}.`,
      `For this recipe, use ${amount(target, n)}.`,
      `Put ${amount(target, n)} into the mixer.`,
      `For today's tasting, add ${amount(target, n)}.`,
      `Make a test batch with ${amount(target, n)}.`
    ] : [
      `Add ${amount(target, n)}.`,
      `Start with ${amount(target, n)}.`,
      `Put in ${amount(target, n)}.`,
      `This recipe needs ${amount(target, n)}.`,
      `Use ${amount(target, n)} for this batch.`,
      `For this order, add ${amount(target, n)}.`
    ])[mode];
    hint = "先找材料，再找它前面的数量。cups 是杯，spoonfuls 是勺，slices 是片。";
  } else if (group === 1) {
    bounds[c1] = exact(n);
    bounds[l1] = exact(m);
    text = (variant ? [
      `Use ${amount(c1, n)} and ${amount(l1, m)} in the same batch.`,
      `This mix needs ${amount(l1, m)} as well as ${amount(c1, n)}.`,
      `For the new batch, combine ${amount(l1, m)} with ${amount(c1, n)}.`,
      `Put ${amount(c1, n)} into the mixer. Also add ${amount(l1, m)}.`,
      `Measure ${amount(l1, m)}. Use ${amount(c1, n)}, too.`,
      `You'll need ${amount(c1, n)}. It also takes ${amount(l1, m)}.`
    ] : [
      `Mix ${amount(l1, m)} with ${amount(c1, n)}.`,
      `Use ${amount(c1, n)} and ${amount(l1, m)}.`,
      `Combine ${amount(c1, n)} with ${amount(l1, m)}.`,
      `The batch needs ${amount(l1, m)} and ${amount(c1, n)}.`,
      `Add ${amount(c1, n)}, plus ${amount(l1, m)}.`,
      `Use ${amount(l1, m)}. Add ${amount(c1, n)}, too.`
    ])[mode];
    hint = "配方里有两种材料。把每个数量配回对应的材料，两项都要满足。";
  } else if (group === 2) {
    const max = n + 2;
    const food = ingredients[target].food ?? ingredients[target].plural;
    const unused = ingredients[alternate].food ?? ingredients[alternate].plural;
    const seedChoices = [
      [[n, limit], `Use at least ${amount(target, n)}.`, `Add ${food}. The recipe needs at least ${amount(target, n)}.`, "at least 表示至少，包含给出的数字。"],
      [[1, m], `Add some ${food}, but use no more than ${amount(target, m)}.`, `Use some ${food}. Do not go over ${amount(target, m)}.`, "some 至少要加一点。no more than 表示最多，包含给出的数字。"],
      [[n, max], `Use from ${words[n]} to ${amount(target, max)}.`, `Add at least ${amount(target, n)} and at most ${amount(target, max)}.`, "两头都可以。把用量控制在给出的范围内。"],
      [[1, limit], `Add some ${food}. Don't add any ${unused}.`, `Put in some ${food}, but leave out all the ${unused}.`, "some 表示加一些，don't add any 表示一点也别加。"],
      [[n + 1, limit], `Use more than ${amount(target, n)}.`, `This batch needs more than ${amount(target, n)}.`, "more than 表示比给出的数字多，不含那个数字。"],
      [[1, max - 1], `Add some ${food}. Use ${ingredients[target].food ? "less" : "fewer"} than ${amount(target, max)}.`, `Use some ${food}, but stay below ${amount(target, max)}.`, "less than 或 fewer than 表示低于给出的数字，同时 some 表示至少加一点。"]
    ];
    const [range, main, transfer, clue] = seedChoices[mode];
    bounds[target] = range;
    text = variant ? transfer : main;
    hint = clue;
  } else if (group === 3) {
    const initialCount = Math.min(m + 1, 4);
    const initialLiquid = n + 1;
    const countDelta = index % 2 ? 2 : 1;
    const liquidDelta = 1 + Number(variant);
    const shifts = [
      [-countDelta, 0], [0, -liquidDelta], [-countDelta, -liquidDelta],
      [countDelta, 0], [0, liquidDelta], [-countDelta, liquidDelta]
    ];
    const [dc, dl] = shifts[mode];
    start[c1] = initialCount;
    start[l1] = initialLiquid;
    bounds[c1] = exact(initialCount + dc);
    bounds[l1] = exact(initialLiquid + dl);
    const changeCount = dc ? countShift(c1, dc > 0 ? "more" : "fewer", Math.abs(dc)) : `the same number of ${ingredients[c1].plural}`;
    const changeLiquid = dl ? liquidShift(l1, dl > 0 ? "more" : "less", Math.abs(dl)) : `the same amount of ${ingredients[l1].food}`;
    text = variant
      ? `Change the test batch. Use ${changeLiquid} and ${changeCount}.`
      : `Change the test batch. Use ${changeCount} and ${changeLiquid}.`;
    hint = "杯里已经有试做用量。fewer 修饰可数材料，less 修饰液体，more 表示多加。用减号或加号修改。";
  } else {
    const a = ingredients[c1].plural;
    const b = ingredients[c2].plural;
    const x = ingredients[l1].food;
    const y = ingredients[l2].food;
    const small = 1 + (n % 2);
    const bigger = small + 1;
    const cases = [
      { goals: { [c1]: small * 2, [c2]: small }, line: `Use twice as many ${a} as ${b}. Add ${amount(c2, small)}.`, swap: `Start with ${amount(c2, small)}. Use twice as many ${a} as ${b}.`, hint: "twice as many 表示数量是另一种的两倍。先找两倍的基准。" },
      { goals: { [c1]: small, [c2]: small * 2 }, line: `Use half as many ${a} as ${b}. Add ${amount(c2, small * 2)}.`, swap: `Add ${amount(c2, small * 2)}. Use half as many ${a} as ${b}.`, hint: "half as many 表示数量是另一种的一半。" },
      { goals: { [c1]: bigger, [c2]: bigger }, line: `Use the same number of ${a} and ${b}. Make ${words[bigger * 2]} toppings in all.`, swap: `Make ${words[bigger * 2]} toppings in total. Use equal numbers of ${a} and ${b}.`, hint: "in all / in total 表示总数，the same number / equal numbers 表示两个数量一样。" },
      { goals: { [c1]: bigger, [c2]: small }, line: `Use ${amount(c2, small)} and fill the rest with ${a}. Use ${words[bigger + small]} toppings in all.`, swap: `There should be ${words[bigger + small]} toppings in all, including ${amount(c2, small)}. The rest must be ${a}.`, hint: "the rest 表示剩下的。用总数减去已给出的数量。" },
      { goals: { [l1]: bigger, [l2]: small }, line: `Use one ${ingredients[l1].unit} more ${x} than ${y}. Use ${words[bigger + small]} ${ingredients[l1].unit}s in all.`, swap: `Use ${words[bigger + small]} ${ingredients[l1].unit}s in total. Use one ${ingredients[l1].unit} less ${y} than ${x}.`, hint: "两种液体加起来要达到总数，其中一种比另一种多一份。可以先试着把总数分成两个相差一的数。" },
      { goals: { [l1]: small * 2, [l2]: small }, line: `Use twice as much ${x} as ${y}. Add ${amount(l2, small)}.`, swap: `Add ${amount(l2, small)}. Use twice as much ${x} as ${y}.`, hint: "twice as much 修饰不可数材料，表示用量是另一种的两倍。" }
    ];
    const chosen = cases[mode];
    for (const [id, quantity] of Object.entries(chosen.goals)) bounds[id] = exact(quantity);
    text = variant ? chosen.swap : chosen.line;
    hint = chosen.hint;
  }

  for (const id of items) {
    bounds[id] ??= [0, 0];
    start[id] ??= 0;
  }
  return { group, index, variant, ids: items, start, bounds, text, hint };
}

chapterList.push({
  name: "原料补给台", short: "留料", focus: "leave · save · use the rest",
  location: "星夜观测台", backdrop: "night", ticket: "补给台徽章",
  example: "Leave at least two strawberries in the jar.", color: "#ded2fa",
});

function makeStockRecipe(group,index,variant,solid,liquid,n,m) {
  const stock = { [solid]: n + 3, [liquid]: m + 1 };
  const start = { [solid]: 0, [liquid]: 0 };
  const leave = 1 + (index + Number(variant)) % 2;
  const solidName = ingredients[solid].plural;
  const liquidName = ingredients[liquid].food;
  const dose = index >= 6 ? 1 + (index + Number(variant)) % 2 : index >= 4 ? 2 : 1;
  const max = stock[solid] - leave;
  const limits = [
    [max,max, `Leave ${amount(solid,leave)} in the jar and use the rest.`,
      "leave in the jar 是留在罐里，use the rest 是把剩下的用掉。"],
    [2,max, `Use at least two ${solidName}, but save at least ${amount(solid,leave)} in the jar.`,
      "at least 指下限，要同时核对用量和罐中剩余。"],
    [max,max, `Keep exactly ${amount(solid,leave)} for the next batch. Use the rest now.`,
      "exactly 表示必须留这么多。把剩余部分用到这杯。" ],
    [1,max, `Add some ${solidName}. Leave at least ${amount(solid,leave)} for tomorrow.`,
      "some 表示至少加一份。罐里还要为明天留够。"],
  ];
  const mode = (index + Number(variant)) % limits.length;
  const [low,high,line,tip] = limits[mode];
  const liquidLeft = stock[liquid] - dose;
  const liquidLine = index >= 6
    ? `Leave ${amount(liquid,liquidLeft)} for the next batch and use the rest of the ${liquidName}.`
    : `Add ${amount(liquid,dose)}.`;
  return { group,index,variant,ids:[solid,liquid],start,stock,bounds:{ [solid]:[low,high], [liquid]:[dose,dose] },
    text: line + " " + liquidLine,
    hint: tip + (index >= 6 ? " 液体也要按库存减去留量。" : "") };
}
