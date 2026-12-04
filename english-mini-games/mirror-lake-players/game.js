import {play, escape as e, shuffled, incomplete, good, retry} from "../english-playkit/game.js";

const main = [
  ["The swan follows the boat.", "the swan", "the boat", "follow"],
  ["The kite is followed by the paper bird.", "the paper bird", "the kite", "follow"],
  ["The turtle is pushed by the current.", "the current", "the turtle", "push"],
  ["The duck leads the little boat.", "the duck", "the little boat", "lead"],
  ["The heron was spotted by the fisherman.", "the fisherman", "the heron", "spot"],
  ["The fish was chased by the otter.", "the otter", "the fish", "chase"],
  ["The water carries the leaf.", "the water", "the leaf", "carry"],
  ["The small raft is pulled by the bigger boat.", "the bigger boat", "the small raft", "pull"],
  ["The bridge is lit by the lanterns.", "the lanterns", "the bridge", "light up"],
  ["The gardener waters the lotus plants.", "the gardener", "the lotus plants", "water"],
  ["The shells were collected by the children.", "the children", "the shells", "collect"],
  ["The swans are being watched by the painter.", "the painter", "the swans", "watch"]
];
const review = [
  ["The puppy follows the duck.", "the puppy", "the duck", "follow"],
  ["The lantern boat is followed by the canoe.", "the canoe", "the lantern boat", "follow"],
  ["The little raft is pushed by the wind.", "the wind", "the little raft", "push"],
  ["The larger swan leads the young swan.", "the larger swan", "the young swan", "lead"],
  ["The frog was spotted by the girl.", "the girl", "the frog", "spot"],
  ["The mouse was chased by the cat.", "the cat", "the mouse", "chase"],
  ["The river carries the branch.", "the river", "the branch", "carry"],
  ["The fishing boat is pulled by the motorboat.", "the motorboat", "the fishing boat", "pull"],
  ["The path is lit by the moon.", "the moon", "the path", "light up"],
  ["The children water the seedlings.", "the children", "the seedlings", "water"],
  ["The pebbles were collected by the artist.", "the artist", "the pebbles", "collect"],
  ["The ducks are being watched by the tourists.", "the tourists", "the ducks", "watch"]
];
play({
  id:58, title:"镜湖倒影师", style:"东方唯美3D", goal:"读懂谁做动作、谁受到动作，再导演镜湖小剧场。",
  submit:"开演", chapters:["湖边碰面", "倒影里的追逐", "夜游剧场"], main, review,
  mount(box, [sentence, actor, receiver, action]) {
    const names = shuffled([actor, receiver]);
    box.innerHTML = `<p class="prompt" lang="en">${e(sentence)}</p>
      <p class="instruction">把两张演员牌分别放到动作两边。两张牌放齐后，也可以直接互换。</p>
      <div class="stage lake" id="lake">
        <button class="role" id="actor" type="button" aria-label="动作发出者">动作发出者<strong lang="en">放一张演员牌</strong></button>
        <span class="verb" lang="en">${e(action)} →</span>
        <button class="role" id="receiver" type="button" aria-label="动作承受者">动作承受者<strong lang="en">放一张演员牌</strong></button>
      </div>
      <div class="control-row cast" role="group" aria-label="演员牌">
        ${names.map((name,i)=>`<button type="button" data-cast="${i}" lang="en" aria-pressed="false">${e(name)}</button>`).join("")}
        <button type="button" id="swap" disabled>互换</button>
      </div>`;
    const roles = [...box.querySelectorAll(".role")];
    const cast = [...box.querySelectorAll("[data-cast]")];
    const swap = box.querySelector("#swap");
    const positions = [null, null];
    let picked = null;
    function paint() {
      roles.forEach((button,i) => {
        button.lastElementChild.textContent = positions[i] ?? "放一张演员牌";
        button.lastElementChild.lang = positions[i] ? "en" : "zh-CN";
        button.setAttribute("aria-label", (i ? "动作承受者 " : "动作发出者 ") + (positions[i] ?? "空位"));
      });
      cast.forEach((button,i)=>button.setAttribute("aria-pressed",String(picked===names[i])));
      swap.disabled = positions.some(p=>!p);
    }
    cast.forEach((button,i) => button.onclick=()=>{ picked = names[i]; paint(); });
    roles.forEach((button,i)=>button.onclick=()=>{
      if (!picked) { if (positions[i]) { picked = positions[i]; paint(); } return; }
      if (positions[1-i] === picked) positions[1-i] = positions[i];
      positions[i] = picked;
      picked = null;
      paint();
    });
    swap.onclick=()=>{ [positions[0],positions[1]]=[positions[1],positions[0]]; picked=null; paint(); };
    return {
      answer() {
        if (positions.some(p=>!p)) return incomplete("先点一张演员牌，再点它的站位。");
        return positions[0] === actor && positions[1] === receiver
          ? good("动作从 " + actor + " 发向 " + receiver + "。")
          : retry(sentence.includes(" by ") ? "在这句话里，by 后面是动作的发出者。" : "在这句话里，动作动词前面的人或物发出动作。");
      },
      complete() { box.querySelector("#lake").classList.add("performed"); }
    };
  }
});
