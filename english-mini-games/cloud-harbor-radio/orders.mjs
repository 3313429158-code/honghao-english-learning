export const zones = ['港务前台', '飞舟船坞', '货运栈桥', '联合值班'];
export const words = ['a', 'an', 'the', 'some'];

const single = (noun, log, goal, message, vowel = false, known = '') =>
  ({ noun, log, goal, message, kind: 'one', answer: vowel ? 'an' : 'a', vowel, known });
const specific = (noun, log, goal, message, known, kind = 'one', vowel = false) =>
  ({ noun, log, goal, message, kind, answer: 'the', vowel, known });
const supply = (noun, log, goal, message, kind = 'mass', known = '') =>
  ({ noun, log, goal, message, kind, answer: 'some', known });

const briefings = [
  [
    single('helmet', 'There are several spare helmets at the gate. Any of them will fit.', '给刚到的学徒送一顶头盔，哪顶都行。', 'Please send ___ to the new apprentice.'),
    single('lamp', 'The storeroom has six small lamps. All of them work.', '任选一盏灯，放到问讯台。', 'Please put ___ at the information desk.'),
  ],
  [
    single('umbrella', 'Three umbrellas hang by the door. No one has picked one yet.', '雨下起来了，随便拿一把伞给巡视员。', 'Bring ___ to the guard, please.', true),
    single('apron', 'Several clean aprons are on the shelf. They are all the same size.', '从架上拿一条围裙，给来帮忙的同学。', 'Take ___ to the new helper, please.', true),
  ],
  [
    single('rope', 'The ties on the cargo crate are loose. The dock has several spare ropes.', '借一根备用绳，拿哪根都可以。', 'Could you send ___ to the cargo crew?'),
    single('brush', 'The painter has lost her brush. There are four spare brushes.', '找一支备用刷子给油漆工。', 'Could you take ___ to the painter?'),
  ],
  [
    single('ice pack', 'There are fresh ice packs in both coolers.', '哪一盒都可以取，给医务室送一个冰袋。', 'Please take ___ to the first-aid room.', true),
    single('egg', 'There are fresh eggs in both trays. The cook needs just one.', '随便拿一颗蛋给厨师。', 'Bring ___ to the cook, please.', true),
  ],
  [
    single('map', 'The new pilot has no map. Any of the spare maps will do.', '给新飞行员一张地图，哪张都行。', 'Find ___ for the pilot.'),
    single('key', 'Each key on the small ring can open the spare locker.', '任选一把钥匙给修理员。', 'Please find ___ for the mechanic.'),
  ],
  [
    single('orange', 'The crew can choose a piece of fruit. Several oranges are left.', '从剩下的水果里拿一个橙子。', 'Pick ___ for the crew.', true),
    single('envelope', 'The desk has four unused envelopes. The letter will fit in any of them.', '随手取一个新信封，把信装好。', 'Put the letter in ___.', true),
  ],
  [
    specific('map', 'The pilot and the dispatcher marked the same map with a red cross this morning.', '要送两人早上标过红叉的那张地图。', 'Please bring ___ to the pilot.', '早上标了红叉的那张地图'),
    specific('basket', 'We spoke about a basket with a broken handle. It is beside the lift.', '送到工位的是刚提过的那只把手坏了的篮子。', 'Please take ___ to the workbench.', '电梯旁、把手坏了的那只篮子'),
  ],
  [
    specific('umbrella', 'I borrowed a blue umbrella from you yesterday. It is the one we talked about.', '还回去的是昨天借来的那把蓝伞。', 'I will return ___ after lunch.', '昨天借的那把蓝伞', 'one', true),
    specific('apron', 'Lina lent us her striped apron last night. We promised to return it.', '归还的是琳娜昨晚借给我们的那条围裙。', 'Please return ___ to Lina.', '琳娜的那条条纹围裙', 'one', true),
  ],
  [
    specific('keys', 'Both crews know that the repair keys are on the top hook. The other keys are to the kitchen.', '取上面挂钩上的那串维修钥匙，整串都要。', 'Bring ___ to the workshop.', '上面挂钩上的那串维修钥匙', 'plural'),
    specific('ropes', 'We set aside two green ropes for Boat Seven. The crew is waiting for them.', '把预留给七号船的两根绿绳一起送过去。', 'Send ___ to Boat Seven.', '给七号船预留的两根绿绳', 'plural'),
  ],
  [
    specific('water', 'We saved some water in a marked jug. You and I just checked it together.', '倒进鸟食槽的是标记过的那壶水。', 'Pour ___ into the bird bath.', '两人刚检查过的那壶水', 'mass'),
    specific('paint', 'The painter mixed a special blue. We both saw her leave it in the small bucket.', '要用的是画师调好、放在小桶里的那桶蓝漆。', 'Use ___ on the wing.', '小桶里调好的那桶蓝漆', 'mass'),
  ],
  [
    specific('bell', 'There is only one bell on our deck. Everyone knows the emergency signal.', '敲响甲板上大家都知道的那口钟。', 'Ring ___ before we leave.', '甲板上唯一的那口钟'),
    specific('clock', 'There is just one clock on the tower. Everyone checks it before a flight.', '出发前去看塔上的那一只钟。', 'Check ___ before we leave.', '塔上唯一的那只钟'),
  ],
  [
    specific('compass', 'I repaired a brass compass yesterday. You labelled it for the captain.', '交给船长的是昨天修过、贴了标签的那个罗盘。', 'Give ___ to the captain.', '贴了标签的那个黄铜罗盘'),
    specific('engine', 'We tested a spare engine at dawn. The engineer put a tag on it for Boat Two.', '把清晨试过并贴标签的那台备用引擎交给二号船。', 'Send ___ to Boat Two.', '清晨测试过的那台备用引擎', 'one', true),
  ],
  [
    supply('water', 'The crew needs a little water before the next trip. Any clean water will do.', '取些干净的水，不要求指定哪一壶。', 'Bring ___ to the crew.'),
    supply('juice', 'There are three jugs of juice. The guests need a little to drink.', '给客人倒些果汁，哪壶都行。', 'Pour ___ for the guests.'),
  ],
  [
    supply('apples', 'The kitchen needs a few apples. Choose any from the fruit shelf.', '给厨房拿几只苹果，不限定拿哪几个。', 'Please bring ___ to the kitchen.', 'plural'),
    supply('carrots', 'The cook needs a few carrots. There are plenty on the shelf.', '从架上随手拿几根胡萝卜。', 'Please get ___ for the cook.', 'plural'),
  ],
  [
    supply('rice', 'The kitchen needs a little rice. Any bag on the bottom shelf will do.', '取一些米，不要求哪一袋。', 'Take ___ to the kitchen.'),
    supply('flour', 'The baker has run out of flour. All of the bags contain the same kind.', '给面包师取些面粉，不必指定哪袋。', 'Could you bring ___ to the baker?'),
  ],
  [
    supply('tools', 'We need a few tools tonight. It does not matter which spare ones arrive.', '搬几件备用工具过来，取哪几件都行。', 'Bring ___ before dark.', 'plural'),
    supply('blankets', 'The night crew needs a few blankets. Choose any clean ones.', '给夜班人员拿几条干净毯子。', 'Pack ___ for the night crew.', 'plural'),
  ],
  [
    supply('oil', 'The engine needs a little fresh oil from any of the new cans.', '从新油罐里任选一罐，取一些油来。', 'Bring ___ to the engine room.'),
    supply('ink', 'The mapmaker needs a little black ink. Any bottle will do.', '给绘图师取些黑墨水，用哪瓶都可以。', 'Send ___ to the mapmaker.'),
  ],
  [
    supply('paper', 'The dispatcher wants a few blank sheets for notes. Any blank paper will do.', '取些空白纸来写记录，不限纸的数量。', 'Find ___ for the dispatcher.'),
    supply('wood', 'The repair team needs a small amount of wood for the bench. No board is set aside.', '给维修队弄些木料，哪块都可以。', 'Bring ___ to the bench.'),
  ],
  [
    single('uniform', 'Three spare uniforms will fit the new pilot. No one has chosen one yet.', '随手拿一套制服给新飞行员。', 'Find ___ for the new pilot.'),
    single('useful tool', 'Several tools can tighten this bolt. The mechanic needs just one.', '给修理员选一件能用的工具。', 'Bring ___ to the mechanic.'),
  ],
  [
    single('hour', 'The pilot’s lesson can start sixty minutes from now.', '告诉接收员，一小时后开始飞行课。', 'We can start in ___.', true),
    single('honest guide', 'Several guides are available. Any guide we pick must tell the truth.', '找一位诚实的向导，符合这个条件即可。', 'We need ___ for the trip.', true),
  ],
  [
    specific('uniform', 'The pilot left her uniform on the chair. Both you and I saw her put it there.', '取的是飞行员放在椅子上的那套制服。', 'Bring ___ from the chair.', '飞行员放在椅子上的那套制服'),
    specific('helmet', 'The helmet with the crane mark belongs to the captain. We set it aside together.', '送出留给船长的那顶鹤纹头盔。', 'Bring ___ to the captain.', '那顶鹤纹头盔'),
  ],
  [
    supply('chickens', 'The farmer has many chickens. Our next ship can take a few of them.', '运几只鸡过去，任选几只即可。', 'Put ___ on the next ship.', 'plural'),
    supply('chicken', 'The cook has a bowl of cooked chicken. Our sandwich needs a little of it.', '三明治里放一些煮好的鸡肉。', 'Put ___ in the sandwich.'),
  ],
  [
    single('one-way ticket', 'Pia is not flying back today. Any ticket on the next flight is fine as long as it covers only the trip out.', '给皮娅订一张单程票。', 'Please book ___ for Pia.'),
    single('empty bottle', 'Two clean bottles are empty. We can use either of them.', '任选一个空瓶给船员。', 'Pick ___ for the crew.', true),
  ],
  [
    specific('tea', 'We brewed a pot of tea for Captain Yi. It is the pot with the jade lid.', '把玉盖壶里专门泡给易船长的那壶茶送过去。', 'Take ___ to Captain Yi.', '玉盖壶里的那壶茶', 'mass'),
    supply('tea', 'The visitors would like a little tea. Any fresh pot is fine.', '给客人倒些茶，哪壶都行。', 'Pour ___ for the visitors.'),
  ],
];

const dutyOrder = [
  0, 6, 12, 1, 7, 13,
  2, 8, 14, 3, 9, 15,
  4, 10, 16, 5, 11, 17,
  18, 19, 20, 21, 22, 23,
];

export const orders = dutyOrder.map(id => briefings[id].map(order => {
  const [before, after] = order.message.split('___');
  return { ...order, before, after };
}));

export function articleHint(order) {
  if (order.answer === 'the') return '收听的人已经能确定你指哪一件或哪一批。留意之前提过的信息、标记或共有的场景。';
  if (order.answer === 'some') return '这里要的是不限定数量的复数物品，或一部分不可数的东西。';
  return '先判断是不是任选一件，再听名词短语开头的第一个音。以元音音素开头和以辅音音素开头，用词不同。';
}

export function receive(order, word) {
  if (word === 'a' || word === 'an') {
    if (order.kind !== 'one') {
      const kind = order.kind === 'plural' ? '这是复数。' : '这里的名词不可数。';
      return { channel:'grammar', title:'发报中断', text:`${kind} A / an 用在单数可数名词前。` };
    }
    if ((word === 'an') !== order.vowel) {
      const sound = order.vowel ? '元音音素' : '辅音音素';
      return { channel:'grammar', title:'发报中断', text:`听 ${order.noun} 的开头，是${sound}。a / an 看的是声音。` };
    }
    return {
      channel:'one', title:'任选一件',
      text:order.answer === word
        ? (order.noun === 'hour' ? '接收员收到的是一个小时，等六十分钟后开始。' : '接收员会任选一件符合描述的物品。')
        : '接收员可以任选一件。任务里有没有说过一件具体的货物？',
    };
  }
  if (word === 'the') {
    return {
      channel:'known', title:order.known ? '指定货物' : '需要确认',
      text:order.known ? `接收员找到了${order.known}。` : '接收员问：“你指的是哪一件或哪一批？我还没有收到线索。”',
    };
  }
  if (order.kind === 'one') {
    return { channel:'grammar', title:'发报中断', text:'这张单只要任选一件。some 表示一些，可以修饰复数物品或不可数的东西。' };
  }
  return {
    channel:'supply', title:'不限数量',
    text:order.answer === word
      ? '接收员会取一些符合描述的补给，可以从现有物资里任选。'
      : '接收员会随手取一些。值班记录指定了哪一批或哪一壶吗？',
  };
}
