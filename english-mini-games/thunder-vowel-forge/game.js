import {play, escape as e, press, audioControls, sound, incomplete, good, retry} from "../english-playkit/game.js";

const main = [["ship",0],["seat",1],["feel",1],["lick",0],["fit",0],["beat",1],["sleep",1],["grin",0],["chip",0],["peak",1],["meet",1],["bin",0]];
const review = [["sheep",1],["sit",0],["fill",0],["leak",1],["feet",1],["bit",0],["slip",0],["green",1],["cheap",1],["pick",0],["mitt",0],["bean",1]];
const contrasts = ["ship / sheep","sit / seat","fill / feel","lick / leak","fit / feet","bit / beat","slip / sleep","grin / green","chip / cheap","pick / peak","mitt / meet","bin / bean"];
const chambers = ["/ɪ/（短音，像 fish）","/iː/（长音，像 see）"];

play({
  id:57,title:"雷音铸鼓坊",style:"夸张神话3D",goal:"用耳朵分辨 /ɪ/ 和 /iː/，把声音送进共鸣鼓。",
  submit:"敲响选中的鼓",chapters:["辨听鼓面","对比易混音","声音铸印"],main,review,
  mount(box,[word,key],i) {
    box.innerHTML = `<p class="instruction">听单词。点一面鼓，把声音送进去，再敲鼓检查。</p>${audioControls}
      <div class="stage drums" role="group" aria-label="选择共鸣鼓">
        ${chambers.map((name,j)=>`<button type="button" data-chamber="${j}" aria-pressed="false"><span class="drumhead" aria-hidden="true"></span><strong>${e(name)}</strong></button>`).join("")}
      </div>`;
    const group=box.querySelector(".drums");
    const playback=sound(box.querySelector(".audio-controls"),word,"audio/"+word+".mp3");
    let chosen = -1;
    group.querySelectorAll("button").forEach((button,j)=>button.onclick=()=>{ chosen=j; press(group,j); });
    return {
      answer(){
        if(!playback.accessed) return incomplete("先播放单词；需要时可以看文字辅助。");
        if(chosen<0) return incomplete("听完以后，先选左鼓或右鼓。");
        return chosen===key ? good("听到的是 " + word + "，元音是 " + chambers[key] + "。")
          : retry("重听中间的元音。对照这一组易混词 " + contrasts[i] + "。");
      },
      complete(){ group.querySelector('[aria-pressed="true"]').classList.add("ringing"); playback.stop(); },
      cleanup:playback.stop
    };
  }
});
