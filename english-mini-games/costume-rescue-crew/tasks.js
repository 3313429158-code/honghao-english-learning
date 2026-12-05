"use strict";

const cast = [
  { id: "pippa", name: "Pippa", subject: "she", object: "her", adjective: "her", possessive: "hers", color: "#ff66b7", pronouns: "she / her" },
  { id: "milo", name: "Milo", subject: "he", object: "him", adjective: "his", possessive: "his", color: "#ff9250", pronouns: "he / him" },
  { id: "zuzu", name: "Zuzu", subject: "they", object: "them", adjective: "their", possessive: "theirs", color: "#b9f36b", pronouns: "they / them" }
];

const colors = {
  red: "#ff6255", orange: "#ffa24b", yellow: "#ffe05a", green: "#8be861",
  blue: "#62b5ff", pink: "#ff72ba", purple: "#bc8bff"
};
const shapes = ["hat", "boots", "gloves", "badge", "scarf", "mask", "crown", "cape", "glasses"];
const pairs = new Set(["boots", "gloves", "glasses"]);

const propSets = [
  ["red hat", "blue hat", "red scarf"],
  ["green boots", "purple boots", "green gloves"],
  ["blue mask", "yellow mask", "blue cape"],
  ["pink crown", "orange crown", "pink badge"],
  ["orange glasses", "green glasses", "orange gloves"],
  ["purple cape", "yellow cape", "yellow hat"],
  ["red gloves", "yellow gloves", "red boots"],
  ["pink scarf", "green scarf", "pink crown"],
  ["blue badge", "orange badge", "orange mask"],
  ["purple boots", "red boots", "red glasses"],
  ["green cape", "pink cape", "green mask"],
  ["yellow crown", "blue crown", "yellow scarf"]
];
const rehearsalSets = [
  ["green hat", "yellow hat", "green badge"],
  ["blue boots", "orange boots", "blue gloves"],
  ["pink mask", "red mask", "red cape"],
  ["blue crown", "green crown", "blue scarf"],
  ["purple glasses", "yellow glasses", "purple gloves"],
  ["green cape", "red cape", "red hat"],
  ["pink gloves", "orange gloves", "pink boots"],
  ["orange scarf", "blue scarf", "orange crown"],
  ["pink badge", "purple badge", "purple mask"],
  ["yellow boots", "pink boots", "yellow glasses"],
  ["blue cape", "orange cape", "blue mask"],
  ["red crown", "purple crown", "red scarf"]
];

const chapters = [
  { name: "认领戏服", short: "认领", focus: "颜色、戏服和人名", pin: "衣架通行证", recap: "Give the blue hat to Pippa.", color: "#ff75b5" },
  { name: "这是谁的", short: "归属", focus: "my、mine、his、hers、theirs", pin: "寻主通行证", recap: "My scarf is blue. The blue scarf is mine.", color: "#ffc65d" },
  { name: "交给谁", short: "宾格", focus: "me、him、her、them", pin: "跑腿通行证", recap: "Milo is on next. Give him the red mask.", color: "#8af1df" },
  { name: "它还是它们", short: "指代", focus: "it、them 和前文指代", pin: "场记通行证", recap: "The green boots are ready. Give them to Zuzu.", color: "#bfacfd" },
  { name: "开演倒计时", short: "双任务", focus: "按先后顺序完成两次交接", pin: "开演通行证", recap: "Give the scarf to Milo first. Then give the gloves to Pippa.", color: "#bcef74" }
];

function capitalize(text) {
  return text[0].toUpperCase() + text.slice(1);
}

function buildMission(group, index, review = false) {
  const setIndex = (index + group * 3) % propSets.length;
  const set = (review ? rehearsalSets : propSets)[setIndex];
  if (group === 5) return buildFinalHandoff(index, review, set);
  const pick = (index * 2 + group + Math.floor(index / 3) + Number(review)) % set.length;
  const prop = set[pick];
  const other = set[(pick + 1 + (index % 2)) % set.length];
  const first = cast[(index + group + Number(review)) % cast.length];
  const second = cast[(index + group + 1 + (Math.floor(index / 3) % 2) + Number(review)) % cast.length];
  const mode = Math.floor(index / 2) % 6;
  const plural = pairs.has(prop.split(" ")[1]);
  const verb = plural ? "are" : "is";
  const pronoun = plural ? "them" : "it";
  const subject = plural ? "They" : "It";
  const lineFor = (item, actor) => ({ prop: item, actor: actor.id });
  const delivery = [lineFor(prop, first)];
  const articles = [
    [
      [`Give the ${prop} to ${first.name}.`, `${first.name} needs the ${prop} for the show. Take ${pronoun} over.`],
      [`${first.name} is getting ready. Bring ${first.name} the ${prop}.`, `Take the ${prop} over to ${first.name} before the show.`],
      [`${second.name} will wait. The ${prop} ${plural ? "go" : "goes"} to ${first.name}.`, `Help ${first.name} first. Take over the ${prop}.`],
      [`The ${other} can stay here. Take the ${prop} to ${first.name}.`, `For ${first.name}, get the ${prop}. Leave the ${other} here.`],
      [`${first.name} asked for the ${prop}. Bring ${pronoun} over.`, `${first.name}'s costume needs the ${prop}. Please deliver ${pronoun}.`],
      [`The ${prop} ${verb} ready. Give ${pronoun} to ${first.name}.`, `Pass the ${prop} to ${first.name} for the next act.`]
    ],
    [
      [`${first.name} says, “The ${prop} ${verb} mine.” Take ${pronoun} to the owner.`, `A note from ${first.name} reads, “The ${prop} ${verb} mine.” Return ${pronoun} to the writer.`],
      [`${first.name} says to ${second.name}, “The ${prop} ${verb} yours.” Take ${pronoun} to the owner.`, `${first.name} points to ${second.name} and says, “The ${prop} ${verb} yours.” Hand ${pronoun} to the person being addressed.`],
      [`${first.name} forgot ${first.adjective} costume piece. The ${prop} ${verb} ${first.possessive}. Take ${pronoun} to the owner.`, `${first.name} has put on the rest of the costume. The ${prop} on the table ${verb} ${first.possessive}. Please return ${pronoun}.`],
      [`The ${other} can stay with ${second.name}. ${first.name} says, “The ${prop} ${verb} mine.” Return ${first.name}'s item.`, `${second.name} can wait. ${first.name} says, “The ${prop} ${verb} mine.” Bring back what ${first.name} owns.`],
      [`A note from ${first.name} says, “My costume needs the ${prop}.” Who should get the ${prop}?`, `${first.name} says, “I left my ${prop} on the table.” Return ${pronoun} to the speaker.`],
      [`${second.name} asks, “Whose ${prop}?” ${first.name} answers, “Mine.” Hand ${pronoun} to the owner.`, `${second.name} asks who owns the ${prop}. ${first.name} replies, “The ${prop} ${verb} mine.” Take ${pronoun} to the owner.`]
    ],
    [
      [`${first.name} is up next. Give ${first.object} the ${prop}.`, `${first.name} is waiting by the curtain. Please bring ${first.object} the ${prop}.`],
      [`${first.name} says, “Please bring me the ${prop}.”`, `A voice from ${first.name}'s dressing room calls, “Could you hand me the ${prop}?”`],
      [`${first.name} still needs help. The director says, “Hand the ${prop} to ${first.object}.”`, `${first.name} has just arrived. Bring the ${prop} to ${first.object} now.`],
      [`${first.name} is beside ${second.name}. The director points to ${first.name} and says, “Give ${first.object} the ${prop}.”`, `${second.name} walks offstage. ${first.name} stays. Take the ${prop} to ${first.object}.`],
      [`${first.name} is looking for the ${prop}. ${capitalize(first.subject)} ${first.subject === "they" ? "need" : "needs"} ${pronoun} for Act One. Take the ${prop} over.`, `${first.name} is looking for the ${prop}. Bring ${first.object} the ${prop} before Act One.`],
      [`${first.name} says, “My costume is almost ready.” Give ${first.object} the ${prop}.`, `The director is talking to ${first.name}. “I'll get someone to bring you the ${prop}.” That's your job.`]
    ],
    [
      [`The ${prop} ${verb} on the rack. Give ${pronoun} to ${first.name}.`, `I put the ${prop} on the table. Take ${pronoun} to ${first.name}.`],
      [`${first.name} can't find the ${prop}. Can you bring ${pronoun} over?`, `${first.name} has been waiting for the ${prop}. Please bring ${pronoun} now.`],
      [`See the ${prop}? ${subject} ${verb} for ${first.name}. Don't move the ${other}.`, `Leave the ${other} here. The ${prop} ${verb} ready. Take ${pronoun} to ${first.name}.`],
      [`The ${other} can wait. Find the ${prop} and take ${pronoun} to ${first.name}.`, `We have to deliver the ${prop} now. Drop ${pronoun} off with ${first.name}.`],
      [`The ${prop} ${verb} for Act Two. ${subject} ${verb} for ${first.name}, too. Deliver ${pronoun} now.`, `For the next scene, use the ${prop}. Give ${pronoun} to ${first.name}.`],
      [`${first.name} packed the ${prop} yesterday. Please get ${pronoun} back to ${first.name}.`, `${first.name} ordered the ${prop} yesterday. ${subject} just arrived. Deliver ${pronoun} to ${first.name}.`]
    ],
    [
      [`First, give the ${prop} to ${first.name}. Then give the ${other} to ${second.name}.`, `Take the ${prop} to ${first.name} before handing the ${other} to ${second.name}.`],
      [`Give ${second.name} the ${other}, but first bring the ${prop} to ${first.name}.`, `Before giving ${second.name} the ${other}, take the ${prop} to ${first.name}.`],
      [`${first.name} needs the ${prop} right now. Give ${pronoun} to ${plural && first.object === "them" ? first.name : first.object}. After that, take the ${other} to ${second.name}.`, `${second.name} can wait for the ${other}. Bring the ${prop} to ${first.name} first, then make the other delivery.`],
      [`${first.name} says, “Give me the ${prop} first.” Then bring ${second.name} the ${other}.`, `A note from ${first.name} reads, “Please get me the ${prop} first.” Then take the ${other} to ${second.name}.`],
      [`${first.name} says, “The ${prop} ${verb} mine.” Give ${pronoun} back first. Then deliver the ${other} to ${second.name}.`, `The ${prop} ${verb} ${first.name}'s. Return ${pronoun} to the owner before giving ${second.name} the ${other}.`],
      [`Deliver the ${other} to ${second.name} last. Before that, give the ${prop} to ${first.name}.`, `Save ${second.name}'s ${other} until after you give the ${prop} to ${first.name}.`]
    ]
  ];

  if (group === 1 && mode === 1) delivery[0] = lineFor(prop, second);
  if (group === 4) delivery.push(lineFor(other, second));
  const hint = [
    "找出道具的颜色与名称，再看便条里谁需要它。",
    ["mine 指说话的人。", "yours 指说话的人正在对话的对象。", "找到前文提到的角色，再判断物品归谁。", "找到说 mine 的人，再确定是哪件戏服。", "my 是说话人的。先看是谁写的便条。", "Whose 问是谁的，回答 Mine 的人就是主人。"][mode],
    ["从前一句找出在等待的怪兽。him / her / them 指交给谁。", "me 指正在说话的人。", "找到前文需要帮忙或刚到的怪兽。", "结合话语和动作，看看最后要递给谁。", "找到正在找道具的人。", "看看这句话是谁对谁说的。"][mode],
    "从前文找 it（它）或 them（它们）指的道具。boots、gloves、glasses 用复数 them。",
    "先圈出 first、before、then、last 或 after，按英文说的先后次序交接。"
  ][group];
  return { group, index, review, set, line: articles[group][mode][Number(review)], delivery, hint };
}

chapters.push({
  name: "三段交接", short: "三段", focus: "first · before · after · only after",
  color: "#8558be", pin: "终场调度员", recap: "Before you hand it over, bring the mask to Milo.",
});

function buildFinalHandoff(index, review, set) {
  const start = (index + Number(review)) % cast.length;
  const actors = [0,1,2].map(step => cast[(start + step) % cast.length]);
  const startProp = (Math.floor(index / 2) + Number(review)) % set.length;
  const props = [0,1,2].map(step => set[(startProp + step) % set.length]);
  const send = step => 'give the ' + props[step] + ' to ' + actors[step].name;
  const [a,b,c] = [0,1,2].map(send);
  const line = [
    'Before you ' + b + ', ' + a + '. Only after that, ' + c + '.',
    capitalize(c) + ' last. First, ' + a + '. Then ' + b + '.',
    'After you ' + a + ', ' + b + '. Finish with the ' + props[2] + ' for ' + actors[2].name + '.',
  ][(Math.floor(index / 2) + Number(review)) % 3];
  return {
    group: 5, index, review, set, line,
    delivery: actors.map((actor, step) => ({ prop: props[step], actor: actor.id })),
    hint: '先找 first 或 before，确定第一件。Only after that 说明这一步要等前一步完成。',
  };
}
