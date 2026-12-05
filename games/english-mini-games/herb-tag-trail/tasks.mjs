export const zones = ['是谁在做', '哪件东西', '是谁的', '长手记'];
const names = [
  { name: 'Mei', cn: '小梅' }, { name: 'Lin', cn: '小琳' },
  { name: 'Bo', cn: '小博' }, { name: 'Kai', cn: '小凯' },
  { name: 'Lan', cn: '小兰' }, { name: 'Ning', cn: '小宁' },
  { name: 'Shan', cn: '小山' }, { name: 'Tao', cn: '小陶' },
];
const put = (before, word, after, choices, answer, zh, clue) => ({before, word, after, choices, answer, zh, clue});
const pair = (a,b) => `${a} and ${b}`;

const plans = [
  (a,b,c,d,A,B,C,D,v) => put(
    v ? `${c} stopped to drink some water. ${a} went on to the bridge. ` : `${a} found a shortcut. ${c} sat down to rest. `,
    'She', v ? ' was the first to cross the bridge.' : ' showed everyone the shorter path.',
    [a,c,d], a, v ? `${C}停下来喝水，${A}继续走到桥边。她第一个过桥。` : `${A}找到一条近路，${C}坐下来休息。她把近路指给大家看。`,
    '看看前一句是谁在做和后一句有关的事。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${a} carried the food. ${b} took photos. `, 'He', v ? ' put the camera back in his bag.' : ' took a photo of a bird.',
    [a,b,c], b, `${A}负责带食物，${B}负责拍照。他${v?'把相机放回了包':'拍了一只小鸟'}。`, '看拍照这个动作和谁有关。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? `${b} took the map and went down the old trail. ${d} stayed at the shelter. ` : `${d} walked too fast. ${b} asked him to slow down. `,
    'He', v ? ' drew the path on a map so that the others could find it.' : ' slowed down so the group could catch up.',
    [b,d,a], v ? b : d, v ? `${B}带着地图沿旧路下山，${D}留在木棚。他把路线画在地图上，好让其他人也能找到。` : `${D}走得太快，${B}请他慢一点。他放慢脚步，等大家赶上来。`,
    v ? '谁带着地图沿旧路下山？' : '谁先走得太快，后面才需要放慢速度？'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${a} and ${b} began to climb. ${c} stayed at the shelter. `, 'They', v ? ' reached the top just before sunset.' : ' stopped twice on the way up.',
    [pair(a,b),c,b], pair(a,b), `${A}和${B}开始爬山，${C}留在木棚里。他们${v?'在日落前到了山顶':'上山途中停了两次'}。`,
    'They 在这里指两个人。谁一起上山？'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${a} brought a map, but ${b} brought only a notebook. ${c} had no bag. `, 'She',
    v ? ' folded the map again.' : ' opened the map on a flat rock.',
    [c,a,b], a, `${A}带了地图，${B}只带了笔记本，${C}没有背包。她${v?'又把地图折了起来':'在一块平石上摊开地图'}。`,
    '先找带了地图的人。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${b} and ${d} collected dry wood. ${a} fetched some water. `, 'They',
    v ? ' put the wood under the bench.' : ' used the wood to make a small fire.',
    [a,pair(b,d),d], pair(b,d), `${B}和${D}捡了干柴，${A}去取水。他们${v?'把柴放到长凳下':'用干柴生了一小堆火'}。`,
    '谁一起捡柴？还要留意 They 是复数。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? 'I set a jar beside a cloth bag. ' : 'We left a basket on the steps beside a wooden box. ',
    'It', v ? ' was made of glass.' : ' was made of woven bamboo.',
    v ? ['the jar','the cloth bag','the shelf'] : ['the steps','the wooden box','the basket'], v ? 'the jar' : 'the basket',
    v ? '我把罐子放在布袋旁。它是玻璃做的。' : '我们把篮子放在台阶上，旁边有个木盒。它是竹编的。',
    '后一句给出了材料。看看哪样东西符合。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? 'Two birds landed beside the lantern. ' : 'Three frogs hid under an old log. ', 'They',
    v ? ' flew away when the wind picked up.' : ' jumped into the pond a moment later.',
    v ? ['the lantern','the birds','the wind'] : ['the pond','the old log','the frogs'], v ? 'the birds' : 'the frogs',
    v ? '两只鸟落在灯旁。起风后，它们飞走了。' : '三只青蛙藏在一根旧木头下。不一会儿，它们就跳进池塘里。',
    'They 指复数，还要看后面的动作。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? 'The scarf hung beside a coat and a hat. I put the scarf on. ' : 'A lantern stood beside a candle and a bowl. I picked up the lantern. ',
    'It', v ? ' felt soft around my neck.' : ' lit up the steps in front of me.',
    v ? ['the scarf','the coat','the hat'] : ['the lantern','the candle','the bowl'], v ? 'the scarf' : 'the lantern',
    v ? '围巾挂在外套和帽子旁。我戴上围巾。它围在脖子上软软的。' : '灯笼放在蜡烛和碗旁。我拿起灯笼。它照亮了面前的台阶。',
    '紧接着发生的事与刚刚被拿起或戴上的东西有关。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? 'There are three small pots beside the big bowl. ' : 'I picked two ripe plums and put them on a plate. ',
    'They', v ? ' are all empty.' : ' were ready to eat.',
    v ? ['the three pots','the big bowl','the table'] : ['the plate','the two plums','the tree'], v ? 'the three pots' : 'the two plums',
    v ? '大碗旁有三个小罐。它们都是空的。' : '我摘了两个熟李子放在盘子上。它们可以吃了。',
    'They 和 all 或前文的数量一起读。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? 'The clay pot fell off the bench. The cloth bag stayed on the bench. ' : 'A jar fell off a shelf. The wooden box did not fall. ',
    'It', ' broke into pieces.',
    v ? ['the bench','the clay pot','the cloth bag'] : ['the wooden box','the shelf','the jar'], v ? 'the clay pot' : 'the jar',
    v ? '陶罐从长凳上掉了下来，布袋还在长凳上。它摔碎了。' : '罐子从架上掉了下来，木盒没掉。它摔碎了。',
    '谁先掉下去，接着摔碎了？'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? 'Green vines covered the entrance. There was a pile of stones beside it. ' : 'I found two bells in a drawer beside some dried leaves. ',
    'They', v ? ' grew across the whole doorway.' : ' rang when I shook them.',
    v ? ['the green vines','the stones','the doorway'] : ['the leaves','the drawer','the bells'], v ? 'the green vines' : 'the bells',
    v ? '入口长满绿藤，旁边有一堆石头。它们长满了整个门口。' : '我在抽屉里找到两个铃铛，旁边放着一些干树叶。我一摇，它们就响了。',
    '两个复数选项只有一个能做这件事。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${a} made a basket for herself. ${b} borrowed it for one day. `, 'Her',
    v ? ' basket was back on the shelf by evening.' : ' basket was light and easy to carry.',
    [b,a,c], a, `${A}给自己编了个篮子，${B}借走一天。她的篮子${v?'傍晚放回了架子':'很轻，容易提'}。`,
    'Her basket 是“她的篮子”。借用的人和物主可能不同。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${b} has a wide hat. ${d} has a narrow one. `, 'His',
    v ? ` hat is narrow, so ${d} can slip it into a small bag.` : ` hat is wide, which gives ${b} more shade.`,
    [b,a,d], v ? d : b, `${B}的帽子很宽，${D}的很窄。${v ? `他的帽子窄，所以${D}可以把它塞进小包里` : `他的帽子宽，能为${B}多遮一些阳光`}。`,
    '看看 His 后面这顶帽子是宽的还是窄的。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${a} and ${c} share a tent. ${b} sleeps in the cabin. `, 'Their',
    v ? ' tent has a blue door.' : ' tent is close to the stream.',
    [a,b,pair(a,c)], pair(a,c), `${A}和${C}合用一个帐篷，${B}睡在小木屋。他们的帐篷${v?'有个蓝门':'靠近小溪'}。`,
    'Their 往往指多个人共有的东西。这里谁共用帐篷？'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? 'A bird sat in a pine tree. ' : 'A fox stood near a basket. ', 'Its',
    v ? ' wings were wet after the rain.' : ' tail brushed the grass.',
    v ? ['the pine tree','the rain','the bird'] : ['the basket','the fox','the grass'], v ? 'the bird' : 'the fox',
    v ? '一只鸟停在松树上。下雨后，它的翅膀是湿的。' : '一只狐狸站在篮子旁。它的尾巴扫过草地。',
    'Its 意思是“它的”。想想后面的身体部位属于谁。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${b} owns a blue mug. ${d} owns a green mug. ${a} washed both. `, 'His',
    v ? ` mug is green, so please leave it next to ${d}’s bag.` : ` mug is blue, so please leave it next to ${b}’s bag.`,
    [a,b,d], v ? d : b, `${B}有个蓝杯子，${D}有个绿杯子，${A}把两个都洗了。他的杯子是${v?'绿':'蓝'}色的，请放在${v?D:B}的包旁。`,
    '找杯子的主人，注意颜色和前面的 owns。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? `${b} and ${a} helped carry firewood. ${a} said to ${b}, “` : `${a} and ${c} washed the cups together. ${c} said to ${a}, “`,
    'Our', v ? ' job is done. Let’s rest.”' : ' cups are clean now.”',
    [a,c,v?pair(a,b):pair(a,c)], v?pair(a,b):pair(a,c),
    v ? `${B}和${A}帮忙搬了柴。${A}对${B}说：“我们的活儿做完了，歇一歇吧。”` : `${A}和${C}一起洗了杯子。${C}对${A}说：“我们的杯子现在干净了。”`,
    '引号里谁在说话？Our 在这里一起指说话的人和听话的人。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${a} asked ${c} to close the window. ${c} did it right away. `, 'She',
    v ? ' then unlocked the door with the same key she had used to lock the window.' : ' then pulled the curtain across that window.',
    [b,a,c], c, `${A}请${C}关窗，${C}马上就关了。然后她${v?'用刚锁窗的同一把钥匙打开门':'把那扇窗的窗帘也拉上了'}。`,
    '顺着 did it 和 then 的线索，找连续做这两件事的人。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? `${c} opened a drawer and found a silver spoon. She rinsed the spoon. ` : `${a} took a small knife out of the basket. She used the knife to cut a pear. `,
    'It', v ? ' shone in the sunlight after she washed it.' : ' was sharp enough to slice the pear easily.',
    v ? ['the drawer','the spoon','the sunlight'] : ['the basket','the pear','the knife'], v ? 'the spoon' : 'the knife',
    v ? `${C}打开抽屉，找到一把银勺。她把银勺冲洗干净，洗过后它在阳光下闪闪发亮。` : `${A}从篮子里拿出一把小刀，用它切梨。它够锋利，轻松切开了梨。`,
    '先找人实际用过的物品，再看最后一句描写它的什么特点。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${a} gave ${b} and ${d} a small bag. “Keep it dry,” she said. The two boys put it in the shelter. `, 'They',
    v ? ' went back for it when the rain stopped.' : ' made sure the bag stayed dry.',
    [pair(b,d),a,pair(a,b)], pair(b,d), `${A}把小袋子交给${B}和${D}，叮嘱他们别弄湿。两个男孩把袋子放进木棚，他们${v?'雨停后回去取了袋子':'确保袋子一直是干的'}。`,
    'the two boys 是回指线索。往前找哪两人接过了袋子。'),
  (a,b,c,d,A,B,C,D,v) => put(
    `${b} and ${d} each brought a raincoat. ${b}’s was yellow, and ${d}’s was dark green. ${a} put both by the door. `, 'His',
    v ? ` raincoat was dark green, which helped ${d} blend in with the trees.` : ` raincoat was bright yellow, so ${b} was easy to see.`,
    [a,b,d], v ? d : b, `${B}和${D}各带了一件雨衣，前者是黄色，后者是深绿。${A}把两件都放在门边。他的雨衣是${v?'深绿':'亮黄'}色的，${v?D:B}${v?'穿着它时和树林融在了一起':'穿着它时一眼就能看见'}。`,
    '别跟着最近的人名走。用雨衣颜色核对主人。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? `${b} repaired the wooden latch. ${d} carried his tools. ${a} wrote down what happened. ` : `${d} tied a rope across the bridge. ${b} carried the spare rope. ${a} drew a picture. `,
    'He', v ? ' tested the latch he had just repaired.' : ' untied the rope he had tied to the bridge.',
    [b,d,a], v ? b : d, v ? `${B}修好木门闩，${D}拿着他的工具，${A}写下经过。他试了试刚修好的门闩。` : `${D}在桥上系了一根绳，${B}拿着备用的绳，${A}画了一张画。他解开了自己系在桥上的绳子。`,
    'he had just repaired / he had tied 表示同一人先动手，又回来检查或解开。'),
  (a,b,c,d,A,B,C,D,v) => put(
    v ? `${a} and ${c} each packed a lunch. ${b} brought two bowls. The two girls left their food at the hut. ` : `${b} and ${d} each carried a notebook. ${a} brought a jar. The two boys left their books at the hut. `,
    'Their', v ? ' lunches were still warm when they came back.' : ' notebooks were still dry when they came back.',
    [v?pair(a,c):pair(b,d),a,v?b:d], v?pair(a,c):pair(b,d),
    v ? `${A}和${C}各带了一份午饭，${B}带了两个碗。两个女孩把食物留在小屋。她们回来时，午饭还热着。` : `${B}和${D}各带了一本笔记本，${A}带了个罐子。两个男孩把笔记本留在小屋。回来时，他们的笔记本仍是干的。`,
    '把 each 和 the two girls / the two boys 联系起来，再找物品是谁带来的。'),
];

export const tasks = plans.map((plan,id) => [false,true].map(variant => {
  const shift = variant ? 4 : 0;
  const order = id % 2 ? [1,3,0,2] : [0,2,1,3];
  const pairs = order.map(i => names[shift + i]);
  const task = plan(...pairs.map(person => person.name), ...pairs.map(person => person.cn), variant);
  const shiftTags = (id + Number(variant) * 2) % 3;
  return {...task, choices: task.choices.slice(shiftTags).concat(task.choices.slice(0,shiftTags))};
}));
