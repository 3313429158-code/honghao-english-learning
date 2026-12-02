export const shops = [
  {name:'宽窄检查', rows:[
    ['开工便条', ['gate'], 'The wood blocks leave a narrow gap. Build a car that can drive through it.', 'The toy shop has a narrow entrance. Make sure the car is narrow enough to get in.'],
    ['送到手工室', ['side'], 'Carry two boxes side by side. Make the car wide enough for both.', 'Both lunch boxes must sit next to each other on the car. Use a wide body.'],
    ['木偶队入口', ['gate'], 'A wide car will get stuck between the posts. Send a narrow one.', 'There are posts on either side of the path. The car must be narrow enough to pass between them.'],
    ['两箱积木', ['side'], 'Put the two boxes next to each other across the back. The car needs to be wide.', 'We need to carry both paint boxes at once. Leave enough room across the back for them to sit side by side.'],
    ['进模型镇', ['gate'], 'The car needs to get through a narrow doorway in the model town.', 'This gap is too narrow for a wide car. Change the body before you try it.'],
    ['青果小摊', ['side'], 'The shopkeeper wants the fruit boxes next to each other, so the car must be wide enough.', 'Set the two fruit boxes side by side on the car. They both need to fit on the deck.'],
    ['图书车入场', ['gate'], 'Keep the car narrow. It must get through the gap beside the bookcase.', 'The car goes between two rows of books. Only a narrow car can get through.'],
    ['画材送达', ['side'], 'Put one box of pencils to the left of the other. Make the car wide enough to fit both.', 'The two chalk boxes must go side by side. The sides of both boxes should stay on the car.']
  ]},
  {name:'长短检查', rows:[
    ['工作台下班', ['bay'], 'The parking space is short. The whole car must fit inside the lines.', 'Park the car in the little bay. Make it short enough to stay inside both end lines.'],
    ['送模型零件', ['line'], 'Put one box in front of the other. Make the car long enough to carry both.', 'Load the two boxes one behind the other. Use a long body so both fit.'],
    ['交还样车', ['bay'], 'There’s a short parking space by the door. The car must fit completely inside it.', 'The front and back of the car both need to stay inside this short bay.'],
    ['快递柜补货', ['line'], 'The two long boxes need to sit end to end. We need a long car for this load.', 'The boxes need to go in a line, one behind the other. Make room for both along the car.'],
    ['画室车位', ['bay'], 'A long car would stick out of the parking bay. Send one that is short enough to fit.', 'The parking bay is not long enough for a big car. A short car can fit inside the lines.'],
    ['运走两张拼图', ['line'], 'The puzzle boxes go in a row from front to back. Give the car a long deck.', 'Load the puzzle boxes end to end. Neither box should hang over the back.'],
    ['道具室收车', ['bay'], 'Make the car short. It needs to fit in the space marked on the floor.', 'Check the length. The whole car has to fit in a short parking space.'],
    ['布景盒送上台', ['line'], 'Put the second scenery box behind the first. The car needs to be long enough for both.', 'Send a long car for the scenery boxes. They have to sit one behind the other.']
  ]},
  {name:'双项测试', rows:[
    ['库房调车', ['gate','bay'], 'Drive through a narrow gate, then park in a short space.', 'Get through the narrow entrance. Then make sure the car fits entirely in the short bay.'],
    ['模型展搬运', ['side','bay'], 'The two display boxes go side by side. The car must also fit in a short parking space.', 'Use a body wide enough for both boxes next to each other. Keep it short enough to park.'],
    ['长盒去楼道', ['line','gate'], 'Load the boxes one behind the other. The car still has to get through the narrow gap.', 'The car needs a long deck for two boxes end to end, and it must be narrow enough for the doorway.'],
    ['两次取货', ['side','line'], 'On the first trip, carry two boxes side by side. On the second trip, carry two boxes end to end. Use the same car.', 'The car must carry boxes side by side on one trip and one behind the other on the next. Build one car for both jobs.'],
    ['收班前检查', ['bay','gate'], 'First, check that the car fits in the short bay. Then drive it out through the narrow gate.', 'Park inside the short lines, then take the car between the two closely spaced posts.'],
    ['两份生日礼盒', ['bay','side'], 'Start in the short parking bay. After that, load the two gift boxes side by side.', 'The car starts in a short parking space and must carry two gift boxes next to each other.'],
    ['书箱经过书架', ['gate','line'], 'The car must pass between the bookcases. The gap is narrow. The two boxes then go one behind the other.', 'Drive through the narrow gap first. Then load two book boxes end to end.'],
    ['剧团的双趟车', ['line','side'], 'Make room for two boxes end to end on the first trip. On the next trip, two other boxes go side by side.', 'We’ll test the same car twice. First, two boxes must fit from front to back. Then two boxes must fit next to each other.']
  ]},
  {name:'改装复核', rows:[
    ['快递员改了路线', ['bay','gate'], 'The driver has a short parking space. A wide car will get stuck at the new gate.', 'The new stop has a short parking bay. To leave it, the car must also fit through a narrow doorway.'],
    ['挑车给面包房', ['side','bay'], 'These bread boxes can’t go one behind the other. Put them side by side. The parking bay is short.', 'The baker needs both bread boxes across the back. Build a car that fits the boxes and the short space.'],
    ['长条包装', ['line','gate'], 'The boxes must stay in a line from front to back. Use a car narrow enough to go between the posts.', 'There’s no room for a wide car at the gate. Build one long enough to carry two boxes end to end.'],
    ['车间两张工单', ['line','side'], 'One job needs space for two boxes end to end. The other job needs space for two boxes side by side.', 'Build one car for two trips. Carry boxes one behind the other first, then carry boxes next to each other.'],
    ['场馆后门', ['gate','bay'], 'The rear entrance is narrow. When you get inside, don’t let any part of the car stick out of the short parking space.', 'Bring the car in through a narrow gate and stop with the entire car inside a short bay.'],
    ['清点彩笔', ['side','bay'], 'The two marker boxes go next to each other across the car. The car cannot be too long for the parking space.', 'Use a car wide enough for the two marker boxes side by side, but short enough for the bay.'],
    ['木屋一号车', ['gate','line'], 'Get the car through the narrow door. The two long boxes will go one behind the other on the deck.', 'There’s a narrow passage into the cabin. After the car gets in, load two boxes end to end.'],
    ['验收日', ['side','line'], 'First, check that two boxes fit next to each other. Then take them off and check that two long boxes fit end to end.', 'We need to use the same car for two loads. First, try two boxes side by side. Then try two boxes from front to back.']
  ]}
];

export const jobs = shops.flatMap(({rows}, group) => rows.map(([title, checks, main, variant], index) => ({
  id: group * 8 + index, title, checks, main, variant, group, index
})));

export const sizes = {
  length: [3.30, 5.40],
  width: [1.95, 3.15]
};

export const specs = {
  gate: {name:'门框检查', axis:'width', boundary:2.48, mode:'max', note:'门框留出的空隙比车身窄。把车身收窄，再试一次。', clue:'narrow enough 指窄到能从门框中通过。'},
  bay: {name:'停车检查', axis:'length', boundary:4.10, mode:'max', note:'整辆车没有停进边线。缩短车身试试。', clue:'short enough 指短到整辆车都能停在线内。'},
  side: {name:'并排装货', axis:'width', boundary:2.60, mode:'min', note:'并排放时有货箱伸出车身。把车身加宽试试。', clue:'side by side 是左右并排，需要车身有足够的宽度。'},
  line: {name:'前后装货', axis:'length', boundary:4.40, mode:'min', note:'前后放时有货箱伸出车尾。把车身加长试试。', clue:'one behind the other 和 end to end 在这里是前后排放，需要车身有足够的长度。'}
};

export function passes(check, config) {
  const spec = specs[check];
  const size = sizes[spec.axis][config[spec.axis]];
  return spec.mode === 'min' ? size >= spec.boundary : size <= spec.boundary;
}
