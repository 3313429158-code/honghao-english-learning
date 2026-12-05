export const cues = {
  this:  {near: true,  plural: false, meaning: '离说话人近的一件'},
  that:  {near: false, plural: false, meaning: '离说话人远的一件'},
  these: {near: true,  plural: true,  meaning: '离说话人近的多件'},
  those: {near: false, plural: true,  meaning: '离说话人远的多件'}
};

export const props = {
  book: {en: 'book', zh: '书', unit: '本'},
  cup:  {en: 'cup', zh: '杯子', unit: '个'},
  star: {en: 'star', zh: '星星', unit: '颗'},
  boat: {en: 'boat', zh: '小船', unit: '艘'}
};

export const acts = [
  {name: '独件登场', switchSide: false, scenes: [
    ['图书角', 'book', 'this', 'I’ll read from {prop} at story time.', 'Let’s open {prop} and look at the first page.'],
    ['木杯工作台', 'cup', 'that', 'Please paint a little leaf on {prop}.', 'Could you put a name tag on {prop}?'],
    ['开场时的光', 'star', 'this', 'We need {prop} for the opening scene.', 'Can I hang {prop} above the window?'],
    ['码头模型', 'boat', 'that', 'Let’s put {prop} beside the little pier.', 'I want to test {prop} in the big tub.'],
    ['图书捐赠日', 'book', 'that', '{prop} is a gift for our classroom.', 'Would you wrap {prop} in blue paper?'],
    ['小小茶摊', 'cup', 'this', 'I’ll use {prop} for my apple juice.', '{prop} is just the right size for me.'],
    ['生日布景', 'star', 'that', 'May I borrow {prop} for my birthday show?', 'Let’s sew {prop} onto the birthday banner.'],
    ['玩具展示', 'boat', 'this', '{prop} can go in the toy show.', 'I found a bag big enough for {prop}.']
  ]},
  {name: '道具成组', switchSide: false, scenes: [
    ['周五的绘本', 'book', 'these', 'Let’s take {prop} to the reading club.', 'Can you check whether {prop} have stickers?'],
    ['野餐清单', 'cup', 'those', 'Are {prop} clean enough for our picnic?', 'We can give {prop} to the visitors.'],
    ['星光窗花', 'star', 'these', 'Help me hang {prop} in the front window.', 'Shall we put {prop} on the music room door?'],
    ['河流模型', 'boat', 'those', 'Can we use {prop} in our river model?', 'I’ll tie little flags to {prop} for the model.'],
    ['传阅故事', 'book', 'those', '{prop} belong to the school library.', 'Let’s put {prop} in the return box.'],
    ['热巧克力时间', 'cup', 'these', 'Put some hot chocolate in {prop}, please.', 'Can I take {prop} to the kitchen?'],
    ['谢幕礼物', 'star', 'those', 'Save {prop} for the actors after the show.', 'Let’s put {prop} in the actors’ gift bags.'],
    ['小小修船厂', 'boat', 'these', 'We need to fix the sails on {prop}.', 'The paint on {prop} is still wet.']
  ]},
  {name: '走到另一边', switchSide: true, scenes: [
    ['灯光彩排', 'star', 'this', 'I want to put {prop} under the stage light.', '{prop} will look lovely on the curtain.'],
    ['彩排的道具杯', 'cup', 'those', 'Can we use {prop} in the café scene?', 'We can set {prop} on the café table.'],
    ['帆船故事', 'boat', 'that', 'The captain will sail in {prop}.', '{prop} is for our story about the sea.'],
    ['戏里的书店', 'book', 'these', '{prop} will go in the bookshop window.', 'Could you display {prop} in the bookshop?'],
    ['木偶的午餐', 'cup', 'this', 'The puppet will drink from {prop}.', 'I’ll add a straw to {prop} for the puppet.'],
    ['河岸合影', 'boat', 'those', 'Let’s use {prop} in the river photo.', 'Please leave {prop} on the mat until we take the photo.'],
    ['幕后的剧本', 'book', 'that', 'I left the final scene in {prop}.', 'Please keep {prop} with the rehearsal notes.'],
    ['魔术戏法', 'star', 'these', 'Let’s hide {prop} in the magician’s hat.', 'The magician will put {prop} in a little box.']
  ]},
  {name: '换位加练', switchSide: true, scenes: [
    ['临时换台词', 'cup', 'that', 'We don’t need a bowl now. Bring {prop} into the scene.', 'The actor forgot the tray. We can still use {prop}.'],
    ['开场布置', 'book', 'these', 'The school scene comes first. We’ll lay {prop} on the desk.', 'It’s nearly time for class. Please set out {prop}.'],
    ['把月亮留到最后', 'star', 'those', 'Keep the moon for the last scene. We’ll hang {prop} first.', 'Here comes the night scene. Let’s hang {prop} above the bed.'],
    ['下场轮到码头', 'boat', 'this', 'The lighthouse is ready. Can we add {prop} to the harbor?', 'Please keep the pier where it is. We’ll move {prop} later.'],
    ['收拾演出桌', 'book', 'that', 'The show is over. Put {prop} back in my bag, please.', 'Leave the postcards on the table. Please hand me {prop}.'],
    ['临时加演', 'boat', 'those', 'We’re doing the harbor scene again. Get {prop} ready.', 'The little pier is ready. Let’s set {prop} beside it.'],
    ['布景布掉了', 'star', 'this', 'The curtain is torn. Can we cover the hole with {prop}?', 'We’ll mend the curtain later. For now, pin {prop} over the tear.'],
    ['开放日招待台', 'cup', 'these', 'The guests are here. Can we serve lemonade in {prop}?', 'The table is set. Shall we pour the juice into {prop}?']
  ]}
];

const positions = [
  0, 3, 2, 1, 0, 2, 3, 1, 1, 2, 0, 3, 2, 0, 1, 3,
  2, 1, 3, 0, 3, 1, 2, 0, 0, 2, 1, 3, 1, 3, 0, 2
];

export const scenes = acts.flatMap(({scenes, switchSide}, act) =>
  scenes.map(([title, kind, cue, line, variant], index) => ({
    id: act * 8 + index, act, index, title, kind, cue, line, variant, switchSide
  }))
);

export function oppositeCue(word) {
  const cue = cues[word];
  return cue.plural ? (cue.near ? 'those' : 'these') : (cue.near ? 'that' : 'this');
}

export function stageProps(scene, review) {
  const {plural} = cues[scene.cue];
  const count = plural ? (scene.act === 3 || review ? 3 : 2) : 1;
  const otherKinds = Object.keys(props).filter(kind => kind !== scene.kind);
  const extras = [
    {kind: scene.kind, count: plural ? 1 : 2},
    {kind: otherKinds[scene.id % 3], count},
    {kind: otherKinds[(scene.id + 1) % 3], count: plural ? 1 : 2}
  ];
  const targetSlot = (positions[scene.id] + (review ? 2 : 0)) % 4;
  return Array.from({length: 4}, (_, slot) => ({
    ...(slot === targetSlot ? {kind: scene.kind, count} : extras.shift()),
    side: slot < 2 ? 'left' : 'right'
  }));
}

export function formatLine(scene, review, cue) {
  const noun = props[scene.kind].en + (cues[scene.cue].plural ? 's' : '');
  const template = review ? scene.variant : scene.line;
  const [prefix, suffix] = template.split('{prop}');
  const display = cue && !prefix ? cue[0].toUpperCase() + cue.slice(1) : cue;
  return {prefix, display, suffix: ' ' + noun + suffix};
}
