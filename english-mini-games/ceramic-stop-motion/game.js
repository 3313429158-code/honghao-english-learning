(() => {
  "use strict";
  const key="ceramic-stop-motion-v1";
  const total=chapters.length*8;
  const el=id=>document.getElementById(id);
  const board=el("stage");
  const album=el("album");
  const film=el("film");
  const reduce=matchMedia("(prefers-reduced-motion:reduce)");
  const tiles=[...document.querySelectorAll(".tile")];
  const actions=[...document.querySelectorAll("[data-action]")];
  const speeds=[...document.querySelectorAll("[data-speed]")];
  const speedDuration={slow:640,normal:320,quick:165};
  const actionDuration={jump:450,turn:300,wait:600,bow:480};
  let progress=restore();
  let playback=null, preview=null, notice="";

  function restore(){
    const fresh={active:"m0",drafts:{},done:{},pending:{}};
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      if(saved?.drafts&&saved.done&&saved.pending&&/^[mr]\d+$/.test(saved.active)&&Number(saved.active.slice(1))<total)return saved;
    }catch{}
    return fresh;
  }

  function save(){
    try{localStorage.setItem(key,JSON.stringify(progress));}catch{}
  }

  function current(){
    const id=Number(progress.active.slice(1));
    const variant=progress.active.startsWith("r");
    const scene=mission(id,variant);
    const draft=progress.drafts[progress.active]??={tape:[],speed:"normal",hint:false,showHint:false,wrong:false,result:null,done:false};
    const poses=[scene.start];
    draft.tape.forEach(shot=>poses.push(poseAfter(poses.at(-1),shot)));
    return {id,variant,scene,draft,poses};
  }

  function due(){
    const count=Object.keys(progress.done).length;
    return Object.keys(progress.pending).map(Number).filter(id=>progress.pending[id]<=count||count===total);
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

  function walking(action){
    return action.kind==="left"||action.kind==="right";
  }

  function duration(action){
    return walking(action)?speedDuration[action.speed]:actionDuration[action.kind];
  }

  function showPose(pose,action,instant){
    const puppet=el("puppet");
    const motion=el("motion");
    puppet.classList.toggle("instant",instant);
    puppet.dataset.slot=String(pose.slot);
    puppet.dataset.face=pose.face;
    puppet.style.setProperty("--duration",action?duration(action)+"ms":"230ms");
    puppet.style.setProperty("--x",(7+(pose.slot+.5)*86/7)+"%");
    puppet.style.setProperty("--face",pose.face==="right"?"1":"-1");
    el("face").textContent=pose.face==="right"?"朝右 →":"← 朝左";
    tiles.forEach((tile,index)=>tile.classList.toggle("current",pose.slot===index));
    motion.className="puppet-motion";
    if(action&&!instant){
      void motion.offsetWidth;
      motion.classList.add(walking(action)?"walk":action.kind);
    }
  }

  function renderTabs(chapter){
    el("chapters").replaceChildren(...chapters.map((group,index)=>{
      const ids=Array.from({length:8},(_,i)=>index*8+i);
      const count=ids.filter(id=>progress.done[id]).length;
      const tab=button("","chapter",()=>go(ids.find(id=>!progress.done[id])??ids[0]));
      tab.setAttribute("aria-current",String(index===chapter));
      tab.setAttribute("aria-label",group.name+"，已拍 "+count+" 段");
      tab.append(node("b",group.name),node("span",count+"/8"));
      return tab;
    }));
  }

  function renderTape(draft,view){
    if(!draft.tape.length){
      film.replaceChildren(node("span","还没有镜头","empty"));
      return;
    }
    const origin=button("起点","frame",()=>seek(0));
    origin.setAttribute("aria-label","查看拍摄起点");
    origin.classList.toggle("active",view===0);
    origin.disabled=!!playback;
    const frames=draft.tape.map((shot,index)=>{
      const label=(walking(shot)?paceNames[shot.speed]:"")+actionNames[shot.kind];
      const frame=button(label,"frame",()=>seek(index+1));
      frame.dataset.frame=String(index+1);
      frame.append(node("span",String(index+1)));
      frame.classList.toggle("active",view===index+1);
      frame.classList.toggle("bad",draft.result?.frame===index);
      frame.setAttribute("aria-label","第 "+(index+1)+" 格，"+label);
      frame.disabled=!!playback;
      return frame;
    });
    const scroll=film.scrollLeft;
    film.replaceChildren(origin,...frames);
    film.scrollLeft=scroll;
    const active=view===0?origin:frames[view-1];
    const viewport=film.getBoundingClientRect();
    const bounds=active.getBoundingClientRect();
    if(bounds.right>viewport.right)film.scrollLeft+=bounds.right-viewport.right+5;
    else if(bounds.left<viewport.left)film.scrollLeft+=bounds.left-viewport.left-5;
  }

  function render(action=null,instant=true){
    const {id,variant,scene,draft,poses}=current();
    const chapter=chapters[scene.chapter];
    const count=Object.keys(progress.done).length;
    const view=playback?.index??preview??draft.tape.length;
    el("count").textContent=count+"/"+total;
    el("album-open").classList.toggle("has-review",due().length>0);
    el("number").textContent=chapter.name+" · "+(variant?"回练 ":"第 ")+(scene.index+1)+" 段";
    el("scene-name").textContent=chapter.title;
    el("hint").disabled=draft.done||!!playback;
    el("hint").setAttribute("aria-expanded",String(draft.showHint));
    el("hint").textContent=draft.showHint?"收起提示":"提示";
    el("guide").hidden=!draft.showHint;
    el("guide").textContent=chapter.guide;
    el("notes").replaceChildren(...scene.notes.map((note,index)=>{
      const line=node("li","","note");
      line.classList.toggle("mismatch",draft.result?.line===index);
      line.classList.toggle("passed",draft.done);
      const text=node("div");
      const english=node("p",note.text,"english");
      english.lang="en";
      text.append(english);
      if(draft.showHint)text.append(node("p",note.zh,"chinese"));
      line.append(node("span",draft.done?"✓":String(index+1),"index"),text);
      return line;
    }));
    const feedback=el("feedback");
    feedback.dataset.status=draft.done?"solved":draft.result?"wrong":"";
    if(draft.done){
      feedback.textContent=progress.pending[id]!==undefined?"分镜符合。这段已收录，之后可在场记册换个镜头回练。"
        :variant?"回练完成，这段已从待回练移出。"
        :count===total?"所有分镜都拍完了！":"分镜符合，这段成片已收入场记册。";
    }else if(draft.result?.kind==="extra"){
      feedback.textContent="分镜到第 "+draft.result.frame+" 格就结束了。请撤掉多拍的镜头。";
    }else if(draft.result?.kind==="missing"){
      feedback.textContent="第 "+(draft.result.line+1)+" 条分镜还没演完，接着拍。";
    }else if(draft.result){
      feedback.textContent="第 "+(draft.result.frame+1)+" 格和第 "+(draft.result.line+1)+" 条分镜对不上。点胶片看看，撤回再拍。";
    }else{
      feedback.textContent="按英文分镜操作小龙，拍完再核对。";
    }
    el("check").hidden=draft.done;
    el("check").disabled=!!playback||!draft.tape.length;
    el("back-to-stage").hidden=draft.done||!draft.result;
    el("next").hidden=!draft.done;
    el("next").disabled=!!playback;
    el("next").textContent=variant||count===total? due().length?"拍回练片段":"查看场记册":"拍下一段";
    el("undo").disabled=draft.done||!!playback||!draft.tape.length;
    el("play").disabled=!draft.tape.length;
    el("play").textContent=playback?"■ 停止":"▶ 回放";
    el("film-status").textContent=notice||(playback?"回放第 "+view+" / "+draft.tape.length+" 格":
      preview!==null?"正在查看"+(preview===0?"起点":"第 "+preview+" 格")+"。继续拍摄会从胶片末尾接上。":
      draft.tape.length?"已拍 "+draft.tape.length+" 格。":"每拍一个动作，胶片就多一格。");
    actions.forEach(control=>control.disabled=draft.done||!!playback);
    speeds.forEach(control=>{
      control.disabled=draft.done||!!playback;
      control.setAttribute("aria-pressed",String(control.dataset.speed===draft.speed));
    });
    showPose(poses[view],action,instant);
    renderTape(draft,view);
    renderTabs(scene.chapter);
  }

  function capture(kind){
    const {draft,poses}=current();
    if(draft.done||playback)return;
    const action={kind,speed:kind==="left"||kind==="right"?draft.speed:null};
    const next=poseAfter(poses.at(-1),action);
    if(next.slot<0||next.slot>=tiles.length){
      notice="小龙已经走到舞台边缘，这一步没有拍进胶片。";
      preview=null;
      render();
      return;
    }
    const wasPreview=preview!==null;
    preview=null;
    draft.tape.push(action);
    draft.result=null;
    notice="";
    save();
    render(action,wasPreview);
  }

  function seek(index){
    if(playback)return;
    preview=index;
    notice="";
    render();
    const target=index?film.querySelector('[data-frame="'+index+'"]'):film.firstElementChild;
    target?.focus({preventScroll:true});
  }

  const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));

  async function play(){
    if(playback){
      playback=null;
      preview=null;
      notice="已停止回放。";
      render();
      return;
    }
    const {draft}=current();
    if(!draft.tape.length)return;
    const ticket={index:0};
    playback=ticket;
    notice="";
    preview=null;
    if(matchMedia("(max-width:800px)").matches)board.focus();
    render();
    await delay(reduce.matches?55:240);
    for(const [i,shot] of draft.tape.entries()){
      if(playback!==ticket)return;
      ticket.index=i+1;
      render(shot,false);
      await delay(reduce.matches?55:duration(shot)+65);
    }
    if(playback!==ticket)return;
    playback=null;
    notice="回放完毕，停在胶片末尾。";
    render();
  }

  function check(){
    const {id,variant,scene,draft}=current();
    if(draft.done||playback||!draft.tape.length)return;
    const result=mismatch(scene.tape,draft.tape);
    draft.result=result;
    if(result){
      draft.wrong=true;
      preview=Math.min(result.frame+1,draft.tape.length);
    }else{
      draft.done=true;
      preview=null;
      const independent=!draft.hint&&!draft.wrong;
      if(!variant)progress.done[id]=true;
      if(!independent)progress.pending[id]=Object.keys(progress.done).length+2;
      else if(variant)delete progress.pending[id];
    }
    notice="";
    save();
    render();
    if(draft.done)el("next").focus({preventScroll:true});
  }

  function go(id,variant=false){
    const target=(variant?"r":"m")+id;
    if(target===progress.active&&!variant)return;
    playback=null;preview=null;notice="";film.scrollLeft=0;
    progress.active=target;
    save();
    render();
    el("scene-name").focus();
  }

  function openAlbum(){
    const {id,variant}=current();
    const count=Object.keys(progress.done).length;
    const pending=Object.keys(progress.pending).length;
    const available=due();
    el("summary").textContent="已收录 "+count+" / "+total+" 段"+(pending?"，待回练 "+pending+" 段。":"。")
      +(pending&&!available.length?"再拍新的片段就能解锁回练。":"");
    el("review").hidden=available.length===0;
    el("review").textContent="换段分镜回练（"+available.length+" 段）";
    el("clips").replaceChildren(...chapters.map((chapter,c)=>{
      const group=node("section","","group");
      group.append(node("h3",chapter.name));
      const list=node("div","","stops");
      for(let i=0;i<8;i++){
        const k=c*8+i;
        const state=progress.pending[k]!==undefined?"review":progress.done[k]?"completed":"";
        const stop=button(String(i+1),"",()=>{album.close();go(k);});
        stop.dataset.status=state;
        stop.setAttribute("aria-label",chapter.name+"第 "+(i+1)+" 段，"+(state==="review"?"待回练":state==="completed"?"已收录":"未收录"));
        stop.setAttribute("aria-current",String(!variant&&k===id));
        list.append(stop);
      }
      group.append(list);
      return group;
    }));
    album.showModal();
  }

  function review(){
    const id=due()[0];
    if(id===undefined)return;
    if(album.open)album.close();
    if(progress.drafts["r"+id]?.done)delete progress.drafts["r"+id];
    go(id,true);
  }

  actions.forEach(control=>control.onclick=()=>capture(control.dataset.action));
  speeds.forEach(control=>control.onclick=()=>{
    const {draft}=current();
    draft.speed=control.dataset.speed;
    notice="";
    save();
    render();
  });
  el("undo").onclick=()=>{
    const {draft}=current();
    if(playback||draft.done||!draft.tape.length)return;
    draft.tape.pop();
    draft.result=null;
    preview=null;
    notice="已撤销最后一格。";
    save();
    render();
  };
  el("play").onclick=play;
  el("check").onclick=check;
  el("back-to-stage").onclick=()=>board.focus();
  el("hint").onclick=()=>{
    const {draft}=current();
    draft.showHint=!draft.showHint;
    if(draft.showHint)draft.hint=true;
    save();
    render();
  };
  el("next").onclick=()=>{
    const {id,variant}=current();
    if(variant||Object.keys(progress.done).length===total){
      if(due().length)review();else openAlbum();
      return;
    }
    for(let n=1;n<total;n++){
      const next=(id+n)%total;
      if(!progress.done[next]){
        go(next);
        return;
      }
    }
  };
  el("help-open").onclick=()=>el("help").showModal();
  el("album-open").onclick=openAlbum;
  el("review").onclick=review;
  document.querySelectorAll("[data-close]").forEach(close=>close.onclick=()=>el(close.dataset.close).close());
  render();
})();
