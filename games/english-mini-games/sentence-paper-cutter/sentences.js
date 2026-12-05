"use strict";

const rolls = [
  {name:"短句试剪", focus:"先找主语，再找动作和物品。", tasks:[
    [["We can see a rainbow.","我们能看到一道彩虹。"],["I can hear the birds.","我能听见鸟叫。"]],
    [["The cat is very small.","这只猫很小。"],["The dog is very fast.","这只狗很快。"]],
    [["My little sister likes pears.","我妹妹喜欢梨。"],["My little brother likes grapes.","我弟弟喜欢葡萄。"]],
    [["Put the cup here.","把杯子放在这里。"],["Put your bag there.","把你的包放在那里。"]],
    [["There are two birds.","有两只鸟。"],["There is one rabbit.","有一只兔子。"]],
    [["Can you draw a kite?","你会画风筝吗？"],["Can you find my hat?","你能找到我的帽子吗？"]],
    [["These are her socks.","这些是她的袜子。"],["Those are his shoes.","那些是他的鞋子。"]],
    [["She plays the piano.","她弹钢琴。"],["He rides a red bike.","他骑一辆红色自行车。"]]
  ]},
  {name:"合成词别剪散", focus:"有些词由两部分拼成，写在一起才是完整的单词。", tasks:[
    [["I have a blue notebook.","我有一本蓝色笔记本。"],["She found my toothbrush.","她找到了我的牙刷。"]],
    [["Run to the playground.","跑到操场上去。"],["We are in the classroom.","我们在教室里。"]],
    [["They play football at noon.","他们中午踢足球。"],["We play basketball on Fridays.","我们周五打篮球。"]],
    [["We made a funny snowman.","我们堆了一个好玩的雪人。"],["I made a big snowball.","我做了一个大雪球。"]],
    [["My bedroom has two windows.","我的卧室有两扇窗户。"],["The bathroom is upstairs.","卫生间在楼上。"]],
    [["A sunflower needs sunlight.","向日葵需要阳光。"],["The moonlight filled the yard.","月光洒满院子。"]],
    [["My keys are in my backpack.","我的钥匙在背包里。"],["Her ticket is in her handbag.","她的票在手提包里。"]],
    [["Take a raincoat with you.","随身带一件雨衣。"],["The lighthouse is by the sea.","灯塔在海边。"]]
  ]},
  {name:"短语要留空", focus:"固定搭配里的各个单词之间也需要留空格。", tasks:[
    [["Wait in front of the station.","在车站前等。"],["Stand in front of the school gate.","站在校门前面。"]],
    [["A lot of ants are here.","这里有很多蚂蚁。"],["We saw a lot of boats.","我们看见许多船。"]],
    [["Sit next to me, please.","请坐在我旁边。"],["The bench is next to the pond.","长椅在池塘旁边。"]],
    [["I look after my little sister.","我照顾我的小妹妹。"],["Can you look after the dog?","你能照看这只狗吗？"]],
    [["We get up at seven.","我们七点起床。"],["I get up early on Mondays.","我星期一起得早。"]],
    [["Your pencil is over there.","你的铅笔在那边。"],["Put the basket over there.","把篮子放到那边。"]],
    [["The shop is on the left.","商店在左边。"],["The stairs are on the right.","楼梯在右边。"]],
    [["Of course you can come.","你当然可以来。"],["Of course I can help.","我当然可以帮忙。"]]
  ]},
  {name:"整句复原", focus:"读完整句再剪。留意词义、缩写和标点。", tasks:[
    [["We feed the fish every day.","我们每天都喂鱼。"],["These are my everyday shoes.","这双是我平时穿的鞋。"]],
    [["Maybe the shop is closed.","也许商店关门了。"],["The shop may be closed now.","商店现在可能关门了。"]],
    [["My cousins are already here.","我的表亲已经到了。"],["We are all ready to leave.","我们都准备好出发了。"]],
    [["The guests are all together.","客人们全都聚在一起。"],["There are eight chairs altogether.","椅子总共有八把。"]],
    [["I see a bird outside.","我看到外面有只鸟。"],["A bird flew out of the box.","一只鸟从盒子里飞了出来。"]],
    [["Move the tables apart, please.","请把几张桌子分开。"],["This wheel is a part of the cart.","这个轮子是小推车的一部分。"]],
    [["It's cold, so take your coat.","天气冷，带上你的外套。"],["I can't find my notebook.","我找不到我的笔记本。"]],
    [["We had breakfast before school.","我们上学前吃了早饭。"],["We finished our homework after dinner.","我们晚饭后写完了作业。"]]
  ]}
];

function makeTape(sentence) {
  const words = sentence.split(" ");
  let position = 0;
  const cuts = words.slice(0,-1).map(word => (position += word.length));
  const joined = words.join("");
  const gaps = Array.from({length:joined.length-1},(_,i)=>i+1).filter(i=>
    !/[',.?!-]/.test(joined[i]) && !/['-]/.test(joined[i-1])
  );
  return {joined,cuts,gaps};
}

function splitTape(text,cuts) {
  const edges = [0,...cuts,text.length];
  return edges.slice(1).map((end,i)=>text.slice(edges[i],end));
}
