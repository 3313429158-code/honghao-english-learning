import {play, escape as e, canonical, incomplete, good, retry} from "../english-playkit/game.js";
const main=[
  ["walk to school","ride a bike to school","以前走路去学校，现在骑车。"],
  ["draw with crayons","use colored pencils","以前用蜡笔，现在用彩铅。","use coloured pencils"],
  ["play the piano","play the drums","以前弹钢琴，现在打鼓。"],
  ["take the bus","take the subway","以前坐公交，现在坐地铁。","take the metro"],
  ["read comics","read short stories","以前读漫画，现在读短篇故事。"],
  ["pack sandwiches","bring rice for lunch","以前带三明治，现在午饭带米饭。"],
  ["watch cartoons after school","practice basketball after school","以前放学后看动画，现在练篮球。","practise basketball after school"],
  ["keep a paper diary","write a digital diary","以前写纸质日记，现在写电子日记。","keep a digital diary"],
  ["buy water in bottles","carry a water bottle","以前买瓶装水，现在随身带水瓶。"],
  ["study alone","study with a friend","以前独自学习，现在和朋友一起学。"],
  ["get up at seven","get up at six","以前七点起床，现在六点起床。","get up at 6"],
  ["feed the cat in the morning","feed the cat at night","以前早上喂猫，现在晚上喂猫。"]
];
const review=[
  ["ride a bike to school","take the bus to school","以前骑车去学校，现在坐公交。"],
  ["use colored pencils","paint with watercolors","以前用彩铅，现在画水彩。","paint with watercolours"],
  ["play the drums","play the guitar","以前打鼓，现在弹吉他。"],
  ["take the subway","walk to the library","以前坐地铁，现在走路去图书馆。","go to the library on foot"],
  ["read short stories","read science books","以前读短篇故事，现在读科学书。"],
  ["bring noodles for lunch","pack a salad","以前午饭带面，现在带沙拉。"],
  ["practice basketball after school","go swimming after school","以前放学后练篮球，现在去游泳。"],
  ["keep a digital diary","write in a notebook","以前写电子日记，现在用笔记本写。"],
  ["carry a water bottle","keep a cup at school","以前随身带水瓶，现在在学校放个杯子。"],
  ["study with a friend","study in the library","以前和朋友一起学，现在在图书馆学习。"],
  ["get up at six","get up at eight","以前六点起床，现在八点起床。","get up at 8"],
  ["feed the cat at night","feed the cat before school","以前晚上喂猫，现在上学前喂猫。"]
];
play({
  id:51,title:"翻页习惯手记",style:"笔刷线条日常",goal:"把同一人的过去和现在写成英文对页，练 used to 和一般现在时。",
  submit:"装订这一页",chapters:["日常习惯","新旧变化","自己写两页"],main,review,
  mount(box,[past,present,scene,...presentAliases],i) {
    box.innerHTML=`<p class="prompt">${e(scene)}</p><p class="instruction">用第一人称 I 写完整的两句。引用对页上的英文短语。</p>
      <form class="stage spreads" autocomplete="off">
        <label>以前 <span lang="en">${e(past)}</span>
          <input lang="en" id="past" autocapitalize="sentences" spellcheck="false" maxlength="130" ${i<4?'placeholder="I used to …"':""}></label>
        <label>现在 <span lang="en">${e(present)}</span>
          <input lang="en" id="present" autocapitalize="sentences" spellcheck="false" maxlength="130" ${i<4?'placeholder="Now I …"':""}></label>
      </form>
      <details><summary>看一个句型例子</summary><p lang="en">I used to read at night. Now I read in the morning.</p></details>`;
    return {answer(){
      const a=canonical(box.querySelector("#past").value);
      const b=canonical(box.querySelector("#present").value).replace(/,/g,"");
      if(!a||!b) return incomplete("左右页各写一句。");
      const wanted="i used to "+past;
      const presentForms=[present,...presentAliases].flatMap(phrase=>["now i "+phrase,"i "+phrase+" now","i now "+phrase,"i "+phrase]);
      if(a!==wanted) return retry("过去页用 I used to 加动词原形。检查是否引用了过去页的短语。");
      if(!presentForms.includes(b)) return retry("现在页用 I 加动词原形，可以在开头加 Now。检查时间、动作和宾语。");
      return good("used to 记录从前的习惯；第二句记录现在的习惯。");
    }};
  }
});
