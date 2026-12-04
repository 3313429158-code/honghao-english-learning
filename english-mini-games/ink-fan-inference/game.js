import {play, escape as e, press, incomplete, good, retry} from "../english-playkit/game.js";
// 0 = must, 1 = might but unknown, 2 = can't.
const main=[
  ["The room has exactly one book. It is red.", "The book … be red.",0,"唯一一本书已经确定是红色。"],
  ["There are two closed boxes. One has a key. The other is empty.", "The left box … have the key.",1,"没有交代钥匙在哪个盒子里，左边有可能。"],
  ["No bags are allowed inside. Jun left every bag outside.", "Jun's bag … be inside.",2,"every bag 都在外面。"],
  ["Only wet shoes leave marks here. These marks are from that visitor's shoes.", "The visitor's shoes … be wet.",0,"只有湿鞋会留印，鞋印确实来自访客。"],
  ["Our two guests are Li and Mei. One of them left this note. It is unsigned.", "Li … have left this note.",1,"有两位客人，便条没有署名。"],
  ["All the red seals are in the chest. This seal is silver.", "This … be one of the red seals.",2,"银色章不属于红色章。"],
  ["Only a boat with a blue flag can use the north pier. There is a boat using the north pier.", "That boat … have a blue flag.",0,"使用北码头的船必须挂蓝旗。"],
  ["The trail ends at either the bridge or the hill. The map does not show which.", "The trail … end at the hill.",1,"终点二选一，目前不能确定是哪一个。"],
  ["The storeroom was empty all day yesterday.", "There … have been a crate in the storeroom yesterday.",2,"all day 和 empty 排除了木箱。"],
  ["All six walkers in the group carried water. Rui was one of the six.", "Rui … have carried water.",0,"Rui 是六人之一，六人都带了水。"],
  ["At least one of the two lanterns is still on. You can see a light but not which lantern it comes from.", "Both lanterns … still be on.",1,"at least one 包含一盏和两盏的可能。"],
  ["Every stamp in the album is square. This stamp is round.", "This stamp … be from the album.",2,"相册里全是方形邮票，圆形不可能来自相册。"]
];
const review=[
  ["The shelf has one jar. The jar is blue.", "The jar … be blue.",0,"只有一个罐子，且明确说它是蓝色。"],
  ["The spare key is in one of three bags. No bag is marked.", "The small bag … have the spare key.",1,"没有证据排除小包，也没法确定。"],
  ["The cave has no water anywhere in it.", "There … be a pond in the cave.",2,"no water anywhere 排除了有池塘。"],
  ["This ticket is for people in the morning class only. Lu received this ticket from the teacher.", "Lu … be in the morning class.",0,"只有上午班学生才能拿到这种票。"],
  ["One of the two guards opened the gate. The record has no names.", "The new guard … have opened the gate.",1,"不知道哪一个守门人开的门。"],
  ["The drawer held only metal coins. This coin is made of paper.", "The paper coin … be from the drawer.",2,"盒子里只有金属硬币。"],
  ["Only guests with green cards enter this room. Tao is inside the room.", "Tao … have a green card.",0,"绿卡是进入这间房的必要条件。"],
  ["The writer lives either north or south of town. The letter gives no address.", "The writer … live north of town.",1,"north 和 south 都可能，无法确定。"],
  ["No one entered the room last night. Yan was outside all night.", "Yan … have entered the room last night.",2,"no one entered 明确排除了。"],
  ["Each of the four children took a map. Ana was one of them.", "Ana … have taken a map.",0,"四个孩子人人拿了一张。"],
  ["At least one of the two puzzles is complete. Both boxes are closed.", "Both puzzles … be complete.",1,"至少一个也可能是两个。"],
  ["Everything in today's display is made of wood. This toy is made of clay.", "This toy … be part of today's display.",2,"展品全是木制的。"]
];
play({
  id:53,title:"墨锋推断扇",style:"水墨武侠",goal:"读证据，开合三折墨扇，判断一定、可能或不可能。",
  submit:"展开推断",chapters:["一条证据","条件推断","回看所有线索"],main,review,
  mount(box,[fact,line,key,note]){
    const folds=["must","might","can't"];
    let choice=-1;
    box.innerHTML=`<blockquote class="stage ink-evidence" lang="en">${e(fact)}</blockquote>
      <p class="prompt infer" lang="en">${e(line)}</p><p class="instruction">选一折扇面补进推断句。单凭证据能够确定时用 must；可能但证据不足用 might；证据排除时用 can't。</p>
      <div class="fan-wrap"><div class="fan" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="control-row folds" role="group" aria-label="推断扇面">
          ${folds.map((f,i)=>`<button type="button" lang="en" aria-pressed="false" data-fold="${i}">${e(f)}</button>`).join("")}
        </div>
      </div>`;
    const group=box.querySelector(".folds"), fan=box.querySelector(".fan");
    group.querySelectorAll("button").forEach((button,i)=>button.onclick=()=>{
      choice=i; press(group,i);
      fan.dataset.open=String(i);
      box.querySelector(".infer").textContent=line.replace("…",folds[i]);
    });
    return {answer(){
      if(choice<0) return incomplete("先点一折墨扇补全句子。");
      return choice===key ? good(note) : retry(note);
    }};
  }
});
