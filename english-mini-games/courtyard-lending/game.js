import {play, escape as e, canonical, shuffled, press, incomplete, good, retry} from "../english-playkit/game.js";
const main=[
  ["一把尺","今天还","a ruler","today"],
  ["一块橡皮","放学后还","an eraser","after school","a rubber"],
  ["一本字典","明天还","a dictionary","tomorrow"],
  ["一支蓝色马克笔","午饭时还","a blue marker","at lunch","a blue felt-tip pen"],
  ["几张纸","下课还","some paper","after class"],
  ["一把剪刀","周五还","a pair of scissors","on Friday","some scissors","the scissors"],
  ["一盒彩色铅笔","今天还","a box of colored pencils","today","a box of coloured pencils"],
  ["一把雨伞","放学后还","an umbrella","after school"],
  ["一个计算器","明天还","a calculator","tomorrow"],
  ["一个订书机","午饭时还","a stapler","at lunch"],
  ["一支铅笔","下课还","a pencil","after class"],
  ["一把小刷子","周五还","a small brush","on Friday"]
];
const review=[
  ["一支钢笔","明天还","a pen","tomorrow"],
  ["一本英语书","今天还","an English book","today"],
  ["一个笔记本","放学后还","a notebook","after school"],
  ["一支黑色马克笔","下课还","a black marker","after class","a black felt-tip pen"],
  ["几支蜡笔","周五还","some crayons","on Friday"],
  ["一卷胶带","午饭时还","a roll of tape","at lunch"],
  ["一盒粉笔","明天还","a box of chalk","tomorrow"],
  ["一张校园地图","今天还","a school map","today","a map of the school"],
  ["一个铅笔盒","放学后还","a pencil case","after school","a pencil box"],
  ["一面小镜子","下课还","a small mirror","after class"],
  ["一把卷尺","周五还","a tape measure","on Friday"],
  ["一张卡片","午饭时还","a card","at lunch"]
];
function requestForms(item){
  const phrase=canonical(item);
  return ["could i borrow ","can i borrow ","may i borrow ","could you lend me ","can you lend me ","would you lend me ",
    "could i please borrow ","can i please borrow ","may i please borrow ","could you please lend me ","can you please lend me "]
    .flatMap(base=>[base+phrase,base+phrase+" please","please "+base+phrase]);
}
play({
  id:49,title:"晴天借物篮",style:"清新简笔二维",goal:"写一张英文借物条，礼貌开口，再给便条选归还篮口。",
  submit:"递出借物条",chapters:["开口借用","常用量词","写完整借物条"],main,review,
  mount(box,[object,when,phrase,time,...aliases],i){
    const items=[phrase,...aliases];
    const times=shuffled([time,...shuffled(["today","after school","tomorrow","at lunch","after class","on Friday"].filter(t=>t!==time)).slice(0,2)]);
    let slot=-1;
    box.innerHTML=`<p class="prompt">借${e(object)}，${e(when)}。</p><p class="instruction">写一条英文借物请求，然后把便条夹到约定归还时间的篮口。</p>
    <form class="stage loan-note" autocomplete="off">
      <label>礼貌说想借的物品<input id="ask" lang="en" maxlength="145" spellcheck="false" autocapitalize="sentences" ${i<4?'placeholder="Could I borrow …?"':""}></label>
      <div class="control-row return-slots" role="group" aria-label="归还篮口">${times.map((t,j)=>`<button type="button" lang="en" data-return="${j}" aria-pressed="false">${e(t)}</button>`).join("")}</div>
      <p class="loan-stub" aria-live="polite"></p>
    </form>
    <details><summary>看词组和句型例子</summary><p lang="en">${e(phrase)} · ${e(time)}</p><p lang="en">Could I borrow a pencil?</p></details>`;
    const slots=box.querySelector(".return-slots"), stub=box.querySelector(".loan-stub");
    slots.querySelectorAll("button").forEach((button,j)=>button.onclick=()=>{
      slot=j;
      press(slots,j);
      stub.textContent="归还篮口："+times[j];
    });
    return {
      answer(){
        const ask=canonical(box.querySelector("#ask").value).replace(/,/g,"");
        if(!ask||slot<0) return incomplete("写好借物请求，再选归还篮口。");
        if(!items.some(item=>requestForms(item).includes(ask))) return retry("可以用 Could I borrow …? 或 Could you lend me …?。检查物品、冠词或量词。");
        if(times[slot]!==time) return retry("借物请求写对了。再对照英文篮口的时间和归还约定。");
        return good("同学看懂了你的请求，已把归还时间登记在借物篮上。");
      },
      complete(){ stub.textContent="借物登记生效 · " + times[slot]; stub.classList.add("stamped"); }
    };
  }
});
