export const places = [
  { id: 'flowers', name: '花店', en: 'Flower Shop' },
  { id: 'clock', name: '钟表店', en: 'Clock Shop' },
  { id: 'bakery', name: '面包店', en: 'Bakery' },
  { id: 'tea', name: '茶馆', en: 'Tea Room' },
];

const caseBook = [
  {
    name: '落下的围巾',
    versions: [
      { target: [0, 1], prompt: 'Mia lost a blue scarf. She was there after lunch.', zh: '米娅丢了一条蓝围巾。她午饭后去过那个地方。',
        clues: [['I found a blue scarf.', 'I found a red scarf.'], ['Mia came in before lunch.', 'Mia came in after lunch.']], focus: ['围巾的颜色', '午饭前还是午饭后'] },
      { target: [1, 0], prompt: 'Leo lost a green hat. He was there before breakfast.', zh: '里奥丢了一顶绿色帽子。他早饭前去过那个地方。',
        clues: [['I found a brown hat.', 'I found a green hat.'], ['Leo came in before breakfast.', 'Leo came in after breakfast.']], focus: ['帽子的颜色', '早饭前还是早饭后'] },
    ],
  },
  {
    name: '弄丢的雨伞',
    versions: [
      { target: [1, 0], prompt: 'Ben left his big umbrella under a chair.', zh: '本把他的大雨伞落在一把椅子下面了。',
        clues: [['I saw a small umbrella.', 'I saw a big umbrella.'], ['It was under a chair.', 'It was on a chair.']], focus: ['雨伞的大小', '在椅子上还是椅子下'] },
      { target: [0, 1], prompt: 'Nina left her small bag under the table.', zh: '妮娜把她的小包落在桌子下面了。',
        clues: [['I saw a small bag.', 'I saw a big bag.'], ['It was on the table.', 'It was under the table.']], focus: ['包的大小', '在桌子上还是桌子下'] },
    ],
  },
  {
    name: '谁的礼物盒',
    versions: [
      { target: [0, 1], prompt: 'Eva left a box by a window. There are two bells in it.', zh: '伊娃把一个盒子落在窗边。里面有两个铃铛。',
        clues: [['There is a box by the window.', 'There is a box by the door.'], ['It has one bell inside.', 'It has two bells inside.']], focus: ['盒子在窗边还是门边', '铃铛有几个'] },
      { target: [1, 0], prompt: 'Tom left a bag by a door. There are three shells in it.', zh: '汤姆把一个袋子落在门边。里面有三个贝壳。',
        clues: [['There is a bag by the window.', 'There is a bag by the door.'], ['It has three shells inside.', 'It has two shells inside.']], focus: ['袋子在窗边还是门边', '贝壳有几个'] },
    ],
  },
  {
    name: '借来的绘本',
    versions: [
      { target: [1, 1], prompt: 'A boy in a striped shirt left a blue book here. Can you find it?', zh: '一个穿条纹上衣的男孩把一本蓝色的书落在这里了。你能找到它吗？',
        clues: [['A boy in a plain shirt came in.', 'A boy in a striped shirt came in.'], ['He left a green book.', 'He left a blue book.']], focus: ['男孩上衣的花纹', '书的颜色'] },
      { target: [0, 0], prompt: 'A girl in a striped dress left a purple notebook here. Can you find it?', zh: '一个穿条纹裙子的女孩把一个紫色笔记本落在这里了。你能找到它吗？',
        clues: [['A girl in a striped dress came in.', 'A girl in a plain dress came in.'], ['She left a purple notebook.', 'She left a yellow notebook.']], focus: ['女孩裙子的花纹', '笔记本的颜色'] },
    ],
  },
  {
    name: '露西的钥匙',
    versions: [
      { target: [0, 0], prompt: 'Lucy lost a silver key. Her key has a star on it, not a heart.', zh: '露西丢了一把银色钥匙。她的钥匙上印着星星，不是爱心。',
        clues: [['I found a silver key.', 'I found a gold key.'], ['There is a star on it.', 'There is a heart on it.']], focus: ['钥匙的颜色', '钥匙上的图案'] },
      { target: [1, 1], prompt: 'Owen lost a gold key. His key has a moon on it, not a star.', zh: '欧文丢了一把金色钥匙。他的钥匙上印着月亮，不是星星。',
        clues: [['I found a silver key.', 'I found a gold key.'], ['There is a star on it.', 'There is a moon on it.']], focus: ['钥匙的颜色', '钥匙上的图案'] },
    ],
  },
  {
    name: '没有淋雨的纸船',
    versions: [
      { target: [1, 0], prompt: 'The paper boat is still dry. It is in a box, not a basket.', zh: '纸船还是干的。它在盒子里，不在篮子里。',
        clues: [['The paper boat is wet.', 'The paper boat is dry.'], ['It is in a box.', 'It is in a basket.']], focus: ['纸船是干的还是湿的', '装纸船的容器'] },
      { target: [0, 1], prompt: 'The postcard is still dry. It is in a drawer, not a bag.', zh: '明信片还是干的。它在抽屉里，不在袋子里。',
        clues: [['The postcard is dry.', 'The postcard is wet.'], ['It is in a bag.', 'It is in a drawer.']], focus: ['明信片是干的还是湿的', '装明信片的容器'] },
    ],
  },
];

const eveningCases = [
 ['错拿的提篮',[
  ['Lia left a round basket. It was beside the steps.', '莉娅把圆篮子落在台阶旁了。', ['I saw a round basket.', 'I saw a square basket.'], ['It was beside the steps.', 'It was behind the shop.'], [0,0], ['篮子的形状','篮子在哪里']],
  ['Sam left a square basket. It was behind the shop.', '萨姆把方篮子落在店后面了。', ['I saw a round basket.', 'I saw a square basket.'], ['It was beside the steps.', 'It was behind the shop.'],[1,1],['篮子的形状','篮子在哪里']],
 ]],
 ['取错的画册',[
  ['Nora brought a book with a rabbit on it. She left just before five.', '诺拉带着一本封面有兔子的书。她快到五点时离开的。',['The book has a rabbit on it.','The book has a fox on it.'],['Nora left before five.','Nora left after five.'],[0,0],['封面的动物','离开的时间']],
  ['Max brought a book with a fox on it. He left after five.','马克斯带着一本封面有狐狸的书。他五点后离开的。',['The book has a fox on it.','The book has a rabbit on it.'],['Max left before five.','Max left after five.'],[0,1],['封面的动物','离开的时间']],
 ]],
 ['雨后的信封',[
  ['Find the yellow envelope. It is under a plate, not under a cup.','找黄色信封。它在盘子下面，而不是杯子下面。',['There is a blue envelope.','There is a yellow envelope.'],['It is under a plate.','It is under a cup.'],[1,0],['信封的颜色','信封上方的物品']],
  ['Find the blue envelope. It is under a cup, not under a plate.','找蓝色信封。它在杯子下面，而不是盘子下面。',['There is a yellow envelope.','There is a blue envelope.'],['It is under a plate.','It is under a cup.'],[1,1],['信封的颜色','信封上方的物品']],
 ]],
 ['丢失的种子袋',[
  ['Amir put three seeds into a bag with a green label.', '阿米尔把三颗种子装进了有绿色标签的袋子里。',['The bag has a green label.','The bag has a red label.'],['I counted two seeds.','I counted three seeds.'],[0,1],['袋子的标签颜色','种子的数量']],
  ['Joy put two seeds into a bag with a red label.', '乔伊把两颗种子装进了有红色标签的袋子里。',['The bag has a green label.','The bag has a red label.'],['I counted two seeds.','I counted three seeds.'],[1,0],['袋子的标签颜色','种子的数量']],
 ]],
 ['露台的两盒点心',[
  ['Ivy left a small box of biscuits. It was placed above the blue bowl.', '艾薇落下了一小盒饼干，放在蓝碗的上方。',['I found a large box of biscuits.','I found a small box of biscuits.'],['The box was above the blue bowl.','The box was below the blue bowl.'],[1,0],['盒子的大小','在碗的上方还是下方']],
  ['Ann left a large box of biscuits. It was placed below the blue bowl.', '安落下了一大盒饼干，放在蓝碗的下方。',['I found a large box of biscuits.','I found a small box of biscuits.'],['The box was above the blue bowl.','The box was below the blue bowl.'],[0,1],['盒子的大小','在碗的上方还是下方']],
 ]],
 ['晚市的丝带',[
  ['Kai lost a long red ribbon. He visited the shop before dinner.', '凯丢了一根长红丝带。他晚饭前去过那家店。',['I found a long red ribbon.','I found a short red ribbon.'],['Kai came in before dinner.','Kai came in after dinner.'],[0,0],['丝带的长短','晚饭前还是晚饭后']],
  ['Tia lost a short green ribbon. She visited the shop after dinner.', '蒂娅丢了一根短绿丝带。她晚饭后去过那家店。',['I found a long green ribbon.','I found a short green ribbon.'],['Tia came in before dinner.','Tia came in after dinner.'],[1,1],['丝带的长短','晚饭前还是晚饭后']],
 ]],
];
for(const [name,list] of eveningCases)caseBook.push({name,versions:list.map(([prompt,zh,a,b,target,focus])=>({prompt,zh,clues:[a,b],target,focus}))});
export const caseCount = caseBook.length;

export function missionFor(id, attempt) {
  const { name, versions } = caseBook[id];
  const { target, prompt, zh, clues, focus } = versions[attempt ? 1 : 0];
  // Each pair occurs once. A repeat changes the locations again.
  const assignments = [
    [0, 2, 3, 1], [2, 3, 1, 0], [2, 3, 1, 0],
    [1, 3, 2, 0], [2, 3, 0, 1], [3, 2, 0, 1],
  ][id] ?? [0, 2, 1, 3].map((x)=> (x + id) % places.length);
  const reports = places.map((place, index) => {
    const pair = assignments[(index + attempt) % places.length];
    const values = [pair >> 1, pair & 1];
    const lines=clues.map((options,i)=>({text:options[values[i]],relevant:true}));
    if(id>=6){
      const extras=['The street lamps are on.','My shop closes at seven.','The sky was cloudy.','I cleaned my window today.'];
      lines.splice((id+index+attempt)%3,0,{text:extras[(index+attempt)%extras.length],relevant:false});
    }
    return {...place,lines,misses:focus.filter((_,i)=>values[i]!==target[i])};
  });
  return { name: attempt ? '复查 · ' + name : name, prompt, zh, reports, evening:id>=6 };
}
