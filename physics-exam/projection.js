import {action} from "./ui.js";

export function fullscreenControl(){
  const button=action("全屏投影",async()=>{
    if(document.fullscreenElement){
      await document.exitFullscreen();
    }else if(document.fullscreenEnabled&&!isExpanded()){
      try{
        await document.documentElement.requestFullscreen();
      }catch{
        toggleExpanded();
      }
    }else{
      toggleExpanded();
    }
  },"primary");
  const isExpanded=()=>document.body.classList.contains("projection-expanded");
  const update=()=>{button.textContent=document.fullscreenElement||isExpanded()?"退出全屏":"全屏投影";};
  function toggleExpanded(){
    document.body.classList.toggle("projection-expanded");
    update();
    window.dispatchEvent(new Event("resize"));
  }
  document.addEventListener("fullscreenchange",update);
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&isExpanded())toggleExpanded();
  });
  return button;
}

export function fitExperiment(frame,doc,id){
  const style=doc.createElement("link");
  style.rel="stylesheet";
  style.href=new URL("./projection-frame.css?v=1",import.meta.url).href;
  doc.documentElement.classList.add("projection-document");
  const stage=doc.querySelector("#stage");
  const panel=stage?.closest("section");
  if(panel&&stage.parentElement===panel&&panel.querySelector(":scope > #tools")){
    panel.classList.add("projection-workbench");
  }
  if(id===20&&stage?.getAttribute("viewBox")==="0 0 780 306"){
    stage.setAttribute("viewBox","96 0 448 306");
  }
  doc.head.append(style);

  let pending=false;
  function fit(){
    pending=false;
    if(frame.contentDocument!==doc)return;
    const top=frame.getBoundingClientRect().top+window.scrollY;
    const room=Math.floor(document.documentElement.clientHeight-top-12);
    doc.documentElement.style.setProperty("--projection-room",Math.max(0,room)+"px");
    const height=Math.ceil(doc.body.getBoundingClientRect().height);
    if(frame.style.height!==height+"px")frame.style.height=height+"px";
  }
  function schedule(){
    if(pending)return;
    pending=true;
    requestAnimationFrame(fit);
  }
  const observer=new ResizeObserver(schedule);
  observer.observe(doc.body);
  window.addEventListener("resize",schedule);
  document.addEventListener("fullscreenchange",schedule);
  frame.addEventListener("load",()=>{
    observer.disconnect();
    window.removeEventListener("resize",schedule);
    document.removeEventListener("fullscreenchange",schedule);
  },{once:true});
  fit();
}
