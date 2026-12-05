import {play, escape as e, incomplete, good, retry} from "../english-playkit/game.js";
const main=[
  ["Crane count","There was one crane on Monday. By Tuesday, the count had risen to three. It stayed at three on Wednesday and fell to two on Thursday.",[1,3,3,2],"rose to three 的终点是 3，stayed at three 要画平。"],
  ["Seedling count","We saw two seedlings on Monday. There were two more on Tuesday. One dried up on Wednesday. There was no change on Thursday.",[2,4,3,3],"two more 要在 2 的基础上加 2，one dried up 再减 1。"],
  ["Water level","The water was at level four on Monday. It fell by two on Tuesday, then rose by one on Wednesday and fell to zero on Thursday.",[4,2,3,0],"fell by two 是下降 2，fell to zero 是下降到 0。"],
  ["Frog count","On Monday we saw two frogs. The count doubled on Tuesday, dropped to one on Wednesday and stayed there on Thursday.",[2,4,1,1],"doubled 是变成两倍，dropped to one 是降到 1。"],
  ["Dragonfly count","On Monday and Tuesday we saw four dragonflies each day. We saw one fewer on Wednesday and two fewer than Wednesday on Thursday.",[4,4,3,1],"Thursday 要比 Wednesday 少 2。"],
  ["Cloud count","There were no clouds on Monday. Three appeared on Tuesday. Half of Wednesday's four clouds were still there on Thursday.",[0,3,4,2],"no clouds 是 0，half of four 是 2。"],
  ["Duck count","There were five ducks on Monday. Two left on Tuesday, one came back on Wednesday, and the count was the same on Thursday as it was on Monday.",[5,3,4,5],"Thursday 和 Monday 一样，回到 5。"],
  ["Morning baskets","We filled three baskets on Monday. Tuesday's count was one less than Monday's. On Wednesday and Thursday we filled two more each day than on Tuesday.",[3,2,4,4],"Wednesday 和 Thursday 各比 Tuesday 多 2。"],
  ["Puddle count","There were four puddles on Monday and three the next day. Wednesday had the fewest, with just one. By Thursday there were as many as on Tuesday.",[4,3,1,3],"the next day 是 Tuesday，Thursday 和它一样。"],
  ["Flowers on the path","There were two flowers on Monday. The count went up by one each day until Thursday.",[2,3,4,5],"each day 指每天都比前一天多 1。"],
  ["Market baskets","The count fell from five on Monday to two on Tuesday. On Wednesday we had the same number as Tuesday. On Thursday it went back up to five.",[5,2,2,5],"fell from five to two 给出起点与终点。"],
  ["Birds near the bridge","There was one bird on Monday and five on Tuesday. Wednesday's count was between those two counts: three. There were two fewer on Thursday than on Wednesday.",[1,5,3,1],"two fewer than on Wednesday 是用周三的 3 减 2。"]
];
const review=[
  ["Bee count","We counted two bees on Monday. The count rose to four on Tuesday, stayed at four on Wednesday, and fell to one on Thursday.",[2,4,4,1],"rose to 后是新数，stayed at 表示不变。"],
  ["Sprout count","There was one sprout on Monday. Two more appeared on Tuesday. One dried up on Wednesday. The number did not change on Thursday.",[1,3,2,2],"two more 加 2，one dried up 减 1。"],
  ["Pond level","The pond was at level five on Monday. It fell by two on Tuesday, rose by one on Wednesday, and fell to one on Thursday.",[5,3,4,1],"by 表示变化量，to 表示新高度。"],
  ["Water bird count","We saw one water bird on Monday. The count doubled on Tuesday, fell to zero on Wednesday, and stayed there on Thursday.",[1,2,0,0],"doubled 把 1 变成 2，stayed there 表示仍在 0。"],
  ["Snail count","We found five snails each day on Monday and Tuesday. Wednesday had one fewer. Thursday had two fewer than Wednesday.",[5,5,4,2],"先找 Wednesday 的 4，再减 2。"],
  ["Wind sock count","There were no wind socks on Monday. One went up on Tuesday. Half of Wednesday's two wind socks stayed up on Thursday.",[0,1,2,1],"half of two 是 1。"],
  ["Goose count","Four geese came on Monday. One left on Tuesday and two more left on Wednesday. Thursday's count was the same as Monday's.",[4,3,1,4],"Thursday 的参照日是 Monday。"],
  ["Berry baskets","We filled four baskets on Monday. Tuesday had one fewer than Monday. Wednesday and Thursday each had one more than Tuesday.",[4,3,4,4],"each 的两个比较都以 Tuesday 为参照。"],
  ["Footprints","There were five footprints on Monday and four the next day. Wednesday had just two. Thursday had as many as on Tuesday.",[5,4,2,4],"Thursday 和 Tuesday 相同。"],
  ["Herons","There were five herons on Monday. The count went down by one each day until Thursday.",[5,4,3,2],"每天在前一天的基础上减 1。"],
  ["Wooden signs","There were four signs on Monday, but the count fell to one on Tuesday. It stayed the same on Wednesday, then rose back to four on Thursday.",[4,1,1,4],"先降到 1，保持一天，再回到 4。"],
  ["Water lilies","There were two water lilies on Monday and five on Tuesday. Wednesday's count was between those two counts: four. Thursday had two fewer than Wednesday.",[2,5,4,2],"Thursday 的 2 是由 Wednesday 的 4 减去 2。"]
];
const days=["Mon","Tue","Wed","Thu"];
play({
  id:54,title:"稻埂观察志",style:"乡野国画",goal:"读英文观察日记，用四个测点画出一周里的变化。",
  submit:"登记折线图",chapters:["懂升降","找参照日","读多步变化"],main,review,
  mount(box,[name,story,target,note]){
    const points=[null,null,null,null];
    box.innerHTML=`<p class="prompt" lang="en">${e(name)}</p><p lang="en">${e(story)}</p><p class="instruction">在每天那一列点一个数。选满四天，观察折线走势。</p>
    <div class="stage graph" role="group" aria-label="观察记录折线图">
      <canvas aria-hidden="true"></canvas>
      <div class="plot-cells">
      ${[5,4,3,2,1,0].map(y=>`<span>${y}</span>`+days.map((day,x)=>`<button data-x="${x}" data-y="${y}" aria-label="${day} ${y}" aria-pressed="false" type="button"><span aria-hidden="true"></span></button>`).join("")).join("")}
      <span></span>${days.map(day=>`<strong lang="en">${day}</strong>`).join("")}
      </div>
    </div>`;
    const graph=box.querySelector(".graph"), canvas=graph.querySelector("canvas"), buttons=[...box.querySelectorAll("[data-x]")];
    function draw(){
      const rect=canvas.getBoundingClientRect();
      if(!rect.width || !rect.height) return;
      const scale=window.devicePixelRatio||1;
      canvas.width=Math.ceil(rect.width*scale); canvas.height=Math.ceil(rect.height*scale);
      const ctx=canvas.getContext("2d");
      ctx.scale(scale,scale);
      ctx.lineWidth=3;
      ctx.strokeStyle=getComputedStyle(graph).getPropertyValue("--accent").trim();
      points.forEach((y,x)=>{
        if(y===null) return;
        const button=buttons.find(b=>Number(b.dataset.x)===x && Number(b.dataset.y)===y);
        const cell=button.getBoundingClientRect();
        const coords=[cell.x-rect.x+cell.width/2,cell.y-rect.y+cell.height/2];
        if(x===0||points[x-1]===null) ctx.moveTo(...coords);
        else ctx.lineTo(...coords);
      });
      ctx.stroke();
    }
    const observer=new ResizeObserver(draw);
    observer.observe(graph);
    buttons.forEach(button=>button.onclick=()=>{
      const {x,y}=button.dataset;
      points[Number(x)]=Number(y);
      buttons.filter(b=>b.dataset.x===x).forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
      draw();
    });
    return {
      cleanup(){ observer.disconnect(); },
      answer(){
        if(points.some(p=>p===null)) return incomplete("四天各要有一个测点。");
        return target.every((y,x)=>y===points[x]) ? good(note) : retry(note);
      }
    };
  }
});
