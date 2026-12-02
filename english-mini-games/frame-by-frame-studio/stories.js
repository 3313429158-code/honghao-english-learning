"use strict";

const films = [
  {
    id: "kite", title: "风筝卡住了", label: "A Kite in a Tree", color: "#f6bf3d",
    scripts: [
      "Nia flew her red kite in the park. A gust blew it into a tree. A friend reached up with a long net. At last, Nia held her kite again.",
      "First the kite was in the air. Then it caught on a branch. Nia's friend used a net to help. After that, the kite was back in her hands."
    ],
    shots: ["尼娅放风筝", "风筝卡在树上", "朋友举起长杆网", "尼娅拿回风筝"],
    lines: [
      ["My kite is flying!", "Oh no! It's stuck in the tree!", "I can reach it with my net.", "Thanks! I got my kite back."],
      ["Look how high it is!", "I can't get it down from that branch.", "Let me try with this long net.", "Here it is, safe in my hands!"]
    ],
    beats: [
      { meaning: "风筝卡在一棵树上。", parts: ["The kite", "got stuck", "in a tree."], extra: ["under a tree."], tip: "got stuck 表示被卡住了，in a tree 表示在树上。" },
      { meaning: "尼娅的朋友帮她拿回了风筝。", parts: ["Nia's friend", "helped her", "get the kite back."], extra: ["helped him"], tip: "help someone do something。这里 her 指 Nia。" },
      { meaning: "首先，尼娅在公园里放风筝。", parts: ["First,", "Nia flew", "her kite", "in the park."], extra: ["her net"], tip: "First, 放在句首，再接人物、动作和地点。" },
      { meaning: "之后，她又拿到了自己的风筝。", parts: ["After that,", "she had", "her kite", "back again."], extra: [], tip: "After that, 引出接下来发生的事。" }
    ],
    words: [["kite","风筝"],["gust","一阵强风"],["branch","树枝"],["net","网"],["get it back","把它拿回来"]],
    prompts: ["风又吹起来了。尼娅接下来会怎么做？", "朋友也想放风筝。尼娅会怎么说？然后发生了什么？"],
    starters: ["Suddenly, …", "Nia said, “…”", "In the end, …"]
  },
  {
    id: "rain", title: "雨天巴士站", label: "Rain at the Bus Stop", color: "#43c9de",
    scripts: [
      "Zed waited at the bus stop with a closed umbrella. When rain began, he opened it. He moved the umbrella to cover the puppy. Finally, the bus arrived.",
      "Zed's umbrella was folded at first. Soon it rained, and he opened it. The puppy needed shelter, so Zed held it over them both. Then a bus pulled up."
    ],
    shots: ["泽德拿着收起的伞等车", "下雨后泽德打开伞", "泽德把小狗遮在伞下", "公交车到了"],
    lines: [
      ["I'll keep my umbrella closed for now.", "It's raining! I'd better open it.", "Come under here, little puppy.", "Look! Our bus is here."],
      ["I'll wait here with my umbrella folded.", "The first drops are falling!", "Now we can both stay dry.", "The bus is pulling up at last."]
    ],
    beats: [
      { meaning: "开始下雨时，泽德打开了伞。", parts: ["When it started to rain,", "Zed opened", "his umbrella."], extra: ["closed"], tip: "When 引出时间，主句里说清谁做了什么。" },
      { meaning: "泽德把伞举在小狗上方。", parts: ["Zed held", "his umbrella", "over the puppy."], extra: ["under the puppy."], tip: "over 表示在上方。hold → held。" },
      { meaning: "小狗需要避雨的地方，于是泽德让它进来。", parts: ["The puppy needed shelter,", "so Zed", "let it", "come under the umbrella."], extra: ["but Zed"], tip: "so 表示前因后果，前面是小狗需要避雨。" },
      { meaning: "最后，巴士停在站边。", parts: ["At last,", "the bus", "stopped", "at the bus stop."], extra: [], tip: "at last 表示终于，stopped 是过去式。" }
    ],
    words: [["umbrella","雨伞"],["folded","折叠的"],["shelter","遮蔽处"],["stay dry","保持干燥"],["pull up","车辆靠边停下"]],
    prompts: ["巴士到了，小狗却不敢往前走。泽德怎么帮它？", "到了下一站，雨停了。泽德和小狗看见了什么？"],
    starters: ["When the bus stopped, …", "Zed said, “…”", "A little later, …"]
  },
  {
    id: "pop", title: "爆米花机器", label: "Yip's Popcorn Machine", color: "#ef935b",
    scripts: [
      "Yip held an empty bowl under the popcorn machine. Yip turned the handle, and popcorn shot out. Soon the bowl was full. Then Yip shared the snack with Lumi.",
      "Yip started with an empty bowl. Next, Yip cranked the machine and popcorn popped out. The bowl filled up. In the end, the two friends ate from the same bowl."
    ],
    shots: ["机器人拿着空碗", "机器人摇动手柄，爆米花喷出", "碗里装满爆米花", "两个朋友一起吃爆米花"],
    lines: [
      ["My bowl is empty. Let's get ready!", "I'll turn the handle now. Pop, pop!", "That's a whole bowl of popcorn!", "Have some, Lumi! We can share."],
      ["Nothing in here yet.", "Whoa! The machine is making popcorn!", "The bowl can't hold much more!", "This tastes even better with a friend."]
    ],
    beats: [
      { meaning: "开始时碗是空的。", parts: ["The bowl", "was empty", "at first."], extra: ["were empty"], tip: "the bowl 是单数，过去时用 was。" },
      { meaning: "当 Yip 摇动手柄时，爆米花喷出来了。", parts: ["When Yip turned the handle,", "the popcorn", "shot out."], extra: ["shot in."], tip: "turn the handle 是转动手柄。shoot 的过去式是 shot。" },
      { meaning: "很快，碗里装满了爆米花。", parts: ["Soon,", "the bowl", "was full", "of popcorn."], extra: ["with popcorn."], tip: "be full of 是固定搭配，表示装满。" },
      { meaning: "最后，两个朋友分享了爆米花。", parts: ["In the end,", "the two friends", "shared", "the popcorn."], extra: ["shares"], tip: "过去发生的动作，用 shared。" }
    ],
    words: [["empty","空的"],["handle","手柄"],["popcorn","爆米花"],["full","满的"],["share","分享"]],
    prompts: ["机器又开始转了，这次出来的会是什么？", "第三位朋友走进来。Yip 和 Lumi 怎么让三个人都吃到？"],
    starters: ["This time, …", "Lumi asked, “…”", "They decided to …"]
  },
  {
    id: "camp", title: "帐篷里的怪影", label: "A Shadow in the Tent", color: "#ad87e7",
    scripts: [
      "Bo set up a tent beside a lamp. Inside the tent, Bo saw a huge shadow. Outside, a little cat was standing near the lamp. Bo gave the cat a blanket.",
      "First, Bo put up the tent. Then a strange shadow appeared on the tent wall. It came from a small cat near the light. At last, the cat curled up in a blanket."
    ],
    shots: ["博在灯旁搭帐篷", "博看见帐篷上的大影子", "灯边出现一只小橘猫", "橘猫裹着毯子睡觉"],
    lines: [
      ["The tent goes right here by the lamp.", "What made that huge shadow?", "Oh, it's only a little cat!", "Here is a warm blanket for you."],
      ["I'll put the tent next to this lantern.", "Look at those big shapes on the tent wall!", "Now I see what caused it.", "Sleep well, little cat."]
    ],
    beats: [
      { meaning: "博在灯旁搭起帐篷。", parts: ["Bo set up", "a tent", "beside the lamp."], extra: ["inside the lamp."], tip: "set up 是搭好，beside 表示在旁边。" },
      { meaning: "那个影子很大，但猫很小。", parts: ["The shadow was huge,", "but the cat", "was small."], extra: ["so the cat"], tip: "but 连接两个形成对比的事实。" },
      { meaning: "影子来自灯边的一只猫。", parts: ["The shadow", "came from", "a cat", "near the lamp."], extra: ["came to"], tip: "come from 表示来自，过去式是 came from。" },
      { meaning: "最后，小猫蜷在毯子里睡着了。", parts: ["At last,", "the little cat", "fell asleep", "in a blanket."], extra: ["fell awake"], tip: "fall asleep 表示入睡，过去式是 fell asleep。" }
    ],
    words: [["tent","帐篷"],["shadow","影子"],["lamp","灯"],["blanket","毯子"],["fall asleep","睡着"]],
    prompts: ["小猫醒了，帐篷外又出现一个影子。这回是什么？", "第二天早上，小猫带博去看一样东西。是什么？"],
    starters: ["Outside the tent, …", "Bo whispered, “…”", "But then …"]
  },
  {
    id: "orange", title: "逃跑的橙子", label: "The Runaway Orange", color: "#f093b1", lastImage: "orange-end.webp",
    scripts: [
      "Dot put three oranges in a bowl on the table. One orange rolled off the edge. It stopped by a stool. Dot put it back and covered the bowl with a lid.",
      "At first, all three oranges were in the bowl. Then one rolled off the table. The stool stopped it. Finally, Dot returned the orange and put a lid over the bowl."
    ],
    shots: ["朵特把三个橙子放进碗里", "一个橙子滚下桌边", "橙子停在小凳旁", "朵特给装着三个橙子的碗盖上盖子"],
    lines: [
      ["Three oranges. I'll put them in this bowl.", "Hey! One is rolling off the table!", "There it is, by the stool.", "A lid will keep them in the bowl."],
      ["All three fit in the bowl.", "Wait! One is falling!", "It stopped by the stool leg.", "Now the bowl has a lid. No more escaping!"]
    ],
    beats: [
      { meaning: "一个橙子从桌上滚了下来。", parts: ["One orange", "rolled off", "the table."], extra: ["rolled onto"], tip: "off 表示离开表面，onto 表示移到表面上。" },
      { meaning: "朵特把橙子放回碗里。", parts: ["Dot put", "the orange", "back into", "the bowl."], extra: [], tip: "back into 表示放回原来的容器。" },
      { meaning: "开始时碗里有三个橙子。", parts: ["At first,", "there were", "three oranges", "in the bowl."], extra: ["there was"], tip: "three oranges 是复数，过去时用 there were。" },
      { meaning: "橙子就停在凳子腿旁边。", parts: ["The orange", "stopped", "right beside", "the stool leg."], extra: ["right above"], tip: "right beside 表示就在……旁边。" }
    ],
    words: [["roll","滚动"],["edge","边缘"],["stool","凳子"],["put back","放回去"],["lid","盖子"]],
    prompts: ["下面轮到一只苹果滚走了。朵特怎样让它停下来？", "三个橙子都回来了。朵特要用它们做什么？"],
    starters: ["Just then, …", "Dot tried to …", "Finally, …"]
  },
  {
    id: "photo", title: "鹦鹉抢镜", label: "The Surprise Photo", color: "#98cb69",
    scripts: [
      "Ana set up a camera. Ana and Max put on funny hats and posed. A blue parrot flew across just as the camera flashed. The friends laughed at the picture.",
      "First, the camera went on its stand. Then the friends got ready for a photo in silly hats. A blue parrot flew into the shot. After that, they looked at the photo and laughed."
    ],
    shots: ["安娜架好相机", "两个朋友戴滑稽帽子摆姿势", "蓝鹦鹉飞进镜头", "两人拿着成片大笑"],
    lines: [
      ["I'll put the camera on its stand.", "Ready? Smile in your funny hat!", "A blue parrot flew into our shot!", "Look! The parrot is in the middle."],
      ["The camera needs to go here first.", "Let's make our silliest faces!", "Wait! Something just flew in front of us.", "That might be our funniest photo ever."]
    ],
    beats: [
      { meaning: "朋友们戴上了滑稽的帽子。", parts: ["The friends", "put on", "funny hats."], extra: ["took off"], tip: "put on 表示穿上或戴上，take off 表示脱掉。" },
      { meaning: "相机闪光时，一只蓝鹦鹉飞了过去。", parts: ["Just as the camera flashed,", "a blue parrot", "flew past."], extra: ["flies past."], tip: "just as 表示正当，flew 是 fly 的过去式。" },
      { meaning: "首先，相机被放在支架上。", parts: ["First,", "the camera", "went", "on its stand."], extra: ["above its stand."], tip: "went on 表示装到上面，its 表示它的。" },
      { meaning: "两个朋友看到照片时笑了。", parts: ["The two friends", "laughed", "when they", "saw the photo."], extra: ["see the photo."], tip: "两个动作都发生在过去。see → saw。" }
    ],
    words: [["camera","相机"],["stand","支架"],["pose","摆姿势"],["flash","闪光"],["in the shot","进入镜头"]],
    prompts: ["他们决定再拍一张。这回会邀请谁一起拍？", "他们把照片给别人看。对方会说什么？接下来发生什么？"],
    starters: ["For the next photo, …", "Max laughed and said, “…”", "To their surprise, …"]
  }
];
