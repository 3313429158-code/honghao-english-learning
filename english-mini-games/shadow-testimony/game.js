import {play, escape as e, shuffled, press, incomplete, good, retry} from "../english-playkit/game.js";
// Evidence is authoritative; exactly one phrase in each recorded statement needs replacement.
const main = [
  ["At dawn, the back door was locked. The front door stood open.", "The front door| was |locked| at dawn.",2,"open",["closed","missing"],"front door 对应 stood open。"],
  ["Maya found the keys under a wooden stool, next to the cupboard.", "Maya found |the keys| inside| the cupboard.",2,"next to",["far from","above"],"钥匙在凳子下，位置是 next to the cupboard。"],
  ["The guard saw the owl land before the bell rang.", "The owl| landed |after| the bell rang.",2,"before",["long after","well after"],"land before the bell rang 是先落地再响铃。"],
  ["The lamp had two new batteries. It stopped working because the switch was broken.", "The lamp stopped working |because |the batteries were flat|.",2,"the switch was broken",["the bulb was missing","the room was cold"],"because 后明确交代了停灯的原因。"],
  ["Rosa brought exactly three notebooks. The other two belonged to Ava.", "Rosa| brought |five| notebooks.",2,"three",["one","two"],"exactly three 是不多不少三本。"],
  ["Leo heard a noise, but he did not see where it came from.", "Leo| heard a noise and |saw where it came from|.",2,"did not see where it came from",["followed the sound","saw a shadow move"],"but he did not see 表示他没有看到声音的来源。"],
  ["No one entered the attic after lunch. Two children had visited before lunch.", "Two children| entered the attic |after lunch|.",2,"before lunch",["at lunchtime","in the evening"],"第一个句子排除了午饭后，第二句交代了午饭前。"],
  ["The cat wore a blue ribbon. The dog wore a red ribbon.", "The dog| wore a |blue| ribbon.",2,"red",["green","yellow"],"blue 是猫的丝带，狗戴的是 red。"],
  ["Only Hana took a photo. Ben was there, but he left his camera at home.", "Only |Ben| took a photo|.",1,"Hana",["Ben and Hana","a visitor"],"only Hana 说明拍照的是 Hana。"],
  ["The note said the parcel might arrive on Friday; the delivery day was not confirmed.", "The parcel |will definitely arrive| on Friday|.",1,"might arrive",["cannot arrive","has already arrived"],"might 是有可能，日期没有确定。"],
  ["The footprints stopped at the shed and did not reach the pond.", "The footprints |reached the pond| before fading away|.",1,"stopped at the shed",["went past the pond","began in the pond"],"从 stopped at the shed 可以确定脚印的终点。"],
  ["Nobody touched the vase except Omar.", "Omar| was |one of several people| who touched the vase.",2,"the only person",["the last person","the first visitor"],"nobody…except Omar 说明他是唯一碰过花瓶的人。"]
];
const review = [
  ["The red gate stayed closed. The green gate was open all day.", "The green gate| stayed |closed| all day.",2,"open",["locked","painted"],"green gate was open all day。"],
  ["Ivy found her bag beside the bench, not beneath it.", "Ivy found |her bag| beneath| the bench.",2,"beside",["behind","far from"],"beside 是在旁边。"],
  ["The wind stopped before the candle went out.", "The wind| stopped |after| the candle went out.",2,"before",["well after","long after"],"before 指蜡烛熄灭之前。"],
  ["The cart could not move because one wheel was missing. The handle was fine.", "The cart could not move |because |the handle was broken|.",2,"one wheel was missing",["the path was too wet","the box was too heavy"],"无法移动的原因是少了一个轮子。"],
  ["Ella drew exactly four stars. Her friend drew two more.", "Ella| drew |six| stars.",2,"four",["two","three"],"题目问 Ella 的数量，不能把两人的相加。"],
  ["Kai saw the tower but did not hear the clock strike.", "Kai| saw the tower and |heard the clock strike|.",2,"did not hear the clock strike",["rang the clock himself","checked the time"],"did not hear 否定了听见钟响。"],
  ["The light was on before midnight. Nobody saw it on after midnight.", "The light| was on |after midnight|.",2,"before midnight",["at sunrise","at noon"],"before midnight 是午夜之前。"],
  ["The cup was black. The plate next to it was white.", "The plate| was |black|.",2,"white",["blue","gray"],"black 描述杯子，plate 对应 white。"],
  ["Only Theo wrote a letter. Jo drew a picture instead.", "Only |Jo| wrote a letter|.",1,"Theo",["Theo and Jo","a stranger"],"Jo 画了画，写信的是 Theo。"],
  ["The note says it may rain tonight. No one is sure.", "It |will definitely rain| tonight|.",1,"may rain",["cannot rain","has already rained"],"may 指有可能，语气不确定。"],
  ["The stream ended in the garden and never reached the road.", "The stream |ended at the road|.",1,"ended in the garden",["began on the road","ended in the barn"],"ended in the garden 说明结束的位置。"],
  ["No one opened the window except Nina.", "Nina| was |one of several people| who opened the window.",2,"the only person",["the first person","the last person"],"except Nina 表示除 Nina 外没人开窗。"]
];
play({
  id:55,title:"怪影口供修补室",style:"素描怪诞志怪",goal:"对照英文原始记录，擦掉口供里唯一写错的一段。",
  submit:"交回档案",chapters:["核对现场","找出矛盾","辨清确定性"],main,review,
  mount(box,[fact,line,key,word,distractors,note]) {
    const bits=line.split("|");
    const choices=shuffled([word,...distractors]);
    box.innerHTML=`<blockquote class="case-fact stage" lang="en">${e(fact)}</blockquote>
      <p class="instruction">先点口供里写错的一段，再选替换条试印。</p>
      <div class="statement" role="group" aria-label="口供">
        ${bits.map((s,i)=>s.trim().replace(/[^a-z]/gi,"") ? `<button type="button" data-bit="${i}" lang="en" aria-pressed="false">${e(s.trim())}</button>` : `<span>${e(s.trim())}</span>`).join("")}
      </div>
      <div class="control-row replacements" role="group" aria-label="替换条">
        ${choices.map((s,i)=>`<button type="button" data-fix="${i}" lang="en" aria-pressed="false" disabled>${e(s)}</button>`).join("")}
      </div><p class="proof" lang="en" aria-live="polite"></p>`;
    let bit=-1, replacement=-1;
    const statement=box.querySelector(".statement"), fixes=box.querySelector(".replacements");
    const fixButtons=[...fixes.querySelectorAll("button")];
    statement.querySelectorAll("button").forEach(button=>button.onclick=()=>{
      bit=Number(button.dataset.bit);
      statement.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      fixButtons.forEach(b=>b.disabled=false);
      if(replacement>=0) proof();
    });
    function proof(){
      const copy = [...bits];
      copy[bit] = choices[replacement];
      box.querySelector(".proof").textContent = copy.join(" ").trim().replace(/\s+([.,!?])/g,"$1").replace(/\s+/g," ");
    }
    fixButtons.forEach((button,i)=>button.onclick=()=>{replacement=i; press(fixes,i); proof();});
    return {answer(){
      if(bit<0 || replacement<0) return incomplete("请选择要擦掉的句段及替换条。");
      return bit===key && choices[replacement]===word ? good(note) : retry(note);
    }};
  }
});
