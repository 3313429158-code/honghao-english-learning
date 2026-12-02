export const chapters = ['长安街巷', '山路见闻', '渡口纪事', '终稿入册'];

const page = (topic, clue, details, distractors) => ({topic,clue,details,distractors});
const drafts = [
  [
    page('The tea stall keeps its cups clean.', '留下能说明杯子怎么洗、怎么晾、怎么存放的句子。', [
      'The owner washes each cup in warm water.',
      'She sets the cups upside down to dry.',
      'She puts the clean cups in a covered box.',
    ], [['A band plays a new tune across the street.', '这一句写街对面在奏乐，和杯子的清洗及存放无关。']]),
    page('The noodle shop keeps its bowls ready for lunch.', '中心句关心的是饭前怎样备好碗。', [
      'The cook rinses the bowls after breakfast.',
      'He dries them with a clean cloth.',
      'Before lunch, he stacks them beside the stove.',
    ], [['The shoemaker next door sells red boots.', '这是隔壁卖鞋的消息，和准备午饭用的碗无关。']]),
  ],
  [
    page('The market closes before the rain arrives.', '保留能写出摊主如何在下雨前收摊的句子。', [
      'The fruit sellers move their baskets inside.',
      'The cloth seller pulls down his striped canopy.',
      'The last stall shuts just as dark clouds cover the square.',
    ], [['The stone bridge has five arches.', '石桥有几道拱和下雨前收摊无关。']]),
    page('The pottery shop closes early because snow is coming.', '找关店前收哪几样东西、关门的过程。', [
      'The workers carry the cups away from the door.',
      'They cover the outdoor shelves with a thick cloth.',
      'The owner locks the door before the first flakes fall.',
    ], [['My cousin can draw a very good horse.', '表亲会画马，没有说明陶器铺如何在下雪前关店。']]),
  ],
  [
    page('We bought things to eat on the walk home.', '中心句关心的是回家路上可以吃什么。', [
      'I bought two small buns for us to share.',
      'Bo chose a paper bag of roasted nuts.',
      'We also picked an apple for the last part of the walk.',
    ], [['Two musicians sat under the gate.', '城门下的乐师不属于买来的路上食物。']]),
    page('We packed food to eat on the boat.', '保留写带了什么食物上船的句子。', [
      'Grandpa wrapped three rice cakes in leaves.',
      'I put some dried fruit in a small bag.',
      'My sister added two pears to the lunch basket.',
    ], [['Our boat had blue seats.', '座位的颜色并不说明带了哪些食物。']]),
  ],
  [
    page('The lantern maker repaired a damaged lantern.', '找修灯笼的动作，按草稿里的过程读。', [
      'She took off the torn paper.',
      'She glued a thin bamboo strip across the broken frame.',
      'Finally, she covered the frame with fresh paper.',
    ], [['The clock on the tower was slow.', '钟走得慢，没有说明如何修灯笼。']]),
    page('The kite maker fixed my broken kite.', '只留下修风筝的步骤。', [
      'He carefully removed the broken stick.',
      'He tied a new stick onto the frame.',
      'Then he patched the small hole in the paper.',
    ], [['A boy washed his hands by the well.', '井边洗手的人和修风筝没有关系。']]),
  ],
  [
    page('The guesthouse helps travellers find their way.', '看看客栈给问路的人提供了哪些帮助。', [
      'A big map hangs just inside the door.',
      'The owner marks the easiest route with a finger.',
      'She tells guests where to stop for drinking water.',
    ], [['The baker makes sweet cakes on Fridays.', '面包店周五做甜饼，与客栈帮旅客找路无关。']]),
    page('The shop helps visitors choose gifts.', '留下店员如何帮助客人选礼物的细节。', [
      'Each basket has a tag with its price.',
      'The shopkeeper shows visitors which baskets are easy to carry.',
      'She wraps fragile gifts before people go home.',
    ], [['The old wall is taller than our roof.', '城墙和屋顶的高度不能帮助客人选或带礼物。']]),
  ],
  [
    page('We got ready for an early walk.', '中心句关心的是出发前做的准备。', [
      'We filled our bottles the night before.',
      'I laid my walking shoes beside the door.',
      'Before sunrise, we packed a small breakfast.',
    ], [['A fisherman was painting his boat.', '渔夫在给船刷漆，并非我们为徒步做的准备。']]),
    page('We prepared for a picnic by the river.', '保留出发去野餐以前的准备。', [
      'My dad washed some peaches for the picnic.',
      'I packed a mat so we could sit on the grass.',
      'My sister checked that everyone had water.',
    ], [['The town gate was painted red last year.', '去年把城门漆成红色和这次野餐准备无关。']]),
  ],
  [
    page('The hill path is safer now than it was last year.', '关注降低行走风险的改动，路上看见的景色另外写。', [
      'Workers cut shallow steps into the steepest part.',
      'They added a strong handrail beside the steps.',
      'At the fork, a new sign shows the way back.',
    ], [['From the hill path, you can see a golden roof.', '虽然提到 hill path，但写的是风景，不能说明道路更安全。']]),
    page('The lane is safer to walk down after dark.', '找和夜晚看路、避免摔倒有关的变化。', [
      'Small lamps now light the lane.',
      'The owners moved their empty boxes away from the path.',
      'Someone painted the edge of the last step white.',
    ], [['The lane is lined with trees that flower in spring.', '同一条街的春天花景并非改善夜间安全的细节。']]),
  ],
  [
    page('The guide helped us hear birds without frightening them.', '保留能说明向导怎样安排安静观察的细节。', [
      'She led us to a place behind a low bush.',
      'She pointed to each bird instead of calling out.',
      'We stood still until a bird began to sing.',
    ], [['The guide has a cousin who studies birds in another town.', '向导表亲在外地研究鸟类，不能说明向导这次采取了什么办法。']]),
    page('The farmer helped us watch the horses without upsetting them.', '找这次观察中能避免惊扰马的动作。', [
      'He asked us to wait outside the wooden fence.',
      'He led us closer in pairs so the group stayed quiet.',
      'We watched with our hands down and let the horses come to us.',
    ], [['The farmer once drew a picture of a horse for his son.', '以前画过马和这次如何安静观察马不是同一件事。']]),
  ],
  [
    page('Our group kept the trail clean during the walk.', '重点是沿路怎样不留下垃圾，不是山路景色。', [
      'We carried a cloth bag to collect our rubbish.',
      'At lunch, we put every fruit peel into the bag.',
      'At the end, we emptied the bag into a bin.',
    ], [['We saw pale flowers at the start of the trail.', '花也是沿路所见，但不说明我们如何保持小路干净。']]),
    page('Our class protected the flowers on the outing.', '保留能够保护花的行为。', [
      'We walked on the stones instead of through the flower beds.',
      'We took pictures and left the flowers in the ground.',
      'A student picked up a bottle that was crushing some stems.',
    ], [['The park sells postcards with the same flowers on them.', '明信片上也有花，但这不是学生保护花的做法。']]),
  ],
  [
    page('We reached the shelter just before the storm.', '保留这次暴风雨前赶到避雨处的经过。', [
      'We saw dark clouds coming over the ridge.',
      'The guide led us down a short path to a stone hut.',
      'We shut the door as the first drops fell.',
    ], [['On our trip last spring, the same hut was open all day.', '这句讲的是去年春天，不是这次赶在暴风雨前到达的经过。']]),
    page('We caught the last ferry just before it left.', '找这一次赶最后一班船的过程。', [
      'At the bottom of the hill, we heard the ferry bell.',
      'We ran past the empty ticket desk to the landing.',
      'The boatman waited for us, then pulled away.',
    ], [['Last month we took the morning ferry to the same island.', '这句提到同一条航线，但写的是上个月的早班船。']]),
  ],
  [
    page('The stone hut kept us warm at night.', '保留和挡风、保暖有关的石屋细节。', [
      'The thick walls held in the warmth from the afternoon.',
      'The wooden door fitted tightly and kept the wind out.',
      'We slept under heavy blankets near the warm wall.',
    ], [['There were twelve scratches on the bench inside the hut.', '长凳上的划痕是屋内细节，但无法说明小屋怎样保暖。']]),
    page('The covered porch kept us dry during the shower.', '要写下雨时门廊为什么能挡雨。', [
      'Its wide roof blocked the rain from above.',
      'The floor stood one step higher than the wet path.',
      'We moved back from the edge so the falling water missed us.',
    ], [['A green bird often sat on the porch rail in the morning.', '鸟会来门廊，但不能解释我们怎样没被雨淋湿。']]),
  ],
  [
    page('The inn kitchen wasted less food this week.', '找厨房这周实际怎样避免浪费食物。', [
      'The cooks made smaller batches for quiet mornings.',
      'They used yesterday’s bread to make toast for breakfast.',
      'They kept extra soup cold and served it the next day.',
    ], [['The cooks wore yellow aprons on the busiest morning.', '围裙颜色和减少食物浪费无关。']]),
    page('The workshop used less paper this month.', '留下本月怎样少用纸的做法。', [
      'People wrote short notes on the blank backs of old sheets.',
      'The team discussed each draft before anyone copied it.',
      'They used a chalkboard for messages that changed every day.',
    ], [['The workshop bought a new brush for painting signs.', '买新画笔没有直接说明如何节省纸张。']]),
  ],
  [
    page('The ferry carried heavy goods safely across the river.', '找安全运货的做法，天气和票价另写。', [
      'The crew moved the heaviest boxes to the middle.',
      'They tied the boxes to the deck with thick rope.',
      'The captain crossed slowly to avoid large waves.',
    ], [
      ['A ticket for a child cost less than a ticket for an adult.', '票价属乘客信息，没有解释为什么货物能安全过河。'],
      ['The clouds looked pink from the deck at sunset.', '晚霞是渡船风景，和货物怎么固定、怎样过河无关。'],
    ]),
    page('The cart carried fragile pots without breaking them.', '找车怎样避免陶罐碰撞和摔碎。', [
      'The driver wrapped each pot in a soft cloth.',
      'He used straw to keep the pots from touching.',
      'He pushed the cart slowly over the uneven stones.',
    ], [
      ['The cart had been painted blue for the festival.', '刷成蓝色供节日用，不能说明为什么陶罐没摔碎。'],
      ['The shop charged two coins for its smallest pot.', '这是陶罐的售价，和运送时如何防碎无关。'],
    ]),
  ],
  [
    page('The riverside garden saved water in a dry week.', '留下实际节水的方法。', [
      'Workers covered the soil with dry leaves to keep it damp.',
      'They watered the roots early, before the day grew hot.',
      'They collected the water left after washing vegetables.',
    ], [
      ['A gardener named each path after a different bird.', '给小路命名与减少用水无关。'],
      ['Several yellow flowers by the river opened on Tuesday.', '花开的颜色和日期不能解释怎样节约水。'],
    ]),
    page('The inn used less water while its well was low.', '找在水井水少时实际做过的节水措施。', [
      'The guests filled one basin instead of letting water run.',
      'The owner used leftover rinse water on the outdoor steps.',
      'The kitchen washed several vegetables in the same bowl.',
    ], [
      ['The well is a round stone one beside the kitchen.', '井的外观和位置无法说明客栈用水怎样减少。'],
      ['One guest left a red scarf by the well.', '遗落围巾不是节水措施。'],
    ]),
  ],
  [
    page('The riverside market became easier to find.', '只保留帮助人们找到市场位置的变化。', [
      'A large sign went up at the main gate.',
      'New arrows led visitors down the correct lane.',
      'The map at the landing now shows the market next to the bridge.',
    ], [
      ['The market stayed open an extra hour on Fridays.', '营业时间延长不代表位置更容易找。'],
      ['The oldest stall sold three kinds of dried fruit.', '卖什么水果不提供找市场的路线。'],
    ]),
    page('The visitors could find the well more easily after the repairs.', '找能帮助人认出井、走对路的提示。', [
      'A blue sign at the junction pointed towards the well.',
      'Workers cleared the tall weeds that had hidden the path.',
      'A bright stone marker now stands beside the well.',
    ], [
      ['The water in the well tasted cool and fresh.', '水的味道不能帮助客人找到水井。'],
      ['People used to pay for a bucket of water.', '以前打水要付费，与这次更容易找到井无关。'],
    ]),
  ],
  [
    page('The village helped new ferry passengers get on board.', '保留给新乘客指引、提供上船帮助的细节。', [
      'A worker showed the new passengers where to queue.',
      'The crew held the small boat steady beside the landing.',
      'Another worker carried the passengers’ heaviest bags aboard.',
    ], [
      ['The ferry took two hours to reach the next town.', '这是航程时间，不是怎样帮助乘客上船。'],
      ['The village sold fresh fish along the river.', '沿河卖鱼与帮助乘客上船无关。'],
    ]),
    page('The guides helped first-time visitors enter the walled garden.', '找第一次来的人怎样找到入口并进门。', [
      'A guide waited at the street corner to show them the entrance.',
      'The next guide opened a side door for visitors with large bags.',
      'They made room for everyone to walk in at their own pace.',
    ], [
      ['The west wall of the garden was built before the east one.', '两面墙的建造先后并不说明今天怎样帮助客人入园。'],
      ['Inside the garden, the tallest tree had small white blossoms.', '这里写进园后看到的花，与如何入园不相关。'],
    ]),
  ],
  [
    page('The boatman explained why the river had risen.', '找能解释水位上涨的原因和过程。', [
      'It had rained for three days in the hills upriver.',
      'Water from the hills ran into the small streams.',
      'The streams carried more water into the river than usual.',
    ], [
      ['The crew moved the boats when the river rose.', '移船是水涨之后采取的行动，不是水位上涨的原因。'],
      ['Many travellers like to watch the river at dawn.', '清晨看河是喜好，不能解释河水上涨。'],
    ]),
    page('The keeper explained why the garden pond got lower.', '找池水减少的原因，区分原因和之后的反应。', [
      'There had been no rain for almost a month.',
      'Hot days had slowly dried up some of the pond water.',
      'A small crack had let water leak into the soil.',
    ], [
      ['The ducks moved to a nearby pond when the water got low.', '鸭子搬走是水变少之后发生的结果。'],
      ['Visitors took pictures from the bridge above the pond.', '拍照活动并未解释这里的水为何变少。'],
    ]),
  ],
  [
    page('We checked that the ferry was ready before it left.', '只保留开船前的检查。', [
      'I counted the life jackets while we were still tied up.',
      'The crew shut the gate after checking the last passenger was aboard.',
      'The boatman tested the steering before untying the rope.',
    ], [
      ['Halfway across, I counted three ducks on the water.', '这时船已开出，是途中见闻，且数的是鸭子。'],
      ['The ferry once took an hour longer in winter.', '以前的冬季航程并非本次出发前的检查。'],
    ]),
    page('The music group checked its things before the show began.', '保留演出前做过的检查。', [
      'The drummer made sure both his sticks were in the bag.',
      'The flute player tried a few notes to check the sound.',
      'They checked that each performer had a copy of the music.',
    ], [
      ['After the show, the drummer signed three posters.', '签海报是在演出之后。'],
      ['The hall can hold more people than the market square.', '这里比较场地容量，没有写演出前的检查。'],
    ]),
  ],
  [
    page('The town square was quieter early on Monday than it had been on Sunday.', '留下周日对比周一的声音变化。', [
      'On Sunday, a drum group played by the east gate.',
      'The drummers’ place was empty early on Monday.',
      'On Monday, I could hear footsteps without the calls of the Sunday sellers.',
    ], [
      ['The stone gate was still the same size on Monday.', '石门尺寸没变，没有解释广场为什么变安静。'],
      ['On Monday evening, a new band played near the gate.', '这是周一晚上，中心句对比的是周一清早。'],
    ]),
    page('The kitchen felt cooler on Tuesday morning than it had on Monday.', '找两个早晨在温度上的对比。', [
      'On Monday morning the oven was burning before we arrived.',
      'On Tuesday morning the cooks had not lit the oven yet.',
      'The windows were open on Tuesday, letting in cold air.',
    ], [
      ['The cups on the shelf were blue on both days.', '杯子颜色与早晨温度的对比无关。'],
      ['On Tuesday evening, the kitchen was crowded with cooks.', '中心句写的是两个早上，晚上人多是另一个时段。'],
    ]),
  ],
  [
    page('The bridge reopened after workers repaired its weakest parts.', '保留和修复受损桥面、扶手、支撑有关的细节。', [
      'First, the workers replaced two cracked boards.',
      'They tightened the loose handrail beside the steps.',
      'They added a new support under the middle of the bridge.',
    ], [
      ['On opening day, a crowd watched from the riverbank.', '这句写开桥典礼，没有描述修了哪些受损的部分。'],
      ['The bridge has the same name as a street in the old town.', '同名街道与桥的维修无关。'],
    ]),
    page('The old shelter reopened after workers repaired its roof.', '题眼是 roof，看看哪些施工细节直接修补屋顶。', [
      'The workers removed the loose tiles above the door.',
      'They put a new wooden strip under the broken section.',
      'They fitted new tiles tightly so rain could not get through.',
    ], [
      ['The shelter’s floor was cleaned on the day it reopened.', '清洁地板和修屋顶是两件事。'],
      ['A blue poster at the market told people when it would reopen.', '这是一张开门通知，没有说明屋顶是怎么修的。'],
    ]),
  ],
  [
    page('We chose a bench that would stay cool all afternoon.', '保留和选座的阴凉条件有关的依据。', [
      'The bench by the wall was already warm in the sun.',
      'The one under the ginkgo tree was still in deep shade.',
      'The guide said the wide branches would block the sun until evening.',
    ], [
      ['The sunny bench bore the name of a traveller who once lived nearby.', '长凳刻了谁的名字，不影响它下午晒不晒。'],
      ['The north gate had been taller a hundred years before.', '百年前城门高度与眼下哪条凳子阴凉无关。'],
    ]),
    page('We chose a room that would stay quiet through the night.', '找选房时对夜间噪音的判断。', [
      'A late cart rattled along the lane below the front room.',
      'The back room faced a small, empty courtyard.',
      'The owner said noisy deliveries used only the front entrance.',
    ], [
      ['The walls in both rooms were painted ivory.', '两间房的墙色不能帮助判断夜里是否安静。'],
      ['The guests had warm soup before going upstairs.', '上楼前喝汤和选哪间房安静无关。'],
    ]),
  ],
  [
    page('We learned how the paper shop made travel notebooks.', '只保留做笔记本的步骤。', [
      'A worker cut large sheets into smaller pages.',
      'She folded the pages and punched two neat holes.',
      'She threaded a cord through the holes to hold the pages together.',
    ], [
      ['The notebook with a red cover cost more than the others.', '售价属于选购信息，没有说明笔记本怎么做。'],
      ['Visitors often came to the shop for directions to the gate.', '向店里问路并非制作步骤。'],
    ]),
    page('We watched the lantern shop make an outdoor lantern.', '找构成制作流程的三个动作。', [
      'The maker bent thin strips of bamboo into a round frame.',
      'He tied the joints so the frame could hold its shape.',
      'He fixed a light cloth over the frame to finish the lantern.',
    ], [
      ['The shop displayed its finished lanterns beside a music stand.', '这写成品展示，不属于灯笼的制作流程。'],
      ['Last winter, the same shop repaired a kite for our class.', '去年修风筝与这次制作室外灯笼无关。'],
    ]),
  ],
  [
    page('The market raised its tables to keep food dry during the flood.', '围绕提高食物摆放位置和避免水浸，区分后续清理。', [
      'Helpers set strong blocks under each table leg.',
      'They moved baskets of bread to the highest tables.',
      'They kept the dry food well above the edge of the water.',
    ], [
      ['When the water went down, the workers swept mud off the street.', '这是退水以后的清理，并非洪水中保护食物的办法。'],
      ['The vegetable sellers could already see the top of the bridge.', '看到桥顶不能说明食物怎样远离积水。'],
    ]),
    page('The library kept its books safe during a heavy rainstorm.', '留下防止雨水碰到书的措施。', [
      'Workers carried the books away from a leaking window.',
      'They stacked the dry books on the highest shelf.',
      'They put a bucket under the drip to catch the water.',
    ], [
      ['After the storm, the street vendors brought their carts back.', '雨后街边恢复摆摊，与雨中保护图书无关。'],
      ['Six readers returned their books on time last week.', '按时还书不能解释图书怎样躲过雨水。'],
    ]),
  ],
  [
    page('Our first plan failed, so we found a different way to the tower.', '留下原路线为什么走不通，以及如何改道到塔。', [
      'We first tried to cross the small bridge near the market.',
      'Its gate was locked, so we turned back.',
      'A guide showed us a stone stairway that led straight to the tower.',
    ], [
      ['The tower was lit from inside during last year’s festival.', '以前过节亮灯不属于这次换路线的过程。'],
      ['We bought a picture of the tower after reaching the top.', '到塔后买画，与找另外一条路不相关。'],
    ]),
    page('When the high path was closed, we found another way to the village.', '保留上方小路进不去、发现新路线的经过。', [
      'At the first bend, a sign said the high path was closed.',
      'We walked back to the stream and asked a worker for help.',
      'He pointed out the lower path that led to the village gate.',
    ], [
      ['We ate warm bread after we reached the village.', '到达后吃面包，不能解释如何改路到村里。'],
      ['The village gate was built by two brothers long ago.', '城门的来历属于历史背景，与眼下寻找路线无关。'],
    ]),
  ],
];

const slotPairs = [[0,2],[1,4],[2,3],[0,4],[1,3],[0,3]];

function makeDraft(draft, id, version) {
  const count = draft.distractors.length;
  const size = draft.details.length + count;
  const slots = count === 1 ? [(id * 3 + version) % size] : slotPairs[(id + version * 2) % slotPairs.length];
  let good = 0;
  let bad = 0;
  const lines = Array.from({length:size},(_,index) => {
    if (slots.includes(index)) {
      const [text,why] = draft.distractors[bad++];
      return {text,why,keep:false};
    }
    return {text:draft.details[good++],keep:true};
  });
  return {topic:draft.topic,clue:draft.clue,count,lines};
}

export const scrolls = drafts.map((draft,id) => draft.map((variant,version)=>makeDraft(variant,id,version)));

export function judge(task, folded) {
  return task.lines.findIndex((line,index)=>line.keep === folded.includes(index));
}
