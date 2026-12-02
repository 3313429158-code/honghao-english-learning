const chapters = [
  {name:"人物版",focus:"he、she、they",prompt:"连到前文的人物",tip:"先看 he、she、they 指一个人还是几个人，再确认是谁做了这件事。"},
  {name:"物品版",focus:"it、them、one、ones",prompt:"连到前文的物品",tip:"it 通常接一件东西，them 接多件。one / ones 代替同类物品，可能换成了新的一件或一组。"},
  {name:"归属版",focus:"his、her、their",prompt:"连到物品的主人",tip:"his、her、their 要找的是主人。看看前面是谁带来、戴上或放下了这件东西。"},
  {name:"事件版",focus:"this、that",prompt:"连到造成结果的事件",tip:"This / That 可以指一整件事。重读后半句，看看哪件事能导致这个结果。"}
];

function story(lines, main, review, answers) {
  return {lines,main,review,answers};
}
const articles = [
  [
    story(["At the fair, [a|{0}] made [x|paper stars], and [b|{1}] made [y|paper boats].","[^p|She] hung the stars over the table.","[^q|He] floated the boats in a bowl."],
      ["my aunt","my uncle"],["our grandmother","our grandfather"],["a","b"]),
    story(["[a|{0}] opened the hall door. [b|{1}] carried in [x|two baskets].","[^p|They] set the baskets by the stage.","[^q|She] went back outside to hold the door."],
      ["our mum","the twins"],["our art teacher, Ms. Hu","the school volunteers"],["b","a"]),
    story(["[a|{0}] watered [x|the plants]. [b|{1}] swept [y|the floor].","[^p|He] put the broom by the door.","[^q|She] filled the watering can again."],
      ["our grandmother","our grandfather"],["our teacher, Ms. Lin","our keeper, Mr. Liu"],["b","a"]),
    story(["[a|{0}] wore [x|a yellow scarf]. [b|{1}] wore [y|blue hats].","[^p|They] took off their hats inside.","[^q|He] kept his yellow scarf on."],
      ["my younger brother","his friends"],["my grandpa","the singing group"],["b","a"]),
    story(["[a|{0}] was painting a giant moon. [b|{1}] was cutting out stars.","[^p|She] handed over another paper star. The painter put it next to [x|the moon].","A little later, [^q|she] added another white patch to the moon."],
      ["Grandma","Mum"],["my aunt","my older sister"],["b","a"]),
    story(["[a|{0}] oiled [x|a bike chain]. [b|{1}] drew [y|a picture] of the bike.","[^p|He] put his pencil back in the box.","[^q|He] wiped the oil off his hands."],
      ["Grandpa","Dad"],["my uncle","my younger brother"],["b","a"]),
    story(["[a|{0}] filled [x|a jar] with buttons. [b|{1}] filled [y|a bag] with ribbons.","[^p|She] closed the jar.","[^q|They] carried the bag to the craft table."],
      ["my sister","her classmates"],["my aunt","her neighbours"],["a","b"]),
    story(["[a|{0}] was playing [x|the drum]. [b|{1}] was playing [y|the piano].","When the song ended, [^p|he] put the drumsticks away.","Then [^q|she] closed the piano lid."],
      ["our uncle","our aunt"],["the boy by the window","the girl on the stage"],["a","b"])
  ],
  [
    story(["I packed [a|{0}] and [b|{1}] for the trip.","[^p|It] went into the front pocket.","I gave [^q|them] to my sister to share."],
      ["a map","four sandwiches"],["a flashlight","three snack bars"],["a","b"]),
    story(["The old [a|{0}] is too small. The red [b|{1}] are too short.","Please bring a bigger [^p|one] to hold these things.","Could you bring some longer [^q|ones], too?"],
      ["box","ribbons"],["bag","ropes"],["a","b"]),
    story(["We left [a|{0}] on the desk and [b|{1}] on the floor.","Could you pick [^p|them] up from the floor?","Please give [^q|it] to our teacher."],
      ["a notebook","two pencils"],["a ruler","three glue sticks"],["b","a"]),
    story(["We saw [a|{0}] and [b|{1}] at the animal shelter.","We fed [^p|them] together.","Then we put [^q|it] in a small basket."],
      ["a puppy","three kittens"],["a rabbit","two guinea pigs"],["b","a"]),
    story(["This [a|{0}] is cracked. These [b|{1}] are dirty.","I'll wash [^p|them] in the sink.","Could you bring a new [^q|one] for my drink?"],
      ["cup","plates"],["glass","bowls"],["b","a"]),
    story(["I found [a|{0}] in the yard and [b|{1}] in the hall.","I picked [^p|it] up in the yard.","Then I took [^q|them] from the hall to the lost-and-found box."],
      ["a tennis ball","two raincoats"],["a toy plane","three hats"],["a","b"]),
    story(["My [a|{0}] is fine. These [b|{1}] are too thin.","Let's get thicker [^p|ones] so our pictures won't tear.","We can still use [^q|it] to draw with."],
      ["pencil","sheets of paper"],["marker","paper cards"],["b","a"]),
    story(["At the stall I saw two [a|{0}] and a [b|{1}].","I tried [^p|it] on. It was too small for my head.","I handed the other two items to my friends, and they tried [^q|them] on their feet."],
      ["pairs of boots","cap"],["pairs of skates","helmet"],["b","a"])
  ],
  [
    story(["[a|{0}] brought [x|a grey coat]. [b|{1}] carried [y|two paper bags].","[^p|His] coat was still by the door.","[^q|Her] bags were gone."],
      ["Mr. Wu","Ms. Lin"],["our grandpa","our grandma"],["a","b"]),
    story(["[a|{0}] hang [x|jackets] by the door. [b|{1}] keeps [y|a helmet] under the stairs.","[^p|Their] jackets are still wet.","[^q|His] helmet is dry."],
      ["the two runners","our bike coach, Mr. Lee"],["the twins","our neighbour, Mr. Zhou"],["a","b"]),
    story(["[a|{0}] lent me [x|a red pen]. [b|{1}] lent me [y|a blue marker].","I returned [^p|her] marker first.","I left [^q|his] pen on the desk."],
      ["my brother","my sister"],["Mr. Luo","Ms. Fan"],["b","a"]),
    story(["[a|{0}] bought [x|a green kite]. [b|{1}] bought [y|two yellow kites].","[^p|Their] yellow kites flew well.","When it started to rain, she took [^q|her] green kite home."],
      ["my aunt","her two children"],["the girl in the red hat","her teammates"],["b","a"]),
    story(["[a|{0}] is reading [x|a storybook]. [b|{1}] are looking at [y|a comic].","The comic has a torn page, so I gave them tape for [^p|their] comic.","She marked the next page in [^q|her] storybook."],
      ["my cousin May","her friends"],["my sister","her classmates"],["b","a"]),
    story(["[a|{0}] brought [x|two drumsticks] to practice. [b|{1}] brought [y|music sheets].","He found [^p|his] drumsticks on the stage.","They left [^q|their] music sheets on the chairs."],
      ["our drummer, Sam","the singers"],["our band leader, Mr. Song","the two violin players"],["a","b"]),
    story(["[a|{0}] painted [x|a red door]. [b|{1}] painted [y|a blue gate].","She left [^p|her] brush beside the red door.","He washed [^q|his] brush after painting the gate."],
      ["my aunt","my uncle"],["Ms. Chan","Mr. Jin"],["a","b"]),
    story(["[a|{0}] each used [x|a green mug]. [b|{1}] used [y|a yellow mug].","She washed [^p|her] yellow mug.","They put [^q|their] green mugs away."],
      ["the twins","their grandmother"],["my brothers","my sister"],["b","a"])
  ],
  [
    story(["[a|{0}]","[b|{1}]","[^p|This] let the animals get out.","[^q|That] gave us enough water for the garden."],
      ["The rain filled both water barrels.","The wind knocked the chicken gate open."],["We collected rainwater in a big tank.","A goat pushed the farm gate open."],["b","a"]),
    story(["[a|{0}]","[b|{1}]","[^p|That] made the floor slippery.","[^q|This] gave visitors a safe place to leave their umbrellas."],
      ["We spilled a bucket of water in the hall.","We put a tall umbrella stand beside the door."],["Rain blew through the open window and onto the floor.","Our teacher put an empty bin by the door for umbrellas."],["a","b"]),
    story(["[a|{0}]","[b|{1}]","[^p|This] made it easier to read in the corner.","[^q|That] kept the cushions dry."],
      ["We moved the cushions away from the open window.","We put a lamp next to the reading chair."],["We took the cushions indoors before the rain.","Sam opened the blind near the reading chair."],["b","a"]),
    story(["[a|{0}]","[b|{1}]","[^p|That] made it easier to cross without getting our shoes wet.","[^q|This] showed us where the trail began."],
      ["The park team laid stepping stones across the stream.","The park team painted arrows on a board at the entrance."],["A volunteer lowered a little bridge over the stream.","A volunteer tied a red ribbon to the post at the trail entrance."],["a","b"]),
    story(["[a|{0}]","[b|{1}]","[^p|This] kept the fruit cool and fresh.","[^q|That] helped people find the stall."],
      ["We hung a tall sign above the fruit stall.","We moved the fruit into a cooler with ice."],["We tied colourful flags to the roof of the fruit stall.","We set the fruit in a cool box in the shade."],["b","a"]),
    story(["[a|{0}]","[b|{1}]","[^p|That] stopped the paper from blowing away.","[^q|This] made the writing easier to read."],
      ["I put a stone on each corner of the sign.","I rewrote the words with a thick black marker."],["We clipped the paper to a board.","We copied the tiny letters in large print."],["a","b"]),
    story(["[a|{0}]","[b|{1}]","[^p|That] helped us see the marks on the wall.","[^q|This] stopped the water from leaking."],
      ["We shone a light along the wall.","We pushed the plug firmly into the hole in the tank."],["We opened the blinds so light fell on the wall.","We replaced the broken seal on the water tank."],["a","b"]),
    story(["[a|{0}]","[b|{1}]","[^p|This] showed us where to wait.","[^q|That] let us hear the announcements clearly."],
      ["The staff turned up the speaker.","The staff drew a blue line on the floor."],["They moved the speaker closer to our seats.","They placed a sign saying ‘Wait Here’ by the gate."],["b","a"])
  ]
];

function getArticle(id, variant = false) {
  const chapter = Math.floor(id / 8);
  const index = id % 8;
  const content = articles[chapter][index];
  const terms = variant ? content.review : content.main;
  const matches = Object.fromEntries(["p","q"].map((key,i) => [key, content.answers[i]]));
  const tokens = {};
  const lines = content.lines.map(line => line.replace(/{(\d+)}/g, (_, i) => terms[Number(i)])
    .replace(/((?:^|[.!?] )\[\^?[a-z]\|)([a-z])/g, (_, prefix, letter) => prefix + letter.toUpperCase())
    .split(/(\[\^?[a-z]\|[^\]]+\])/)
    .filter(Boolean)
    .map(part => {
      if (!part.startsWith("[")) return {text:part};
      const [key,text] = part.slice(1,-1).split("|");
      const reference=key.startsWith("^");
      const code=reference?key.slice(1):key;
      const token={code,text,reference};
      tokens[code]=token;
      return token;
    }));
  return {chapter,index,matches,tokens,lines};
}
