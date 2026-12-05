"use strict";

const colors = ["blue", "pink", "yellow"];
const badges = ["star", "heart", "bolt"];
const words = {
  blue: ["a blue cape", "蓝色斗篷"],
  pink: ["a pink cape", "粉色斗篷"],
  yellow: ["a yellow cape", "黄色斗篷"],
  star: ["a star badge", "星星徽章"],
  heart: ["a heart badge", "爱心徽章"],
  bolt: ["a lightning bolt badge", "闪电徽章"],
  helmet: ["a helmet", "头盔"]
};

const districts = [
  {
    name: "彩虹广场", topic: "读懂一个特征",
    rules: [
      [["one","blue"], ["one","yellow"]],
      [["one","star"], ["one","heart"]],
      [["one","yellow"], ["one","pink"]],
      [["one","helmet"], ["not","helmet"]],
      [["one","heart"], ["one","bolt"]],
      [["one","pink"], ["one","blue"]],
      [["one","bolt"], ["one","star"]],
      [["not","helmet"], ["one","helmet"]]
    ]
  },
  {
    name: "闪电体育馆", topic: "and / both 同时满足",
    rules: [
      [["and","blue","star"], ["and","yellow","heart"]],
      [["and","yellow","helmet"], ["and","pink","helmet"]],
      [["both","helmet","bolt"], ["both","helmet","heart"]],
      [["and","pink","heart"], ["and","blue","bolt"]],
      [["both","star","helmet"], ["both","bolt","helmet"]],
      [["and","blue","heart"], ["and","yellow","bolt"]],
      [["and","pink","helmet"], ["and","blue","helmet"]],
      [["both","helmet","heart"], ["both","helmet","star"]]
    ]
  },
  {
    name: "泡泡天桥", topic: "or 至少满足一条",
    rules: [
      [["or","blue","yellow"], ["or","pink","blue"]],
      [["or","star","helmet"], ["or","bolt","helmet"]],
      [["or","heart","bolt"], ["or","bolt","star"]],
      [["or","pink","helmet"], ["or","yellow","helmet"]],
      [["or","blue","star"], ["or","yellow","heart"]],
      [["or","pink","bolt"], ["or","blue","heart"]],
      [["or","yellow","pink"], ["or","blue","yellow"]],
      [["or","helmet","heart"], ["or","helmet","star"]]
    ]
  },
  {
    name: "云朵屋顶", topic: "without / except 排除条件",
    rules: [
      [["without","blue","helmet"], ["without","pink","helmet"]],
      [["except","yellow","star"], ["except","blue","heart"]],
      [["without","heart","helmet"], ["without","bolt","helmet"]],
      [["except","pink","bolt"], ["except","yellow","heart"]],
      [["without","star","helmet"], ["without","heart","helmet"]],
      [["except","helmet","star"], ["except","helmet","bolt"]],
      [["orWithout","blue","pink","helmet"], ["orWithout","yellow","blue","helmet"]],
      [["orWithout","star","bolt","helmet"], ["orWithout","heart","bolt","helmet"]]
    ]
  }
];

const pool = colors.flatMap(color => badges.flatMap(badge =>
  [true, false].map(helmet => ({color, badge, helmet}))
));

function hasTrait(hero, trait) {
  return trait === "helmet" ? hero.helmet : hero.color === trait || hero.badge === trait;
}

function matches(rule, hero) {
  const [mode, a, b, c] = rule;
  const hasA = hasTrait(hero, a);
  const hasB = hasTrait(hero, b);
  switch (mode) {
    case "one": return hasA;
    case "not": return !hasA;
    case "and":
    case "both": return hasA && hasB;
    case "or": return hasA || hasB;
    case "without":
    case "except": return hasA && !hasB;
    case "orWithout": return (hasA || hasB) && !hasTrait(hero, c);
  }
}

function clue([mode, a, b, c]) {
  const [enA, cnA] = words[a];
  const [enB, cnB] = words[b] ?? [];
  switch (mode) {
    case "one":
      return ["Rescue everyone with " + enA + ".", "救援每个带有" + cnA + "的队员。"];
    case "not":
      return ["Rescue everyone without " + enA + ".", "救援每个没有戴" + cnA + "的队员。"];
    case "and":
      return ["Rescue everyone with " + enA + " and " + enB + ".", "救援每个同时带有" + cnA + "和" + cnB + "的队员。"];
    case "both":
      return ["Rescue everyone with both " + enA + " and " + enB + ".", "救援每个" + cnA + "和" + cnB + "都具备的队员。"];
    case "or":
      return ["Rescue everyone with " + enA + " or " + enB + ".", "救援每个带有" + cnA + "或" + cnB + "的队员。两项都满足也算。"];
    case "without":
      return ["Rescue everyone with " + enA + " but without " + enB + ".", "救援每个有" + cnA + "、但没有" + cnB + "的队员。"];
    case "except":
      return ["Rescue everyone with " + enA + ", except those with " + enB + ".", "救援每个有" + cnA + "的队员，但排除有" + cnB + "的人。"];
    case "orWithout":
      return ["Rescue everyone with " + enA + " or " + enB + ", but only if they have no " + words[c][0].slice(2) + ".", "救援带有" + cnA + "或" + cnB + "的队员，但他们不能有" + words[c][1] + "。"];
  }
}

function reminder(rule) {
  const [mode] = rule;
  if (mode === "both" || mode === "and") return "and 表示两条都得符合。只符合其中一条的队员要留在外面。";
  if (mode === "or") return "or 表示至少符合一条。两条都符合的队员也算。";
  if (mode === "except") return "先圈出符合前半句的人，再用 except 后面的条件剔除。";
  if (mode === "without" || mode === "orWithout" || mode === "not") return "留意 without / no。符合前面的特征后，还要检查有没有被排除的物品。";
  return "从头到尾扫一遍地图。看清条件说的是斗篷、徽章还是头盔。";
}

function shuffle(values, seed) {
  let random = seed >>> 0;
  const shuffled = [...values];
  for (let i = shuffled.length - 1; i > 0; i--) {
    random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
    const j = random % (i + 1);
    [shuffled[i],shuffled[j]] = [shuffled[j],shuffled[i]];
  }
  return shuffled;
}

function teamFor(rule, district, round, variant) {
  const seed = 7231 + district * 6893 + round * 1717 + variant * 991;
  const roster = shuffle(pool, seed);
  const [mode, a, b, c] = rule;
  const aOnly = hero => hasTrait(hero, a) && !hasTrait(hero, b);
  const bOnly = hero => !hasTrait(hero, a) && hasTrait(hero, b);
  const both = hero => hasTrait(hero, a) && hasTrait(hero, b);
  const pick = (items, conditions) => conditions.reduce((result, predicate) => {
    const next = items.find(hero => predicate(hero) && !result.includes(hero));
    if (next) result.push(next);
    return result;
  }, []);
  const yes = roster.filter(hero => matches(rule, hero));
  const no = roster.filter(hero => !matches(rule, hero));
  let neededYes = [];
  let neededNo = [];
  if (mode === "or" || mode === "orWithout") {
    neededYes = [aOnly, bOnly, both];
    if (mode === "orWithout") neededNo = [hero => (hasTrait(hero, a) || hasTrait(hero, b)) && hasTrait(hero, c)];
  }
  if (mode === "and" || mode === "both") neededNo = [aOnly, bOnly];
  if (mode === "without" || mode === "except") neededNo = [both];
  const included = pick(yes, neededYes);
  const excluded = pick(no, neededNo);
  const correctCount = Math.min(yes.length, Math.max(included.length, 2 + (seed % (district < 2 ? 2 : 3))));
  const size = district < 2 ? 6 : 8;
  const take = (group, initial, count) => [...initial, ...group.filter(hero => !initial.includes(hero))].slice(0, count);
  const chosen = shuffle([
    ...take(yes, included, correctCount),
    ...take(no, excluded, size - correctCount)
  ], seed ^ 0x83b949de);
  const cols = size / 2;
  return chosen.map((hero, id) => ({
    ...hero,
    id,
    x: (id % cols + .5) / cols + (size === 6 ? (id % 2 ? .024 : -.018) : 0),
    y: (id < cols ? .285 : .715) + (id % 2 ? .034 : -.028)
  }));
}

function insidePolygon(point, vertices) {
  let inside = false;
  for (let i = 0, j = vertices.length - 1; i < vertices.length; j = i++) {
    const [x, y] = vertices[i];
    const [px, py] = vertices[j];
    if ((y > point[1]) !== (py > point[1])
        && point[0] < (px - x) * (point[1] - y) / (py - y) + x) {
      inside = !inside;
    }
  }
  return inside;
}
