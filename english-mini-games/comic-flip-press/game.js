import {play, escape as e, shuffled, incomplete, good, retry} from "../english-playkit/game.js";
const main = [
  ["bat","A bat flew out of the cave.","He hit the ball with a bat.","a flying animal","a stick used in a game","a hat","a cave"],
  ["bark","The tree's bark felt rough.","The dog began to bark.","the outside of a tree","to make a dog's sound","to make a bird's sound","a leaf"],
  ["light","I can pick up this light bag.","Please turn on the light.","not heavy","something that helps you see","a bright color","a bag"],
  ["park","Let's have a picnic in the park.","You can park your car next to mine.","a public garden","to leave a vehicle in a place","to drive very fast","a table for lunch"],
  ["ring","She wears a silver ring.","Ring the bell once, please.","jewelry worn on a finger","to make a bell sound","a clock","to open a door"],
  ["watch","My watch says it is nine.","Watch the puppy jump.","a small clock you wear","to look at something for a while","a broken clock","to go to sleep"],
  ["left","Turn left at the bakery.","I left my umbrella on the bus.","the opposite of right","went away without taking something","walked back","the opposite of up"],
  ["wave","A big wave reached the shore.","Wave to Grandpa as he leaves.","a moving ridge of water","to move your hand in greeting","a drop of rain","to shake your head"],
  ["match","The football match starts at two.","Use a match to light the candle.","a sports game","a small stick that makes fire","a player's shirt","an electric lamp"],
  ["spring","We plant flowers in spring.","A metal spring pushes this button back up.","the season after winter","a coil that stretches or bounces back","a kind of flower","a metal door"],
  ["train","The train arrives at noon.","I train twice a week for the race.","a vehicle that travels on tracks","to practice and get better","a bicycle","to pay for a ticket"],
  ["seal","A seal swam near our boat.","Seal the envelope before you post it.","a sea animal","to close something tightly","a kind of boat","to write an address"]
];
const variations=[
  ["We saw a bat hanging upside down.","Bring your own bat to baseball practice."],
  ["In winter the bark of this tree turns pale.","Our dogs bark when someone knocks."],
  ["The jacket is light enough to carry all day.","We need a light to read in this tent."],
  ["Children play in the park after school.","Please park the van outside the shop."],
  ["I found a gold ring under the chair.","Ring the doorbell so I know you are here."],
  ["Dad looked at his watch and hurried off.","Let's watch the birds by the pond."],
  ["The first shop on the left sells flowers.","She left the keys in the kitchen."],
  ["A wave knocked sand off the rocks.","Wave goodbye when the bus pulls away."],
  ["Our team won the tennis match.","Strike a match to start the campfire."],
  ["The weather usually gets warmer in spring.","There is a spring inside this pen."],
  ["The train stopped at the next station.","They train every morning for the marathon."],
  ["The baby seal rested on a rock.","Seal the bag so the bread stays fresh."]
];
const review=main.map(([word,,,a,b,c,d],i)=>[word,variations[i][1],variations[i][0],b,a,c,d]);
play({
  id:50,title:"笑料翻面厂",style:"夸张喜剧手绘",goal:"给同一个英文词做双面漫画牌，读上下文判断它在两句里的意思。",
  submit:"压印双面牌",chapters:["物品与动物","动作与物品","更多一词多义"],main,review,
  mount(box,[word,a,b,x,y,d1,d2]){
    const values=shuffled([x,y,d1,d2]);
    const picks=[null,null];
    let face=0;
    box.innerHTML=`<p class="instruction">正反面用同一个词。读每一面的句子，各装一张释义条。</p>
      <div class="stage flip-press"><div class="flip-card">
        <b id="comic-word" lang="en">${e(word)}</b><span id="face-label"></span><p id="comic-line" lang="en"></p>
      </div><button type="button" id="flip-face">翻到另一面</button></div>
      <div class="sense-tray" role="group" aria-label="释义条">${values.map((v,i)=>`<button type="button" data-sense="${i}" lang="en" aria-pressed="false">${e(v)}</button>`).join("")}</div>`;
    const card=box.querySelector(".flip-card"), label=box.querySelector("#face-label");
    const buttons=[...box.querySelectorAll("[data-sense]")];
    function paint(){
      label.textContent=(face?"反面":"正面")+" · "+picks.filter(Boolean).length+" / 2";
      box.querySelector("#comic-line").textContent=[a,b][face];
      card.dataset.face=String(face);
      buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(values[i]===picks[face])));
    }
    box.querySelector("#flip-face").onclick=()=>{face=1-face; paint();};
    buttons.forEach((button,i)=>button.onclick=()=>{picks[face]=values[i]; paint();});
    paint();
    return {answer(){
      if(picks.some(p=>p===null)) return incomplete("正面和反面都要装一张释义条。");
      if(picks[0]===x&&picks[1]===y) return good(word+" 在正面是 "+x+"，在反面是 "+y+"。");
      return retry((picks[0]===x?"反面":"正面")+"的释义需要调整。看这个词在句中是物品、动作还是描述。");
    }};
  }
});
