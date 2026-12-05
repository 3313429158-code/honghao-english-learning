"use strict";

const rooms = [
  { name:'晨光厨房', art:'kitchen', doors:[
    {name:'薄荷吊柜',x:25,y:33},{name:'黄色抽屉',x:25,y:60},{name:'粉色边柜',x:73,y:64},{name:'藤编餐篮',x:42,y:79},
  ] },
  { name:'纸艺书房', art:'study', doors:[
    {name:'木书柜',x:24,y:46},{name:'书桌抽屉',x:60,y:59},{name:'收信盒',x:85,y:47},{name:'黄色档案箱',x:23,y:74},
  ] },
  { name:'云朵卧室', art:'bedroom', doors:[
    {name:'薄荷衣柜',x:22,y:44},{name:'床头柜',x:88,y:57},{name:'床尾木箱',x:50,y:74},{name:'玩具篮',x:18,y:77},
  ] },
  { name:'花园阳台', art:'balcony', doors:[
    {name:'园艺柜',x:43,y:32},{name:'工作台抽屉',x:73,y:44},{name:'陶色收纳箱',x:70,y:67},{name:'蓝色鞋凳',x:22,y:56},
  ] },
];

const objects = [
  ['mug','马克杯','It has a handle. You drink tea from it.','A warm drink goes in it. You hold it by its handle.'],
  ['spoon','勺子','Use it to stir soup.','You can lift a little soup with it.'],
  ['bowl','碗','It is round and deep. Put your cereal in it.','It can hold soup without letting it run off the edge.'],
  ['apron','围裙','Wear it over your clothes when you cook.','It keeps splashes off your clothes in the kitchen.'],
  ['kettle','烧水壶','Use it to boil water. It has a spout.','It makes hot water for your tea.'],
  ['plate','盘子','It is flat and round. Put a sandwich on it.','Put your dinner on it before you eat.'],
  ['ruler','尺子','Use it to measure a line.','You can use its straight edge to draw a line.'],
  ['pencil case','笔袋','Put your pens and pencils inside it.','Zip it up to keep your pens together.'],
  ['notebook','笔记本','It has blank pages for your ideas.','Open it and write down what you want to remember.'],
  ['scissors','剪刀','Use them to cut paper.','You hold the handles and use the blades to cut.'],
  ['tape','胶带','Use it to stick a picture onto paper.','It comes in a roll and is sticky on one side.'],
  ['envelope','信封','Put a letter in it before you send it.','It protects your letter on its way to a friend.'],
  ['pillow','枕头','Rest your head on it in bed.','It is soft and goes under your head when you sleep.'],
  ['socks','袜子','Wear them on your feet before you put your shoes on.','There are two of them, one for each foot.'],
  ['cap','鸭舌帽','Wear it on your head to keep the sun out of your eyes.','It has a curved part at the front that gives your face shade.'],
  ['blanket','毯子','Pull it over your body to keep warm at night.','It can cover you when the room gets cold.'],
  ['teddy bear','泰迪熊','It is a soft toy shaped like a bear.','Hug this fuzzy toy. It looks like a little bear.'],
  ['alarm clock','闹钟','Set it to ring when it is time to wake up.','It tells the time and can wake you up with a bell.'],
  ['umbrella','雨伞','Open it over your head to stay dry in the rain.','Its handle lets you hold a little roof above your head.'],
  ['watering can','浇水壶','Fill it with water and carry it to the plants.','Water comes out of its long spout onto your plants.'],
  ['gloves','手套','Wear them to protect your hands in the garden.','Put one on each hand before you pull out the weeds.'],
  ['flowerpot','花盆','Put soil and a small plant in it.','This container holds the roots of a plant.'],
  ['brush','刷子','Use its bristles to scrub dirt off a pot.','Move its stiff bristles back and forth to clean a tray.'],
  ['key','钥匙','Put it into a lock to open a door.','Turn it in the lock before you open the door.'],
];

const pairOrders = [
  [
    { ids:[0,1], text:'Find the mug and the spoon.', other:'Find something to drink tea from and something to stir it with.',
      hint:'找一个马克杯，再找一把勺子。两个都要带上。' },
    { ids:[3,4], text:'You will boil some water. Take the kettle and wear the apron.', other:'Find something to boil water in and something that protects your clothes while you cook.',
      hint:'找能烧水的壶，以及做饭时保护衣服的围裙。' },
  ],
  [
    { ids:[0,3], text:'I need a ruler and scissors to make a paper kite.', other:'Find something to measure a line and something to cut the paper.',
      hint:'找尺子和剪刀，先量再剪。' },
    { ids:[2,5], text:'I want to take notes and send a letter. Find what I need.', other:'Get a notebook for the ideas and an envelope for the letter.',
      hint:'在笔记本上记东西，把信装进信封。' },
  ],
  [
    { ids:[0,3], text:'Find a pillow for my head and a blanket to keep me warm.', other:'I am ready for bed. I need something soft under my head and something warm to cover me.',
      hint:'头下放枕头，身上盖毯子。' },
    { ids:[1,2], text:'Find the socks and the cap for my walk.', other:'Find something to wear on my feet and something to keep the sun out of my eyes.',
      hint:'脚上穿袜子，头上戴遮阳的鸭舌帽。' },
  ],
  [
    { ids:[1,3], text:'I am planting a flower. Find the flowerpot and the watering can.', other:'Find a container for the plant and something to give it water.',
      hint:'植物种在花盆里，用浇水壶浇水。' },
    { ids:[0,5], text:'Find the key for the door and the umbrella for the rain.', other:'I need something to unlock the door and something to keep me dry outside.',
      hint:'钥匙开门，雨伞挡雨。' },
  ],
];

const perRoom = 8;
const totalMissions = rooms.length * perRoom;

function shuffle(values, seed) {
  const result = [...values];
  let code = (seed + 81811) >>> 0;
  for (let i = result.length - 1; i > 0; i--) {
    code = (Math.imul(code,1664525) + 1013904223) >>> 0;
    const next = (code >>> 9) % (i + 1);
    [result[i],result[next]] = [result[next],result[i]];
  }
  return result;
}

function order(room,index,version=0) {
  const base = room * 6;
  const pair = pairOrders[room][index - 6];
  const targets = pair ? pair.ids.map(id=>base+id) : [base+index];
  const object = objects[targets[0]];
  const kind = pair ? '双件寻物' : version || index >= 3 ? '读线索寻物' : '看词寻物';
  const text = pair ? (version%2 ? pair.other : pair.text)
    : version ? object[version%2 ? 3 : 2] : index >= 3 ? object[2] : object[0];
  const hint = pair ? pair.hint : object[0]+' 是'+object[1]+'。';
  const ordered = shuffle(Array.from({length:6},(_,i)=>base+i),room*841+index*139);
  const drawers = [ordered.slice(0,2),ordered.slice(2,3),ordered.slice(3,5),ordered.slice(5)];
  if (pair) {
    const shared = drawers.findIndex(drawer=>targets.every(id=>drawer.includes(id)));
    if (shared >= 0) {
      const other = (shared+1)%4, at = drawers[shared].indexOf(targets[1]);
      [drawers[shared][at],drawers[other][0]] = [drawers[other][0],drawers[shared][at]];
    }
  }
  const slots = drawers.map((_,i)=>drawers[(i+version)%4]);
  return { kind,text,hint,targets,slots };
}
