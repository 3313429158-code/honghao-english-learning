"use strict";

const chapters = [
  { title: "署名要对", short: "人物", goal: "Who did it? 核对人物", room: "森林印刷室", scene: "press", badge: "署名校对章", color: "#e6c07d", example: "Nia found the key. Milo saw her find it." },
  { title: "查地点和时间", short: "时地", goal: "Where / When? 找准地点与时间", room: "线索档案馆", scene: "archive", badge: "时地核对章", color: "#a9c9b5", example: "The owl was at the bridge after sunset." },
  { title: "有没有做", short: "否定", goal: "did / didn't 读清肯定和否定", room: "线索档案馆", scene: "archive", badge: "真假核对章", color: "#e8b7a7", example: "He checked the gate, but he didn't open it." },
  { title: "代词指谁", short: "指代", goal: "he / she / they / it / them 找前文", room: "森林印刷室", scene: "press", badge: "指代校对章", color: "#d6c4ef", example: "Leo picked up the lantern. He put it on the desk." },
  { title: "压轴夜报", short: "双改", goal: "综合读证据，一次核对两处", room: "小镇钟楼", scene: "tower", badge: "夜班主编章", color: "#e8c877", example: "Tessa found the map at the bakery, not at the bridge." }
];

const people = [
  { name: "Mina", pronoun: "she", object: "her" },
  { name: "Leo", pronoun: "he", object: "him" },
  { name: "Tessa", pronoun: "she", object: "her" },
  { name: "Finn", pronoun: "he", object: "him" },
  { name: "Nia", pronoun: "she", object: "her" },
  { name: "Hugo", pronoun: "he", object: "him" },
  { name: "Jade", pronoun: "she", object: "her" },
  { name: "Otis", pronoun: "he", object: "him" }
];
const things = ["the brass key", "the blue lantern", "the folded map", "the wooden box", "the glass bottle", "the red scarf", "the silver bell", "the small notebook"];
const places = ["by the old bridge", "outside the bakery", "inside the bookshop", "at the town gate", "near the river", "beside the clock tower", "at the market", "by the watermill"];
const times = ["before sunset", "after dinner", "at seven o'clock", "before breakfast", "after the bell rang", "just before noon", "early in the morning", "late at night"];
const actions = [
  { verb: "open", past: "opened", thing: "the gate", check: "checked the lock", trace: "The gate stayed shut." },
  { verb: "ring", past: "rang", thing: "the bell", check: "touched the rope", trace: "The bell stayed silent." },
  { verb: "light", past: "lit", thing: "the lantern", check: "filled the lantern", trace: "The wick stayed dark." },
  { verb: "move", past: "moved", thing: "the box", check: "looked at the label", trace: "The box stayed where it was." },
  { verb: "lock", past: "locked", thing: "the door", check: "closed the door", trace: "The door stayed unlocked." },
  { verb: "post", past: "posted", thing: "the notice", check: "wrote the notice", trace: "The notice stayed on the desk." },
  { verb: "wash", past: "washed", thing: "the cups", check: "counted the cups", trace: "The cups were still dirty." },
  { verb: "sweep", past: "swept", thing: "the steps", check: "picked up the broom", trace: "Dry leaves still covered the steps." }
];

const slotLabels = {
  person: "人物", object: "物品", place: "地点", time: "时间", action: "动作", wording: "用词"
};
const chapterSize = 12;
const capitalize = (phrase) => phrase[0].toUpperCase() + phrase.slice(1);

function makeReport(group, index, variant = false) {
  const seed = index + group * 3 + Number(variant) * 3;
  const a = people[seed % people.length];
  const b = people[(seed + 1 + 2 * (index % 3)) % people.length];
  const c = people[(seed + 2 + 2 * (index % 3)) % people.length];
  const item = things[(seed + 2 * index) % things.length];
  const box = things[(things.indexOf(item) + 1 + (index % 2)) % things.length];
  const third = things[(things.indexOf(item) + 4) % things.length];
  const p = places[seed % places.length];
  const q = places[(seed + 1 + index % 3) % places.length];
  const r = places[(places.indexOf(p) + 5) % places.length];
  const t = times[(seed + 2 * index + group) % times.length];
  const u = times[(times.indexOf(t) + 1 + index % 3) % times.length];
  const v = times[(times.indexOf(t) + 5) % times.length];
  const act = actions[(seed + index * 2) % actions.length];
  const mode = Math.floor(index / 2);
  const slot = (key, answer, ...wrong) => ({ key, answer, wrong });
  const name = slot("person", a.name, b.name, c.name);
  const object = slot("object", item, box, third);
  const where = slot("place", p, q, r);
  const when = slot("time", t, u, v);
  if (group === 5) return makeEvidenceReport(group,index,variant,{a,b,item,box,p,q,t,u,name,object,where,when});
  const positive = (action) => slot("action", action.past, `didn't ${action.verb}`);
  const negative = (action) => slot("action", `didn't ${action.verb}`, action.past);
  const answerPositive = index % 2 === Number(variant);
  const chosen = answerPositive ? positive(act) : negative(act);
  let source;
  let draft;
  let hint;

  if (group === 0) {
    const templates = [
      [`${a.name} found ${item} ${p}. ${b.name} arrived later.`, `${b.name} got there too late. It was ${a.name} who found ${item}.`, "found"],
      [`${b.name} asked for help. ${a.name} carried ${item} to the desk.`, `${a.name} took ${item} to the desk. ${b.name} held the door.`, "carried"],
      [`“I saw ${a.name} return ${item},” said ${b.name}.`, `${b.name} stood by the shelf and watched ${a.name} return ${item}.`, "returned"],
      [`${a.name} borrowed ${item}. ${b.name} wrote down the name.`, `The list shows ${a.name} as the borrower. ${b.name} kept the list.`, "borrowed"],
      [`${b.name} brought a brush. ${a.name} cleaned ${item}.`, `${a.name} wiped ${item} clean while ${b.name} held the lamp.`, "cleaned"],
      [`${b.name} left the room. ${a.name} picked up ${item}.`, `After ${b.name} left, ${a.name} picked up ${item} from the floor.`, "picked up"]
    ];
    const [first, different, verb] = templates[mode];
    source = variant ? different : first;
    draft = [name, ` ${verb} ${item}.`];
    hint = "问自己是谁做了公告里的动作。说话人、旁观者和做事的人可能不同。";
  } else if (group === 1) {
    const templates = [
      [`${a.name} left ${item} ${p}. ${b.name} looked for it ${q}.`, `${b.name} searched ${q}. The note says ${a.name} actually left ${item} ${p}.`, [`${a.name} left ${item} `, where, "."]],
      [`${a.name} looked ${q} first, then found ${item} ${p}.`, `${a.name} found nothing ${q}. ${capitalize(item)} was ${p}.`, [`${capitalize(item)} was `, where, "."]],
      [`${b.name} waited ${q}, but ${a.name} waited ${p}.`, `There were people in both places. ${a.name} was ${p} and ${b.name} was ${q}.`, [`${a.name} waited `, where, "."]],
      [`${a.name} left ${t}. ${b.name} left ${u}.`, `${b.name} left ${u}. A different note says ${a.name} left ${t}.`, [`${a.name} left `, when, "."]],
      [`${a.name} checked the notice ${u}, but ${a.pronoun} picked it up ${t}.`, `${a.name} picked up the notice ${t}. A separate note only says ${a.pronoun} checked it.`, [`${a.name} picked up the notice `, when, "."]],
      [`The town clock stopped ${t}. ${a.name} wrote about it ${u}.`, `${a.name} filed a note ${u}. According to the note, the clock stopped ${t}.`, ["The town clock stopped ", when, "."]]
    ];
    const [first, different, layout] = templates[mode];
    source = variant ? different : first;
    draft = layout;
    hint = mode < 3 ? "地点要和公告里的那个动作、那个人或那件东西对应起来。" : "时间要和公告里的动作对应。先找到发生的事，再找时间。";
  } else if (group === 2) {
    const verbLine = `${a.name} ${act.past} ${act.thing}`;
    const noLine = `${a.name} did not ${act.verb} ${act.thing}`;
    if (answerPositive) {
      source = (variant ? [
        `“I saw ${a.name} ${act.verb} ${act.thing},” said ${b.name}.`,
        `${b.name} watched from the window. ${verbLine}.`,
        `${b.name} was not there, but the witness saw ${a.name} ${act.verb} ${act.thing}.`,
        `${a.name} tried twice. On the second try, ${a.pronoun} ${act.past} ${act.thing}.`,
        `The job was completed ${t}. ${verbLine}.`,
        `${b.name} asked about ${act.thing}. “Yes, I ${act.past} ${act.thing},” said ${a.name}.`
      ] : [
        `${verbLine}. ${b.name} watched from the steps.`,
        `${verbLine}, but ${a.pronoun} did not stay to talk.`,
        `${b.name} did not do the job. ${verbLine}.`,
        `${a.name} ${act.check} first. Then ${a.pronoun} ${act.past} ${act.thing}.`,
        `${a.name} had time to finish the job. ${verbLine}.`,
        `${b.name} asked, “Did you ${act.verb} ${act.thing}?” ${a.name} answered, “Yes, I did.”`
      ])[mode];
    } else {
      source = (variant ? [
        `“I didn't ${act.verb} ${act.thing},” said ${a.name}. ${act.trace}`,
        `${a.name} planned to ${act.verb} ${act.thing}, but forgot. ${act.trace}`,
        `${noLine}. ${b.name} wrote down what actually happened.`,
        `${a.name} tried to ${act.verb} ${act.thing}, but couldn't. ${act.trace}`,
        `${b.name} thought the job was done. Actually, ${noLine}.`,
        `${b.name} asked if ${a.name} had done the job. “No, I didn't ${act.verb} ${act.thing},” said ${a.name}.`
      ] : [
        `${a.name} ${act.check}, but did not ${act.verb} ${act.thing}.`,
        `${noLine}. ${act.trace}`,
        `${a.name} wanted to ${act.verb} ${act.thing}, but ran out of time. ${act.trace}`,
        `${a.name} ${act.check}. ${noLine}.`,
        `The job was still undone. ${noLine}.`,
        `${b.name} asked, “Did you ${act.verb} ${act.thing}?” ${a.name} answered, “No, I didn't.”`
      ])[mode];
    }
    draft = [`${a.name} `, chosen, ` ${act.thing}.`];
    hint = "did not / didn't 是否定。试过、想做、准备好了，都不表示这件事真的做了。";
  } else if (group === 3) {
    const subject = capitalize(a.pronoun);
    const option = name;
    const thingsPair = item.includes("key") ? "the two lanterns"
      : item.includes("lantern") || index % 4 < 2 ? "the two keys" : "the two lanterns";
    const templates = [
      [`${a.name} and ${b.name} were in the shop. ${subject} carried ${item} to the shelf.`, `${a.name} and ${b.name} met at the shop. ${subject} carried ${item} to the shelf.`, [option, ` carried ${item}.`]],
      [`${b.name} stood by the door with ${a.name}. The guard gave ${a.object} ${item}.`, `${a.name} and ${b.name} stopped by the gate. The guard handed ${a.object} ${item}.`, ["The guard gave ", option, ` ${item}.`]],
      [`${capitalize(item)} and ${thingsPair} were on the desk. ${a.name} put it in a drawer.`, `The desk held ${thingsPair} and ${item}. ${a.name} slipped it into a drawer.`, [`${a.name} put `, slot("object", item, thingsPair, box), " in a drawer."]],
      [`${capitalize(item)} and ${thingsPair} were by the door. ${a.name} carried them outside.`, `${a.name} found ${thingsPair} next to ${item}. ${subject} took them outside.`, [`${a.name} took `, slot("object", thingsPair, item, box), " outside."]],
      [`${a.name} and ${b.name} spent the evening at the market. They sold ${item}.`, `${a.name} and ${b.name} ran a market stall together. They sold ${item}.`, [slot("person", `${a.name} and ${b.name}`, a.name, b.name), ` sold ${item}.`]],
      [`${b.name} saw ${a.name} carrying ${item}. ${subject} gave it to ${c.name}.`, `${c.name} was waiting for ${item}. ${a.name} was carrying it, so ${a.pronoun} gave it to ${c.name}.`, [option, ` gave ${item} to ${c.name}.`]]
    ];
    const [first, different, layout] = templates[mode];
    source = variant ? different : first;
    draft = layout;
    hint = ["读 he / she 前面的两个人名，找出代词指的是谁。", "him / her 指收到东西的人。回前面找对应的人名。", "it 指前文的一件东西。看看哪一项是单数。", "them 指多件东西。回前一句找复数。", "they 可以指前文提到的一组人。", "先找 he / she 指谁，再找 it 指哪件东西。"][mode];
  } else {
    const notes = [
      [`${b.name} searched ${q}. ${a.name} found ${item} ${p}.`, `“I searched ${q}, but I didn't find it,” said ${b.name}. ${a.name} was the one who found ${item} ${p}.`, [name, ` found ${item} `, where, "."], "先确定找到东西的是谁，再查找到它的地点。"],
      [`${a.name} was ${q} ${u}. The parade ended ${p} ${t}.`, `The parade ended ${p} ${t}. Another note mentions a meeting ${q} ${u}.`, ["The parade ended ", where, " ", when, "."], "公告讲的是游行结束。地点和时间都要和这件事对应。"],
      [`${a.name} returned ${item} ${t}. ${b.name} still had ${box} ${u}.`, `The desk log records ${a.name} returning ${item} ${t}. ${capitalize(box)} was not returned then.`, [`${a.name} returned `, object, " ", when, "."], "先对物品，再查归还的时间。"],
      [answerPositive ? `${b.name} watched. ${a.name} ${act.past} ${act.thing}.` : `${b.name} watched. ${a.name} tried, but didn't ${act.verb} ${act.thing}.`, answerPositive ? `“Who did the job?” asked ${b.name}. ${a.name} said, “I did. I ${act.past} ${act.thing}.”` : `${b.name} was only a witness. It was ${a.name} who tried, but ${a.pronoun} did not ${act.verb} ${act.thing}.`, [name, " ", chosen, ` ${act.thing}.`], "核对做事的人，再确认动作到底完成了没有。"],
      [`${a.name} left ${box} ${q}. ${b.name} picked up ${item} ${p}.`, `${b.name} found ${item} ${p} and picked it up. ${capitalize(box)} stayed ${q}.`, [`${b.name} picked up `, object, " ", where, "."], "两件东西出现在不同地方。只选真正被拿起来的那件。"],
      [`${a.name} and ${b.name} waited ${p}. They handed in ${item}, not ${box}.`, `${a.name} and ${b.name} stood ${p}. They brought ${item} to the editor. ${capitalize(box)} went back to the shelf.`, [slot("person", `${a.name} and ${b.name}`, a.name, c.name), " handed in ", object, "."], "先看 they 指哪两个人，再看他们实际交来的是哪件东西。"]
    ];
    const [first, different, layout, clue] = notes[mode];
    source = variant ? different : first;
    draft = layout;
    hint = clue;
  }

  return { group, index, variant, source, draft, hint, slots: draft.filter((part) => typeof part !== "string") };
}

chapters.push({
  title: "双来源核对", short: "核源", goal: "heard / saw / confirmed 辨别消息来源",
  room: "线索档案馆", scene: "archive", badge: "事实核查员", color: "#b5ceca",
  example: "The desk log confirmed who brought the key.",
});

function makeEvidenceReport(group,index,variant,{a,b,item,box,p,q,t,u,name,object,where,when}) {
  const notes = [
    [
      variant ? `A visitor guessed that ${b.name} had the item.` : `Someone at the gate heard that ${b.name} might have found ${box}.`,
      variant ? `A signed log confirmed that ${a.name} handed in ${item}.` : `The desk log recorded who brought in the find: ${a.name} handed in ${item}.`,
      [name,' handed in ',object,'.'],
    ],
    [
      variant ? `Early posters put the puppet show ${q} ${u}, but the plan changed.` : `A flyer said the show might be ${q} ${u}.`,
      variant ? `The stage manager confirmed the final show took place ${p} ${t}.` : `The stage manager saw the show take place ${p} ${t}.`,
      ['The show took place ',where,' ',when,'.'],
    ],
    [
      variant ? `A note said ${b.name} wanted to take ${box} home.` : `A reader guessed that ${b.name} had borrowed ${box}.`,
      variant ? `The lending record shows ${a.name} checked out ${item}.` : `The librarian scanned ${a.name}'s card and lent the reader ${item}.`,
      [name,' borrowed ',object,'.'],
    ],
    [
      variant ? `The repair plan listed ${q}, but it did not say where the work happened.` : `Before the work began, a neighbour thought it would happen ${q}.`,
      variant ? `The signed completion report gives the place and time: the work ended ${p} ${t}.` : `The editor saw the work finish ${p} ${t}.`,
      ['The work finished ',where,' ',when,'.'],
    ],
  ];
  const [rumour,record,draft] = notes[(index + Number(variant)) % notes.length];
  const confirmed = (Math.floor(index / 2) + Number(variant)) % 2;
  const evidence = confirmed === 0 ? [record,rumour] : [rumour,record];
  return { group,index,variant,draft,evidence,confirmed,source:evidence.join(" "),
    hint:"找亲眼所见或正式记录。Guessed、thought 和 might 表示推测，早先的计划也可能改变。",
    slots:draft.filter(part => typeof part !== "string") };
}
