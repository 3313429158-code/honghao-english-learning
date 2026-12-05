const root=new URL("./",import.meta.url);
let context;
let active;
let source;
let speech;
let stamp=0;
let indexPromise;
const clips=new Map();
let notice;
let stopButton;

function setStatus(message,running=false){
  notice.textContent=message;
  stopButton.disabled=!running;
}
function halt(message=""){
  stamp++;
  if(source){
    source.onended=null;
    source.stop();
    source.disconnect();
    source=null;
  }
  if(speech&&"speechSynthesis" in window){
    window.speechSynthesis.cancel();
    speech=null;
  }
  if(notice)setStatus(message);
}
function getIndex() {
  if(!indexPromise){
    indexPromise=fetch(new URL("tape-index.json",root)).then(r=>{
      if(!r.ok)throw Error("Missing tape index");
      return r.json();
    }).catch(error=>{indexPromise=undefined;throw error;});
  }
  return indexPromise;
}
function getClip(group) {
  if(!clips.has(group)){
    const promise=fetch(new URL(`tape-${group}.mp3`,root)).then(r=>{
      if(!r.ok)throw Error("Missing tape audio");
      return r.arrayBuffer();
    }).then(raw=>context.decodeAudioData(raw)).catch(error=>{clips.delete(group);throw error;});
    clips.set(group,promise);
  }
  return clips.get(group);
}

async function listen(kind,rate) {
  if(!active)return;
  halt();
  const turn=stamp;
  const task=active;
  setStatus("准备播放…",true);
  try{
    const AudioEngine=window.AudioContext||window.webkitAudioContext;
    if(!AudioEngine)throw Error("AudioContext unavailable");
    context??=new AudioEngine();
    const manifest=await Promise.all([getIndex(),context.resume()]).then(([table])=>table);
    const clip=manifest[task.key];
    const buffer=await getClip(clip.group);
    if(turn!==stamp)return;
    const [offset,duration]=clip[kind];
    const cue=context.createBufferSource();
    cue.buffer=buffer;
    cue.playbackRate.value=rate;
    cue.connect(context.destination);
    cue.onended=()=>{
      if(source!==cue)return;
      cue.disconnect();
      source=null;
      setStatus("播放完毕，可以再听。");
    };
    cue.start(0,offset,duration);
    source=cue;
    setStatus(kind==="base"?"正在播放原形。":rate===1?"正在播放过去式。":"正在慢放过去式。",true);
  }catch{
    if(turn!==stamp)return;
    if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){
      setStatus("录音暂时无法播放。可重试，也可以看词尾规则继续练。");
      return;
    }
    const cue=new SpeechSynthesisUtterance(task[kind]);
    cue.lang="en-US";
    cue.rate=rate;
    speech=cue;
    cue.onend=()=>{if(speech===cue){speech=null;setStatus("朗读完毕，可以再听。");}};
    cue.onerror=()=>{if(speech===cue){speech=null;setStatus("设备暂时无法朗读。可以看词尾规则继续练。");}};
    setStatus("录音暂未就绪，正在使用设备朗读。",true);
    window.speechSynthesis.speak(cue);
  }
}

export function prepareTape(task){
  if(active?.key===task.key)return;
  halt();
  active=task;
}

export function connectAudio(){
  notice=document.querySelector("#tape-notice");
  stopButton=document.querySelector("#stop-tape");
  document.querySelector("#listen-past").addEventListener("click",()=>listen("past",1));
  document.querySelector("#listen-slow").addEventListener("click",()=>listen("past",.78));
  document.querySelector("#listen-base").addEventListener("click",()=>listen("base",1));
  stopButton.addEventListener("click",()=>halt("已停止。"));
  for (const id of ["next","skip","reset","review","again-review"]){
    document.getElementById(id).addEventListener("click",()=>halt(),true);
  }
  window.addEventListener("pagehide",()=>halt());
}
