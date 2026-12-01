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

export const caseCount = caseBook.length;

export function missionFor(id, attempt) {
  const { name, versions } = caseBook[id];
  const { target, prompt, zh, clues, focus } = versions[attempt ? 1 : 0];
  // Each pair occurs once. A repeat changes the locations again.
  const assignments = [
    [0, 2, 3, 1], [2, 3, 1, 0], [2, 3, 1, 0],
    [1, 3, 2, 0], [2, 3, 0, 1], [3, 2, 0, 1],
  ][id];
  const reports = places.map((place, index) => {
    const pair = assignments[(index + attempt) % places.length];
    const values = [pair >> 1, pair & 1];
    return {
      ...place,
      lines: clues.map((options, i) => options[values[i]]),
      misses: focus.filter((_, i) => values[i] !== target[i]),
    };
  });
  return { name: attempt ? '复查 · ' + name : name, prompt, zh, reports };
}
