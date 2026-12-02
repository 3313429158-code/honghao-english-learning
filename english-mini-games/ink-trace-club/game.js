(() => {
  "use strict";
  const storeKey="ink-trace-club-v1";
  const total=chapters.length*8;
  const el=id=>document.getElementById(id);
  const passage=el("passage");
  const page=el("trails").parentElement;
  const album=el("album");
  let state=load();
  let rendered="";
  let words={};
  let order={};
  let frame=0;
  let dragged=null;

  function load(){
    const fresh={active:"m0",drafts:{},done:{},pending:{}};
    try {
      const previous=JSON.parse(localStorage.getItem(storeKey));
      if(previous?.drafts&&previous.done&&previous.pending&&/^[mr]\d+$/.test(previous.active)
          &&Number(previous.active.slice(1))<total) return previous;
    } catch {}
    return fresh;
  }

  function save(){
    try { localStorage.setItem(storeKey,JSON.stringify(state)); } catch {}
  }

  function current(){
    const id=Number(state.active.slice(1));
    const variant=state.active[0]==="r";
    const article=getArticle(id,variant);
    const draft=state.drafts[state.active]??={links:{},picked:null,miss:null,wrong:false,hint:false,showHint:false,done:false};
    return {id,variant,article,draft};
  }

  function ready(){
    const done=Object.keys(state.done).length;
    return Object.keys(state.pending).map(Number).filter(id=>state.pending[id]<=done||done===total);
  }

  function node(tag,text,cls){
    const element=document.createElement(tag);
    if(text)element.textContent=text;
    if(cls)element.className=cls;
    return element;
  }

  function button(text,cls,action){
    const item=node("button",text,cls);
    item.type="button";
    item.onclick=action;
    return item;
  }

  function loadPassage(article){
    rendered=state.active;
    words={};
    order={};
    let cursor=0;
    passage.replaceChildren(...article.lines.map(line=>{
      const row=node("p","","sentence");
      for(const token of line){
        if(!token.code){
          row.append(token.text);
          continue;
        }
        const code=token.code;
        const element=button(token.text,token.reference?"word ref":"word target",()=>{
          if(token.reference) select(code);
          else connect(code);
        });
        element.dataset.word=code;
        element.draggable=token.reference;
        words[code]=element;
        order[code]=cursor++;
        row.append(element);
      }
      return row;
    }));
  }

  function renderSections(chapter){
    el("chapters").replaceChildren(...chapters.map((book,index)=>{
      const start=index*8;
      const ids=Array.from({length:8},(_,i)=>start+i);
      const completed=ids.filter(id=>state.done[id]).length;
      const item=button("","chapter",()=>go(ids.find(id=>!state.done[id])??start));
      item.setAttribute("aria-current",String(index===chapter));
      item.setAttribute("aria-label",book.name+"，已完成 "+completed+" 篇");
      item.append(node("strong",book.name),node("span",completed+"/8"));
      return item;
    }));
  }

  function render(){
    const {article,draft,variant,id}=current();
    const chapter=chapters[article.chapter];
    const completed=Object.keys(state.done).length;
    if(rendered!==state.active)loadPassage(article);
    el("count").textContent=completed+"/"+total;
    el("album-open").classList.toggle("has-review",ready().length>0);
    el("edition").textContent=chapter.name+" · "+(variant?"回练 ":"第 ")+(article.index+1)+" 篇";
    el("task").textContent=chapter.prompt;
    el("hint").setAttribute("aria-expanded",String(draft.showHint));
    el("hint").textContent=draft.showHint?"收起":"提示";
    el("hint").disabled=draft.done;
    el("hint-text").hidden=!draft.showHint;
    el("hint-text").textContent=chapter.tip;
    el("undo").disabled=draft.done||(!draft.picked&&!draft.miss&&!Object.keys(draft.links).length);
    const help=el("status");
    help.dataset.kind=draft.done?"done":draft.miss?"wrong":"";
    if(draft.done){
      help.textContent=state.pending[id]!==undefined?"两条墨线都追到了。稍后可在印迹册里换一篇再练。"
        :variant?"独立回练通过，这篇已从待回练移出。"
        :completed===total?"整本印迹册收齐了！":"两条墨线都追到了。";
    }else if(draft.miss){
      help.textContent="这条墨线还没追到 "+article.tokens[draft.picked].text+" 的来源。重读这句和它前面的内容，再换一个片段。";
    }else if(draft.picked){
      help.textContent="已选 "+article.tokens[draft.picked].text+"。在前面点出它说的是谁或什么。";
    }else{
      help.textContent=Object.keys(draft.links).length?"第一条墨线已印好。再点另一个代词。":"点一个黄色代词，再点前文里它指的片段。";
    }
    el("next").hidden=!draft.done;
    el("next").textContent=variant||completed===total ? ready().length?"读回练文章":"查看印迹册" : "读下一篇";
    for(const [key,item] of Object.entries(words)){
      const token=article.tokens[key];
      if(token.reference){
        item.setAttribute("aria-pressed",String(draft.picked===key));
        item.draggable=!draft.links[key];
        item.classList.toggle("fixed",!!draft.links[key]);
      }else{
        item.classList.toggle("ready",!!draft.picked&&order[key]<order[draft.picked]);
        item.classList.toggle("ink-p",draft.links.p===key);
        item.classList.toggle("ink-q",draft.links.q===key);
        item.classList.toggle("recheck",draft.miss?.target===key);
      }
    }
    el("proofs").replaceChildren(...["p","q"].filter(key=>draft.links[key]).map(key=>{
      const proof=node("span",article.tokens[key].text+"  →  "+article.tokens[draft.links[key]].text,"proof");
      proof.lang="en";
      proof.dataset.ink=key;
      return proof;
    }));
    renderSections(article.chapter);
    schedule();
  }

  function select(code){
    const {draft}=current();
    if(draft.done||draft.links[code])return;
    draft.picked=draft.picked===code?null:code;
    draft.miss=null;
    save();
    render();
  }

  function connect(target){
    const {article,draft,variant,id}=current();
    if(draft.done)return;
    if(!draft.picked){
      el("status").textContent="先点一个黄色代词，再点它在前文里的来源。";
      return;
    }
    const ref=draft.picked;
    if(order[target]>=order[ref]){
      el("status").textContent="请回到这个代词前面，找它说的是谁或什么。";
      return;
    }
    if(article.matches[ref]!==target){
      draft.wrong=true;
      draft.miss={ref,target};
    }else{
      draft.links[ref]=target;
      draft.picked=null;
      draft.miss=null;
      if(draft.links.p&&draft.links.q){
        draft.done=true;
        const independent=!draft.wrong&&!draft.hint;
        if(!variant)state.done[id]=true;
        if(!independent)state.pending[id]=Object.keys(state.done).length+2;
        else if(variant)delete state.pending[id];
      }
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
    const canvas=el("trails");
    const base=page.getBoundingClientRect();
    const ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(base.width*ratio);
    canvas.height=Math.round(base.height*ratio);
    if(base.width<=0||base.height<=0)return;
    const ctx=canvas.getContext("2d");
    ctx.scale(ratio,ratio);
    function ink(from,to,color,lane,dashed){
      const a=words[from]?.getBoundingClientRect();
      const b=words[to]?.getBoundingClientRect();
      if(!a||!b)return;
      const x1=(a.left+a.width/2)-base.left,x2=(b.left+b.width/2)-base.left;
      const y1=a.bottom-base.top+2,y2=b.bottom-base.top+2;
      const edge=base.width-lane;
      ctx.strokeStyle=color;
      ctx.lineWidth=2;
      ctx.lineCap="round";
      ctx.setLineDash(dashed?[4,5]:[]);
      ctx.beginPath();
      ctx.moveTo(x1,y1-1);
      ctx.quadraticCurveTo(x1,y1+5,x1+6,y1+5);
      ctx.lineTo(edge-8,y1+5);
      ctx.quadraticCurveTo(edge,y1+5,edge,y1-3);
      ctx.lineTo(edge,y2+12);
      ctx.quadraticCurveTo(edge,y2+4,edge-8,y2+4);
      ctx.lineTo(x2+5,y2+4);
      ctx.quadraticCurveTo(x2,y2+4,x2,y2);
      ctx.stroke();
      ctx.setLineDash([]);
      for(const [x,y] of [[x1,y1],[x2,y2]]){
        ctx.fillStyle=color;
        ctx.beginPath();
        ctx.arc(x,y,2.6,0,Math.PI*2);
        ctx.fill();
      }
    }
    if(draft.links.p)ink("p",draft.links.p,"#3e69a7",6,false);
    if(draft.links.q)ink("q",draft.links.q,"#b95646",16,true);
    if(draft.miss)ink(draft.miss.ref,draft.miss.target,"#89574f",11,true);
  }

  function go(id,variant=false){
    const key=(variant?"r":"m")+id;
    if(key===state.active&&!variant)return;
    state.active=key;
    dragged=null;
    save();
    render();
    el("task").focus();
  }

  function openAlbum(){
    const {id,variant}=current();
    const pending=Object.keys(state.pending).length;
    const count=Object.keys(state.done).length;
    const available=ready();
    el("album-count").textContent="已收录 "+count+" / "+total+" 篇"+(pending?"，待回练 "+pending+" 篇。":"。")
      +(pending&&!available.length?"再完成新的文章就能换篇回练。":"");
    el("review").hidden=available.length===0;
    el("review").textContent="换篇回练（"+available.length+" 篇）";
    el("issues").replaceChildren(...chapters.map((book,index)=>{
      const section=node("section","","issue");
      const heading=node("h3",book.name);
      heading.append(node("span",book.focus));
      const stops=node("div","","stops");
      for(let i=0;i<8;i++){
        const stop=index*8+i;
        const status=state.pending[stop]!==undefined?"review":state.done[stop]?"completed":"";
        const item=button(String(i+1),"",()=>{album.close();go(stop);});
        item.dataset.status=status;
        item.setAttribute("aria-current",String(id===stop&&!variant));
        item.setAttribute("aria-label",book.name+"第 "+(i+1)+" 篇，"+(status==="review"?"待回练":status==="completed"?"已收录":"未收录"));
        stops.append(item);
      }
      section.append(heading,stops);
      return section;
    }));
    album.showModal();
  }

  function beginReview(){
    const id=ready()[0];
    if(id===undefined)return;
    if(album.open)album.close();
    if(state.drafts["r"+id]?.done)delete state.drafts["r"+id];
    go(id,true);
  }

  el("hint").onclick=()=>{
    const {draft}=current();
    draft.showHint=!draft.showHint;
    if(draft.showHint&&!draft.done)draft.hint=true;
    save();
    render();
  };
  el("undo").onclick=()=>{
    const {draft}=current();
    if(draft.done)return;
    draft.links={};
    draft.picked=null;
    draft.miss=null;
    save();
    render();
  };
  el("next").onclick=()=>{
    const {id,variant}=current();
    if(variant||Object.keys(state.done).length===total){
      if(ready().length)beginReview();else openAlbum();
      return;
    }
    for(let offset=1;offset<total;offset++){
      const candidate=(id+offset)%total;
      if(!state.done[candidate]){
        go(candidate);
        return;
      }
    }
  };
  el("album-open").onclick=openAlbum;
  el("review").onclick=beginReview;
  el("help-open").onclick=()=>el("help").showModal();
  document.querySelectorAll("[data-close]").forEach(close=>close.onclick=()=>el(close.dataset.close).close());

  passage.addEventListener("dragstart",event=>{
    const source=event.target.closest(".ref[draggable=true]");
    if(!source)return;
    dragged=source.dataset.word;
    if(current().draft.picked!==dragged)select(dragged);
    event.dataTransfer.setData("text/plain",dragged);
    event.dataTransfer.effectAllowed="link";
  });
  passage.addEventListener("dragover",event=>{
    const target=event.target.closest(".target");
    if(!dragged||!target||order[target.dataset.word]>=order[dragged])return;
    event.preventDefault();
    event.dataTransfer.dropEffect="link";
    passage.querySelector(".drag-on")?.classList.remove("drag-on");
    target.classList.add("drag-on");
  });
  passage.addEventListener("drop",event=>{
    const target=event.target.closest(".target");
    if(!dragged||!target)return;
    event.preventDefault();
    connect(target.dataset.word);
    finishDrag();
  });
  function finishDrag(){
    dragged=null;
    passage.querySelector(".drag-on")?.classList.remove("drag-on");
  }
  passage.addEventListener("dragend",finishDrag);
  new ResizeObserver(schedule).observe(page);
  render();
})();
