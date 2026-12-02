(() => {
  "use strict";
  const key="chalk-post-v1";
  const total=chapters.length*8;
  const $=id=>document.getElementById(id);
  const log=$("log");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let progress=restore();
  let animation=null;
  let activeGroup=null;
  let previousBoard="";
  let tiles=[];

  function restore(){
    const fresh={active:"m0",drafts:{},done:{},pending:{}};
    try {
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved?.drafts&&saved.done&&saved.pending&&/^[mr]\d+$/.test(saved.active)
          &&Number(saved.active.slice(1))<total) return saved;
    }catch{}
    return fresh;
  }

  function save(){
    try{localStorage.setItem(key,JSON.stringify(progress));}catch{}
  }

  function current(){
    const key=progress.active;
    const variant=key[0]==="r";
    const board=makeBoard(Number(key.slice(1)),variant);
    progress.drafts[key]??={lines:[],usedHint:false,showHint:false,attempted:false,solved:false,result:null};
    const draft=progress.drafts[key];
    const lines=draft.lines.map(id=>board.options.find(o=>o.id===id)).filter(Boolean);
    return {board,draft,variant,lines};
  }

  function due(){
    const done=Object.keys(progress.done).length;
    return Object.keys(progress.pending).map(Number).filter(id=>progress.pending[id]<=done||done===total);
  }

  function node(tag,text,className){
    const element=document.createElement(tag);
    if(text) element.textContent=text;
    if(className) element.className=className;
    return element;
  }

  function button(text,className,action){
    const item=node("button",text,className);
    item.type="button";
    if(action) item.onclick=action;
    return item;
  }

  function entrySentence(option){
    return option.prefix+" "+option.tail+".";
  }

  function loadTiles(board){
    previousBoard=progress.active;
    tiles=board.pieces.map((piece,i)=>{
      const tile=node("div","","tile");
      tile.setAttribute("role","img");
      const description="徽章 "+ "ABCDEF"[i]+"，"+colors[piece.color].en+"，"+shapes[piece.shape]+
        "，"+marks[piece.mark].tag+(piece.id===0?"，你的目标":"");
      tile.setAttribute("aria-label",description);
      tile.classList.toggle("target",piece.id===0);
      const canvas=node("canvas");
      const flag=node("span","✓","match-flag");
      flag.setAttribute("aria-hidden","true");
      tile.append(canvas,node("span","ABCDEF"[i],"tag"),flag);
      drawBadge(canvas,piece);
      return tile;
    });
    $("board").replaceChildren(...tiles);
  }

  function renderBoard(board,result,solved=false){
    if(previousBoard!==progress.active) loadTiles(board);
    const matches=result?.matches;
    tiles.forEach((tile,i)=>{
      const found=matches?.includes(board.pieces[i].id);
      tile.classList.toggle("off",!!matches&&!found);
      tile.classList.toggle("on",!!found);
      tile.classList.toggle("delivered",!!found&&solved);
    });
    $("counter").hidden=!matches;
    if(matches) $("counter").textContent="剩 "+matches.length+" 块";
  }

  function status(result,solved,board,variant,lines){
    const title=$("result-title");
    const body=$("result-body");
    $("dispatch").classList.toggle("reading",!!animation);
    $("edit").hidden=!result||!!animation||(solved&&!matchMedia("(max-width:755px)").matches);
    $("edit").textContent=solved?"写下一封 ↓":"回到便条 ↓";
    $("echo").hidden=!animation;
    $("echo").textContent=animation?entrySentence(lines[animation.index]):"";
    if(animation){
      title.textContent="小邮差在读第 "+(animation.index+1)+" 句";
      body.textContent="读完这句，符合的徽章还剩 "+result.matches.length+" 块。";
    }else if(solved){
      title.textContent="便条送到了！";
      body.textContent=progress.pending[board.id]!==undefined?"找准了。这封便条已记入邮册，稍后换一组徽章再写。"
        :variant?"独立回练通过。这封便条已从待回练移出。":"这张便条只指向你要找的那块徽章。";
    }else if(result){
      if(result.bad!==null){
        title.textContent=result.matches.length===0?"这张便条没有找到徽章":"便条指向了别的徽章";
        body.textContent="第 "+(result.bad+1)+" 句排除了你要找的那块。回到便条改一改这句话。";
      }else{
        title.textContent="小邮差找出了 "+result.matches.length+" 块徽章";
        body.textContent="看看剩下的徽章在哪一点不同，换个说法，让小邮差只找到一块。";
      }
    }else{
      title.textContent="小邮差等着收信";
      body.textContent="它会照着你的英文便条，一句一句找。";
    }
  }

  function renderLines(lines,result,solved){
    const elements=lines.map((option,i)=>{
      const line=node("li","","line");
      const text=node("span",entrySentence(option),"script");
      text.lang="en";
      line.append(node("span",String(i+1),"n"),text);
      line.classList.toggle("reading",animation?.index===i);
      line.classList.toggle("problem",result?.bad===i&&!animation);
      if(!animation&&!solved){
        const remove=button("×","",()=>removeLine(i));
        remove.setAttribute("aria-label","删除第 "+(i+1)+" 句");
        line.append(remove);
      }
      return line;
    });
    if(!elements.length){
      const placeholder=node("li","","line empty");
      placeholder.append(node("span","1","n"),node("span","点下面的词块，写第一句。","script"));
      elements.push(placeholder);
    }
    $("lines").replaceChildren(...elements);
  }

  function renderChoices(board,draft){
    activeGroup=board.groups.includes(activeGroup)&&board.options.some(o=>o.group===activeGroup)
      ?activeGroup:board.groups[0];
    const groups=board.groups.filter(group=>board.options.some(o=>o.group===group));
    $("groups").replaceChildren(...groups.map(group=>{
      const b=button(groupInfo[group].name,"group",()=>{
        activeGroup=group;
        render();
        document.querySelector('.group[data-group="'+group+'"]')?.focus({preventScroll:true});
      });
      b.dataset.group=group;
      b.disabled=!!animation;
      b.setAttribute("aria-pressed",String(activeGroup===group));
      return b;
    }));
    $("hint-text").hidden=!draft.showHint;
    $("hint-text").textContent=groupInfo[activeGroup].help;
    const options=board.options.filter(o=>o.group===activeGroup);
    $("options").replaceChildren(...options.map(option=>{
      const b=button("","option",()=>appendLine(option.id));
      b.lang="en";
      b.dataset.option=option.id;
      b.disabled=!!animation||draft.lines.length>=board.cap||draft.lines.includes(option.id);
      b.append(node("span",option.prefix),node("span",option.tail+"."));
      return b;
    }));
  }

  function render(){
    const {board,draft,variant,lines}=current();
    const chapter=chapters[board.chapter];
    const result=animation||draft.result;
    const done=Object.keys(progress.done).length;
    $("total").textContent=done+"/"+total;
    $("log-open").classList.toggle("has-review",due().length>0);
    $("stage").textContent=chapter.name+" · "+(variant?"回练 ":"第 ")+(board.level+1)+" 封";
    $("board-title").textContent=chapter.title;
    $("subject").textContent=board.subject;
    const requirement=board.required==="location"?"至少写一句位置线索"
      :board.required==="negative"?"至少用一句否定描述":"从颜色、形状或图案说起";
    $("requirement").textContent=board.chapter===0?"用两句线索讲清楚":requirement;
    $("line-count").textContent=lines.length+" / "+board.cap+" 句";
    $("hint").disabled=!!animation||draft.solved;
    $("hint").setAttribute("aria-pressed",String(draft.showHint));
    $("hint").textContent=draft.showHint?"收起提示":"词句提示";
    $("composer").hidden=draft.solved;
    $("run").hidden=draft.solved;
    $("run").disabled=lines.length===0;
    $("run").textContent=animation?"停止试读":"发给小邮差";
    $("next").hidden=!draft.solved;
    $("next").textContent=variant||done===total ? due().length?"继续变式回练":"查看任务邮册":"写下一封";
    renderBoard(board,result,draft.solved);
    status(result,draft.solved,board,variant,lines);
    renderLines(lines,result,draft.solved);
    if(!draft.solved) renderChoices(board,draft);
  }

  function appendLine(id){
    const {board,draft}=current();
    if(animation||draft.solved||draft.lines.length>=board.cap||draft.lines.includes(id))return;
    draft.lines.push(id);
    draft.result=null;
    save();
    render();
    if(draft.lines.length===board.cap) $("run").focus({preventScroll:true});
    else document.querySelector('.group[aria-pressed="true"]')?.focus({preventScroll:true});
  }

  function removeLine(i){
    const {draft}=current();
    if(animation||draft.solved)return;
    draft.lines.splice(i,1);
    draft.result=null;
    save();
    render();
    document.querySelector('.group[aria-pressed="true"]')?.focus({preventScroll:true});
  }

  const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));

  async function dispatch(){
    if(animation){
      animation=null;
      render();
      return;
    }
    const {board,draft,variant,lines}=current();
    if(draft.solved||!lines.length)return;
    if(board.required&&!lines.some(option=>option.tag===board.required)){
      draft.attempted=true;
      save();
      $("dispatch").classList.remove("reading");
      $("result-title").textContent=board.required==="location"?"便条还缺一句位置线索":"便条还缺一句否定描述";
      $("result-body").textContent=board.required==="location"?"选「第几排」「第几列」或「相邻位置」来加一句。":"选「否定」，用 not 或 no 加一句线索。";
      return;
    }
    const ticket={index:0,matches:board.pieces.map(p=>p.id),bad:null};
    animation=ticket;
    if(matchMedia("(max-width:755px)").matches) $("board-title").focus();
    let candidates=board.pieces;
    for(const [index,option] of lines.entries()){
      if(ticket!==animation)return;
      candidates=candidates.filter(option.test);
      ticket.index=index;
      ticket.matches=candidates.map(p=>p.id);
      render();
      await delay(reduced.matches?60:530);
    }
    if(ticket!==animation)return;
    const badLine=lines.findIndex(option=>!option.test(board.target));
    animation=null;
    draft.result={matches:ticket.matches,bad:badLine<0?null:badLine};
    if(badLine===-1&&candidates.length===1){
      draft.solved=true;
      const independent=!draft.usedHint&&!draft.attempted;
      if(!variant)progress.done[board.id]=true;
      if(!independent)progress.pending[board.id]=Object.keys(progress.done).length+2;
      else if(variant)delete progress.pending[board.id];
    }else{
      draft.attempted=true;
    }
    save();
    render();
    if(draft.solved&&!matchMedia("(max-width:755px)").matches) $("next").focus({preventScroll:true});
  }

  function go(id,variant=false){
    animation=null;
    progress.active=(variant?"r":"m")+id;
    activeGroup=null;
    save();
    render();
    $("board-title").focus();
  }

  function openLog(){
    const {board,variant}=current();
    const done=Object.keys(progress.done).length;
    const pending=Object.keys(progress.pending).length;
    const reviewable=due();
    $("summary").textContent="已送出 "+done+" / "+total+" 封"
      +(pending?"，待回练 "+pending+" 封。":"。")
      +(pending&&!reviewable.length?"再完成新的任务，就能解锁变式。":"");
    $("review").hidden=reviewable.length===0;
    $("review").textContent="换一组徽章回练（"+reviewable.length+" 封）";
    $("chapters").replaceChildren(...chapters.map((chapter,c)=>{
      const section=node("section","","chapter");
      const title=node("h3",chapter.name);
      title.append(node("span",chapter.focus));
      const stops=node("div","","stops");
      for(let i=0;i<8;i++){
        const id=c*8+i;
        const pending=progress.pending[id]!==undefined;
        const status=pending?"待回练":progress.done[id]?"已送出":"未送出";
        const stop=button(String(i+1),pending?"state-later":progress.done[id]?"state-done":"",()=>{
          log.close();
          go(id);
        });
        stop.setAttribute("aria-label",chapter.name+"第 "+(i+1)+" 封，"+status);
        stop.setAttribute("aria-current",String(id===board.id&&!variant));
        stops.append(stop);
      }
      section.append(title,stops);
      return section;
    }));
    log.showModal();
  }

  function review(){
    const id=due()[0];
    if(id===undefined)return;
    if(log.open)log.close();
    if(progress.drafts["r"+id]?.solved)delete progress.drafts["r"+id];
    go(id,true);
  }

  $("run").onclick=dispatch;
  $("next").onclick=()=>{
    const {board,variant}=current();
    if(variant||Object.keys(progress.done).length===total){
      if(due().length)review();else openLog();
      return;
    }
    for(let step=1;step<total;step++){
      const id=(board.id+step)%total;
      if(!progress.done[id]){
        go(id);
        return;
      }
    }
  };
  $("hint").onclick=()=>{
    const {draft}=current();
    if(animation||draft.solved)return;
    draft.showHint=!draft.showHint;
    if(draft.showHint)draft.usedHint=true;
    save();
    render();
  };
  $("edit").onclick=()=>{
    const {draft}=current();
    if(draft.solved) $("next").click();
    else $("letter-title").focus();
  };
  $("log-open").onclick=openLog;
  $("review").onclick=review;
  $("help-open").onclick=()=>$("help").showModal();
  document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$(b.dataset.close).close());
  render();
})();
