(() => {
  "use strict";
  const key="copper-word-press-v1";
  const total=shelves.length*8;
  const el=id=>document.getElementById(id);
  const book=el("book");
  const types=["前缀","词根","后缀"];
  let state=restore();
  let active="";
  let drums=[];
  let gesture=null;

  function restore(){
    const plain={active:"m0",drafts:{},marks:{},pending:{}};
    try {
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved?.drafts&&saved.marks&&saved.pending&&/^[mr]\d+$/.test(saved.active)&&Number(saved.active.slice(1))<total)return saved;
    }catch{}
    return plain;
  }

  function save(){
    try{localStorage.setItem(key,JSON.stringify(state));}catch{}
  }

  function current(){
    const id=Number(state.active.slice(1));
    const review=state.active.startsWith("r");
    const exercise=commission(id,review);
    const draft=state.drafts[state.active]??={
      indexes:exercise.start.slice(),usedHint:false,showHint:false,wrong:false,trial:null,done:false
    };
    const components=exercise.banks.map((bank,i)=>bank[draft.indexes[i]]);
    return {id,review,exercise,draft,components};
  }

  function due(){
    const count=Object.keys(state.marks).length;
    return Object.keys(state.pending).map(Number).filter(id=>state.pending[id]<=count||count===total);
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

  function label(value,part){
    if(!value)return "空";
    return part===0?value+"-":part===2?"-"+value:value;
  }

  function spinEvents(port,index){
    port.addEventListener("keydown",event=>{
      if(event.key!=="ArrowUp"&&event.key!=="ArrowDown")return;
      if(port.classList.contains("locked"))return;
      event.preventDefault();
      rotate(index,event.key==="ArrowUp"?-1:1);
    });
    port.addEventListener("touchstart",event=>{
      if(!port.classList.contains("locked")&&event.touches.length===1)event.preventDefault();
    },{passive:false});
    port.addEventListener("pointerdown",event=>{
      if(port.classList.contains("locked")||event.button>0)return;
      port.focus({preventScroll:true});
      port.setPointerCapture(event.pointerId);
      gesture={port,index,id:event.pointerId,y:event.clientY};
    });
    port.addEventListener("pointercancel",()=>{if(gesture?.port===port)gesture=null;});
    port.addEventListener("pointerup",event=>{
      const swipe=gesture;
      if(swipe?.port!==port||swipe.id!==event.pointerId)return;
      gesture=null;
      if(port.hasPointerCapture(event.pointerId))port.releasePointerCapture(event.pointerId);
      const moved=swipe.y-event.clientY;
      if(Math.abs(moved)>=18)rotate(index,Math.sign(moved)*Math.max(1,Math.round(Math.abs(moved)/36)));
    });
    port.addEventListener("wheel",event=>{
      if(document.activeElement!==port||port.classList.contains("locked")||event.ctrlKey||event.deltaY===0)return;
      event.preventDefault();
      const now=performance.now();
      if(now-Number(port.dataset.lastScroll||0)<150)return;
      port.dataset.lastScroll=String(now);
      rotate(index,Math.sign(event.deltaY));
    },{passive:false});
  }

  function buildDrums(){
    active=state.active;
    drums=types.map((name,index)=>{
      const box=node("div","","drum");
      const head=node("div","","drum-head");
      const fixed=node("span","固定","fixed");
      head.append(node("b",name),fixed);
      const prev=button("▲","arrow",()=>rotate(index,-1));
      const next=button("▼","arrow",()=>rotate(index,1));
      prev.setAttribute("aria-label",name+"向上转");
      next.setAttribute("aria-label",name+"向下转");
      const port=node("div","","port");
      port.setAttribute("role","spinbutton");
      port.setAttribute("aria-label",name+"字模");
      const before=node("span","","prev"), value=node("strong"), after=node("span","","following");
      port.append(before,value,after);
      for(const neighbor of [before,after])neighbor.setAttribute("aria-hidden","true");
      box.append(head,prev,port,next);
      spinEvents(port,index);
      return {box,fixed,prev,next,port,before,value,after};
    });
    el("drums").replaceChildren(...drums.map(d=>d.box));
  }

  function showDrums(exercise,draft,animate){
    if(active!==state.active)buildDrums();
    drums.forEach((d,i)=>{
      const bank=exercise.banks[i];
      const spot=draft.indexes[i];
      const locked=bank.length<2||draft.done;
      const moveable=!locked;
      d.box.classList.toggle("mismatch",draft.trial?.side===i);
      d.fixed.hidden=moveable;
      d.prev.disabled=locked;
      d.next.disabled=locked;
      d.port.classList.toggle("locked",locked);
      d.port.tabIndex=moveable?0:-1;
      d.port.setAttribute("aria-disabled",String(locked));
      d.port.setAttribute("aria-valuemin","1");
      d.port.setAttribute("aria-valuemax",String(bank.length));
      d.port.setAttribute("aria-valuenow",String(spot+1));
      d.port.setAttribute("aria-valuetext",label(bank[spot],i));
      d.before.textContent=moveable?label(bank[(spot+bank.length-1)%bank.length],i):"·";
      d.after.textContent=moveable?label(bank[(spot+1)%bank.length],i):"·";
      d.value.textContent=label(bank[spot],i);
      d.value.classList.toggle("blank",!bank[spot]);
      d.port.classList.remove("ticked");
      if(animate===i){
        void d.port.offsetWidth;
        d.port.classList.add("ticked");
      }
    });
  }

  function renderTabs(chapter){
    el("shelves").replaceChildren(...shelves.map((shelf,i)=>{
      const ids=Array.from({length:8},(_,n)=>i*8+n);
      const count=ids.filter(id=>state.marks[id]).length;
      const tab=button("","shelf",()=>go(ids.find(id=>!state.marks[id])??ids[0]));
      tab.setAttribute("aria-current",String(i===chapter));
      tab.setAttribute("aria-label",shelf.name+"，已收录 "+count+" 个");
      tab.append(node("b",shelf.name),node("span",count+"/8"));
      return tab;
    }));
  }

  function render(animate=null){
    const {id,review,exercise,draft,components}=current();
    const shelf=shelves[exercise.chapter];
    const finished=Object.keys(state.marks).length;
    const printed=spell(components);
    const raw=components.join("");
    el("count").textContent=finished+"/"+total;
    el("book-open").classList.toggle("has-review",due().length>0);
    el("edition").textContent=shelf.name+" · "+(review?"回练 ":"第 ")+(exercise.index+1)+" 张";
    el("task").textContent=shelf.title;
    el("hint").disabled=draft.done;
    el("hint").setAttribute("aria-expanded",String(draft.showHint));
    el("hint").textContent=draft.showHint?"收起提示":"提示";
    const [before,after]=exercise.sentence.split("___");
    const gap=node("span",draft.done?printed:"　","gap");
    gap.classList.toggle("filled",draft.done);
    gap.setAttribute("aria-label",draft.done?printed:"空格");
    el("sentence").replaceChildren(before,gap,after);
    el("hints").hidden=!draft.showHint;
    el("translation").textContent=exercise.translation;
    el("guide").textContent=shelf.guide;
    const p=meanings.prefixes[components[0]];
    const s=meanings.suffixes[components[2]];
    el("stem-help").textContent=[p?label(components[0],0)+"　"+p:"",s?label(components[2],2)+"　"+s:""].filter(Boolean).join("　|　");
    el("stem-help").hidden=!p&&!s;
    showDrums(exercise,draft,animate);
    el("word").textContent=printed;
    el("spelling").hidden=raw===printed;
    el("spelling").textContent="拼写变化  "+raw+" → "+printed;
    const result=el("result");
    result.dataset.kind=draft.done?"done":draft.trial?"check":"";
    if(draft.done){
      result.textContent=exercise.reason+" "+(state.pending[id]!==undefined?"之后可在样词册里换个情境回练。"
        :review?"独立回练通过，已从待回练移出。":"已印入样词册。");
    }else if(draft.trial){
      const glue=["词义是否需要改变","词义和情境是否一致","这个空格需要哪种词"][draft.trial.side];
      result.textContent="这一张印的是 "+draft.trial.word+"。先重看"+types[draft.trial.side]+"：想想"+glue+"。";
    }else{
      result.textContent="在字模窗口里转出新词，再把它放回句子核对。";
    }
    el("print").disabled=draft.done;
    el("reset").disabled=draft.done||exercise.start.every((n,i)=>n===draft.indexes[i]);
    el("next").hidden=!draft.done;
    el("next").textContent=review||finished===total?due().length?"看回练委托":"查看样词册":"印下一个词";
    renderTabs(exercise.chapter);
  }

  function rotate(index,amount){
    const {exercise,draft}=current();
    const length=exercise.banks[index].length;
    if(draft.done||length<2)return;
    draft.indexes[index]=((draft.indexes[index]+amount)%length+length)%length;
    draft.trial=null;
    save();
    render(index);
  }

  function print(){
    const {id,review,exercise,draft,components}=current();
    if(draft.done)return;
    const paths=exercise.accepted.map(combo=>combo.flatMap((piece,i)=>piece===components[i]?[]:[i]));
    const wrong=paths.reduce((best,next)=>next.length<best.length?next:best);
    if(!wrong.length){
      draft.done=true;
      draft.trial=null;
      const independent=!draft.usedHint&&!draft.wrong;
      if(!review)state.marks[id]=spell(components);
      if(!independent)state.pending[id]=Object.keys(state.marks).length+2;
      else if(review)delete state.pending[id];
    }else{
      draft.wrong=true;
      draft.trial={side:wrong[0],word:spell(components)};
    }
    save();
    render();
    const proof=el("proof");
    proof.classList.remove("imprinted");
    void proof.offsetWidth;
    proof.classList.add("imprinted");
    if(matchMedia("(max-width:740px)").matches)el("task").focus();
    else if(draft.done)el("next").focus({preventScroll:true});
  }

  function go(id,review=false){
    const page=(review?"r":"m")+id;
    if(state.active===page&&!review)return;
    state.active=page;
    gesture=null;
    save();
    render();
    el("task").focus();
  }

  function openBook(){
    const {id,review}=current();
    const finished=Object.keys(state.marks).length;
    const pending=Object.keys(state.pending).length;
    const ready=due();
    el("summary").textContent="已印 "+finished+" / "+total+" 个词"+(pending?"，待回练 "+pending+" 张。":"。")
      +(pending&&!ready.length?"再完成新的委托，就能换一张回练。":"");
    el("review").hidden=ready.length===0;
    el("review").textContent="换张委托回练（"+ready.length+" 张）";
    el("pages").replaceChildren(...shelves.map((shelf,index)=>{
      const section=node("section","","issue");
      section.append(node("h3",shelf.name));
      const stops=node("div","","stops");
      for(let i=0;i<8;i++){
        const k=index*8+i;
        const text=state.marks[k];
        const status=state.pending[k]!==undefined?"review":text?"solved":"";
        const stop=button(String(i+1),"stop",()=>{book.close();go(k);});
        stop.dataset.status=status;
        stop.setAttribute("aria-current",String(k===id&&!review));
        stop.setAttribute("aria-label",shelf.name+"第 "+(i+1)+" 张，"+(status==="review"?"待回练":status==="solved"?"已印":"未印"));
        if(text){const sample=node("span",text);sample.lang="en";stop.append(sample);}
        stops.append(stop);
      }
      section.append(stops);
      return section;
    }));
    book.showModal();
  }

  function review(){
    const id=due()[0];
    if(id===undefined)return;
    if(book.open)book.close();
    if(state.drafts["r"+id]?.done)delete state.drafts["r"+id];
    go(id,true);
  }

  el("print").onclick=print;
  el("reset").onclick=()=>{
    const {exercise,draft}=current();
    if(draft.done)return;
    draft.indexes=exercise.start.slice();
    draft.trial=null;
    save();
    render();
  };
  el("hint").onclick=()=>{
    const {draft}=current();
    draft.showHint=!draft.showHint;
    if(draft.showHint)draft.usedHint=true;
    save();
    render();
  };
  el("next").onclick=()=>{
    const {id,review:variant}=current();
    if(variant||Object.keys(state.marks).length===total){
      if(due().length)review();else openBook();
      return;
    }
    for(let n=1;n<total;n++){
      const check=(id+n)%total;
      if(!state.marks[check]){
        go(check);
        return;
      }
    }
  };
  el("help-open").onclick=()=>el("help").showModal();
  el("book-open").onclick=openBook;
  el("review").onclick=review;
  document.querySelectorAll("[data-close]").forEach(btn=>btn.onclick=()=>el(btn.dataset.close).close());
  render();
})();
