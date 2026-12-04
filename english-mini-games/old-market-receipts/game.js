import {play, escape as e, canonical, audioControls, sound, incomplete, good, retry} from "../english-playkit/game.js";
const main = [
  ["Thirteen pears, please.",13,"pears","thirteen 是 13。"],
  ["I need thirty oranges, please.",30,"oranges","thirty 是 30。"],
  ["Could I have fourteen eggs, please?",14,"eggs","fourteen 是 14。"],
  ["Please put forty buns in the basket.",40,"buns","forty 是 40，buns 是小圆面包。"],
  ["Fifteen apples, please. Sorry, I meant fifty apples.",50,"apples","I meant 后面才是顾客改好的数量。"],
  ["I asked for sixty plums, but I only need sixteen now.",16,"plums","only need sixteen now 说的是现在要的数量。"],
  ["Seventy nuts—sorry, make that seventeen nuts.",17,"nuts","make that 表示‘改成’，留意后面的 seventeen。"],
  ["Eighteen peaches, please. Make that eighty.",80,"peaches","改单只改数量，品名仍是 peaches。"],
  ["I don't need ninety grapes. Just nineteen grapes, please.",19,"grapes","只要 just 后面的 nineteen。"],
  ["Thirty lemons, please. Actually, make that thirteen limes.",13,"limes","actually 后件数和品名都改了。"],
  ["Could I have forty rolls? Oh, I meant fourteen pears.",14,"pears","I meant 后改的是 fourteen pears。"],
  ["Fifty oranges, please. Wait, I need fifteen apples instead.",15,"apples","instead 前面是最后确认的新订单。"]
];
const review = [
  ["I would like thirty apricots, please.",30,"apricots","thirty 的重读在前，比 thirteen 少一个音节。"],
  ["Thirteen bananas, please.",13,"bananas","thirteen 最后有 -teen。"],
  ["I need forty dates, please.",40,"dates","forty 是 40。"],
  ["Fourteen rolls, please.",14,"rolls","fourteen 是 14。"],
  ["Fifty pears, please. Sorry, I meant fifteen pears.",15,"pears","听 I meant 后最后一次确认。"],
  ["I asked for sixteen eggs, but I only need sixty now.",60,"eggs","听清 now 前的 sixty。"],
  ["Seventeen cherries—sorry, make that seventy cherries.",70,"cherries","make that 后是 seventy。"],
  ["Eighty nuts, please. Make that eighteen.",18,"nuts","只改为 eighteen，仍然是 nuts。"],
  ["I don't need nineteen limes. Just ninety limes, please.",90,"limes","just 后面的是 ninety。"],
  ["Thirteen limes, please. Actually, make that thirty lemons.",30,"lemons","actually 后是 thirty lemons。"],
  ["Fourteen pears? Oh, I meant forty rolls.",40,"rolls","I meant 后是 forty rolls。"],
  ["Fifteen apples, please. Wait, I need fifty oranges instead.",50,"oranges","最后一句确认换成 fifty oranges。"]
];
const allItems=["apples","apricots","bananas","buns","cherries","dates","eggs","grapes","lemons","limes","nuts","oranges","peaches","pears","plums","rolls"];
play({
  id:52,title:"早市改单双联票",style:"古风市井手绘",goal:"听英语摊位订单，抓住 13／30 等易混数和临时改单。",
  submit:"打印双联票",chapters:["听清件数","听懂改单","数量和品名一起改"],main,review,
  mount(box,[text,count,item,note],i,variant){
    box.innerHTML=`<p class="instruction">听顾客说话，填最后确认的数量和品名。</p>${audioControls}
      <form class="stage receipt" autocomplete="off">
        <div class="field-grid"><label>件数（数字）<input id="qty" name="quantity" type="text" pattern="[0-9]+" inputmode="numeric" maxlength="3" placeholder="例如 12"></label>
        <label>品名（英文）<select id="goods" name="goods" lang="en"><option value="">Choose an item</option>${allItems.map(word=>`<option>${e(word)}</option>`).join("")}</select></label></div>
      </form>`;
    const playback=sound(box.querySelector(".audio-controls"),text,"audio/"+(variant?"r":"m")+(i+1)+".mp3");
    return {cleanup:playback.stop,complete:playback.stop,answer(){
      if(!playback.accessed) return incomplete("先听订单，或打开文字辅助再填写。");
      const qty=canonical(box.querySelector("#qty").value), goods=box.querySelector("#goods").value;
      if(!qty||!goods) return incomplete("票上要有件数和品名。");
      if(!/^\d+$/.test(qty)) return incomplete("件数请用数字填写。");
      return Number(qty)===count&&goods===item ? good("票已打印：" + count + " " + item + "。") :
        retry(Number(qty)!==count ? note : "件数对了，再听顾客最后确认的是哪种货。");
    }};
  }
});
