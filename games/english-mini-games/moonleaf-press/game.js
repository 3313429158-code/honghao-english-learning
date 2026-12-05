(() => {
  "use strict";
  const key="moonleaf-press-v1";
  const total=levels.length*8;
  const el=id=>document.getElementById(id);
  const print=el("print");
  const album=el("album");
  let record=read();
  let boardId="";
  let cells=[];
  let notice="";

  function read(){
    const fresh={active:"m0",drafts:{},prints:{},pending:{}};
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved?.drafts&&saved.prints&&saved.pending&&/^[mr]\d+$/.test(saved.active)&&Number(saved.active.slice(1))<total)return saved;
    }catch{}
    return fresh;
  }

  function save(){
    try{localStorage.setItem(key,JSON.stringify(record));}catch{}
  }

  function current(){
    const id=Number(record.active.slice(1));
    const variant=record.active[0]==="r";
    const order=design(id,variant);
    const size=order.columns*order.rows;
    const draft=record.drafts[record.active]??={
      tones:Array(size).fill(0),covers:Array(size).fill(false),past:[],used:0,
      hinted:false,showHint:false,wrong:false,checks:null,done:false
    };
    return {id,variant,order,draft};
  }

  function ready(){
    const count=Object.keys(record.prints).length;
    return Object.keys(record.pending).map(Number).filter(id=>record.pending[id]<=count||count===total);
  }

  function node(tag,text,cls){
    const item=document.createElement(tag);
    if(text)item.textContent=text;
    if(cls)item.className=cls;
    return item;
  }
  function button(text,cls,action){
    const item=node("button",text,cls);
    item.type="button";
    item.onclick=action;
    return item;
  }

  function drawBoard(order){
    boardId=record.active;
    const stage=print.parentElement;
    stage.style.setProperty("--columns",order.columns);
    stage.style.setProperty("--rows",order.rows);
    el("columns").replaceChildren(...Array.from({length:order.columns},(_,i)=>node("span","ABCD"[i])));
    el("rows").replaceChildren(...Array.from({length:order.rows},(_,i)=>node("span",String(i+1))));
    cells=Array.from({length:order.columns*order.rows},(_,i)=>{
      const address="ABCD"[i%order.columns]+(Math.floor(i/order.columns)+1);
      const cell=button("","cell",()=>mask(i));
      cell.dataset.cell=String(i);
      cell.append(node("span",address,"pos"),node("span","","leaf"),node("span","","tone-name"),node("span","已遮光","cover-name"));
      return cell;
    });
    print.replaceChildren(...cells);
  }

  function showLevels(chapter){
    el("levels").replaceChildren(...levels.map((level,index)=>{
      const ids=Array.from({length:8},(_,i)=>index*8+i);
      const count=ids.filter(id=>record.prints[id]).length;
      const tab=button("","level",()=>go(ids.find(id=>!record.prints[id])??ids[0]));
      tab.setAttribute("aria-current",String(index===chapter));
      tab.setAttribute("aria-label",level.name+"，已完成 "+count+" 张");
      tab.append(node("b",level.name),node("span",count+"/8"));
      return tab;
    }));
  }

  function render(flashed=[]){
    const {id,variant,order,draft}=current();
    const level=levels[order.chapter];
    const amount=Object.keys(record.prints).length;
    if(boardId!==record.active)drawBoard(order);
    el("progress").textContent=amount+"/"+total;
    el("album-open").classList.toggle("has-review",ready().length>0);
    el("number").textContent=level.name+" · "+(variant?"回练 ":"第 ")+(order.number+1)+" 张";
    el("brief-title").textContent=level.title;
    el("hint").setAttribute("aria-expanded",String(draft.showHint));
    el("hint").textContent=draft.showHint?"收起提示":"提示";
    el("hint").disabled=draft.done;
    el("rules").replaceChildren(...order.instructions.map((rule,i)=>{
      const item=node("li","","rule");
      const passed=draft.checks?.[i];
      item.classList.toggle("check-ok",passed===true);
      item.classList.toggle("check-again",passed===false);
      const index=node("span",passed===true?"✓":passed===false?"!":String(i+1),"flag");
      index.setAttribute("aria-label","第 "+(i+1)+" 条"+(passed===true?"，符合":passed===false?"，需要检查":""));
      const words=node("div");
      const sentence=node("p",rule.text);
      sentence.lang="en";
      words.append(sentence);
      if(draft.showHint)words.append(node("p",rule.zh,"translation"));
      item.append(index,words);
      return item;
    }));
    const status=el("status");
    const failed=draft.checks?.findIndex(ok=>!ok)??-1;
    status.dataset.kind=draft.done?"good":failed>=0?"check":"";
    status.textContent=draft.done
      ?record.pending[id]!==undefined?"这张蓝晒符合委托。稍后可以在样张册里换一张再练。"
      :variant?"回练完成，这张委托已从待回练移出。"
      :amount===total?"四个工作台的样张都做完了！":"所有条件都符合，这张蓝晒已收入样张册。"
      :failed>=0?"第 "+(failed+1)+" 条还需要检查。回到英文委托，看清区域和颜色。"
      :draft.showHint?level.guide:"照着这张英文委托做，遮住的格子会保留原色。";
    el("edit").hidden=draft.done||failed<0;
    el("next").hidden=!draft.done;
    el("next").textContent=variant||amount===total ? ready().length?"看回练委托":"查看样张册" : "接下一张";
    el("exposure-count").textContent="已曝光 "+draft.used+" 次";
    el("expose").disabled=draft.done;
    el("undo").disabled=draft.done||draft.past.length===0;
    el("check").disabled=draft.done;
    el("uncover").disabled=draft.done||!draft.covers.includes(true);
    el("board-note").textContent=notice|| (draft.done?"成品已收录。":"点格子，就能盖上或取下遮光片。");
    print.classList.toggle("finished",draft.done);
    cells.forEach((cell,i)=>{
      const tone=draft.tones[i];
      const covered=draft.covers[i];
      cell.dataset.tone=String(tone);
      cell.classList.toggle("covered",covered);
      cell.classList.remove("lit");
      cell.querySelector(".tone-name").textContent=hues[tone].cn;
      cell.setAttribute("aria-label",cell.querySelector(".pos").textContent+"，"+hues[tone].cn+(covered?"，已遮光":"，露出"));
      cell.setAttribute("aria-pressed",String(covered));
      cell.setAttribute("aria-disabled",String(draft.done));
    });
    if(flashed.length){
      void print.offsetWidth;
      flashed.forEach(i=>cells[i].classList.add("lit"));
    }
    showLevels(order.chapter);
  }

  function mask(i){
    const {draft}=current();
    if(draft.done)return;
    draft.covers[i]=!draft.covers[i];
    notice="";
    save();
    render();
  }

  function expose(){
    const {draft}=current();
    if(draft.done)return;
    const flashed=draft.tones.flatMap((tone,i)=>!draft.covers[i]&&tone<2?[i]:[]);
    if(!flashed.length){
      notice=draft.covers.every(Boolean)?"纸面全盖住了。先揭开要曝光的格子。":"所有露出的格子都已是深蓝。";
      render();
      return;
    }
    draft.past.push(draft.tones.slice());
    if(draft.past.length>24)draft.past.shift();
    flashed.forEach(i=>draft.tones[i]++);
    draft.used++;
    draft.checks=null;
    notice="这一次有 "+flashed.length+" 格颜色加深。";
    save();
    render(flashed);
  }

  function uncover(){
    const {draft}=current();
    if(draft.done)return;
    draft.covers.fill(false);
    notice="遮光片已经全部揭开。";
    save();
    render();
  }

  function undo(){
    const {draft}=current();
    if(draft.done||!draft.past.length)return;
    draft.tones=draft.past.pop();
    draft.used--;
    draft.checks=null;
    notice="已撤销上次曝光，遮光片仍在现在的位置。";
    save();
    render();
  }

  function check(){
    const {id,variant,order,draft}=current();
    if(draft.done)return;
    draft.covers.fill(false);
    draft.checks=order.instructions.map(rule=>rule.test(draft.tones));
    if(draft.checks.every(Boolean)){
      draft.done=true;
      const independent=!draft.hinted&&!draft.wrong;
      if(!variant)record.prints[id]=draft.tones.slice();
      if(!independent)record.pending[id]=Object.keys(record.prints).length+2;
      else if(variant)delete record.pending[id];
    }else{
      draft.wrong=true;
    }
    notice="";
    save();
    render();
    if(matchMedia("(max-width:720px)").matches)el("brief-title").focus();
    else if(draft.done)el("next").focus({preventScroll:true});
  }

  function go(id,variant=false){
    const target=(variant?"r":"m")+id;
    if(record.active===target&&!variant)return;
    record.active=target;
    notice="";
    save();
    render();
    el("brief-title").focus();
  }

  function openAlbum(){
    const {id,variant}=current();
    const finished=Object.keys(record.prints).length;
    const pending=Object.keys(record.pending).length;
    const review=ready();
    el("summary").textContent="已收录 "+finished+" / "+total+" 张"
      +(pending?"，待回练 "+pending+" 张。":"。")+(pending&&!review.length?"再完成新的委托，就可以回练。":"");
    el("review").hidden=review.length===0;
    el("review").textContent="换张委托回练（"+review.length+" 张）";
    el("sheets").replaceChildren(...levels.map((level,c)=>{
      const section=node("section","","deck");
      section.append(node("h3",level.name));
      const stops=node("div","","stops");
      for(let i=0;i<8;i++){
        const k=c*8+i;
        const sample=record.prints[k];
        const isPending=record.pending[k]!==undefined;
        const item=button(String(i+1),"stop",()=>{album.close();go(k);});
        item.setAttribute("aria-current",String(id===k&&!variant));
        item.dataset.state=isPending?"review":sample?"done":"";
        item.setAttribute("aria-label",level.name+"第 "+(i+1)+" 张，"+(isPending?"待回练":sample?"已收录":"未收录"));
        if(sample){
          const tiny=node("span","","preview");
          tiny.style.setProperty("--n",level.columns);
          tiny.setAttribute("aria-hidden","true");
          tiny.append(...sample.map(tone=>{const dot=node("i");dot.dataset.p=String(tone);return dot;}));
          item.append(tiny);
        }
        stops.append(item);
      }
      section.append(stops);
      return section;
    }));
    album.showModal();
  }

  function beginReview(){
    const next=ready()[0];
    if(next===undefined)return;
    if(album.open)album.close();
    if(record.drafts["r"+next]?.done)delete record.drafts["r"+next];
    go(next,true);
  }

  el("expose").onclick=expose;
  el("uncover").onclick=uncover;
  el("undo").onclick=undo;
  el("check").onclick=check;
  el("edit").onclick=()=>cells[0].focus();
  el("hint").onclick=()=>{
    const {draft}=current();
    if(draft.done)return;
    draft.showHint=!draft.showHint;
    if(draft.showHint)draft.hinted=true;
    save();
    render();
  };
  el("next").onclick=()=>{
    const {id,variant}=current();
    if(variant||Object.keys(record.prints).length===total){
      if(ready().length)beginReview();else openAlbum();
      return;
    }
    for(let offset=1;offset<total;offset++){
      const candidate=(id+offset)%total;
      if(!record.prints[candidate]){
        go(candidate);
        return;
      }
    }
  };
  el("album-open").onclick=openAlbum;
  el("review").onclick=beginReview;
  el("help-open").onclick=()=>el("help").showModal();
  document.querySelectorAll("[data-close]").forEach(btn=>btn.onclick=()=>el(btn.dataset.close).close());
  render();
})();
