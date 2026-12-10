'use strict';

// Original exam-style items grouped by U1–U5. Picture positions follow the 4 × 5 atlas.
const examPictureRows = [
  [
    ["postcard","有小邮票的风景卡片","I wrote a message on the ___ and put on a stamp.","postcard","Lily wants to send her friend a postcard.","写上留言、贴上邮票的是明信片，英文是 postcard。",[0.0,3.11863],[]],
    ["suitcase","橙色手提行李箱","","","Please put your clothes in the suitcase before we move.","clothes 和 suitcase 是线索。选装衣服的手提行李箱。",[3.31862,3.53833],[]],
    ["ice-skates","一双带金属刀刃的冰鞋","I put on these shoes when I go ___ (一项运动).","ice skating","Please put on your ice skates before going onto the ice.","冰鞋的金属刀刃能在冰面上滑行。go ice skating 表示去滑冰。",[7.05696,3.93008],[]],
    ["snowballs","一堆圆圆的雪球","The children are playing in the snow. They throw ___.","snowballs","The children made three snowballs in the park.","图里有三个雪球。snowball 用复数 snowballs。",[11.18704,2.93146],[]]
  ],
  [
    ["artist","正在画架旁作画的人","She paints pictures for a living. She is an ___.","artist","The artist is painting a picture at an easel.","图中是正在画画的艺术家。artist 开头是元音音素，用 an artist。",[14.3185,3.28596],[]],
    ["paintbrush","一支有木柄和刷毛的画笔","I dip my ___ into the paint to colour the sky.","paintbrush","Could you pass me the paintbrush with the wooden handle?","把画笔蘸进颜料里。画笔用 paintbrush。",[17.80446,3.40246],[]],
    ["oil-painting","金色画框里的彩色风景画","The artist mixed her colours with oil. This is an ___.","oil painting","Look for the colourful landscape painting in a gold frame.","oil 表示油。题目说画家用油调色，图中是 oil painting。",[21.40692,4.06258],[]],
    ["ink-painting","挂轴上水墨画成的竹子","The artist painted this bamboo with black ink. It is an ___.","ink painting","I like the ink painting with black bamboo on the paper.","black ink 是黑墨水。图中用水墨画竹子，是 an ink painting。",[25.6695,3.41908],[]]
  ],
  [
    ["helmet","绿色有下巴扣带的头部护具","Put on a ___ to protect your head.","helmet","Put on your green helmet to protect your head.","戴在头上防止受伤的是 helmet。",[29.28858,3.06833],[]],
    ["pads","一对带扣带的护膝","The skater wears two knee ___ to protect his knees.","pads","These pads protect your knees if you fall.","图里是两块护膝。two 后面用 pad 的复数 pads。",[32.55692,2.87138],[]],
    ["ambulance","带红十字和警灯的白色救护车","An ___ is on its way to take him to hospital.","ambulance","Call an ambulance to take the injured boy to hospital.","把受伤的人送去医院的车是 ambulance。",[35.62829,3.89988],[]],
    ["x-ray","显示手臂和手部骨头的医疗影像","The doctor used an ___ to look at the bones in her arm.","X-ray","The doctor looked at the bones in her arm on an X-ray.","能看到手臂骨头的医疗影像是 X-ray。",[39.72817,3.48496],["xray","x ray"]]
  ],
  [
    ["tortoise","一只背着拱形壳的陆龟","The ___ has a shell and moves slowly.","tortoise","The tortoise walks slowly and carries a hard shell.","图里是有硬壳、行动慢的陆龟，英文是 tortoise。",[43.41313,3.907],[]],
    ["heavy","一箱摞得很满的厚书","The box is full of thick books. It is very ___.","heavy","The box is too heavy to lift because it is full of books.","一箱厚书很重。表示“重的”用 heavy。",[47.52013,3.22771],[]],
    ["light","一片单独的浅蓝色羽毛","This feather is very ___.","light","The feather is light and floats through the air.","羽毛很轻。表示“轻的”用 light。",[50.94783,2.55783],[]],
    ["win","蓝色挂带上的金色奖牌","Yesterday, Amy ___ the race and got a gold medal.","won","Amy won the race and got a gold medal.","金牌提示她赢得了比赛。yesterday 提示过去，win 的过去式是 won。",[53.70567,3.023],[]]
  ],
  [
    ["wheel","一个带轮轴和辐条的轮子","This round ___ turns and helps the bike move.","wheel","This round wheel helps the bicycle move.","装在车上会转动的是车轮，英文是 wheel。",[56.92867,2.84525],[]],
    ["seesaw","中间有支点的黄色跷跷板","One end goes up when the other goes down. It is a ___.","seesaw","When I sit on one end of the seesaw, my friend goes up.","图中是跷跷板，两端一上一下，英文是 seesaw。",[59.97392,3.94846],[]],
    ["slide","带梯子和斜面滑道的红蓝滑梯","I climb the ladder and then go down the ___.","slide","Climb the ladder, then go down the slide.","先爬梯子再滑下的是滑梯，英文是 slide。",[64.12238,3.18221],[]],
    ["ramp","连接两层高度、旁边有阶梯的斜坡","A wheelchair can move up this ___ without using the steps.","ramp","A wheelchair can go up the ramp next to the steps.","图中台阶旁的斜坡可供轮椅通过。斜坡用 ramp。",[67.50458,3.3045],[]]
  ]
];

const examPictures = new Map();
for (const [unit, entries] of examPictureRows.entries()) {
  for (const [column, [name, description]] of entries.entries()) {
    examPictures.set('u' + (unit + 1) + '-' + name, { description, column, row: unit });
  }
}

const examPictureBank = examPictureRows.map((entries, unit) => {
  const prefix = 'u' + (unit + 1) + '-exam-';
  const pictureId = (index) => 'u' + (unit + 1) + '-' + entries[index][0];
  const picture = [];
  const listening = [];
  for (const [index, [name, , prompt, expected, sentence, explanation, clip, alternatives]] of entries.entries()) {
    const key = pictureId(index);
    if (prompt) {
      picture.push([prefix + name + '-picture', 'word', 'picture', prompt, expected, explanation, { picture: key, alternatives }]);
    }
    const options = [key, pictureId((index + 1) % entries.length), pictureId((index + 2) % entries.length)];
    listening.push([prefix + name + '-picture-listen', 'word', 'picture-listen',
      '听完整句子，选出与句意相符的图片。', options, explanation, { sentence, clip }]);
  }
  return { picture, listening };
});

const examInitials = new Map(englishDailyVocabulary.flat().map((base) => {
  const [id, category, , sentence, [word], explanation] = base;
  const [headword, , , alternatives] = headwordById.get(id);
  const cues = word.split(' ').map((part) => part[0] + '___').join(' ');
  const prompt = sentence.replace('___', cues);
  return [id, [id + '-initial', category, 'initial', prompt, word, explanation, {
    alternatives: word.toLowerCase() === headword.toLowerCase() ? alternatives : undefined
  }]];
}));
