"use strict";

const dossiers = [
  {
    title: "末班车", place: "北站", art: "station",
    lines: [
      "The night train was due to leave at eleven.",
      "A red lamp above a platform means that passengers must not board there.",
      "The lamp above Platform 2 was red.",
      "Mina bought a sandwich at the stall and stayed there until 10:59 p.m.",
      "The last train left from Platform 4 at eleven.",
      "The walk from the stall to Platform 4 takes at least four minutes.",
      "Mina wore a blue coat and carried one small bag."
    ],
    tasks: [
      ["The last train actually left from Platform 4.", [5], "找实际发车的句子。was due to 表示原定，left 表示实际离开。", "left from 后面给出了实际发车的站台。"],
      ["Passengers could not board at Platform 2.", [2, 3], "先查红灯规则，再查 2 号站台亮的是什么灯。", "一条说红灯禁止上车，另一条说明 2 号站台亮的是红灯。"],
      ["Mina could not walk from the stall to Platform 4 by 11:00 p.m.", [4, 6], "只剩几分钟？走过去最少要几分钟？", "她 10:59 才能离开，走过去至少要四分钟，最早 11:03 到。"]
    ]
  },
  {
    title: "银鹭展柜", place: "市博物馆", art: "museum",
    lines: [
      "The real Silver Heron always has a small star stamped on its base.",
      "Nia checked the bird in Case B and saw no mark at all on its base.",
      "Case B has a blue lamp above it.",
      "The museum usually closes at nine on Fridays.",
      "A note from the guard reads: 'All visitors left by 8:40 p.m. tonight.'",
      "The real Silver Heron was in the repair room for its yearly check.",
      "Case A held a tray of old coins."
    ],
    tasks: [
      ["The real Silver Heron was in the repair room.", [6], "找明确写出真品所在房间的一句。", "这句话直接交代了真品的去向。"],
      ["The mark on the base rules out the bird in Case B as the real heron.", [1, 2], "一条找真品的底座特征，一条找 B 展柜那只的底座。", "真品底座有星形印记，B 展柜那只没有任何印记。"],
      ["Tonight's last visitors left before the usual Friday closing time.", [4, 5], "比较平时闭馆时间和今晚游客离开的最晚时间。", "平时九点闭馆，今晚所有游客最迟 8:40 就离开了。"]
    ]
  },
  {
    title: "海港的灯", place: "西岸灯塔", art: "harbor",
    lines: [
      "The dock guide says: 'Two short flashes mean that the west dock is open.'",
      "At 9:10 p.m., the lighthouse sent two short flashes.",
      "The dock guide also says that one long flash means that the east dock is closed.",
      "The radio reported that a strong wind was blowing from the north.",
      "A small fishing boat turned towards the west dock.",
      "A broken rope blocked the east dock entrance.",
      "The crew had been told to turn back if their chosen dock was blocked."
    ],
    tasks: [
      ["A broken rope blocked the way into the east dock.", [6], "找直接说出障碍是什么、在哪里的一句。", "broken rope 和 east dock entrance 都出现在同一句里。"],
      ["The 9:10 lighthouse signal meant the west dock was open.", [1, 2], "信号本身是一条线索，信号手册里的含义是另一条。", "两次短闪是西码头开放的信号，9:10 发出的正是两次短闪。"],
      ["Under the crew's instructions, a boat choosing the east dock would have to turn back.", [6, 7], "找东码头的实况，再找船员遇到这种情况时必须怎么做。", "入口被绳子挡住时，船员必须掉头。"]
    ]
  },
  {
    title: "空剧场里的掌声", place: "雨街剧院", art: "theatre",
    lines: [
      "The rehearsal started at eight, one hour before the public show.",
      "A speaker beside the stage played a recording of applause during rehearsal.",
      "The door log says that no audience member was let in before 8:45 p.m.",
      "Milo heard applause from inside the theatre hall at 8:15 p.m.",
      "The public show started at nine as planned.",
      "Actors were told to wait backstage until the red lamp went out.",
      "At 8:58 p.m., the red lamp was still on."
    ],
    tasks: [
      ["The rehearsal applause came from a recording.", [2], "rehearsal 是排练。找排练时声音的来源。", "舞台边的音箱播放了掌声录音。"],
      ["The applause Milo heard was too early to come from the audience.", [3, 4], "一条找 Milo 听到的时间，一条找观众最早能进场的时间。", "Milo 在 8:15 听到掌声，观众 8:45 之前还没入场。"],
      ["At 8:58, the actors still had to wait backstage.", [6, 7], "查演员什么时候可以离开后台，再看那时指示灯的状态。", "要等红灯熄灭才能离开后台，可 8:58 红灯还亮着。"]
    ]
  },
  {
    title: "屋檐下的雨伞", place: "雨街剧院", art: "theatre",
    lines: [
      "Pia left her umbrella on Stand 3 outside the theatre.",
      "Stand 3 was under the awning and stayed dry when it rained.",
      "Rain began at 8:20 p.m.",
      "The ticket clerk moved every umbrella from Stand 3 onto a table inside at 8:10 p.m.",
      "A poster beside the stand advertised a comedy.",
      "Only one umbrella on the table had a wooden handle.",
      "Pia remembered that her own umbrella had a wooden handle."
    ],
    tasks: [
      ["The ticket clerk moved the umbrellas indoors before the rain started.", [3, 4], "把下雨时间和搬伞时间放在一起比较。", "8:10 已搬进去，8:20 才下雨。"],
      ["Pia originally left her umbrella in a spot sheltered from the rain.", [1, 2], "一条找她放在哪个伞架，一条查那个伞架的位置。", "Pia 把伞放在 3 号架。3 号架在遮雨棚下，下雨时也能保持干燥。"],
      ["The wooden handle was enough for Pia to pick out her umbrella on the table.", [6, 7], "既要知道她的伞是什么手柄，也要确认桌上只有一把符合。", "她的伞是木柄，桌上也只有一把是木柄。"]
    ]
  },
  {
    title: "桥上的两张收据", place: "西岸灯塔", art: "harbor",
    lines: [
      "The café in North Square uses a stamp shaped like a moon.",
      "The harbour café uses a stamp shaped like a fish.",
      "The receipt marked A has a moon stamp.",
      "The receipt marked B lists two teas and a bun.",
      "On Tuesdays, the harbour café only serves tea after six.",
      "The receipt marked B has a fish stamp.",
      "B was printed on Tuesday at 6:25 p.m."
    ],
    tasks: [
      ["The purchase on receipt A came from the North Square café.", [1, 3], "把 A 收据的图章和对应店铺的图章配起来。", "A 上是月亮图章，北广场咖啡馆用的就是月亮图章。"],
      ["The purchase on receipt B came from the harbour café.", [2, 6], "这次看 B 上的图章。买了什么不必用来证明店铺。", "B 上是鱼形图章，港口咖啡馆用的也是鱼形图章。"],
      ["The tea order on B was placed at a time when the harbour café serves tea on Tuesdays.", [5, 7], "结论已经指定是港口店的茶。找周二供应时间，再对 B 上的日期和时间。", "周二六点后才开始供应茶。B 的时间是周二 6:25。"]
    ]
  },
  {
    title: "停住的大厅时钟", place: "北站", art: "station",
    lines: [
      "The hall clock stopped when the station lost power.",
      "The station log says the power went out at 7:18 p.m.",
      "The guard's battery-powered watch kept running all evening.",
      "The guard's watch read 7:30 p.m. when the courier entered the hall.",
      "The ticket office stayed shut while the power was out.",
      "The electrician restored the power at 7:26 p.m.",
      "A cleaner started work in the hall at seven."
    ],
    tasks: [
      ["The hall clock stopped at 7:18 p.m.", [1, 2], "一条找时钟停止的条件，一条找这件事发生的时间。", "大厅钟在断电时停住，记录显示断电时间是 7:18。"],
      ["The guard could still use the watch to tell the time when the courier arrived.", [3, 4], "一条证明表一直在走，一条证明快递员进来时确实看了这块表。", "电池表整晚正常，快递员进来时这块表显示 7:30。"],
      ["The courier arrived after the power was restored.", [4, 6], "对比快递员进门的时间和恢复供电的时间。", "恢复供电是 7:26，快递员 7:30 到。"]
    ]
  },
  {
    title: "能开门的通行卡", place: "市博物馆", art: "museum",
    lines: [
      "Cards with a star open the archive door. Cards without a star do not.",
      "The west entrance stays locked after eight, even for card holders.",
      "After eight, visitors with valid cards may use the east entrance.",
      "Leo's card has a star, but no moon.",
      "Nia's card has a moon, but no star.",
      "The two visitors reached the museum at 8:15 p.m.",
      "Both cards were printed on blue paper."
    ],
    tasks: [
      ["Leo's card can open the archive door.", [1, 4], "找档案室门的图案规则，再核对 Leo 的卡。", "能打开档案室的是星形卡，Leo 的卡有星形。"],
      ["Nia's card cannot open the archive door.", [1, 5], "两张卡都是蓝色。要找开门规则真正要求的特征。", "档案室需要星形卡，Nia 的卡只有月亮。"],
      ["At their arrival time, both visitors would find the west entrance locked.", [2, 6], "找进馆时间和西门规则。这一题问的是西门。", "两人 8:15 抵达。西门八点后对所有人都锁着。"]
    ]
  }
];

const caseArt = {
  station: "北站雨夜",
  museum: "市博物馆外的雨夜",
  harbor: "西岸灯塔与雨中的码头",
  theatre: "雨街剧院门口"
};
