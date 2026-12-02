"use strict";

// Each order has two clues for the same expression so review can change the setting.
const orders = [
  {
    label: "旅行包", tone: "#e1a850",
    pieces: [
      ["take", "a photo", ["draw", "tell"], "Grandma is holding her new camera. Let's ___ in front of the fountain.", "The birthday cake looks amazing. Can you ___ with your phone before we cut it?", "用相机或手机拍一张照片。", "拍一张照片"],
      ["catch", "a bus", ["miss", "stop"], "The market is too far to walk. We can ___ at the stop across the street.", "The last one leaves in five minutes. Run, or we won't ___ to town tonight!", "赶上或乘上公交车。", "赶公交车"],
      ["pack", "a bag", ["wear", "open"], "Mila will stay two nights. She needs to ___ with clothes and a toothbrush.", "We leave for camp tomorrow. Remember to ___ with your towel and pajamas.", "把要带走的东西装进包里。", "收拾一个包"],
      ["ask for", "directions", ["follow", "forget"], "We're lost and have no map. Let's ___ at the information desk.", "I don't know the way to the library. I'll ___ from someone who lives here.", "向别人询问怎么走。", "问路"],
      ["cross", "the road", ["paint", "close"], "The library is on the other side. We can ___ when the green walking light comes on.", "The shop is opposite the park. Use the crossing to ___ safely.", "从道路一边到另一边。", "过马路"],
      ["buy", "a ticket", ["sell", "lose"], "You're a visitor. Admission costs five dollars. Please ___ at the window before you go in.", "I don't have a train ticket yet. Where can I ___ for the 9:15 train?", "花钱买一张票。", "买一张票"],
      ["miss", "the train", ["catch", "drive"], "The doors close at six. If we arrive at six ten, we'll ___ and have to wait for the next one.", "We took the wrong bus to the station. I think we'll ___ because it leaves before we get there.", "来不及上车，错过这一班火车。", "错过火车"],
      ["check", "the map", ["fold", "lose"], "We can turn left or right here. Let's ___ to see which way leads to the museum.", "Which trail goes to the lake? Let's ___ before we choose a trail.", "查看地图，确认方向。", "查看地图"]
    ]
  },
  {
    label: "上学包", tone: "#88bfae",
    pieces: [
      ["do", "my homework", ["make", "take"], "The teacher gave us three math exercises. I need to ___ before dinner.", "I'll call you after I ___. I have a worksheet to finish tonight.", "完成老师布置的作业。", "做我的家庭作业"],
      ["hand in", "the worksheet", ["hand out", "pick up"], "My work is finished. I need to ___ to Ms. Lin before class ends.", "I answered all the questions. Where should I ___ so the teacher can mark it?", "把做完的练习纸交给老师。", "交上练习纸"],
      ["take", "notes", ["draw", "forget"], "The guide is telling us dates we need to remember. Get your notebook and ___ as she speaks.", "I can't remember everything from the lesson. I should ___ in my notebook while I listen.", "边听边把要点记下来。", "记笔记"],
      ["tell", "a story", ["draw", "take"], "The children are listening on the rug. Could you ___ out loud about a brave rabbit?", "Grandpa is on a voice call with us. We ask him to ___ aloud about his childhood.", "开口讲一个故事。", "讲一个故事"],
      ["draw", "a picture", ["take", "tell"], "Here are pencils and blank paper. Please ___ of a house with three windows.", "Sam makes a birthday card with crayons. He wants to ___ of a cat on the front.", "用笔在纸上画一幅画。", "画一幅画"],
      ["borrow", "a book", ["lend", "return"], "I have nothing to read tonight. May I ___ from the library and bring it back on Friday?", "Ella's copy is on her desk. Can I ___ from her for one week?", "把别人的书借来，之后归还。", "借一本书"],
      ["solve", "a problem", ["copy", "skip"], "I've read the math question. Now I'll find the answer. I think I can ___ like this on my own.", "Our robot keeps turning left. How can we ___ like this and make it go straight?", "找到答案或办法，把问题解决。", "解决一个问题"],
      ["make", "a mistake", ["do", "take"], "I sometimes write b instead of d. It's okay to ___ when you're learning.", "It's my first try. If I ___, I'll use my eraser and write it again.", "做错了一处，犯了一个错误。", "犯一个错误"]
    ]
  },
  {
    label: "日常包", tone: "#df9c86",
    pieces: [
      ["make", "the bed", ["do", "wash"], "I just got up. I need to ___ by pulling the blanket straight and putting the pillow back.", "Before the guests arrive, please ___ so it looks neat and ready to sleep in.", "把被子和枕头整理好。", "整理床铺"],
      ["set", "the table", ["clear", "move"], "Dinner is almost ready. We need to ___ with plates, forks and glasses before we eat.", "We have four guests tonight. Can you ___ for six people before we serve the food?", "吃饭前摆放餐具。", "摆餐具"],
      ["feed", "the dog", ["walk", "wash"], "Biscuit is hungry. Please ___ with the food in the blue bag.", "Dinner time for our pet! It's your turn to ___ his usual bowl of food.", "把食物给狗吃。", "喂狗"],
      ["water", "the plants", ["pick", "move"], "The soil is dry. Please ___ with the green watering can.", "It hasn't rained all week. Before you leave, could you ___ so the soil stays damp?", "给植物浇水，让土变湿。", "给植物浇水"],
      ["turn off", "the light", ["turn on", "look at"], "It's bedtime and the room is bright. Can you ___ so we can sleep?", "We're leaving an empty room. Remember to ___ to save electricity.", "让亮着的灯熄灭。", "关灯"],
      ["do", "the dishes", ["make", "take"], "The plates are all dirty after dinner. I'll ___ at the sink.", "You cooked lunch. I'll ___, and you can dry the plates after I wash them.", "饭后把餐具洗干净。", "洗碗"],
      ["hang up", "the coat", ["put on", "fold up"], "I'm taking my coat off. I'll ___ on that hook by the door.", "Don't leave it on the chair. Can you ___ in the hall on a hanger?", "用挂钩或衣架把外套挂起来。", "挂起外套"],
      ["sweep", "the floor", ["mop", "paint"], "Crumbs are all over the kitchen. Use a dry broom to ___.", "Please get the broom and ___ to get rid of the dry leaves you brought in.", "用扫帚扫掉地上的碎屑。", "扫地"]
    ]
  },
  {
    label: "周末包", tone: "#a9a9d5",
    pieces: [
      ["fly", "a kite", ["hold", "fold"], "A steady wind is blowing in the park. Let's ___ and see how high it goes.", "Dad told me to hold the string and run. Today I'll learn to ___ without help.", "让风筝飞起来。", "放风筝"],
      ["ride", "a bike", ["push", "carry"], "Put on your helmet. We're going to ___ along the path, using the pedals.", "Mum took the training wheels off. I'm ready to ___ by myself now.", "坐上自行车，踩踏板骑行。", "骑自行车"],
      ["climb", "a tree", ["plant", "draw"], "The low branches are strong. Under Dad's watch, I want to ___ and see the view.", "I can reach the first branch. The guide says we may ___ with a safety rope.", "沿树干或树枝向上爬。", "爬树"],
      ["throw", "a ball", ["catch", "kick"], "I'll stand over here with my hands ready. Can you ___ to me?", "Raise your arm, aim at the basket and ___ through the hoop.", "用手把球抛出去。", "扔球"],
      ["build", "a sandcastle", ["draw", "buy"], "We have wet sand and a bucket. Let's ___ with four towers on the beach.", "Put the wet sand into the bucket and turn it over. We'll use it to ___ by the sea.", "用湿沙堆出城堡。", "堆沙堡"],
      ["have", "a picnic", ["do", "take"], "We brought sandwiches and a blanket. Let's ___ under that tree by the lake.", "The food is packed. This afternoon we'll ___ on the grass instead of eating at home.", "带着食物在户外野餐。", "野餐"],
      ["pick up", "litter", ["drop", "leave"], "There are wrappers on the grass. Put on your gloves to ___ and put it in the bin.", "After the fair, our class will ___ to make the park clean again.", "把地上的垃圾捡起来。", "捡垃圾"],
      ["play", "hide-and-seek", ["watch", "read"], "I'll count to twenty while you hide. Let's ___ in the garden.", "You're the seeker this time! Shall we ___ after lunch?", "一个人找，其他人躲起来。", "玩捉迷藏"]
    ]
  }
];

const allPieces = orders.flatMap((order, group) => order.pieces.map((piece, index) => {
  const [verb, noun, distractors, first, second, clue, chinese] = piece;
  return { id: `${group}-${index}`, group, index, verb, noun, distractors, contexts: [first, second], clue, chinese };
}));

const piecesById = new Map(allPieces.map(piece => [piece.id, piece]));
