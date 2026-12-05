import {play, escape as e, shuffled, press, incomplete, good, retry} from "../english-playkit/game.js";
import {main, review} from "./questions.js";

const negativeForms = {
  is:"isn't", are:"aren't", was:"wasn't", were:"weren't",
  do:"don't", does:"doesn't", did:"didn't", can:"can't",
  will:"won't", should:"shouldn't", could:"couldn't",
  has:"hasn't", have:"haven't", had:"hadn't"
};
const chapterVerbs = [
  ["is", "are", "was", "were"],
  ["do", "does", "did", "is"],
  ["can", "will", "should", "could"],
  ["has", "have", "had", "does"]
];

function group(id, heading, options) {
  return `<fieldset class="strip-field"><legend>${heading}</legend>
    <div id="${id}" class="strip-options">${options.map(([value,label]) =>
      `<button type="button" data-value="${e(value)}" aria-pressed="false" ${id==="polarity"?"":'lang="en"'}>${e(label)}</button>`
    ).join("")}</div></fieldset>`;
}

play({
  id:48, title:"纸鹤回声亭", style:"极简线描", goal:"读前半句，给纸鹤折出完整的反意疑问句。",
  chapters:["亭下问候 · be 动词","石桥来客 · 一般时态","沿河传话 · 情态动词","纸鹤来信 · 完成时与 never"],
  submit:"放飞纸鹤", main, review,
  mount(box, [sentence, verb, negative, pronoun, explanation], index) {
    const verbs=shuffled(chapterVerbs[Math.floor(index/6)]);
    const nouns=shuffled([pronoun,...shuffled(["you","he","she","it","we","they"].filter(p=>p!==pronoun)).slice(0,3)]);
    const picked={helper:null, polarity:null, pronoun:null};
    const choices = [
      ["helper","定回声词",verbs.map(a=>[a,a])],
      ["polarity","翻纸面",[["positive","肯定"],["negative","否定"]]],
      ["pronoun","折代词尾",nouns.map(a=>[a,a])]
    ];
    box.innerHTML=`<p class="instruction">选句尾要用的词、肯定或否定，再选代词。纸鹤上的英语会随折法改变。</p>
      <div class="crane-board">
        <div class="stage crane-paper">
          <div class="crane" aria-hidden="true"><i class="wing-top"></i><i class="wing-bottom"></i><i class="neck"></i><i class="body"></i><i class="tail"></i></div>
          <p class="prompt crane-sentence" lang="en">${e(sentence)}, <span id="composed-tag">…?</span></p>
          <p class="crane-state" id="crane-state" aria-live="polite">纸鹤等你折好</p>
        </div>
        <div class="fold-tools">${choices.map(args=>group(...args)).join("")}</div>
      </div>
      <details class="fold-help"><summary>看折纸规则和例句</summary>
        <p>一般用肯定句接否定尾、否定句接肯定尾。前半句已有 be 动词、助动词或情态动词，句尾沿用相应的词；一般现在时、一般过去时的实义动词分别借 do / does 或 did。句尾主语用相应代词。</p>
        <p lang="en">It is sunny, isn't it? You don't live here, do you?</p></details>`;
    const figure=box.querySelector(".crane"), tag=box.querySelector("#composed-tag"), state=box.querySelector("#crane-state");
    function fold() {
      const {helper,polarity,pronoun:who}=picked;
      const actual=polarity==="negative"?negativeForms[helper]:helper;
      tag.textContent=(actual??"…")+" "+(who??"…")+"?";
      figure.dataset.folds=String(Object.values(picked).filter(Boolean).length);
      if(helper&&polarity&&who) state.textContent="三折齐了，检查后放飞";
    }
    for(const [key] of choices){
      const area=box.querySelector("#"+key);
      [...area.querySelectorAll("button")].forEach((button,i)=>button.onclick=()=>{
        picked[key]=button.dataset.value;
        press(area,i);
        fold();
      });
    }
    return {
      answer() {
        const {helper,polarity,pronoun:who}=picked;
        if(!helper||!polarity||!who) return incomplete("三折都选好，才能放飞纸鹤。");
        if((polarity==="negative")!==negative) {
          return retry(negative ? "前半句是肯定的，句尾要用否定。这一折翻过来。" :
            /\bnever\b/.test(sentence) ? "never 已经让前半句带否定，句尾要用肯定。" : "前半句已经有否定，句尾要用肯定。");
        }
        if(helper!==verb) {
          const verbHint = ["do","does","did"].includes(verb)
            ? "看时态和主语，判断这里借 do、does 还是 did。"
            : "在前半句找 be 动词、助动词或情态动词，把相应的词沿用到尾巴。";
          return retry(verbHint);
        }
        if(who!==pronoun) return retry("再找前半句的主语。纸鹤尾巴上的代词必须指向同一个人或事物。");
        const full=sentence+", "+(negative?negativeForms[verb]:verb)+" "+pronoun+"?";
        return good(full+" "+explanation);
      },
      complete() {
        figure.classList.add("airborne");
        state.textContent="纸鹤已带着问句飞到对岸";
      }
    };
  }
});
