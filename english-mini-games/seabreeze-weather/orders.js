export const instruments = {
  wind: {
    name: '风力', icon: 'wind', color: '#187c7b', neutral: 0,
    steps: ['无风', '微风', '阵阵强风', '大风'],
    words: ['calm', 'a light breeze', 'strong gusts', 'a gale'],
    clues: ['树叶和旗子几乎不动。', '纸旗轻轻飘动。', '一阵一阵的强风吹过来，旗子时而绷紧。', '大风持续吹，旗子一直绷紧。']
  },
  rain: {
    name: '雨量', icon: 'rain', color: '#31669a', neutral: 0,
    steps: ['无雨', '毛毛雨', '持续下雨', '倾盆大雨'],
    words: ['dry', 'drizzle', 'steady rain', 'a downpour'],
    clues: ['天空没有落下雨滴。', '细小的雨滴轻轻落下。', '雨一直有规律地下着，强度适中。', '又急又大的雨打下来，很快就有积水。']
  },
  temp: {
    name: '气温', icon: 'temp', color: '#a14c2d', neutral: 2,
    steps: ['寒冷刺骨', '微冷', '暖和', '酷热'],
    words: ['freezing', 'chilly', 'warm', 'scorching'],
    clues: ['冷到像要结冰。', '有点冷，穿件外套会舒服些。', '暖洋洋的，体感舒服。', '非常热，晒得发烫。']
  },
  fog: {
    name: '能见度', icon: 'fog', color: '#67527c', neutral: 0,
    steps: ['视野清晰', '薄雾', '起雾', '浓雾'],
    words: ['clear', 'misty', 'foggy', 'thick fog'],
    clues: ['可以看清远处的景物。', '很薄的雾，远处仍能看见轮廓。', '有雾，只能看清近一些的景物。', '浓雾挡住远景，离得不远也难看清。']
  }
};

export const chapters = [
  { key: 'wind', name: '码头风向旗', orders: [
    ['小船出发', {wind:0}, 'The harbor is 【calm】. The little boats hardly move.', 'The flag hangs straight down. It is 【calm】 by the pier.'],
    ['贝壳风铃', {wind:1}, 'A 【light breeze】 makes the shell chimes ring softly.', 'A 【gentle breeze】 makes the ribbon on Mia’s hat flutter.'],
    ['野餐垫飞了', {wind:2}, '【Strong gusts】 keep lifting the corners of our picnic blanket.', 'Every few minutes, 【strong gusts】 rattle the café sign.'],
    ['空码头', {wind:3}, 'A 【gale】 is blowing. The ferry will stay in the harbor.', 'The pier is closed because of a 【gale】. The flags are stretched tight.'],
    ['纸船下水', {wind:0}, 'Let’s float our paper boats now. There’s 【no wind】 at all.', 'The puddle looks like a mirror. There’s 【no wind】 in the courtyard.'],
    ['队旗和细雨', {wind:1,rain:1}, 'Our team flag flaps softly in a 【light breeze】. A little 【drizzle】 dots our jackets.', 'A 【gentle breeze】 moves the leaves, and 【drizzle】 leaves tiny drops on my bike.'],
    ['摁紧遮阳棚', {wind:2}, 'The awning goes quiet, then starts shaking again. 【Strong gusts】 are blowing through the lane.', 'Hold on to the map. 【Strong gusts】 can snatch it out of your hands.'],
    ['收餐桌啦', {wind:3,rain:3}, 'A 【gale】 is blowing, and a 【downpour】 is soaking the tables. Let’s move inside.', 'The race is off. A 【gale】 and a 【downpour】 have hit the waterfront.']
  ]},
  { key: 'rain', name: '街角雨量筒', orders: [
    ['户外画展', {rain:0}, 'It’s 【dry】 today, so the art club can hang its pictures outside.', 'The forecast says it will stay 【dry】. Let’s eat in the garden.'],
    ['眼镜布', {rain:1}, 'There’s a little 【drizzle】. I can see tiny drops on my glasses.', 'A light 【drizzle】 is making the bench damp.'],
    ['屋檐滴答', {rain:2}, '【Steady rain】 has been falling since lunch. The path is wet from end to end.', 'We heard 【steady rain】 on the roof all through the film.'],
    ['躲进书店', {rain:3}, 'A sudden 【downpour】 sends everyone running into the bookshop.', 'The match stopped when a 【downpour】 left big puddles on the pitch.'],
    ['洗好的围裙', {rain:0,wind:1}, 'It will stay 【dry】 all afternoon. A 【light breeze】 will help the aprons dry.', 'It’s 【dry】, and a 【gentle breeze】 is moving the clean towels on the line.'],
    ['骑车去面包房', {rain:1,temp:1}, 'It’s 【chilly】 on my bike, and a little 【drizzle】 dots my sleeves.', 'It’s 【chilly】 at the bus stop. See the fine 【drizzle】 on the window?'],
    ['公交上的下午', {rain:2}, 'The rain isn’t getting heavier or lighter. It’s just 【steady rain】.', 'The 【steady rain】 kept falling at about the same rate for two hours.'],
    ['空板凳音乐会', {rain:3}, 'We planned to play outdoors, but a 【downpour】 soaked the front row in a minute.', 'There was a 【downpour】 right after the picnic began. All the picnic blankets got soaked.']
  ]},
  { key: 'temp', name: '木窗温度计', orders: [
    ['院里的鸟浴盆', {temp:0}, 'It’s 【freezing】 this morning. There’s ice in the birdbath.', 'It’s 【freezing】 out here. The puddles have turned to ice.'],
    ['再拿一件外套', {temp:1}, 'It’s a little 【chilly】 on the balcony. I’ll put on a light jacket.', 'The morning feels 【chilly】 in the shade. I think I’ll take a sweater.'],
    ['晒太阳的猫', {temp:2}, 'It’s pleasantly 【warm】 by the window. The cat is taking a nap there.', 'It’s 【warm】 enough to eat breakfast outside.'],
    ['穿过广场', {temp:3}, 'It’s 【scorching】 out there. The pavement feels hot through my shoes.', 'The bus stop has no shade. It’s 【scorching】 in the afternoon sun.'],
    ['等早班车', {temp:0,wind:0}, 'It’s 【freezing】 at the bus stop, and the air is 【calm】. The frost is still on the bench.', 'The morning is 【freezing】, but there’s 【no wind】 at the rink.'],
    ['渡船快到了', {temp:1,fog:1}, 'It’s 【chilly】 and 【misty】 this morning. I can just make out the ferry across the bay.', 'I pull on a sweater. It’s 【chilly】 and 【misty】 on the far side of the lake.'],
    ['天台早餐', {temp:2,wind:1}, 'It’s 【warm】 on the roof, and a 【light breeze】 stirs the napkins.', 'It feels 【warm】 by the bakery, with a 【gentle breeze】 moving the hanging baskets.'],
    ['沙滩遮阳处', {temp:3,rain:0}, 'It’s 【scorching】 and 【dry】. We’ll move our beach towels into the shade.', 'Yesterday’s clouds are gone. Today is 【dry】 and 【scorching】.']
  ]},
  { key: 'fog', name: '灯塔望远窗', orders: [
    ['看见远岛', {fog:0}, 'The air is 【clear】. I can see the little island from the beach.', 'It’s 【clear】 enough to see the hills on the other side of the bay.'],
    ['远处的灯塔', {fog:1}, 'It’s 【misty】 over the water, but I can still make out the shape of the lighthouse.', 'It’s 【misty】 by the pond. We can just see the trees on the far bank.'],
    ['看不到渡口', {fog:2}, 'It’s 【foggy】. I can see the first boat, but the far end of the pier has disappeared.', 'It’s 【foggy】 on the hill. We can see the fence nearby, but the town below is hidden.'],
    ['灯光变成光团', {fog:3}, 'There’s 【thick fog】. Even the lamp across the street is hard to see.', 'In the 【thick fog】, I can barely make out the bench a few steps away.'],
    ['明亮的晨跑', {fog:0,temp:1}, 'It’s 【clear】 and 【chilly】 on the beach. I can see the far headland.', 'The air is 【clear】 but 【chilly】. I can see across the valley from the trail.'],
    ['等船的人', {fog:1,wind:0}, 'It’s 【misty】 out on the bay. By the pier it is 【calm】, and the flag hangs still.', 'A 【thin mist】 lies over the pond. It’s 【calm】, and the leaves aren’t moving at all.'],
    ['近处的船还看得见', {fog:2,rain:1}, 'It’s 【foggy】 out. A little 【drizzle】 dots my coat as I walk to the pier.', 'The far boats are out of sight because it’s 【foggy】. A fine 【drizzle】 is falling as well.'],
    ['岸边的路灯', {fog:3,temp:1}, 'It’s 【chilly】, and 【thick fog】 makes the lamp across the path hard to see.', 'The harbor feels 【chilly】. In this 【thick fog】, I can hardly see the next bollard.']
  ]}
];
