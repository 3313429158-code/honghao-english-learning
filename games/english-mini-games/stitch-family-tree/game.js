(() => {
  "use strict";
  const key="stitch-family-tree-v1";
  const total=groups.length*8;
  const el=id=>document.getElementById(id);
  const chart=el("chart");
  const album=el("album");
  let state=restore();
  let chartKey="";
  let cards={};
  let notice="";
  let frame=0;

  function restore(){
    const fresh={active:"m0",drafts:{},done:{},pending:{}};
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved?.drafts&&saved.done&&saved.pending&&/^[mr]\d+$/.test(saved.active)&&Number(saved.active.slice(1))<total)return saved;
    }catch{}
    return fresh;
  }
  function save(){
    try{localStorage.setItem(key,JSON.stringify(state));}catch{}
  }
  function current(){
    const id=Number(state.active.slice(1));
    const variant=state.active.startsWith("r");
    const route=mission(id,variant);
    const draft=state.drafts[state.active]??={line:[route.path[0]],issue:null,showHint:false,hinted:false,wrong:false,done:false};
    const firstReady=route.group!==3||route.path.slice(0,3).every((person,i)=>draft.line[i]===person);
    return {id,variant,route,draft,firstReady};
  }
  function due(){
    const count=Object.keys(state.done).length;
    return Object.keys(state.pending).map(Number).filter(id=>state.pending[id]<=count||count===total);
  }
  function node(tag,text,cls){
    const item=document.createElement(tag);
    if(text)item.textContent=text;
    if(cls)item.className=cls;
    return item;
  }
  function button(text,cls,activity){
    const item=node("button",text,cls);
    item.type="button";
    item.onclick=activity;
    return item;
  }

  function renderTabs(group){
    el("tabs").replaceChildren(...groups.map((item,index)=>{
      const ids=Array.from({length:8},(_,i)=>index*8+i);
      const count=ids.filter(id=>state.done[id]).length;
      const tab=button("","tab",()=>go(ids.find(id=>!state.done[id])??ids[0]));
      tab.setAttribute("aria-current",String(group===index));
      tab.setAttribute("aria-label",item.name+"，已织 "+count+" 张");
      tab.append(node("b",item.name),node("span",count+"/8"));
      return tab;
    }));
  }
  function createChart(route){
    chartKey=state.active;
    cards={};
    el("people").replaceChildren(...rows.flatMap((row,generation)=>row.map(person=>{
      const name=route.roster[person];
      const sex=profile[person][0]==="f"?"女":"男";
      const personCard=button("","person",()=>stitch(person));
      personCard.dataset.person=person;
      personCard.dataset.sex=profile[person][0];
      personCard.dataset.generation=String(generation);
      personCard.setAttribute("aria-label",name+"，"+sex+"，"+["祖辈","父母辈","孩子辈"][generation]);
      const initial=node("span",name[0],"badge");
      initial.setAttribute("aria-hidden","true");
      const printed=node("span",name);
      printed.lang="en";
      personCard.append(initial,printed,node("small",sex));
      cards[person]=personCard;
      return personCard;
    })));
  }
  function render(){
    const {id,variant,route,draft,firstReady}=current();
    const group=groups[route.group];
    const count=Object.keys(state.done).length;
    if(chartKey!==state.active)createChart(route);
    const point=draft.line.at(-1);
    const hops=connections(point);
    const length=draft.line.length-1;
    const limit=route.steps.length;
    const canStitch=length<limit&&(route.group!==3||length<2||firstReady);
    el("count").textContent=count+"/"+total;
    el("album-open").classList.toggle("has-review",due().length>0);
    el("number").textContent=group.name+" · "+(variant?"回练 ":"第 ")+(route.index+1)+" 张";
    el("task").textContent=group.title;
    el("hint").disabled=draft.done;
    el("hint").setAttribute("aria-expanded",String(draft.showHint));
    el("hint").textContent=draft.showHint?"收起提示":"提示";
    el("guide").hidden=!draft.showHint;
    el("guide").textContent=group.guide;
    const chapterActive=route.group===3&&firstReady?1:0;
    el("clues").replaceChildren(...route.clues.map((clue,i)=>{
      if(i===1&&!firstReady)return node("p","第一段穿好后，新说话人的布签会展开。","quote locked");
      const box=node("div","","quote");
      box.classList.toggle("active",chapterActive===i&&!draft.done);
      box.classList.toggle("done",draft.done||(i===0&&route.group===3&&firstReady));
      const spoken=node("p",clue.text,"english");
      spoken.lang="en";
      box.append(spoken);
      if(draft.showHint)box.append(node("p",clue.zh,"translation"));
      return box;
    }));
    const status=el("status");
    status.dataset.kind=draft.done?"done":draft.issue!==null?"wrong":"";
    if(draft.done){
      const speaker=route.path[route.group===3?2:0];
      const relation=labelKinship(speaker,point);
      const english=relation?route.roster[point]+" is "+route.roster[speaker]+"'s "+relation+".":"线穿到了 "+route.roster[point]+"。";
      status.textContent=english+" "+(relation?"（"+chinese[relation]+"） ":"")
        +(state.pending[id]!==undefined?"稍后可以在布签册里换题回练。":variant?"独立回练通过，已从待回练移出。":"这张布签已织好。");
    }else if(draft.issue!==null){
      status.textContent="第 "+(draft.issue+1)+" 针要再看看。请退回到这一针之前，再按线索接。";
    }else if(route.group===3&&firstReady){
      status.textContent="第一段织好了。现在读新说话人的布签。";
    }else{
      status.textContent="按英文线索的顺序，在家谱上点名字。";
    }
    el("check").hidden=draft.done;
    el("check").disabled=length===0;
    el("undo").disabled=draft.done||length===0;
    el("next").hidden=!draft.done;
    el("next").textContent=variant||count===total?due().length?"拿回练布签":"查看布签册":"拿下一张布签";
    el("needle").textContent="线头在 "+route.roster[point];
    el("route-status").textContent=notice||"已穿 "+length+" / "+limit+" 针。";
    Object.entries(cards).forEach(([person,card])=>{
      card.disabled=draft.done;
      card.classList.toggle("here",person===point);
      card.classList.toggle("visited",draft.line.includes(person));
      card.classList.toggle("can-hop",!draft.done&&canStitch&&hops.includes(person));
      card.setAttribute("aria-pressed",String(person===point));
    });
    el("log").replaceChildren(...draft.line.flatMap((person,i)=>{
      const tag=node("span",route.roster[person],"segment");
      tag.lang="en";
      return i?[node("span","→","join"),tag]:[tag];
    }));
    renderTabs(route.group);
    schedule();
  }

  function stitch(target){
    const {route,draft,firstReady}=current();
    if(draft.done)return;
    const point=draft.line.at(-1);
    const length=draft.line.length-1;
    if(target===point){
      notice="线头已经在 "+route.roster[target]+" 这里。";
      render();
      return;
    }
    if(length===route.steps.length){
      notice="已经穿够针数，可以检查或退回一针。";
      render();
      return;
    }
    if(route.group===3&&length>=2&&!firstReady){
      notice="先核对第一段线索，再接下一段。";
      render();
      return;
    }
    if(!connections(point).includes(target)){
      notice=route.roster[point]+" 到 "+route.roster[target]+" 要经过其他家人。先点一位有绿色边框的人。";
      render();
      return;
    }
    draft.line.push(target);
    draft.issue=null;
    notice="";
    save();
    render();
  }

  function check(){
    const {id,variant,route,draft}=current();
    if(draft.done||draft.line.length<2)return;
    const wrong=draft.line.findIndex((person,i)=>person!==route.path[i]);
    if(wrong>=0){
      draft.issue=wrong-1;
      draft.wrong=true;
      notice="";
    }else if(draft.line.length<route.path.length){
      draft.issue=null;
      notice="已织的部分对得上。再穿 "+(route.path.length-draft.line.length)+" 针。";
    }else{
      draft.issue=null;
      draft.done=true;
      notice="";
      const independent=!draft.hinted&&!draft.wrong;
      if(!variant)state.done[id]=true;
      if(!independent)state.pending[id]=Object.keys(state.done).length+2;
      else if(variant)delete state.pending[id];
    }
    save();
    render();
    if(draft.done)el("next").focus({preventScroll:true});
  }

  function schedule(){
    if(frame)cancelAnimationFrame(frame);
    frame=requestAnimationFrame(draw);
  }
  function draw(){
    frame=0;
    const {draft}=current();
    const canvas=el("threads");
    const box=chart.getBoundingClientRect();
    const scale=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(box.width*scale);
    canvas.height=Math.round(box.height*scale);
    if(!box.width||!box.height)return;
    const ctx=canvas.getContext("2d");
    ctx.scale(scale,scale);
    const points=Object.fromEntries(Object.entries(cards).map(([id,card])=>{
      const r=card.getBoundingClientRect();
      return [id,{x:r.left+r.width/2-box.left,top:r.top-box.top,bottom:r.bottom-box.top,y:r.top+r.height/2-box.top}];
    }));
    function stroke(points,ink,width,dash=[]){
      ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.setLineDash(dash);
      ctx.beginPath();
      points.forEach(([x,y],i)=>i===0?ctx.moveTo(x,y):ctx.lineTo(x,y));
      ctx.stroke();
    }
    for(const [parents,offspring] of [
      [["gm","gf"],["aunt","mom"]],[["pm","pf"],["dad","uncle"]],
      [["mom","dad"],["daughter","son"]],[["aunt"],["cousinL"]],[["uncle"],["cousinR"]]
    ]){
      const first=points[parents[0]],last=points[parents.at(-1)];
      const joint=(first.x+last.x)/2;
      const children=offspring.map(id=>points[id]);
      if(parents.length===2)stroke([[first.x,first.y],[last.x,last.y]],"#a96973",2,[3,3]);
      const middle=(first.bottom+children[0].top)/2;
      stroke([[joint,parents.length>1?first.y:first.bottom],[joint,middle]],"#7b896b",1.8);
      stroke([[children[0].x,middle],[children.at(-1).x,middle]],"#7b896b",1.8);
      children.forEach(child=>stroke([[child.x,middle],[child.x,child.top]],"#7b896b",1.8));
    }
    draft.line.slice(1).forEach((id,i)=>{
      const a=points[draft.line[i]],b=points[id];
      const distance=Math.abs(a.y-b.y);
      const bend=Math.max(8,Math.min(19,distance/6));
      const color=draft.issue===i?"#a3453d":i%2===0?"#864761":"#436978";
      ctx.strokeStyle=color;ctx.lineWidth=2.8;ctx.lineCap="round";ctx.setLineDash([5,3]);
      ctx.beginPath();
      ctx.moveTo(a.x,a.y);
      ctx.quadraticCurveTo((a.x+b.x)/2-bend,(a.y+b.y)/2-bend,b.x,b.y);
      ctx.stroke();
    });
  }

  function go(id,variant=false){
    const tag=(variant?"r":"m")+id;
    if(tag===state.active&&!variant)return;
    state.active=tag;
    notice="";
    save();
    render();
    el("task").focus();
  }
  function openAlbum(){
    const {id,variant}=current();
    const finished=Object.keys(state.done).length;
    const pending=Object.keys(state.pending).length;
    const ready=due();
    el("summary").textContent="已织 "+finished+" / "+total+" 张"+(pending?"，待回练 "+pending+" 张。":"。")
      +(pending&&!ready.length?"再织新的布签就可以回练。":"");
    el("review").hidden=ready.length===0;
    el("review").textContent="换张布签回练（"+ready.length+" 张）";
    el("cards").replaceChildren(...groups.map((g,index)=>{
      const section=node("section","","group");
      section.append(node("h3",g.name));
      const stops=node("div","","stops");
      for(let i=0;i<8;i++){
        const k=index*8+i;
        const flag=state.pending[k]!==undefined?"review":state.done[k]?"done":"";
        const stop=button(String(i+1),"stop",()=>{album.close();go(k);});
        stop.dataset.state=flag;
        stop.setAttribute("aria-current",String(k===id&&!variant));
        stop.setAttribute("aria-label",g.name+"第 "+(i+1)+" 张，"+(flag==="review"?"待回练":flag==="done"?"已织好":"未织"));
        stops.append(stop);
      }
      section.append(stops);
      return section;
    }));
    album.showModal();
  }
  function beginReview(){
    const id=due()[0];
    if(id===undefined)return;
    if(album.open)album.close();
    if(state.drafts["r"+id]?.done)delete state.drafts["r"+id];
    go(id,true);
  }

  el("undo").onclick=()=>{
    const {draft}=current();
    if(draft.done||draft.line.length<2)return;
    draft.line.pop();
    draft.issue=null;
    notice="";
    save();
    render();
  };
  el("hint").onclick=()=>{
    const {draft}=current();
    if(draft.done)return;
    draft.showHint=!draft.showHint;
    if(draft.showHint)draft.hinted=true;
    save();
    render();
  };
  el("check").onclick=check;
  el("next").onclick=()=>{
    const {id,variant}=current();
    if(variant||Object.keys(state.done).length===total){
      if(due().length)beginReview();else openAlbum();
      return;
    }
    for(let offset=1;offset<total;offset++){
      const next=(id+offset)%total;
      if(!state.done[next]){
        go(next);
        return;
      }
    }
  };
  el("album-open").onclick=openAlbum;
  el("review").onclick=beginReview;
  el("help-open").onclick=()=>el("help").showModal();
  document.querySelectorAll("[data-close]").forEach(btn=>btn.onclick=()=>el(btn.dataset.close).close());
  new ResizeObserver(schedule).observe(chart);
  render();
})();
