import {mount,done,retry,waitFor,content} from '../../play.js';

const main=[
 ['Paul wants to take his big cello on the tram.','The driver can finally close the doors.','Paul turns the cello on its side.','Paul opens the windows.','Paul buys a larger cello.','想想大提琴怎样才能通过车门。'],
 ['A coin rolls under the tram seat.','Mina thanks a boy and puts the coin back in her purse.','The boy picks the coin up.','The boy moves to a new seat.','Mina gives the boy a coin.','是谁捡起了硬币？'],
 ['Lulu takes a bite of her apple.','She hands the apple back to the seller.','She finds a worm inside.','She eats the whole apple.','She asks how much the pears cost.','第二格要解释为什么退回苹果。'],
 ['The driver sees a dog in the road.','The dog is safe, and the tram moves again.','The driver stops, and the dog runs to the pavement.','The driver makes the tram go faster.','The driver closes the window.','先发生什么，狗才能安全？'],
 ['A baker needs both hands to carry a box.','The baker walks through the doorway with the box.','A customer holds the door open.','A customer takes a loaf from the shelf.','The baker locks the door.','找一个能让面包师不放下箱子的办法。'],
 ['Jon writes the street name on a piece of paper.','Now Jon cannot read his note.','Rain falls on the paper and the ink runs.','Jon puts the paper inside a dry bag.','Jon reads the note aloud to a friend.','为什么看不清纸条？'],
 ['Two passengers reach for the same empty seat.','The old man takes the seat and the children stand.','Both children step aside for the old man.','One child sits down quickly.','The old man gets off the tram.','中间一格应解释座位怎么空给老人坐。'],
 ['Eva wants to play the song, but one string is broken.','The audience claps after the song.','Eva puts a new string on the instrument.','Eva breaks another string.','Eva puts the instrument away.','哪件事让乐器能继续演奏？'],
 ['The ticket seller locks her little booth.','Ben waits outside instead of buying a ticket.','She puts up a sign that says “Back at two.”','She asks Ben to pay at the window.','She sells Ben the last ticket.','instead of 表示原来的买票没有发生。'],
 ['A cat jumps into the empty bread basket.','At home, Ada finds a cat in the basket.','Ada closes the lid without looking inside.','Ada takes the cat out before she leaves.','Ada leaves the basket at the bakery.','找出不知情把猫带回家的动作。'],
 ['Emil has enough money for one ride.','He and his sister both get on the tram.','His sister uses her own money for her ticket.','Emil buys two tickets with his money.','His sister decides to walk.','哥哥只有一张票的钱，两个人如何都上车？'],
 ['A child drops an ice cream on the floor.','The next passenger walks in without slipping.','The driver wipes the floor with a cloth.','The driver turns the lights off.','The child drops a second ice cream.','找能消除滑倒风险的动作。'],
 ['A shop puts all its blue scarves in the sale box.','A blue scarf is still hanging behind the window.','The shopkeeper puts one blue scarf back on display.','The shopkeeper locks up all the blue scarves in the box.','The shopkeeper takes a red scarf out of the window.','蓝围巾怎样从清仓箱回到橱窗？'],
 ['Anna tells the driver she left a glove on the tram.','Anna puts on both gloves before she walks home.','The driver finds the glove on a seat and hands it to her.','The driver finds a hat but no glove.','The driver asks Anna to wait until tomorrow.','她离开时有两只手套了。'],
 ['The street lights go out in the middle of the market.','The singers can see their music again.','The stallholder brings a bright lamp over.','The singers fold up their music.','The stallholder blows out a candle.','找能让歌手重新看清乐谱的事情。'],
 ['A horse cart blocks the tram tracks.','The tram reaches its next stop on time.','The cart driver pulls the cart off the tracks.','The cart driver goes into a shop and leaves the cart there.','The tram driver asks the passengers to get out and walk.','轨道必须先畅通。']
];
const review=[
 ['Kim cannot fit a long ladder through a gate.','The ladder and Kim are now inside.','Kim tilts the ladder and carries one end in first.','Kim knocks on the gate and waits.','Kim puts the ladder down outside.','留意长物件转个方向会发生什么。'],
 ['A ticket falls out of Jay’s pocket.','Jay thanks Lila and gets on the tram.','Lila notices the ticket and gives it to Jay.','Lila buys herself a new ticket.','Jay takes his wallet out of his other pocket.','是谁帮他把掉的票拿回来？'],
 ['Mae buys a plum at the market.','She asks for a different plum.','When she cuts it open, the inside is rotten.','She shares the sweet plum with a friend.','She puts two coins on the counter.','找会让她换货的原因。'],
 ['A ball rolls into the street.','The ball is back with the children, and the bus drives on.','The bus stops so an adult can fetch the ball.','The bus follows the ball without slowing down.','The children go home without the ball.','谁在安全时帮忙捡球？'],
 ['Oli carries a pile of plates to a shop.','He can walk through the doorway without dropping a plate.','A shop assistant opens the door for him.','He puts a plate on his head.','The assistant shuts the door.','手被占住时，需要别人帮他做什么？'],
 ['Fay makes a note with chalk on the pavement.','The note has disappeared by the afternoon.','Rain washes the chalk off the ground.','Fay reads the note to her brother.','She draws a line under the note.','哪一步会让粉笔字消失？'],
 ['Just one umbrella is left by the door.','The child gets home dry, but Dad gets wet.','Dad lets the child use the last umbrella.','Dad uses the umbrella while the child walks beside him without cover.','The shop gives them two new umbrellas.','谁用了唯一一把伞？'],
 ['A drummer drops a drumstick before the parade.','He plays the full tune with two drumsticks.','His bandmate lends him a spare drumstick.','The drummer leaves the parade.','He breaks the only drumstick he still has.','要重新演奏完整首曲子，他得拿到什么？'],
 ['The café door is locked at nine.','Tom waits until ten for a drink.','A sign says the café opens at ten.','The café owner serves Tom a drink at nine.','Tom walks away and never comes back.','为什么要等到十点？'],
 ['A puppy jumps into the back of a van.','The driver finds the puppy when he opens the van at home.','The driver shuts the van doors without looking.','A child pulls the puppy out before the van leaves.','The driver never leaves the shop.','找出没发现小狗就开车离开的原因。'],
 ['Lee has only one train ticket.','Lee and Mo both pass through the gate.','Mo shows a ticket she has bought herself.','Lee uses the same ticket twice and it is refused.','Mo decides to stay at the station.','另一个人用什么票通过？'],
 ['A bottle breaks on the path.','Later the runners use the path safely.','A worker sweeps up the broken glass.','A worker places more bottles in the middle of the path.','Nobody touches the broken glass.','哪件事让路面重新安全？'],
 ['Every green hat is packed away at the end of the sale.','One green hat appears on a display stand.','A worker takes a green hat out of the box and displays it.','A worker carries the unopened box upstairs.','A worker puts a blue hat on the stand.','哪件事会让绿色帽子出现在展台上？'],
 ['Ina cannot find her second shoe.','She walks to the tram wearing both shoes.','Her brother fetches the missing shoe from under the bed.','Ina leaves the shoe she does have at home.','Ina looks under the bed and finds nothing.','她去哪儿之前先找到缺的东西？'],
 ['It gets too dark for the artist to see her drawing.','She can finish the drawing before she goes home.','A friend opens the shutters and lets the daylight in.','A friend covers the page with a coat.','The artist throws the drawing away.','要继续画，光线需要怎样改变？'],
 ['A delivery van stops across the bus lane.','The bus continues down the lane a minute later.','The driver moves the van into a parking bay.','The driver leaves his van across the lane.','The bus turns back to its last stop.','找出能让巴士沿原来车道往前走的事。']
];
function build([before,after,correct,a,b,hint],n){
  const options=[correct,a,b];
  const start=(n*5+1)%3;
  return {before,after,correct,hint,options:[...options.slice(start),...options.slice(0,start)],
    prompt:'Which panel connects the first and last scenes?',
    chapter:n<4?'街角发生了什么':n<8?'先有原因再有结果':n<12?'谁解决了麻烦':'连续剧情'};
}
mount({
 id:'67',title:'老电车缺格记',style:'法式复古漫画',skin:'tram',
 action:'让掉了一格的老漫画接着往下演。',check:'试印这期漫画',reset:true,
 help:'先读第 1 格和第 3 格。把候选分镜贴进第 2 格，再从头看三个情节是否连贯。可以换贴。',
 finish:'The tram comic is ready to print.',
 rounds:main.map(build),review:review.map(build),
 start:()=>null,
 speak:t=>t.before+' What happens next? '+t.after,
 render(t,m,solved){
  return `<ol class="comic-strip${solved?' printed':''}" lang="en"><li><div>${content(t.before)}</div></li><li class="comic-gap"><div>${m===null?'缺失分镜':content(t.options[m])}</div></li><li><div>${content(t.after)}</div></li></ol>
    <div class="label">候选分镜</div><div class="comic-clippings" lang="en">${t.options.map((line,i)=>`<button data-act="${i}" aria-pressed="${i===m}">${content(line)}</button>`).join('')}</div>`;
 },
 move:(_t,m,i)=>m===Number(i)?null:Number(i),
 judge(t,m){
   if(m===null) return waitFor('先选一格补进中间。');
   return t.options[m]===t.correct?done('接好了。第二格解释了第三格为什么会发生。'):retry('从第一格读到第三格。你选的动作能造成最后的结果吗？');
 }
});
