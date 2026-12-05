(() => {
  "use strict";
  const key="sand-letter-trail-v1";
  const total=regions.length*8;
  const el=id=>document.getElementById(id);
  const album=el("album");
  const pebbles=el("pebbles");
  const fox=document.createElement("img");
  fox.src="fox.webp";
  fox.alt="";
  fox.className="fox";
  pebbles.append(fox);
  const reduce=matchMedia("(prefers-reduced-motion:reduce)");
  let data=restore();
  let drawn="";
  let frame=0;

  function restore(){
    const fresh={active:"m0",drafts:{},completed:{},pending:{}};
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved?.drafts&&saved.completed&&saved.pending&&/^[mr]\d+$/.test(saved.active)&&Number(saved.active.slice(1))<total)return saved;
    }catch{}
    return fresh;
  }
  function save(){
    try{localStorage.setItem(key,JSON.stringify(data));}catch{}
  }
  function current(){
    const id=Number(data.active.slice(1));
    const review=data.active.startsWith("r");
    const route=trail(id,review);
    const draft=data.drafts[data.active]??={step:0,edit:null,letter:null,result:null,showHint:false,hint:false,wrong:false,done:false};
    const clue=clueFor(route.chain,Math.min(draft.step,route.chain.length-2),id,review);
    return {id,review,route,draft,clue};
  }
  function due(){
    const count=Object.keys(data.completed).length;
    return Object.keys(data.pending).map(Number).filter(id=>data.pending[id]<=count||count===total);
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

  function renderRegions(zone){
    el("regions").replaceChildren(...regions.map((region,c)=>{
      const ids=Array.from({length:8},(_,i)=>c*8+i);
      const count=ids.filter(i=>data.completed[i]).length;
      const tab=button("","region",()=>go(ids.find(i=>!data.completed[i])??ids[0]));
      tab.setAttribute("aria-label",region.name+"，已走 "+count+" 条");
      tab.setAttribute("aria-current",String(c===zone));
      tab.append(node("b",region.name),node("span",count+"/8"));
      return tab;
    }));
  }
  function drawRoute(route,draft){
    if(drawn!==data.active){
      drawn=data.active;
      pebbles.querySelectorAll(".stone").forEach(stone=>stone.remove());
      route.chain.forEach(()=>pebbles.append(node("span","","stone")));
    }
    const size=route.chain.length;
    pebbles.style.setProperty("--stops",size);
    pebbles.style.setProperty("--fox",(draft.step+.5)*100/size+"%");
    pebbles.querySelectorAll(".stone").forEach((stone,i)=>{
      stone.textContent=i<=draft.step?route.chain[i]:"···";
      stone.lang=i<=draft.step?"en":"";
      stone.classList.toggle("seen",i<=draft.step);
      stone.classList.toggle("here",i===draft.step);
      stone.setAttribute("aria-label",i<=draft.step?route.chain[i]:"未找到的词 "+i);
    });
    const word=route.chain[draft.step];
    el("word-note").textContent=(draft.step===0?"起点 ":"已到达 ")+word+" · "+words[word][1];
  }

  function render(){
    const {id,review,route,draft,clue}=current();
    const region=regions[route.zone];
    const completed=Object.keys(data.completed).length;
    el("count").textContent=completed+"/"+total;
    el("album-open").classList.toggle("has-review",due().length>0);
    el("edition").textContent=region.name+" · "+(review?"回练 ":"第 ")+(route.number+1)+" 条";
    el("request").textContent=region.title;
    el("hint").disabled=draft.done;
    el("hint").setAttribute("aria-expanded",String(draft.showHint));
    el("hint").textContent=draft.showHint?"收起提示":"看提示";
    el("plate").hidden=draft.done;
    el("clue").textContent=clue.clue;
    el("hint-text").hidden=!draft.showHint;
    el("hint-text").textContent="词义："+clue.gloss+"。"+region.guide;
    drawRoute(route,draft);
    renderRegions(route.zone);
    if(!draft.done){
      el("editable").replaceChildren(...[...clue.source].map((letter,i)=>{
        const selected=draft.edit===i;
        const text=selected?draft.letter??"·":letter;
        const tile=button(text,"tile",()=>erase(i));
        tile.dataset.tile=String(i);
        tile.lang="en";
        tile.classList.toggle("chosen",selected);
        tile.classList.toggle("empty",selected&&!draft.letter);
        tile.setAttribute("aria-label","第 "+(i+1)+" 格，"+(selected&&!draft.letter?"已擦空":text));
        tile.setAttribute("aria-pressed",String(selected));
        return tile;
      }));
      el("bank").replaceChildren(...clue.letters.map(letter=>{
        const item=button(letter,"letter",()=>insert(letter));
        item.dataset.chip=letter;
        item.lang="en";
        item.disabled=draft.edit===null||letter===clue.source[draft.edit];
        item.setAttribute("aria-label","填入 "+letter);
        item.setAttribute("aria-pressed",String(letter===draft.letter));
        return item;
      }));
    }
    el("step-note").textContent=draft.edit===null?"先点一下想擦掉的字母。":draft.letter?"已换好，试着踏上这个新词。":"选一个新字母填进第 "+(draft.edit+1)+" 格。";
    const status=el("status");
    status.dataset.kind=draft.done?"done":draft.result?"wrong":"";
    status.textContent=draft.done
      ?data.pending[id]!==undefined?"沙狐到终点啦！稍后可以在足迹册里换条新路线回练。"
      :review?"独立回练通过，这条已从待回练移出。"
      :completed===total?"四站的词路都走完了！":"沙狐走完了！这条词路已收入足迹册。"
      :draft.result?.kind==="position"?"第 "+(draft.edit+1)+" 格可以留着，再想想哪一格需要换。"
      :draft.result?"刚才拼出 "+draft.result.word+"。重读线索，再试一个字母。"
      :"已走 "+draft.step+" / "+(route.chain.length-1)+" 步。每一步只换一个字母。";
    el("undo").hidden=draft.done;
    el("undo").disabled=draft.edit===null;
    el("check").hidden=draft.done;
    el("check").disabled=!draft.letter;
    el("next").hidden=!draft.done;
    el("next").textContent=review||completed===total?due().length?"走回练路线":"查看足迹册":"走下一条";
  }

  function clearDust(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    const canvas=el("dust");
    canvas.getContext("2d").clearRect(0,0,canvas.width,canvas.height);
  }

  function blow(index){
    clearDust();
    if(reduce.matches)return;
    const canvas=el("dust");
    const rect=canvas.getBoundingClientRect();
    const tile=el("editable").children[index].getBoundingClientRect();
    if(!rect.width||!rect.height)return;
    const scale=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(rect.width*scale);
    canvas.height=Math.round(rect.height*scale);
    const ctx=canvas.getContext("2d");
    ctx.scale(scale,scale);
    const x=tile.left+tile.width/2-rect.left;
    const y=tile.top+tile.height/2-rect.top;
    const grains=Array.from({length:43},(_,i)=>({
      x:x+(Math.random()-.5)*12,y:y+(Math.random()-.5)*15,
      vx:(Math.random()-.25)*126,vy:-(16+Math.random()*87),r:.55+Math.random()*1.8,
      color:["#bd743a","#f7d897","#7c4627"][i%3]
    }));
    let start;
    function paint(now){
      start??=now;
      const age=(now-start)/650;
      ctx.clearRect(0,0,rect.width,rect.height);
      if(age>=1){frame=0;return;}
      for(const speck of grains){
        ctx.fillStyle=speck.color;
        ctx.globalAlpha=1-age;
        ctx.beginPath();
        ctx.arc(speck.x+speck.vx*age,speck.y+speck.vy*age+25*age*age,speck.r,0,Math.PI*2);
        ctx.fill();
      }
      frame=requestAnimationFrame(paint);
    }
    frame=requestAnimationFrame(paint);
  }

  function erase(index){
    const {draft}=current();
    if(draft.done)return;
    draft.edit=index;
    draft.letter=null;
    draft.result=null;
    save();
    render();
    el("editable").children[index].focus({preventScroll:true});
    blow(index);
  }
  function insert(letter){
    const {draft,clue}=current();
    if(draft.done||draft.edit===null||letter===clue.source[draft.edit]||!clue.letters.includes(letter))return;
    draft.letter=letter;
    draft.result=null;
    save();
    render();
    el("bank").querySelector('[data-chip="'+letter+'"]')?.focus({preventScroll:true});
  }
  function check(){
    const {id,review,route,draft,clue}=current();
    if(draft.done||draft.edit===null||!draft.letter)return;
    const candidate=clue.source.slice(0,draft.edit)+draft.letter+clue.source.slice(draft.edit+1);
    if(candidate!==clue.answer){
      draft.wrong=true;
      draft.result={kind:draft.edit===clue.at?"letter":"position",word:candidate};
    }else{
      clearDust();
      draft.step++;
      draft.edit=null;
      draft.letter=null;
      draft.result=null;
      draft.showHint=false;
      if(draft.step===route.chain.length-1){
        draft.done=true;
        const independent=!draft.hint&&!draft.wrong;
        if(!review)data.completed[id]=true;
        if(!independent)data.pending[id]=Object.keys(data.completed).length+2;
        else if(review)delete data.pending[id];
      }
    }
    save();
    render();
    if(draft.done)el("next").focus({preventScroll:true});
    else if(!draft.result)el("request").focus({preventScroll:true});
  }

  function go(id,review=false){
    const next=(review?"r":"m")+id;
    if(next===data.active&&!review)return;
    clearDust();
    data.active=next;
    save();
    render();
    el("request").focus();
  }

  function openAlbum(){
    const {id,review}=current();
    const completed=Object.keys(data.completed).length;
    const pending=Object.keys(data.pending).length;
    const ready=due();
    el("summary").textContent="已走 "+completed+" / "+total+" 条"+(pending?"，待回练 "+pending+" 条。":"。")
      +(pending&&!ready.length?"再走新的词路可以解锁回练。":"");
    el("review").hidden=ready.length===0;
    el("review").textContent="换条词路回练（"+ready.length+" 条）";
    el("routes").replaceChildren(...regions.map((region,c)=>{
      const section=node("section","","group");
      section.append(node("h3",region.name));
      const stops=node("div","","stops");
      for(let i=0;i<8;i++){
        const k=c*8+i;
        const status=data.pending[k]!==undefined?"review":data.completed[k]?"done":"";
        const stop=button(String(i+1),"stop",()=>{album.close();go(k);});
        stop.dataset.state=status;
        stop.setAttribute("aria-label",region.name+"第 "+(i+1)+" 条，"+(status==="review"?"待回练":status==="done"?"已走完":"未走完"));
        stop.setAttribute("aria-current",String(k===id&&!review));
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
    if(data.drafts["r"+id]?.done)delete data.drafts["r"+id];
    go(id,true);
  }

  el("hint").onclick=()=>{
    const {draft}=current();
    if(draft.done)return;
    draft.showHint=!draft.showHint;
    if(draft.showHint)draft.hint=true;
    save();
    render();
  };
  el("undo").onclick=()=>{
    const {draft}=current();
    if(draft.done||draft.edit===null)return;
    clearDust();
    draft.edit=null;
    draft.letter=null;
    draft.result=null;
    save();
    render();
  };
  el("check").onclick=check;
  el("next").onclick=()=>{
    const {id,review}=current();
    if(review||Object.keys(data.completed).length===total){
      if(due().length)beginReview();else openAlbum();
      return;
    }
    for(let offset=1;offset<total;offset++){
      const next=(id+offset)%total;
      if(!data.completed[next]){
        go(next);
        return;
      }
    }
  };
  el("help-open").onclick=()=>el("help").showModal();
  el("album-open").onclick=openAlbum;
  el("review").onclick=beginReview;
  document.querySelectorAll("[data-close]").forEach(btn=>btn.onclick=()=>el(btn.dataset.close).close());
  render();
})();
