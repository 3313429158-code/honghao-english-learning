"use strict";

const labels = {
  fruit:["水果","Fruit"], animal:["动物","Animal"], tool:["工具","Tool"],
  noun:["名词","Noun"], verb:["动词","Verb"], adj:["形容词","Adjective"], adv:["副词","Adverb"]
};

const rooms = [
  {name:"花房收种日", about:"读懂词义，分出花房收到的物品。", lanes:["fruit","animal","tool"], pairs:[
    [["We picked an ","apple"," from the tree.","fruit","apple 是苹果，属于水果。"],["She cut a ","pear"," in half.","fruit","pear 是梨，属于水果。"]],
    [["A ","rabbit"," hid under the bench.","animal","rabbit 是兔子，属于动物。"],["A ","squirrel"," climbed the tree.","animal","squirrel 是松鼠，属于动物。"]],
    [["Use a ","shovel"," to dig a hole.","tool","shovel 是挖土的铲子，属于工具。"],["Pick up the ","rake"," to gather the leaves.","tool","rake 是耙树叶的耙子，属于工具。"]],
    [["The ","peach"," is ripe and sweet.","fruit","peach 是桃子，属于水果。"],["We shared a ","plum"," at lunch.","fruit","plum 是李子，属于水果。"]],
    [["A ","frog"," jumped into the pond.","animal","frog 是青蛙，属于动物。"],["A ","dove"," landed on the roof.","animal","dove 是鸽子，属于动物。"]],
    [["She used ","scissors"," to cut the string.","tool","scissors 是剪刀，属于工具。"],["A ","hammer"," can drive a nail into wood.","tool","hammer 是锤子，属于工具。"]],
    [["I packed a ","banana"," for the trip.","fruit","banana 是香蕉，属于水果。"],["Please put the ","lemon"," in the basket.","fruit","lemon 是柠檬，属于水果。"]],
    [["The ","brush"," is for painting the sign.","tool","brush 在这里是画招牌用的刷子。"],["Use a ","trowel"," to scoop soil into the pot.","tool","trowel 是往花盆里铲土用的小铲。"]]
  ]},
  {name:"看句子判词性", about:"看标出的词在句子里指什么、做什么。", lanes:["noun","verb","adj"], pairs:[
    [["The ","petals"," fell onto the path.","noun","petals 指花瓣，是句子里落到小路上的事物。"],["The ","seeds"," lay in a paper bag.","noun","seeds 指种子，是放在袋子里的事物。"]],
    [["A vine ","grows"," along the wall.","verb","grows 表示藤蔓生长，是动作。"],["The sky ","changes"," colour at sunset.","verb","changes 表示颜色发生变化，是动词。"]],
    [["The ","soft"," moss felt like a cushion.","adj","soft 修饰 moss，说明苔藓很柔软。"],["A ","thick"," leaf covered the little snail.","adj","thick 修饰 leaf，说明叶子很厚。"]],
    [["We can ","carry"," these pots together.","verb","carry 表示搬运，是 can 后面的动词。"],["I can ","lift"," this little box.","verb","lift 表示抬起，是 can 后面的动词。"]],
    [["Long ","shadows"," stretched over the grass.","noun","shadows 是草地上的影子，指事物。"],["Tiny ","drops"," shone on the glass.","noun","drops 指玻璃上的小水滴，是名词。"]],
    [["The garden is ","quiet"," in the morning.","adj","quiet 跟在 is 后面，说明花园很安静。"],["This room feels ","warm"," in winter.","adj","warm 跟在 feels 后面，说明房间是暖和的。"]],
    [["A ","gardener"," opened the gate.","noun","gardener 是园丁，指人。"],["The ","visitor"," left a note at the desk.","noun","visitor 是访客，指人。"]],
    [["I chose a ","yellow"," ribbon.","adj","yellow 修饰 ribbon，说明丝带的颜色。"],["A ","round"," pot sits on the shelf.","adj","round 修饰 pot，说明花盆是圆形的。"]]
  ]},
  {name:"同一个词会换工作", about:"同一个词放进不同句子，词性可能会变。", lanes:["noun","verb","adj"], pairs:[
    [["The ","water"," is cold.","noun","water 在这里指水。The water 是句子的主语。"],["We ","water"," the roses every morning.","verb","water 在这里表示给玫瑰浇水。"]],
    [["We ","plant"," beans in spring.","verb","plant 在这里表示种豆子，是动作。"],["This ","plant"," needs more sun.","noun","plant 在这里指一株植物。"]],
    [["Please turn off the ","light",".","noun","light 在这里指能关掉的灯。"],["I need a ","light"," bag for the walk.","adj","light 修饰 bag，表示这个包很轻。"]],
    [["I ","paint"," signs for the flower show.","verb","paint 表示给招牌上色，是动作。"],["The ","paint"," is still wet.","noun","paint 表示油漆。The paint 指一种材料。"]],
    [["She peeled an ","orange"," for lunch.","noun","orange 在这里指一个橙子。"],["An ","orange"," ribbon hangs on the door.","adj","orange 修饰 ribbon，指丝带的橙色。"]],
    [["We need a ","clean"," jar for these seeds.","adj","clean 修饰 jar，说明瓶子是干净的。"],["I ","clean"," the jars after class.","verb","clean 表示清洗瓶子，是动作。"]],
    [["We ","dry"," the leaves on paper.","verb","dry 在这里表示把叶子晾干。"],["Use a ","dry"," towel to wipe the shelf.","adj","dry 修饰 towel，说明毛巾是干的。"]],
    [["It was a short ","visit",".","noun","a short visit 指一次短暂的拜访。"],["We ","visit"," our aunt on Sundays.","verb","visit 表示去拜访姨妈，是动作。"]]
  ]},
  {name:"形容词和副词", about:"看看这个词是在描述名词，还是在说明动作怎样发生。", lanes:["verb","adj","adv"], pairs:[
    [["The rabbit runs ","fast",".","adv","fast 说明 runs 的速度，修饰动词。"],["It is a ","fast"," rabbit.","adj","fast 修饰 rabbit，形容这只兔子很快。"]],
    [["We worked ","hard"," on the new path.","adv","hard 说明 worked 的方式，表示很努力。"],["The ","hard"," stone was cold.","adj","hard 修饰 stone，说明石头很硬。"]],
    [["We arrived ","early"," for the flower show.","adv","early 说明 arrived 的时间，表示到得早。"],["We took the ","early"," bus.","adj","early 修饰 bus，表示这是一班早班车。"]],
    [["Keep the line ","straight",".","adj","straight 描述 line 的形状，意思是笔直的。"],["Walk ","straight"," to the gate.","adv","straight 说明 walk 的方向，意思是径直走。"]],
    [["Please ","listen"," to the sound of the rain.","verb","listen 是听这个动作，用在祈使句里。"],["Please ","follow"," the path to the pond.","verb","follow 表示沿着小路走，是动作。"]],
    [["She closed the lid ","quietly",".","adv","quietly 说明 closed 的方式，表示轻声地合上。"],["He set the cup down ","carefully",".","adv","carefully 说明 set down 的方式，表示小心地放下。"]],
    [["Our ","daily"," walk takes ten minutes.","adj","daily 修饰 walk，表示每天的散步。"],["The greenhouse opens ","daily",".","adv","daily 说明 opens 的频率，表示每天开放。"]],
    [["The team arrived ","late"," for the meeting.","adv","late 说明 arrived 的时间，表示迟到。"],["The ","late"," bus arrived an hour after its usual time.","adj","late 修饰 bus，表示这班车晚点了。"]]
  ]}
];
