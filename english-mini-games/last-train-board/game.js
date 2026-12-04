import {play, escape as e, incomplete, good, retry} from "../english-playkit/game.js";
const times = ["6:05", "6:15", "6:25", "6:35", "6:45", "6:55"];
// Each row lists departures of that line. Indices refer to the shared time axis.
const lines = [[0,2,3,5],[0,1,3,4],[1,2,4,5]];
const main = [
  ["Circle every Blue Line train before 6:30.",0,[0,2],"before 不包含 6:30。"],
  ["Circle every Red Line train after 6:20.",1,[3,4],"after 表示晚于。"],
  ["Circle every Green Line train at or after 6:25.",2,[2,4,5],"at or after 包括 6:25 本身。"],
  ["Circle every Blue Line train at or before 6:25.",0,[0,2],"at or before 包括 6:25 本身。"],
  ["Circle every Red Line train after 6:05 and before 6:45.",1,[1,3],"两个时间都不包含，取中间。"],
  ["Circle every Green Line train from 6:25 to 6:45, including both times.",2,[2,4],"including both times 要保留两个端点。"],
  ["Circle the first Blue Line train after 6:25.",0,[3],"first 只圈晚于 6:25 的第一班。"],
  ["Circle the last Red Line train before 6:40.",1,[3],"last 选在允许范围内最晚的一班。"],
  ["Circle every Green Line train except the one at 6:25.",2,[1,4,5],"except 去掉所说的那一班，其余留下。"],
  ["Circle the Blue Line and Red Line trains that leave at the same time.",[0,1],[[0,3],[0,3]],"找两条线路都发车的时间。"],
  ["Circle the Red Line and Green Line trains that leave at the same time.",[1,2],[[1,4],[1,4]],"同一列同时有两班车时，两个格都圈。"],
  ["Circle every Blue Line or Green Line train at or after 6:45.",[0,2],[[5],[4,5]],"只圈这两条线路，6:45 本身也可。"]
];
const review = [
  ["Circle every Green Line train before 6:40.",2,[1,2],"before 看早于指定时间的车。"],
  ["Circle every Blue Line train after 6:30.",0,[3,5],"只保留晚于 6:30 的蓝线车。"],
  ["Circle every Red Line train at or after 6:35.",1,[3,4],"6:35 可以圈。"],
  ["Circle every Green Line train at or before 6:45.",2,[1,2,4],"6:45 本身也要包含。"],
  ["Circle every Blue Line train after 6:10 and before 6:50.",0,[2,3],"取两个时间中间的蓝线车。"],
  ["Circle every Red Line train from 6:15 to 6:35, including both times.",1,[1,3],"从 6:15 到 6:35，含两端。"],
  ["Circle the first Green Line train after 6:15.",2,[2],"只选 6:15 之后的第一班。"],
  ["Circle the last Blue Line train before 6:55.",0,[3],"排除 6:55 本身，再找最晚一班。"],
  ["Circle every Red Line train except the one at 6:35.",1,[0,1,4],"6:35 划掉，其他红线车全圈。"],
  ["Circle the Blue Line and Green Line trains that leave at the same time.",[0,2],[[2,5],[2,5]],"同列两条指定线路都要有车。"],
  ["Circle Red Line and Green Line trains that leave at the same time before 6:40.",[1,2],[[1],[1]],"先排除 6:40 之后的车，再找重合时刻。"],
  ["Circle every Red Line or Green Line train at or before 6:25.",[1,2],[[0,1],[1,2]],"把两条指定线路的 6:25 及以前班次全部圈上。"]
];
const lineNames = ["Blue", "Red", "Green"];
play({
  id:56,title:"末班车公告板",style:"都市青春二维",goal:"读英文候车要求，在三条线路的时刻表上圈出班次。",
  submit:"核对班次",chapters:["时间前后", "端点与首末班", "两线换乘"],main,review,
  mount(box,[prompt,r,c,note]) {
    const target = new Set(Array.isArray(r) ? r.flatMap((line,i)=>c[i].map(j=>line+"-"+j)) : c.map(j=>r+"-"+j));
    const picks = new Set();
    box.innerHTML = `<p class="prompt" lang="en">${e(prompt)}</p><p class="instruction">点发车格圈起一班，再点一次取消。短横线表示没有车。</p>
      <div class="stage timetable" role="group" aria-label="三条地铁线路的时刻表">
        <span></span>${times.map(t=>`<b>${t}</b>`).join("")}
        ${lines.map((row,i)=>`<b class="line-name" lang="en">${lineNames[i]}</b>`+times.map((t,j)=>row.includes(j)
          ? `<button type="button" class="train line-${i}" data-train="${i}-${j}" aria-label="${lineNames[i]} Line ${t}" aria-pressed="false"><span aria-hidden="true">●</span></button>`
          : '<span class="no-train" aria-hidden="true">–</span>').join("")).join("")}
      </div>`;
    box.querySelectorAll(".train").forEach(button=>button.onclick=()=>{
      const key=button.dataset.train;
      if(picks.has(key)) picks.delete(key); else picks.add(key);
      button.setAttribute("aria-pressed",String(picks.has(key)));
    });
    return { answer(){
      if(!picks.size) return incomplete("先圈出至少一班车。");
      return picks.size===target.size && [...target].every(j=>picks.has(j))
        ? good("共圈出 " + target.size + " 班车。"+note) : retry(note);
    }};
  }
});
